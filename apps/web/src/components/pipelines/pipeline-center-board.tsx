import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ChevronsUpDown,
  Coins,
  ExternalLink,
  Eye,
  FileText,
  Globe,
  Heart,
  LayoutGrid,
  List,
  Lock,
  Play,
  Plus,
  Search,
  SlidersHorizontal,
  Trash2,
  Workflow,
  X,
} from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  AdSenseManuscriptStudio,
  PipelineRoyaltyGuide,
} from "@/components/pipelines/adsense-manuscript-studio";
import { TOOL_LABELS_KO } from "@/lib/community/adsense-manuscript-engine";
import { validatePipelineSubmission } from "@/lib/community/pipeline-dna-validator";
import {
  SNAP_CARD_ACTIVE_CLASS,
  SNAP_EASE_EXPO,
  SNAP_ROW_HOVER_CLASS,
} from "@/lib/motion-tokens";
import { cn } from "@/lib/utils";
import { useCommunityStore, type ManagedPipeline } from "@/stores/community-store";
import {
  usePipelinesWorkspaceStore,
  type PipelineFilter,
  type PipelineSortMode,
  type PipelineViewMode,
} from "@/stores/pipelines-workspace-store";
import { useWalletStore } from "@/stores/wallet-store";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import {
  getLocalizedStepToolName,
  isKoreanLocale,
} from "@/lib/community/community-i18n";

function sanitizeTitle(raw: string): string {
  if (!raw) return "";
  return raw
    .replace(/\[(\[[^\]]+\][^\]]*)\]/g, "$1")
    .replace(/\[\[/g, "[")
    .replace(/\]\]/g, "]")
    .replace(/\s+/g, " ")
    .trim();
}

