/**
 * SNAP CUT C2C 크리에이터 광장 · 주간 명예의 전당 (Top 3)
 * ---------------------------------------------------------------------------
 * 디자인 헌법: Swiss White Bento (#FFFFFF, 1px Slate-200, 8pt Grid, #FF4200 <= 4%)
 * ---------------------------------------------------------------------------
 */

import React from "react";
import { motion } from "framer-motion";
import { Crown, Flame, Trophy, Play, Heart, GitFork, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { executeForkAndRun } from "@/lib/community/fork-engine";
import { useCommunityStore } from "@/stores/community-store";
import type { PresetPost } from "@/types/community";
import { COMMUNITY_CATEGORY_LABELS } from "@/types/community";

interface HallOfFameProps {
  topPresets: PresetPost[];
}

export function HallOfFame({ topPresets }: HallOfFameProps) {
  const navigate = useNavigate();
  const openDetailModal = useCommunityStore((s) => s.openDetailModal);

  if (topPresets.length < 3) return null;

  const [first, second, third] = topPresets;

  return (
    <div className="space-y-3.5">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-amber-500/10 text-amber-500 border border-amber-500/20 flex items-center justify-center">
            <Trophy className="w-3.5 h-3.5" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-1.5">
              <span>주간 명예의 전당</span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                TOP 3
              </span>
            </h2>
          </div>
        </div>
        <p className="text-[11px] text-slate-400 font-medium hidden sm:block">
          이번 주 크리에이터들이 가장 많이 복제하고 검증한 실전 파이프라인
        </p>
      </div>

      {/* 3-Col Bento Layout: Rank 1 (Wide Highlight) + Rank 2 & 3 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Rank 1: King Card (Gold Accent) */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          onClick={() => openDetailModal(first)}
          className="lg:col-span-2 relative bg-gradient-to-br from-amber-50/60 via-white to-orange-50/40 dark:from-amber-950/20 dark:via-[#1a1b1e] dark:to-orange-950/10 rounded-2xl border-2 border-amber-300/80 dark:border-amber-600/40 p-5 sm:p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer overflow-hidden group"
        >
          {/* Subtle Ambient Glow */}
          <div className="absolute -top-12 -right-12 w-40 h-40 bg-amber-400/15 rounded-full blur-2xl pointer-events-none" />

          <div>
            {/* Top Bar: Rank 1 Badge & Author */}
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-black bg-amber-500 text-white shadow-2xs">
                  <Crown className="w-3.5 h-3.5" />
                  <span>주간 1위 BEST</span>
                </span>
                <span className="text-[10px] font-bold text-[#FF4200] bg-orange-500/10 border border-orange-500/20 px-2 py-0.5 rounded-md">
                  {COMMUNITY_CATEGORY_LABELS[first.category] || first.category}
                </span>
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                by <span className="font-bold text-slate-800 dark:text-slate-200">{first.author.name}</span>
              </div>
            </div>

            {/* Title & Description */}
            <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white group-hover:text-[#FF4200] transition-colors line-clamp-1">
              {first.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 line-clamp-2 leading-relaxed">
              {first.description}
            </p>

            {/* Pipeline Strip */}
            <div className="mt-4 flex items-center gap-1.5 flex-wrap">
              {first.pipeline.nodes.map((node, idx) => (
                <React.Fragment key={idx}>
                  <span className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-lg bg-white dark:bg-white/10 text-slate-800 dark:text-slate-200 border border-slate-200/90 dark:border-white/10 shadow-2xs">
                    {node.toolNameKo || node.toolId}
                  </span>
                  {idx < first.pipeline.nodes.length - 1 && (
                    <ChevronRight className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Footer Stats & Fork CTA */}
          <div className="mt-5 pt-4 border-t border-amber-200/60 dark:border-amber-800/30 flex items-center justify-between">
            <div className="flex items-center gap-4 text-xs font-mono text-slate-600 dark:text-slate-300">
              <span className="flex items-center gap-1.5">
                <Play className="w-3.5 h-3.5 text-amber-500" />
                <strong className="text-slate-900 dark:text-white">{first.stats.runsCount.toLocaleString()}</strong>회 실행
              </span>
              <span className="flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                <strong className="text-slate-900 dark:text-white">{first.stats.likesCount.toLocaleString()}</strong>
              </span>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                executeForkAndRun(first, navigate);
              }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#FF4200] hover:bg-[#E03A00] transition-colors shadow-xs cursor-pointer"
            >
              <GitFork className="w-3.5 h-3.5" />
              <span>원클릭 복제 실행</span>
            </button>
          </div>
        </motion.div>

        {/* Column 2: Rank 2 & 3 Compact Stack */}
        <div className="flex flex-col gap-4">
          {/* Rank 2 (Silver) */}
          <motion.div
            whileHover={{ y: -2 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            onClick={() => openDetailModal(second)}
            className="flex-1 bg-white dark:bg-[#1a1b1e] rounded-2xl border border-slate-200/90 dark:border-white/10 p-4 shadow-2xs hover:shadow-lg hover:border-slate-400/60 transition-all flex flex-col justify-between cursor-pointer group"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200">
                  🥈 2위
                </span>
                <span className="text-[10px] text-slate-400 font-mono truncate max-w-[100px]">
                  by {second.author.name}
                </span>
              </div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#FF4200] transition-colors line-clamp-1">
                {second.title}
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-1">
                {second.description}
              </p>
            </div>
            <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs">
              <span className="font-mono text-[11px] text-slate-500">
                {second.stats.runsCount.toLocaleString()}회 복제
              </span>
              <span className="text-xs font-bold text-[#FF4200] group-hover:underline flex items-center gap-0.5">
                복제하기 <ChevronRight className="w-3 h-3" />
              </span>
            </div>
          </motion.div>

          {/* Rank 3 (Bronze) */}
          <motion.div
            whileHover={{ y: -2 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            onClick={() => openDetailModal(third)}
            className="flex-1 bg-white dark:bg-[#1a1b1e] rounded-2xl border border-slate-200/90 dark:border-white/10 p-4 shadow-2xs hover:shadow-lg hover:border-orange-300/60 transition-all flex flex-col justify-between cursor-pointer group"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-orange-100 dark:bg-orange-950/40 text-orange-800 dark:text-orange-300">
                  🥉 3위
                </span>
                <span className="text-[10px] text-slate-400 font-mono truncate max-w-[100px]">
                  by {third.author.name}
                </span>
              </div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#FF4200] transition-colors line-clamp-1">
                {third.title}
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-1">
                {third.description}
              </p>
            </div>
            <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs">
              <span className="font-mono text-[11px] text-slate-500">
                {third.stats.runsCount.toLocaleString()}회 복제
              </span>
              <span className="text-xs font-bold text-[#FF4200] group-hover:underline flex items-center gap-0.5">
                복제하기 <ChevronRight className="w-3 h-3" />
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
