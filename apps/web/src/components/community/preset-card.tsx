/**
 * SNAP CUT C2C 크리에이터 광장 · Swiss White Bento 프리셋 카드
 * ---------------------------------------------------------------------------
 * 디자인 헌법: Swiss White Bento (#FFFFFF, 1px Slate-200, 8pt Grid, #FF4200 <= 4%)
 * ---------------------------------------------------------------------------
 */

import React from "react";
import { motion } from "framer-motion";
import { Heart, Pin, Play, ChevronRight, Sparkles, Check, Share2, Layers } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { executeForkAndRun } from "@/lib/community/fork-engine";
import { isPresetLikedByUser } from "@/lib/community/seed-loader";
import { useCommunityStore } from "@/stores/community-store";
import type { PresetPost } from "@/types/community";
import { COMMUNITY_CATEGORY_LABELS } from "@/types/community";
import { cn } from "@/lib/utils";

interface PresetCardProps {
  preset: PresetPost;
}

export function PresetCard({ preset }: PresetCardProps) {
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
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      onClick={() => openDetailModal(preset)}
      className="group relative bg-white dark:bg-[#1a1b1e] rounded-2xl border border-slate-200/90 dark:border-white/10 shadow-xs hover:shadow-xl hover:border-[#FF4200]/40 transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer"
    >
      <div>
        {/* Card Header: Category Badge & Author */}
        <div className="p-4 sm:p-5 pb-3 flex items-center justify-between border-b border-slate-100 dark:border-white/5">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF4200] bg-orange-500/10 border border-orange-500/20 px-2 py-0.5 rounded-md">
              {COMMUNITY_CATEGORY_LABELS[preset.category] || preset.category}
            </span>
            {preset.isOfficial && (
              <span className="text-[9px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded">
                공식 규격
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-medium truncate max-w-[100px]">{preset.author.name}</span>
            {preset.author.badge && (
              <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300">
                {preset.author.badge}
              </span>
            )}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleBookmark(preset.id);
              }}
              aria-pressed={isBookmarked(preset.id)}
              title={isBookmarked(preset.id) ? "내가 찜한 꿀팁에서 제거" : "내가 찜한 꿀팁에 추가 (Pin)"}
              className={cn(
                "p-1.5 rounded-lg transition-colors duration-200 cursor-pointer ml-1",
                isBookmarked(preset.id)
                  ? "text-slate-900 dark:text-white hover:text-[#FF4200] hover:bg-orange-50/70 dark:hover:bg-orange-950/30"
                  : "text-slate-300 dark:text-slate-600 hover:text-[#FF4200] hover:bg-orange-50/50 dark:hover:bg-white/5"
              )}
            >
              <Pin className={cn("h-4 w-4", isBookmarked(preset.id) && "fill-current")} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Card Body: Title & Description */}
        <div className="p-4 sm:p-5 pt-3.5 space-y-2">
          <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white group-hover:text-[#FF4200] transition-colors line-clamp-1">
            {preset.title}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
            {preset.description}
          </p>

          {/* Node Flow Strip */}
          <div className="pt-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              {preset.pipeline.nodes.map((node, idx) => (
                <React.Fragment key={idx}>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/10">
                    {node.toolNameKo || node.toolId}
                  </span>
                  {idx < preset.pipeline.nodes.length - 1 && (
                    <ChevronRight className="w-3 h-3 text-slate-300 dark:text-slate-600 shrink-0" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Card Footer: Stats & Fork CTA */}
      <div className="p-4 sm:p-5 pt-3 border-t border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-white/[0.01] flex items-center justify-between">
        {/* Runs & Likes Stats */}
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <button
            type="button"
            onClick={handleLike}
            className={`flex items-center gap-1 hover:text-rose-500 transition-colors cursor-pointer ${
              isLiked ? "text-rose-500 font-semibold" : ""
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isLiked ? "fill-rose-500" : ""}`} />
            <span>{preset.stats.likesCount}</span>
          </button>
          <span className="flex items-center gap-1">
            <Play className="w-3.5 h-3.5" />
            <span>{preset.stats.runsCount.toLocaleString()}회</span>
          </span>
        </div>

        {/* Primary Action Button: Fork & Run */}
        <button
          type="button"
          onClick={handleFork}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-[#FF4200] hover:bg-[#E03A00] transition-colors shadow-2xs shadow-orange-500/20 cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>내 작업실로 복제</span>
        </button>
      </div>
    </motion.div>
  );
}