export function PipelineCenterBoard() {
  const navigate = useNavigate();
  const { locale } = useTranslation();
  const dict = useCommonDict();
  const pDict = dict.pipelines;
  const isKo = isKoreanLocale(locale);

  const managedPipelines = useCommunityStore((s) => s.managedPipelines);
  const deleteManaged = useCommunityStore((s) => s.deleteManagedPipeline);
  const reorderManagedPipelineSteps = useCommunityStore(
    (s) => s.reorderManagedPipelineSteps,
  );
  const openSubmitWithData = useCommunityStore((s) => s.openSubmitModalWithData);
  const presets = useCommunityStore((s) => s.presets);

  const transactions = useWalletStore((s) => s.transactions);

  const activeWorkspaceTab = usePipelinesWorkspaceStore((s) => s.activeWorkspaceTab);
  const openManuscriptForPipeline = usePipelinesWorkspaceStore(
    (s) => s.openManuscriptForPipeline,
  );
  const filter = usePipelinesWorkspaceStore((s) => s.filter);
  const setFilter = usePipelinesWorkspaceStore((s) => s.setFilter);
  const searchQuery = usePipelinesWorkspaceStore((s) => s.searchQuery);
  const setSearchQuery = usePipelinesWorkspaceStore((s) => s.setSearchQuery);
  const viewMode = usePipelinesWorkspaceStore((s) => s.viewMode);
  const setViewMode = usePipelinesWorkspaceStore((s) => s.setViewMode);
  const sortMode = usePipelinesWorkspaceStore((s) => s.sortMode);
  const setSortMode = usePipelinesWorkspaceStore((s) => s.setSortMode);

  // 각 파이프라인 카드 내부 체이닝 순서 편집 드로어 상태
  const [openStepsId, setOpenStepsId] = useState<string | null>(null);
  // 파이프라인 카드 펼침(아코디언 인덱스) 상태 — 초기 진입 시 모두 닫힘(접힘) 기본값
  const [expandedCardIds, setExpandedCardIds] = useState<Set<string>>(new Set());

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

  // 실시간 성과 지표 동기화
  const pipelineStatsMap = useMemo(() => {
    const map = new Map<
      string,
      { views: number; likes: number; runs: number; royalty: number }
    >();

    for (const pipeline of managedPipelines) {
      let views = 0;
      let likes = 0;
      let runs = 0;
      let royalty = 0;

      if (pipeline.publishedPresetId) {
        const found = presets.find((p) => p.id === pipeline.publishedPresetId);
        if (found) {
          likes = found.stats?.likesCount || 0;
          runs = found.stats?.runsCount || 0;
          views = Math.round(runs * 1.8) + (found.stats?.forksCount || 0);
        }
      }

      const txs = transactions.filter(
        (t) =>
          t.type === "earn" &&
          (t.category === "royalty" || t.reason.includes("로열티")) &&
          ((pipeline.publishedPresetId &&
            t.relatedPresetId === pipeline.publishedPresetId) ||
            t.reason.includes(pipeline.name)),
      );
      royalty = txs.reduce((sum, t) => sum + t.amount, 0);

      map.set(pipeline.id, { views, likes, runs, royalty });
    }

    return map;
  }, [managedPipelines, presets, transactions]);

  // 검색, 필터링 및 정렬 파이프라인
  const filteredPipelines = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = managedPipelines.filter((pipeline) => {
      if (filter === "published" && !pipeline.publishedPresetId) return false;
      if (filter === "draft" && pipeline.publishedPresetId) return false;
      if (filter === "unlocked" && !pipeline.isArticleUnlocked) return false;

      if (!q) return true;
      const matchName = pipeline.name.toLowerCase().includes(q);
      const matchDesc = (pipeline.description || "").toLowerCase().includes(q);
      const matchTools = pipeline.steps.some((s) => {
        const ko = TOOL_LABELS_KO[s.toolId] || "";
        return ko.toLowerCase().includes(q) || s.toolId.toLowerCase().includes(q);
      });
      return matchName || matchDesc || matchTools;
    });

    // 정렬 적용
    return [...list].sort((a, b) => {
      const statsA = pipelineStatsMap.get(a.id) || { runs: 0, royalty: 0 };
      const statsB = pipelineStatsMap.get(b.id) || { runs: 0, royalty: 0 };

      if (sortMode === "runs") {
        return statsB.runs - statsA.runs;
      }
      if (sortMode === "royalty") {
        return statsB.royalty - statsA.royalty;
      }
      if (sortMode === "name") {
        return a.name.localeCompare(b.name, "ko");
      }
      if (sortMode === "steps") {
        return b.steps.length - a.steps.length;
      }
      // "recent" (기본)
      const timeA = a.transferredAt ? new Date(a.transferredAt).getTime() : 0;
      const timeB = b.transferredAt ? new Date(b.transferredAt).getTime() : 0;
      return timeB - timeA;
    });
  }, [managedPipelines, filter, searchQuery, sortMode, pipelineStatsMap]);

  // 카드 개별 접기/펼치기 토글
  const toggleCollapse = (id: string) => {
    setExpandedCardIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  // 전체 접힘 여부 및 일괄 전환
  const isAllCollapsed =
    filteredPipelines.length > 0 &&
    filteredPipelines.every((p) => !expandedCardIds.has(p.id));

  const toggleAllCollapse = () => {
    if (isAllCollapsed) {
      setExpandedCardIds(new Set(filteredPipelines.map((p) => p.id)));
    } else {
      setExpandedCardIds(new Set());
    }
  };

  const handleLaunchInAutomate = (pipeline: ManagedPipeline, e: React.MouseEvent) => {
    e.stopPropagation();
    if (pipeline.publishedPresetId) {
      navigate(`/automate?preset=${encodeURIComponent(pipeline.publishedPresetId)}`);
    } else {
      navigate(`/automate?managed=${encodeURIComponent(pipeline.id)}`);
    }
    toast.success(`[${sanitizeTitle(pipeline.name)}] 파이프라인 빌더로 로드되었습니다!`);
  };

  // 페이지 이탈 없이 현재 화면에서 즉시 광장 발행 모달 오픈 (+100 P)
  const handlePublishToCommunity = (pipeline: ManagedPipeline, e: React.MouseEvent) => {
    e.stopPropagation();
    const check = validatePipelineSubmission(
      pipeline.steps,
      presets,
      undefined,
      pipeline.publishedPresetId,
    );
    if (!pipeline.publishedPresetId && !check.isValid) {
      toast.error(check.userMessage, { duration: 5000 });
      return;
    }
    openSubmitWithData({
      title: sanitizeTitle(pipeline.name),
      description:
        pipeline.description ||
        `${sanitizeTitle(pipeline.name)} 커스텀 웹 파이프라인`,
      steps: pipeline.steps.map((step, idx) => ({
        step: idx + 1,
        toolId: step.toolId,
        settings: step.settings || {},
      })),
      managedId: pipeline.id,
    });
  };

  // 스냅컷 브랜드 규격 인라인 삭제 확인 상태 (브라우저 기본 confirm 박멸)
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // 바깥 클릭 및 ESC 키 입력 시 삭제 확인 자동 취소
  useEffect(() => {
    if (!confirmDeleteId) return;
    const handleGlobalClick = () => {
      setConfirmDeleteId(null);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setConfirmDeleteId(null);
      }
    };
    window.addEventListener("click", handleGlobalClick);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("click", handleGlobalClick);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [confirmDeleteId]);

  const executeDelete = (id: string, name: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteManaged(id);
    setConfirmDeleteId(null);
    toast.success(`'${sanitizeTitle(name)}' 파이프라인이 관리 목록에서 삭제되었습니다.`);
  };

  /**
   * 스냅컷 브랜드 규격 인라인 삭제 확인 뱃지
   * 휴지통 버튼 클릭 시 브라우저 최상단으로 마우스를 올릴 필요 없이,
   * 사용자가 클릭한 바로 그 자리에서 단 5px 움직임으로 [삭제 확정] 가능하도록 최적화
   */
  const renderDeleteControl = (pipeline: ManagedPipeline, isExpandedLayout: boolean = false) => {
    const isConfirming = confirmDeleteId === pipeline.id;

    if (isConfirming) {
      return (
        <div
          onClick={(e) => e.stopPropagation()}
          className="flex items-center gap-1.5 p-1 bg-rose-50/95 dark:bg-rose-950/70 border border-rose-200/90 dark:border-rose-900/60 rounded-xl shadow-xs animate-in fade-in zoom-in-95 duration-150 shrink-0 z-30 select-none"
        >
          <span className="text-[11px] font-bold text-rose-600 dark:text-rose-400 pl-1.5 whitespace-nowrap">
            삭제할까요?
          </span>
          <button
            type="button"
            onClick={(e) => executeDelete(pipeline.id, pipeline.name, e)}
            className="px-2 py-0.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold shadow-2xs active:scale-95 transition-all cursor-pointer flex items-center gap-1"
            title="파이프라인 삭제 확정"
          >
            <Check className="w-3 h-3 stroke-[2.5]" />
            <span>삭제</span>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setConfirmDeleteId(null);
            }}
            className="p-1 rounded-lg text-slate-500 hover:text-slate-700 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-white/10 text-[11px] transition-all cursor-pointer"
            title={isKo ? "삭제 취소" : "Cancel delete"}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      );
    }

    return (
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setConfirmDeleteId(pipeline.id);
        }}
        className={cn(
          "rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer",
          isExpandedLayout ? "p-1.5 rounded-xl" : "p-1"
        )}
        title={isKo ? "파이프라인 삭제" : "Delete pipeline"}
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    );
  };

  const handleStepMove = (
    pipeline: ManagedPipeline,
    index: number,
    direction: "up" | "down",
  ) => {
    const newSteps = [...pipeline.steps];
    const targetIdx = direction === "up" ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= newSteps.length) return;
    const temp = newSteps[index];
    newSteps[index] = newSteps[targetIdx];
    newSteps[targetIdx] = temp;
    reorderManagedPipelineSteps(pipeline.id, newSteps);
    toast.success("체이닝 단계 순서가 변경되었습니다.");
  };

  return (
    <div className="w-full h-full flex flex-col overflow-hidden bg-white dark:bg-[#1a1b1e]">
      <AnimatePresence mode="wait" initial={false}>
        {activeWorkspaceTab === "manuscript" ? (
          <motion.div
            key="tab-manuscript"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: SNAP_EASE_EXPO }}
            className="flex-1 min-h-0 overflow-hidden flex flex-col"
          >
            <AdSenseManuscriptStudio />
          </motion.div>
        ) : activeWorkspaceTab === "guide" ? (
          <motion.div
            key="tab-guide"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: SNAP_EASE_EXPO }}
            className="flex-1 min-h-0 overflow-hidden flex flex-col"
          >
            <PipelineRoyaltyGuide />
          </motion.div>
        ) : (
          <motion.div
            key="tab-pipelines"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: SNAP_EASE_EXPO }}
            className="flex-1 min-h-0 overflow-y-auto p-5 sm:p-6 select-none space-y-4"
          >
            {/* 상단 툴바: 검색, 필터 탭, 정렬 & 뷰 모드 스위처 (즐겨찾기 보관함 디자인 표준 결속) */}
            <div className="p-3.5 rounded-2xl bg-[#FCFCFD] dark:bg-[#202227] border border-slate-200/80 dark:border-white/10 space-y-3 shadow-2xs">
              <div className="flex flex-wrap items-center justify-between gap-3">
                {/* 검색 인풋 */}
                <div className="relative flex-1 min-w-[200px] max-w-sm">
                  <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder={pDict?.searchPlaceholder ?? "파이프라인 이름 또는 도구 검색..."}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-8 pr-7 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#1a1b1e] text-foreground focus:outline-none focus:ring-1 focus:ring-[#FF4200]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>

                {/* 필터 탭 */}
                <div className="flex items-center gap-1 flex-wrap">
                  {(
                    [
                      {
                        id: "all",
                        label: (pDict?.filterAll ?? "전체 ({count})").replace(
                          "{count}",
                          String(managedPipelines.length),
                        ),
                      },
                      {
                        id: "published",
                        label: (pDict?.filterPublished ?? "공식 공개 ({count})").replace(
                          "{count}",
                          String(publishedCount),
                        ),
                      },
                      {
                        id: "draft",
                        label: (pDict?.filterDraft ?? "로컬 보관 ({count})").replace(
                          "{count}",
                          String(draftCount),
                        ),
                      },
                      {
                        id: "unlocked",
                        label: (pDict?.filterUnlocked ?? "원고 해금 ({count})").replace(
                          "{count}",
                          String(unlockedCount),
                        ),
                      },
                    ] as Array<{ id: PipelineFilter; label: string }>
                  ).map((tab) => {
                    const active = filter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setFilter(tab.id)}
                        className={cn(
                          "px-2.5 py-1 rounded-lg text-[11px] font-bold tabular-nums transition-all cursor-pointer border",
                          active
                            ? "bg-white dark:bg-[#1a1b1e] border-[#FF4200]/40 text-[#FF4200] shadow-2xs"
                            : "border-transparent text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 하단 보조 제어: 정렬 드롭다운 & 뷰 모드 스위처 (그리드 vs 리스트) & 접기 토글 */}
              <div className="pt-2.5 border-t border-slate-200/60 dark:border-white/5 flex flex-wrap items-center justify-between gap-2.5 text-xs">
                <span className="text-muted-foreground font-medium tabular-nums">
                  <strong className="text-foreground font-bold">
                    {(pDict?.foundCount ?? "조회된 체인 {count}개").replace(
                      "{count}",
                      String(filteredPipelines.length),
                    )}
                  </strong>{" "}
                  · {isKo ? "각 카드에서 6종 원고 생성과 체이닝 순서 편집이 가능합니다" : "Create 6-format articles & edit step order per card"}
                </span>

                <div className="flex items-center gap-2 flex-wrap">
                  {/* 정렬 셀렉터 */}
                  <div className="flex items-center text-xs text-muted-foreground bg-white dark:bg-[#1a1b1e] border border-slate-200/80 dark:border-white/10 rounded-xl px-2.5 py-1 shadow-2xs">
                    <SlidersHorizontal className="w-3 h-3 mr-1.5 text-slate-400" />
                    <select
                      value={sortMode}
                      onChange={(e) => setSortMode(e.target.value as PipelineSortMode)}
                      className="bg-transparent text-foreground text-xs focus:outline-none cursor-pointer font-medium"
                    >
                      <option value="recent">{pDict?.sortRecent ?? "최근 생성순"}</option>
                      <option value="runs">{pDict?.sortRuns ?? "실행 많은순"}</option>
                      <option value="royalty">{pDict?.sortRoyalty ?? "로열티 높은순"}</option>
                      <option value="steps">{pDict?.sortSteps ?? "체인 단계순"}</option>
                      <option value="name">{pDict?.sortName ?? "이름 가나다순"}</option>
                    </select>
                  </div>

                  {/* 뷰 모드 스위처: 그리드 vs 리스트 (즐겨찾기 보관함 표준) */}
                  <div className="flex items-center p-0.5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-100 dark:bg-[#1a1b1e]">
                    <button
                      type="button"
                      onClick={() => setViewMode("grid")}
                      className={cn(
                        "p-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1 text-xs",
                        viewMode === "grid"
                          ? "bg-white dark:bg-[#2a2c33] text-foreground shadow-2xs font-bold"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                      title={isKo ? "2열 그리드 보기 (컴팩트 카드)" : "2-Column Grid View"}
                    >
                      <LayoutGrid className="w-3.5 h-3.5" />
                      <span className="text-[11px] hidden sm:inline">{pDict?.viewGrid ?? "그리드"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode("list")}
                      className={cn(
                        "p-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1 text-xs",
                        viewMode === "list"
                          ? "bg-white dark:bg-[#2a2c33] text-foreground shadow-2xs font-bold"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                      title={isKo ? "1열 리스트 보기 (상세/접기 인덱스)" : "List View"}
                    >
                      <List className="w-3.5 h-3.5" />
                      <span className="text-[11px] hidden sm:inline">{pDict?.viewList ?? "리스트"}</span>
                    </button>
                  </div>

                  {/* 리스트 뷰일 때 전체 접기/펼치기 버튼 */}
                  {viewMode === "list" && filteredPipelines.length > 0 && (
                    <button
                      type="button"
                      onClick={toggleAllCollapse}
                      className="px-2.5 py-1 rounded-xl text-xs font-bold border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1a1b1e] text-slate-700 dark:text-slate-300 hover:text-[#FF4200] hover:border-[#FF4200]/40 transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs active:scale-[0.98]"
                    >
                      <ChevronsUpDown className="w-3.5 h-3.5 text-slate-400" />
                      <span>
                        {isAllCollapsed
                          ? (pDict?.expandAll ?? "상세 모두 펼치기")
                          : (pDict?.collapseAll ?? "상세 모두 접기")}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* 파이프라인 목록 (Empty State or Grid/List) */}
            {filteredPipelines.length === 0 ? (
              <div className="min-h-[300px] flex flex-col items-center justify-center p-8 text-center rounded-2xl border-2 border-dashed border-slate-200 dark:border-white/10 bg-[#FAFAFA]/60 dark:bg-[#16171a]/40">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 text-[#FF4200] flex items-center justify-center mb-3 shadow-2xs">
                  <Workflow className="w-6 h-6" />
                </div>
                <h4 className="text-sm font-bold text-foreground mb-1">
                  {filter === "unlocked"
                    ? (isKo ? "아직 원고를 해금한 파이프라인이 없습니다" : "No unlocked article pipelines yet")
                    : searchQuery
                      ? (isKo ? "검색 결과와 일치하는 파이프라인이 없습니다" : "No matching pipelines found")
                      : (isKo ? "등록된 파이프라인이 없습니다" : "No registered pipelines yet")}
                </h4>
                <p className="text-xs text-muted-foreground max-w-sm mb-4">
                  {filter === "unlocked" && managedPipelines.length > 0
                    ? (isKo ? "애드센스 원고 스튜디오에서 내 파이프라인의 6종 고단가 원고와 로열티 백링크를 해금해 보세요." : "Unlock 6 AdSense article formats and royalty backlinks in the Manuscript Studio.")
                    : (isKo ? "자동화 빌더에서 미디어 처리 도구들을 조합하여 나만의 파이프라인을 생성해 보세요." : "Combine media processing tools in the Automation Builder to create your own pipeline.")}
                </p>
                {filter === "unlocked" && managedPipelines.length > 0 ? (
                  <button
                    type="button"
                    onClick={() => openManuscriptForPipeline(managedPipelines[0].id)}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-[#FF4200] text-white hover:bg-[#e03a00] transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>{isKo ? "애드센스 원고 스튜디오 열기" : "Open Manuscript Studio"}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => navigate("/automate")}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-[#FF4200] text-white hover:bg-[#e03a00] transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{pDict?.assembleNew ?? "새 파이프라인 조립하기"}</span>
                  </button>
                )}
              </div>
            ) : viewMode === "grid" ? (
              /* ═════════════════════════════════════════════════════════════
                 뷰 모드 1: 즐겨찾기 보관함 스타일 2열 컴팩트 그리드 (GRID VIEW)
                 ═════════════════════════════════════════════════════════════ */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {filteredPipelines.map((pipeline) => {
                  const stats = pipelineStatsMap.get(pipeline.id) || {
                    views: 0,
                    likes: 0,
                    runs: 0,
                    royalty: 0,
                  };
                  const isPublished = !!pipeline.publishedPresetId;
                  const isUnlocked = !!pipeline.isArticleUnlocked;

                  return (
                    <div
                      key={pipeline.id}
                      className="group rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1a1b1e] hover:border-[#FF4200]/40 transition-all p-4.5 flex flex-col justify-between shadow-2xs hover:shadow-xs space-y-3.5"
                    >
                      {/* 카드 상단 헤더: 상태 뱃지 & 단계 & 삭제 버튼 */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span
                            className={cn(
                              "px-2 py-0.5 rounded-full text-[10.5px] font-bold border flex items-center gap-1",
                              isPublished
                                ? "bg-[#FF4200]/10 text-[#FF4200] border-[#FF4200]/20"
                                : "bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 border-slate-200/80 dark:border-white/10",
                            )}
                          >
                            {isPublished ? (
                              <>
                                <Globe className="w-2.5 h-2.5" />
                                <span>{pDict?.badgePublished ?? "공식 공개"}</span>
                              </>
                            ) : (
                              <>
                                <Lock className="w-2.5 h-2.5" />
                                <span>{pDict?.badgeDraft ?? "로컬 보관"}</span>
                              </>
                            )}
                          </span>

                          <span className="px-2 py-0.5 rounded-full text-[10.5px] font-bold tabular-nums bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-white/10">
                            {(pDict?.stepsUnit ?? "{count}단계 체인").replace(
                              "{count}",
                              String(pipeline.steps.length),
                            )}
                          </span>

                          {isUnlocked && (
                            <span className="px-2 py-0.5 rounded-full text-[10.5px] font-bold bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/40 flex items-center gap-1">
                              <CheckCircle2 className="w-2.5 h-2.5" />
                              <span>{pDict?.badgeUnlocked ?? "원고 해금"}</span>
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-1">
                          {renderDeleteControl(pipeline)}
                        </div>
                      </div>

                      {/* 제목 및 간결 설명 */}
                      <div className="space-y-1">
                        <h3 className="text-sm font-bold text-foreground group-hover:text-[#FF4200] transition-colors truncate">
                          {sanitizeTitle(pipeline.name)}
                        </h3>
                        <p className="text-xs text-muted-foreground line-clamp-1 leading-relaxed">
                          {pipeline.description ||
                            `${sanitizeTitle(pipeline.name)}에 구성된 웹 자동화 체이닝 파이프라인입니다.`}
                        </p>
                      </div>

                      {/* 체이닝 노드 플로우 스트립 */}
                      <div className="p-2 rounded-xl bg-[#F8F9FA] dark:bg-[#151619] border border-slate-200/60 dark:border-white/5 flex items-center gap-1.5 overflow-x-auto text-[11px]">
                        <span className="text-[10px] font-bold text-slate-400 shrink-0">
                          {isKo ? "구조:" : "Flow:"}
                        </span>
                        <div className="flex items-center gap-1 shrink-0 flex-nowrap">
                          {pipeline.steps.map((step, idx) => (
                            <React.Fragment key={idx}>
                              <span className="px-2 py-0.5 rounded-md text-[10.5px] font-semibold tabular-nums bg-white dark:bg-[#202227] border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-300 shadow-2xs whitespace-nowrap">
                                <span className="text-[#FF4200] font-bold mr-0.5">
                                  #{idx + 1}
                                </span>
                                {isKo
                                  ? TOOL_LABELS_KO[step.toolId]?.split(" (")[0] || step.toolId
                                  : getLocalizedStepToolName(step.toolId, step.toolId, locale)}
                              </span>
                              {idx < pipeline.steps.length - 1 && (
                                <span className="text-slate-300 dark:text-white/20 text-xs">
                                  ›
                                </span>
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      </div>

                      {/* 카드 하단 푸터: 성과 수치 & 2대 빠른 액션 버튼 (원고 스튜디오 직결 / 빌더 실행) */}
                      <div className="pt-2 border-t border-slate-100 dark:border-white/5 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 text-[11px] text-muted-foreground tabular-nums font-medium">
                          <span className="flex items-center gap-1" title={isKo ? "실행 횟수" : "Runs"}>
                            <Play className="w-3 h-3 text-slate-400" />
                            <span className="font-bold text-slate-700 dark:text-slate-200">
                              {(pDict?.runsUnit ?? "{count}회").replace("{count}", stats.runs.toLocaleString())}
                            </span>
                          </span>
                          <span
                            className="flex items-center gap-0.5 text-[#FF4200] font-bold"
                            title={isKo ? "누적 로열티" : "Earned Royalty"}
                          >
                            +{stats.royalty} P
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openManuscriptForPipeline(pipeline.id)}
                            className="px-2.5 py-1 rounded-xl text-xs font-bold border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#202227] text-slate-700 dark:text-slate-200 hover:border-[#FF4200]/40 hover:text-[#FF4200] flex items-center gap-1 transition-all cursor-pointer shadow-2xs"
                            title={isKo ? "6종 애드센스 원고 & 백링크 스튜디오 열기" : "Open 6-Format AdSense Manuscript Studio"}
                          >
                            <FileText className="w-3 h-3 text-[#FF4200]" />
                            <span>{pDict?.btnManuscript ?? "원고·백링크"}</span>
                          </button>

                          <button
                            type="button"
                            onClick={(e) => handleLaunchInAutomate(pipeline, e)}
                            className="px-3 py-1 rounded-xl text-xs font-bold bg-[#FF4200] hover:bg-[#e03a00] text-white flex items-center gap-1 transition-all shadow-2xs cursor-pointer active:scale-[0.99]"
                            title={isKo ? "파이프라인 자동화 빌더에서 즉시 실행" : "Run in Automation Builder"}
                          >
                            <Play className="w-3 h-3" />
                            <span>{pDict?.btnRun ?? "실행 ↗"}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* ═════════════════════════════════════════════════════════════
                 뷰 모드 2: 1열 리스트 & 카드별 접기/인덱스 뷰 (LIST / COLLAPSIBLE)
                 ═════════════════════════════════════════════════════════════ */
              <div className="space-y-3">
                {filteredPipelines.map((pipeline) => {
                  const stats = pipelineStatsMap.get(pipeline.id) || {
                    views: 0,
                    likes: 0,
                    runs: 0,
                    royalty: 0,
                  };
                  const isPublished = !!pipeline.publishedPresetId;
                  const isUnlocked = !!pipeline.isArticleUnlocked;
                  const isStepsOpen = openStepsId === pipeline.id;
                  const isCollapsed = !expandedCardIds.has(pipeline.id);

                  return (
                    <div
                      key={pipeline.id}
                      className={cn(
                        "rounded-2xl border overflow-hidden bg-white dark:bg-[#1a1b1e] transition-all",
                        isStepsOpen && !isCollapsed
                          ? SNAP_CARD_ACTIVE_CLASS
                          : cn(
                              "border-slate-200/80 dark:border-white/10 shadow-2xs",
                              SNAP_ROW_HOVER_CLASS,
                            ),
                      )}
                    >
                      {isCollapsed ? (
                        /* ── 접힌 상태: 컴팩트 1-line 인덱스 행 ── */
                        <div
                          onClick={() => toggleCollapse(pipeline.id)}
                          className="p-3.5 sm:px-4 sm:py-3 flex items-center justify-between gap-3 cursor-pointer hover:bg-slate-50/70 dark:hover:bg-white/[0.02] transition-colors"
                        >
                          <div className="flex items-center gap-2.5 min-w-0 flex-1">
                            <span
                              className={cn(
                                "px-2 py-0.5 rounded-full text-[10.5px] font-bold border shrink-0 flex items-center gap-1",
                                isPublished
                                  ? "bg-[#FF4200]/10 text-[#FF4200] border-[#FF4200]/20"
                                  : "bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 border-slate-200/80 dark:border-white/10",
                              )}
                            >
                              {isPublished ? (pDict?.badgePublished ?? "공개") : (pDict?.badgeDraft ?? "로컬")}
                            </span>

                            <span className="px-2 py-0.5 rounded-full text-[10.5px] font-bold tabular-nums bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-white/10 shrink-0">
                              {(pDict?.stepsUnit ?? "{count}단계 체인").replace(
                                "{count}",
                                String(pipeline.steps.length),
                              )}
                            </span>

                            {isUnlocked && (
                              <span className="px-2 py-0.5 rounded-full text-[10.5px] font-bold bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/20 shrink-0 hidden sm:inline-flex items-center gap-1">
                                <CheckCircle2 className="w-2.5 h-2.5" />
                                <span>{pDict?.badgeUnlocked ?? "원고 해금"}</span>
                              </span>
                            )}

                            <span className="font-bold text-xs sm:text-sm text-foreground truncate max-w-[160px] sm:max-w-xs shrink-0">
                              {sanitizeTitle(pipeline.name)}
                            </span>

                            <div className="hidden md:flex items-center gap-1 min-w-0 truncate text-[11px] text-muted-foreground">
                              <span className="text-slate-300 dark:text-white/20 mr-0.5">
                                ·
                              </span>
                              {pipeline.steps.map((step, idx) => (
                                <React.Fragment key={idx}>
                                  <span className="truncate text-slate-500 font-medium text-[11px]">
                                    {isKo
                                      ? TOOL_LABELS_KO[step.toolId]?.split(" (")[0] || step.toolId
                                      : getLocalizedStepToolName(step.toolId, step.toolId, locale)}
                                  </span>
                                  {idx < pipeline.steps.length - 1 && (
                                    <span className="text-slate-300 dark:text-white/20 text-[10px]">
                                      ›
                                    </span>
                                  )}
                                </React.Fragment>
                              ))}
                            </div>
                          </div>

                          {/* 우측 인덱스 조작 도구 */}
                          <div className="flex items-center gap-1.5 shrink-0">
                            <div className="hidden xl:flex items-center gap-2.5 text-[11px] text-muted-foreground tabular-nums font-medium mr-1">
                              <span title={isKo ? "실행 횟수" : "Runs"} className="flex items-center gap-1">
                                <Play className="w-3 h-3 text-slate-400" />
                                <span className="font-bold text-slate-700 dark:text-slate-200">
                                  {(pDict?.runsUnit ?? "{count}회").replace("{count}", stats.runs.toLocaleString())}
                                </span>
                              </span>
                              <span title={isKo ? "획득 로열티" : "Royalty"} className="text-[#FF4200] font-bold">
                                +{stats.royalty} P
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                openManuscriptForPipeline(pipeline.id);
                              }}
                              className="px-2.5 py-1 rounded-lg text-xs font-bold border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#202227] text-slate-700 dark:text-slate-200 hover:border-[#FF4200]/40 hover:text-[#FF4200] flex items-center gap-1 transition-all cursor-pointer"
                            >
                              <FileText className="w-3 h-3 text-[#FF4200]" />
                              <span>{pDict?.btnManuscript ?? "원고·백링크"}</span>
                            </button>

                            <button
                              type="button"
                              onClick={(e) => handleLaunchInAutomate(pipeline, e)}
                              className="px-2.5 py-1 rounded-lg text-xs font-bold bg-[#FF4200] hover:bg-[#e03a00] text-white flex items-center gap-1 transition-all shadow-2xs cursor-pointer active:scale-[0.99]"
                            >
                              <Play className="w-3 h-3" />
                              <span>{pDict?.btnRun ?? "실행"}</span>
                            </button>

                            {renderDeleteControl(pipeline)}

                            {/* 펼치기 Chevron 버튼 */}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleCollapse(pipeline.id);
                              }}
                              className="p-1.5 rounded-lg border border-slate-200/80 dark:border-white/10 text-slate-500 hover:text-[#FF4200] hover:border-[#FF4200]/40 bg-slate-50 dark:bg-white/5 transition-all cursor-pointer"
                              title="상세 내용 펼치기"
                            >
                              <ChevronDown className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        /* ── 펼쳐진 상태: 상세 정보 & 우상단 접기 토글 (이미지 4 주황색 동그라미) ── */
                        <>
                          <div className="p-4 sm:p-5 space-y-3.5">
                            {/* 카드 상단: 상태 뱃지 및 우측 액션 바 (주황색 위치 접기 버튼 포함) */}
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span
                                  className={cn(
                                    "px-2.5 py-0.5 rounded-full text-[11px] font-bold border flex items-center gap-1",
                                    isPublished
                                      ? "bg-[#FF4200]/10 text-[#FF4200] border-[#FF4200]/20"
                                      : "bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 border-slate-200/80 dark:border-white/10",
                                  )}
                                >
                                  {isPublished ? (
                                    <>
                                      <Globe className="w-3 h-3" />
                                      <span>{pDict?.badgePublished ?? "광장 공식 공개"}</span>
                                    </>
                                  ) : (
                                    <>
                                      <Lock className="w-3 h-3" />
                                      <span>{pDict?.badgeDraft ?? "로컬 보관"}</span>
                                    </>
                                  )}
                                </span>

                                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold tabular-nums bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-white/10">
                                  {(pDict?.stepsUnit ?? "{count}단계 체인").replace(
                                    "{count}",
                                    String(pipeline.steps.length),
                                  )}
                                </span>

                                {isUnlocked && (
                                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/20 flex items-center gap-1">
                                    <CheckCircle2 className="w-3 h-3" />
                                    <span>{pDict?.badgeUnlocked ?? "6종 원고 해금됨"}</span>
                                  </span>
                                )}
                              </div>

                              {/* 우측 상단 액션 바: 빌더실행 + 광장발행 + 삭제 + 접기 Chevron (이미지 4 주황색 원 위치) */}
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={(e) => handleLaunchInAutomate(pipeline, e)}
                                  className="px-3 py-1.5 rounded-xl text-xs font-bold bg-[#FF4200] hover:bg-[#e03a00] text-white flex items-center gap-1.5 transition-all shadow-2xs cursor-pointer active:scale-[0.99]"
                                >
                                  <Play className="w-3 h-3" />
                                  <span>{pDict?.btnRunInBuilder ?? "빌더에서 실행"}</span>
                                </button>

                                {!isPublished ? (
                                  <button
                                    type="button"
                                    onClick={(e) => handlePublishToCommunity(pipeline, e)}
                                    className="px-3 py-1.5 rounded-xl text-xs font-bold tabular-nums border border-slate-200/80 dark:border-white/10 bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-[#FF4200] dark:hover:bg-[#FF4200] dark:hover:text-white transition-all cursor-pointer flex items-center gap-1"
                                  >
                                    <span>{pDict?.btnPublish ?? "광장 발행 (+100 P)"}</span>
                                    <ArrowRight className="w-3 h-3" />
                                  </button>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      navigate(
                                        `/community?preset=${encodeURIComponent(pipeline.publishedPresetId!)}`,
                                      );
                                    }}
                                    className="px-3 py-1.5 rounded-xl text-xs font-bold border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1a1b1e] text-slate-700 dark:text-slate-300 hover:text-[#FF4200] hover:border-[#FF4200]/40 transition-all cursor-pointer flex items-center gap-1"
                                  >
                                    <span>{pDict?.btnViewInPlaza ?? "광장에서 보기"}</span>
                                    <ExternalLink className="w-3 h-3" />
                                  </button>
                                )}

                                {renderDeleteControl(pipeline, true)}

                                {/* ★ 이미지 4 주황색 원 위치: 카드 접기(ChevronUp) 버튼 ★ */}
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleCollapse(pipeline.id);
                                  }}
                                  className="p-1.5 rounded-xl border border-slate-200/80 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-[#FF4200] hover:border-[#FF4200]/40 bg-slate-50 dark:bg-white/5 transition-all cursor-pointer flex items-center gap-1 font-bold text-xs"
                                  title={isKo ? "이 파이프라인 카드 접기 (인덱스 요약 보기)" : "Collapse pipeline card"}
                                >
                                  <ChevronUp className="w-3.5 h-3.5 text-slate-500 hover:text-[#FF4200]" />
                                  <span className="hidden sm:inline text-[11px]">{pDict?.btnCollapse ?? "접기"}</span>
                                </button>
                              </div>
                            </div>

                            {/* 제목 및 설명 */}
                            <div>
                              <h3 className="text-sm sm:text-base font-bold text-foreground tracking-tight leading-snug">
                                {sanitizeTitle(pipeline.name)}
                              </h3>
                              <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
                                {pipeline.description ||
                                  `${sanitizeTitle(pipeline.name)}에 구성된 웹 자동화 체이닝 파이프라인입니다.`}
                              </p>
                            </div>

                            {/* 시각적 체이닝 노드 스트립 */}
                            <div className="p-2.5 rounded-xl bg-[#F8F9FA] dark:bg-[#151619] border border-slate-200/60 dark:border-white/5 flex items-center gap-2 overflow-x-auto">
                              <span className="text-[11px] font-bold text-slate-500 shrink-0">
                                {isKo ? "체이닝 구조:" : "Chain Flow:"}
                              </span>
                              <div className="flex items-center gap-1.5 shrink-0 flex-nowrap">
                                {pipeline.steps.map((step, idx) => (
                                  <React.Fragment key={idx}>
                                    <span className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold tabular-nums bg-white dark:bg-[#202227] border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-300 shadow-2xs whitespace-nowrap">
                                      <strong className="text-[#FF4200] font-bold mr-1">
                                        #{idx + 1}
                                      </strong>
                                      {isKo
                                        ? TOOL_LABELS_KO[step.toolId]?.split(" (")[0] || step.toolId
                                        : getLocalizedStepToolName(step.toolId, step.toolId, locale)}
                                    </span>
                                    {idx < pipeline.steps.length - 1 && (
                                      <span className="text-slate-300 dark:text-white/20 text-xs">
                                        ›
                                      </span>
                                    )}
                                  </React.Fragment>
                                ))}
                              </div>
                            </div>

                            {/* 하단 성과 지표 및 핵심 스튜디오 버튼 바 */}
                            <div className="pt-2.5 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs text-muted-foreground flex-wrap gap-2">
                              <div className="flex items-center gap-3.5 tabular-nums font-medium">
                                <span className="flex items-center gap-1" title={isKo ? "조회수" : "Views"}>
                                  <Eye className="w-3.5 h-3.5 text-slate-400" />
                                  <span>{stats.views.toLocaleString()}</span>
                                </span>
                                <span className="flex items-center gap-1" title={isKo ? "좋아요" : "Likes"}>
                                  <Heart className="w-3.5 h-3.5 text-slate-400" />
                                  <span>{stats.likes.toLocaleString()}</span>
                                </span>
                                <span className="flex items-center gap-1" title={isKo ? "실행 횟수" : "Runs"}>
                                  <Play className="w-3.5 h-3.5 text-slate-400" />
                                  <span className="font-bold text-slate-700 dark:text-slate-200">
                                    {(pDict?.runsUnit ?? "{count}회").replace("{count}", stats.runs.toLocaleString())}
                                  </span>
                                </span>
                                <span
                                  className="flex items-center gap-1"
                                  title={isKo ? "획득 로열티" : "Earned Royalty"}
                                >
                                  <Coins className="w-3.5 h-3.5 text-[#FF4200]" />
                                  <span className="font-bold text-[#FF4200]">
                                    +{stats.royalty} P
                                  </span>
                                </span>
                              </div>

                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setOpenStepsId((prev) =>
                                      prev === pipeline.id ? null : pipeline.id,
                                    )
                                  }
                                  className={cn(
                                    "px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer flex items-center gap-1",
                                    isStepsOpen
                                      ? "bg-[#FF4200]/10 text-[#FF4200] border-[#FF4200]/30"
                                      : "bg-slate-50 dark:bg-white/5 text-slate-700 dark:text-slate-300 border-slate-200/80 dark:border-white/10 hover:border-[#FF4200]/40 hover:text-[#FF4200]",
                                  )}
                                >
                                  <SlidersHorizontal className="w-3 h-3" />
                                  <span>{pDict?.btnEditOrder ?? "체이닝 순서 편집"}</span>
                                  <ChevronDown
                                    className={cn(
                                      "w-3 h-3 transition-transform duration-200",
                                      isStepsOpen && "rotate-180",
                                    )}
                                  />
                                </button>

                                <button
                                  type="button"
                                  onClick={() => openManuscriptForPipeline(pipeline.id)}
                                  className={cn(
                                    "px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs",
                                    isUnlocked
                                      ? "bg-[#FF4200] text-white border-[#FF4200] hover:bg-[#e03a00]"
                                      : "bg-white dark:bg-[#202227] text-slate-900 dark:text-white border-[#FF4200]/35 hover:bg-[#FF4200] hover:text-white hover:border-[#FF4200]",
                                  )}
                                >
                                  <FileText className="w-3 h-3 text-[#FF4200] group-hover:text-white" />
                                  <span>
                                    {isUnlocked
                                      ? (isKo ? "6종 원고 & 백링크 복사" : "Copy 6 Articles & Backlinks")
                                      : (isKo ? "6종 애드센스 원고 & 백링크 생성" : "Generate 6 AdSense Articles")}
                                  </span>
                                  <ArrowRight className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* 인라인 확장 드로어: 체이닝 순서 편집 */}
                          <AnimatePresence initial={false}>
                            {isStepsOpen && (
                              <motion.div
                                key="drawer-steps"
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                transition={{ duration: 0.16, ease: SNAP_EASE_EXPO }}
                                className="px-5 py-4 border-t border-slate-100 dark:border-white/10 bg-[#FCFCFD] dark:bg-[#202227]/70 space-y-3"
                              >
                                <div className="flex items-center justify-between">
                                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                                    {isKo
                                      ? `체이닝 단계 순서 조정 (${pipeline.steps.length}단계)`
                                      : `Reorder Pipeline Steps (${pipeline.steps.length})`}
                                  </span>
                                  <span className="text-[11px] text-muted-foreground">
                                    {isKo
                                      ? "화살표를 눌러 실행 순서를 즉시 변경할 수 있습니다"
                                      : "Use arrows to reorder execution steps"}
                                  </span>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                  {pipeline.steps.map((step, idx) => (
                                    <div
                                      key={idx}
                                      className="p-2.5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1a1b1e] flex items-center justify-between gap-2 shadow-2xs"
                                    >
                                      <div className="flex items-center gap-2.5 min-w-0">
                                        <span className="w-6 h-6 rounded-lg bg-[#FF4200]/10 text-[#FF4200] flex items-center justify-center font-bold tabular-nums text-xs shrink-0">
                                          {idx + 1}
                                        </span>
                                        <div className="min-w-0">
                                          <span className="text-xs font-bold text-foreground block truncate">
                                            {isKo
                                              ? TOOL_LABELS_KO[step.toolId] || step.toolId
                                              : getLocalizedStepToolName(step.toolId, step.toolId, locale)}
                                          </span>
                                          <span className="text-[10.5px] font-mono text-slate-400 block truncate">
                                            {step.toolId}
                                          </span>
                                        </div>
                                      </div>

                                      <div className="flex items-center gap-1 shrink-0">
                                        <button
                                          type="button"
                                          disabled={idx === 0}
                                          onClick={() =>
                                            handleStepMove(pipeline, idx, "up")
                                          }
                                          className="p-1.5 rounded-lg border border-slate-200/70 dark:border-white/10 text-slate-500 hover:text-[#FF4200] hover:border-[#FF4200]/40 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                                          title="이전 단계로 이동"
                                        >
                                          <ArrowUp className="w-3.5 h-3.5" />
                                        </button>
                                        <button
                                          type="button"
                                          disabled={idx === pipeline.steps.length - 1}
                                          onClick={() =>
                                            handleStepMove(pipeline, idx, "down")
                                          }
                                          className="p-1.5 rounded-lg border border-slate-200/70 dark:border-white/10 text-slate-500 hover:text-[#FF4200] hover:border-[#FF4200]/40 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                                          title="다음 단계로 이동"
                                        >
                                          <ArrowDown className="w-3.5 h-3.5" />
                                        </button>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
