#!/usr/bin/env python3
"""Convert upstream DDColor and Zhang ECCV16 PyTorch models to verified ONNX files.

Outputs into --output-dir (default: /tmp/colorize-models):
  - ddcolor.onnx
  - colorize-eccv16.onnx
  - colorize-models.sha256
  - SOURCES.md

Pinned upstream sources:
  - DDColor code: https://github.com/piddnad/DDColor @ 2adb63f2656ac41cbdf7b894cddd94121a3faf13 (Apache-2.0)
  - DDColor weights: Hugging Face piddnad/ddcolor_modelscope @ 060f67494e31883a4b13cb27f889f3154847ada4 (Apache-2.0)
  - ECCV16 code: https://github.com/richzhang/colorization @ 4f6009ed1495b1300231ebeb41cc4015557ddef7 (BSD-2-Clause)
  - ECCV16 weights: https://colorizers.s3.us-east-2.amazonaws.com/colorization_release_v2-9b330a0b.pth (BSD-2-Clause)
"""

import argparse
import hashlib
import os
import shutil
import sys
import tempfile
import urllib.request
import zipfile
from pathlib import Path

import numpy as np
import onnxruntime as ort
import torch
import torch.nn as nn

# ── Pinned upstream constants ─────────────────────────────────────────────

DDCOLOR_REPO = "https://github.com/piddnad/DDColor"
DDCOLOR_COMMIT = "2adb63f2656ac41cbdf7b894cddd94121a3faf13"
DDCOLOR_ZIP_URL = f"https://github.com/piddnad/DDColor/archive/{DDCOLOR_COMMIT}.zip"
DDCOLOR_HF_REPO = "piddnad/ddcolor_modelscope"
DDCOLOR_HF_REVISION = "060f67494e31883a4b13cb27f889f3154847ada4"
DDCOLOR_HF_FILE = "pytorch_model.bin"

ECCV16_REPO = "https://github.com/richzhang/colorization"
ECCV16_COMMIT = "4f6009ed1495b1300231ebeb41cc4015557ddef7"
ECCV16_WEIGHTS_URL = (
    "https://colorizers.s3.us-east-2.amazonaws.com/colorization_release_v2-9b330a0b.pth"
)
ECCV16_EXPECTED_SIZE = 128_976_165
ECCV16_EXPECTED_SHA256_PREFIX = "9b330a0b"

ECCV16_MAX_DIFF = 1e-2
DDCOLOR_MAX_DIFF = 0.1
DDCOLOR_MEAN_DIFF = 1e-2


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def verify_onnx_against_torch(
    model: nn.Module,
    onnx_path: Path,
    sample_input: torch.Tensor,
    input_name: str,
    label: str,
    max_diff_limit: float = ECCV16_MAX_DIFF,
) -> tuple[float, float]:
    """Run both PyTorch and ONNXRuntime on the same input and assert max abs diff <= max_diff_limit."""
    with torch.no_grad():
        torch_out = model(sample_input).cpu().numpy()

    session = ort.InferenceSession(str(onnx_path), providers=["CPUExecutionProvider"])
    ort_out = session.run(None, {input_name: sample_input.cpu().numpy()})[0]

    if torch_out.shape != ort_out.shape:
        raise RuntimeError(
            f"[{label}] Shape mismatch: torch={torch_out.shape}, ort={ort_out.shape}"
        )

    abs_diff = np.abs(torch_out - ort_out)
    max_diff = float(np.max(abs_diff))
    mean_diff = float(np.mean(abs_diff))
    print(
        f"[{label}] Torch vs ONNXRuntime max_abs_diff = {max_diff:.6f}, mean_abs_diff = {mean_diff:.6f}",
        flush=True,
    )
    if max_diff > max_diff_limit:
        raise RuntimeError(
            f"[{label}] ONNX verification failed: max_abs_diff={max_diff:.6f} > {max_diff_limit}"
        )
    return max_diff, mean_diff


# ── ECCV16 (richzhang/colorization, BSD-2-Clause) ─────────────────────────


