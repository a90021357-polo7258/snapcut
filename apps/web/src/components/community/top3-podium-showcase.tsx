/**
 * SNAP CUT C2C 크리에이터 광장 · [주간 챔피언 TOP 3 명예의 전당]
 * ---------------------------------------------------------------------------
 * 디자인 헌법: Swiss White Bento (#FFFFFF, 1px Slate-200, 8pt Grid, #FF4200 <= 4%)
 * 레이아웃 구조: [상단 1위 챔피언 대형 와이드] + [하단 2위/3위 2열 벤토]
 * ---------------------------------------------------------------------------
 */

import React from "react";
import { motion } from "framer-motion";
import {
  Crown,
  Medal,
  Play,
  Heart,
  GitFork,
  ChevronRight,
  ShieldCheck,
  Flame,
  Coins,
  Sparkles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { executeForkAndRun } from "@/lib/community/fork-engine";
import { useCommunityStore } from "@/stores/community-store";
import { COMMUNITY_CATEGORY_LABELS } from "@/types/community";
import type { PresetPost } from "@/types/community";
import { getCategoryTheme } from "@/lib/community/theme-tokens";
import { ScrubbingTextFill } from "@/components/tools/eeat/motion/ScrubbingTextFill";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import {
  getLocalizedPost,
  getLocalizedStepToolName,
  isKoreanLocale,
} from "@/lib/community/community-i18n";

export function Top3PodiumShowcase() {
  const navigate = useNavigate();
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  const cd = useCommonDict().community;
  const presets = useCommunityStore((s) => s.presets);
  const activePresetId = useCommunityStore((s) => s.activePresetId);
  const setActivePresetId = useCommunityStore((s) => s.setActivePresetId);

  // Top 3 자동 집계 (복제수 * 2 + 좋아요수 가중치)
  const top3 = React.useMemo(() => {
    return [...presets]
      .sort(
        (a, b) =>
          b.stats.runsCount * 2 +
          b.stats.likesCount -
          (a.stats.runsCount * 2 + a.stats.likesCount),
      )
      .slice(0, 3);
  }, [presets]);

  if (top3.length < 3) return null;

  const [first, second, third] = top3;

  return (
    <div className="flex-1 flex flex-col h-full space-y-3.5 select-none">
      {/* ──────────────────────────────────────────────────────────── */}
      {/* 1. 슬림 상태 바 (ScrubbingTextFill 스크롤 텍스트 차오름)          */}
      {/* ──────────────────────────────────────────────────────────── */}
      <div className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-2xs">
        <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 min-w-0">
          <div className="w-5 h-5 rounded-md bg-orange-500/10 text-[#FF4200] border border-orange-500/20 flex items-center justify-center shrink-0">
            <Sparkles className="w-3 h-3" />
          </div>
          <div className="min-w-0 flex-1">
            <ScrubbingTextFill
              text={
                isKo
                  ? "파이프라인 실행 및 복제(Fork) 횟수 기반 주간 집계 명예의 전당"
                  : "Weekly Hall of Fame ranked by workflow runs & forks"
              }
              highlightWords={
                isKo
                  ? ["파이프라인", "복제(Fork)", "주간", "명예의"]
                  : ["workflow", "forks", "Hall"]
              }
              containerId="community-feed-scroll-container"
              className="text-[11px] sm:text-xs font-medium"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400 shrink-0">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>{isKo ? "매주 월요일 00:00 갱신" : "Updated Mon 00:00"}</span>
        </div>
      </div>

      {/* ──────────────────────────────────────────────────────────── */}
      {/* 2. 👑 주간 1위 챔피언 대형 와이드 마스터 쇼케이스                 */}
      {/* ──────────────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        onClick={() => setActivePresetId(first.id)}
        className={`group relative p-5 sm:p-6 rounded-2xl border transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer bg-white dark:bg-[#1a1b1e] ${
          activePresetId === first.id
            ? "border-slate-900 dark:border-white ring-1 ring-slate-900/15 dark:ring-white/20 shadow-md"
            : "border-slate-200/90 dark:border-white/10 hover:-translate-y-1.5 hover:shadow-[0_16px_36px_-8px_rgba(255,66,0,0.12),0_8px_16px_-4px_rgba(15,23,42,0.06)] hover:border-orange-500/40 shadow-2xs active:translate-y-0 active:scale-[0.99]"
        }`}
      >
        <div className="space-y-4">
          {/* Top Bar: 1위 뱃지 + 카테고리 + 공식인증 + 누적 통계 */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold bg-orange-500/10 text-[#FF4200] border border-orange-500/25 shadow-2xs transition-all duration-300 group-hover:scale-105 group-hover:bg-[#FF4200] group-hover:text-white">
                <Crown className="w-3.5 h-3.5 fill-current" />
                <span>{isKo ? "1위 CHAMPION" : "#1 CHAMPION"}</span>
              </span>
              <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border transition-transform duration-300 group-hover:scale-105 ${getCategoryTheme(first.category).badge}`}>
                {isKo ? getCategoryTheme(first.category).label : (cd?.categories?.[first.category] || first.category)}
              </span>
              {first.isOfficial && (
                <span className="flex items-center gap-1 text-[9px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded">
                  <ShieldCheck className="w-2.5 h-2.5" />
                  {isKo ? "공식 인증" : (cd?.officialBadge || "Official")}
                </span>
              )}
            </div>

            <div className="flex items-center gap-3 text-xs font-mono">
              <span className="font-bold text-[#FF4200] flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 fill-current animate-pulse" />
                {first.stats.runsCount.toLocaleString()}{isKo ? "회 복제" : " forks"}
              </span>
              <span className="text-slate-400">·</span>
              <span className="text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                {first.stats.likesCount.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Title & Core Note (ScrubbingTextFill 스크롤 텍스트 결속) */}
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug transition-colors duration-200 group-hover:text-[#FF4200]">
              {getLocalizedPost(first, locale).title}
            </h3>
            <div className="mt-2.5 bg-slate-50/80 dark:bg-white/[0.03] p-3 sm:p-3.5 rounded-xl border border-slate-200/70 dark:border-white/5 transition-colors duration-300 group-hover:border-orange-500/20">
              <span className="text-xs font-bold text-slate-900 dark:text-white mr-1.5 block sm:inline mb-1 sm:mb-0">
                {isKo ? "⚡ 크리에이터 실전 노하우:" : "⚡ Creator Pro Tip:"}
              </span>
              <ScrubbingTextFill
                text={getLocalizedPost(first, locale).description}
                highlightWords={isKo ? ["배경", "업스케일", "최적화", "추천", "자동", "변환", "압축", "웹"] : ["web", "auto", "preset"]}
                containerId="community-feed-scroll-container"
                className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed inline"
              />
            </div>
          </div>

          {/* Pipeline Nodes Strip (Horizontal Flow & Interactive Node Signal Glow) */}
          <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
            <span className="text-[10px] font-mono font-semibold text-slate-400 uppercase shrink-0 mr-1">
              {isKo ? "파이프라인:" : "Pipeline:"}
            </span>
            {first.pipeline.nodes.map((node, idx) => (
              <React.Fragment key={idx}>
                <span className="text-xs font-mono font-medium px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/5 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-white/10 transition-all duration-300 group-hover:border-orange-500/40 group-hover:bg-orange-50/70 dark:group-hover:bg-orange-950/20">
                  {getLocalizedStepToolName(node.toolId, node.toolNameKo || node.toolId, locale)}
                </span>
                {idx < first.pipeline.nodes.length - 1 && (
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0 transition-transform duration-300 group-hover:text-[#FF4200] group-hover:translate-x-0.5" />
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Footer: Creator profile + SNAP CUT Primary CTA */}
          <div className="pt-3 border-t border-slate-100 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-xs text-slate-500">
              {isKo ? "제작자:" : "Author:"} <strong className="text-slate-800 dark:text-slate-200">{getLocalizedPost(first, locale).authorName}</strong>
              {first.author.badge && (
                <span className="ml-1 text-[10px] text-slate-400 font-mono">
                  ({first.author.badge})
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                executeForkAndRun(first, navigate);
              }}
              className="w-full sm:w-auto flex items-center justify-center gap-2 py-2 px-5 rounded-xl text-xs font-bold text-[#FF4200] hover:text-white bg-orange-50/90 hover:bg-[#FF4200] dark:bg-orange-950/40 dark:hover:bg-[#FF4200] border border-orange-200/90 dark:border-orange-500/30 transition-all duration-200 shadow-2xs hover:shadow-md hover:shadow-orange-500/20 cursor-pointer group/btn active:scale-98"
            >
              <GitFork className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:scale-110" />
              <span>{isKo ? "1위 파이프라인 원클릭 복제" : "Fork & Run #1"}</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* ──────────────────────────────────────────────────────────── */}
      {/* 3. 하단 2열 나란히 서브 카드 (🥈 2위 SILVER & 🥉 3위 BRONZE)    */}
      {/* ──────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {/* Rank 2 (Silver) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          onClick={() => setActivePresetId(second.id)}
          className={`group p-4 rounded-xl border transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer flex flex-col justify-between bg-white dark:bg-[#1a1b1e] ${
            activePresetId === second.id
              ? "border-slate-900 dark:border-white ring-1 ring-slate-900/15 dark:ring-white/20 shadow-xs"
              : "border-slate-200/80 dark:border-white/10 hover:-translate-y-1.5 hover:shadow-[0_12px_28px_-6px_rgba(15,23,42,0.09),0_4px_10px_-2px_rgba(15,23,42,0.04)] hover:border-slate-300 hover:bg-white dark:hover:bg-[#1f2024] shadow-2xs active:translate-y-0 active:scale-[0.99]"
          }`}
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/10 transition-transform duration-300 group-hover:scale-105">
                  <Medal className="w-3.5 h-3.5 text-slate-500" />
                  <span>{isKo ? "2위 SILVER" : "#2 SILVER"}</span>
                </span>
                <span className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.2 rounded border transition-transform duration-300 group-hover:scale-105 ${getCategoryTheme(second.category).badge}`}>
                  {isKo ? getCategoryTheme(second.category).label : (cd?.categories?.[second.category] || second.category)}
                </span>
              </div>
              <span className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300">
                🔥 {second.stats.runsCount.toLocaleString()}{isKo ? "회" : ""}
              </span>
            </div>

            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1 transition-colors duration-200 group-hover:text-[#FF4200]">
                {getLocalizedPost(second, locale).title}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-1 leading-relaxed">
                {getLocalizedPost(second, locale).description}
              </p>
            </div>

            <div className="flex items-center gap-1 flex-wrap pt-1">
              {second.pipeline.nodes.map((node, idx) => (
                <React.Fragment key={idx}>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-50 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 text-slate-700 dark:text-slate-300 transition-all duration-300 group-hover:border-orange-500/30 group-hover:bg-orange-50/50 dark:group-hover:bg-orange-950/20">
                    {getLocalizedStepToolName(node.toolId, node.toolNameKo || node.toolId, locale)}
                  </span>
                  {idx < second.pipeline.nodes.length - 1 && (
                    <ChevronRight className="w-2.5 h-2.5 text-slate-400 shrink-0 transition-transform duration-300 group-hover:text-[#FF4200] group-hover:translate-x-0.5" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="mt-3.5 pt-2.5 border-t border-slate-100 dark:border-white/5 flex items-center justify-between">
            <span className="text-[11px] text-slate-400 font-mono truncate max-w-[120px]">
              by {getLocalizedPost(second, locale).authorName}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                executeForkAndRun(second, navigate);
              }}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:text-slate-900 dark:text-slate-200 bg-slate-100 hover:bg-slate-200/80 dark:bg-white/10 dark:hover:bg-white/15 border border-slate-200/80 dark:border-white/10 transition-all duration-200 shadow-2xs hover:shadow-xs cursor-pointer group/btn active:scale-98"
            >
              <GitFork className="w-3 h-3 text-[#FF4200] transition-transform duration-300 group-hover/btn:scale-110" />
              <span>{isKo ? "2위 복제 실행" : "Fork & Run #2"}</span>
            </button>
          </div>
        </motion.div>

        {/* Rank 3 (Bronze) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          onClick={() => setActivePresetId(third.id)}
          className={`group p-4 rounded-xl border transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer flex flex-col justify-between bg-white dark:bg-[#1a1b1e] ${
            activePresetId === third.id
              ? "border-slate-900 dark:border-white ring-1 ring-slate-900/15 dark:ring-white/20 shadow-xs"
              : "border-slate-200/80 dark:border-white/10 hover:-translate-y-1.5 hover:shadow-[0_12px_28px_-6px_rgba(15,23,42,0.09),0_4px_10px_-2px_rgba(15,23,42,0.04)] hover:border-slate-300 hover:bg-white dark:hover:bg-[#1f2024] shadow-2xs active:translate-y-0 active:scale-[0.99]"
          }`}
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/10 transition-transform duration-300 group-hover:scale-105">
                  <Medal className="w-3.5 h-3.5 text-amber-700" />
                  <span>{isKo ? "3위 BRONZE" : "#3 BRONZE"}</span>
                </span>
                <span className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.2 rounded border transition-transform duration-300 group-hover:scale-105 ${getCategoryTheme(third.category).badge}`}>
                  {isKo ? getCategoryTheme(third.category).label : (cd?.categories?.[third.category] || third.category)}
                </span>
              </div>
              <span className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300">
                🔥 {third.stats.runsCount.toLocaleString()}{isKo ? "회" : ""}
              </span>
            </div>

            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1 transition-colors duration-200 group-hover:text-[#FF4200]">
                {getLocalizedPost(third, locale).title}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-1 leading-relaxed">
                {getLocalizedPost(third, locale).description}
              </p>
            </div>

            <div className="flex items-center gap-1 flex-wrap pt-1">
              {third.pipeline.nodes.map((node, idx) => (
                <React.Fragment key={idx}>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-50 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 text-slate-700 dark:text-slate-300 transition-all duration-300 group-hover:border-orange-500/30 group-hover:bg-orange-50/50 dark:group-hover:bg-orange-950/20">
                    {getLocalizedStepToolName(node.toolId, node.toolNameKo || node.toolId, locale)}
                  </span>
                  {idx < third.pipeline.nodes.length - 1 && (
                    <ChevronRight className="w-2.5 h-2.5 text-slate-400 shrink-0 transition-transform duration-300 group-hover:text-[#FF4200] group-hover:translate-x-0.5" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="mt-3.5 pt-2.5 border-t border-slate-100 dark:border-white/5 flex items-center justify-between">
            <span className="text-[11px] text-slate-400 font-mono truncate max-w-[120px]">
              by {getLocalizedPost(third, locale).authorName}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                executeForkAndRun(third, navigate);
              }}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:text-slate-900 dark:text-slate-200 bg-slate-100 hover:bg-slate-200/80 dark:bg-white/10 dark:hover:bg-white/15 border border-slate-200/80 dark:border-white/10 transition-all duration-200 shadow-2xs hover:shadow-xs cursor-pointer group/btn active:scale-98"
            >
              <GitFork className="w-3 h-3 text-[#FF4200] transition-transform duration-300 group-hover/btn:scale-110" />
              <span>{isKo ? "3위 복제 실행" : "Fork & Run #3"}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
