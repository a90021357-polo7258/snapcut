import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { convertDocument } from "@snapotter/doc-engine";
import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { env } from "../../config.js";
import { createToolRoute } from "../tool-factory.js";

const settingsSchema = z.object({});

function makeHandler(toolId: "powerpoint-to-pdf" | "ppt-to-pdf") {
  return {
    toolId,
    settingsSchema,
    process: async () => {
      throw new Error(`${toolId} is v2-only`);
    },
    processV2: async (ctx: any) => {
      const input = ctx.inputs[0];
      const base = input.filename.replace(/\.[^.]+$/, "");
      const sanitized = input.filename.replace(/[^A-Za-z0-9._-]/g, "_");
      const inPath = join(ctx.scratchDir, `in-${sanitized}`);
      await writeFile(inPath, input.buffer);

      ctx.report(10, "Converting");
      const outPath = await convertDocument(inPath, ctx.scratchDir, "pdf", {
        timeoutMs: (env.LIBREOFFICE_TIMEOUT_S || 120) * 1000,
      });
      ctx.report(90, "Done");

      return {
        scratchPath: outPath,
        filename: `${base}.pdf`,
        contentType: "application/pdf",
      };
    },
  };
}

export function registerPowerpointToPdf(app: FastifyInstance) {
  createToolRoute(app, makeHandler("powerpoint-to-pdf"));
}

export function registerPptToPdf(app: FastifyInstance) {
  createToolRoute(app, makeHandler("ppt-to-pdf"));
}