class ECCV16OnnxModel(nn.Module):
    """ECCV16 generator matching richzhang/colorization/colorizers/eccv16.py.

    Input:  l_norm (1, 1, 256, 256) float32 = (L - 50) / 100
    Output: ab     (1, 2, 256, 256) float32 = unnormalized Lab ab (* 110.0)
    """

    def __init__(self, norm_layer=nn.BatchNorm2d):
        super().__init__()

        model1 = [
            nn.Conv2d(1, 64, kernel_size=3, stride=1, padding=1, bias=True),
            nn.ReLU(True),
            nn.Conv2d(64, 64, kernel_size=3, stride=2, padding=1, bias=True),
            nn.ReLU(True),
            norm_layer(64),
        ]
        model2 = [
            nn.Conv2d(64, 128, kernel_size=3, stride=1, padding=1, bias=True),
            nn.ReLU(True),
            nn.Conv2d(128, 128, kernel_size=3, stride=2, padding=1, bias=True),
            nn.ReLU(True),
            norm_layer(128),
        ]
        model3 = [
            nn.Conv2d(128, 256, kernel_size=3, stride=1, padding=1, bias=True),
            nn.ReLU(True),
            nn.Conv2d(256, 256, kernel_size=3, stride=1, padding=1, bias=True),
            nn.ReLU(True),
            nn.Conv2d(256, 256, kernel_size=3, stride=2, padding=1, bias=True),
            nn.ReLU(True),
            norm_layer(256),
        ]
        model4 = [
            nn.Conv2d(256, 512, kernel_size=3, stride=1, padding=1, bias=True),
            nn.ReLU(True),
            nn.Conv2d(512, 512, kernel_size=3, stride=1, padding=1, bias=True),
            nn.ReLU(True),
            nn.Conv2d(512, 512, kernel_size=3, stride=1, padding=1, bias=True),
            nn.ReLU(True),
            norm_layer(512),
        ]
        model5 = [
            nn.Conv2d(512, 512, kernel_size=3, dilation=2, stride=1, padding=2, bias=True),
            nn.ReLU(True),
            nn.Conv2d(512, 512, kernel_size=3, dilation=2, stride=1, padding=2, bias=True),
            nn.ReLU(True),
            nn.Conv2d(512, 512, kernel_size=3, dilation=2, stride=1, padding=2, bias=True),
            nn.ReLU(True),
            norm_layer(512),
        ]
        model6 = [
            nn.Conv2d(512, 512, kernel_size=3, dilation=2, stride=1, padding=2, bias=True),
            nn.ReLU(True),
            nn.Conv2d(512, 512, kernel_size=3, dilation=2, stride=1, padding=2, bias=True),
            nn.ReLU(True),
            nn.Conv2d(512, 512, kernel_size=3, dilation=2, stride=1, padding=2, bias=True),
            nn.ReLU(True),
            norm_layer(512),
        ]
        model7 = [
            nn.Conv2d(512, 512, kernel_size=3, stride=1, padding=1, bias=True),
            nn.ReLU(True),
            nn.Conv2d(512, 512, kernel_size=3, stride=1, padding=1, bias=True),
            nn.ReLU(True),
            nn.Conv2d(512, 512, kernel_size=3, stride=1, padding=1, bias=True),
            nn.ReLU(True),
            norm_layer(512),
        ]
        model8 = [
            nn.ConvTranspose2d(512, 256, kernel_size=4, stride=2, padding=1, bias=True),
            nn.ReLU(True),
            nn.Conv2d(256, 256, kernel_size=3, stride=1, padding=1, bias=True),
            nn.ReLU(True),
            nn.Conv2d(256, 256, kernel_size=3, stride=1, padding=1, bias=True),
            nn.ReLU(True),
            nn.Conv2d(256, 313, kernel_size=1, stride=1, padding=0, bias=True),
        ]

        self.model1 = nn.Sequential(*model1)
        self.model2 = nn.Sequential(*model2)
        self.model3 = nn.Sequential(*model3)
        self.model4 = nn.Sequential(*model4)
        self.model5 = nn.Sequential(*model5)
        self.model6 = nn.Sequential(*model6)
        self.model7 = nn.Sequential(*model7)
        self.model8 = nn.Sequential(*model8)
        self.softmax = nn.Softmax(dim=1)
        self.model_out = nn.Conv2d(
            313, 2, kernel_size=1, padding=0, dilation=1, stride=1, bias=False
        )
        self.upsample4 = nn.Upsample(scale_factor=4, mode="bilinear", align_corners=False)

    def forward(self, l_norm: torch.Tensor) -> torch.Tensor:
        conv1_2 = self.model1(l_norm)
        conv2_2 = self.model2(conv1_2)
        conv3_3 = self.model3(conv2_2)
        conv4_3 = self.model4(conv3_3)
        conv5_3 = self.model5(conv4_3)
        conv6_3 = self.model6(conv5_3)
        conv7_3 = self.model7(conv6_3)
        conv8_3 = self.model8(conv7_3)
        out_reg = self.model_out(self.softmax(conv8_3))
        return self.upsample4(out_reg) * 110.0


