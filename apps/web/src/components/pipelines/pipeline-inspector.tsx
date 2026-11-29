import {
  ArrowUpRight,
  Coins,
  FileText,
  Play,
  Plus,
  TrendingUp,
  Workflow,
} from "lucide-react";
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { SNAP_CARD_HOVER_CLASS } from "@/lib/motion-tokens";
import { cn } from "@/lib/utils";
import { useCommunityStore } from "@/stores/community-store";
import { usePipelinesWorkspaceStore } from "@/stores/pipelines-workspace-store";
import { useWalletStore } from "@/stores/wallet-store";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { isKoreanLocale } from "@/lib/community/community-i18n";

/**
 * SNAP CUT 파이프라인 관리 · 우측 파이프라인 자산 & 성과 현황 보드 (Card 3)
 * ---------------------------------------------------------------------------
 * 내 크리에이터 지갑(WalletInspector) 및 오프라인 보관함(FileDetails)과 100% 동일한
 * Swiss White Bento 2단 규격:
 * - 전 텍스트 Pretendard 단일 서체 + tabular-nums 고정폭 숫자 정렬
 * - Slate-900 / Slate-500 뉴트럴 위계 + #FF4200 단일 포인트 컬러
 * ---------------------------------------------------------------------------
 */
export function PipelineInspector() {
  const navigate = useNavigate();
  const { locale } = useTranslation();
  const dict = useCommonDict();
  const pDict = dict.pipelines;
  const isKo = isKoreanLocale(locale);

  const managedPipelines = useCommunityStore((s) => s.managedPipelines);
  const presets = useCommunityStore((s) => s.presets);
  const setFilter = usePipelinesWorkspaceStore((s) => s.setFilter);
  const setActiveWorkspaceTab = usePipelinesWorkspaceStore(
    (s) => s.setActiveWorkspaceTab,
  );

  const points = useWalletStore((s) => s.points);
  const transactions = useWalletStore((s) => s.transactions);

  const publishedCount = useMemo(
    () => managedPipelines.filter((m) => !!m.publishedPresetId).length,
    [managedPipelines],
  );
  const draftCount = useMemo(
    () => managedPipelines.filter((m) => !m.publishedPresetId).length,
    [managedPipelines],
  );
  const unlockedCount = useMemo(
    () => managedPipelines.filter((m) => !!m.isArticleUnlocked).length,
    [managedPipelines],
  );

  // 전체 관리 파이프라인의 실시간 복제 실행 수 & 로열티 합산
  const { totalRuns, totalRoyalty } = useMemo(() => {
    let runsSum = 0;
    let royaltySum = 0;

    for (const pipeline of managedPipelines) {
      if (pipeline.publishedPresetId) {
        const found = presets.find((p) => p.id === pipeline.publishedPresetId);
        if (found) {
          runsSum += found.stats?.runsCount || 0;
        }
      }

      const matchingTxs = transactions.filter(
        (t) =>
          t.type === "earn" &&
          (t.category === "royalty" || t.reason.includes("로열티")) &&
          ((pipeline.publishedPresetId && t.relatedPresetId === pipeline.publishedPresetId) ||
            t.reason.includes(pipeline.name)),
      );
      royaltySum += matchingTxs.reduce((acc, t) => acc + t.amount, 0);
    }

    return { totalRuns: runsSum, totalRoyalty: royaltySum };
  }, [managedPipelines, presets, transactions]);

  return (
    <div className="w-full h-full flex flex-col justify-between p-4 overflow-y-auto select-none bg-[#FCFCFD] dark:bg-[#18191d]">
      <div className="space-y-4">
        {/* 1. 상단 대표 히어로 카드: 관리 파이프라인 */}
        <div
          className={cn(
            "p-4 rounded-2xl bg-white dark:bg-[#202227] border border-slate-200/80 dark:border-white/10 shadow-2xs space-y-3",
            SNAP_CARD_HOVER_CLASS,
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-[#FF4200] flex items-center justify-center shrink-0 shadow-2xs">
                <Workflow className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200 tracking-tight truncate">
                {pDict?.managedTitle ?? "관리 파이프라인"}
              </span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/20 shrink-0">
              {pDict?.managedSub ?? "자동화 체인"}
            </span>
          </div>

          <div className="flex items-baseline gap-1">
            <span className="text-[28px] leading-none font-extrabold tabular-nums text-slate-900 dark:text-white tracking-tight">
              {managedPipelines.length}
            </span>
            <span className="text-sm font-bold text-[#FF4200]">
              {isKo ? "개" : "chains"}
            </span>
          </div>

          <div className="pt-2.5 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs">
            <span className="text-slate-500 dark:text-slate-400 font-medium tabular-nums">
              {isKo
                ? `공개 ${publishedCount}개 · 로컬 ${draftCount}개`
                : `Published ${publishedCount} · Local ${draftCount}`}
            </span>
            <button
              type="button"
              onClick={() => navigate("/automate")}
              className="text-[#FF4200] hover:underline flex items-center gap-0.5 shrink-0 cursor-pointer font-bold"
            >
              <span>{isKo ? "빌더 열기" : "Open Builder"}</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* 2. 통합 성과 & 원고 현황 테이블 */}
        <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 overflow-hidden bg-white dark:bg-[#202227] shadow-2xs">
          <div className="bg-slate-50/80 dark:bg-slate-900/40 border-b border-slate-200/70 dark:border-white/10 px-4 py-2.5 flex items-center justify-between">
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 tracking-tight">
              {isKo ? "성과 및 원고 요약" : "Performance & Articles"}
            </h4>
            <span className="text-[10px] px-2 py-0.5 rounded-md bg-slate-200/70 dark:bg-white/10 text-slate-600 dark:text-slate-300 font-bold">
              {isKo ? "실시간" : "LIVE"}
            </span>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-white/5">
            {/* 행 1: 총 실행(PoE) 횟수 */}
            <button
              type="button"
              onClick={() => {
                setActiveWorkspaceTab("pipelines");
                setFilter("published");
              }}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-2 hover:bg-slate-50/80 dark:hover:bg-white/[0.03] transition-colors text-left cursor-pointer group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 group-hover:text-[#FF4200] transition-colors flex items-center justify-center shrink-0">
                  <Play className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-[#FF4200] transition-colors block truncate">
                    {pDict?.totalRunsTitle ?? "총 복제 실행 수"}
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium block truncate">
                    {pDict?.totalRunsSub ?? "타 사용자 파이프라인 실행"}
                  </span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className="text-sm font-extrabold tabular-nums text-slate-900 dark:text-white block">
                  {(pDict?.runsUnit ?? "{count}회").replace(
                    "{count}",
                    totalRuns.toLocaleString(),
                  )}
                </span>
                <span className="text-[10.5px] font-semibold text-slate-400 group-hover:text-[#FF4200] transition-colors">
                  {isKo ? "공개 체인 보기" : "View Published"}
                </span>
              </div>
            </button>

            {/* 행 2: 애드센스 원고 스튜디오 */}
            <button
              type="button"
              onClick={() => setActiveWorkspaceTab("manuscript")}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-2 hover:bg-slate-50/80 dark:hover:bg-white/[0.03] transition-colors text-left cursor-pointer group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 group-hover:text-[#FF4200] transition-colors flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-[#FF4200] transition-colors block truncate">
                    {pDict?.adsenseTitle ?? "애드센스 원고 해금"}
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium block truncate">
                    {pDict?.adsenseSub ?? "6종 포맷 & 백링크 스튜디오"}
                  </span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className="text-sm font-extrabold tabular-nums text-slate-900 dark:text-white block">
                  {unlockedCount}{isKo ? "개" : ""}
                </span>
                <span className="text-[10.5px] font-semibold text-slate-400 group-hover:text-[#FF4200] transition-colors">
                  {isKo ? "스튜디오 열기 →" : "Open Studio →"}
                </span>
              </div>
            </button>

            {/* 행 3: 누적 PoE 로열티 */}
            <button
              type="button"
              onClick={() => navigate("/wallet?tab=ledger")}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-2 hover:bg-slate-50/80 dark:hover:bg-white/[0.03] transition-colors text-left cursor-pointer group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 group-hover:text-[#FF4200] transition-colors flex items-center justify-center shrink-0">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-[#FF4200] transition-colors block truncate">
                    {pDict?.royaltyTitle ?? "누적 PoE 로열티"}
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium block truncate">
                    {pDict?.royaltySub ?? "프리셋 공유 링크 자동 적립"}
                  </span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className="text-sm font-extrabold tabular-nums text-slate-900 dark:text-white block">
                  +{totalRoyalty.toLocaleString()} P
                </span>
                <span className="text-[10.5px] font-semibold text-slate-400 group-hover:text-[#FF4200] transition-colors">
                  {isKo ? "원장 확인 ↗" : "View Ledger ↗"}
                </span>
              </div>
            </button>

            {/* 행 4: 가용 지갑 크레딧 */}
            <button
              type="button"
              onClick={() => navigate("/wallet")}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-2 hover:bg-slate-50/80 dark:hover:bg-white/[0.03] transition-colors text-left cursor-pointer group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 group-hover:text-[#FF4200] transition-colors flex items-center justify-center shrink-0">
                  <Coins className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-[#FF4200] transition-colors block truncate">
                    {pDict?.creditTitle ?? "가용 지갑 크레딧"}
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium tabular-nums block truncate">
                    {isKo
                      ? `원고 해금 ${Math.floor(points / 50)}회분 가능`
                      : `${Math.floor(points / 50)} article unlocks available`}
                  </span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className="text-sm font-extrabold tabular-nums text-[#FF4200] block">
                  {points.toLocaleString()} P
                </span>
                <span className="text-[10.5px] font-semibold text-slate-400 group-hover:text-[#FF4200] transition-colors">
                  {isKo ? "지갑 열기 ↗" : "Open Wallet ↗"}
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
          onClick={() => navigate("/automate")}
          className="w-full py-2.5 px-4 rounded-xl text-xs font-bold bg-[#FF4200] text-white hover:bg-[#e03a00] transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer active:scale-[0.99]"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{pDict?.assembleNew ?? "새 파이프라인 조립하기"}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
