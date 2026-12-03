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
let lastTrackedVisitKey: string | null = null;

const TOOL_CATEGORY_SEGMENTS = new Set(["image", "video", "audio", "pdf", "files", "file", "tools", "data"]);

function extractToolIdFromPathname(pathname: string): string | undefined {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length >= 2 && TOOL_CATEGORY_SEGMENTS.has(parts[0].toLowerCase())) {
    return parts[1];
  }
  return undefined;
}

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
 * 세션 스토리지 & 7일 TTL 로컬스토리지에 영속 바인딩하고, 최초 유입 클릭을 동일 출처 릴레이(/api/v1/telemetry/relay)로 송신한다.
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
    const rawTool =
      explicitToolId ||
      params.get("tool")?.trim() ||
      extractToolIdFromPathname(location.pathname) ||
      undefined;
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

      // 동일 방문(같은 UTM + 같은 경로)에서는 1건만 송신 (AppLayout과 ToolPage 중복 호출 차단)
      try {
        const dedupeKey = `${utmSource || ""}|${utmMedium || ""}|${utmCampaign || ""}|${articleId || ""}|${location.pathname}`;
        const prevKey = window.sessionStorage.getItem(CLICK_TRACKED_SESSION_KEY);
        if (lastTrackedVisitKey !== dedupeKey && prevKey !== dedupeKey) {
          lastTrackedVisitKey = dedupeKey;
          window.sessionStorage.setItem(CLICK_TRACKED_SESSION_KEY, dedupeKey);
          trackRevenueTelemetry({
            stream_type: "click_to_app",
            tool_id: toolId,
            network: utmSource,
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
