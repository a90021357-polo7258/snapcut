import { execFileSync } from "node:child_process";
import { getDispatcherStatus } from "@snapotter/ai";
import { eq } from "drizzle-orm";
import type { FastifyInstance } from "fastify";
import { db, schema } from "../db/index.js";
import { isDockerEnvironment, isFeatureInstalled } from "../lib/feature-status.js";

interface BinaryCheckCache {
  qpdf: boolean;
  pdfcpu: boolean;
  ffmpeg: boolean;
}

let cachedBinaries: BinaryCheckCache | null = null;

function isBinaryAvailable(cmd: string, args: string[]): boolean {
  try {
    execFileSync(cmd, args, { stdio: "ignore", timeout: 2500 });
    return true;
  } catch {
    return false;
  }
}

function getBinaryAvailability(): BinaryCheckCache {
  if (cachedBinaries) return cachedBinaries;
  cachedBinaries = {
    qpdf: isBinaryAvailable("qpdf", ["--version"]),
    pdfcpu: isBinaryAvailable("pdfcpu", ["version"]),
    ffmpeg: isBinaryAvailable("ffmpeg", ["-version"]),
  };
  return cachedBinaries;
}

export async function configRoutes(app: FastifyInstance): Promise<void> {
  app.get("/api/v1/config/locale", async (_request, reply) => {
    const [row] = await db
      .select()
      .from(schema.settings)
      .where(eq(schema.settings.key, "defaultLocale"));
    return reply.send({ defaultLocale: row?.value ?? "en" });
  });

  /**
   * GET /api/v1/config/engines (Ticket 4-E)
   * 로컬 Windows Graceful Fallback 모드와 Docker 풀스펙 프로덕션 엔진(qpdf, pdfcpu, ffmpeg, AI 모델)
   * 가용 상태를 실시간으로 진단하여 반환합니다.
   */
  app.get("/api/v1/config/engines", async (_request, reply) => {
    const docker = isDockerEnvironment();
    const bins = getBinaryAvailability();
    const dispatcher = getDispatcherStatus();

    const faceInstalled = isFeatureInstalled("face-detection");
    const upscaleInstalled = isFeatureInstalled("upscale-enhance");
    const bgRemovalInstalled = isFeatureInstalled("background-removal");

    const isFullSpec = docker && bins.qpdf && faceInstalled && upscaleInstalled;

    return reply.send({
      runtimeMode: isFullSpec ? "docker-fullspec" : "local-fallback",
      isDocker: docker,
      platform: process.platform,
      binaries: {
        qpdf: {
          available: bins.qpdf,
          fallback: bins.qpdf ? null : "pdf-lib",
        },
        pdfcpu: {
          available: bins.pdfcpu,
          fallback: bins.pdfcpu ? null : "pdf-lib",
        },
        ffmpeg: {
          available: bins.ffmpeg,
          fallback: null,
        },
      },
      aiDispatcher: {
        ...dispatcher,
        bundles: {
          backgroundRemoval: bgRemovalInstalled,
          faceDetection: faceInstalled,
          upscaleEnhance: upscaleInstalled,
        },
        fallbacksActive: {
          pdfOps: bins.qpdf ? null : "pdf-lib",
          faceDetection: faceInstalled ? null : "opencv-haar-or-pillow",
          upscale: upscaleInstalled ? null : "pil-lanczos",
        },
      },
    });
  });
}
