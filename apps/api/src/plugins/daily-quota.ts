/**
 * 서버 기준 일일 무료 처리 횟수 및 무료 일괄 처리(100장) 제한 플러그인.
 *
 * - 대상: POST /api/v1/tools/... (미리보기·분석·조회 보조 경로 제외) 및 POST /api/v1/pipeline/execute, POST /api/v1/pipeline/batch
 * - 유효한 X-SnapCut-Pass 토큰이 있으면 무제한 통과
 * - 미보유 시 로그인 회원 25회/일 (user.id), 비로그인 10회/일 (request.ip)
 * - 날짜 기준: 한국 시간(KST, UTC+9) 자정, Redis multi().incr().expire(key, ttl, "NX")로 원자적 TTL 보장
 * - Redis 오류 시 서비스 중단 방지를 위해 통과 + 경고 로그
 */
import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { env } from "../config.js";
import { sharedRedis } from "../jobs/connection.js";
import { markPassFirstUse, verifyPassToken } from "../routes/payments.js";
import { getAuthUser } from "./auth.js";

export const FREE_ANON_DAILY_LIMIT = 10;
export const FREE_USER_DAILY_LIMIT = 25;
export const FREE_BATCH_FILE_LIMIT = 100;

const KST_OFFSET_MS = 9 * 60 * 60 * 1000;

/**
 * 결과 파일을 생성하지 않는 도구 보조 POST 서브경로 (일일 무료 횟수 차감 제외)
 * - /api/v1/tools/image/optimize-for-web/preview
 * - /api/v1/tools/image/image-enhancement/analyze
 * - /api/v1/tools/image/passport-photo/analyze
 * - /api/v1/tools/pdf/pdf-to-image/preview (및 pdf-to-jpg/png 등 파생 preview)
 * - /api/v1/tools/pdf/pdf-to-image/info (및 파생 info)
 * - /api/v1/tools/image/gif-tools/info
 * - /api/v1/tools/image/edit-metadata/inspect
 * - /api/v1/tools/image/strip-metadata/inspect
 */
const AUXILIARY_TOOL_SUBACTIONS = new Set(["preview", "analyze", "inspect", "info"]);

/**
 * 실제 서버 처리 실행 경로 여부 판별 (GET, 조회·저장·삭제, 미리보기·분석 보조 경로 제외)
 */
export function isQuotaProtectedPath(method: string, url: string): boolean {
  if (method.toUpperCase() !== "POST") return false;
  const path = url.split("?")[0].replace(/\/+$/, "");
  if (path.startsWith("/api/v1/tools/")) {
    const remainder = path.slice("/api/v1/tools/".length);
    const segments = remainder.split("/").filter(Boolean);
    // 3단계 이상 경로 중 preview/analyze/inspect/info 보조 요청 제외 (단독 도구 /image/info 는 2단계라 포함)
    if (segments.length >= 3 && AUXILIARY_TOOL_SUBACTIONS.has(segments[segments.length - 1])) {
      return false;
    }
    return true;
  }
  if (path === "/api/v1/pipeline/execute" || path === "/api/v1/pipeline/batch") return true;
  return false;
}

/**
 * 현재 시각 기준 KST 날짜(YYYY-MM-DD)와 다음 KST 자정까지 남은 초(TTL) 계산
 */
export function getKstDayAndTtlSec(nowMs: number = Date.now()): {
  kstDate: string;
  ttlSec: number;
} {
  const kstNow = new Date(nowMs + KST_OFFSET_MS);
  const year = kstNow.getUTCFullYear();
  const month = kstNow.getUTCMonth();
  const day = kstNow.getUTCDate();
  const kstDate = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  const nextMidnightUtcMs = Date.UTC(year, month, day + 1, 0, 0, 0) - KST_OFFSET_MS;
  const ttlSec = Math.max(1, Math.ceil((nextMidnightUtcMs - nowMs) / 1000));
  return { kstDate, ttlSec };
}

export function extractPassToken(request: FastifyRequest): string {
  const raw = request.headers["x-snapcut-pass"];
  if (Array.isArray(raw)) return (raw[0] || "").trim();
  return typeof raw === "string" ? raw.trim() : "";
}

export async function hasValidPass(request: FastifyRequest): Promise<boolean> {
  const token = extractPassToken(request);
  if (!token) return false;
  const res = await verifyPassToken(token);
  return res.valid;
}

/**
 * 일괄(batch) 처리 경로의 서버 무료 상한(100개) 검사.
 * - 파일 수가 100개 이하이거나 유효한 패스가 있으면 true
 * - 초과 시 402 { code: "BATCH_LIMIT", limit: 100 } 응답 후 false
 */
type QuotaTrackedRequest = FastifyRequest & {
  snapcutPassOrderId?: string;
  snapcutQuotaRedisKey?: string;
};

export async function enforceFreeBatchLimit(
  request: FastifyRequest,
  reply: FastifyReply,
  fileCount: number,
): Promise<boolean> {
  if (fileCount <= FREE_BATCH_FILE_LIMIT) return true;
  const token = extractPassToken(request);
  if (token) {
    const res = await verifyPassToken(token);
    if (res.valid) {
      if (res.orderId) {
        (request as QuotaTrackedRequest).snapcutPassOrderId = res.orderId;
      }
      return true;
    }
  }
  reply.status(402).send({
    code: "BATCH_LIMIT",
    limit: FREE_BATCH_FILE_LIMIT,
    error: `무료 플랜에서는 한 번에 최대 ${FREE_BATCH_FILE_LIMIT}개 파일까지 일괄 처리할 수 있습니다.`,
  });
  return false;
}

