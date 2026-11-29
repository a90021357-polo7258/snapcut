"""AI photo colorization using DDColor ONNX model.

Converts grayscale / black-and-white photos to full color using the DDColor
dual-decoder architecture. Falls back to a lightweight OpenCV DNN colorizer
when the DDColor model is unavailable.
"""
import sys
import json
import os

try:
    import numpy as np
    import cv2
    from PIL import Image
except ImportError as _e:
    _msg = str(_e)
    _hint = "Fix with: apt-get install -y libgl1" if "libGL" in _msg else "Install opencv-python-headless, numpy, and Pillow."
    print(json.dumps({"error": f"Missing dependency: {_msg}. {_hint}"}))
    sys.exit(1)


def emit_progress(percent, stage):
    """Emit structured progress to stderr for bridge.ts to capture."""
    print(json.dumps({"progress": percent, "stage": stage}), file=sys.stderr, flush=True)


_MODELS_BASE = os.environ.get("MODELS_PATH", "/opt/models")

DDCOLOR_MODEL_PATH = os.environ.get(
    "DDCOLOR_MODEL_PATH",
    os.path.join(_MODELS_BASE, "ddcolor", "ddcolor.onnx"),
)

# Fast colorizer ONNX model path (Zhang ECCV16, BSD-2-Clause)
COLORIZE_FAST_MODEL_PATH = os.environ.get(
    "COLORIZE_FAST_MODEL_PATH",
    os.path.join(_MODELS_BASE, "colorize-eccv16", "colorize-eccv16.onnx"),
)


def prepare_ddcolor_input(img_bgr, model_size=512):
    """Prepare DDColor input matching upstream piddnad/DDColor pipeline.

    Returns (orig_lab_float32, input_nchw_float32):
      - orig_lab_float32: (H, W, 3) float32 Lab with L in [0, 100], a/b in [-127, 127]
      - input_nchw_float32: (1, 3, model_size, model_size) float32 L-only gray RGB in [0, 1]
    """
    img_float = (img_bgr.astype(np.float32)) / 255.0
    orig_lab = cv2.cvtColor(img_float, cv2.COLOR_BGR2Lab)

    img_resized = cv2.resize(img_float, (model_size, model_size))
    img_l = cv2.cvtColor(img_resized, cv2.COLOR_BGR2Lab)[:, :, :1]
    img_gray_lab = np.concatenate(
        (img_l, np.zeros_like(img_l), np.zeros_like(img_l)), axis=-1
    )
    img_gray_rgb = cv2.cvtColor(img_gray_lab, cv2.COLOR_LAB2RGB)
    img_nchw = np.transpose(img_gray_rgb, (2, 0, 1))[np.newaxis, ...].astype(np.float32)
    return orig_lab, img_nchw


def postprocess_lab_ab(orig_lab, ab_pred, intensity=1.0):
    """Combine predicted float32 Lab ab channels with original float32 L channel."""
    orig_h, orig_w = orig_lab.shape[:2]
    orig_l = orig_lab[:, :, 0:1]

    ab_a = cv2.resize(ab_pred[0].astype(np.float32), (orig_w, orig_h))
    ab_b = cv2.resize(ab_pred[1].astype(np.float32), (orig_w, orig_h))

    ab_a = np.clip(ab_a, -128.0, 127.0)
    ab_b = np.clip(ab_b, -128.0, 127.0)

    if intensity < 1.0:
        orig_a = orig_lab[:, :, 1]
        orig_b = orig_lab[:, :, 2]
        ab_a = orig_a * (1.0 - intensity) + ab_a * intensity
        ab_b = orig_b * (1.0 - intensity) + ab_b * intensity

    output_lab = np.concatenate(
        (orig_l, ab_a[:, :, np.newaxis], ab_b[:, :, np.newaxis]), axis=-1
    ).astype(np.float32)
    output_bgr = cv2.cvtColor(output_lab, cv2.COLOR_LAB2BGR)
    return np.clip(output_bgr * 255.0, 0.0, 255.0).round().astype(np.uint8)


def colorize_ddcolor(img_bgr, intensity):
    """Colorize using DDColor ONNX model."""
    from gpu import safe_onnx_session

    emit_progress(15, "Loading DDColor model")

    session, _device = safe_onnx_session(DDCOLOR_MODEL_PATH)
    input_name = session.get_inputs()[0].name
    input_shape = session.get_inputs()[0].shape
    # Dynamic dims are strings ('w', 'h'), so default to 512 if not int
    model_size = input_shape[2] if len(input_shape) == 4 and isinstance(input_shape[2], int) else 512

    emit_progress(25, "Preprocessing image")
    orig_lab, img_nchw = prepare_ddcolor_input(img_bgr, model_size)

    emit_progress(40, "Running AI colorization")

    # Run inference - model outputs predicted Lab ab channels (1, 2, H, W)
    output = session.run(None, {input_name: img_nchw})[0]

    emit_progress(75, "Post-processing colors")
    result_bgr = postprocess_lab_ab(orig_lab, output[0], intensity)
    return result_bgr, "ddcolor"


