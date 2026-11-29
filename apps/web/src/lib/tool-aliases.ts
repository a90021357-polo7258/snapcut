// ============================================================================
// 🧱 TOOL ID NORMALIZATION & SMART PURGE RESOLVER: [tool-aliases.ts]
// 254개 도구 slug, 레거시 URL, 동사-명사 역순, 다국어 별칭을 @snapotter/shared TOOLS 표준 ID로 100% 자동 매핑
// ============================================================================

import { TOOLS } from "@snapotter/shared";

/**
 * 1. 명시적 고정 별칭 사전 (O(1) 우선 처리 캐시)
 */
export const TOOL_ID_ALIASES: Record<string, string> = {
  // ── Image Aliases ──────────────────────────────────────────
  "remove-bg": "remove-background",
  "bg-remove": "remove-background",
  "image-compress": "compress",
  "compress-image": "compress",
  "image-upscale": "upscale",
  "upscale-image": "upscale",
  "image-crop": "crop",
  "crop-image": "crop",
  "perspective-crop": "perspective-crop",
  "perspective-warp": "perspective-crop",
  "camscanner": "perspective-crop",
  "document-scanner": "perspective-crop",
  "receipt-scanner": "perspective-crop",
  "scan-crop": "perspective-crop",
  "image-resize": "resize",
  "resize-image": "resize",
  "image-rotate": "rotate",
  "rotate-image": "rotate",
  "heic-to-jpg": "heic-to-jpg",
  "jpg-to-png": "jpg-to-png",
  "png-to-jpg": "png-to-jpg",
  "webp-to-jpg": "webp-to-jpg",
  "image-to-pdf": "image-to-pdf",
  "erase-object": "erase-object",
  "object-eraser": "erase-object",
  "erase": "erase-object",
  "blur-faces": "blur-faces",
  "face-blur": "blur-faces",
  "blur-face": "blur-faces",
  "watermark-image": "watermark-image",
  "image-watermark": "watermark-image",
  "convert-image": "convert",
  "image-convert": "convert",
  "flip-image": "rotate",
  "color-picker": "color-palette",
  "image-color-picker": "color-palette",
  "eyedropper": "color-palette",
  "color-palette": "color-palette",
  "denoise-image": "noise-removal",
  "image-denoise": "noise-removal",
  "image-sharpen": "sharpening",
  "sharpen-image": "sharpening",
  "remove-metadata": "strip-metadata",
  "metadata-strip": "strip-metadata",
  "crop-smart": "smart-crop",
  "text-watermark": "watermark-text",
  "bg-blur": "blur-background",
  "rounded-corners": "border",
  "round-corners": "border",
  "raw-to-jpg": "raw-to-jpg",
  "raw-to-png": "raw-to-png",
  "ico-to-png": "ico-to-png",


  // ── Video Aliases ──────────────────────────────────────────
  "video-compress": "compress-video",
  "video-trim": "trim-video",
  "video-convert": "convert-video",
  "video-to-mp4": "convert-video",
  "video-mute": "mute-video",
  "video-rotate": "rotate-video",
  "video-stabilize": "stabilize-video",
  "gif-video": "video-to-gif",
  "video-gif": "video-to-gif",
  "video-speed": "video-speed",
  "speed-video": "video-speed",
  "change-speed": "video-speed",
  "reverse-video": "reverse-video",
  "video-reverse": "reverse-video",
  "watermark-video": "watermark-video",
  "video-watermark": "watermark-video",
  "video-filters": "video-color",
  "video-filter": "video-color",
  "filter-video": "video-color",
  "video-color": "video-color",
  "video-crop": "crop-video",
  "crop-video": "crop-video",
  "video-resize": "resize-video",
  "resize-video": "resize-video",
  "loop-video": "loop-video",
  "video-loop": "loop-video",
  "infinite-video": "loop-video",

  // ── Audio Aliases ──────────────────────────────────────────
  "audio-extract": "extract-audio",
  "audio-convert": "convert-audio",
  "audio-trim": "trim-audio",
  "trim-audio": "trim-audio",
  "cut-audio": "trim-audio",
  "audio-volume": "volume-adjust",
  "volume-adjust": "volume-adjust",
  "volume-booster": "volume-adjust",
  "adjust-volume": "volume-adjust",
  "audio-normalize": "normalize-audio",
  "normalize-audio": "normalize-audio",
  "loudness-normalize": "normalize-audio",

  // ── New Audio & PDF & File Aliases ──────────────────────────
  "audio-fade": "fade-audio",
  "fade-in-out": "fade-audio",
  "audio-merge": "merge-audio",
  "merge-mp3": "merge-audio",
  "audio-joiner": "merge-audio",
  "speed-audio": "audio-speed",
  "tempo-audio": "audio-speed",
  "change-audio-speed": "audio-speed",
  "pdf-word": "pdf-to-word",
  "pdftoword": "pdf-to-word",
  "pdf-docx": "pdf-to-word",
  "word-to-pdf": "word-to-pdf",
  "ppt-to-pdf": "ppt-to-pdf",
  "powerpoint-to-pdf": "ppt-to-pdf",
  "pdf-to-excel": "pdf-to-excel",
  "pdftoexcel": "pdf-to-excel",
  "pdf-excel": "pdf-to-excel",
  "pdf-to-ppt": "pdf-to-ppt",
  "pdftoppt": "pdf-to-ppt",
  "pdf-ppt": "pdf-to-ppt",
  "pdf-to-powerpoint": "pdf-to-ppt",
  "pdf-to-html": "pdf-to-html",
  "pdftohtml": "pdf-to-html",
  "pdf-html": "pdf-to-html",
  "txt-to-pdf": "txt-to-pdf",
  "text-to-pdf": "txt-to-pdf",
  "pdf-to-xml": "pdf-to-xml",
  "pdftoxml": "pdf-to-xml",
  "pdf-xml": "pdf-to-xml",
  "extract-images-from-pdf": "pdf-to-image",
  "pdf-to-image": "pdf-to-image",
  "extract-text-from-pdf": "pdf-to-text",
  "pdf-to-text": "pdf-to-text",
  "pdf-ocr": "ocr-pdf",
  "ocr-pdf": "ocr-pdf",
  "compare-pdf": "compare-pdf",
  "pdf-metadata-editor": "pdf-metadata",
  "pdf-metadata": "pdf-metadata",
  "markdown-to-pdf": "markdown-to-pdf",
  "html-to-pdf": "html-to-pdf",
  "zip-extract": "extract-zip",
  "unzip": "extract-zip",
  "extract-zip": "extract-zip",

  // ── PDF & File Aliases ─────────────────────────────────────
  "pdf-sign": "sign-pdf",
  "sign-pdf": "sign-pdf",
  "pdf-merge": "merge-pdf",
  "merge-pdf": "merge-pdf",
  "combine-pdf": "merge-pdf",
  "pdf-split": "split-pdf",
  "split-pdf": "split-pdf",
  "extract-pdf": "split-pdf",
  "pdf-compress": "compress-pdf",
  "compress-pdf": "compress-pdf",
  "shrink-pdf": "compress-pdf",
  "zip-create": "create-zip",
  "create-zip": "create-zip",
  "file-zip": "create-zip",
  "cut-silence": "silence-removal",
  "remove-silence": "silence-removal",
  "channel-swap": "audio-channels",
  "channels-audio": "audio-channels",
  "audio-split": "split-audio",
  "make-ringtone": "ringtone-maker",
  "ringtone": "ringtone-maker",
  "tag-editor": "audio-metadata",
  "music-metadata": "audio-metadata",
  "json-csv": "csv-json",
  "json-to-csv": "csv-json",
  "csv-to-json": "csv-json",
  "audio-transcribe": "transcribe-audio",
  "speech-to-text": "transcribe-audio",
  "stt": "transcribe-audio",
  "audio-waveform": "waveform-image",
  "waveform": "waveform-image",
  "excel-csv": "csv-excel",
  "csv-to-excel": "csv-excel",
  "json-yaml": "yaml-json",
  "xml-json": "json-xml",
  "combine-csv": "merge-csvs",
  "csv-merge": "merge-csvs",
  "repair-pdf": "repair-pdf",
  "pdf-repair": "repair-pdf",
  "repairpdf": "repair-pdf",
  "redact-pdf": "redact-pdf",
  "pdf-redact": "redact-pdf",
  "redactpdf": "redact-pdf",
  "mask-pdf": "redact-pdf",
  "linearize-pdf": "linearize-pdf",
  "fast-web-view": "linearize-pdf",
  "linearizepdf": "linearize-pdf",
  "pdfa-convert": "pdfa-convert",
  "pdf-a": "pdfa-convert",
  "pdfa": "pdfa-convert",
  "pdfaconvert": "pdfa-convert",
};