def convert_eccv16(output_dir: Path, work_dir: Path) -> tuple[Path, str, float, float]:
    print("=== [1/2] Downloading & verifying Zhang ECCV16 weights ===", flush=True)
    pth_path = work_dir / "colorization_release_v2-9b330a0b.pth"
    urllib.request.urlretrieve(ECCV16_WEIGHTS_URL, pth_path)

    actual_size = pth_path.stat().st_size
    if actual_size != ECCV16_EXPECTED_SIZE:
        raise RuntimeError(
            f"ECCV16 size mismatch: got {actual_size:,} bytes, expected {ECCV16_EXPECTED_SIZE:,}"
        )

    actual_sha = sha256_file(pth_path)
    if not actual_sha.startswith(ECCV16_EXPECTED_SHA256_PREFIX):
        raise RuntimeError(
            f"ECCV16 sha256 prefix mismatch: got {actual_sha[:8]}, expected {ECCV16_EXPECTED_SHA256_PREFIX}"
        )
    print(f"  Verified ECCV16 weights: {actual_size:,} bytes, sha256={actual_sha}", flush=True)

    model = ECCV16OnnxModel()
    state_dict = torch.load(pth_path, map_location="cpu", weights_only=True)
    model.load_state_dict(state_dict, strict=True)
    model.eval()

    onnx_path = output_dir / "colorize-eccv16.onnx"
    rng = np.random.default_rng(42)
    sample = torch.from_numpy(rng.uniform(-0.5, 0.5, size=(1, 1, 256, 256)).astype(np.float32))

    print(f"  Exporting {onnx_path.name} (opset 17)...", flush=True)
    torch.onnx.export(
        model,
        sample,
        str(onnx_path),
        export_params=True,
        opset_version=17,
        do_constant_folding=True,
        input_names=["input"],
        output_names=["output"],
        dynamo=False,
    )

    max_diff, mean_diff = verify_onnx_against_torch(
        model, onnx_path, sample, "input", "colorize-eccv16", ECCV16_MAX_DIFF
    )
    return onnx_path, sha256_file(onnx_path), max_diff, mean_diff


# ── DDColor (piddnad/DDColor + piddnad/ddcolor_modelscope, Apache-2.0) ────


def _strip_spectral_norm(module: nn.Module) -> None:
    """Bake spectral_norm weights into static parameters before ONNX export."""
    for child in module.modules():
        try:
            nn.utils.remove_spectral_norm(child)
        except ValueError:
            pass


