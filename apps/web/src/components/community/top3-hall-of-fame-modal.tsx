/**
 * SNAP CUT C2C 크리에이터 광장 · 주간 베스트 TOP 3 명예의 전당 전용 시각화 모달
 * ---------------------------------------------------------------------------
 * 디자인 헌법: Swiss White Bento + Golden Champagne Ambient Glow
 * 모션 규격: Framer Motion AnimatePresence + Spring (stiffness: 400, damping: 30)
 * ---------------------------------------------------------------------------
 */

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Trophy,
  Crown,
  Medal,
  X,
  Play,
  Heart,
  GitFork,
  ChevronRight,
  ShieldCheck,
  Plus,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { executeForkAndRun } from "@/lib/community/fork-engine";
import { useCommunityStore } from "@/stores/community-store";
import { COMMUNITY_CATEGORY_LABELS } from "@/types/community";

export function Top3HallOfFameModal() {
  const navigate = useNavigate();
  const isOpen = useCommunityStore((s) => s.isTop3ModalOpen);
  const closeModal = useCommunityStore((s) => s.closeTop3Modal);
  const openSubmitModal = useCommunityStore((s) => s.openSubmitModal);
  const setActivePresetId = useCommunityStore((s) => s.setActivePresetId);
  const presets = useCommunityStore((s) => s.presets);

  // Top 3 계산 (복제수 * 2 + 좋아요수 기준)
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

  if (!isOpen || top3.length < 3) return null;

  const [first, second, third] = top3;

  const handleFork = (preset: typeof first) => {
    closeModal();
    executeForkAndRun(preset, navigate);
  };

  const handleInspect = (preset: typeof first) => {
    setActivePresetId(preset.id);
    closeModal();
  };

  return (
    <AnimatePresence>
      <div
        data-lenis-prevent="true"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto"
        onClick={closeModal}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 10, transition: { duration: 0.15 } }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl bg-white dark:bg-[#18191c] rounded-3xl border border-slate-200/90 dark:border-white/10 shadow-2xl overflow-hidden my-auto"
        >
          {/* Subtle Ambient Gold Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-400/10 dark:bg-amber-400/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-0 left-0 w-80 h-80 bg-orange-500/10 dark:bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

          {/* Modal Header */}
          <div className="relative p-6 sm:p-7 pb-5 border-b border-slate-100 dark:border-white/5 flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-2xs">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>WEEKLY HALL OF FAME</span>
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  실시간 파이프라인 복제 점수 집계
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                이번 주 크리에이터 챔피언 파이프라인{" "}
                <span className="text-[#FF4200]">TOP 3</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                5,000+ 크리에이터들이 직접 검증하고 가장 폭발적인 생산성을 입증한 베스트 3선입니다.
              </p>
            </div>

            <button
              type="button"
              onClick={closeModal}
              className="p-2 rounded-xl border border-slate-200/80 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Modal Body: Podium Bento Layout */}
          <div className="p-6 sm:p-7 space-y-4 max-h-[72vh] overflow-y-auto">
            {/* ──────────────────────────────────────────────────────────── */}
            {/* 👑 1위 챔피언 카드 (대형 와이드 하이라이트)                       */}
            {/* ──────────────────────────────────────────────────────────── */}
            <div className="relative p-5 sm:p-6 rounded-2xl border-2 border-amber-400 dark:border-amber-500/70 bg-gradient-to-br from-amber-50/80 via-white to-orange-50/40 dark:from-amber-950/25 dark:via-[#1c1d21] dark:to-orange-950/15 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-xs">
                    <Crown className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-amber-700 dark:text-amber-400 tracking-wider">
                        주간 1위 챔피언 (GOLD BEST)
                      </span>
                      <span className="text-[10px] font-bold text-[#FF4200] bg-orange-500/10 border border-orange-500/20 px-2 py-0.5 rounded">
                        {COMMUNITY_CATEGORY_LABELS[first.category] || first.category}
                      </span>
                      {first.isOfficial && (
                        <span className="flex items-center gap-1 text-[9px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.2 rounded">
                          <ShieldCheck className="w-2.5 h-2.5" />
                          공식 인증
                        </span>
                      )}
                    </div>
                    <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white mt-0.5">
                      {first.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-500 font-mono sm:text-right shrink-0">
                  <div>
                    <div className="text-[10px] text-slate-400">누적 복제</div>
                    <div className="font-bold text-amber-600 dark:text-amber-400 text-sm">
                      🔥 {first.stats.runsCount.toLocaleString()}회
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400">좋아요</div>
                    <div className="font-bold text-rose-500 text-sm">
                      ❤️ {first.stats.likesCount.toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>

              {/* Description & Tip */}
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed bg-white/70 dark:bg-white/5 p-3 rounded-xl border border-amber-200/50 dark:border-white/5">
                💡 <strong className="text-slate-900 dark:text-white">크리에이터 핵심 노하우:</strong>{" "}
                {first.description}
              </p>

              {/* Node Flow Strip */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">
                  파이프라인 흐름:
                </span>
                {first.pipeline.nodes.map((node, idx) => (
                  <React.Fragment key={idx}>
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-white dark:bg-white/10 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-white/10 shadow-2xs">
                      {node.toolNameKo || node.toolId}
                    </span>
                    {idx < first.pipeline.nodes.length - 1 && (
                      <ChevronRight className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-xs text-slate-500 font-medium">
                  제작자: <strong className="text-slate-800 dark:text-slate-200">{first.author.name}</strong> ({first.author.badge || "Verified"})
                </div>

                <div className="flex items-center gap-2.5 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => handleInspect(first)}
                    className="flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 bg-white dark:bg-white/5 border border-slate-200/80 dark:border-white/10 hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    인스펙터에서 열기
                  </button>

                  <button
                    type="button"
                    onClick={() => handleFork(first)}
                    className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-5 py-2 rounded-xl text-xs font-black text-white bg-[#FF4200] hover:bg-[#E03A00] transition-colors shadow-xs cursor-pointer"
                  >
                    <GitFork className="w-3.5 h-3.5" />
                    <span>1위 파이프라인 원클릭 복제 (Fork & Run)</span>
                  </button>
                </div>
              </div>
            </div>

            {/* ──────────────────────────────────────────────────────────── */}
            {/* 🥈 2위 & 🥉 3위 카드 (2열 나란히 정돈)                         */}
            {/* ──────────────────────────────────────────────────────────── */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Rank 2 (Silver) */}
              <div className="p-5 rounded-2xl border border-slate-300 dark:border-slate-700 bg-gradient-to-br from-slate-50/80 via-white to-slate-100/30 dark:from-slate-900/30 dark:via-[#1c1d21] dark:to-slate-900/20 shadow-2xs space-y-3 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg text-xs font-bold bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200">
                      <Medal className="w-3.5 h-3.5 text-slate-500" />
                      <span>2위 SILVER</span>
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300">
                      🔥 {second.stats.runsCount.toLocaleString()}회
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1">
                    {second.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-1">
                    {second.description}
                  </p>

                  <div className="mt-3 flex items-center gap-1 flex-wrap">
                    {second.pipeline.nodes.map((node, idx) => (
                      <React.Fragment key={idx}>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white dark:bg-white/5 border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-300">
                          {node.toolNameKo || node.toolId}
                        </span>
                        {idx < second.pipeline.nodes.length - 1 && (
                          <ChevronRight className="w-2.5 h-2.5 text-slate-400 shrink-0" />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200/60 dark:border-white/5 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-400 truncate">
                    by {second.author.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleFork(second)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 transition-colors shadow-2xs cursor-pointer"
                  >
                    <GitFork className="w-3 h-3" />
                    <span>복제 실행</span>
                  </button>
                </div>
              </div>

              {/* Rank 3 (Bronze) */}
              <div className="p-5 rounded-2xl border border-orange-200 dark:border-orange-800/60 bg-gradient-to-br from-orange-50/50 via-white to-amber-50/20 dark:from-orange-950/20 dark:via-[#1c1d21] dark:to-orange-950/10 shadow-2xs space-y-3 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg text-xs font-bold bg-orange-100 dark:bg-orange-950/40 text-orange-800 dark:text-orange-300">
                      <Medal className="w-3.5 h-3.5 text-orange-600" />
                      <span>3위 BRONZE</span>
                    </span>
                    <span className="text-xs font-mono font-bold text-orange-700 dark:text-orange-400">
                      🔥 {third.stats.runsCount.toLocaleString()}회
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1">
                    {third.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-1">
                    {third.description}
                  </p>

                  <div className="mt-3 flex items-center gap-1 flex-wrap">
                    {third.pipeline.nodes.map((node, idx) => (
                      <React.Fragment key={idx}>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white dark:bg-white/5 border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-300">
                          {node.toolNameKo || node.toolId}
                        </span>
                        {idx < third.pipeline.nodes.length - 1 && (
                          <ChevronRight className="w-2.5 h-2.5 text-orange-400 shrink-0" />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-orange-100 dark:border-white/5 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-400 truncate">
                    by {third.author.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleFork(third)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 transition-colors shadow-2xs cursor-pointer"
                  >
                    <GitFork className="w-3 h-3" />
                    <span>복제 실행</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Modal Footer: Creator Incentive CTA */}
          <div className="p-4 sm:p-5 px-6 sm:px-7 bg-slate-50 dark:bg-white/[0.02] border-t border-slate-100 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <Trophy className="w-4 h-4 text-amber-500 shrink-0" />
              <span>
                내 노하우가 주간 1위로 선정되면 <strong>매주 최대 +5,000P 로열티 보너스</strong>가 지급됩니다!
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                closeModal();
                openSubmitModal();
              }}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-bold text-slate-800 dark:text-slate-100 bg-white dark:bg-white/10 border border-slate-200/80 dark:border-white/10 hover:border-[#FF4200]/50 transition-colors shadow-2xs cursor-pointer shrink-0"
            >
              <Plus className="w-3.5 h-3.5 text-[#FF4200]" />
              <span>나도 노하우 등록하기 (+100P)</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
