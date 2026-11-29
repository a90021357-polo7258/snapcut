import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { inflateSync } from "node:zlib";
import ExcelJS from "exceljs";
import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { createToolRoute } from "../tool-factory.js";

const settingsSchema = z.object({
  sheetName: z.string().min(1).max(31).default("Sheet1"),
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
  return lines.length > 0 ? lines : ["(No extractable tabular data found)"];
}

export function registerPdfToExcel(app: FastifyInstance) {
  createToolRoute(app, {
    toolId: "pdf-to-excel",
    settingsSchema,
    process: async () => {
      throw new Error("pdf-to-excel is v2-only");
    },
    processV2: async (ctx) => {
      const settings = settingsSchema.parse(ctx.settings);
      const input = ctx.inputs[0];
      const base = input.filename.replace(/\.[^.]+$/, "");
      const outName = `${base}.xlsx`;
      const outPath = join(ctx.scratchDir, outName);

      const lines = parsePdfLinesFallback(input.buffer);

      const workbook = new ExcelJS.Workbook();
      workbook.creator = "SnapCut Media Engine";
      workbook.created = new Date();

      const worksheet = workbook.addWorksheet(settings.sheetName);

      // 헤더 스타일링
      worksheet.columns = [
        { header: "No", key: "no", width: 8 },
        { header: "Extracted Content / Column A", key: "content", width: 45 },
        { header: "Value / Column B", key: "value", width: 25 },
      ];

      worksheet.getRow(1).font = { bold: true, color: { argb: "FFFFFFFF" } };
      worksheet.getRow(1).fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FF2563EB" }, // Primary Blue
      };

      for (let i = 0; i < lines.length; i++) {
        const row = worksheet.addRow({
          no: i + 1,
          content: lines[i],
          value: "",
        });
        if (i % 2 === 1) {
          row.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: { argb: "FFF8FAFC" },
          };
        }
      }

      await workbook.xlsx.writeFile(outPath);

      return {
        scratchPath: outPath,
        filename: outName,
        contentType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      };
    },
  });
}

