/**
 * SNAP CUT C2C 크리에이터 광장 · 프리셋 상세 쇼케이스 모달
 * ---------------------------------------------------------------------------
 * 디자인 헌법: Swiss White Bento (#FFFFFF, 1px Slate-200, 8pt Grid, #FF4200 <= 4%)
 * 모션: Framer Motion <AnimatePresence> 스프링 물리 (stiffness: 400, damping: 30)
 * ---------------------------------------------------------------------------
 */

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Heart, Play, Share2, Check, ChevronRight, Layers, Sliders, GitFork, ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { executeForkAndRun } from "@/lib/community/fork-engine";
import { isPresetLikedByUser } from "@/lib/community/seed-loader";
import {
  SNAP_BACKDROP_EXIT,
  SNAP_BACKDROP_TRANSITION,
  SNAP_MODAL_BACKDROP_CLASS,
  SNAP_MODAL_EXIT,
  SNAP_MODAL_PANEL_CLASS,
  SNAP_MODAL_SPRING,
} from "@/lib/motion-tokens";
import { cn } from "@/lib/utils";
import { useCommunityStore } from "@/stores/community-store";
import { COMMUNITY_CATEGORY_LABELS } from "@/types/community";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { getLocalizedPost, getLocalizedStepToolName } from "@/lib/community/community-i18n";

