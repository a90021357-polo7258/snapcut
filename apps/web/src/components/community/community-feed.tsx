/**
 * SNAP CUT C2C 크리에이터 광장 · 테마형 큐레이션 & 하이브리드 아카이브 피드
 * ---------------------------------------------------------------------------
 * 디자인 헌법: Swiss White Bento (#FFFFFF, 1px Slate-200, 8pt Grid, #FF4200 <= 4%)
 * ---------------------------------------------------------------------------
 */

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Flame,
  ShoppingBag,
  Video,
  Inbox,
  Plus,
  Sparkles,
  ChevronDown,
  Layers,
  CheckCircle2,
} from "lucide-react";
import { PresetCard } from "./preset-card";
import { PresetListRow } from "./preset-list-row";
import { HallOfFame } from "./hall-of-fame";
import { CuratedLane } from "./curated-lane";
import { useCommunityStore } from "@/stores/community-store";
import { COMMUNITY_CATEGORY_LABELS } from "@/types/community";

export function CommunityFeed() {
  const presets = useCommunityStore((s) => s.presets);
  const selectedCategory = useCommunityStore((s) => s.selectedCategory);
  const searchQuery = useCommunityStore((s) => s.searchQuery);
  const viewMode = useCommunityStore((s) => s.viewMode);
  const visibleCount = useCommunityStore((s) => s.visibleCount);
  const loadMore = useCommunityStore((s) => s.loadMore);
  const openSubmitModal = useCommunityStore((s) => s.openSubmitModal);
  const getFilteredPresets = useCommunityStore((s) => s.getFilteredPresets);

  const filteredPresets = getFilteredPresets();
  const isBrowsingHome = selectedCategory === "all" && searchQuery.trim() === "";

  // 1) 테마별 데이터 큐레이션 (홈 모드 전용)
  const topWeekly = React.useMemo(() => {
    return [...presets]
      .sort(
        (a, b) =>
          b.stats.runsCount * 2 +
          b.stats.likesCount -
          (a.stats.runsCount * 2 + a.stats.likesCount),
      )
      .slice(0, 3);
  }, [presets]);

  const trendingNow = React.useMemo(() => {
    return [...presets].sort((a, b) => b.stats.likesCount - a.stats.likesCount);
  }, [presets]);

  const ecommercePresets = React.useMemo(() => {
    return presets.filter((p) => p.category === "ecommerce");
  }, [presets]);

  const videoPresets = React.useMemo(() => {
    return presets.filter((p) => p.category === "video");
  }, [presets]);

  // 2) 아카이브에 표시될 프리셋 (페이징 적용)
  const displayedPresets = filteredPresets.slice(0, visibleCount);
  const hasMore = filteredPresets.length > visibleCount;
  const remainingCount = Math.max(0, filteredPresets.length - visibleCount);

  if (filteredPresets.length === 0) {
    return (
      <div className="bg-white dark:bg-[#1a1b1e] rounded-2xl border border-slate-200/90 dark:border-white/10 p-12 text-center space-y-4 shadow-xs">
        <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 text-[#FF4200] flex items-center justify-center mx-auto">
          <Inbox className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            일치하는 프리셋이 없습니다
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
            검색어를 변경하거나 다른 카테고리를 선택해 보세요. 나만의 유용한 파이프라인 노하우를 직접 등록하고 100P를 받을 수도 있습니다!
          </p>
        </div>
        <button
          type="button"
          onClick={openSubmitModal}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#FF4200] hover:bg-[#E03A00] transition-colors shadow-xs cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>첫 번째 노하우 등록하기 (+100P)</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* ──────────────────────────────────────────────────────────── */}
      {/* SECTION 1: 주간 명예의 전당 (Top 3) - 전체보기 홈일 때만 노출  */}
      {/* ──────────────────────────────────────────────────────────── */}
      {isBrowsingHome && (
        <section>
          <HallOfFame topPresets={topWeekly} />
        </section>
      )}

      {/* ──────────────────────────────────────────────────────────── */}
      {/* SECTION 2: 테마별 가로 큐레이션 레인 (홈일 때만 노출)            */}
      {/* ──────────────────────────────────────────────────────────── */}
      {isBrowsingHome && (
        <section className="space-y-8">
          {/* 레인 1: 🔥 실시간 급상승 꿀팁 */}
          <CuratedLane
            title="실시간 급상승 인기 꿀팁"
            subtitle="지금 크리에이터들에게 가장 뜨거운 반응을 얻고 있는 파이프라인"
            icon={Flame}
            presets={trendingNow}
          />

          {/* 레인 2: 🛍️ 스마트스토어 & 이커머스 셀러 필수 */}
          {ecommercePresets.length > 0 && (
            <CuratedLane
              title="이커머스 & 쇼핑몰 셀러 필수 파이프라인"
              subtitle="상품 상세페이지 제작, 대량 누끼, 정사각 리사이즈 올인원"
              icon={ShoppingBag}
              presets={ecommercePresets}
              categoryKey="ecommerce"
            />
          )}

          {/* 레인 3: 🎬 쇼츠 & 릴스 바이럴 파이프라인 */}
          {videoPresets.length > 0 && (
            <CuratedLane
              title="숏폼 & 릴스 바이럴 파이프라인"
              subtitle="9:16 비디오 변환, 자막 마스크, 음원 추출 고속 체이닝"
              icon={Video}
              presets={videoPresets}
              categoryKey="video"
            />
          )}
        </section>
      )}

      {/* ──────────────────────────────────────────────────────────── */}
      {/* SECTION 3: 전체 꿀팁 아카이브 (Bento Grid ↔ Compact List)      */}
      {/* ──────────────────────────────────────────────────────────── */}
      <section className="space-y-4 pt-2">
        {/* Archive Section Header */}
        <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-900 flex items-center justify-center">
              <Layers className="w-3.5 h-3.5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
                <span>
                  {isBrowsingHome
                    ? "전체 꿀팁 아카이브"
                    : `${COMMUNITY_CATEGORY_LABELS[selectedCategory]} 노하우`}
                </span>
                <span className="text-xs font-mono font-bold text-slate-400">
                  ({filteredPresets.length}개)
                </span>
              </h3>
            </div>
          </div>

          <div className="text-[11px] font-mono text-slate-400">
            {displayedPresets.length} / {filteredPresets.length} 노출 중
          </div>
        </div>

        {/* Dynamic View: Grid vs List */}
        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <AnimatePresence>
              {displayedPresets.map((preset) => (
                <PresetCard key={preset.id} preset={preset} />
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="space-y-2">
            <AnimatePresence>
              {displayedPresets.map((preset, idx) => (
                <PresetListRow key={preset.id} preset={preset} index={idx} />
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Pagination: Load More Button or Finished Marker */}
        <div className="pt-4 text-center">
          {hasMore ? (
            <button
              type="button"
              onClick={loadMore}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold bg-white dark:bg-[#1a1b1e] hover:bg-slate-50 dark:hover:bg-white/5 text-slate-800 dark:text-slate-200 border border-slate-200/90 dark:border-white/10 shadow-xs hover:border-[#FF4200]/50 transition-all cursor-pointer group"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FF4200] group-hover:rotate-12 transition-transform" />
              <span>꿀팁 6개 더 불러오기</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-orange-500/10 text-[#FF4200]">
                남은 꿀팁 {remainingCount}개
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:translate-y-0.5 transition-transform" />
            </button>
          ) : (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium text-slate-400 bg-slate-50 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>모든 노하우를 확인했습니다. 나만의 노하우를 공유해보세요!</span>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
