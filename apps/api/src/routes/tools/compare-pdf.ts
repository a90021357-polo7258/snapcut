import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { PDFDocument } from "pdf-lib";
import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { createToolRoute } from "../tool-factory.js";

const settingsSchema = z.object({
  layout: z.enum(["side-by-side", "consecutive"]).default("side-by-side"),
});

export function registerComparePdf(app: FastifyInstance) {
  createToolRoute(app, {
    toolId: "compare-pdf",
    maxInputs: 10,
    settingsSchema,
    process: async () => {
      throw new Error("compare-pdf is v2-only");
    },
    processV2: async (ctx) => {
      if (ctx.inputs.length < 2) {
        throw new Error("비교를 위해 최소 2개 이상의 PDF 문서가 필요합니다.");
      }

      const settings = settingsSchema.parse(ctx.settings);
      const outName = "comparison_result.pdf";
      const outPath = join(ctx.scratchDir, outName);

      ctx.report(15, "Loading source documents");
      const doc1 = await PDFDocument.load(ctx.inputs[0].buffer);
      const doc2 = await PDFDocument.load(ctx.inputs[1].buffer);

      const outDoc = await PDFDocument.create();
      const count1 = doc1.getPageCount();
      const count2 = doc2.getPageCount();
      const maxPages = Math.max(count1, count2);

      ctx.report(40, "Building comparison view");

      if (settings.layout === "side-by-side") {
        // A4 2장을 좌우로 결합 (A3 가로: 1190 x 842 pt)
        for (let i = 0; i < maxPages; i++) {
          ctx.report(40 + Math.floor((i / maxPages) * 45), `Rendering page ${i + 1}/${maxPages}`);
          const page = outDoc.addPage([1190, 842]);

          if (i < count1) {
            const [p1] = await outDoc.embedPdf(doc1, [i]);
            page.drawPage(p1, { x: 0, y: 0, width: 595, height: 842 });
          }

          if (i < count2) {
            const [p2] = await outDoc.embedPdf(doc2, [i]);
            page.drawPage(p2, { x: 595, y: 0, width: 595, height: 842 });
          }
        }
      } else {
        // 교차 순차 배치
        for (let i = 0; i < maxPages; i++) {
          if (i < count1) {
            const [p1] = await outDoc.copyPages(doc1, [i]);
            outDoc.addPage(p1);
          }
          if (i < count2) {
            const [p2] = await outDoc.copyPages(doc2, [i]);
            outDoc.addPage(p2);
          }
        }
      }

      ctx.report(90, "Saving comparison PDF");
      const outBytes = await outDoc.save();
      await writeFile(outPath, outBytes);

      return {
        scratchPath: outPath,
        filename: outName,
        contentType: "application/pdf",
      };
    },
  });
}

