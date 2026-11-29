import { createWriteStream } from "node:fs";
import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import PDFDocument from "pdfkit";
import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { createToolRoute } from "../tool-factory.js";

const settingsSchema = z.object({
  fontSize: z.number().int().min(8).max(36).default(12),
  fontFamily: z.enum(["Helvetica", "Courier", "Times-Roman"]).default("Helvetica"),
  lineSpacing: z.number().min(1).max(3).default(1.4),
  pageSize: z.enum(["A4", "Letter"]).default("A4"),
  margin: z.number().int().min(10).max(100).default(40),
});

export function registerTxtToPdf(app: FastifyInstance) {
  createToolRoute(app, {
    toolId: "txt-to-pdf",
    settingsSchema,
    process: async () => {
      throw new Error("txt-to-pdf is v2-only");
    },
    processV2: async (ctx) => {
      const settings = settingsSchema.parse(ctx.settings);
      const input = ctx.inputs[0];
      const base = input.filename.replace(/\.[^.]+$/, "");
      const outName = `${base}.pdf`;
      const outPath = join(ctx.scratchDir, outName);

      const text = input.buffer.toString("utf-8");

      await new Promise<void>((resolve, reject) => {
        const doc = new PDFDocument({
          size: settings.pageSize,
          margin: settings.margin,
          autoFirstPage: true,
        });

        const stream = doc.pipe(createWriteStream(outPath));

        doc.font(settings.fontFamily);
        doc.fontSize(settings.fontSize);

        // 줄바꿈 및 텍스트 작성
        doc.text(text, {
          align: "left",
          lineBreak: true,
          lineGap: (settings.lineSpacing - 1) * settings.fontSize,
        });

        doc.end();

        stream.on("finish", resolve);
        stream.on("error", reject);
      });

      return {
        scratchPath: outPath,
        filename: outName,
        contentType: "application/pdf",
      };
    },
  });
}
