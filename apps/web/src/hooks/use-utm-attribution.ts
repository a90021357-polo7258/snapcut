import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  getStoredUtmAttribution,
  persistUtmAttribution,
  trackRevenueTelemetry,
  type UtmAttributionContext,
} from "@/lib/telemetry";
import { normalizeToolId } from "@/lib/tool-aliases";

const CLICK_TRACKED_SESSION_KEY = "snapcut_utm_click_tracked_v1";

function resolveArticleId(params: URLSearchParams): string | undefined {
  const explicitId = params.get("article_id") || params.get("manuscript_id");
  if (explicitId && explicitId.trim()) return explicitId.trim();
  const campaign = params.get("utm_campaign")?.trim();
  if (campaign && (campaign.startsWith("tm_") || campaign.startsWith("pseo_"))) {
    return campaign;
  }
  return undefined;
}

/**
 * 외연 원고(WordPress, Tistory, Naver, YouTube 등)에서 유입된 UTM 및 원고 ID를
 * 세션 스토리지 & 7일 TTL 로컬스토리지에 영속 바인딩하고, 최초 유입 클릭을 `:8000`에 역송신한다.
 */
export function useUtmAttribution(explicitToolId?: string | null): UtmAttributionContext | null {
  const location = useLocation();
  const [attribution, setAttribution] = useState<UtmAttributionContext | null>(() =>
    getStoredUtmAttribution(),
  );

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const utmSource = params.get("utm_source")?.trim() || undefined;
    const utmMedium = params.get("utm_medium")?.trim() || undefined;
    const utmCampaign = params.get("utm_campaign")?.trim() || undefined;
    const utmContent = params.get("utm_content")?.trim() || undefined;
    const articleId = resolveArticleId(params);
    const rawTool = explicitToolId || params.get("tool")?.trim() || undefined;
    const toolId = rawTool ? normalizeToolId(rawTool) : undefined;

    if (utmSource || utmMedium || utmCampaign || articleId) {
      const nextCtx: UtmAttributionContext = {
        utm_source: utmSource,
        utm_medium: utmMedium,
        utm_campaign: utmCampaign,
        utm_content: utmContent,
        article_id: articleId,
        tool_id: toolId,
        landing_path: `${location.pathname}${location.search}`,
      };
      persistUtmAttribution(nextCtx);
      setAttribution(nextCtx);

      // 동일 세션 내 중복 click_to_app 송신 방지
      try {
        const dedupeKey = `${utmSource || ""}|${utmCampaign || ""}|${articleId || ""}|${toolId || ""}`;
        const prevKey = window.sessionStorage.getItem(CLICK_TRACKED_SESSION_KEY);
        if (prevKey !== dedupeKey) {
          window.sessionStorage.setItem(CLICK_TRACKED_SESSION_KEY, dedupeKey);
          trackRevenueTelemetry({
            stream_type: "click_to_app",
            tool_id: toolId,
            network: utmSource,
            amount_usd: 0,
            utm_source: utmSource,
            utm_medium: utmMedium,
            utm_campaign: utmCampaign,
            article_id: articleId,
            meta: {
              landing_path: nextCtx.landing_path,
              utm_content: utmContent,
            },
          });
        }
      } catch {
        // 스토리지 제한 환경 무시
      }
    }
  }, [location.pathname, location.search, explicitToolId]);

  return attribution;
}
