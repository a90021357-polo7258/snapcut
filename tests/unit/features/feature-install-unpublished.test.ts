import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import Fastify from "fastify";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../../../apps/api/src/db/index.js", () => ({ db: {} }));
vi.mock("../../../apps/api/src/jobs/connection.js", () => ({ redisConnection: null }));
vi.mock("drizzle-orm", () => ({ eq: vi.fn(), and: vi.fn() }));

vi.mock("../../../apps/api/src/routes/progress.js", () => ({
  updateSingleFileProgress: vi.fn(),
}));

vi.mock("../../../apps/api/src/permissions.js", () => ({
  requirePermission: () => async () => ({ id: "admin-1", role: "admin" }),
}));

vi.mock("../../../apps/api/src/plugins/auth.js", () => ({
  requireAuth: () => ({ id: "admin-1", role: "admin" }),
}));

vi.mock("../../../apps/api/src/lib/analytics.js", () => ({
  ANALYTICS_EVENTS: { AI_BUNDLE_ACTION: "ai_bundle_action" },
  trackEvent: vi.fn(),
}));

vi.mock("@snapotter/ai", () => ({
  shutdownDispatcher: vi.fn(),
}));

describe("Feature install API when bundles are not published", () => {
  let tempDir: string;

  beforeEach(() => {
    vi.resetModules();
    tempDir = mkdtempSync(join(tmpdir(), "snapcut-unpub-"));
    const manifestPath = join(tempDir, "feature-manifest.json");
    writeFileSync(
      manifestPath,
      JSON.stringify({
        manifestVersion: 2,
        bundleRepo: "",
        bundlesPublished: false,
        bundles: {
          "background-removal": {
            models: [],
          },
        },
      }),
    );
    process.env.DATA_DIR = tempDir;
    process.env.FEATURE_MANIFEST_PATH = manifestPath;
  });

  afterEach(() => {
    delete process.env.DATA_DIR;
    delete process.env.FEATURE_MANIFEST_PATH;
    rmSync(tempDir, { recursive: true, force: true });
  });

  it("returns 503 BUNDLES_NOT_PUBLISHED on POST /api/v1/admin/features/:bundleId/install", async () => {
    const { registerFeatureRoutes } = await import("../../../apps/api/src/routes/features.js");
    const app = Fastify();
    await registerFeatureRoutes(app);

    const res = await app.inject({
      method: "POST",
      url: "/api/v1/admin/features/background-removal/install",
    });

    expect(res.statusCode).toBe(503);
    expect(res.json()).toEqual({
      code: "BUNDLES_NOT_PUBLISHED",
      error: "AI 기능 묶음은 준비 중입니다. 곧 설치할 수 있어요.",
    });

    await app.close();
  });

  it("returns 503 BUNDLES_NOT_PUBLISHED on POST /api/v1/admin/tools/:toolId/features/install", async () => {
    const { registerFeatureRoutes } = await import("../../../apps/api/src/routes/features.js");
    const app = Fastify();
    await registerFeatureRoutes(app);

    const res = await app.inject({
      method: "POST",
      url: "/api/v1/admin/tools/remove-background/features/install",
    });

    expect(res.statusCode).toBe(503);
    expect(res.json()).toEqual({
      code: "BUNDLES_NOT_PUBLISHED",
      error: "AI 기능 묶음은 준비 중입니다. 곧 설치할 수 있어요.",
    });

    await app.close();
  });
});
