/**
 * SNAP CUT C2C 크리에이터 광장 · CARD 2 (중앙) 실전 파이프라인 탐색 피드
 * ---------------------------------------------------------------------------
 * 디자인 헌법: Swiss White Bento (#FFFFFF, 1px Slate-200, 8pt Grid, #FF4200 <= 4%)
 * ---------------------------------------------------------------------------
 */

import React from "react";
import { motion } from "framer-motion";
import {
  Layers,
  Search,
  Flame,
  Play,
  Clock,
  LayoutGrid,
  List,
  Inbox,
  Plus,
  ChevronDown,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Heart,
  Pin,
  Rocket,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";
import { executeForkAndRun } from "@/lib/community/fork-engine";
import { isPresetLikedByUser } from "@/lib/community/seed-loader";
import { useCommunityStore } from "@/stores/community-store";
import { useWalletStore } from "@/stores/wallet-store";
import { COMMUNITY_CATEGORY_LABELS } from "@/types/community";
import type { PresetPost } from "@/types/community";
import { getCategoryTheme } from "@/lib/community/theme-tokens";
import { Top3PodiumShowcase } from "./top3-podium-showcase";
import { CommunityCategoryAccordion } from "./community-category-accordion";
import { CommunityCardSkeleton } from "@/components/common/swiss-skeleton";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { getLocalizedPost, getLocalizedStepToolName } from "@/lib/community/community-i18n";

export function CommunityCenterFeed() {
  const navigate = useNavigate();
  const { locale } = useTranslation();
  const isKo = !locale || locale === "ko" || locale.startsWith("ko-");
  const cd = useCommonDict().community;
  const {
    getFilteredPresets,
    activePresetId,
    setActivePresetId,
    openSubmitModal,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    viewMode,
    setViewMode,
    visibleCount,
    loadMore,
    toggleLike,
    toggleBookmark,
    isBookmarked,
    activeCuratedTab,
    setActiveCuratedTab,
    selectedCategory,
  } = useCommunityStore();
  // 피드 부스트 및 프로필 변경 시 자동 리렌더링 구독
  useWalletStore((s) => s.feedBoostUntil);
  useWalletStore((s) => s.creatorProfile);

  const scrollContainerRef = React.useRef<HTMLDivElement>(null);

  // 🌟 프리뷰 모드 6개 단위 페이지네이션
  const ITEMS_PER_PAGE = 6;
  const [currentPage, setCurrentPage] = React.useState(1);
  const [isFiltering, setIsFiltering] = React.useState(false);

  const presets = getFilteredPresets();
  const totalPages = Math.ceil(presets.length / ITEMS_PER_PAGE);
  const safeCurrentPage = totalPages === 0 ? 1 : Math.min(Math.max(1, currentPage), totalPages);

  // 검색어나 필터 변경 시 1페이지로 리셋 및 스켈레톤 트랜지션
  React.useEffect(() => {
    setCurrentPage(1);
    setIsFiltering(true);
    const timer = setTimeout(() => {
      setIsFiltering(false);
    }, 180);
    return () => clearTimeout(timer);
  }, [selectedCategory, searchQuery, sortBy, activeCuratedTab]);

  // 🌟 프리뷰 및 인덱스 모드 공통: 한 화면에 6개 노하우 모달만 표시
  const displayedPresets = React.useMemo(() => {
    return presets.slice(
      (safeCurrentPage - 1) * ITEMS_PER_PAGE,
      safeCurrentPage * ITEMS_PER_PAGE
    );
  }, [presets, safeCurrentPage]);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  // 스마트 페이지네이션 번호 리스트 생성
  const paginationRange = React.useMemo(() => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    if (safeCurrentPage <= 4) {
      return [1, 2, 3, 4, 5, "...", totalPages];
    }
    if (safeCurrentPage >= totalPages - 3) {
      return [1, "...", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    }
    return [1, "...", safeCurrentPage - 1, safeCurrentPage, safeCurrentPage + 1, "...", totalPages];
  }, [safeCurrentPage, totalPages]);

  // 헤더 타이틀 결정
  const getFeedTitle = () => {
    if (isKo) {
      if (activeCuratedTab === "top3") return "주간 명예의 전당 Top 3";
      if (activeCuratedTab === "official") return "공식 인증 파이프라인";
      if (activeCuratedTab === "bookmarked") return "내가 찜한 꿀팁 목록";
      if (selectedCategory !== "all") return `${COMMUNITY_CATEGORY_LABELS[selectedCategory]} 노하우`;
      return "실전 파이프라인 목록";
    }
    if (activeCuratedTab === "top3") return cd?.feedTitles?.top3 || "Weekly Hall of Fame Top 3";
    if (activeCuratedTab === "official") return cd?.feedTitles?.official || "Official Certified Pipelines";
    if (activeCuratedTab === "bookmarked") return cd?.feedTitles?.bookmarked || "Saved Workflow Recipes";
    if (selectedCategory !== "all") {
      const catName = cd?.categories?.[selectedCategory] || COMMUNITY_CATEGORY_LABELS[selectedCategory];
      return `${catName} ${cd?.feedTitles?.categorySuffix || "Workflows"}`;
    }
    return cd?.feedTitles?.default || "Production Pipelines";
  };

  return (
    <div className="flex-1 min-w-[380px] bg-white dark:bg-[#1a1b1e] rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-xs flex flex-col overflow-hidden relative z-10 select-none">
      {/* CARD 2 Header: EXACT h-15 for 100% baseline alignment */}
      <div className="h-15 flex items-center justify-between gap-3 px-4 sm:px-5 border-b border-slate-200/70 dark:border-white/10 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-t-2xl">
        {/* Title & Item Count */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[#FF4200] shrink-0 shadow-2xs">
            <Layers className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-sm sm:text-base font-bold text-foreground tracking-tight truncate">
                {getFeedTitle()}
              </h2>
              <span className="text-[10px] font-mono font-semibold text-[#FF4200] bg-[#FF4200]/10 border border-[#FF4200]/20 px-2 py-0.5 rounded-full shrink-0">
                {presets.length} items
              </span>
            </div>
            <p className="text-[11px] font-medium text-muted-foreground truncate hidden sm:block">
              {isKo ? "원클릭으로 내 작업실에 복제하여 즉시 실행 가능" : (cd?.feedSubtitle || "Fork any workflow into your workspace with one click")}
            </p>
          </div>
        </div>
      </div>

      {/* ── Sub-Toolbar Strip (파란색 구분선 바로 아래 빨간색 영역으로 이동) ── */}
      <div className="px-4 sm:px-5 py-2.5 border-b border-slate-200/70 dark:border-white/10 bg-slate-50/60 dark:bg-white/[0.02] flex flex-wrap items-center justify-between gap-3 shrink-0">
        {/* Left: Expanded Search Input */}
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={isKo ? "노하우 제목, 키워드, 제작자 검색..." : (cd?.searchPlaceholder || "Search workflows, keywords, creators...")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl bg-white dark:bg-[#25262b] border border-slate-200/90 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:border-[#FF4200] focus:ring-1 focus:ring-[#FF4200]/20 transition-all shadow-2xs"
          />
        </div>

        {/* Right: Sort & [ Previews | Index ] Switcher */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Sort Selector */}
          <div className="flex items-center bg-slate-100 dark:bg-white/5 rounded-xl p-0.5 border border-slate-200/80 dark:border-white/10 text-xs">
            <button
              type="button"
              onClick={() => setSortBy("popular")}
              title={isKo ? "인기순 정렬" : (cd?.sortPopular || "Popular")}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                sortBy === "popular"
                  ? "bg-white dark:bg-[#25262b] text-slate-900 dark:text-white shadow-2xs font-bold"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-[#FF4200]" />
              <span>{isKo ? "인기" : (cd?.sortPopular || "Popular")}</span>
            </button>
            <button
              type="button"
              onClick={() => setSortBy("runs")}
              title={isKo ? "실행순 정렬" : (cd?.sortRuns || "Most Run")}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                sortBy === "runs"
                  ? "bg-white dark:bg-[#25262b] text-slate-900 dark:text-white shadow-2xs font-bold"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <Play className="w-3.5 h-3.5" />
              <span>{isKo ? "실행" : (cd?.sortRuns || "Most Run")}</span>
            </button>
            <button
              type="button"
              onClick={() => setSortBy("recent")}
              title={isKo ? "최신순 정렬" : (cd?.sortLatest || "Latest")}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                sortBy === "recent"
                  ? "bg-white dark:bg-[#25262b] text-slate-900 dark:text-white shadow-2xs font-bold"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>{isKo ? "최신" : (cd?.sortLatest || "Latest")}</span>
            </button>
          </div>

          {/* [ Previews | Index ] Segmented Switch Toggle (메인 인덱스 디자인 규격 1:1) */}
          <div className="relative inline-flex items-center p-0.5 bg-slate-100/90 dark:bg-white/5 rounded-xl border border-slate-200/80 dark:border-white/10 shadow-2xs">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`relative z-10 flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs transition-colors cursor-pointer select-none ${
                viewMode === "grid"
                  ? "bg-white dark:bg-[#25262b] text-[#FF4200] font-extrabold shadow-2xs border border-[#FF4200]/25"
                  : "text-slate-500 hover:text-slate-900 dark:text-slate-400 font-semibold"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Previews</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`relative z-10 flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs transition-colors cursor-pointer select-none ${
                viewMode === "list"
                  ? "bg-white dark:bg-[#25262b] text-[#FF4200] font-extrabold shadow-2xs border border-[#FF4200]/25"
                  : "text-slate-500 hover:text-slate-900 dark:text-slate-400 font-semibold"
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>Index</span>
            </button>
          </div>
        </div>
      </div>

      {/* CARD 2 Body: Scrollable Feed */}
      <div
        id="community-feed-scroll-container"
        ref={scrollContainerRef}
        className="flex-1 min-h-0 overflow-y-auto p-4 scroll-smooth"
      >
        {/* CASE 1: 주간 베스트 TOP 3 선택 시 - 중복 목록 제거하고 포디움 쇼케이스가 전체 영역을 100% 시원하게 활용 */}
        {activeCuratedTab === "top3" ? (
          <Top3PodiumShowcase />
        ) : isFiltering ? (
          /* Swiss Bento Shimmer Skeleton (CLS = 0.00) */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {Array.from({ length: 4 }).map((_, i) => (
              <CommunityCardSkeleton key={i} />
            ))}
          </div>
        ) : presets.length === 0 ? (
          <div className="h-full min-h-[360px] flex flex-col items-center justify-center p-8 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-orange-500/10 text-[#FF4200] flex items-center justify-center">
              {activeCuratedTab === "bookmarked" ? <Pin className="w-6 h-6" /> : <Inbox className="w-6 h-6" />}
            </div>
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              {activeCuratedTab === "bookmarked"
                ? (isKo ? "아직 찜한 꿀팁이 없습니다" : (cd?.emptyBookmarked || "No saved recipes yet"))
                : (isKo ? "일치하는 파이프라인이 없습니다" : (cd?.emptyDefault || "No matching pipelines found"))}
            </p>
            <p className="text-xs text-slate-400 max-w-xs">
              {activeCuratedTab === "bookmarked"
                ? (isKo ? "목록에서 핀(📌) 아이콘을 눌러 나만의 실전 꿀팁을 보관해 보세요." : (cd?.emptyBookmarkedDesc || "Click the pin icon on any pipeline to bookmark it here."))
                : (isKo ? "다른 카테고리를 선택하거나 검색어를 변경해 보세요." : (cd?.emptyDefaultDesc || "Try another category or change your search keywords."))}
            </p>
            {activeCuratedTab === "bookmarked" ? (
              <button
                type="button"
                onClick={() => setActiveCuratedTab("all")}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#FF4200] hover:bg-[#E03A00] transition-colors cursor-pointer"
              >
                {isKo ? "전체 파이프라인 둘러보기" : (cd?.browseAll || "Browse All Pipelines")}
              </button>
            ) : (
              <button
                type="button"
                onClick={openSubmitModal}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#FF4200] hover:bg-[#E03A00] transition-colors cursor-pointer"
              >
                {isKo ? "새 노하우 등록하기 (+100P)" : (cd?.submitNewBtn || "Publish New Workflow (+100P)")}
              </button>
            )}
          </div>
        ) : (
          <div className="min-h-full flex flex-col justify-between">
            {/* 상단 노하우 피드 영역 (리스트 아코디언 또는 2열 벤토 카드 그리드) */}
            <div className="flex-1">
              {viewMode === "list" ? (
                <CommunityCategoryAccordion presets={displayedPresets} allPresets={presets} />
              ) : (
                /* Grid View (2-Column) - Rich Bento Card with Node Pipeline Visualization */
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {displayedPresets.map((preset, index) => {
                    const isSelected = activePresetId === preset.id;
                    const isLiked = isPresetLikedByUser(preset.id);
                    const theme = getCategoryTheme(preset.category);

                    return (
                      <motion.div
                        key={preset.id}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.35,
                          delay: Math.min(index * 0.04, 0.24),
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        onClick={() => setActivePresetId(preset.id)}
                        className={`group relative p-4 rounded-2xl border transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer flex flex-col justify-between overflow-hidden outline-none ${
                          isSelected
                            ? "bg-white dark:bg-[#1a1b1e] border-[#FF4200]/40 shadow-[0_2px_12px_rgba(255,66,0,0.12)] ring-1 ring-[#FF4200]/25"
                            : "bg-white dark:bg-[#1a1b1e] border-slate-200/80 dark:border-white/10 shadow-2xs hover:-translate-y-0.5 hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/20 hover:shadow-[0_4px_16px_-2px_rgba(255,66,0,0.10)] active:translate-y-0 active:scale-[0.99]"
                        }`}
                      >
                        <div className="space-y-2.5">
                          {/* Header: Category Badge + Official Tag + Author */}
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                              <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border transition-transform duration-300 group-hover:scale-105 ${theme.badge}`}>
                                {theme.label}
                              </span>
                              {preset.isBoosted && (
                                <span className="inline-flex items-center gap-1 text-[9px] font-mono font-bold text-[#FF4200] bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-800/40 px-1.5 py-0.5 rounded">
                                  <Rocket className="w-2.5 h-2.5" />
                                  BOOST
                                </span>
                              )}
                              {preset.isOfficial && (
                                <span className="text-[9px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded">
                                  {isKo ? "공식 규격" : (cd?.officialBadge || "Official")}
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <span className="text-[11px] text-slate-400 font-mono truncate max-w-[100px]">
                                by {getLocalizedPost(preset, locale).authorName}
                              </span>
                              <button
                                type="button"
                                data-testid={`pin-grid-preset-${preset.id}`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleBookmark(preset.id);
                                }}
                                aria-pressed={isBookmarked(preset.id)}
                                title={isBookmarked(preset.id) ? "내가 찜한 꿀팁에서 제거" : "내가 찜한 꿀팁에 추가 (Pin)"}
                                className={cn(
                                  "p-1.5 rounded-lg transition-colors duration-200 cursor-pointer",
                                  isBookmarked(preset.id)
                                    ? "text-slate-900 dark:text-white hover:text-[#FF4200] hover:bg-orange-50/70 dark:hover:bg-orange-950/30"
                                    : "text-slate-300 dark:text-slate-600 hover:text-[#FF4200] hover:bg-orange-50/50 dark:hover:bg-white/5"
                                )}
                              >
                                <Pin className={cn("h-4 w-4", isBookmarked(preset.id) && "fill-current")} aria-hidden="true" />
                              </button>
                            </div>
                          </div>

                          {/* Title & Description (UGC Write-Once & 시드 다국어 해석) */}
                          {(() => {
                            const locPost = getLocalizedPost(preset, locale);
                            return (
                              <div>
                                <h4
                                  className={`text-xs sm:text-sm font-bold line-clamp-1 transition-colors duration-200 ${
                                    isSelected ? "text-[#FF4200]" : "text-slate-900 dark:text-white group-hover:text-[#FF4200]"
                                  }`}
                                >
                                  {locPost.title}
                                </h4>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-1 leading-relaxed">
                                  {locPost.description}
                                </p>
                              </div>
                            );
                          })()}

                          {/* Visual Node Flow Strip (노드 체이닝 가로 시각화 & 호버 시그널 펄스) */}
                          <div className="pt-1">
                            <div className="flex items-center gap-1 flex-wrap">
                              {preset.pipeline.nodes.map((node, idx) => (
                                <React.Fragment key={idx}>
                                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-50 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 text-slate-700 dark:text-slate-300 transition-all duration-300 group-hover:border-orange-500/30 group-hover:bg-orange-50/50 dark:group-hover:bg-orange-950/20">
                                    {getLocalizedStepToolName(node.toolId, node.toolNameKo || node.toolId, locale)}
                                  </span>
                                  {idx < preset.pipeline.nodes.length - 1 && (
                                    <ChevronRight className="w-2.5 h-2.5 text-slate-400 shrink-0 transition-transform duration-300 group-hover:text-[#FF4200] group-hover:translate-x-0.5" />
                                  )}
                                </React.Fragment>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Footer: Runs, Likes & Inspector Status */}
                        <div className="mt-3.5 pt-2.5 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs font-mono">
                          <div className="flex items-center gap-2.5 text-slate-400">
                            <span className="flex items-center gap-1">
                              <Play className="w-3 h-3 text-slate-400 transition-transform duration-300 group-hover:scale-110" />
                              {preset.stats.runsCount.toLocaleString()}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleLike(preset.id);
                              }}
                              className={`flex items-center gap-0.5 cursor-pointer transition-colors ${
                                isLiked ? "text-rose-500 font-bold" : "hover:text-rose-500"
                              }`}
                            >
                              <Heart className={`w-3 h-3 ${isLiked ? "fill-rose-500" : ""}`} />
                              <span>{preset.stats.likesCount}</span>
                            </button>
                          </div>

                          <div className="flex items-center gap-1.5">
                            {isSelected ? (
                              <span className="text-[10px] font-bold text-[#FF4200] bg-orange-500/10 border border-orange-500/20 px-2 py-0.5 rounded flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#FF4200] animate-pulse" />
                                {isKo ? "인스펙터 연동중" : (cd?.inspecting || "Inspecting")}
                              </span>
                            ) : (
                              <span className="text-[11px] font-medium text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors flex items-center gap-0.5">
                                {isKo ? "인스펙터 보기" : (cd?.viewInspector || "Inspect")} <ChevronRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                              </span>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 🌟 하단 숫자 페이지네이션 (1 2 3 4 5 ...) - 아이템이 모자라더라도 항상 동일한 바닥 위치(mt-auto) 유지 */}
            {totalPages > 1 && (
              <div className="pt-4 pb-1 mt-auto flex items-center justify-center gap-1.5 select-none shrink-0">
                {/* 이전 페이지 버튼 */}
                <button
                  type="button"
                  onClick={() => handlePageChange(safeCurrentPage - 1)}
                  disabled={safeCurrentPage === 1}
                  className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg border border-slate-200/80 dark:border-white/10 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-colors flex items-center gap-1 cursor-pointer shadow-2xs"
                  title={isKo ? "이전 페이지" : (cd?.prevPage || "Prev")}
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline text-[11px]">{isKo ? "이전" : (cd?.prevPage || "Prev")}</span>
                </button>

                {/* 페이지 번호 버튼들 */}
                <div className="flex items-center gap-1">
                  {paginationRange.map((p, idx) => {
                    if (p === "...") {
                      return (
                        <span
                          key={`ellipsis-${idx}`}
                          className="w-8 h-8 flex items-center justify-center text-xs font-mono text-slate-400"
                        >
                          ...
                        </span>
                      );
                    }

                    const pageNum = p as number;
                    const isActive = pageNum === safeCurrentPage;

                    return (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => handlePageChange(pageNum)}
                        className={cn(
                          "w-8 h-8 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer flex items-center justify-center",
                          isActive
                            ? "bg-[#FF4200] text-white shadow-xs scale-105"
                            : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 border border-slate-200/70 dark:border-white/10 hover:border-slate-300"
                        )}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                {/* 다음 페이지 버튼 */}
                <button
                  type="button"
                  onClick={() => handlePageChange(safeCurrentPage + 1)}
                  disabled={safeCurrentPage === totalPages}
                  className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg border border-slate-200/80 dark:border-white/10 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-colors flex items-center gap-1 cursor-pointer shadow-2xs"
                  title={isKo ? "다음 페이지" : (cd?.nextPage || "Next")}
                >
                  <span className="hidden sm:inline text-[11px]">{isKo ? "다음" : (cd?.nextPage || "Next")}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
