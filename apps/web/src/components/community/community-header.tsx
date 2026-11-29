/**
 * SNAP CUT C2C 크리에이터 광장 · 헤더 & 필터 바
 * ---------------------------------------------------------------------------
 * 디자인 헌법: Swiss White Bento (#FFFFFF, 1px Slate-200, 8pt Grid, #FF4200 <= 4%)
 * ---------------------------------------------------------------------------
 */

import React from "react";
import { useNavigate } from "react-router-dom";
import { Search, Sparkles, Coins, Plus, Filter, Flame, Clock, Play, LayoutGrid, List } from "lucide-react";
import { useCommunityStore, type CommunitySortBy } from "@/stores/community-store";
import { useWalletStore } from "@/stores/wallet-store";
import type { CommunityCategory } from "@/types/community";
import { COMMUNITY_CATEGORY_LABELS } from "@/types/community";

const CATEGORIES: CommunityCategory[] = ["all", "ecommerce", "video", "document", "design", "batch"];

export function CommunityHeader() {
  const navigate = useNavigate();
  const {
    selectedCategory,
    setCategory,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    viewMode,
    setViewMode,
    openSubmitModal,
  } = useCommunityStore();

  const points = useWalletStore((s) => s.points);
  const royaltyEarned = useWalletStore((s) => s.royaltyEarned);
  const isAdFree = useWalletStore((s) => s.isAdFreeActive());
  const adFreeRemaining = useWalletStore((s) => s.getFormattedTimeRemaining());
  const isVip = useWalletStore((s) => s.isVipActive());

  return (
    <div className="space-y-4">
      {/* Top Banner & Wallet Quick Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-[#1a1b1e] p-6 rounded-2xl border border-slate-200/90 dark:border-white/10 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#FF4200] bg-orange-500/10 border border-orange-500/20 px-2.5 py-0.5 rounded-full">
              C2C CREATOR PLAZA
            </span>
            <span className="text-xs text-slate-400">|</span>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              실전 미디어 가공 파이프라인 마켓플레이스
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight mt-1.5">
            크리에이터 광장 <span className="text-[#FF4200]">HOT</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            검증된 셀러와 크리에이터의 작업 노하우를 클릭 한 번으로 내 작업실에 복제(`Fork & Run`)하세요.
          </p>
        </div>

        {/* Action Buttons: Wallet Badge & Share Pipeline */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Creator Wallet Badge Button */}
          <button
            type="button"
            onClick={() => navigate("/wallet")}
            title="크리에이터 리워드 지갑 및 스토어 바로가기"
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200/90 dark:border-amber-800/60 hover:bg-amber-100/90 dark:hover:bg-amber-900/50 transition-all shadow-2xs cursor-pointer group"
          >
            <Coins className="w-4 h-4 text-amber-500 fill-amber-500 group-hover:scale-110 transition-transform" />
            <div className="flex items-center gap-1.5">
              <span>{points.toLocaleString()} P</span>
              {(royaltyEarned ?? 0) > 0 && (
                <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-1 rounded">
                  +{royaltyEarned}P
                </span>
              )}
            </div>
            {isAdFree ? (
              <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-amber-500 text-white flex items-center gap-1">
                <span>무광고</span>
                {adFreeRemaining && (
                  <span className="font-mono text-[9px] opacity-90 hidden sm:inline">
                    {adFreeRemaining.split(" ")[0]}
                  </span>
                )}
              </span>
            ) : isVip ? (
              <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-purple-600 text-white">
                VIP
              </span>
            ) : null}
          </button>

          {/* Submit New Preset CTA */}
          <button
            type="button"
            onClick={openSubmitModal}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 transition-colors shadow-2xs cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>노하우 공유</span>
            <span className="text-[10px] font-bold text-orange-400 dark:text-[#FF4200] ml-0.5">
              +100P
            </span>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 bg-white dark:bg-[#1a1b1e] p-3.5 sm:p-4 rounded-2xl border border-slate-200/90 dark:border-white/10 shadow-xs">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#FF4200] text-white shadow-xs"
                    : "bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10"
                }`}
              >
                {COMMUNITY_CATEGORY_LABELS[cat]}
              </button>
            );
          })}
        </div>

        {/* Search & Sort */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="프리셋, 태그, 제작자 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-slate-100/80 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:border-[#FF4200] transition-colors"
            />
          </div>

          {/* Sort Selector */}
          <div className="flex items-center bg-slate-100 dark:bg-white/5 rounded-xl p-0.5 border border-slate-200/80 dark:border-white/10">
            <button
              type="button"
              onClick={() => setSortBy("popular")}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer flex items-center gap-1 ${
                sortBy === "popular"
                  ? "bg-white dark:bg-[#25262b] text-slate-900 dark:text-white shadow-2xs font-bold"
                  : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-200"
              }`}
            >
              <Flame className="w-3 h-3 text-[#FF4200]" />
              인기순
            </button>
            <button
              type="button"
              onClick={() => setSortBy("runs")}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer flex items-center gap-1 ${
                sortBy === "runs"
                  ? "bg-white dark:bg-[#25262b] text-slate-900 dark:text-white shadow-2xs font-bold"
                  : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-200"
              }`}
            >
              <Play className="w-3 h-3" />
              실행순
            </button>
            <button
              type="button"
              onClick={() => setSortBy("recent")}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer flex items-center gap-1 ${
                sortBy === "recent"
                  ? "bg-white dark:bg-[#25262b] text-slate-900 dark:text-white shadow-2xs font-bold"
                  : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-200"
              }`}
            >
              <Clock className="w-3 h-3" />
              최신순
            </button>
          </div>

          {/* View Mode Toggle: Grid vs List */}
          <div className="flex items-center bg-slate-100 dark:bg-white/5 rounded-xl p-0.5 border border-slate-200/80 dark:border-white/10 shrink-0">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              title="갤러리 카드 뷰"
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === "grid"
                  ? "bg-white dark:bg-[#25262b] text-slate-900 dark:text-white shadow-2xs"
                  : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              title="컴팩트 리스트 뷰"
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === "list"
                  ? "bg-white dark:bg-[#25262b] text-slate-900 dark:text-white shadow-2xs"
                  : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              }`}
            >
              <List className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
