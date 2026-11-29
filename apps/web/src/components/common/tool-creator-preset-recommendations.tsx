/**
 * SNAP CUT Swiss Minimalist Creator Preset Recommendation Dock
 * ---------------------------------------------------------------------------
 * 도구 변환 완료(ReviewPanel) 직후, 해당 도구와 직결되는
 * 크리에이터 추천 파이프라인 2종을 원클릭 복제(Fork & Run)할 수 있도록 안내하는
 * C2C 바이럴 플라이휠 체이닝 덱입니다.
 * ---------------------------------------------------------------------------
 */

import { ArrowRight, Workflow, Users } from "lucide-react";
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "@/contexts/i18n-context";
import { getLocalizedPost, isKoreanLocale } from "@/lib/community/community-i18n";
import { executeForkAndRun } from "@/lib/community/fork-engine";
import { getRecommendedPresetsForTool } from "@/lib/community/seed-loader";
import type { PresetPost } from "@/types/community";

export interface ToolCreatorPresetRecommendationsProps {
  toolId: string;
}

export function ToolCreatorPresetRecommendations({
  toolId,
}: ToolCreatorPresetRecommendationsProps) {
  const navigate = useNavigate();
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  const presets = useMemo(() => getRecommendedPresetsForTool(toolId, 2), [toolId]);

  if (!presets || presets.length === 0) return null;

  return (
    <div
      data-creator-preset-dock
      className="w-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-xl p-3 shadow-2xs space-y-2.5 select-none"
    >
      {/* 1. Header: Monospace Micro Badge + Title + Community Link */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <Workflow className="w-3.5 h-3.5 text-slate-700 dark:text-slate-300 shrink-0" strokeWidth={1.8} />
          <span className="font-mono text-[10px] font-extrabold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
            CREATOR PIPELINE
          </span>
          <span className="text-[11px] font-bold text-slate-900 dark:text-slate-100 truncate">
            {isKo ? "추천 자동화 노드" : "Recommended Pipelines"}
          </span>
        </div>
        <button
          type="button"
          onClick={() => navigate("/community")}
          className="text-[10px] font-mono font-medium text-slate-400 hover:text-[#FF4200] dark:hover:text-[#FF5500] transition-colors shrink-0 cursor-pointer"
        >
          {isKo ? "광장 전체 ↗" : "Explore Plaza ↗"}
        </button>
      </div>

      {/* 2. Compact 2-Item Preset Deck */}
      <div className="grid grid-cols-1 gap-2">
        {presets.map((preset: PresetPost) => {
          const stepCount = preset.pipeline?.nodes?.length || preset.pipeline?.totalSteps || 3;
          const localized = getLocalizedPost(preset, locale);
          const authorName = localized.authorName || preset.author?.name || (isKo ? "공식 큐레이터" : "Official Curator");

          return (
            <div
              key={preset.id}
              className="p-2.5 rounded-lg bg-slate-50/80 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 hover:border-orange-200 dark:hover:border-orange-900/40 transition-all flex items-center justify-between gap-3 group"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-600">
                    {isKo ? `${stepCount}단계` : `${stepCount} steps`}
                  </span>
                  <span className="text-[10px] text-slate-400 dark:text-slate-500 truncate flex items-center gap-1">
                    <Users className="w-2.5 h-2.5" />
                    {authorName}
                  </span>
                </div>
                <h5 className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate group-hover:text-[#FF4200] dark:group-hover:text-[#FF5500] transition-colors">
                  {localized.title}
                </h5>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5 font-normal">
                  {localized.description}
                </p>
              </div>

              {/* Fork & Run Action Button */}
              <button
                type="button"
                onClick={() => executeForkAndRun(preset, navigate)}
                className="shrink-0 py-1.5 px-2.5 rounded-md bg-white dark:bg-slate-700 hover:bg-[#FF4200] hover:text-white dark:hover:bg-[#FF4200] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600 hover:border-[#FF4200] text-[11px] font-bold flex items-center gap-1 transition-all cursor-pointer shadow-2xs group/btn"
                title={isKo ? "이 노드 조합을 내 작업실로 원클릭 복제합니다" : "Fork this pipeline into your workspace in 1 click"}
              >
                <span>{isKo ? "복제" : "Fork"}</span>
                <ArrowRight className="w-3 h-3 text-slate-400 group-hover/btn:text-white group-hover/btn:translate-x-0.5 transition-all" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