def colorize_opencv(img_bgr, intensity):
    """Fast colorization using Zhang ECCV16 ONNX model (keeps 'opencv' method name for API/UI compatibility)."""
    from gpu import safe_onnx_session

    emit_progress(15, "Loading fast colorizer")

    session, _device = safe_onnx_session(COLORIZE_FAST_MODEL_PATH)
    input_name = session.get_inputs()[0].name

    emit_progress(25, "Preprocessing image")

    img_float = img_bgr.astype(np.float32) / 255.0
    orig_lab = cv2.cvtColor(img_float, cv2.COLOR_BGR2Lab)
    orig_l = orig_lab[:, :, 0]

    # Resize L channel to 256x256 and normalize: (L - 50) / 100
    l_resized = cv2.resize(orig_l, (256, 256))
    l_norm = ((l_resized - 50.0) / 100.0).astype(np.float32)
    l_input = l_norm[np.newaxis, np.newaxis, :, :]

    emit_progress(40, "Running colorization")

    # Model outputs Lab ab (1, 2, 256, 256) with x110 denormalization already applied
    ab_out = session.run(None, {input_name: l_input})[0][0]

    emit_progress(75, "Post-processing colors")
    result_bgr = postprocess_lab_ab(orig_lab, ab_out, intensity)
    return result_bgr, "opencv"


def main():
    input_path = sys.argv[1]
    output_path = sys.argv[2]
    settings = json.loads(sys.argv[3]) if len(sys.argv) > 3 else {}

    intensity = float(settings.get("intensity", 1.0))
    model_choice = settings.get("model", "auto")

    try:
        emit_progress(5, "Opening image")
        img_bgr = cv2.imread(input_path, cv2.IMREAD_COLOR)
        if img_bgr is None:
            # Try with Pillow for formats OpenCV can't read
            pil_img = Image.open(input_path).convert("RGB")
            img_bgr = cv2.cvtColor(np.array(pil_img), cv2.COLOR_RGB2BGR)

        orig_h, orig_w = img_bgr.shape[:2]
        result_bgr = None
        method = "unknown"

        if model_choice in ("auto", "ddcolor"):
            try:
                if not os.path.exists(DDCOLOR_MODEL_PATH):
                    raise FileNotFoundError(f"DDColor model not found: {DDCOLOR_MODEL_PATH}")
                result_bgr, method = colorize_ddcolor(img_bgr, intensity)
            except Exception as e:
                import traceback
                print(f"[colorize] DDColor failed: {e}", file=sys.stderr, flush=True)
                if model_choice == "ddcolor":
                    traceback.print_exc(file=sys.stderr)
                    print(json.dumps({
                        "success": False,
                        "error": (
                            f"DDColor is not available: {e}. "
                            "Install the colorize feature or use model=opencv for basic colorization."
                        ),
                    }))
                    sys.exit(1)
                else:
                    print(f"[colorize] Falling back to fast ECCV16 ONNX in auto mode: {e}", file=sys.stderr, flush=True)
                    try:
                        if os.path.exists(COLORIZE_FAST_MODEL_PATH):
                            result_bgr, method = colorize_opencv(img_bgr, intensity)
                        else:
                            print("[colorize] No colorize model available, using original image", file=sys.stderr, flush=True)
                            result_bgr = img_bgr
                            method = "passthrough"
                    except Exception as fallback_e:
                        print(f"[colorize] Fast fallback failed ({fallback_e}), using original image", file=sys.stderr, flush=True)
                        result_bgr = img_bgr
                        method = "passthrough"

        elif model_choice == "opencv":
            try:
                if not os.path.exists(COLORIZE_FAST_MODEL_PATH):
                    raise FileNotFoundError(f"Fast colorize model not found: {COLORIZE_FAST_MODEL_PATH}")
                result_bgr, method = colorize_opencv(img_bgr, intensity)
            except Exception as e:
                import traceback
                print(f"[colorize] Fast colorizer failed: {e}", file=sys.stderr, flush=True)
                traceback.print_exc(file=sys.stderr)
                raise

        else:
            print(json.dumps({
                "success": False,
                "error": f"Unknown model '{model_choice}'. Use 'auto', 'ddcolor', or 'opencv'.",
            }))
            sys.exit(1)

        emit_progress(90, "Saving result")

        # Save output as PNG (API route handles format conversion)
        cv2.imwrite(output_path, result_bgr)

        print(json.dumps({
            "success": True,
            "width": orig_w,
            "height": orig_h,
            "method": method,
            "output_path": output_path,
        }))

    except Exception as e:
        print(json.dumps({"success": False, "error": str(e)}))
        sys.exit(1)


if __name__ == "__main__":
    main()
