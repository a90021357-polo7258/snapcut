/**
 * link-1 단위 테스트 — POST /api/v1/telemetry/relay
 * - 허용 필드만 전달하고 알 수 없는 필드 및 브라우저 금액(amount/amount_usd/amount_krw) 무시
 * - 손님(비로그인) 허용(isGuestAllowedRoute)
 * - 관제탑 다운(네트워크 오류/500) 시에도 204 반환
 * - IP 기준 분당 요청 수 초과 시 429 반환
 */
import Fastify from "fastify";
import { describe, expect, it, vi } from "vitest";

vi.mock("../../apps/api/src/config.js", () => ({
  env: {
    AUTH_ENABLED: true,
    MAX_USERS: 100,
    DEFAULT_USERNAME: "admin",
    DEFAULT_PASSWORD: "test-password",
    SKIP_MUST_CHANGE_PASSWORD: true,
  },
}));

vi.mock("../../apps/api/src/db/index.js", () => ({
  db: {
    select: () => ({ from: () => ({ where: async () => [] }) }),
    delete: () => ({ where: async () => [] }),
  },
  schema: {
    users: { id: "id" },
    sessions: { id: "id" },
    apiKeys: { keyPrefix: "keyPrefix" },
  },
}));

vi.mock("../../apps/api/src/jobs/connection.js", () => ({
  sharedRedis: () => {
    throw new Error("Unit test must not touch Redis");
  },
}));

vi.mock("drizzle-orm", () => ({
  and: () => true,
  asc: () => true,
  eq: () => true,
  ne: () => true,
  sql: () => true,
}));

import { authMiddleware, isGuestAllowedRoute } from "../../apps/api/src/plugins/auth.js";
import {
  sanitizeTelemetryRelayBody,
  telemetryRelayRoutes,
} from "../../apps/api/src/routes/telemetry-relay.js";

describe("link-1: POST /api/v1/telemetry/relay", () => {
  it("1) 허용 필드만 통과시키고 브라우저 금액(amount*) 및 미허용 필드는 제거한다", () => {
    const out = sanitizeTelemetryRelayBody({
      stream_type: "click_to_app",
      tool_id: "resize",
      utm_source: "test_link1",
      utm_medium: "article",
      utm_campaign: "tm_123",
      article_id: "tm_123",
      amount: 99999,
      amount_usd: 123.45,
      amount_krw: 500000,
      evil_field: "drop-me",
      meta: {
        landing_path: "/image/resize?utm_source=test_link1",
        amount_usd: 999,
        secret: "drop-me",
      },
    });
    expect(out).not.toBeNull();
    expect(out?.stream_type).toBe("click_to_app");
    expect(out?.tool_id).toBe("resize");
    expect(out?.utm_source).toBe("test_link1");
    expect(out?.amount_usd).toBe(0);
    expect(out?.amount_krw).toBe(0);
    expect(out).not.toHaveProperty("amount");
    expect(out).not.toHaveProperty("evil_field");
    expect(out?.meta).toEqual({ landing_path: "/image/resize?utm_source=test_link1" });

    // subscription/donation은 브라우저 릴레이에서 허용하지 않음
    expect(sanitizeTelemetryRelayBody({ stream_type: "subscription", amount_usd: 50 })).toBeNull();
  });

  it("2) 손님(비로그인) 요청을 허용하고 RADAR_API_URL로 안전하게 중계한다", async () => {
    expect(isGuestAllowedRoute("POST", "/api/v1/telemetry/relay")).toBe(true);

    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));
    const app = Fastify({ logger: false });
    await authMiddleware(app);
    await telemetryRelayRoutes(app, {
      radarBaseUrl: "http://radar-internal:8000",
      fetchImpl: fetchMock as unknown as typeof fetch,
    });

    const res = await app.inject({
      method: "POST",
      url: "/api/v1/telemetry/relay",
      payload: {
        stream_type: "click_to_app",
        tool_id: "resize",
        utm_source: "test_link1",
        amount_usd: 777,
        amount_krw: 99999,
        extra: "ignored",
      },
    });

    expect(res.statusCode).toBe(204);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [targetUrl, init] = fetchMock.mock.calls[0];
    expect(targetUrl).toBe("http://radar-internal:8000/api/telemetry/revenue");
    const forwarded = JSON.parse(String(init.body));
    expect(forwarded.utm_source).toBe("test_link1");
    expect(forwarded.amount_usd).toBe(0);
    expect(forwarded.amount_krw).toBe(0);
    expect(forwarded).not.toHaveProperty("extra");

    await app.close();
  });

  it("3) 관제탑이 꺼져 있어도(네트워크 실패) 204로 정상 응답한다", async () => {
    const fetchMock = vi.fn().mockRejectedValue(new Error("ECONNREFUSED"));
    const app = Fastify({ logger: false });
    await telemetryRelayRoutes(app, {
      radarBaseUrl: "http://127.0.0.1:8000",
      fetchImpl: fetchMock as unknown as typeof fetch,
    });

    const res = await app.inject({
      method: "POST",
      url: "/api/v1/telemetry/relay",
      payload: { stream_type: "click_to_app", utm_source: "offline_test" },
    });
    expect(res.statusCode).toBe(204);

    await app.close();
  });

  it("4) IP 기준 분당 요청 수 제한 초과 시 429를 반환한다", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
    const app = Fastify({ logger: false });
    await telemetryRelayRoutes(app, {
      radarBaseUrl: "http://radar-internal:8000",
      rateLimitPerMinute: 3,
      fetchImpl: fetchMock as unknown as typeof fetch,
    });

    for (let i = 0; i < 3; i++) {
      const okRes = await app.inject({
        method: "POST",
        url: "/api/v1/telemetry/relay",
        payload: { stream_type: "click_to_app", utm_source: "burst" },
      });
      expect(okRes.statusCode).toBe(204);
    }

    const limitedRes = await app.inject({
      method: "POST",
      url: "/api/v1/telemetry/relay",
      payload: { stream_type: "click_to_app", utm_source: "burst" },
    });
    expect(limitedRes.statusCode).toBe(429);

    await app.close();
  });
});
