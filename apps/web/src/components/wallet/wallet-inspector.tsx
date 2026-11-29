import {
  ArrowUpRight,
  Coins,
  Crown,
  Flame,
  TrendingUp,
  Workflow,
  Zap,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { isKoreanLocale } from "@/lib/community/community-i18n";
import { SNAP_CARD_HOVER_CLASS } from "@/lib/motion-tokens";
import { cn } from "@/lib/utils";
import { useCommunityStore } from "@/stores/community-store";
import { useWalletStore } from "@/stores/wallet-store";

/**
 * SNAP CUT 내 크리에이터 지갑 · 우측 자산 & 패스 현황 보드 (Card 3)
 * ---------------------------------------------------------------------------
 * 스냅컷 Swiss White Bento 디자인 헌법 준수:
 * - 전 텍스트 100% Pretendard 단일 서체 + tabular-nums 고정폭 숫자 정렬 통일
 * - 무지개식 다중 컬러 배제: Slate-900 / Slate-500 뉴트럴 위계 + #FF4200 단일 포인트
 * - /vault 상세 스펙 테이블과 동일한 [상단 히어로 요약 + 하단 정밀 스펙 리스트] 2단 구조
 * ---------------------------------------------------------------------------
 */
export function WalletInspector() {
  const navigate = useNavigate();
  const { locale } = useTranslation();
  const dict = useCommonDict();
  const isKo = isKoreanLocale(locale);
  const wl = dict.subpages?.wallet;

  const points = useWalletStore((s) => s.points);
  const tier = useWalletStore((s) => s.tier);
  const totalEarned = useWalletStore((s) => s.totalEarned);
  const royaltyEarned = useWalletStore((s) => s.royaltyEarned || 0);
  const transactions = useWalletStore((s) => s.transactions);
  const activeStudioTab = useWalletStore((s) => s.activeStudioTab);
  const setActiveStudioTab = useWalletStore((s) => s.setActiveStudioTab);

  const isVipActive = useWalletStore((s) => s.isVipActive);
  const getVipTimeRemaining = useWalletStore((s) => s.getVipTimeRemaining);
  const isAdFreeActive = useWalletStore((s) => s.isAdFreeActive);
  const getFormattedTimeRemaining = useWalletStore((s) => s.getFormattedTimeRemaining);
  const isFeedBoostActive = useWalletStore((s) => s.isFeedBoostActive);
  const getFeedBoostTimeRemaining = useWalletStore((s) => s.getFeedBoostTimeRemaining);

  const managedPipelines = useCommunityStore((s) => s.managedPipelines);

  // 실시간 패스 잔여 시간 갱신 틱
  const [, setTick] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setTick((n) => n + 1), 15000);
    return () => window.clearInterval(id);
  }, []);

  const vipActive = isVipActive();
  const vipRemain = getVipTimeRemaining();
  const adFreeActive = isAdFreeActive();
  const adFreeRemain = getFormattedTimeRemaining();
  const boostActive = isFeedBoostActive();
  const boostRemain = getFeedBoostTimeRemaining();

  // 레거시 로열티 내역 포함 누적 로열티 정밀 합산
  const effectiveRoyaltyEarned = useMemo(() => {
    const sumFromTx = transactions
      .filter(
        (tx) =>
          tx.type === "earn" &&
          (tx.category === "royalty" || tx.reason.includes("로열티")),
      )
      .reduce((acc, tx) => acc + tx.amount, 0);
    return Math.max(royaltyEarned, sumFromTx);
  }, [royaltyEarned, transactions]);

  const publishedCount = useMemo(
    () => managedPipelines.filter((m) => m.isPublished).length,
    [managedPipelines],
  );
  const unlockedArticleCount = useMemo(
    () => managedPipelines.filter((m) => m.isArticleUnlocked).length,
    [managedPipelines],
  );

  const tierKoLabel =
    tier === "master_seller"
      ? (isKo ? "마스터 셀러" : wl?.tierMaster ?? "Master Seller")
      : tier === "pro_creator"
        ? (isKo ? "프로 크리에이터" : wl?.tierPro ?? "Pro Creator")
        : (isKo ? "스타터" : wl?.tierStarter ?? "Starter");

  return (
    <div className="w-full h-full flex flex-col justify-between p-4 overflow-y-auto select-none bg-[#FCFCFD] dark:bg-[#18191d]">
      <div className="space-y-4">
        {/* 1. 상단 대표 자산 히어로 카드: 보유 크레딧 */}
        <div
          className={cn(
            "p-4 rounded-2xl bg-white dark:bg-[#202227] border border-slate-200/80 dark:border-white/10 shadow-2xs space-y-3",
            SNAP_CARD_HOVER_CLASS,
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-[#FF4200] flex items-center justify-center shrink-0 shadow-2xs">
                <Coins className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200 tracking-tight truncate">
                {isKo ? "보유 크레딧" : wl?.creditBalance ?? "Credit Balance"}
              </span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/20 shrink-0">
              {tierKoLabel}
            </span>
          </div>

          <div className="flex items-baseline gap-1">
            <span className="text-[28px] leading-none font-extrabold tabular-nums text-slate-900 dark:text-white tracking-tight">
              {points.toLocaleString()}
            </span>
            <span className="text-sm font-bold text-[#FF4200]">P</span>
          </div>

          <div className="pt-2.5 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs">
            <span className="text-slate-500 dark:text-slate-400 font-medium tabular-nums">
              {isKo ? `누적 획득 ${totalEarned.toLocaleString()} P` : (wl?.totalEarnedLabel ?? "Total Earned {n} P").replace("{n}", totalEarned.toLocaleString())}
            </span>
            {activeStudioTab !== "store" ? (
              <button
                type="button"
                onClick={() => setActiveStudioTab("store")}
                className="text-[#FF4200] hover:underline flex items-center gap-0.5 shrink-0 cursor-pointer font-bold"
              >
                <span>{isKo ? "스토어 교환" : wl?.redeemStore ?? "Redeem"}</span>
                <ArrowUpRight className="w-3 h-3" />
              </button>
            ) : (
              <span className="text-slate-400 font-medium">{isKo ? "즉시 사용 가능" : wl?.readyToUse ?? "Ready to use"}</span>
            )}
          </div>
        </div>

        {/* 2. 통합 활동 & 패스 현황 테이블 (/vault 스펙 테이블 1:1 규격) */}
        <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 overflow-hidden bg-white dark:bg-[#202227] shadow-2xs">
          <div className="bg-slate-50/80 dark:bg-slate-900/40 border-b border-slate-200/70 dark:border-white/10 px-4 py-2.5 flex items-center justify-between">
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 tracking-tight">
              {isKo ? "활동 및 패스 요약" : wl?.activityPassSummary ?? "Activity & Pass Summary"}
            </h4>
            <span className="text-[10px] px-2 py-0.5 rounded-md bg-slate-200/70 dark:bg-white/10 text-slate-600 dark:text-slate-300 font-bold">
              {isKo ? "실시간" : wl?.realtime ?? "Live"}
            </span>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-white/5">
            {/* 행 1: PoE 누적 로열티 */}
            <button
              type="button"
              onClick={() => setActiveStudioTab("ledger")}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-2 hover:bg-slate-50/80 dark:hover:bg-white/[0.03] transition-colors text-left cursor-pointer group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 group-hover:text-[#FF4200] transition-colors flex items-center justify-center shrink-0">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-[#FF4200] transition-colors block truncate">
                    {isKo ? "PoE 누적 로열티" : wl?.poeRoyalty ?? "PoE Cumulative Royalty"}
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium block truncate">
                    {isKo ? "타인 프리셋 공유 링크 환원" : wl?.poeRoyaltySub ?? "공유 링크 per peer execution"}
                  </span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className="text-sm font-extrabold tabular-nums text-slate-900 dark:text-white block">
                  +{effectiveRoyaltyEarned.toLocaleString()} P
                </span>
                <span className="text-[10.5px] font-semibold text-slate-400 group-hover:text-[#FF4200] transition-colors">
                  {isKo ? "원장 보기 ↗" : wl?.viewLedger ?? "Ledger ↗"}
                </span>
              </div>
            </button>

            {/* 행 2: 관리 파이프라인 */}
            <button
              type="button"
              onClick={() => navigate("/pipelines")}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-2 hover:bg-slate-50/80 dark:hover:bg-white/[0.03] transition-colors text-left cursor-pointer group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 group-hover:text-[#FF4200] transition-colors flex items-center justify-center shrink-0">
                  <Workflow className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-[#FF4200] transition-colors block truncate">
                    {isKo ? "관리 파이프라인" : wl?.managedPipelines ?? "Managed Pipelines"}
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium tabular-nums block truncate">
                    {isKo
                      ? `공개 ${publishedCount}개 · 해금 ${unlockedArticleCount}개`
                      : (wl?.managedPipelinesSub ?? "Published {p} · Unlocked {u}")
                          .replace("{p}", String(publishedCount))
                          .replace("{u}", String(unlockedArticleCount))}
                  </span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className="text-sm font-extrabold tabular-nums text-slate-900 dark:text-white block">
                  {isKo ? `${managedPipelines.length}개` : `${managedPipelines.length}`}
                </span>
                <span className="text-[10.5px] font-semibold text-slate-400 group-hover:text-[#FF4200] transition-colors">
                  {isKo ? "체인 관리 ↗" : wl?.manageChains ?? "Chains ↗"}
                </span>
              </div>
            </button>

            {/* 행 3: 무광고 쾌속 패스 */}
            <button
              type="button"
              onClick={() => setActiveStudioTab("store")}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-2 hover:bg-slate-50/80 dark:hover:bg-white/[0.03] transition-colors text-left cursor-pointer group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={cn(
                    "w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors",
                    adFreeActive
                      ? "bg-[#FF4200]/10 text-[#FF4200]"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 group-hover:text-[#FF4200]",
                  )}
                >
                  <Zap className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-[#FF4200] transition-colors block truncate">
                    {isKo ? "무광고 다운로드" : wl?.adFreeDownload ?? "Ad-Free Downloads"}
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium block truncate">
                    {adFreeActive ? adFreeRemain : (isKo ? "전 도구 0초 대기 스킵" : wl?.adFreeDownloadSub ?? "0s wait across all tools")}
                  </span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <span
                  className={cn(
                    "text-xs font-bold px-2 py-0.5 rounded-md border inline-block",
                    adFreeActive
                      ? "bg-[#FF4200]/10 text-[#FF4200] border-[#FF4200]/20"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200/70 dark:border-white/10",
                  )}
                >
                  {adFreeActive
                    ? (isKo ? "활성 중" : wl?.active ?? "Active")
                    : (isKo ? "미적용" : wl?.inactive ?? "Inactive")}
                </span>
              </div>
            </button>

            {/* 행 4: VIP 배치 & 피드 부스트 */}
            <button
              type="button"
              onClick={() => setActiveStudioTab("store")}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-2 hover:bg-slate-50/80 dark:hover:bg-white/[0.03] transition-colors text-left cursor-pointer group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={cn(
                    "w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors",
                    vipActive || boostActive
                      ? "bg-[#FF4200]/10 text-[#FF4200]"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 group-hover:text-[#FF4200]",
                  )}
                >
                  <Crown className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-[#FF4200] transition-colors block truncate">
                    {isKo ? "100장 배치 & 부스트" : wl?.batchAndBoost ?? "100-Batch & Boost"}
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium block truncate">
                    {vipActive
                      ? `VIP · ${vipRemain}`
                      : boostActive
                        ? (isKo ? `피드 고정 · ${boostRemain}` : `${wl?.feedPinned ?? "Pinned"} · ${boostRemain}`)
                        : (isKo ? "기본 3장 웹 일괄 처리" : wl?.batchDefaultSub ?? "Default 3-file web batch mode")}
                  </span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <span
                  className={cn(
                    "text-xs font-bold px-2 py-0.5 rounded-md border inline-block",
                    vipActive || boostActive
                      ? "bg-[#FF4200]/10 text-[#FF4200] border-[#FF4200]/20"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200/70 dark:border-white/10",
                  )}
                >
                  {vipActive
                    ? (isKo ? "VIP 활성" : wl?.vipActive ?? "VIP Active")
                    : boostActive
                      ? (isKo ? "부스트 중" : wl?.boosting ?? "Boosting")
                      : (isKo ? "기본" : wl?.basic ?? "Basic")}
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* 하단 고정 액션 버튼 */}
      <div className="pt-4 mt-3 border-t border-slate-200/70 dark:border-white/10 shrink-0">
        <button
          type="button"
          onClick={() => navigate("/community")}
          className="w-full py-2.5 px-4 rounded-xl text-xs font-bold bg-[#FF4200] text-white hover:bg-[#e03a00] transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer active:scale-[0.99]"
        >
          <Flame className="w-3.5 h-3.5" />
          <span>{isKo ? "크리에이터 광장에서 포인트 적립" : wl?.earnInCommunity ?? "Earn Points in Community"}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
