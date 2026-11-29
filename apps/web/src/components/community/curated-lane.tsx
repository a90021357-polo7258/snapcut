/**
 * SNAP CUT C2C 크리에이터 광장 · 테마형 가로 큐레이션 레인
 * ---------------------------------------------------------------------------
 * 디자인 헌법: Swiss White Bento (#FFFFFF, 1px Slate-200, 8pt Grid, #FF4200 <= 4%)
 * ---------------------------------------------------------------------------
 */

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { PresetCard } from "./preset-card";
import { useCommunityStore } from "@/stores/community-store";
import type { CommunityCategory, PresetPost } from "@/types/community";

interface CuratedLaneProps {
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  presets: PresetPost[];
  categoryKey?: CommunityCategory;
}

export function CuratedLane({
  title,
  subtitle,
  icon: Icon,
  presets,
  categoryKey,
}: CuratedLaneProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const setCategory = useCommunityStore((s) => s.setCategory);

  if (!presets || presets.length === 0) return null;

  const handleScroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const distance = 360;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <div className="space-y-3">
      {/* Lane Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-orange-500/10 text-[#FF4200] border border-orange-500/20 flex items-center justify-center">
            <Icon className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <span>{title}</span>
              <span className="text-[10px] font-mono font-bold text-slate-400">
                ({presets.length})
              </span>
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {categoryKey && (
            <button
              type="button"
              onClick={() => setCategory(categoryKey)}
              className="text-xs font-semibold text-slate-500 hover:text-[#FF4200] transition-colors flex items-center gap-0.5 mr-2 cursor-pointer"
            >
              <span>전체보기</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          )}

          {/* Left/Right Scroll Arrows */}
          <button
            type="button"
            onClick={() => handleScroll("left")}
            aria-label="Previous presets"
            className="w-7 h-7 rounded-lg bg-white dark:bg-white/5 border border-slate-200/90 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer shadow-2xs"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => handleScroll("right")}
            aria-label="Next presets"
            className="w-7 h-7 rounded-lg bg-white dark:bg-white/5 border border-slate-200/90 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer shadow-2xs"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Horizontal Scroll Track */}
      <div
        ref={scrollRef}
        className="flex items-stretch gap-4 overflow-x-auto no-scrollbar scroll-smooth pb-2 pt-1 -mx-1 px-1"
      >
        {presets.map((preset) => (
          <div
            key={preset.id}
            className="w-[280px] sm:w-[320px] md:w-[350px] shrink-0 flex flex-col"
          >
            <PresetCard preset={preset} />
          </div>
        ))}
      </div>
    </div>
  );
}
