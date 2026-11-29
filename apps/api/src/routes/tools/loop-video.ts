import { extname, join } from "node:path";
import { probeMedia } from "@snapotter/media-engine";
import type { FastifyInstance } from "fastify";
import { z } from "zod";
import {
  runFfmpegWithProgress,
  stageMediaInputs,
  videoContentType,
  videoEncodeArgsForContainer,
} from "../../lib/media-tool.js";
import { createToolRoute } from "../tool-factory.js";

const settingsSchema = z.object({
  loopCount: z.number().int().min(1).max(50).default(2),
});

export function registerLoopVideo(app: FastifyInstance) {
  createToolRoute(app, {
    toolId: "loop-video",
    settingsSchema,
    process: async () => {
      throw new Error("loop-video is v2-only");
    },
    processV2: async (ctx) => {
      const settings = settingsSchema.parse(ctx.settings);
      const origExt = extname(ctx.inputs[0].filename) || ".mp4";
      const base = ctx.inputs[0].filename.replace(/\.[^.]+$/, "");
      const outName = `${base}_loop_${settings.loopCount}x${origExt}`;
      const contentType = videoContentType(origExt);

      const [inPath] = await stageMediaInputs(ctx);
      const info = await probeMedia(inPath);
      const targetDuration = (info.durationS || 1) * settings.loopCount;
      const outPath = join(ctx.scratchDir, "media", outName);

      // FFmpeg: -stream_loop N (0 = 1x, 1 = 2x, etc.)
      const loops = Math.max(0, settings.loopCount - 1);
      
      try {
        // Fast path: Stream copy (무손실 초고속 루프)
        await runFfmpegWithProgress(
          ctx,
          [
            "-stream_loop",
            String(loops),
            "-i",
            inPath,
            "-c",
            "copy",
            outPath,
          ],
          targetDuration,
        );
      } catch {
        // Fallback: Re-encode if stream copy fails for non-standard containers
        await runFfmpegWithProgress(
          ctx,
          [
            "-stream_loop",
            String(loops),
            "-i",
            inPath,
            ...videoEncodeArgsForContainer(origExt),
            outPath,
          ],
          targetDuration,
        );
      }

      return { scratchPath: outPath, filename: outName, contentType };
    },
  });
}

