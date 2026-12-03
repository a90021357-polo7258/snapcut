/**
 * payment-real-1 + payment-fix-1 서버 단위 테스트
 * - 토스 승인/조회/웹훅, Idempotency-Key, 복구, 일일 무료 횟수(보조 POST 제외), 배치 100장 제한
 * - 모든 외부 토스 API 호출은 vi.stubGlobal("fetch", ...)로 대체하며 실제 네트워크 호출 없음
 */
import { createHmac } from "node:crypto";
import Fastify, { type FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// 단위 테스트 격리: 실제 Postgres/Redis 연결 없이 인메모리 원장만으로 검증
vi.mock("../../apps/api/src/db/index.js", () => ({
  db: {
    select: () => ({
      from: () => ({
        where: async () => [],
      }),
    }),
    insert: () => ({
      values: () => ({
        onConflictDoUpdate: async () => [],
      }),
    }),
  },
  schema: {
    settings: { key: "key" },
  },
}));
vi.mock("../../apps/api/src/jobs/connection.js", () => ({
  sharedRedis: () => {
    throw new Error("Unit test must inject fakeRedis");
  },
}));
vi.mock("drizzle-orm", () => ({
  eq: () => true,
}));

import {
  type DailyQuotaRedisLike,
  enforceFreeBatchLimit,
  registerDailyQuota,
} from "../../apps/api/src/plugins/daily-quota.js";
import {
  _getPaymentRecordForTest,
  _resetPaymentStateForTest,
  issuePassToken,
  paymentRoutes,
} from "../../apps/api/src/routes/payments.js";

function createTestApp(): FastifyInstance {
  const app = Fastify({ logger: false });
  app.removeContentTypeParser("application/json");
  app.addContentTypeParser("application/json", { parseAs: "string" }, (request, body, done) => {
    try {
      const str = typeof body === "string" ? body : (body as Buffer).toString();
      (request as typeof request & { rawBody?: string }).rawBody = str;
      done(null, str.length > 0 ? JSON.parse(str) : {});
    } catch {
      const err = new Error("Malformed JSON") as Error & { statusCode: number };
      err.statusCode = 400;
      done(err, undefined);
    }
  });
  return app;
}

function makeTossSignature(secret: string, rawBody: string, transmissionTime: string): string {
  const digest = createHmac("sha256", secret)
    .update(`${rawBody}:${transmissionTime}`, "utf8")
    .digest("base64");
  return `v1:${digest}`;
}

function createFakeRedis(): {
  redis: DailyQuotaRedisLike;
  counters: Map<string, number>;
  ttls: Map<string, number>;
} {
  const counters = new Map<string, number>();
  const ttls = new Map<string, number>();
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
      ttls.delete(key);
      return 1;
    },
    async expire(key: string, seconds: number, mode?: "NX") {
      if (mode === "NX" && ttls.has(key)) return 0;
      ttls.set(key, seconds);
      return 1;
    },
    multi() {
      const ops: Array<() => Promise<unknown>> = [];
      const chain = {
        incr(key: string) {
          ops.push(() => redis.incr(key));
          return chain;
        },
        expire(key: string, seconds: number, mode?: "NX") {
          ops.push(() => redis.expire(key, seconds, mode));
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
  return { redis, counters, ttls };
}

describe("payment-real-1 + payment-fix-1: Toss 실결제 및 서버 횟수 제한", () => {
  const origEnv = { ...process.env };

  beforeEach(() => {
    _resetPaymentStateForTest();
    process.env.PAYMENT_SIGNING_SECRET = "unit-test-signing-secret-32-chars-minimum";
    process.env.TOSS_SECRET_KEY = "test_sk_dummy_key_for_unit_test";
    process.env.TOSS_PAYMENTS_CLIENT_KEY = "test_ck_dummy_key_for_unit_test";
    process.env.TOSS_WEBHOOK_SECRET = "test_wh_secret_for_unit_test";
    delete process.env.TELEMETRY_WEBHOOK_SECRET;
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    process.env = { ...origEnv };
  });

  it("1) create-order: starter=3900, day-pass=990, business는 400(문의 전용), 클라이언트 amount 무시", async () => {
    const app = createTestApp();
    await paymentRoutes(app);

    const starterRes = await app.inject({
      method: "POST",
      url: "/api/v1/payments/create-order",
      payload: { planId: "starter", amount: 10, hours: 99999 },
    });
    expect(starterRes.statusCode).toBe(200);
    const starterBody = starterRes.json();
    expect(starterBody.success).toBe(true);
    expect(starterBody.amount).toBe(3900);
    expect(starterBody.orderName).toBe("SNAP CUT PRO 30일 패스");
    expect(starterBody.clientKey).toBe("test_ck_dummy_key_for_unit_test");
    expect(starterBody.customerEmail).toBeUndefined();

    const dayRes = await app.inject({
      method: "POST",
      url: "/api/v1/payments/create-order",
      payload: { planId: "day-pass", amount: 1 },
    });
    expect(dayRes.statusCode).toBe(200);
    expect(dayRes.json().amount).toBe(990);

    const bizRes = await app.inject({
      method: "POST",
      url: "/api/v1/payments/create-order",
      payload: { planId: "business" },
    });
    expect(bizRes.statusCode).toBe(400);
    expect(bizRes.json().error).toBe("문의 전용 요금제입니다");

    await app.close();
  });

  it("2) confirm: 금액 불일치 400(토스 미호출), 없는 주문 404, 거절 확정 400, 성공 시 entitled, 재요청 시 기간 재부여 없음", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const app = createTestApp();
    await paymentRoutes(app);

    const orderRes = await app.inject({
      method: "POST",
      url: "/api/v1/payments/create-order",
      payload: { planId: "starter" },
    });
    const { orderId } = orderRes.json();

    // 금액 불일치 -> 400, 토스 API 미호출
    const mismatchRes = await app.inject({
      method: "POST",
      url: "/api/v1/payments/toss/confirm",
      payload: { paymentKey: "pk_mismatch", orderId, amount: 100 },
    });
    expect(mismatchRes.statusCode).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();

    // 없는 주문 -> 404
    const missingRes = await app.inject({
      method: "POST",
      url: "/api/v1/payments/toss/confirm",
      payload: { paymentKey: "pk_none", orderId: "snap_nonexistent", amount: 3900 },
    });
    expect(missingRes.statusCode).toBe(404);
    expect(fetchMock).not.toHaveBeenCalled();

    // 토스 승인 거절 + 조회 결과 ABORTED -> 400 + failed
    fetchMock
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ code: "REJECT_CARD_COMPANY", message: "카드사 거절" }),
          { status: 400, headers: { "Content-Type": "application/json" } },
        ),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ status: "ABORTED", orderId, totalAmount: 3900 }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        ),
      );
    const failRes = await app.inject({
      method: "POST",
      url: "/api/v1/payments/toss/confirm",
      payload: { paymentKey: "pk_fail", orderId, amount: 3900 },
    });
    expect(failRes.statusCode).toBe(400);
    expect(failRes.json().code).toBe("REJECT_CARD_COMPANY");
    expect(_getPaymentRecordForTest(orderId)?.status).toBe("failed");

    // 토스 승인 성공 -> entitled + v2 토큰 발급
    fetchMock.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          status: "DONE",
          orderId,
          totalAmount: 3900,
          approvedAt: new Date().toISOString(),
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );
    const okRes = await app.inject({
      method: "POST",
      url: "/api/v1/payments/toss/confirm",
      payload: { paymentKey: "pk_ok_1", orderId, amount: 3900 },
    });
    expect(okRes.statusCode).toBe(200);
    const okBody = okRes.json();
    expect(okBody.success).toBe(true);
    expect(okBody.pass.planId).toBe("starter");
    const firstExpiresAt = okBody.pass.expiresAt;

    // 같은 주문 재요청 -> 중복 승인 없이 기존 만료 시각 유지 (토스 API 추가 호출 없음)
    const callsBeforeDup = fetchMock.mock.calls.length;
    const dupRes = await app.inject({
      method: "POST",
      url: "/api/v1/payments/toss/confirm",
      payload: { paymentKey: "pk_ok_1", orderId, amount: 3900 },
    });
    expect(dupRes.statusCode).toBe(200);
    expect(dupRes.json().duplicate).toBe(true);
    expect(dupRes.json().pass.expiresAt).toBe(firstExpiresAt);
    expect(fetchMock.mock.calls.length).toBe(callsBeforeDup);

    await app.close();
  });

  it("3) 승인 복구: 타임아웃/ALREADY_PROCESSED_PAYMENT 시 조회 DONE이면 entitled, 모두 실패 시 pending 유지 + 동일 Idempotency-Key", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const app = createTestApp();
    await paymentRoutes(app);

    // (a) 승인 타임아웃 -> 조회 DONE -> entitled + 패스 발급
    const o1 = (
      await app.inject({
        method: "POST",
        url: "/api/v1/payments/create-order",
        payload: { planId: "day-pass" },
      })
    ).json().orderId as string;

    fetchMock
      .mockRejectedValueOnce(new Error("The operation was aborted due to timeout"))
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            status: "DONE",
            orderId: o1,
            totalAmount: 990,
            approvedAt: new Date().toISOString(),
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        ),
      );

    const r1 = await app.inject({
      method: "POST",
      url: "/api/v1/payments/toss/confirm",
      payload: { paymentKey: "pk_timeout_1", orderId: o1, amount: 990 },
    });
    expect(r1.statusCode).toBe(200);
    expect(r1.json().success).toBe(true);
    expect(r1.json().pass.token).toBeTruthy();
    expect(_getPaymentRecordForTest(o1)?.status).toBe("entitled");

    // (b) ALREADY_PROCESSED_PAYMENT -> 조회 DONE -> entitled
    const o2 = (
      await app.inject({
        method: "POST",
        url: "/api/v1/payments/create-order",
        payload: { planId: "starter" },
      })
    ).json().orderId as string;

    fetchMock
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ code: "ALREADY_PROCESSED_PAYMENT", message: "이미 처리된 결제" }),
          { status: 400, headers: { "Content-Type": "application/json" } },
        ),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            status: "DONE",
            orderId: o2,
            totalAmount: 3900,
            approvedAt: new Date().toISOString(),
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        ),
      );

    const r2 = await app.inject({
      method: "POST",
      url: "/api/v1/payments/toss/confirm",
      payload: { paymentKey: "pk_already_2", orderId: o2, amount: 3900 },
    });
    expect(r2.statusCode).toBe(200);
    expect(r2.json().success).toBe(true);
    expect(_getPaymentRecordForTest(o2)?.status).toBe("entitled");

    // (c) 승인·조회 모두 실패 -> pending 유지 (failed 아님) + 재승인 시 동일 Idempotency-Key 사용
    const o3 = (
      await app.inject({
        method: "POST",
        url: "/api/v1/payments/create-order",
        payload: { planId: "day-pass" },
      })
    ).json().orderId as string;

    fetchMock
      .mockRejectedValueOnce(new Error("network down"))
      .mockRejectedValueOnce(new Error("lookup network down"));

    const r3a = await app.inject({
      method: "POST",
      url: "/api/v1/payments/toss/confirm",
      payload: { paymentKey: "pk_both_fail_3", orderId: o3, amount: 990 },
    });
    expect(r3a.statusCode).toBe(503);
    expect(r3a.json().error).toContain("결제 확인 중입니다");
    expect(_getPaymentRecordForTest(o3)?.status).toBe("pending");

    // 같은 주문 재승인 시도 -> 동일 Idempotency-Key 헤더 검증
    const firstConfirmInit = fetchMock.mock.calls[fetchMock.mock.calls.length - 2]?.[1] as RequestInit;
    const firstIdemKey = (firstConfirmInit?.headers as Record<string, string>)["Idempotency-Key"];
    expect(firstIdemKey).toMatch(/^[0-9a-f-]{36}$/i);

    fetchMock.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          status: "DONE",
          orderId: o3,
          totalAmount: 990,
          approvedAt: new Date().toISOString(),
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );
    const r3b = await app.inject({
      method: "POST",
      url: "/api/v1/payments/toss/confirm",
      payload: { paymentKey: "pk_both_fail_3", orderId: o3, amount: 990 },
    });
    expect(r3b.statusCode).toBe(200);
    const secondConfirmInit = fetchMock.mock.calls[fetchMock.mock.calls.length - 1]?.[1] as RequestInit;
    const secondIdemKey = (secondConfirmInit?.headers as Record<string, string>)["Idempotency-Key"];
    expect(secondIdemKey).toBe(firstIdemKey);

    await app.close();
  });

  it("4) 동시 승인 경합: 이미 entitled된 주문에 불일치 응답이 와도 entitled 유지", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const app = createTestApp();
    await paymentRoutes(app);

    const orderId = (
      await app.inject({
        method: "POST",
        url: "/api/v1/payments/create-order",
        payload: { planId: "day-pass" },
      })
    ).json().orderId as string;

    // fetch 대기 중에 다른 요청이 주문을 entitled로 확정한 상황을 시뮬레이션
    fetchMock.mockImplementationOnce(async () => {
      const rec = _getPaymentRecordForTest(orderId)!;
      rec.status = "entitled";
      rec.adFreeUntil = Date.now() + 24 * 3600 * 1000;
      rec.paymentKey = "pk_race_winner";
      return new Response(
        JSON.stringify({ status: "ABORTED", orderId, totalAmount: 0 }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    });

    const raceRes = await app.inject({
      method: "POST",
      url: "/api/v1/payments/toss/confirm",
      payload: { paymentKey: "pk_race_loser", orderId, amount: 990 },
    });
    expect(raceRes.statusCode).toBe(200);
    expect(raceRes.json().duplicate).toBe(true);
    expect(_getPaymentRecordForTest(orderId)?.status).toBe("entitled");

    await app.close();
  });

  it("5) 웹훅: 서명 불일치 401, 조회 실패 503, 본문 조작 무시(조회 결과만 사용), CANCELED 후 verify-token valid=false", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const app = createTestApp();
    await paymentRoutes(app);

    const orderId = (
      await app.inject({
        method: "POST",
        url: "/api/v1/payments/create-order",
        payload: { planId: "day-pass" },
      })
    ).json().orderId as string;

    fetchMock.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          status: "DONE",
          orderId,
          totalAmount: 990,
          approvedAt: new Date().toISOString(),
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );
    const confirmRes = await app.inject({
      method: "POST",
      url: "/api/v1/payments/toss/confirm",
      payload: { paymentKey: "pk_wh_1", orderId, amount: 990 },
    });
    const passToken = confirmRes.json().pass.token as string;

    const nowIso = new Date().toISOString();

    // 서명 불일치 -> 401
    const badSigRes = await app.inject({
      method: "POST",
      url: "/api/v1/payments/webhook/toss",
      headers: {
        "content-type": "application/json",
        "tosspayments-webhook-signature": "v1:invalidbase64signature",
        "tosspayments-webhook-transmission-time": nowIso,
      },
      payload: JSON.stringify({
        eventType: "PAYMENT_STATUS_CHANGED",
        data: { paymentKey: "pk_wh_1", totalAmount: 999999, status: "DONE" },
      }),
    });
    expect(badSigRes.statusCode).toBe(401);

    // 웹훅 조회 API 실패 -> 503 (토스 재전송 유도)
    const webhookBody = JSON.stringify({
      eventType: "PAYMENT_STATUS_CHANGED",
      createdAt: nowIso,
      data: { paymentKey: "pk_wh_1", orderId: "fake_order", totalAmount: 999999, status: "DONE" },
    });
    const goodSig = makeTossSignature(process.env.TOSS_WEBHOOK_SECRET!, webhookBody, nowIso);
    fetchMock.mockResolvedValueOnce(new Response("upstream error", { status: 500 }));
    const whFailRes = await app.inject({
      method: "POST",
      url: "/api/v1/payments/webhook/toss",
      headers: {
        "content-type": "application/json",
        "tosspayments-webhook-signature": goodSig,
        "tosspayments-webhook-transmission-time": nowIso,
      },
      payload: webhookBody,
    });
    expect(whFailRes.statusCode).toBe(503);

    // 조회 API CANCELED 반환 -> 환불 처리 -> verify-token valid=false
    fetchMock.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          paymentKey: "pk_wh_1",
          orderId,
          status: "CANCELED",
          totalAmount: 990,
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );
    const whOkRes = await app.inject({
      method: "POST",
      url: "/api/v1/payments/webhook/toss",
      headers: {
        "content-type": "application/json",
        "tosspayments-webhook-signature": goodSig,
        "tosspayments-webhook-transmission-time": nowIso,
      },
      payload: webhookBody,
    });
    expect(whOkRes.statusCode).toBe(200);

    const verifyAfter = await app.inject({
      method: "POST",
      url: "/api/v1/payments/verify-token",
      payload: { token: passToken },
    });
    expect(verifyAfter.json().valid).toBe(false);

    await app.close();
  });

  it("6) 일일 횟수: preview/analyze 보조 POST는 미차감, 실제 처리 POST는 차감(11번째 429), 유효 패스 통과, 만료 토큰 429", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const { redis, counters, ttls } = createFakeRedis();
    const app = createTestApp();
    await registerDailyQuota(app, { redisProvider: () => redis });
    await paymentRoutes(app);

    app.post("/api/v1/tools/image/optimize-for-web/preview", async () => ({ ok: true }));
    app.post("/api/v1/tools/image/image-enhancement/analyze", async () => ({ ok: true }));
    app.post("/api/v1/tools/image/passport-photo/analyze", async () => ({ ok: true }));
    app.post("/api/v1/tools/pdf/pdf-to-image/preview", async () => ({ ok: true }));
    app.post("/api/v1/tools/image/compress", async () => ({ ok: true }));

    // 보조 POST 15회 호출 -> 일일 횟수 미차감
    for (let i = 0; i < 5; i++) {
      expect((await app.inject({ method: "POST", url: "/api/v1/tools/image/optimize-for-web/preview" })).statusCode).toBe(200);
      expect((await app.inject({ method: "POST", url: "/api/v1/tools/image/image-enhancement/analyze" })).statusCode).toBe(200);
      expect((await app.inject({ method: "POST", url: "/api/v1/tools/pdf/pdf-to-image/preview" })).statusCode).toBe(200);
    }
    expect(counters.size).toBe(0);

    // 실제 처리 POST 1~10회 통과 + 원자적 TTL 설정 확인
    for (let i = 1; i <= 10; i++) {
      const r = await app.inject({ method: "POST", url: "/api/v1/tools/image/compress" });
      expect(r.statusCode).toBe(200);
    }
    expect(ttls.size).toBe(1);

    // 11번째 429
    const eleventh = await app.inject({ method: "POST", url: "/api/v1/tools/image/compress" });
    expect(eleventh.statusCode).toBe(429);
    expect(eleventh.json().code).toBe("DAILY_QUOTA_EXCEEDED");

    // 유효 패스 -> 통과
    const orderId = (
      await app.inject({
        method: "POST",
        url: "/api/v1/payments/create-order",
        payload: { planId: "day-pass" },
      })
    ).json().orderId as string;
    fetchMock.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          status: "DONE",
          orderId,
          totalAmount: 990,
          approvedAt: new Date().toISOString(),
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );
    const validToken = (
      await app.inject({
        method: "POST",
        url: "/api/v1/payments/toss/confirm",
        payload: { paymentKey: "pk_quota_ok", orderId, amount: 990 },
      })
    ).json().pass.token as string;

    expect(
      (
        await app.inject({
          method: "POST",
          url: "/api/v1/tools/image/compress",
          headers: { "x-snapcut-pass": validToken },
        })
      ).statusCode,
    ).toBe(200);

    // 만료 토큰 -> 429
    const expiredToken = issuePassToken("day-pass", orderId, Date.now() - 60_000, 24).token;
    expect(
      (
        await app.inject({
          method: "POST",
          url: "/api/v1/tools/image/compress",
          headers: { "x-snapcut-pass": expiredToken },
        })
      ).statusCode,
    ).toBe(429);

    await app.close();
  });

  it("7) batch: 패스 없이 100장 통과, 101장 402 BATCH_LIMIT", async () => {
    const app = createTestApp();
    app.post("/api/v1/tools/image/compress/batch", async (req, reply) => {
      const count = Number((req.body as { fileCount?: number })?.fileCount || 0);
      if (!(await enforceFreeBatchLimit(req, reply, count))) return;
      return { ok: true };
    });

    const hundredRes = await app.inject({
      method: "POST",
      url: "/api/v1/tools/image/compress/batch",
      payload: { fileCount: 100 },
    });
    expect(hundredRes.statusCode).toBe(200);

    const overRes = await app.inject({
      method: "POST",
      url: "/api/v1/tools/image/compress/batch",
      payload: { fileCount: 101 },
    });
    expect(overRes.statusCode).toBe(402);
    expect(overRes.json().code).toBe("BATCH_LIMIT");
    expect(overRes.json().limit).toBe(100);

    await app.close();
  });

  it("8) 패스 첫 사용 시각(firstUsedAt): 실패(4xx/5xx) 시 미기록, 2xx 성공 시 기록, 2회 성공 시 첫 시각 유지", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const infoSpy = vi.spyOn(console, "info").mockImplementation(() => {});

    const { redis } = createFakeRedis();
    const app = createTestApp();
    await registerDailyQuota(app, { redisProvider: () => redis });
    await paymentRoutes(app);
    app.post("/api/v1/tools/image/fail400", async (_req, reply) => reply.code(400).send({ error: "bad input" }));
    app.post("/api/v1/tools/image/fail500", async (_req, reply) => reply.code(500).send({ error: "crash" }));
    app.post("/api/v1/tools/image/compress", async () => ({ ok: true }));

    const orderId = (
      await app.inject({
        method: "POST",
        url: "/api/v1/payments/create-order",
        payload: { planId: "day-pass" },
      })
    ).json().orderId as string;

    fetchMock.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          status: "DONE",
          orderId,
          totalAmount: 990,
          approvedAt: new Date().toISOString(),
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );
    const passToken = (
      await app.inject({
        method: "POST",
        url: "/api/v1/payments/toss/confirm",
        payload: { paymentKey: "pk_first_use_1", orderId, amount: 990 },
      })
    ).json().pass.token as string;

    // 4xx·5xx 실패 시 firstUsedAt 기록되지 않음
    expect(
      (
        await app.inject({
          method: "POST",
          url: "/api/v1/tools/image/fail400",
          headers: { "x-snapcut-pass": passToken },
        })
      ).statusCode,
    ).toBe(400);
    expect(
      (
        await app.inject({
          method: "POST",
          url: "/api/v1/tools/image/fail500",
          headers: { "x-snapcut-pass": passToken },
        })
      ).statusCode,
    ).toBe(500);
    expect(_getPaymentRecordForTest(orderId)?.firstUsedAt).toBeUndefined();
    expect(infoSpy).not.toHaveBeenCalled();

    // 1회차 200 성공 -> firstUsedAt 기록 + 로그 1회
    const firstCall = await app.inject({
      method: "POST",
      url: "/api/v1/tools/image/compress",
      headers: { "x-snapcut-pass": passToken },
    });
    expect(firstCall.statusCode).toBe(200);
    const firstUsedAt = _getPaymentRecordForTest(orderId)?.firstUsedAt;
    expect(typeof firstUsedAt).toBe("number");
    expect(infoSpy).toHaveBeenCalledWith("[Payments] 패스 첫 사용", orderId);

    // 짧은 대기 후 2회차 200 성공 -> firstUsedAt은 첫 시각 그대로 유지
    await new Promise((r) => setTimeout(r, 15));
    const secondCall = await app.inject({
      method: "POST",
      url: "/api/v1/tools/image/compress",
      headers: { "x-snapcut-pass": passToken },
    });
    expect(secondCall.statusCode).toBe(200);
    expect(_getPaymentRecordForTest(orderId)?.firstUsedAt).toBe(firstUsedAt);
    expect(infoSpy).toHaveBeenCalledTimes(1);

    await app.close();
  });

  it("13) release-prep-8: 성공(200)은 1 증가, 실패(501)는 DECR로 원복, 429(한도 초과)는 되돌리지 않음, 키 만료 시 DEL 정리", async () => {
    const { redis, counters, ttls } = createFakeRedis();
    const app = createTestApp();
    await registerDailyQuota(app, { redisProvider: () => redis });

    app.post("/api/v1/tools/image/resize", async () => ({ ok: true }));
    app.post("/api/v1/tools/image/remove-background", async (_req, reply) =>
      reply.status(501).send({ code: "FEATURE_NOT_INSTALLED", error: "Feature not installed" }),
    );
    app.post("/api/v1/tools/image/expire-midflight", async (_req, reply) => {
      // 요청 처리 도중 자정 만료로 키가 사라진 상황 시뮬레이션
      counters.clear();
      ttls.clear();
      return reply.status(501).send({ code: "FEATURE_NOT_INSTALLED", error: "Feature not installed" });
    });

    const getCounter = () => {
      const vals = Array.from(counters.values());
      return vals.length > 0 ? vals[0] : 0;
    };

    // 1. 성공 요청 -> 카운터 1 증가
    const okRes = await app.inject({ method: "POST", url: "/api/v1/tools/image/resize" });
    expect(okRes.statusCode).toBe(200);
    expect(getCounter()).toBe(1);

    // 2. 실패(501) 요청 -> preHandler 증가 후 onResponse에서 DECR로 원래 값(1) 복구
    const failRes = await app.inject({
      method: "POST",
      url: "/api/v1/tools/image/remove-background",
    });
    expect(failRes.statusCode).toBe(501);
    expect(getCounter()).toBe(1);

    // 3. 나머지 9회 성공으로 한도(10회) 도달
    for (let i = 0; i < 9; i++) {
      const r = await app.inject({ method: "POST", url: "/api/v1/tools/image/resize" });
      expect(r.statusCode).toBe(200);
    }
    expect(getCounter()).toBe(10);

    // 4. 11번째 요청 -> 429(DAILY_QUOTA_EXCEEDED), DECR로 되돌리지 않고 11 유지
    const exceededRes = await app.inject({ method: "POST", url: "/api/v1/tools/image/resize" });
    expect(exceededRes.statusCode).toBe(429);
    expect(exceededRes.json().code).toBe("DAILY_QUOTA_EXCEEDED");
    expect(getCounter()).toBe(11);

    // 5. 키가 없을 때(자정 만료 등) 실패 되돌리기 -> DECR <= 0 이므로 DEL 되어 키가 남지 않음
    counters.clear();
    ttls.clear();
    const expiredFailRes = await app.inject({
      method: "POST",
      url: "/api/v1/tools/image/expire-midflight",
    });
    expect(expiredFailRes.statusCode).toBe(501);
    expect(counters.size).toBe(0);
    expect(ttls.size).toBe(0);

    await app.close();
  });
});
