import { ExternalLink, Layers } from "lucide-react";
import { useMemo } from "react";
import { getToolProTipsData } from "@/data/tool_pro_tips_catalog";
import { trackRevenueTelemetry } from "@/lib/telemetry";

export interface ToolInlineAffiliateBannerProps {
  toolId: string;
  category?: string;
  locale?: string;
  variant?: "hero-dock" | "download-result";
}

/**
 * SNAP CUT Swiss Industrial Minimalist Affiliate Micro-Card
 * ---------------------------------------------------------------------------
 * 1. 100% Vertical-Safe Layout: 사이드바 너비(240~320px)에서도 텍스트 겹침 0%
 * 2. Swiss White Bento Aesthetics: 과도한 그라데이션/입체 그림자 100% 배제
 * 3. Coupang Direct Product Integration: WAF 차단 0%의 쿠팡 실물 상품 직결
 * ---------------------------------------------------------------------------
 */
export function ToolInlineAffiliateBanner({
  toolId,
  category = "image",
  locale = "ko",
  variant = "hero-dock",
}: ToolInlineAffiliateBannerProps) {
  const isKo = locale === "ko" || !locale || locale.startsWith("ko");
  const data = useMemo(() => getToolProTipsData(toolId, category), [toolId, category]);

  const gear = data.gear;
  const affiliateUrl = useMemo(() => {
    if (isKo) {
      // 1순위: 마스터가 등록한 공식 쿠팡 파트너스 단축 링크 (link.coupang.com/a/...)
      if (gear.coupangUrl) return gear.coupangUrl;
      // 2순위 (안전망): WAF 403 차단 및 404 상품 없음 에러가 0%인 쿠팡 공식 컴퓨터/가전 카테고리 기획전 랜딩
      return "https://www.coupang.com/np/categories/178255";
    }
    const amazonTag = (import.meta.env.VITE_AMAZON_PARTNER_TAG as string | undefined)?.trim() || "snapcut0a-20";
    return `https://www.amazon.com/s?k=${encodeURIComponent(gear.amazonQuery)}&tag=${encodeURIComponent(amazonTag)}`;
  }, [isKo, gear.coupangUrl, gear.amazonQuery]);

  const shortButtonLabel = useMemo(() => {
    if (!isKo) return "View on Amazon";
    return `쿠팡 ${gear.coupangQuery} 확인하기`;
  }, [isKo, gear.coupangQuery]);

  return (
    <aside
      data-affiliate-micro-card={variant}
      className="w-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-xl p-3 shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition-all select-none group"
    >
      {/* 1. Header: Monospace Category Badge + Micro Label */}
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <div className="flex items-center gap-1.5 min-w-0">
          <Layers className="w-3.5 h-3.5 text-slate-700 dark:text-slate-300 shrink-0" strokeWidth={1.8} />
          <span className="font-mono text-[10px] font-extrabold text-slate-600 dark:text-slate-400 uppercase tracking-wider truncate">
            {gear.categoryBadge}
          </span>
        </div>
        <span className="text-[9.5px] font-mono font-medium text-slate-400 dark:text-slate-500 shrink-0">
          COUPANG
        </span>
      </div>

      {/* 2. Hardware Title (Single Line with Ellipsis to Prevent Layout Break) */}
      <p className="text-xs font-bold text-slate-900 dark:text-slate-100 leading-snug truncate mb-2.5" title={gear.title}>
        {gear.title}
      </p>

      {/* 3. Swiss Minimalist Flat Action Link (Clean, Flat, Non-Intrusive) */}
      <a
        href={affiliateUrl}
        target="_blank"
        rel="noopener noreferrer sponsored nofollow"
        referrerPolicy="no-referrer"
        onClick={() => {
          trackRevenueTelemetry({
            stream_type: "affiliate",
            tool_id: toolId,
            network: isKo ? "coupang_partners" : "amazon_associates",
            amount_usd: 0, // TM-P0: 클릭당 추정 수수료 기록 금지 (클릭 이벤트 수만 집계)
            meta: {
              gearTitle: gear.title,
              variant,
              category,
            },
          });
        }}
        className="w-full py-2 px-3 rounded-lg bg-slate-50 dark:bg-slate-800/80 hover:bg-orange-50/80 dark:hover:bg-orange-950/30 border border-slate-200/90 dark:border-slate-700/80 hover:border-orange-200 dark:hover:border-orange-900/50 text-slate-700 dark:text-slate-200 hover:text-[#FF4200] dark:hover:text-[#FF5500] text-xs font-bold flex items-center justify-between transition-all cursor-pointer"
      >
        <span className="truncate">{shortButtonLabel}</span>
        <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-[#FF4200] shrink-0 transition-colors" />
      </a>

      {/* 4. Micro Legal Disclosure */}
      <p className="text-[9.5px] text-slate-400 dark:text-slate-500 mt-1.5 font-normal leading-tight">
        {isKo ? "* 쿠팡 파트너스 활동의 일환으로 일정 수수료를 제공받을 수 있습니다." : "* As an Amazon Associate, we earn from qualifying purchases."}
      </p>
    </aside>
  );
}
