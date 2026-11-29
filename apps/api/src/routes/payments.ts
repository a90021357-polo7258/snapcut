import { createHmac, randomBytes, randomUUID, timingSafeEqual } from "node:crypto";
import { eq } from "drizzle-orm";
import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { db, schema } from "../db/index.js";

/**
 * SNAP CUT Payment Routes (Toss Payments 실결제 연동 + 서버 검증 패스 토큰)
 * ---------------------------------------------------------------------------
 * 1. 서버 고정 가격표(PLANS) — 클라이언트 금액/기간/요금제 조작 원천 차단
 * 2. 토스 승인 API(POST /v1/payments/confirm) + 조회 API(GET /v1/payments/{paymentKey}) 검증
 * 3. 토스 웹훅 HMAC-SHA256(base64, v1:) + 5분 타임스탬프 검증 + 조회 API 재검증
 * 4. v2 패스 토큰("v2|{planId}|{orderId}|{expiresAt}") + DB 상태("entitled") 연동 60초 캐시
 * ---------------------------------------------------------------------------
 */

export const PLANS = {
  "day-pass": {
    amount: 990,
    hours: 24,
    orderName: "SNAP CUT 1일 패스(24시간)",
    amountUsd: 0.75,
  },
  starter: {
    amount: 3900,
    hours: 720,
    orderName: "SNAP CUT PRO 30일 패스",
    amountUsd: 2.9,
  },
} as const;

export type PaidPlanId = keyof typeof PLANS;

const WEBHOOK_TIMESTAMP_TOLERANCE_MS = 5 * 60 * 1000; // 5분
const PROCESSED_EVENT_TTL_MS = 24 * 60 * 60 * 1000; // 24시간
const MAX_INMEM_MAP_SIZE = 500;
const PASS_VERIFY_CACHE_TTL_MS = 60 * 1000; // 60초
const TOSS_API_BASE = "https://api.tosspayments.com";
const TOSS_CONFIRM_TIMEOUT_MS = 10_000;
const TOSS_LOOKUP_TIMEOUT_MS = 8_000;

const DEV_EPHEMERAL_SIGNING_SECRET = randomBytes(32).toString("hex");
const RADAR_API_BASE = (process.env.RADAR_API_URL || "http://127.0.0.1:8000").replace(/\/+$/, "");

const PAYMENT_NOT_CONFIGURED_MESSAGE = "결제 설정이 완료되지 않았습니다";

function getPaymentSigningSecret(): string {
  const configured = (process.env.PAYMENT_SIGNING_SECRET || "").trim();
  if (configured) return configured;
  return process.env.NODE_ENV === "production" ? "" : DEV_EPHEMERAL_SIGNING_SECRET;
}

function getTossSecretKey(): string {
  return (process.env.TOSS_SECRET_KEY || "").trim();
}

function getTossClientKey(): string {
  return (process.env.TOSS_PAYMENTS_CLIENT_KEY || "").trim();
}

function getTossWebhookSecret(): string {
  return (process.env.TOSS_WEBHOOK_SECRET || "").trim();
}

function isPaymentSigningConfigured(): boolean {
  return Boolean(getPaymentSigningSecret());
}

function isTossConfigured(): boolean {
  return Boolean(getTossSecretKey() && getTossClientKey());
}

function tossBasicAuthHeader(): string {
  return `Basic ${Buffer.from(`${getTossSecretKey()}:`, "utf8").toString("base64")}`;
}

if (process.env.NODE_ENV === "production" && !isPaymentSigningConfigured()) {
  console.error(
    "[SECURITY][Payments] NODE_ENV=production 환경에서 PAYMENT_SIGNING_SECRET 미설정 — 결제 경로는 503으로 비활성화됩니다.",
  );
}

