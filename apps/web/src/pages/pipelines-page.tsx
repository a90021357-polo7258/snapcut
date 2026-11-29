import {
  Activity,
  Coins,
  FileText,
  FolderKanban,
  HelpCircle,
  Plus,
  Workflow,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { PresetSubmitModal } from "@/components/community/preset-submit-modal";
import { AppLayout } from "@/components/layout/app-layout";
import { PipelineCenterBoard } from "@/components/pipelines/pipeline-center-board";
import { PipelineInspector } from "@/components/pipelines/pipeline-inspector";
import { PipelineSidebarNav } from "@/components/pipelines/pipeline-sidebar-nav";
import { useMobile } from "@/hooks/use-mobile";
import { usePageTitle } from "@/hooks/use-page-title";
import { useCommunityStore } from "@/stores/community-store";
import {
  usePipelinesWorkspaceStore,
  type PipelineFilter,
  type PipelineWorkspaceTab,
} from "@/stores/pipelines-workspace-store";
import { useWalletStore } from "@/stores/wallet-store";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { isKoreanLocale } from "@/lib/community/community-i18n";

export function PipelinesPage() {
  const { locale } = useTranslation();
  const dict = useCommonDict();
  const pDict = dict.pipelines;
  const isKo = isKoreanLocale(locale);
  usePageTitle(pDict?.pageTitle ?? "파이프라인 관리 | SNAP CUT");
  const isMobile = useMobile();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const managedPipelines = useCommunityStore((s) => s.managedPipelines);
  const points = useWalletStore((s) => s.points);

  const activeWorkspaceTab = usePipelinesWorkspaceStore((s) => s.activeWorkspaceTab);
  const setActiveWorkspaceTab = usePipelinesWorkspaceStore(
    (s) => s.setActiveWorkspaceTab,
  );
  const setFilter = usePipelinesWorkspaceStore((s) => s.setFilter);

  const [mobileView, setMobileView] = useState<"board" | "summary" | "menu">("board");

  // URL 쿼리(?tab=manuscript, ?filter=unlocked 등) 연동
  useEffect(() => {
    const tabParam = searchParams.get("tab") as PipelineWorkspaceTab | null;
    if (
      tabParam === "pipelines" ||
      tabParam === "manuscript" ||
      tabParam === "guide"
    ) {
      setActiveWorkspaceTab(tabParam);
    }

    const filterParam = searchParams.get("filter") as PipelineFilter | null;
    if (filterParam) {
      if (filterParam === "unlocked") {
        setActiveWorkspaceTab("manuscript");
      } else {
        setActiveWorkspaceTab("pipelines");
        setFilter(filterParam);
      }
    }
  }, [searchParams, setActiveWorkspaceTab, setFilter]);

  const headerMeta = useMemo(() => {
    if (activeWorkspaceTab === "manuscript") {
      return {
        title: pDict?.manuscriptTitle ?? (isKo ? "애드센스 원고 & 백링크 스튜디오" : "AdSense Manuscript & Backlink Studio"),
        badge: pDict?.manuscriptBadge ?? (isKo ? "6종 프리미엄 포맷" : "6 Premium Formats"),
        subtitle:
          pDict?.manuscriptSub ??
          (isKo
            ? "구글 애드센스 HCU 통과형 원고(50 P 해금)와 고유 로열티 백링크(프리셋 공유 링크) 생성"
            : "Generate AdSense HCU-compliant articles (50 P unlock) & royalty backlinks (Share Link)"),
        Icon: FileText,
      };
    }
    if (activeWorkspaceTab === "guide") {
      return {
        title: pDict?.guideTitle ?? (isKo ? "백링크 로열티 수익화 가이드" : "Backlink Royalty Guide"),
        badge: pDict?.guideBadge ?? (isKo ? "프리셋 공유 링크" : "Share Link"),
        subtitle:
          pDict?.guideSub ??
          (isKo
            ? "원고 게시 한 번으로 방문자가 실행할 때마다 누적 포인트를 받는 4단계 자동 수익 루틴"
            : "4-step automated revenue routine earning points every time a visitor runs your chain"),
        Icon: HelpCircle,
      };
    }
    return {
      title: pDict?.chainsTitle ?? (isKo ? "내 파이프라인 체인" : "My Pipeline Chains"),
      badge: isKo ? `${managedPipelines.length}개 체인` : `${managedPipelines.length} Chains`,
      subtitle:
        pDict?.chainsSub ??
        (isKo
          ? "웹 자동화 체인 순서 편집, 광장 발행(+100 P) 및 원클릭 빌더 연동"
          : "Edit workflow chain order, publish to plaza (+100 P), and launch in builder"),
      Icon: Workflow,
    };
  }, [activeWorkspaceTab, managedPipelines.length, pDict, isKo]);

  const ActiveHeaderIcon = headerMeta.Icon;

  /* ------------------------------------------------------------------ */
  /*  Mobile Layout — 팝업 없는 심플 3탭 구조                           */
  /* ------------------------------------------------------------------ */
  if (isMobile) {
    return (
      <AppLayout>
        <h1 className="sr-only">{pDict?.studioHeader ?? "파이프라인 관리 스튜디오"}</h1>
        <div className="flex flex-col h-full w-full overflow-hidden select-none bg-[#FAFAFA] dark:bg-[#16171a]">
          <div className="flex border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#1a1b1e]">
            <button
              type="button"
              onClick={() => setMobileView("board")}
              className={`flex-1 py-2.5 text-xs font-bold tabular-nums text-center transition-colors ${
                mobileView === "board"
                  ? "text-[#FF4200] border-b-2 border-[#FF4200]"
                  : "text-muted-foreground"
              }`}
            >
              {isKo ? `스튜디오 (${managedPipelines.length}개)` : `Studio (${managedPipelines.length})`}
            </button>
            <button
              type="button"
              onClick={() => setMobileView("summary")}
              className={`flex-1 py-2.5 text-xs font-bold text-center transition-colors ${
                mobileView === "summary"
                  ? "text-[#FF4200] border-b-2 border-[#FF4200]"
                  : "text-muted-foreground"
              }`}
            >
              {isKo ? "성과 요약" : "Summary"}
            </button>
            <button
              type="button"
              onClick={() => setMobileView("menu")}
              className={`flex-1 py-2.5 text-xs font-bold text-center transition-colors ${
                mobileView === "menu"
                  ? "text-[#FF4200] border-b-2 border-[#FF4200]"
                  : "text-muted-foreground"
              }`}
            >
              {isKo ? "탐색 메뉴" : "Menu"}
            </button>
          </div>

          <div className="flex-1 overflow-hidden">
            {mobileView === "board" ? (
              <PipelineCenterBoard />
            ) : mobileView === "summary" ? (
              <PipelineInspector />
            ) : (
              <PipelineSidebarNav onSelectComplete={() => setMobileView("board")} />
            )}
          </div>
        </div>

        {/* 페이지 이탈 없는 광장 공식 발행 모달 */}
        <PresetSubmitModal />
      </AppLayout>
    );
  }

  /* ------------------------------------------------------------------ */
  /*  Desktop Layout — 3-Deck Swiss White Bento Workspace               */
  /* ------------------------------------------------------------------ */
  return (
    <AppLayout>
      <h1 className="sr-only">{pDict?.studioHeader ?? "파이프라인 관리 스튜디오"}</h1>
      <div className="flex h-full w-full p-3 sm:p-4 gap-3 sm:gap-4 bg-[#FAFAFA] dark:bg-[#16171a] overflow-hidden select-none">
        {/* CARD 1 (Left): 스튜디오 탐색 메뉴 & 빠른 액션 */}
        <div className="w-64 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-xs flex flex-col relative z-20 overflow-hidden">
          <div className="h-15 flex items-center gap-3 px-4 border-b border-slate-200/70 dark:border-white/10 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-t-2xl">
            <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[#FF4200] shrink-0 shadow-2xs">
              <FolderKanban className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-foreground tracking-tight truncate">
                {pDict?.studioHeader ?? "파이프라인 관리"}
              </h2>
              <p className="text-[11px] font-medium text-muted-foreground truncate">
                {pDict?.studioSub ?? "자동화 체인 & 원고 허브"}
              </p>
            </div>
          </div>
          <div className="flex-1 min-h-0 overflow-y-auto">
            <PipelineSidebarNav />
          </div>
        </div>

        {/* CARD 2 (Center): 체인 관리 / 6종 애드센스 원고 스튜디오 / 백링크 가이드 */}
        <div className="flex-1 min-w-[380px] bg-white dark:bg-[#1a1b1e] rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-xs flex flex-col overflow-hidden relative z-10">
          <div className="h-15 flex items-center justify-between gap-3 px-5 border-b border-slate-200/70 dark:border-white/10 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-t-2xl">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[#FF4200] shrink-0 shadow-2xs">
                <ActiveHeaderIcon className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-bold text-foreground tracking-tight truncate">
                    {headerMeta.title}
                  </h2>
                  <span className="text-[10.5px] font-bold tabular-nums text-[#FF4200] bg-[#FF4200]/10 border border-[#FF4200]/20 px-2 py-0.5 rounded-full">
                    {headerMeta.badge}
                  </span>
                </div>
                <p className="text-[11px] font-medium text-muted-foreground truncate">
                  {headerMeta.subtitle}
                </p>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2 shrink-0">
              {activeWorkspaceTab === "manuscript" ? (
                <button
                  type="button"
                  onClick={() => navigate("/wallet")}
                  className="px-3 py-1.5 rounded-full text-xs font-bold tabular-nums bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/20 hover:bg-[#FF4200]/15 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Coins className="w-3.5 h-3.5" />
                  <span>{points.toLocaleString()} {pDict?.pointsAvailable ?? "P 가용"}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => navigate("/automate")}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#FF4200] hover:bg-[#e03a00] text-white transition-all flex items-center gap-1.5 shadow-2xs cursor-pointer active:scale-[0.99]"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{pDict?.assembleNew ?? "새 파이프라인 조립"}</span>
                </button>
              )}
            </div>
          </div>

          <div className="flex-1 min-h-0 overflow-hidden flex flex-col">
            <PipelineCenterBoard />
          </div>
        </div>

        {/* CARD 3 (Right): 파이프라인 자산 & 성과 현황 보드 */}
        <div className="w-72 lg:w-80 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-xs flex flex-col overflow-hidden relative z-10">
          <div className="h-15 flex items-center gap-3 px-4 border-b border-slate-200/70 dark:border-white/10 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-t-2xl">
            <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[#FF4200] shrink-0 shadow-2xs">
              <Activity className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-foreground tracking-tight truncate">
                {pDict?.inspectorTitle ?? "파이프라인 현황"}
              </h2>
              <p className="text-[11px] font-medium text-muted-foreground truncate">
                {pDict?.inspectorSub ?? "실시간 실행 성과 및 원고 요약"}
              </p>
            </div>
          </div>
          <div className="flex-1 min-h-0 overflow-hidden">
            <PipelineInspector />
          </div>
        </div>
      </div>

      {/* 페이지 이탈 없는 광장 공식 발행 모달 */}
      <PresetSubmitModal />
    </AppLayout>
  );
}

export default PipelinesPage;
