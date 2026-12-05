/**
 * release-prep-9 단위 테스트 — 손님 출입증 (AUTH_ENABLED=true, 토큰 없는 요청)
 * - 도구 처리·파이프라인 실행/일괄·AI 기능 조회만 손님(role: "user", isGuest: true)으로 허용
 * - 설정·사용자 관리·결제 관리·파이프라인 저장/목록/삭제는 401 유지
 * - polish-1: 만료·무효 토큰(및 무효 API 키)으로 도구 요청 시 손님(role: "user", isGuest: true) 200 폴백, 관리 경로는 401 유지
 * - 손님 11번째 요청 429 + 실패(501) 시 DECR 원복(prep-8 동작 유지)
 * - ensureAnonymousUser가 기존 role="admin" 계정을 "user"로 하향 갱신
 */
import Fastify from "fastify";
import { beforeEach, describe, expect, it, vi } from "vitest";

const updateSetCalls: Array<Record<string, unknown>> = [];
let mockAnonymousRow: { id: string; username: string; role: string } | null = null;

vi.mock("../../apps/api/src/config.js", () => ({
  env: {
    AUTH_ENABLED: true,
    MAX_USERS: 100,
    DEFAULT_USERNAME: "admin",
    DEFAULT_PASSWORD: "test-password",
    SKIP_MUST_CHANGE_PASSWORD: true,
    DAILY_QUOTA_ENABLED: true,
  },
}));

vi.mock("../../apps/api/src/db/index.js", () => ({
  db: {
    select: () => ({
      from: () => {
        const rows = mockAnonymousRow ? [mockAnonymousRow] : [];
        const query = Promise.resolve(rows) as Promise<unknown[]> & {
          where: () => Promise<unknown[]>;
        };
        query.where = async () => rows;
        return query;
      },
    }),
    update: () => ({
      set: (vals: Record<string, unknown>) => ({
        where: async () => {
          updateSetCalls.push(vals);
          return [];
        },
      }),
    }),
    insert: () => ({
      values: () => ({
        onConflictDoNothing: async () => [],
      }),
    }),
    delete: () => ({
      where: async () => [],
    }),
  },
  schema: {
    users: { id: "id" },
    sessions: { id: "id" },
    apiKeys: { keyPrefix: "keyPrefix" },
    settings: { key: "key" },
  },
}));

vi.mock("../../apps/api/src/jobs/connection.js", () => ({
  sharedRedis: () => {
    throw new Error("Unit test must inject fakeRedis");
  },
}));

vi.mock("drizzle-orm", () => ({
  and: () => true,
  asc: () => true,
  eq: () => true,
  ne: () => true,
  sql: () => true,
}));

import {
  authMiddleware,
  ensureAnonymousUser,
  getAuthUser,
  isGuestAllowedRoute,
} from "../../apps/api/src/plugins/auth.js";
import {
  type DailyQuotaRedisLike,
  registerDailyQuota,
} from "../../apps/api/src/plugins/daily-quota.js";
import { hasEffectiveToolAccess, requireToolAccess } from "../../apps/api/src/permissions.js";

function createFakeRedis(): {
  redis: DailyQuotaRedisLike;
  counters: Map<string, number>;
} {
  const counters = new Map<string, number>();
  const redis: DailyQuotaRedisLike = {
    async incr(key: string) {
      const next = (counters.get(key) ?? 0) + 1;
      counters.set(key, next);
      return next;
    },
    async decr(key: string) {
      const next = (counters.get(key) ?? 0) - 1;
      counters.set(key, next);
      return next;
    },
    async del(key: string) {
      counters.delete(key);
      return 1;
    },
    async expire() {
      return 1;
    },
    multi() {
      const ops: Array<() => Promise<unknown>> = [];
      const chain = {
        incr(key: string) {
          ops.push(() => redis.incr(key));
          return chain;
        },
        expire() {
          ops.push(() => redis.expire("", 0));
          return chain;
        },
        async exec() {
          const out: Array<[Error | null, unknown]> = [];
          for (const op of ops) {
            out.push([null, await op()]);
          }
          return out;
        },
      };
      return chain;
    },
  };
  return { redis, counters };
}