async function dispatchSignedSubscriptionTelemetry(payload: Record<string, unknown>): Promise<void> {
  const telemetrySecret = (process.env.TELEMETRY_WEBHOOK_SECRET || "").trim();
  if (!telemetrySecret) return;
  const rawBody = JSON.stringify(payload);
  const sig = createHmac("sha256", telemetrySecret).update(rawBody, "utf8").digest("hex");
  try {
    const res = await fetch(`${RADAR_API_BASE}/api/telemetry/revenue`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Telemetry-Signature": `sha256=${sig}`,
      },
      body: rawBody,
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) {
      console.warn(`[Payments] Signed telemetry webhook failed: HTTP ${res.status}`);
    }
  } catch (err) {
    console.warn(`[Payments] Signed telemetry webhook error: ${(err as Error).message}`);
  }
}

// In-memory Cache + Postgres(schema.settings) 영속화 원장
const processedEvents = new Map<string, { timestamp: number; payload: unknown }>();

function pruneProcessedEvents(now: number = Date.now()): void {
  if (processedEvents.size <= MAX_INMEM_MAP_SIZE) return;
  for (const [key, entry] of processedEvents.entries()) {
    if (now - entry.timestamp > PROCESSED_EVENT_TTL_MS) {
      processedEvents.delete(key);
    }
  }
}

export interface PaymentRecord {
  orderId: string;
  paymentKey?: string;
  idempotencyKey?: string;
  provider: "toss";
  planId: PaidPlanId;
  amount: number;
  durationHours: number;
  currency: "KRW";
  customerEmail?: string;
  status: "pending" | "entitled" | "failed" | "refunded";
  adFreeUntil: number;
  firstUsedAt?: number;
  createdAt: number;
}

const paymentStore = new Map<string, PaymentRecord>();

export interface PassVerifyResult {
  valid: boolean;
  planId?: string;
  orderId?: string;
  expiresAt?: number;
}

const passVerifyCache = new Map<
  string,
  { result: PassVerifyResult; orderId?: string; cachedUntil: number }
>();

function invalidatePassCacheForOrder(orderId: string): void {
  for (const [token, entry] of passVerifyCache.entries()) {
    if (entry.orderId === orderId) {
      passVerifyCache.delete(token);
    }
  }
}

/** 단위 테스트 전용 상태 초기화 */
export function _resetPaymentStateForTest(): void {
  paymentStore.clear();
  processedEvents.clear();
  passVerifyCache.clear();
}

/** 단위 테스트 전용 원장 조회 */
export function _getPaymentRecordForTest(orderId: string): PaymentRecord | undefined {
  return paymentStore.get(orderId);
}

async function hasProcessedEvent(eventId: string): Promise<boolean> {
  if (processedEvents.has(eventId)) return true;
  try {
    const [row] = await db
      .select()
      .from(schema.settings)
      .where(eq(schema.settings.key, `pay:event:${eventId}`));
    if (row?.value) {
      const parsed = JSON.parse(row.value) as { timestamp: number; payload: unknown };
      processedEvents.set(eventId, parsed);
      return true;
    }
  } catch {
    // DB fallback ignore
  }
  return false;
}

async function markEventProcessed(eventId: string, payload: unknown): Promise<void> {
  pruneProcessedEvents();
  const entry = { timestamp: Date.now(), payload };
  processedEvents.set(eventId, entry);
  try {
    const serialized = JSON.stringify(entry);
    await db
      .insert(schema.settings)
      .values({ key: `pay:event:${eventId}`, value: serialized, updatedAt: new Date() })
      .onConflictDoUpdate({
        target: schema.settings.key,
        set: { value: serialized, updatedAt: new Date() },
      });
  } catch {
    // DB write best-effort
  }
}

async function getPaymentRecord(orderId: string): Promise<PaymentRecord | undefined> {
  const cached = paymentStore.get(orderId);
  if (cached) return cached;
  try {
    const [row] = await db
      .select()
      .from(schema.settings)
      .where(eq(schema.settings.key, `pay:order:${orderId}`));
    if (row?.value) {
      const parsed = JSON.parse(row.value) as PaymentRecord;
      paymentStore.set(orderId, parsed);
      return parsed;
    }
  } catch {
    // DB fallback ignore
  }
  return undefined;
}

