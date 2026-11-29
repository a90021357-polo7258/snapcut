/**
 * SNAP CUT C2C 크리에이터 광장 · 컴팩트 리스트 뷰 행 컴포넌트
 * ---------------------------------------------------------------------------
 * 디자인 헌법: Swiss White Bento (#FFFFFF, 1px Slate-200, 8pt Grid, #FF4200 <= 4%)
 * ---------------------------------------------------------------------------
 */

import React from "react";
import { motion } from "framer-motion";
import { Heart, Pin, Play, ChevronRight, GitFork } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { executeForkAndRun } from "@/lib/community/fork-engine";
import { isPresetLikedByUser } from "@/lib/community/seed-loader";
import { useCommunityStore } from "@/stores/community-store";
import type { PresetPost } from "@/types/community";
import { COMMUNITY_CATEGORY_LABELS } from "@/types/community";
import { cn } from "@/lib/utils";

interface PresetListRowProps {
  preset: PresetPost;
  index: number;
}

export function PresetListRow({ preset, index }: PresetListRowProps) {
  const navigate = useNavigate();
  const openDetailModal = useCommunityStore((s) => s.openDetailModal);
  const toggleLike = useCommunityStore((s) => s.toggleLike);
  const toggleBookmark = useCommunityStore((s) => s.toggleBookmark);
  const isBookmarked = useCommunityStore((s) => s.isBookmarked);
  const isLiked = isPresetLikedByUser(preset.id);

  const handleFork = (e: React.MouseEvent) => {
    e.stopPropagation();
    executeForkAndRun(preset, navigate);
  };

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleLike(preset.id);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.15, delay: Math.min(index * 0.03, 0.3) }}
      onClick={() => openDetailModal(preset)}
      className="group bg-white dark:bg-[#1a1b1e] hover:bg-slate-50/80 dark:hover:bg-white/[0.04] p-3 sm:p-4 rounded-xl border border-slate-200/90 dark:border-white/10 shadow-2xs hover:border-[#FF4200]/40 transition-all flex flex-col md:flex-row md:items-center justify-between gap-3 cursor-pointer"
    >
      {/* Col 1: Index + Category + Title & Description */}
      <div className="flex items-start md:items-center gap-3 min-w-0 flex-1">
        <span className="text-xs font-mono font-bold text-slate-400 w-6 shrink-0 text-center">
          #{index + 1}
        </span>

        <span className="w-[88px] text-[10px] font-bold tracking-tight text-[#FF4200] bg-orange-500/10 border border-orange-500/20 py-0.5 rounded-md shrink-0 inline-flex items-center justify-center text-center">
          {COMMUNITY_CATEGORY_LABELS[preset.category] || preset.category}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#FF4200] transition-colors truncate">
              {preset.title}
            </h4>
            {preset.isOfficial && (
              <span className="w-[46px] text-[9px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 py-0.5 rounded shrink-0 inline-flex items-center justify-center text-center">
                공식
              </span>
            )}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
            {preset.description}
          </p>
        </div>
      </div>

      {/* Col 2: Pipeline Nodes Minimal Strip */}
      <div className="hidden lg:flex items-center gap-1 shrink-0 px-3 py-1 bg-slate-50 dark:bg-white/5 rounded-lg border border-slate-200/60 dark:border-white/5 max-w-[280px]">
        {preset.pipeline.nodes.map((node, idx) => (
          <React.Fragment key={idx}>
            <span className="text-[10px] font-mono text-slate-600 dark:text-slate-300 truncate max-w-[70px]">
              {node.toolNameKo || node.toolId}
            </span>
            {idx < preset.pipeline.nodes.length - 1 && (
              <ChevronRight className="w-2.5 h-2.5 text-slate-300 dark:text-slate-600 shrink-0" />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Col 3: Author + Stats + Actions */}
      <div className="flex items-center justify-between md:justify-end gap-3 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-white/5">
        <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
          <span className="font-medium truncate max-w-[80px]">{preset.author.name}</span>
          <span className="flex items-center gap-1 font-mono text-[11px]">
            <Play className="w-3 h-3 text-slate-400" />
            {preset.stats.runsCount.toLocaleString()}
          </span>
          <button
            type="button"
            onClick={handleLike}
            className={`flex items-center gap-1 font-mono text-[11px] transition-colors cursor-pointer ${
              isLiked ? "text-rose-500 font-bold" : "hover:text-rose-500"
            }`}
          >
            <Heart className={`w-3 h-3 ${isLiked ? "fill-rose-500" : ""}`} />
            {preset.stats.likesCount.toLocaleString()}
          </button>
          <button
            type="button"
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

        <button
          type="button"
          onClick={handleFork}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-[#FF4200] hover:bg-[#E03A00] transition-colors shadow-2xs cursor-pointer shrink-0"
        >
          <GitFork className="w-3.5 h-3.5" />
          <span>Fork & Run</span>
        </button>
      </div>
    </motion.div>
  );
}