export function PresetDetailModal() {
  const navigate = useNavigate();
  const { locale } = useTranslation();
  const isKo = !locale || locale === "ko" || locale.startsWith("ko-");
  const cd = useCommonDict().community;
  const [showOriginal, setShowOriginal] = useState(false);
  const preset = useCommunityStore((s) => s.selectedPresetForDetail);
  const closeDetailModal = useCommunityStore((s) => s.closeDetailModal);
  const toggleLike = useCommunityStore((s) => s.toggleLike);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!preset) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDetailModal();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [preset, closeDetailModal]);

  const isLiked = preset ? isPresetLikedByUser(preset.id) : false;

  const handleFork = () => {
    if (!preset) return;
    closeDetailModal();
    executeForkAndRun(preset, navigate);
  };

  const handleShare = () => {
    if (!preset) return;
    const url = `${window.location.origin}/community?preset=${encodeURIComponent(preset.id)}`;
    if (navigator.share) {
      navigator.share({
        title: preset.title,
        text: `[스냅컷] 원클릭 완성! '${preset.title}' 파이프라인. 브라우저에서 무설치로 바로 복제 실행해보세요!`,
        url,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(url).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      });
    }
  };

  const handleTwitterShare = () => {
    if (!preset) return;
    const url = `${window.location.origin}/community?preset=${encodeURIComponent(preset.id)}`;
    const text = `[스냅컷] 원클릭 완성! '${preset.title}' 파이프라인. 브라우저에서 무설치로 바로 복제 실행해보세요!`;
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
    window.open(twitterUrl, "_blank", "noopener,noreferrer,width=600,height=450");
  };

  return (
    <AnimatePresence>
      {preset && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-hidden select-none"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: SNAP_BACKDROP_TRANSITION }}
            exit={{ opacity: 0, transition: SNAP_BACKDROP_EXIT }}
            aria-hidden="true"
            onClick={closeDetailModal}
            className={SNAP_MODAL_BACKDROP_CLASS}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0, transition: SNAP_MODAL_SPRING }}
            exit={{ opacity: 0, scale: 0.97, y: 8, transition: SNAP_MODAL_EXIT }}
            data-lenis-prevent="true"
            className={cn(
              "relative z-10 w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden",
              SNAP_MODAL_PANEL_CLASS,
            )}
          >
          {/* Header */}
          <div className="px-6 py-4 border-b border-slate-200 dark:border-white/10 flex items-center justify-between shrink-0 bg-slate-50/50 dark:bg-white/[0.02]">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF4200] bg-orange-500/10 border border-orange-500/20 px-2 py-0.5 rounded-md">
                {isKo
                  ? (COMMUNITY_CATEGORY_LABELS[preset.category] || preset.category)
                  : (cd?.categories?.[preset.category] || COMMUNITY_CATEGORY_LABELS[preset.category] || preset.category)}
              </span>
              <span className="text-xs text-slate-400">|</span>
              <span className="text-xs font-medium text-slate-500">
                {isKo ? "제작자" : (cd?.authorLabel || "Creator")}: {getLocalizedPost(preset, locale).authorName}
              </span>
              {preset.author.promoUrl && (
                <a
                  href={preset.author.promoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-orange-50 dark:bg-orange-950/30 text-[#FF4200] border border-orange-200/80 hover:bg-[#FF4200] hover:text-white transition-colors"
                >
                  <span>{preset.author.promoLabel || (isKo ? "크리에이터 대표 채널" : (cd?.channelDefault || "Creator Channel"))}</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              )}
            </div>
            <button
              type="button"
              onClick={closeDetailModal}
              className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {(() => {
              const locPost = getLocalizedPost(preset, locale, showOriginal);
              return (
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                      {locPost.title}
                    </h2>
                    {!isKo && (locPost.isTranslated || showOriginal) && (
                      <button
                        type="button"
                        onClick={() => setShowOriginal((v) => !v)}
                        className="shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-md border border-slate-200 dark:border-white/10 text-slate-500 hover:text-[#FF4200] cursor-pointer"
                      >
                        {showOriginal ? (cd?.viewTranslated || "View Translated") : (cd?.viewOriginal || "View Original")}
                      </button>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                    {locPost.description}
                  </p>
                </div>
              );
            })()}

            {/* Pipeline Nodes Inspector (마우스 호버 시 노드별 미세 리프트 및 시그널 펄스) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-[#FF4200]" />
                  {isKo
                    ? `파이프라인 단계별 노드 구성 (${preset.pipeline.nodes.length}단계)`
                    : (cd?.nodeStepsTitle || "Pipeline Steps ({count} stages)").replace("{count}", String(preset.pipeline.nodes.length))}
                </span>
                <span className="text-[11px] text-slate-400">
                  {isKo
                    ? `예상 소요 시간: ~${Math.round(preset.pipeline.estimatedRuntimeMs / 1000)}초`
                    : (cd?.estTime || "Est. runtime: ~{sec}s").replace("{sec}", String(Math.round(preset.pipeline.estimatedRuntimeMs / 1000)))}
                </span>
              </div>

              <div className="space-y-2">
                {preset.pipeline.nodes.map((node, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl border border-slate-200/90 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02] flex items-center justify-between text-xs transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/20 hover:bg-white dark:hover:bg-white/[0.04] hover:shadow-[0_4px_14px_-2px_rgba(255,66,0,0.08)] group/node cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-lg bg-orange-500/10 text-[#FF4200] font-bold text-xs flex items-center justify-center shrink-0 transition-all duration-200 group-hover/node:scale-110 group-hover/node:bg-[#FF4200] group-hover/node:text-white">
                        {node.step}
                      </div>
                      <div>
                        <span className="font-bold text-slate-900 dark:text-white transition-colors duration-200 group-hover/node:text-[#FF4200]">
                          {node.toolNameKo}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400 ml-2">
                          ({node.toolId})
                        </span>
                      </div>
                    </div>
                    {Object.keys(node.settings).length > 0 && (
                      <span className="text-[10px] font-mono bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 px-2 py-0.5 rounded text-slate-500 transition-colors group-hover/node:border-orange-500/20">
                        {JSON.stringify(node.settings)}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div className="flex items-center gap-1.5 flex-wrap pt-2">
              {preset.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-white/5 transition-colors hover:border-slate-300 cursor-default"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Footer Action Bar */}
          <div className="p-4 sm:p-5 border-t border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-white/[0.02] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleLike(preset.id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all duration-200 cursor-pointer hover:scale-102 active:scale-98 ${
                  isLiked
                    ? "bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-950/40 dark:border-rose-900/60"
                    : "bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-50"
                }`}
              >
                <Heart className={`w-4 h-4 transition-transform duration-200 hover:scale-110 ${isLiked ? "fill-rose-500" : ""}`} />
                <span>{preset.stats.likesCount}</span>
              </button>

              <button
                type="button"
                onClick={handleTwitterShare}
                title="X (트위터)로 즉시 홍보"
                className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-all duration-200 hover:scale-102 active:scale-98 cursor-pointer"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                <span>{isKo ? "X 공유" : (cd?.shareX || "Share on X")}</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                title={isKo ? "링크 복사 또는 모바일 공유" : (cd?.copyLink || "Copy Link")}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-all duration-200 hover:scale-102 active:scale-98 cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Share2 className="w-4 h-4" />}
                <span>{copied ? (isKo ? "복사됨!" : (cd?.copied || "Copied!")) : (isKo ? "링크 복사" : (cd?.copyLink || "Copy Link"))}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleFork}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-[#FF4200] hover:bg-[#E03A00] transition-all duration-200 shadow-md shadow-orange-500/25 hover:shadow-lg hover:shadow-orange-500/35 hover:scale-102 active:scale-98 cursor-pointer group/btn"
            >
              <GitFork className="w-4 h-4 transition-transform duration-300 group-hover/btn:scale-110" />
              <span>{isKo ? "내 작업실로 복제 및 실행 (Fork & Run)" : (cd?.forkAndRun || "Fork & Run in Workspace")}</span>
            </button>
          </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
