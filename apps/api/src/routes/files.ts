import { randomUUID } from "node:crypto";
import { extname } from "node:path";
import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import sharp from "sharp";
import { readImageDimensions } from "../lib/exiftool.js";
import { validateImageBuffer } from "../lib/file-validation.js";
import { sanitizeFilename } from "../lib/filename.js";
import { decodeToSharpCompat, needsCliDecode } from "../lib/format-decoders.js";
import { decodeHeic } from "../lib/heic-converter.js";
import { getObjectSize, getObjectStream, putObject } from "../lib/object-storage.js";
import { isSvgBuffer, sanitizeSvg } from "../lib/svg-sanitize.js";

/**
 * 만료된 다운로드 링크용 다국어 안내 사전 (Accept-Language 기반)
 */
const EXPIRED_DOWNLOAD_COPY: Record<string, { lang: string; title: string; message: string; back: string }> = {
  ko: {
    lang: "ko",
    title: "파일을 찾을 수 없거나 보관 기간이 지남",
    message: "파일이 없거나 보관 기간(약 1시간)이 지났습니다. 다시 변환해 주세요.",
    back: "도구 페이지로 돌아가기",
  },
  en: {
    lang: "en",
    title: "File Unavailable or Expired",
    message: "The file does not exist or has expired after the retention period (about 1 hour). Please convert it again.",
    back: "Back to tool page",
  },
  ja: {
    lang: "ja",
    title: "ファイルが見つからないか保管期限切れ",
    message: "ファイルが存在しないか、保管期間（約1時間）を過ぎました。もう一度変換してください。",
    back: "ツールページに戻る",
  },
  "zh-CN": {
    lang: "zh-CN",
    title: "文件不存在或已过期",
    message: "文件不存在或已超过保留期限（约1小时），请重新转换。",
    back: "返回工具页面",
  },
  "zh-TW": {
    lang: "zh-TW",
    title: "檔案不存在或已過期",
    message: "檔案不存在或已超過保留期限（約1小時），請重新轉換。",
    back: "返回工具頁面",
  },
  es: {
    lang: "es",
    title: "Archivo no disponible o caducado",
    message: "El archivo no existe o ha caducado tras el período de retención (aprox. 1 hora). Vuelve a convertirlo.",
    back: "Volver a la herramienta",
  },
  fr: {
    lang: "fr",
    title: "Fichier introuvable ou expiré",
    message: "Le fichier n'existe pas ou a expiré après la durée de conservation (environ 1 heure). Veuillez le convertir à nouveau.",
    back: "Retourner à l'outil",
  },
  de: {
    lang: "de",
    title: "Datei nicht gefunden oder abgelaufen",
    message: "Die Datei existiert nicht oder die Aufbewahrungsfrist (ca. 1 Stunde) ist abgelaufen. Bitte konvertieren Sie sie erneut.",
    back: "Zurück zum Tool",
  },
  "pt-BR": {
    lang: "pt-BR",
    title: "Arquivo indisponível ou expirado",
    message: "O arquivo não existe ou expirou após o período de retenção (cerca de 1 hora). Converta novamente.",
    back: "Voltar para a ferramenta",
  },
};

function resolveExpiredCopy(acceptLanguage?: string) {
  if (!acceptLanguage) return EXPIRED_DOWNLOAD_COPY.en;
  const tags = acceptLanguage
    .split(",")
    .map((part) => part.split(";")[0]?.trim())
    .filter(Boolean);
  for (const tag of tags) {
    if (EXPIRED_DOWNLOAD_COPY[tag]) return EXPIRED_DOWNLOAD_COPY[tag];
    const lower = tag.toLowerCase();
    if (lower.startsWith("zh-tw") || lower.startsWith("zh-hk") || lower.startsWith("zh-hant")) {
      return EXPIRED_DOWNLOAD_COPY["zh-TW"];
    }
    if (lower.startsWith("zh")) return EXPIRED_DOWNLOAD_COPY["zh-CN"];
    if (lower.startsWith("pt")) return EXPIRED_DOWNLOAD_COPY["pt-BR"];
    const base = lower.split("-")[0];
    if (EXPIRED_DOWNLOAD_COPY[base]) return EXPIRED_DOWNLOAD_COPY[base];
  }
  return EXPIRED_DOWNLOAD_COPY.en;
}

