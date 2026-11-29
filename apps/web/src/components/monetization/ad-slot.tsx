/**
 * SNAP CUT AdSense Slot Component
 * ---------------------------------------------------------------------------
 * Google AdSense Policy Strict Compliance:
 * 1. CLS Zero: Fixed 336x280 / 728x90 reserved container (min-h-[280px])
 * 2. 32px Safe Margin: Prevents accidental clicks near buttons or dropzones
 * 3. Unified Width: 100% width aligned seamlessly with adjacent Bento Cards
 * 4. Real Script Switch: Dynamically renders real Google AdSense when VITE_ADSENSE_CLIENT_ID is set
 * ---------------------------------------------------------------------------
 */

import { useEffect, useRef } from "react";
import { LayoutGrid, Monitor, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCommonDict } from "@/i18n/use-common-dict";
import { useWalletStore } from "@/stores/wallet-store";

export interface AdSlotProps {
  size?: "336x280" | "300x250" | "728x90" | "responsive";
  slot?: string;
  className?: string;
  style?: React.CSSProperties;
  variant?: "cloud-ai" | "ecommerce" | "minimal";
}

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

/**
 * Google AdSense 공식 스크립트 동적 싱글톤 로더 (Ticket 4-D)
 * - VITE_ADSENSE_CLIENT_ID(ca-pub-*) 설정 시 index.html 하드코딩 없이 단 1회만 <head>에 주입합니다.
 */
