import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";

/**
 * SNAP CUT Browser Telemetry Relay (POST /api/v1/telemetry/relay)
 * ---------------------------------------------------------------------------
 * - 방문자 브라우저가 관제탑(:8000)으로 직접 보내지 않고 SNAP CUT 동일 출처 API로 전송
 * - 서버가 RADAR_API_URL(운영: http://host.docker.internal:8000)로 서버 간 중계
 * - 허용 필드만 화이트리스트 통과(금액 amount_usd/amount_krw/amount는 브라우저 입력 무시)
 * - IP 기준 분당 요청 수 제한(초과 시 429)
 * - 관제탑이 꺼져 있거나 오류가 나도 방문자 UX에 영향 없도록 항상 204 반환
 * ---------------------------------------------------------------------------
 */

export const ALLOWED_RELAY_STREAM_TYPES = new Set([
  "click_to_app",
  "tool_execution",
  "adsense_onsite",
  "affiliate",
  "c2c_royalty",
  "point_redeem",
]);

export const ALLOWED_RELAY_TOP_FIELDS = [
  "stream_type",
  "tool_id",
  "slot_id",
  "network",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "article_id",
  "event",
  "event_type",
  "event_time",
  "meta",
] as const;

const ALLOWED_META_FIELDS = new Set([
  "landing_path",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "article_id",
  "locale",
  "category",
  "gearTitle",
  "authorId",
  "presetTitle",
  "runtimeMs",
  "fileSize",
  "originalSize",
  "network",
]);

const DEFAULT_RATE_LIMIT_PER_MIN = 60;
const RATE_WINDOW_MS = 60_000;
const MAX_TRACKED_IPS = 2000;

export interface TelemetryRelayOptions {
  radarBaseUrl?: string;
  rateLimitPerMinute?: number;
  fetchImpl?: typeof fetch;
}

function cleanString(val: unknown, maxLen: number): string | undefined {
  if (typeof val !== "string") return undefined;
  const trimmed = val.trim();
  if (!trimmed) return undefined;
  return trimmed.slice(0, maxLen);
}

function sanitizeMeta(raw: unknown): Record<string, string | number | boolean> | undefined {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return undefined;
  const out: Record<string, string | number | boolean> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (!ALLOWED_META_FIELDS.has(k)) continue;
    if (typeof v === "string") {
      const s = v.trim().slice(0, 240);
      if (s) out[k] = s;
    } else if (typeof v === "number" && Number.isFinite(v)) {
      out[k] = v;
    } else if (typeof v === "boolean") {
      out[k] = v;
    }
  }
  return Object.keys(out).length > 0 ? out : undefined;
}

export function sanitizeTelemetryRelayBody(raw: unknown): Record<string, unknown> | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const input = raw as Record<string, unknown>;
  const streamType = cleanString(input.stream_type, 40);
  if (!streamType || !ALLOWED_RELAY_STREAM_TYPES.has(streamType)) {
    return null;
  }

  const sanitized: Record<string, unknown> = {
    stream_type: streamType,
    // 브라우저 전달 금액은 절대 신뢰하지 않으며 항상 0으로 고정(실결제 금액은 서버 웹훅 전용)
    amount_usd: 0,
    amount_krw: 0,
  };

  const strLimits: Array<[string, number]> = [
    ["tool_id", 100],
    ["slot_id", 100],
    ["network", 80],
    ["utm_source", 120],
    ["utm_medium", 120],
    ["utm_campaign", 120],
    ["utm_content", 120],
    ["article_id", 120],
    ["event", 64],
    ["event_type", 64],
    ["event_time", 64],
  ];

  for (const [key, maxLen] of strLimits) {
    const cleaned = cleanString(input[key], maxLen);
    if (cleaned !== undefined) {
      sanitized[key] = cleaned;
    }
  }

  const meta = sanitizeMeta(input.meta);
  if (meta) {
    sanitized.meta = meta;
  }

  return sanitized;
}

export async function telemetryRelayRoutes(
  app: FastifyInstance,
  options: TelemetryRelayOptions = {},
): Promise<void> {
  const limitPerMin = Math.max(1, options.rateLimitPerMinute ?? DEFAULT_RATE_LIMIT_PER_MIN);
  const fetchFn = options.fetchImpl ?? fetch;
  const ipHits = new Map<string, number[]>();

  function isRateLimited(ip: string, now: number): boolean {
    if (ipHits.size > MAX_TRACKED_IPS) {
      ipHits.clear();
    }
    const cutoff = now - RATE_WINDOW_MS;
    const recent = (ipHits.get(ip) ?? []).filter((ts) => ts > cutoff);
    if (recent.length >= limitPerMin) {
      ipHits.set(ip, recent);
      return true;
    }
    recent.push(now);
    ipHits.set(ip, recent);
    return false;
  }

  app.post(
    "/api/v1/telemetry/relay",
    async (request: FastifyRequest, reply: FastifyReply) => {
      const clientIp = (request.ip || "unknown").trim();
      if (isRateLimited(clientIp, Date.now())) {
        return reply.status(429).send({ error: "Too many telemetry requests" });
      }

      const sanitized = sanitizeTelemetryRelayBody(request.body);
      if (!sanitized) {
        return reply.status(204).send();
      }

      const radarBase = (
        options.radarBaseUrl ??
        process.env.RADAR_API_URL ??
        "http://127.0.0.1:8000"
      ).replace(/\/+$/, "");

      try {
        await fetchFn(`${radarBase}/api/telemetry/revenue`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(sanitized),
          signal: AbortSignal.timeout(3000),
        });
      } catch {
        // 관제탑이 꺼져 있거나 네트워크 오류가 나도 방문자에게는 무소음 204 반환
      }

      return reply.status(204).send();
    },
  );
}