function renderExpiredDownloadHtml(copy: { lang: string; title: string; message: string; back: string }): string {
  return `<!DOCTYPE html>
<html lang="${copy.lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${copy.title} - SNAP CUT</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: #f8fafc;
      color: #0f172a;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }
    .card {
      max-width: 440px;
      width: 100%;
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 16px;
      padding: 32px 24px;
      text-align: center;
      box-shadow: 0 4px 24px rgba(15, 23, 42, 0.06);
    }
    h1 { font-size: 18px; font-weight: 700; margin-bottom: 12px; }
    p { font-size: 14px; line-height: 1.6; color: #475569; margin-bottom: 24px; }
    a {
      display: inline-block;
      background: #ff4200;
      color: #ffffff;
      text-decoration: none;
      font-weight: 600;
      font-size: 14px;
      padding: 12px 20px;
      border-radius: 10px;
    }
    a:hover { background: #e03a00; }
  </style>
</head>
<body>
  <main class="card">
    <h1>${copy.title}</h1>
    <p>${copy.message}</p>
    <a href="/">${copy.back}</a>
  </main>
</body>
</html>`;
}

/**
 * Guard against path traversal in URL params.
 */
function isPathTraversal(segment: string): boolean {
  return (
    segment.includes("..") ||
    segment.includes("/") ||
    segment.includes("\\") ||
    segment.includes("\0")
  );
}