def convert_ddcolor(output_dir: Path, work_dir: Path) -> tuple[Path, str, float, float, int, int]:
    from huggingface_hub import hf_hub_download

    print("=== [2/2] Downloading pinned DDColor source & weights ===", flush=True)
    zip_path = work_dir / f"ddcolor-{DDCOLOR_COMMIT}.zip"
    urllib.request.urlretrieve(DDCOLOR_ZIP_URL, zip_path)
    with zipfile.ZipFile(zip_path, "r") as zf:
        zf.extractall(work_dir)

    repo_dir = work_dir / f"DDColor-{DDCOLOR_COMMIT}"
    if not repo_dir.is_dir():
        raise RuntimeError(f"Expected extracted DDColor directory at {repo_dir}")

    weights_path = hf_hub_download(
        repo_id=DDCOLOR_HF_REPO,
        filename=DDCOLOR_HF_FILE,
        revision=DDCOLOR_HF_REVISION,
        local_dir=str(work_dir / "ddcolor_hf"),
    )
    print(f"  Downloaded DDColor weights: {weights_path}", flush=True)

    sys.path.insert(0, str(repo_dir))
    try:
        from ddcolor.model import DDColor
        from ddcolor.pipeline import load_checkpoint_state_dict
    finally:
        # Keep repo_dir on sys.path while model modules are imported
        pass

    model = DDColor(
        encoder_name="convnext-l",
        decoder_name="MultiScaleColorDecoder",
        input_size=[512, 512],
        num_output_channels=2,
        last_norm="Spectral",
        do_normalize=False,
        num_queries=100,
        num_scales=3,
        dec_layers=9,
    )
    state_dict = load_checkpoint_state_dict(weights_path, map_location="cpu")
    incompatible = model.load_state_dict(state_dict, strict=False)
    missing_keys = list(incompatible.missing_keys)
    unexpected_keys = list(incompatible.unexpected_keys)
    print(
        f"  [ddcolor] load_state_dict: missing_keys={len(missing_keys)}, "
        f"unexpected_keys={len(unexpected_keys)}",
        flush=True,
    )
    if missing_keys:
        print(
            f"  [ddcolor] missing_keys (first 10): {missing_keys[:10]}",
            file=sys.stderr,
            flush=True,
        )
        raise RuntimeError(
            f"[ddcolor] Missing {len(missing_keys)} state_dict key(s): {missing_keys[:10]}"
        )
    if unexpected_keys:
        print(
            f"  [ddcolor] unexpected_keys (first 10): {unexpected_keys[:10]}",
            flush=True,
        )
    model.eval()

    # Build a deterministic grayscale (L-only, R==G==B) test image matching DDColor's real input domain
    yy, xx = np.meshgrid(
        np.linspace(0.1, 0.9, 512, dtype=np.float32),
        np.linspace(0.1, 0.9, 512, dtype=np.float32),
        indexing="ij",
    )
    gray = 0.5 + 0.35 * np.sin(xx * 6.0) * np.cos(yy * 6.0)
    sample_np = np.stack([gray, gray, gray], axis=0)[np.newaxis, ...].astype(np.float32)
    sample = torch.from_numpy(sample_np)

    # Capture reference output BEFORE stripping spectral norm so we prove parity
    with torch.no_grad():
        ref_out = model(sample).cpu().numpy()

    _strip_spectral_norm(model)

    onnx_path = output_dir / "ddcolor.onnx"
    print(f"  Exporting {onnx_path.name} (opset 17)...", flush=True)
    torch.onnx.export(
        model,
        sample,
        str(onnx_path),
        export_params=True,
        opset_version=17,
        do_constant_folding=True,
        input_names=["input"],
        output_names=["output"],
        dynamo=False,
    )

    session = ort.InferenceSession(str(onnx_path), providers=["CPUExecutionProvider"])
    ort_out = session.run(None, {"input": sample.cpu().numpy()})[0]
    if ref_out.shape != ort_out.shape:
        raise RuntimeError(f"[ddcolor] Shape mismatch: torch={ref_out.shape}, ort={ort_out.shape}")
    abs_diff = np.abs(ref_out - ort_out)
    max_diff = float(np.max(abs_diff))
    mean_diff = float(np.mean(abs_diff))
    print(
        f"[ddcolor] Torch vs ONNXRuntime max_abs_diff = {max_diff:.6f}, mean_abs_diff = {mean_diff:.6f}",
        flush=True,
    )
    if max_diff > DDCOLOR_MAX_DIFF:
        raise RuntimeError(
            f"[ddcolor] ONNX verification failed: max_abs_diff={max_diff:.6f} > {DDCOLOR_MAX_DIFF}"
        )
    if mean_diff > DDCOLOR_MEAN_DIFF:
        raise RuntimeError(
            f"[ddcolor] ONNX verification failed: mean_abs_diff={mean_diff:.6f} > {DDCOLOR_MEAN_DIFF}"
        )

    return onnx_path, sha256_file(onnx_path), max_diff, mean_diff, len(missing_keys), len(unexpected_keys)