async function savePaymentRecord(
  record: PaymentRecord,
  options?: { critical?: boolean; criticalLogPrefix?: string },
): Promise<void> {
  paymentStore.set(record.orderId, record);
  invalidatePassCacheForOrder(record.orderId);
  const serialized = JSON.stringify(record);
  const isCritical =
    options?.critical ?? (record.status === "entitled" || record.status === "refunded");
  const maxAttempts = isCritical ? 3 : 1; // 중요 상태/첫 사용 저장은 최초 시도 + 최대 2회 재시도
  const logPrefix = options?.criticalLogPrefix ?? "[CRITICAL][Payments] 결제 기록 DB 저장 실패";

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      await db
        .insert(schema.settings)
        .values({ key: `pay:order:${record.orderId}`, value: serialized, updatedAt: new Date() })
        .onConflictDoUpdate({
          target: schema.settings.key,
          set: { value: serialized, updatedAt: new Date() },
        });
      return;
    } catch {
      if (attempt >= maxAttempts && isCritical) {
        console.error(logPrefix, record.orderId);
      }
    }
  }
}

/**
 * 토스 결제 단건 조회 API (GET /v1/payments/{paymentKey}) — confirm 복구 및 웹훅 공용
 */
async function lookupTossPayment(
  paymentKey: string,
): Promise<{ ok: true; data: Record<string, unknown> } | { ok: false; status?: number }> {
  try {
    const res = await fetch(`${TOSS_API_BASE}/v1/payments/${encodeURIComponent(paymentKey)}`, {
      method: "GET",
      headers: { Authorization: tossBasicAuthHeader() },
      signal: AbortSignal.timeout(TOSS_LOOKUP_TIMEOUT_MS),
    });
    if (!res.ok) {
      return { ok: false, status: res.status };
    }
    const data = (await res.json()) as Record<string, unknown>;
    return { ok: true, data };
  } catch {
    return { ok: false };
  }
}

/**
 * 토스 웹훅 HMAC-SHA256 서명 및 5분 전송 시각 검증
 * - 서명 대상: "{원본 body}:{tosspayments-webhook-transmission-time}"
 * - 헤더 tosspayments-webhook-signature: "v1:{base64}" (쉼표로 복수 후보 가능)
 */
export function verifyTossWebhookSignature(
  secret: string,
  rawBody: string,
  sigHeader: string,
  transmissionTime: string,
  nowMs: number = Date.now(),
): boolean {
  if (!secret || !sigHeader || !transmissionTime) return false;
  const parsedTime = Date.parse(transmissionTime);
  if (!Number.isFinite(parsedTime)) return false;
  if (Math.abs(nowMs - parsedTime) > WEBHOOK_TIMESTAMP_TOLERANCE_MS) {
    return false;
  }

  const expectedB64 = createHmac("sha256", secret)
    .update(`${rawBody}:${transmissionTime}`, "utf8")
    .digest("base64");
  const bufExpected = Buffer.from(expectedB64, "base64");

  const candidates = sigHeader
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);

  for (const candidate of candidates) {
    if (!candidate.startsWith("v1:")) continue;
    const givenB64 = candidate.slice(3).trim();
    if (!givenB64) continue;
    try {
      const bufGiven = Buffer.from(givenB64, "base64");
      if (bufGiven.length === bufExpected.length && timingSafeEqual(bufExpected, bufGiven)) {
        return true;
      }
    } catch {
      // 다음 후보 계속 검사
    }
  }
  return false;
}

/**
 * v2 패스 토큰 발급: payload = "v2|{planId}|{orderId}|{expiresAt}"
 */
