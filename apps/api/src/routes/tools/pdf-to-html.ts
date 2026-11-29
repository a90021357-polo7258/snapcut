import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { inflateSync } from "node:zlib";
import { pdfTextPy } from "@snapotter/doc-engine";
import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { createToolRoute } from "../tool-factory.js";

const settingsSchema = z.object({
  includeStyles: z.boolean().default(true),
  singlePage: z.boolean().default(false),
});

function parsePdfLinesFallback(buf: Buffer): string[] {
  const lines: string[] = [];
  const str = buf.toString("latin1");
  const streamRegex = /stream[\r\n]+([\s\S]*?)[\r\n]+endstream/g;
  let match;
  while ((match = streamRegex.exec(str)) !== null) {
    const raw = Buffer.from(match[1], "latin1");
    let uncompressed: string = "";
    try {
      uncompressed = inflateSync(raw).toString("latin1");
    } catch {
      uncompressed = raw.toString("latin1");
    }

    const tjRegex = /\((.*?)\)\s*Tj/g;
    let m;
    while ((m = tjRegex.exec(uncompressed)) !== null) {
      if (m[1].trim()) lines.push(m[1]);
    }

    const tjArrayRegex = /\[(.*?)\]\s*TJ/g;
    while ((m = tjArrayRegex.exec(uncompressed)) !== null) {
      const parts = m[1].match(/\((.*?)\)/g);
      if (parts) {
        const line = parts.map((p) => p.slice(1, -1)).join("");
        if (line.trim()) lines.push(line);
      }
    }
  }
  return lines.length > 0 ? lines : ["(No extractable text found in PDF document)"];
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function registerPdfToHtml(app: FastifyInstance) {
  createToolRoute(app, {
    toolId: "pdf-to-html",
    settingsSchema,
    process: async () => {
      throw new Error("pdf-to-html is v2-only");
    },
    processV2: async (ctx) => {
      const input = ctx.inputs[0];
      const base = input.filename.replace(/\.[^.]+$/, "");
      const outName = `${base}.html`;
      const outPath = join(ctx.scratchDir, outName);

      let textLines: string[] = [];
      try {
        const inPath = join(ctx.scratchDir, `in-${input.filename.replace(/[^A-Za-z0-9._-]/g, "_")}`);
        await writeFile(inPath, input.buffer);
        const txtOutPath = join(ctx.scratchDir, "extracted.txt");
        await pdfTextPy(inPath, txtOutPath);
        const txtContent = await (await import("node:fs/promises")).readFile(txtOutPath, "utf-8");
        textLines = txtContent.split(/\r?\n/).filter((l) => l.trim().length > 0);
      } catch {
        textLines = parsePdfLinesFallback(input.buffer);
      }

      const htmlContent = `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(base)} - Converted by SnapCut</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; line-height: 1.6; color: #1e293b; max-width: 800px; margin: 40px auto; padding: 24px; background-color: #f8fafc; }
    .pdf-container { background: #ffffff; border-radius: 12px; padding: 40px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); border: 1px solid #e2e8f0; }
    h1 { font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 24px; padding-bottom: 12px; border-bottom: 2px solid #f1f5f9; }
    .pdf-line { margin-bottom: 12px; font-size: 14px; white-space: pre-wrap; word-break: break-word; }
    .footer { margin-top: 32px; font-size: 11px; color: #94a3b8; text-align: center; border-top: 1px solid #f1f5f9; padding-top: 16px; }
  </style>
</head>
<body>
  <div class="pdf-container">
    <h1>${escapeHtml(base)}</h1>
    <div class="pdf-content">
      ${textLines.map((l) => `<p class="pdf-line">${escapeHtml(l)}</p>`).join("\n      ")}
    </div>
    <div class="footer">Converted securely from PDF via SnapCut Media Engine</div>
  </div>
</body>
</html>`;

      await writeFile(outPath, htmlContent, "utf-8");

      return {
        scratchPath: outPath,
        filename: outName,
        contentType: "text/html",
      };
    },
  });
}

