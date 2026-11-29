/**
 * SNAP CUT C2C 크리에이터 광장 · CARD 3 (우측) 노하우 & 체이닝 인스펙터
 * ---------------------------------------------------------------------------
 * 디자인 헌법: Swiss White Bento (#FFFFFF, 1px Slate-200, 8pt Grid, #FF4200 <= 4%)
 * ---------------------------------------------------------------------------
 */

import React, { useState } from "react";
import {
  Play,
  Heart,
  Pin,
  Share2,
  ChevronDown,
  Check,
  ExternalLink,
  Layers,
  ArrowRight,
  ShieldCheck,
  Info,
  Sliders,
  Lightbulb,
  GitFork,
  Rocket,
  FileText,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { executeForkAndRun } from "@/lib/community/fork-engine";
import { isPresetLikedByUser } from "@/lib/community/seed-loader";
import { useCommunityStore } from "@/stores/community-store";
import { useWalletStore } from "@/stores/wallet-store";
import { COMMUNITY_CATEGORY_LABELS } from "@/types/community";
import { getCategoryTheme } from "@/lib/community/theme-tokens";
import { PipelineArticleModal } from "@/components/automate/PipelineArticleModal";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import {
  getLocalizedPost,
  getLocalizedStepToolName,
  isKoreanLocale,
} from "@/lib/community/community-i18n";

export function CommunityInspector() {
  const navigate = useNavigate();
  const { locale } = useTranslation();
  const dict = useCommonDict();
  const cd = dict.community;
  const isKo = isKoreanLocale(locale);
  const activePresetId = useCommunityStore((s) => s.activePresetId);
  const presets = useCommunityStore((s) => s.presets);
  const getActivePreset = useCommunityStore((s) => s.getActivePreset);
  const toggleLike = useCommunityStore((s) => s.toggleLike);
  const toggleBookmark = useCommunityStore((s) => s.toggleBookmark);
  const isBookmarked = useCommunityStore((s) => s.isBookmarked);
  // 지갑 브랜드 프로필 및 부스트 상태 실시간 구독
  useWalletStore((s) => s.creatorProfile);
  useWalletStore((s) => s.feedBoostUntil);
  useWalletStore((s) => s.tier);
  const [copied, setCopied] = useState(false);
  const [articleModalOpen, setArticleModalOpen] = useState(false);

  // activePresetId 변경 시 실시간으로 우측 인스펙터 내용이 완벽 동기화되도록 반응형 구독
  const preset = getActivePreset() || presets.find((p) => p.id === activePresetId) || presets[0] || null;

  if (!preset) {
    return (
      <div className="w-80 sm:w-96 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-xs flex flex-col overflow-hidden relative z-10 select-none">
        {/* CARD 3 Header */}
        <div className="h-15 flex items-center gap-3 px-4 border-b border-slate-200/70 dark:border-white/10 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-t-2xl">
          <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-200 shrink-0 shadow-2xs">
            <Sliders className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <h2 className="text-sm font-bold text-foreground tracking-tight truncate">
              {cd?.inspectorTitle ?? "노하우 인스펙터"}
            </h2>
            <p className="text-[11px] font-medium text-muted-foreground truncate">
              {cd?.inspectorSub ?? "체이닝 구조 & 메타데이터"}
            </p>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center text-slate-400 space-y-2">
          <Info className="w-8 h-8 text-slate-300" />
          <p className="text-xs">
            {cd?.inspectorEmpty ?? "목록에서 노하우를 선택하면 세부 파이프라인이 표시됩니다."}
          </p>
        </div>
      </div>
    );
  }

  const isLiked = isPresetLikedByUser(preset.id);
  const localizedPost = getLocalizedPost(preset, locale);

  const handleFork = () => {
    executeForkAndRun(preset, navigate);
  };

  const handleCopyLink = () => {
    const url = `${window.location.origin}/community?preset=${preset.id}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTwitterShare = () => {
    const url = `${window.location.origin}/community?preset=${preset.id}`;
    const text = `[스냅컷] 원클릭 완성! '${preset.title}' 파이프라인. 브라우저에서 무설치로 바로 복제 실행해보세요!`;
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
    window.open(twitterUrl, "_blank", "noopener,noreferrer,width=600,height=450");
  };

  return (
    <>
      <div className="w-80 sm:w-96 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-xs flex flex-col overflow-hidden relative z-10 select-none">
      {/* CARD 3 Header: EXACT h-15 for 100% baseline alignment */}
      <div className="h-15 flex items-center justify-between gap-3 px-4 border-b border-slate-200/70 dark:border-white/10 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-t-2xl">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 flex items-center justify-center shrink-0 shadow-2xs">
            <Sliders className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <h2 className="text-sm font-bold text-foreground tracking-tight truncate">
              {cd?.inspectorTitle ?? "노하우 인스펙터"}
            </h2>
            <p className="text-[11px] font-medium text-muted-foreground truncate">
              {cd?.inspectorSub ?? "체이닝 구조 & 메타데이터"}
            </p>
          </div>
        </div>

        {/* 상단 액션 툴바: 찜(Pin), 원고 & 백링크, 링크 복사 */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            data-testid={`pin-inspector-preset-${preset.id}`}
            onClick={() => toggleBookmark(preset.id)}
            aria-pressed={isBookmarked(preset.id)}
            aria-label={isBookmarked(preset.id) ? "내가 찜한 꿀팁에서 제거" : "내가 찜한 꿀팁에 추가 (Pin)"}
            title={isBookmarked(preset.id) ? "내가 찜한 꿀팁에서 제거 (Unpin)" : "내가 찜한 꿀팁에 추가 (Pin)"}
            className={cn(
              "p-1.5 rounded-lg transition-colors duration-200 cursor-pointer",
              isBookmarked(preset.id)
                ? "text-slate-900 dark:text-white hover:text-[#FF4200] hover:bg-orange-50/70 dark:hover:bg-orange-950/30"
                : "text-slate-300 dark:text-slate-600 hover:text-[#FF4200] hover:bg-orange-50/50 dark:hover:bg-white/5"
            )}
          >
            <Pin className={cn("h-4 w-4", isBookmarked(preset.id) && "fill-current")} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setArticleModalOpen(true)}
            title="이 노하우의 블로그 원고 & 백링크 생성 및 소셜(네이버/링크드인/FB/X) 바로 공유"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors cursor-pointer text-xs font-bold shadow-2xs active:scale-95"
          >
            <FileText className="w-3.5 h-3.5 text-[#FF4200]" />
            <span className="hidden sm:inline">{cd?.articleBtn ?? "원고 & 백링크"}</span>
          </button>
          <button
            type="button"
            onClick={handleCopyLink}
            title="공유 링크 복사"
            className="p-1.5 rounded-lg border border-slate-200/80 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500 transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Share2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* CARD 3 Body: Scrollable Inspector Content */}
      <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4">
        {/* Title & Author Card */}
        <div className="space-y-2 pb-3 border-b border-slate-100 dark:border-white/5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${getCategoryTheme(preset.category).badge}`}>
              {cd?.categories?.[preset.category] ?? getCategoryTheme(preset.category).label}
            </span>
            {preset.isBoosted && (
              <span className="flex items-center gap-1 text-[9px] font-mono font-bold text-[#FF4200] bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-800/40 px-1.5 py-0.5 rounded">
                <Rocket className="w-2.5 h-2.5" />
                BOOST
              </span>
            )}
            {preset.isOfficial && (
              <span className="flex items-center gap-1 text-[9px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded">
                <ShieldCheck className="w-2.5 h-2.5" />
                {cd?.officialBadge ?? "공식 규격"}
              </span>
            )}
          </div>

          <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white leading-snug">
            {localizedPost.title}
          </h3>

          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-1">
            <span className="font-medium">
              by <strong className="text-slate-800 dark:text-slate-200">{localizedPost.authorName}</strong>
              {preset.author.badge && (
                <span className="ml-1 text-[9px] px-1.5 py-0.2 rounded bg-slate-100 dark:bg-white/10 font-bold">
                  {preset.author.badge}
                </span>
              )}
            </span>

            <div className="flex items-center gap-2 font-mono text-[11px]">
              <span className="flex items-center gap-1">
                <Play className="w-3 h-3 text-slate-400" />
                {preset.stats.runsCount.toLocaleString()}
              </span>
              <button
                type="button"
                onClick={() => toggleLike(preset.id)}
                className={`flex items-center gap-1 cursor-pointer transition-colors ${
                  isLiked ? "text-rose-500 font-bold" : "hover:text-rose-500"
                }`}
              >
                <Heart className={`w-3 h-3 ${isLiked ? "fill-rose-500" : ""}`} />
                {preset.stats.likesCount.toLocaleString()}
              </button>
            </div>
          </div>

          {(preset.author.tagline || preset.author.promoUrl) && (
            <div className="pt-1.5 flex items-center justify-between gap-2">
              {preset.author.tagline ? (
                <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {preset.author.tagline}
                </span>
              ) : (
                <span />
              )}
              {preset.author.promoUrl && (
                <a
                  href={preset.author.promoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10.5px] font-bold bg-orange-50/90 dark:bg-orange-950/30 text-[#FF4200] border border-orange-200/80 dark:border-orange-800/40 hover:bg-[#FF4200] hover:text-white transition-colors shrink-0"
                >
                  <span>{preset.author.promoLabel || "대표 채널"}</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              )}
            </div>
          )}
        </div>

        {/* Pipeline Chaining Flow (Vertical Stepper) */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-200 tracking-tight">
              {cd?.pipelineChainTitle ?? "파이프라인 체이닝 구조"} ({preset.pipeline.nodes.length} Steps)
            </span>
          </div>

          <div className="space-y-2 relative before:absolute before:left-3.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200 dark:before:bg-white/10">
            {preset.pipeline.nodes.map((node, idx) => (
              <div
                key={idx}
                className="relative pl-8 flex items-start justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/5"
              >
                {/* Step Marker */}
                <div className="absolute left-1.5 top-3 w-4 h-4 rounded-full bg-white dark:bg-slate-900 border-2 border-[#FF4200] flex items-center justify-center text-[8px] font-mono font-bold text-[#FF4200]">
                  {idx + 1}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {getLocalizedStepToolName(node.toolId, node.toolNameKo || node.toolId, locale)}
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono truncate">
                    ID: {node.toolId}
                  </div>

                  {/* Settings Preview Chips */}
                  {node.settings && Object.keys(node.settings).length > 0 && (
                    <div className="mt-1.5 flex items-center gap-1 flex-wrap">
                      {Object.entries(node.settings).map(([key, val]) => (
                        <span
                          key={key}
                          className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-white dark:bg-white/10 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-white/10"
                        >
                          {key}: {String(val)}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Creator Note & Tags */}
        <div className="p-3 rounded-xl bg-orange-50/50 dark:bg-orange-950/20 border border-orange-200/80 dark:border-orange-800/40 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-orange-900 dark:text-orange-200">
            <Lightbulb className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>{cd?.creatorTipTitle ?? "크리에이터 실전 꿀팁"}</span>
          </div>
          <p className="text-xs text-orange-950/80 dark:text-orange-300/80 leading-relaxed">
            {localizedPost.description}
          </p>

          <div className="pt-1.5 flex items-center gap-1 flex-wrap">
            {(localizedPost.tags || preset.tags).map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-white/80 dark:bg-white/10 text-orange-800 dark:text-orange-300 border border-orange-200/60 dark:border-orange-800/40"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* CARD 3 Footer: Main Action (Fork & Run) */}
      <div className="p-3 border-t border-slate-200/70 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02] shrink-0 space-y-2">
        <button
          type="button"
          onClick={handleFork}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-[#FF4200] hover:text-white bg-orange-50/90 hover:bg-[#FF4200] dark:bg-orange-950/40 dark:hover:bg-[#FF4200] border border-orange-200/90 dark:border-orange-500/30 transition-all shadow-2xs cursor-pointer group"
        >
          <GitFork className="w-4 h-4 group-hover:scale-110 transition-transform" />
          <span>{cd?.forkAndRunBtn ?? "이 파이프라인 원클릭 복제 실행 (Fork & Run)"}</span>
        </button>
        <p className="text-[10px] text-slate-400 text-center font-medium">
          {cd?.forkHint ?? "내 작업실(`/automate`)로 3단계 노드가 자동 로드됩니다."}
        </p>
      </div>
    </div>

    {/* 블로그 원고 & 백링크 자동 생성 및 소셜 일괄 공유 모달 (1351 공용 표준) */}
    <PipelineArticleModal
        isOpen={articleModalOpen}
        onClose={() => setArticleModalOpen(false)}
        steps={
          preset.pipeline?.nodes?.map((n, i) => ({
            id: `step-${i}`,
            toolId: n.toolId,
            settings: (n.settings || {}) as Record<string, unknown>,
          })) || []
        }
        activePreset={preset}
        pipelineTitle={preset.title}
        pipelineDescription={preset.description}
        pipelineId={preset.id}
      />
    </>
  );
}