export function issuePassToken(
  planId: PaidPlanId,
  orderId: string,
  expiresAt: number,
  durationHours: number,
) {
  const secret = getPaymentSigningSecret();
  if (!secret) {
    throw new Error(PAYMENT_NOT_CONFIGURED_MESSAGE);
  }
  const payloadStr = `v2|${planId}|${orderId}|${expiresAt}`;
  const signature = createHmac("sha256", secret).update(payloadStr, "utf8").digest("hex");

  return {
    token: `${Buffer.from(payloadStr, "utf8").toString("base64")}.${signature}`,
    planId,
    orderId,
    expiresAt,
    durationHours,
  };
}

/**
 * v2 패스 토큰 검증 (서명 + 만료 + 주문 원장 status === "entitled")
 * - 60초 메모리 캐시 적용 (주문 상태 변경 시 즉시 무효화)
 * - 예전 형식(v2 아님) 토큰은 무효 처리
 */
export async function verifyPassToken(token: string): Promise<PassVerifyResult> {
  const secret = getPaymentSigningSecret();
  if (!secret || !token || !token.includes(".")) return { valid: false };

  const now = Date.now();
  const cached = passVerifyCache.get(token);
  if (cached && cached.cachedUntil > now) {
    if (cached.result.valid && cached.result.expiresAt && now > cached.result.expiresAt) {
      passVerifyCache.delete(token);
      return { valid: false };
    }
    return cached.result;
  }

  try {
    const dotIdx = token.lastIndexOf(".");
    if (dotIdx <= 0) return { valid: false };
    const b64Payload = token.slice(0, dotIdx);
    const givenSignature = token.slice(dotIdx + 1);
    const payloadStr = Buffer.from(b64Payload, "base64").toString("utf8");
    const expectedSignature = createHmac("sha256", secret).update(payloadStr, "utf8").digest("hex");

    const bufExpected = Buffer.from(expectedSignature, "hex");
    const bufGiven = Buffer.from(givenSignature, "hex");
    if (bufExpected.length !== bufGiven.length || !timingSafeEqual(bufExpected, bufGiven)) {
      return { valid: false };
    }

    const parts = payloadStr.split("|");
    if (parts.length !== 4 || parts[0] !== "v2") {
      return { valid: false };
    }

    const [, planId, orderId, expiresAtStr] = parts;
    const expiresAt = Number.parseInt(expiresAtStr, 10);
    if (!planId || !orderId || !Number.isFinite(expiresAt) || now > expiresAt) {
      return { valid: false };
    }

    const record = await getPaymentRecord(orderId);
    if (!record || record.status !== "entitled" || now > record.adFreeUntil) {
      const invalidRes: PassVerifyResult = { valid: false };
      passVerifyCache.set(token, {
        result: invalidRes,
        orderId,
        cachedUntil: now + PASS_VERIFY_CACHE_TTL_MS,
      });
      return invalidRes;
    }

    const validRes: PassVerifyResult = {
      valid: true,
      planId: record.planId,
      orderId: record.orderId,
      expiresAt,
    };
    passVerifyCache.set(token, {
      result: validRes,
      orderId,
      cachedUntil: now + PASS_VERIFY_CACHE_TTL_MS,
    });
    return validRes;
  } catch {
    return { valid: false };
  }
}

/**
 * 환불 가능 여부 판단용 패스 첫 사용 시각 기록 (최초 1회만 저장, 기존 시각 덮어쓰지 않음)
 */
export async function markPassFirstUse(orderId: string): Promise<number | null> {
  if (!orderId) return null;
  const record = await getPaymentRecord(orderId);
  if (!record) return null;
  if (typeof record.firstUsedAt === "number" && record.firstUsedAt > 0) {
    return record.firstUsedAt;
  }
  const now = Date.now();
  record.firstUsedAt = now;
  await savePaymentRecord(record, {
    critical: true,
    criticalLogPrefix: "[CRITICAL][Payments] 첫 사용 기록 저장 실패",
  });
  console.info("[Payments] 패스 첫 사용", orderId);
  return now;
}