def main() -> None:
    parser = argparse.ArgumentParser(description="Convert DDColor & ECCV16 to verified ONNX")
    parser.add_argument(
        "--output-dir",
        type=Path,
        default=Path("/tmp/colorize-models"),
        help="Directory to write ONNX models, checksums, and SOURCES.md",
    )
    args = parser.parse_args()

    output_dir: Path = args.output_dir.resolve()
    output_dir.mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory(prefix="convert-colorize-") as tmp:
        work_dir = Path(tmp)
        eccv_path, eccv_sha, eccv_diff, eccv_mean = convert_eccv16(output_dir, work_dir)
        dd_path, dd_sha, dd_diff, dd_mean, dd_missing, dd_unexpected = convert_ddcolor(
            output_dir, work_dir
        )

    checksums_path = output_dir / "colorize-models.sha256"
    checksums_path.write_text(
        f"{dd_sha}  {dd_path.name}\n{eccv_sha}  {eccv_path.name}\n",
        encoding="utf-8",
    )

    sources_path = output_dir / "SOURCES.md"
    sources_path.write_text(
        "\n".join(
            [
                "# Colorize Prebuilt ONNX Model Sources",
                "",
                "## 1. DDColor (`ddcolor.onnx`)",
                f"- **Code**: {DDCOLOR_REPO} (commit `{DDCOLOR_COMMIT}`)",
                f"- **Weights**: https://huggingface.co/{DDCOLOR_HF_REPO} (revision `{DDCOLOR_HF_REVISION}`, file `{DDCOLOR_HF_FILE}`)",
                "- **License**: Apache-2.0",
                "- **Export**: opset 17, input `1x3x512x512` float32 (L-only gray RGB in `[0,1]`), output `1x2x512x512` float32 (Lab `ab`)",
                f"- **SHA256**: `{dd_sha}`",
                f"- **State Dict Check**: missing_keys={dd_missing}, unexpected_keys={dd_unexpected}",
                f"- **Torch vs ONNXRuntime max_abs_diff**: `{dd_diff:.6f}` (limit `{DDCOLOR_MAX_DIFF}`)",
                f"- **Torch vs ONNXRuntime mean_abs_diff**: `{dd_mean:.6f}` (limit `{DDCOLOR_MEAN_DIFF}`)",
                "",
                "## 2. Zhang ECCV16 (`colorize-eccv16.onnx`)",
                f"- **Code**: {ECCV16_REPO} (commit `{ECCV16_COMMIT}`)",
                f"- **Weights**: {ECCV16_WEIGHTS_URL} ({ECCV16_EXPECTED_SIZE:,} bytes, sha256 prefix `{ECCV16_EXPECTED_SHA256_PREFIX}`)",
                "- **License**: BSD-2-Clause",
                "- **Export**: opset 17, input `1x1x256x256` float32 (`(L-50)/100`), output `1x2x256x256` float32 (Lab `ab`, `*110` included)",
                f"- **SHA256**: `{eccv_sha}`",
                f"- **Torch vs ONNXRuntime max_abs_diff**: `{eccv_diff:.6f}` (limit `{ECCV16_MAX_DIFF}`)",
                f"- **Torch vs ONNXRuntime mean_abs_diff**: `{eccv_mean:.6f}`",
                "",
            ]
        ),
        encoding="utf-8",
    )

    print("=== Conversion complete ===", flush=True)
    print(f"  {dd_path} ({dd_path.stat().st_size:,} bytes)", flush=True)
    print(f"  {eccv_path} ({eccv_path.stat().st_size:,} bytes)", flush=True)
    print(f"  {checksums_path}", flush=True)
    print(f"  {sources_path}", flush=True)


if __name__ == "__main__":
    main()
