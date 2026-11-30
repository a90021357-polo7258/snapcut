#!/usr/bin/env bash
set -euo pipefail

# ──────────────────────────────────────────────────────────────────────────────
# verify-bundle.sh -- Verify an AI bundle tarball inside the Docker container
#
# Usage: verify-bundle.sh <bundleId> <arch>
#
#   bundleId  - One of: background-removal, face-detection, object-eraser-colorize,
#               upscale-enhance, photo-restoration, ocr, transcription
#   arch      - Architecture variant: amd64-gpu or arm64-cpu
#
# Expects:
#   /bundles/<bundleId>-<arch>.tar.gz       (read-only mount)
#   /bundles/<bundleId>-<arch>.tar.gz.sha256
#   /fixtures/                              (test fixtures: image/valid/, audio/valid/, read-only mount)
#
# Runs with --entrypoint bash (no entrypoint bootstrap), so uses /opt/venv
# directly rather than /data/ai/venv.
#
# Exit codes: 0=pass, 1=integrity, 2=import, 3=smoke
# ──────────────────────────────────────────────────────────────────────────────

BUNDLE_ID="${1:?Usage: verify-bundle.sh <bundleId> <arch>}"
ARCH="${2:?Usage: verify-bundle.sh <bundleId> <arch>}"

ARCHIVE="/bundles/${BUNDLE_ID}-${ARCH}.tar.gz"
SHA_FILE="/bundles/${BUNDLE_ID}-${ARCH}.tar.gz.sha256"
STAGING="/tmp/verify-staging"

VENV="/opt/venv"
PYTHON="${VENV}/bin/python3"

export MODELS_PATH="${MODELS_PATH:-/tmp/verify-models}"
export U2NET_HOME="${MODELS_PATH}/rembg"
export PYTHONPATH="/app/packages/ai/python"
export SNAPOTTER_GPU=0
export CUDA_VISIBLE_DEVICES=""
export PYTHONFAULTHANDLER=1

# ── Helpers ──────────────────────────────────────────────────────────────────

log() {
  echo "=== $* ==="
}

pass() {
  echo -e "\033[32mPASS: $*\033[0m"
}

fail() {
  local msg="$1"
  local code="${2:-1}"
  echo -e "\033[31mFAIL: ${msg}\033[0m" >&2
  exit "${code}"
}

run_python() {
  "${PYTHON}" "$@"
}

SITE_PACKAGES="$(run_python -c "import sysconfig; print(sysconfig.get_path('purelib') or '')")"
[[ -n "${SITE_PACKAGES}" && -d "${SITE_PACKAGES}" ]] || fail "Could not resolve valid site-packages directory: '${SITE_PACKAGES}'" 1

dump_err() {
  local err_file="$1"
  local lines="${2:-40}"
  if [[ -s "${err_file}" ]]; then
    echo "--- last ${lines} lines of ${err_file} ---" >&2
    tail -n "${lines}" "${err_file}" >&2
  fi
}

describe_exit_code() {
  local rc="$1"
  case "${rc}" in
    124) echo "${rc} (시간 초과)" ;;
    139) echo "${rc} (충돌(segfault))" ;;
    134) echo "${rc} (abort)" ;;
    *)   echo "${rc}" ;;
  esac
}

check_imports() {
  local mods="$1"
  for mod in ${mods}; do
    local err_file="/tmp/verify-import-${mod}.err"
    if run_python -c "import ${mod}" 2>"${err_file}"; then
      pass "import ${mod}"
    else
      dump_err "${err_file}" 20
      fail "import ${mod} failed" 2
    fi
  done
}

# ── Phase 1: Integrity Checks ───────────────────────────────────────────────

log "Phase 1: Integrity Checks"

if [[ ! -f "${ARCHIVE}" ]]; then
  fail "Tarball not found: ${ARCHIVE}"
fi
pass "Tarball exists"

if [[ ! -f "${SHA_FILE}" ]]; then
  fail "SHA256 file not found: ${SHA_FILE}"
fi
pass "SHA256 file exists"

EXPECTED_SHA="$(cat "${SHA_FILE}" | awk '{print $1}')"
ACTUAL_SHA="$(sha256sum "${ARCHIVE}" | awk '{print $1}')"

if [[ "${EXPECTED_SHA}" != "${ACTUAL_SHA}" ]]; then
  fail "SHA256 mismatch: expected=${EXPECTED_SHA} actual=${ACTUAL_SHA}"
fi
pass "SHA256 checksum matches"

rm -rf "${STAGING}"
mkdir -p "${STAGING}"
tar -xzf "${ARCHIVE}" -C "${STAGING}"
pass "Tarball extracted to ${STAGING}"