describe("release-prep-9: 손님 출입증 (AUTH_ENABLED=true)", () => {
  beforeEach(() => {
    mockAnonymousRow = null;
    updateSetCalls.length = 0;
  });

  it("1) 손님 허용 경로 판별: 도구 POST, 파이프라인 execute/batch, features GET만 허용", () => {
    expect(isGuestAllowedRoute("POST", "/api/v1/tools/image/resize")).toBe(true);
    expect(isGuestAllowedRoute("POST", "/api/v1/tools/pdf/compress-pdf")).toBe(true);
    expect(isGuestAllowedRoute("POST", "/api/v1/pipeline/execute")).toBe(true);
    expect(isGuestAllowedRoute("POST", "/api/v1/pipeline/batch")).toBe(true);
    expect(isGuestAllowedRoute("GET", "/api/v1/features")).toBe(true);

    expect(isGuestAllowedRoute("GET", "/api/v1/settings")).toBe(false);
    expect(isGuestAllowedRoute("GET", "/api/v1/users")).toBe(false);
    expect(isGuestAllowedRoute("GET", "/api/v1/admin/payments")).toBe(false);
    expect(isGuestAllowedRoute("POST", "/api/v1/pipeline/save")).toBe(false);
    expect(isGuestAllowedRoute("GET", "/api/v1/pipeline/list")).toBe(false);
    expect(isGuestAllowedRoute("DELETE", "/api/v1/pipeline/abc")).toBe(false);
    expect(isGuestAllowedRoute("POST", "/api/v1/admin/features/bg/install")).toBe(false);
  });

  it("2) 손님 요청은 role='user', isGuest=true로 통과하며 절대 admin이 되지 않음 + 관리 경로는 401", async () => {
    const app = Fastify({ logger: false });
    await authMiddleware(app);

    app.post("/api/v1/tools/image/resize", async (req, reply) => {
      const user = await requireToolAccess(req, reply, "resize");
      if (!user) return;
      return { user };
    });
    app.post("/api/v1/pipeline/execute", async (req) => ({ user: getAuthUser(req) }));
    app.post("/api/v1/pipeline/batch", async (req) => ({ user: getAuthUser(req) }));
    app.get("/api/v1/features", async (req) => ({ user: getAuthUser(req) }));

    // 보호 경로들
    app.get("/api/v1/settings", async () => ({ ok: true }));
    app.get("/api/v1/users", async () => ({ ok: true }));
    app.get("/api/v1/admin/payments", async () => ({ ok: true }));
    app.post("/api/v1/pipeline/save", async () => ({ ok: true }));
    app.get("/api/v1/pipeline/list", async () => ({ ok: true }));
    app.delete("/api/v1/pipeline/:id", async () => ({ ok: true }));

    // 손님 도구 처리 -> 200 & role !== "admin"
    const toolRes = await app.inject({ method: "POST", url: "/api/v1/tools/image/resize" });
    expect(toolRes.statusCode).toBe(200);
    const toolUser = toolRes.json().user;
    expect(toolUser).toEqual({
      id: "anonymous",
      username: "guest",
      role: "user",
      isGuest: true,
    });
    expect(toolUser.role).not.toBe("admin");
    expect(await hasEffectiveToolAccess(toolUser, "resize")).toBe(true);

    // 파이프라인 execute/batch & features -> 200
    expect((await app.inject({ method: "POST", url: "/api/v1/pipeline/execute" })).statusCode).toBe(200);
    expect((await app.inject({ method: "POST", url: "/api/v1/pipeline/batch" })).statusCode).toBe(200);
    expect((await app.inject({ method: "GET", url: "/api/v1/features" })).statusCode).toBe(200);

    // polish-1: 만료·무효 토큰으로 도구 요청 시 손님(role='user', isGuest=true)으로 200 통과
    const badTokenToolRes = await app.inject({
      method: "POST",
      url: "/api/v1/tools/image/resize",
      headers: { authorization: "Bearer expired_or_invalid_session_token" },
    });
    expect(badTokenToolRes.statusCode).toBe(200);
    expect(badTokenToolRes.json().user).toEqual({
      id: "anonymous",
      username: "guest",
      role: "user",
      isGuest: true,
    });

    // 무효 API 키(si_)도 도구 경로에서는 손님(절대 admin 불가)으로 200 통과
    const badApiKeyToolRes = await app.inject({
      method: "POST",
      url: "/api/v1/tools/image/resize",
      headers: { authorization: "Bearer si_invalid_key_1234567890" },
    });
    expect(badApiKeyToolRes.statusCode).toBe(200);
    expect(badApiKeyToolRes.json().user.role).toBe("user");
    expect(badApiKeyToolRes.json().user.isGuest).toBe(true);

    // 만료·무효 토큰으로 설정·사용자 목록 요청 시 401 유지
    expect(
      (
        await app.inject({
          method: "GET",
          url: "/api/v1/settings",
          headers: { authorization: "Bearer expired_or_invalid_session_token" },
        })
      ).statusCode,
    ).toBe(401);
    expect(
      (
        await app.inject({
          method: "GET",
          url: "/api/v1/users",
          headers: { authorization: "Bearer expired_or_invalid_session_token" },
        })
      ).statusCode,
    ).toBe(401);

    // 관리·저장 경로는 모두 401
    expect((await app.inject({ method: "GET", url: "/api/v1/settings" })).statusCode).toBe(401);
    expect((await app.inject({ method: "GET", url: "/api/v1/users" })).statusCode).toBe(401);
    expect((await app.inject({ method: "GET", url: "/api/v1/admin/payments" })).statusCode).toBe(401);
    expect((await app.inject({ method: "POST", url: "/api/v1/pipeline/save" })).statusCode).toBe(401);
    expect((await app.inject({ method: "GET", url: "/api/v1/pipeline/list" })).statusCode).toBe(401);
    expect((await app.inject({ method: "DELETE", url: "/api/v1/pipeline/p-1" })).statusCode).toBe(401);

    await app.close();
  });

  it("3) 손님 11번째 처리 429 + 실패(501) 시 DECR 원복(prep-8 유지)", async () => {
    const { redis, counters } = createFakeRedis();
    const app = Fastify({ logger: false });
    await authMiddleware(app);
    await registerDailyQuota(app, { redisProvider: () => redis });

    app.post("/api/v1/tools/image/resize", async () => ({ ok: true }));
    app.post("/api/v1/tools/image/remove-background", async (_req, reply) =>
      reply.status(501).send({ code: "FEATURE_NOT_INSTALLED" }),
    );

    const getCount = () => Array.from(counters.values())[0] ?? 0;

    // 1회 성공 -> 1
    expect((await app.inject({ method: "POST", url: "/api/v1/tools/image/resize" })).statusCode).toBe(200);
    expect(getCount()).toBe(1);

    // 1회 실패(501) -> DECR 원복으로 여전히 1
    expect((await app.inject({ method: "POST", url: "/api/v1/tools/image/remove-background" })).statusCode).toBe(501);
    expect(getCount()).toBe(1);

    // 추가 9회 성공 -> 10
    for (let i = 0; i < 9; i++) {
      expect((await app.inject({ method: "POST", url: "/api/v1/tools/image/resize" })).statusCode).toBe(200);
    }
    expect(getCount()).toBe(10);

    // 11번째 -> 429 DAILY_QUOTA_EXCEEDED
    const res11 = await app.inject({ method: "POST", url: "/api/v1/tools/image/resize" });
    expect(res11.statusCode).toBe(429);
    expect(res11.json().code).toBe("DAILY_QUOTA_EXCEEDED");

    await app.close();
  });

  it("4) ensureAnonymousUser: 기존 DB의 role='admin' 계정을 시작 시 'user'로 하향 갱신", async () => {
    mockAnonymousRow = { id: "anonymous", username: "anonymous", role: "admin" };
    await ensureAnonymousUser();
    expect(updateSetCalls).toEqual([{ role: "user" }]);
  });
});