export interface DailyQuotaRedisMultiLike {
  incr(key: string): DailyQuotaRedisMultiLike;
  expire(key: string, seconds: number, mode?: "NX"): DailyQuotaRedisMultiLike;
  exec(): Promise<Array<[Error | null, unknown]> | null>;
}

export interface DailyQuotaRedisLike {
  incr(key: string): Promise<number>;
  decr?(key: string): Promise<number>;
  del?(key: string): Promise<unknown>;
  expire(key: string, seconds: number, mode?: "NX"): Promise<unknown>;
  multi?: () => DailyQuotaRedisMultiLike;
}

async function incrementQuotaAtomic(
  redis: DailyQuotaRedisLike,
  key: string,
  ttlSec: number,
): Promise<number> {
  if (typeof redis.multi === "function") {
    const results = await redis.multi().incr(key).expire(key, ttlSec, "NX").exec();
    const incrResult = results?.[0];
    if (incrResult?.[0]) throw incrResult[0];
    return Number(incrResult?.[1] ?? 0);
  }
  const used = await redis.incr(key);
  await redis.expire(key, ttlSec, "NX");
  return used;
}

export async function registerDailyQuota(
  app: FastifyInstance,
  options?: { redisProvider?: () => DailyQuotaRedisLike },
): Promise<void> {
  const trustProxyRaw = String(process.env.TRUST_PROXY ?? env.TRUST_PROXY ?? "false")
    .trim()
    .toLowerCase();
  if (process.env.NODE_ENV === "production" && trustProxyRaw === "false") {
    app.log.warn(
      "프록시 뒤에서는 TRUST_PROXY를 설정해야 비로그인 횟수가 사용자별로 집계됩니다",
    );
  }

  const getRedis = options?.redisProvider ?? (() => sharedRedis() as unknown as DailyQuotaRedisLike);

  app.addHook("preHandler", async (request: FastifyRequest, reply: FastifyReply) => {
    if (!isQuotaProtectedPath(request.method, request.url)) return;

    // 유효 패스 보유 시 일일 횟수 무제한 — 첫 사용 시각은 onResponse(2xx)에서만 기록
    const passToken = extractPassToken(request);
    if (passToken) {
      const passResult = await verifyPassToken(passToken);
      if (passResult.valid) {
        if (passResult.orderId) {
          (request as QuotaTrackedRequest).snapcutPassOrderId = passResult.orderId;
        }
        return;
      }
    }

    const user = getAuthUser(request);
    const isAuthenticated = Boolean(user && user.id && user.id !== "anonymous");
    const limit = isAuthenticated ? FREE_USER_DAILY_LIMIT : FREE_ANON_DAILY_LIMIT;
    const { kstDate, ttlSec } = getKstDayAndTtlSec();
    const subject = isAuthenticated ? `user:${user!.id}` : `ip:${request.ip}`;
    const redisKey = `daily_quota:${kstDate}:${subject}`;

    try {
      const redis = getRedis();
      const used = await incrementQuotaAtomic(redis, redisKey, ttlSec);

      if (used > limit) {
        // 429(DAILY_QUOTA_EXCEEDED)로 막은 요청은 한도 초과 확인용으로 올린 횟수이므로 되돌리지 않는다.
        return reply.status(429).send({
          code: "DAILY_QUOTA_EXCEEDED",
          limit,
          used,
          error: "오늘의 무료 처리 횟수를 모두 사용했습니다.",
        });
      }

      // 한도 내에서 통과시킨 요청만 redisKey를 기록해 두고, 4xx/5xx 실패 시 onResponse에서 DECR로 되돌린다.
      (request as QuotaTrackedRequest).snapcutQuotaRedisKey = redisKey;
    } catch (err) {
      request.log.warn({ err, redisKey }, "[DailyQuota] Redis 오류로 횟수 제한을 건너뜁니다");
    }
  });

  // 실제 처리 응답이 2xx일 때만 패스 첫 사용 시각 기록 + 4xx/5xx 실패 시 무료 횟수 환불(DECR)
  app.addHook("onResponse", async (request: FastifyRequest, reply: FastifyReply) => {
    const tracked = request as QuotaTrackedRequest;
    const orderId = tracked.snapcutPassOrderId;
    if (orderId && reply.statusCode >= 200 && reply.statusCode < 300) {
      await markPassFirstUse(orderId);
    }

    // preHandler에서 한도 내 통과로 횟수를 올린 요청이 4xx/5xx로 실패하면 DECR로 되돌린다.
    // (429 DAILY_QUOTA_EXCEEDED는 애초에 snapcutQuotaRedisKey를 기록하지 않으며, 방어적으로도 제외한다.)
    const quotaKey = tracked.snapcutQuotaRedisKey;
    if (quotaKey && reply.statusCode >= 400 && reply.statusCode !== 429) {
      try {
        const redis = getRedis();
        if (typeof redis.decr === "function") {
          const next = await redis.decr(quotaKey);
          // 자정 만료 등으로 키가 사라진 뒤 DECR되어 0 이하가 되면 TTL 없는 음수/0 키를 남기지 않도록 DEL로 정리한다.
          if (next <= 0 && typeof redis.del === "function") {
            await redis.del(quotaKey);
          }
        }
      } catch (err) {
        request.log.warn({ err, redisKey: quotaKey }, "[DailyQuota] Redis 오류로 실패 횟수 되돌리기를 건너뜁니다");
      }
    }
  });
}