if [[ ! -f "${STAGING}/bundle.json" ]]; then
  fail "bundle.json not found in archive"
fi

# Validate required fields in bundle.json
run_python -c "
import json, sys
with open('${STAGING}/bundle.json') as f:
    b = json.load(f)
for field in ('bundleId', 'arch', 'version', 'models'):
    if field not in b:
        print(f'Missing required field: {field}', file=sys.stderr)
        sys.exit(1)
print(f'  bundleId={b[\"bundleId\"]} arch={b[\"arch\"]} version={b[\"version\"]} models={len(b[\"models\"])}')
" || fail "bundle.json missing required fields"
pass "bundle.json valid"

# ── Phase 2: Installation ────────────────────────────────────────────────────

log "Phase 2: Installation"

if [[ -d "${STAGING}/site-packages" ]]; then
  cp -a "${STAGING}/site-packages/." "${SITE_PACKAGES}/"
  pass "site-packages merged into ${SITE_PACKAGES}"
else
  echo "  No site-packages/ in bundle, skipping"
fi

mkdir -p "${MODELS_PATH}"
if [[ -d "${STAGING}/models" ]]; then
  cp -a "${STAGING}/models/." "${MODELS_PATH}/"
  pass "Models copied to ${MODELS_PATH}"
else
  echo "  No models/ in bundle, skipping"
fi