export async function paymentRoutes(app: FastifyInstance) {
  /**
   * 1. 주문 생성 (서버 고정 가격표 PLANS 기준)
   */
  app.post("/api/v1/payments/create-order", async (req: FastifyRequest, reply: FastifyReply) => {
    if (!isPaymentSigningConfigured() || !isTossConfigured()) {
      return reply.code(503).send({ success: false, error: PAYMENT_NOT_CONFIGURED_MESSAGE });
    }
    const body = (req.body as Record<string, unknown>) || {};
    const rawPlanId = typeof body.planId === "string" ? body.planId.trim() : "";

    if (!(rawPlanId in PLANS)) {
      return reply.code(400).send({ success: false, error: "문의 전용 요금제입니다" });
    }

    const planId = rawPlanId as PaidPlanId;
    const plan = PLANS[planId];
    const rawEmail = typeof body.customerEmail === "string" ? body.customerEmail.trim() : "";
    const customerEmail = rawEmail || undefined;

    const orderId = `snap_${Date.now()}_${randomBytes(4).toString("hex")}`;
    const record: PaymentRecord = {
      orderId,
      idempotencyKey: randomUUID(),
      provider: "toss",
      planId,
      amount: plan.amount,
      durationHours: plan.hours,
      currency: "KRW",
      ...(customerEmail ? { customerEmail } : {}),
      status: "pending",
      adFreeUntil: 0,
      createdAt: Date.now(),
    };
    await savePaymentRecord(record);

    return reply.send({
      success: true,
      orderId,
      amount: plan.amount,
      orderName: plan.orderName,
      ...(customerEmail ? { customerEmail } : {}),
      clientKey: getTossClientKey(),
    });
  });

  /**
   * 2. 토스 결제 승인 (POST https://api.tosspayments.com/v1/payments/confirm)
   */
  app.post("/api/v1/payments/toss/confirm", async (req: FastifyRequest, reply: FastifyReply) => {
    if (!isPaymentSigningConfigured() || !getTossSecretKey()) {
      return reply.code(503).send({ success: false, error: PAYMENT_NOT_CONFIGURED_MESSAGE });
    }
    pruneProcessedEvents();
    const body = (req.body as Record<string, unknown>) || {};
    const paymentKey = typeof body.paymentKey === "string" ? body.paymentKey.trim() : "";
    const orderId = typeof body.orderId === "string" ? body.orderId.trim() : "";
    const amount = Number(body.amount);

    if (!paymentKey || !orderId || !Number.isFinite(amount) || amount <= 0) {
      return reply.code(400).send({ success: false, error: "Missing required payment fields" });
    }

    const existing = await getPaymentRecord(orderId);
    if (!existing) {
      return reply.code(404).send({ success: false, error: "주문을 찾을 수 없습니다" });
    }

    // 요청 금액과 저장 주문 금액 불일치 시 토스 호출 전 차단
    if (amount !== existing.amount) {
      return reply
        .code(400)
        .send({ success: false, error: "결제 금액이 주문 정보와 일치하지 않습니다" });
    }

    // 이미 승인(entitled)된 주문이면 기존 만료 시각으로 기존 패스를 재반환 (기간 재부여 금지)
    if (existing.status === "entitled") {
      const existingPass = issuePassToken(
        existing.planId,
        existing.orderId,
        existing.adFreeUntil,
        existing.durationHours,
      );
      return reply.send({
        success: true,
        duplicate: true,
        orderId: existing.orderId,
        paymentKey: existing.paymentKey || paymentKey,
        pass: existingPass,
      });
    }

    if (!existing.idempotencyKey) {
      existing.idempotencyKey = randomUUID();
      await savePaymentRecord(existing);
    }

    // 토스 승인 API 호출 (10초 타임아웃 + 주문별 고정 Idempotency-Key)
    let tossStatusCode = 0;
    let tossData: Record<string, unknown> = {};
    let confirmFailed = false;
    let confirmErrorCode = "";
    let confirmErrorMsg = "";

    try {
      const tossRes = await fetch(`${TOSS_API_BASE}/v1/payments/confirm`, {
        method: "POST",
        headers: {
          Authorization: tossBasicAuthHeader(),
          "Content-Type": "application/json",
          "Idempotency-Key": existing.idempotencyKey,
        },
        body: JSON.stringify({
          paymentKey,
          orderId: existing.orderId,
          amount: existing.amount,
        }),
        signal: AbortSignal.timeout(TOSS_CONFIRM_TIMEOUT_MS),
      });
      tossStatusCode = tossRes.status;
      try {
        tossData = (await tossRes.json()) as Record<string, unknown>;
      } catch {
        tossData = {};
      }
      if (!tossRes.ok) {
        confirmFailed = true;
        confirmErrorCode =
          typeof tossData.code === "string" ? tossData.code : `HTTP_${tossStatusCode}`;
        confirmErrorMsg =
          typeof tossData.message === "string"
            ? tossData.message
            : "토스 결제 승인에 실패했습니다";
      }
    } catch (err) {
      confirmFailed = true;
      confirmErrorCode = "TOSS_CONFIRM_NETWORK_ERROR";
      confirmErrorMsg =
        err instanceof Error && err.message
          ? `토스 결제 승인 요청 실패: ${err.message}`
          : "토스 결제 승인 요청에 실패했습니다";
    }

    // 승인 실패·타임아웃·ALREADY_PROCESSED_PAYMENT 시 조회 API로 실제 승인 상태 재확인
    if (confirmFailed) {
      const lookup = await lookupTossPayment(paymentKey);
      if (lookup.ok) {
        const lookupStatus = typeof lookup.data.status === "string" ? lookup.data.status : "";
        const lookupAmount = Number(lookup.data.totalAmount);
        const lookupOrderId = typeof lookup.data.orderId === "string" ? lookup.data.orderId : "";
        if (
          lookupStatus === "DONE" &&
          lookupAmount === existing.amount &&
          lookupOrderId === existing.orderId
        ) {
          tossData = lookup.data;
          confirmFailed = false;
        } else {
          // 조회 결과 실제 미승인/거절 확정 시 (이미 entitled면 덮어쓰지 않음)
          const latest = await getPaymentRecord(orderId);
          if (latest?.status === "entitled") {
            const existingPass = issuePassToken(
              latest.planId,
              latest.orderId,
              latest.adFreeUntil,
              latest.durationHours,
            );
            return reply.send({
              success: true,
              duplicate: true,
              orderId: latest.orderId,
              paymentKey: latest.paymentKey || paymentKey,
              pass: existingPass,
            });
          }
          if (lookupStatus === "READY" || lookupStatus === "IN_PROGRESS") {
            existing.paymentKey = paymentKey;
            await savePaymentRecord(existing);
            return reply.code(503).send({
              success: false,
              code: "PAYMENT_PENDING_VERIFICATION",
              error: "결제 확인 중입니다. 잠시 후 다시 시도해 주세요",
            });
          }
          existing.status = "failed";
          existing.paymentKey = paymentKey;
          await savePaymentRecord(existing);
          return reply.code(400).send({
            success: false,
            code: confirmErrorCode,
            error: confirmErrorMsg,
          });
        }
      } else {
        // 승인·조회 모두 실패 -> pending 유지 (failed로 바꾸지 않음)
        const latest = await getPaymentRecord(orderId);
        if (latest?.status === "entitled") {
          const existingPass = issuePassToken(
            latest.planId,
            latest.orderId,
            latest.adFreeUntil,
            latest.durationHours,
          );
          return reply.send({
            success: true,
            duplicate: true,
            orderId: latest.orderId,
            paymentKey: latest.paymentKey || paymentKey,
            pass: existingPass,
          });
        }
        existing.paymentKey = paymentKey;
        await savePaymentRecord(existing);
        return reply.code(503).send({
          success: false,
          code: "PAYMENT_PENDING_VERIFICATION",
          error: "결제 확인 중입니다. 잠시 후 다시 시도해 주세요",
        });
      }
    }

    // 응답 상태/금액/주문번호 일치 검증
    const verifiedStatus = typeof tossData.status === "string" ? tossData.status : "";
    const verifiedAmount = Number(tossData.totalAmount);
    const verifiedOrderId = typeof tossData.orderId === "string" ? tossData.orderId : "";

    if (
      verifiedStatus !== "DONE" ||
      verifiedAmount !== existing.amount ||
      verifiedOrderId !== existing.orderId
    ) {
      const latest = await getPaymentRecord(orderId);
      if (latest?.status === "entitled") {
        const existingPass = issuePassToken(
          latest.planId,
          latest.orderId,
          latest.adFreeUntil,
          latest.durationHours,
        );
        return reply.send({
          success: true,
          duplicate: true,
          orderId: latest.orderId,
          paymentKey: latest.paymentKey || paymentKey,
          pass: existingPass,
        });
      }
      existing.status = "failed";
      existing.paymentKey = paymentKey;
      await savePaymentRecord(existing);
      return reply.code(400).send({
        success: false,
        code: "TOSS_CONFIRM_MISMATCH",
        error: "토스 승인 응답이 주문 정보와 일치하지 않습니다",
      });
    }

    const parsedApprovedAt =
      typeof tossData.approvedAt === "string" ? Date.parse(tossData.approvedAt) : Number.NaN;
    const approvedAtMs = Number.isFinite(parsedApprovedAt) ? parsedApprovedAt : Date.now();
    const expiresAt = approvedAtMs + existing.durationHours * 60 * 60 * 1000;

    existing.status = "entitled";
    existing.paymentKey = paymentKey;
    existing.adFreeUntil = expiresAt;
    await savePaymentRecord(existing);
    await markEventProcessed(`${paymentKey}:DONE`, { orderId: existing.orderId, status: "DONE" });

    const passToken = issuePassToken(
      existing.planId,
      existing.orderId,
      expiresAt,
      existing.durationHours,
    );

    const planSpec = PLANS[existing.planId];
    void dispatchSignedSubscriptionTelemetry({
      stream_type: "subscription",
      slot_id: `checkout-${existing.planId}`,
      network: "toss",
      amount_usd: planSpec.amountUsd,
      amount_krw: existing.amount,
      tool_id: (body.tool_id as string) || undefined,
      utm_source: (body.utm_source as string) || undefined,
      utm_medium: (body.utm_medium as string) || undefined,
      utm_campaign: (body.utm_campaign as string) || undefined,
      article_id: (body.article_id as string) || undefined,
      meta: { planId: existing.planId, orderId: existing.orderId },
      event_time: new Date().toISOString(),
    });

    return reply.send({
      success: true,
      message: `${planSpec.orderName}가 활성화되었습니다.`,
      orderId: existing.orderId,
      paymentKey,
      pass: passToken,
    });
  });

  /**
   * 3. 토스 웹훅 (PAYMENT_STATUS_CHANGED — 원본 body HMAC 검증 + 조회 API 재검증)
   */
  app.post("/api/v1/payments/webhook/toss", async (req: FastifyRequest, reply: FastifyReply) => {
    const rawBody = (req as FastifyRequest & { rawBody?: string }).rawBody ?? "";
    const webhookSecret = getTossWebhookSecret();

    if (webhookSecret) {
      const sigHeader = String(req.headers["tosspayments-webhook-signature"] || "");
      const transmissionTime = String(req.headers["tosspayments-webhook-transmission-time"] || "");
      if (!verifyTossWebhookSignature(webhookSecret, rawBody, sigHeader, transmissionTime)) {
        return reply.code(401).send({ error: "Invalid Toss webhook signature" });
      }
    }

    const payload = (req.body as Record<string, unknown>) || {};
    if (payload.eventType !== "PAYMENT_STATUS_CHANGED") {
      return reply.code(200).send({ ok: true, ignored: true });
    }

    const dataObj = (payload.data as Record<string, unknown>) || {};
    const paymentKey = typeof dataObj.paymentKey === "string" ? dataObj.paymentKey.trim() : "";
    if (!paymentKey || !getTossSecretKey()) {
      return reply.code(200).send({ ok: true, ignored: true });
    }

    // 웹훅 본문 값은 신뢰하지 않고 토스 조회 API로 다시 확인한 값만 사용 (조회 실패 시 503으로 재전송 유도)
    const lookup = await lookupTossPayment(paymentKey);
    if (!lookup.ok) {
      req.log.warn({ paymentKey, status: lookup.status }, "Toss webhook lookup failed — returning 503 for retry");
      return reply.code(503).send({ ok: false, error: "Toss lookup temporarily unavailable" });
    }
    const verified = lookup.data;

    const verifiedOrderId = typeof verified.orderId === "string" ? verified.orderId.trim() : "";
    const verifiedStatus = typeof verified.status === "string" ? verified.status.trim() : "";
    const verifiedAmount = Number(verified.totalAmount);

    if (!verifiedOrderId || !verifiedStatus) {
      return reply.code(200).send({ ok: true, ignored: true });
    }

    const dedupeKey = `${paymentKey}:${verifiedStatus}`;
    if (await hasProcessedEvent(dedupeKey)) {
      return reply.code(200).send({ ok: true, duplicate: true });
    }

    const existing = await getPaymentRecord(verifiedOrderId);
    if (!existing) {
      return reply.code(200).send({ ok: true, ignored: true });
    }

    await markEventProcessed(dedupeKey, {
      orderId: verifiedOrderId,
      paymentKey,
      status: verifiedStatus,
    });

    if (verifiedStatus === "CANCELED" || verifiedStatus === "PARTIAL_CANCELED") {
      existing.status = "refunded";
      existing.adFreeUntil = 0;
      await savePaymentRecord(existing);
    } else if (
      verifiedStatus === "DONE" &&
      (existing.status === "pending" || existing.status === "failed") &&
      verifiedAmount === existing.amount
    ) {
      const parsedApprovedAt =
        typeof verified.approvedAt === "string" ? Date.parse(verified.approvedAt) : Number.NaN;
      const approvedAtMs = Number.isFinite(parsedApprovedAt) ? parsedApprovedAt : Date.now();
      existing.status = "entitled";
      existing.paymentKey = paymentKey;
      existing.adFreeUntil = approvedAtMs + existing.durationHours * 60 * 60 * 1000;
      await savePaymentRecord(existing);
    } else {
      req.log.info(
        { orderId: verifiedOrderId, verifiedStatus, currentStatus: existing.status },
        "Toss webhook status recorded without entitlement change",
      );
    }

    return reply.code(200).send({ ok: true });
  });

  /**
   * 4. Stripe 웹훅 (미사용 — 410 Gone)
   */
  app.post("/api/v1/payments/webhook/stripe", async (_req: FastifyRequest, reply: FastifyReply) => {
    return reply.code(410).send({ error: "Stripe 결제는 사용하지 않습니다" });
  });

  /**
   * 5. 패스 토큰 서버 검증
   */
  app.post("/api/v1/payments/verify-token", async (req: FastifyRequest, reply: FastifyReply) => {
    if (!isPaymentSigningConfigured()) {
      return reply.code(503).send({ valid: false, error: PAYMENT_NOT_CONFIGURED_MESSAGE });
    }
    const body = (req.body as { token?: string }) || {};
    const result = await verifyPassToken(typeof body.token === "string" ? body.token : "");
    return reply.send({
      valid: result.valid,
      planId: result.planId,
      expiresAt: result.expiresAt,
    });
  });
}