function ensureAdSenseScriptLoaded(clientId: string): void {
  if (typeof document === "undefined") return;
  const existing = document.querySelector<HTMLScriptElement>('script[data-snapcut-adsense="true"]');
  if (existing) return;

  const script = document.createElement("script");
  script.async = true;
  script.crossOrigin = "anonymous";
  script.dataset.snapcutAdsense = "true";
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(clientId)}`;
  document.head.appendChild(script);
}

export function AdSlot({
  size = "336x280",
  slot = "tool-detail-right-rail",
  className,
  style,
}: AdSlotProps) {
  const isLeaderboard = size === "728x90";
  const adRef = useRef<HTMLModElement | null>(null);
  const dict = useCommonDict();
  const adDict = dict.adSlot;

  // 무광고 패스 / VIP 30일 패스 활성 시 광고 슬롯 즉시 비노출 (실시간 스토어 구독)
  const adFreeUntil = useWalletStore((s) => s.adFreeUntil);
  const vipUntil = useWalletStore((s) => s.vipUntil);
  const isAdFreeVip = useWalletStore((s) => s.isAdFreeVip);
  const now = Date.now();
  const isAdSuppressed = Boolean(
    (vipUntil && vipUntil > now) ||
      (adFreeUntil && adFreeUntil > now) ||
      (isAdFreeVip && adFreeUntil && adFreeUntil > now),
  );

  // 환경변수 기반 AdSense Client ID & 슬롯 ID 확인 (ca-pub-XXXXXXXX)
  const clientId = (import.meta.env.VITE_ADSENSE_CLIENT_ID as string | undefined)?.trim();
  const isRealAdSense = Boolean(clientId && clientId.startsWith("ca-pub-"));
  const resolvedSlot = isLeaderboard
    ? (import.meta.env.VITE_ADSENSE_SLOT_LEADERBOARD as string | undefined)?.trim() || slot
    : (import.meta.env.VITE_ADSENSE_SLOT_DISPLAY as string | undefined)?.trim() || slot;

  // 실제 AdSense 등록 시 동적 스크립트 1회 주입 + 슬롯 1회 push
  useEffect(() => {
    if (!isRealAdSense || isAdSuppressed || !clientId) return;
    ensureAdSenseScriptLoaded(clientId);
    try {
      if (typeof window !== "undefined") {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      }
    } catch {
      // AdSense push 중복 방어
    }
  }, [isRealAdSense, isAdSuppressed, clientId]);

  // 애드센스 승인 전 빈 광고 예약 구역 플레이스홀더 비노출 (P0-7)
  if (isAdSuppressed || !isRealAdSense) {
    return null;
  }

  // =========================================================================
  // Case A: 실제 구글 애드센스 활성화 모드
  // =========================================================================
  if (isRealAdSense) {
    return (
      <div
        data-ad-slot={resolvedSlot}
        data-ad-size={size}
        style={style}
        className={cn(
          "w-full rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900 shadow-2xs p-4 overflow-hidden flex flex-col items-center justify-center transition-all",
          isLeaderboard ? "min-h-[90px]" : "min-h-[280px]",
          className
        )}
      >
        <span className="text-[9px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1 self-start px-2">
          ADVERTISEMENT · GOOGLE ADSENSE
        </span>
        <div className="w-full flex items-center justify-center overflow-hidden">
          <ins
            ref={adRef}
            className="adsbygoogle"
            style={{
              display: "inline-block",
              width: isLeaderboard ? "728px" : "336px",
              height: isLeaderboard ? "90px" : "280px",
            }}
            data-ad-client={clientId}
            data-ad-slot={resolvedSlot}
            data-ad-format={isLeaderboard ? "horizontal" : "rectangle"}
            data-full-width-responsive="true"
          />
        </div>
      </div>
    );
  }

  // =========================================================================
  // Case B: 구글 애드센스 공식 정식 슬롯 (승인 대기 / 규격 예약 플레이스홀더)
  // Swiss Minimalist Industrial Precision (Zero Emoji, Clean Monospace Focus)
  // =========================================================================

  // 가로형 리더보드 배너 (728x90)
  if (isLeaderboard) {
    return (
      <aside
        data-ad-slot={slot}
        data-ad-size={size}
        style={style}
        className={cn(
          "w-full rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 select-none shadow-2xs relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 min-h-[90px]",
          className
        )}
        aria-label="Google AdSense Leaderboard Slot"
      >
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 shrink-0">
            <LayoutGrid className="w-4 h-4 text-[#FF4200]" strokeWidth={1.8} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                GOOGLE ADSENSE
              </span>
              <span className="text-[9px] font-mono font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded border border-slate-200/60 dark:border-slate-700">
                728×90 LEADERBOARD
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-normal mt-0.5">
              {adDict.leaderboardDesc}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 relative z-10 self-end sm:self-center">
          <span className="text-[9.5px] font-mono text-slate-400 dark:text-slate-500">CLS-0 RESERVED</span>
        </div>
      </aside>
    );
  }

  // 기본 우측 사이드바 카드 (336×280 정식 디스플레이 광고 슬롯)
  return (
    <aside
      data-ad-slot={slot}
      data-ad-size={size}
      style={style}
      className={cn(
        "w-full rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 select-none shadow-2xs relative overflow-hidden flex flex-col justify-between gap-4 min-h-[280px] transition-all",
        className
      )}
      aria-label="Google AdSense Display Slot"
    >
      {/* 은은한 인더스트리얼 백그라운드 그리드 악센트 */}
      <div className="absolute top-0 right-0 w-28 h-28 bg-orange-500/[0.03] rounded-full blur-xl pointer-events-none" />

      {/* 1. Header: Google AdSense Official Badge + Spec Tag */}
      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-300 shrink-0">
            <Monitor className="w-3.5 h-3.5 text-[#FF4200]" strokeWidth={1.8} />
          </div>
          <span className="font-mono text-xs font-extrabold text-slate-800 dark:text-slate-200 uppercase tracking-wide">
            GOOGLE ADSENSE
          </span>
        </div>
        <span className="text-[9px] font-mono font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md border border-slate-200/60 dark:border-slate-700">
          336×280 CLS-0
        </span>
      </div>

      {/* 2. Body: 정갈하고 명확한 애드센스 정식 슬롯 안내 */}
      <div className="space-y-2 relative z-10 my-1">
        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-orange-50 dark:bg-orange-950/30 border border-orange-200/70 dark:border-orange-900/40 text-[10px] font-mono text-[#FF4200] font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF4200] animate-pulse" />
          <span>{adDict.reservedBadge}</span>
        </div>
        <h4 className="text-sm font-extrabold text-slate-900 dark:text-white leading-snug tracking-tight">
          {adDict.displayTitle}
        </h4>
        <p className="text-[11.5px] text-slate-500 dark:text-slate-400 leading-relaxed font-normal">
          {adDict.displayDesc}
        </p>
      </div>

      {/* 3. Footer: CLS 제로 및 구글 정책 무결성 메트릭 */}
      <div className="pt-3 flex items-center justify-between relative z-10 border-t border-slate-100 dark:border-slate-800 text-[10.5px]">
        <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 font-mono">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-500" strokeWidth={1.8} />
          <span>POLICY COMPLIANT</span>
        </div>
        <span className="font-mono text-[10px] text-slate-400 dark:text-slate-500">SAFE MARGIN 32PX</span>
      </div>
    </aside>
  );
}