if [[ -d "${STAGING}/fixups" ]]; then
  WHEELS=("${STAGING}/fixups"/*.whl)
  if [[ -f "${WHEELS[0]}" ]]; then
    run_python -m pip install --no-index --no-cache-dir "${STAGING}/fixups"/*.whl 2>/dev/null
    pass "Fixup wheels installed"
  else
    echo "  No .whl files in fixups/, skipping"
  fi
else
  echo "  No fixups/ directory, skipping"
fi

rm -rf "${STAGING}"
pass "Staging cleaned up"

df -h

# ── Phase 3: Import Checks ──────────────────────────────────────────────────

log "Phase 3: Import Checks"

case "${BUNDLE_ID}" in
  background-removal)
    check_imports "rembg onnxruntime"
    ;;
  face-detection)
    check_imports "mediapipe"
    ;;
  object-eraser-colorize)
    check_imports "onnxruntime cv2"
    ;;
  upscale-enhance)
    check_imports "torch torchvision realesrgan basicsr"
    ;;
  photo-restoration)
    check_imports "torch onnxruntime mediapipe"
    ;;
  ocr)
    # scipy/scikit-learn ship inside this bundle via paddleocr's dependency
    # closure. Importing them here (not just paddleocr) catches a numpy-2.x-ABI
    # strand on the numpy==1.26.4 base; the "numpy.dtype size changed" class
    # that a paddleocr-only import misses because paddle lazy-loads them.
    if ldconfig -p 2>/dev/null | grep -q "libcuda\.so\.1"; then
      check_imports "paddleocr paddle scipy sklearn"
    else
      echo "GPU 없음: paddle import 생략 (앱은 Tesseract 로 전환)"
      check_imports "paddleocr scipy sklearn"
      if run_python -c "import importlib.util, sys; sys.exit(0 if importlib.util.find_spec('paddle') else 1)"; then
        pass "paddle package installed (find_spec)"
      else
        fail "paddle package not found (find_spec)" 2
      fi
    fi
    ;;
  transcription)
    check_imports "faster_whisper"
    ;;
  *)
    fail "Unknown bundle: ${BUNDLE_ID}" 2
    ;;
esac

pass "All imports OK for ${BUNDLE_ID}"

# ── Phase 4: Functional Smoke Tests ─────────────────────────────────────────

log "Phase 4: Functional Smoke Tests"

AI_SCRIPTS="/app/packages/ai/python"

smoke_background_removal() {
  local input="/fixtures/image/valid/test-200x150.png"
  [[ -f "$input" ]] || fail "Fixture missing: $input" 3
  local output="/tmp/verify-smoke-rembg.png"
  local err_file="/tmp/verify-smoke-${BUNDLE_ID}.err"
  local rc=0
  timeout 300 "${PYTHON}" "${AI_SCRIPTS}/remove_bg.py" "${input}" "${output}" 2>"${err_file}" || rc=$?
  if [[ ! -f "${output}" || ! -s "${output}" ]]; then
    dump_err "${err_file}" 40
    fail "remove_bg output missing or empty (exit $(describe_exit_code "${rc}"))" 3
  fi
  # Verify it's a valid PNG (check magic bytes)
  if ! run_python -c "
import sys
with open('${output}', 'rb') as f:
    magic = f.read(8)
if magic[:4] != b'\\x89PNG':
    sys.exit(1)
"; then
    dump_err "${err_file}" 40
    fail "remove_bg output is not a valid PNG (exit $(describe_exit_code "${rc}"))" 3
  fi
  pass "remove_bg produced valid PNG output"
}

smoke_face_detection() {
  local input="/fixtures/image/valid/sample-photo.jpg"
  [[ -f "$input" ]] || fail "Fixture missing: $input" 3
  local output="/tmp/verify-smoke-faces.png"
  local err_file="/tmp/verify-smoke-${BUNDLE_ID}.err"
  local rc=0
  timeout 300 "${PYTHON}" "${AI_SCRIPTS}/detect_faces.py" "${input}" "${output}" 2>"${err_file}" || rc=$?
  if [[ ! -f "${output}" ]]; then
    dump_err "${err_file}" 40
    fail "detect_faces output missing (exit $(describe_exit_code "${rc}"))" 3
  fi
  pass "detect_faces produced output"
}

smoke_object_eraser_colorize() {
  local input="/tmp/verify-smoke-gray.png"
  # Create a grayscale test image from a real photo fixture when available
  run_python -c "
import os
from PIL import Image
src = '/fixtures/image/valid/sample-photo.jpg' if os.path.exists('/fixtures/image/valid/sample-photo.jpg') else '/fixtures/image/valid/test-100x100.jpg'
if os.path.exists(src):
    img = Image.open(src).convert('L').resize((128, 128))
else:
    img = Image.new('L', (128, 128), 128)
img.save('${input}')
" || fail "failed to create grayscale smoke input" 3

  for model in ddcolor opencv; do
    local output="/tmp/verify-smoke-color-${model}.png"
    local err_file="/tmp/verify-smoke-${BUNDLE_ID}-${model}.err"
    local rc=0
    timeout 300 "${PYTHON}" "${AI_SCRIPTS}/colorize.py" "${input}" "${output}" "{\"model\":\"${model}\"}" 2>"${err_file}" || rc=$?
    if [[ "${rc}" -ne 0 ]]; then
      dump_err "${err_file}" 40
      fail "colorize (${model}) failed (exit $(describe_exit_code "${rc}"))" 3
    fi
    if [[ ! -f "${output}" || ! -s "${output}" ]]; then
      dump_err "${err_file}" 40
      fail "colorize (${model}) output missing or empty (exit $(describe_exit_code "${rc}"))" 3
    fi
    if ! run_python -c "
import sys
import cv2
import numpy as np
img = cv2.imread('${output}', cv2.IMREAD_COLOR)
if img is None:
    print('Failed to read colorize output', file=sys.stderr)
    sys.exit(1)
hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
mean_sat = float(hsv[:, :, 1].mean())
print(f'  colorize (${model}) mean saturation: {mean_sat:.2f}')
if mean_sat < 2.0:
    print(f'Output appears grayscale (mean_sat={mean_sat:.2f} < 2.0)', file=sys.stderr)
    sys.exit(1)
"; then
      dump_err "${err_file}" 40
      fail "colorize (${model}) output remained grayscale" 3
    fi
    pass "colorize (${model}) produced colorized output"
  done
}

smoke_upscale_enhance() {
  local input="/fixtures/image/valid/test-100x100.jpg"
  [[ -f "$input" ]] || fail "Fixture missing: $input" 3
  local output="/tmp/verify-smoke-upscale.png"
  local err_file="/tmp/verify-smoke-${BUNDLE_ID}.err"
  local rc=0
  timeout 300 "${PYTHON}" "${AI_SCRIPTS}/upscale.py" "${input}" "${output}" '{"scale":2}' 2>"${err_file}" || rc=$?
  if [[ ! -f "${output}" || ! -s "${output}" ]]; then
    dump_err "${err_file}" 40
    fail "upscale output missing or empty (exit $(describe_exit_code "${rc}"))" 3
  fi
  if ! run_python -c "
from PIL import Image
inp = Image.open('${input}')
out = Image.open('${output}')
if out.width <= inp.width or out.height <= inp.height:
    print(f'Output {out.size} not larger than input {inp.size}')
    exit(1)
print(f'  Upscale: {inp.size} -> {out.size}')
"; then
    dump_err "${err_file}" 40
    fail "upscale output dimensions not larger than input (exit $(describe_exit_code "${rc}"))" 3
  fi
  pass "upscale produced larger output"
}

smoke_photo_restoration() {
  local input="/fixtures/image/valid/test-100x100.jpg"
  [[ -f "$input" ]] || fail "Fixture missing: $input" 3
  local output="/tmp/verify-smoke-restore.png"
  local err_file="/tmp/verify-smoke-${BUNDLE_ID}.err"
  local rc=0
  timeout 300 "${PYTHON}" "${AI_SCRIPTS}/restore.py" "${input}" "${output}" 2>"${err_file}" || rc=$?
  if [[ ! -f "${output}" || ! -s "${output}" ]]; then
    dump_err "${err_file}" 40
    fail "restore output missing or empty (exit $(describe_exit_code "${rc}"))" 3
  fi
  pass "restore produced output"
}

smoke_ocr() {
  local input="/tmp/verify-smoke-ocr.png"
  # Generate a 400x100 image with large, clear text for reliable OCR
  run_python -c "
from PIL import Image, ImageDraw, ImageFont
img = Image.new('RGB', (400, 100), 'white')
draw = ImageDraw.Draw(img)
try:
    font = ImageFont.load_default(size=40)
except TypeError:
    font = ImageFont.load_default()
draw.text((20, 20), 'Hello SnapOtter', fill='black', font=font)
img.save('${input}')
" 2>/dev/null
  local result
  local err_file="/tmp/verify-smoke-${BUNDLE_ID}.err"
  local rc=0
  result="$(timeout 300 "${PYTHON}" "${AI_SCRIPTS}/ocr.py" "${input}" '{"quality":"balanced","enhance":false}' 2>"${err_file}")" || rc=$?
  # Check stdout JSON has success=true and non-empty text
  if ! echo "${result}" | run_python -c "
import json, sys
data = json.load(sys.stdin)
if not data.get('success'):
    print('OCR did not return success=true', file=sys.stderr)
    sys.exit(1)
text = data.get('text', '')
if not text.strip():
    print('OCR returned empty text', file=sys.stderr)
    sys.exit(1)
engine = data.get('engine')
if engine:
    print(f'  OCR engine: {engine}')
print(f'  OCR text: {text[:80]}')
"; then
    dump_err "${err_file}" 40
    echo "--- ocr stdout ---" >&2
    printf '%s\n' "${result:0:2000}" >&2
    fail "OCR smoke test assertion failed (exit $(describe_exit_code "${rc}"))" 3
  fi
  pass "ocr returned valid result"
}

smoke_transcription() {
  local input="/fixtures/audio/valid/speech-10s.wav"
  [[ -f "$input" ]] || fail "Fixture missing: $input" 3
  local result
  local err_file="/tmp/verify-smoke-${BUNDLE_ID}.err"
  local rc=0
  result="$(timeout 300 "${PYTHON}" "${AI_SCRIPTS}/transcribe.py" "${input}" 2>"${err_file}")" || rc=$?
  # Check stdout JSON has success=true and non-empty segments
  if ! echo "${result}" | run_python -c "
import json, sys
data = json.load(sys.stdin)
if not data.get('success'):
    print('Transcription did not return success=true', file=sys.stderr)
    sys.exit(1)
segments = data.get('segments', [])
if not segments:
    print('Transcription returned empty segments', file=sys.stderr)
    sys.exit(1)
print(f'  Transcription segments: {len(segments)}')
"; then
    dump_err "${err_file}" 40
    echo "--- transcribe stdout ---" >&2
    printf '%s\n' "${result:0:2000}" >&2
    echo "--- pip list (onnxruntime/ctranslate2/faster-whisper/av) ---" >&2
    "${PYTHON}" -m pip list 2>/dev/null | grep -iE 'onnxruntime|ctranslate2|faster-whisper|av' >&2 || true
    echo "--- transcription diagnostics ---" >&2
    timeout 120 "${PYTHON}" -c "import onnxruntime as o; print(o.__version__, o.get_available_providers())" >&2 || true
    timeout 120 "${PYTHON}" -c "from faster_whisper.vad import get_vad_model; get_vad_model(); print('VAD OK')" >&2 || true
    timeout 120 "${PYTHON}" -c "import ctranslate2; print(ctranslate2.__version__, ctranslate2.get_cuda_device_count())" >&2 || true
    fail "Transcription smoke test assertion failed (exit $(describe_exit_code "${rc}"))" 3
  fi
  pass "transcribe returned valid result"
}

case "${BUNDLE_ID}" in
  background-removal)    smoke_background_removal ;;
  face-detection)        smoke_face_detection ;;
  object-eraser-colorize) smoke_object_eraser_colorize ;;
  upscale-enhance)       smoke_upscale_enhance ;;
  photo-restoration)     smoke_photo_restoration ;;
  ocr)                   smoke_ocr ;;
  transcription)         smoke_transcription ;;
esac

# ── Done ─────────────────────────────────────────────────────────────────────

log "All phases passed for ${BUNDLE_ID} (${ARCH})"
exit 0