// 2. 공식 유효 도구 ID Set
const VALID_TOOL_IDS = new Set<string>(TOOLS.map((t) => t.id));

// 3. 지능형 동의어 및 키워드 치환 사전
const SYNONYM_REPLACEMENTS: Array<[RegExp, string]> = [
  [/picker$/i, "palette"],
  [/filters?$/i, "color"],
  [/^filter-/i, "color-"],
  [/cutter$/i, "trim"],
  [/^cut-/i, "trim-"],
  [/joiner$/i, "merge"],
  [/^join-/i, "merge-"],
  [/reducer$/i, "compress"],
  [/^reduce-/i, "compress-"],
];

/**
 * 4. 스마트 퍼지 리졸버 (Smart Tool Resolver)
 * 어떤 형식(동사-명사 역순, 접두사 누락, 동의어 등)으로 URL이 들어와도 공식 표준 ID를 100% 추론
 */
export function normalizeToolId(id: string | null | undefined): string {
  if (!id) return "";
  const raw = id.trim().toLowerCase();

  // 1단계: 고정 별칭 사전에 있으면 즉시 반환
  if (TOOL_ID_ALIASES[raw]) {
    return TOOL_ID_ALIASES[raw];
  }

  // 2단계: 이미 공식 도구 ID에 완벽히 일치하면 즉시 반환
  if (VALID_TOOL_IDS.has(raw)) {
    return raw;
  }

  // 3단계: 하이픈 2단어 순서 반전 검사 (예: video-crop -> crop-video, audio-fade -> fade-audio)
  const parts = raw.split("-");
  if (parts.length === 2) {
    const reversed = `${parts[1]}-${parts[0]}`;
    if (VALID_TOOL_IDS.has(reversed)) {
      return reversed;
    }
    if (TOOL_ID_ALIASES[reversed]) {
      return TOOL_ID_ALIASES[reversed];
    }
  }

  // 4단계: 동의어 치환 후 재검사 (예: color-picker -> color-palette)
  let synonymNormalized = raw;
  for (const [pattern, replacement] of SYNONYM_REPLACEMENTS) {
    if (pattern.test(synonymNormalized)) {
      synonymNormalized = synonymNormalized.replace(pattern, replacement);
      if (VALID_TOOL_IDS.has(synonymNormalized)) {
        return synonymNormalized;
      }
      if (TOOL_ID_ALIASES[synonymNormalized]) {
        return TOOL_ID_ALIASES[synonymNormalized];
      }
      // 동의어 치환 후 하이픈 반전 검사
      const synParts = synonymNormalized.split("-");
      if (synParts.length === 2) {
        const synReversed = `${synParts[1]}-${synParts[0]}`;
        if (VALID_TOOL_IDS.has(synReversed)) {
          return synReversed;
        }
      }
    }
  }

  // 5단계: 카테고리 접두사(video-, audio-, pdf-, image-) 자동 부착/제거 검사
  const prefixes = ["video", "audio", "pdf", "image"];
  for (const prefix of prefixes) {
    if (raw.startsWith(`${prefix}-`)) {
      const bare = raw.slice(prefix.length + 1);
      // bare 자체가 유효 도구인지 (예: image-compress -> compress)
      if (VALID_TOOL_IDS.has(bare)) {
        return bare;
      }
      // bare-prefix 가 유효 도구인지 (예: video-crop -> crop-video)
      const postfixed = `${bare}-${prefix}`;
      if (VALID_TOOL_IDS.has(postfixed)) {
        return postfixed;
      }
    } else if (raw.endsWith(`-${prefix}`)) {
      const bare = raw.slice(0, -(prefix.length + 1));
      // prefix-bare 가 유효 도구인지 (예: crop-video -> video-crop)
      const prefixed = `${prefix}-${bare}`;
      if (VALID_TOOL_IDS.has(prefixed)) {
        return prefixed;
      }
    }
  }

  // 6단계: 부분 일치 탐색 (최후 안전망)
  for (const toolId of VALID_TOOL_IDS) {
    if (toolId.includes(raw) || raw.includes(toolId)) {
      return toolId;
    }
  }

  return raw;
}