export async function fileRoutes(app: FastifyInstance): Promise<void> {
  // ── POST /api/v1/upload ────────────────────────────────────────
  app.post(
    "/api/v1/upload",
    { config: { rateLimit: { max: 60, timeWindow: "1 minute" } } },
    async (request: FastifyRequest, reply: FastifyReply) => {
      const jobId = randomUUID();

      const uploadedFiles: Array<{
        name: string;
        size: number;
        format: string;
      }> = [];

      const parts = request.parts();

      for await (const part of parts) {
        // Skip non-file fields
        if (part.type !== "file") continue;

        // Consume buffer from the stream
        const chunks: Buffer[] = [];
        for await (const chunk of part.file) {
          chunks.push(chunk);
        }
        const buffer = Buffer.concat(chunks);

        // Skip empty parts (e.g. empty file field)
        if (buffer.length === 0) continue;

        // Try image validation; non-image files are accepted with format from extension
        const validation = await validateImageBuffer(buffer, part.filename).catch(() => null);
        const isValidImage = validation?.valid === true;

        // Sanitize SVG uploads to prevent XXE, SSRF, and script injection
        const safeBuffer = isValidImage && isSvgBuffer(buffer) ? sanitizeSvg(buffer) : buffer;

        // Sanitize filename (canonical; do NOT re-sanitize downstream)
        const safeName = sanitizeFilename(part.filename ?? "upload");

        // Write to object storage uploads prefix
        await putObject(`uploads/${jobId}/${safeName}`, safeBuffer);

        const fileExt = safeName.split(".").pop()?.toLowerCase() ?? "";
        uploadedFiles.push({
          name: safeName,
          size: safeBuffer.length,
          format: isValidImage ? validation.format : fileExt,
        });
      }

      if (uploadedFiles.length === 0) {
        return reply.status(400).send({ error: "No valid files uploaded" });
      }

      return reply.send({
        jobId,
        files: uploadedFiles,
      });
    },
  );

  // ── GET /api/v1/download/:jobId/:filename ──────────────────────
  app.get(
    "/api/v1/download/:jobId/:filename",
    async (
      request: FastifyRequest<{
        Params: { jobId: string; filename: string };
      }>,
      reply: FastifyReply,
    ) => {
      const { jobId, filename } = request.params;

      // Guard against path traversal
      if (isPathTraversal(jobId) || isPathTraversal(filename)) {
        return reply.status(400).send({ error: "Invalid path" });
      }

      // Resolve from object storage: outputs/ first, then uploads/
      let key = `outputs/${jobId}/${filename}`;
      let size: number;
      try {
        size = await getObjectSize(key);
      } catch {
        key = `uploads/${jobId}/${filename}`;
        try {
          size = await getObjectSize(key);
        } catch {
          const copy = resolveExpiredCopy(request.headers["accept-language"]);
          const accept = request.headers.accept ?? "";
          if (accept.includes("text/html")) {
            return reply
              .status(410)
              .type("text/html; charset=utf-8")
              .send(renderExpiredDownloadHtml(copy));
          }
          return reply.status(410).send({
            error: "File expired",
            code: "FILE_EXPIRED",
            message: copy.message,
          });
        }
      }

      const ext = extname(filename).toLowerCase().replace(/^\./, "");
      const contentType = getContentType(ext);

      // Check Range header before setting content headers (a 416 must not
      // carry the attachment Content-Type that would confuse serialization).
      reply.header("Accept-Ranges", "bytes");

      const range = request.headers.range;
      if (range) {
        const m = range.match(/^bytes=(\d+)-(\d*)$/);
        const start = m ? Number.parseInt(m[1], 10) : Number.NaN;
        const end = m?.[2] ? Number.parseInt(m[2], 10) : size - 1;
        const clampedEnd = Math.min(end, size - 1);
        if (!m || Number.isNaN(start) || start >= size || end < start) {
          return reply
            .code(416)
            .header("Content-Range", `bytes */${size}`)
            .send({ error: "Range not satisfiable" });
        }
        const asciiFallback = filename.replace(/[^\x20-\x7E]/g, "_");
        const encodedFilename = encodeURIComponent(filename);
        const disposition = `attachment; filename="${asciiFallback}"; filename*=UTF-8''${encodedFilename}`;

        return reply
          .code(206)
          .header("Content-Type", contentType)
          .header("Content-Disposition", disposition)
          .header("Content-Range", `bytes ${start}-${clampedEnd}/${size}`)
          .header("Content-Length", String(clampedEnd - start + 1))
          .send(await getObjectStream(key, { start, end: clampedEnd }));
      }

      const asciiFallback = filename.replace(/[^\x20-\x7E]/g, "_");
      const encodedFilename = encodeURIComponent(filename);
      const disposition = `attachment; filename="${asciiFallback}"; filename*=UTF-8''${encodedFilename}`;

      reply
        .header("Content-Type", contentType)
        .header("Content-Disposition", disposition)
        .header("Content-Length", String(size));
      return reply.send(await getObjectStream(key));
    },
  );

  // ── POST /api/v1/preview ──────────────────────────────────────
  // Returns a WebP preview for formats browsers can't display (HEIC/HEIF).
  app.post("/api/v1/preview", async (request: FastifyRequest, reply: FastifyReply) => {
    const data = await request.file();
    if (!data) {
      return reply.status(400).send({ error: "No file provided" });
    }
    const originalBuffer = await data.toBuffer();
    let buffer = originalBuffer;
    const ext = data.filename?.split(".").pop()?.toLowerCase();

    const validation = await validateImageBuffer(buffer, data.filename);
    if (!validation.valid) {
      return reply.status(400).send({ error: validation.reason });
    }

    // Decode HEIC/HEIF via system decoder
    if (validation.format === "heif") {
      try {
        buffer = await decodeHeic(buffer);
      } catch {
        return reply.status(422).send({ error: "Failed to decode HEIC/HEIF file" });
      }
    }

    // Decode CLI-decoded formats (RAW, PSD, TGA, EXR, HDR) via external tools
    if (needsCliDecode(validation.format)) {
      try {
        buffer = await decodeToSharpCompat(buffer, validation.format);
      } catch {
        // CLI decoder unavailable -- try Sharp directly as fallback for preview
        try {
          await sharp(buffer).metadata();
        } catch {
          return reply.status(422).send({
            error: `Failed to decode ${validation.format.toUpperCase()} file`,
          });
        }
      }
    }

    try {
      const preMeta = await sharp(buffer).metadata();
      let origWidth = preMeta.width ?? 0;
      let origHeight = preMeta.height ?? 0;

      if (validation.format === "raw") {
        const dims = await readImageDimensions(originalBuffer, ext);
        if (dims) {
          origWidth = dims.width;
          origHeight = dims.height;
        }
      }

      const webp = await sharp(buffer)
        .resize(1200, 1200, { fit: "inside", withoutEnlargement: true })
        .webp({ quality: 80 })
        .toBuffer();
      return reply
        .header("Content-Type", "image/webp")
        .header("X-Original-Width", String(origWidth))
        .header("X-Original-Height", String(origHeight))
        .send(webp);
    } catch {
      return reply.status(422).send({
        error: `Failed to generate preview for ${validation.format.toUpperCase()} file`,
      });
    }
  });
}

