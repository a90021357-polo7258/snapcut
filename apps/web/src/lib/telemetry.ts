/**
 * Master Radar Revenue & Activity Telemetry Dispatcher (I-4 Reverse Feedback & Closed-Loop Attribution)
 * ---------------------------------------------------------------------------
 * 1. 100% Non-blocking: navigator.sendBeacon 우선 적용 (페이지 이탈/백그라운드 안전)
 * 2. Zero UI Disruption: 오프라인/네트워크 오류 시 무소음(Silent Fallback) 보장
 * 3. Closed-Loop UTM Attribution: 세션 및 7일 TTL 로컬스토리지의 원고 귀속 정보를 자동 병합
 * 4. Same-Origin Relay: 브라우저에서 관제탑으로 직접 보내지 않고 SNAP CUT 서버(/api/v1/telemetry/relay)로 중계
 * ---------------------------------------------------------------------------
 */

export interface UtmAttributionContext {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  article_id?: string;
  tool_id?: string;
  landing_path?: string;
  captured_at?: string;
  expires_at?: number;
}

export interface RevenueTelemetryPayload {
  stream_type:
    | "adsense_onsite"
    | "affiliate"
    | "subscription"
    | "donation"
    | "click_to_app"
    | "tool_execution"
    | "c2c_royalty"
    | "point_redeem";
  tool_id?: string;
  slot_id?: string;
  network?: string;
  amount_usd?: number;
  amount_krw?: number;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  article_id?: string;
  meta?: Record<string, unknown>;
}

export const UTM_SESSION_STORAGE_KEY = "snapcut_utm_attribution_v1";
export const UTM_LOCAL_STORAGE_KEY = "snapcut_utm_last_touch_v1";
export const UTM_TTL_MS = 7 * 24 * 60 * 60 * 1000;

const TELEMETRY_RELAY_ENDPOINT = "/api/v1/telemetry/relay";

export function getStoredUtmAttribution(): UtmAttributionContext | null {
  if (typeof window === "undefined") return null;
  try {
    const rawSession = window.sessionStorage.getItem(UTM_SESSION_STORAGE_KEY);
    if (rawSession) {
      const parsed = JSON.parse(rawSession) as UtmAttributionContext;
      if (parsed && (parsed.utm_source || parsed.utm_campaign || parsed.article_id)) {
        return parsed;
      }
    }
    const rawLocal = window.localStorage.getItem(UTM_LOCAL_STORAGE_KEY);
    if (rawLocal) {
      const parsed = JSON.parse(rawLocal) as UtmAttributionContext;
      if (parsed && (!parsed.expires_at || Date.now() <= parsed.expires_at)) {
        return parsed;
      }
      window.localStorage.removeItem(UTM_LOCAL_STORAGE_KEY);
    }
  } catch {
    // 스토리지 접근 불가 환경 무시
  }
  return null;
}

export function persistUtmAttribution(ctx: UtmAttributionContext): void {
  if (typeof window === "undefined") return;
  const payload: UtmAttributionContext = {
    ...ctx,
    captured_at: ctx.captured_at || new Date().toISOString(),
    expires_at: Date.now() + UTM_TTL_MS,
  };
  try {
    window.sessionStorage.setItem(UTM_SESSION_STORAGE_KEY, JSON.stringify(payload));
    window.localStorage.setItem(UTM_LOCAL_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // 스토리지 용량 제한 등 무시
  }
}

export function trackRevenueTelemetry(payload: RevenueTelemetryPayload): void {
  try {
    const endpoint = TELEMETRY_RELAY_ENDPOINT;
    const stored = getStoredUtmAttribution();

    const utmSource = payload.utm_source || stored?.utm_source;
    const utmMedium = payload.utm_medium || stored?.utm_medium;
    const utmCampaign = payload.utm_campaign || stored?.utm_campaign;
    const articleId = payload.article_id || stored?.article_id;
    const resolvedToolId = payload.tool_id || stored?.tool_id;

    const mergedMeta: Record<string, unknown> = {
      ...(payload.meta || {}),
      ...(utmSource ? { utm_source: utmSource } : {}),
      ...(utmMedium ? { utm_medium: utmMedium } : {}),
      ...(utmCampaign ? { utm_campaign: utmCampaign } : {}),
      ...(articleId ? { article_id: articleId } : {}),
    };

    // 브라우저에서 금액 필드는 송신하지 않음 (결제 금액은 서버 웹훅 전용)
    const { amount_usd: _ignoredUsd, amount_krw: _ignoredKrw, ...safePayload } = payload;

    const body = JSON.stringify({
      ...safePayload,
      tool_id: resolvedToolId,
      utm_source: utmSource,
      utm_medium: utmMedium,
      utm_campaign: utmCampaign,
      article_id: articleId,
      meta: mergedMeta,
      event_time: new Date().toISOString(),
    });

    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([body], { type: "application/json" });
      const sent = navigator.sendBeacon(endpoint, blob);
      if (sent) return;
    }

    // Fallback: 동일 출처 Fire-and-forget 비동기 fetch
    fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => {
      // 오프라인 상태에서도 UI 흐름에 일절 간섭하지 않고 무소음 통과
    });
  } catch {
    // 런타임 방어
  }
}
