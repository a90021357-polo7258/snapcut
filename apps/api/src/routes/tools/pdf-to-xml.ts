import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { inflateSync } from "node:zlib";
import { pdfTextPy } from "@snapotter/doc-engine";
import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { createToolRoute } from "../tool-factory.js";

const settingsSchema = z.object({
  format: z.enum(["standard", "compact"]).default("standard"),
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

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function registerPdfToXml(app: FastifyInstance) {
  createToolRoute(app, {
    toolId: "pdf-to-xml",
    settingsSchema,
    process: async () => {
      throw new Error("pdf-to-xml is v2-only");
    },
    processV2: async (ctx) => {
      const input = ctx.inputs[0];
      const base = input.filename.replace(/\.[^.]+$/, "");
      const outName = `${base}.xml`;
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

      const xmlContent = `<?xml version="1.0" encoding="UTF-8"?>
<document producer="SnapCut Media Engine" filename="${escapeXml(input.filename)}">
  <metadata>
    <title>${escapeXml(base)}</title>
    <sourceFormat>PDF</sourceFormat>
    <lineCount>${textLines.length}</lineCount>
    <createdAt>${new Date().toISOString()}</createdAt>
  </metadata>
  <content>
    ${textLines.map((l, i) => `<line index="${i + 1}">${escapeXml(l)}</line>`).join("\n    ")}
  </content>
</document>`;

      await writeFile(outPath, xmlContent, "utf-8");

      return {
        scratchPath: outPath,
        filename: outName,
        contentType: "application/xml",
      };
    },
  });
}