function getContentType(ext: string): string {
  const map: Record<string, string> = {
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    png: "image/png",
    webp: "image/webp",
    gif: "image/gif",
    bmp: "image/bmp",
    tiff: "image/tiff",
    tif: "image/tiff",
    avif: "image/avif",
    svg: "image/svg+xml",
    pdf: "application/pdf",
    zip: "application/zip",
    ico: "image/x-icon",
    json: "application/json",
    csv: "text/csv",
    tsv: "text/tab-separated-values",
    txt: "text/plain",
    md: "text/markdown",
    markdown: "text/markdown",
    html: "text/html",
    htm: "text/html",
    xml: "application/xml",
    yaml: "application/yaml",
    yml: "application/yaml",
    mp4: "video/mp4",
    m4v: "video/mp4",
    mov: "video/quicktime",
    webm: "video/webm",
    mkv: "video/x-matroska",
    avi: "video/x-msvideo",
    "3gp": "video/3gpp",
    flv: "video/x-flv",
    wmv: "video/x-ms-wmv",
    mpg: "video/mpeg",
    mpeg: "video/mpeg",
    ts: "video/mp2t",
    mts: "video/mp2t",
    m2ts: "video/mp2t",
    ogv: "video/ogg",
    mp3: "audio/mpeg",
    wav: "audio/wav",
    flac: "audio/flac",
    aac: "audio/aac",
    m4a: "audio/mp4",
    ogg: "audio/ogg",
    opus: "audio/opus",
    wma: "audio/x-ms-wma",
    aiff: "audio/aiff",
    amr: "audio/amr",
    ac3: "audio/ac3",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    odt: "application/vnd.oasis.opendocument.text",
    rtf: "application/rtf",
    pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    odp: "application/vnd.oasis.opendocument.presentation",
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ods: "application/vnd.oasis.opendocument.spreadsheet",
    epub: "application/epub+zip",
    srt: "application/x-subrip",
    vtt: "text/vtt",
    jxl: "image/jxl",
    dng: "image/x-adobe-dng",
    cr2: "image/x-canon-cr2",
    nef: "image/x-nikon-nef",
    arw: "image/x-sony-arw",
    orf: "image/x-olympus-orf",
    rw2: "image/x-panasonic-rw2",
    tga: "image/x-tga",
    psd: "image/vnd.adobe.photoshop",
    exr: "image/x-exr",
    hdr: "image/vnd.radiance",
    heic: "image/heic",
    heif: "image/heif",
  };
  return map[ext] ?? "application/octet-stream";
}
