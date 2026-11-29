import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  CheckCircle2,
  FolderDown,
  RefreshCw,
  Printer,
  Sparkles,
  BookMarked,
  ArrowRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

export function PdfBookletShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isBooklet, setIsBooklet] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 소책자 제본 배열 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: 단순 순차 인쇄 상태 노출
    setIsBooklet(false);

    // 2단계: 1.0초 후 중철 제본용 마주보는 스프레드 배열로 자동 전환
    const timer1 = setTimeout(() => {
      setIsBooklet(true);
    }, 1000);

    // 3단계: 완료 후 인터랙션 대기 모드로 전환
    const timer2 = setTimeout(() => {
      setAutoSweepActive(false);
    }, 1400);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAutoSweptRef.current) {
            triggerAutoSweep();
          }
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [triggerAutoSweep]);

  const toggleBooklet = () => {
    setIsBooklet((prev) => !prev);
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full bg-slate-50/90 dark:bg-slate-900/90 p-4 sm:p-6 md:p-8 space-y-6 select-none overflow-hidden"
    >
      {/* ── Top Telemetry & SnapCut Signature Hub ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-3.5 h-3.5 rounded-full bg-violet-600 animate-pulse shadow-[0_0_12px_rgba(139,92,246,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tracking-wider flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-violet-600" />
                SADDLE-STITCH BOOKLET IMPOSITION ENGINE (PDF 소책자 중철 제본)
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-violet-600 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                SADDLE-STITCH READY
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-violet-50 dark:bg-violet-950/40 border border-violet-200/60 dark:border-violet-800/40 text-xs font-mono font-bold text-violet-700 dark:text-violet-300">
            <BookMarked className="w-3.5 h-3.5" />
            <span>제본 방식: {isBooklet ? "중철 제본 양면 스프레드" : "단순 낱장 출력"}</span>
          </div>
          <button
            type="button"
            onClick={toggleBooklet}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isBooklet
                ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-violet-500/25 hover:opacity-95"
                : "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isBooklet ? "소책자 제본 뷰" : "순차 페이지 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: Booklet Imposition Comparison Frame ── */}
      <div className="relative min-h-[380px] sm:min-h-[440px] md:min-h-[480px] rounded-2xl bg-white dark:bg-slate-950 border border-slate-200/90 dark:border-slate-800 shadow-sm flex flex-col items-center justify-center p-4 sm:p-8 overflow-hidden">
        {/* Subtle Background Grid */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(rgba(15,23,42,0.3) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        {/* Source File Badge */}
        <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-white/90 dark:bg-black/80 backdrop-blur-md border border-slate-200/90 dark:border-white/10 text-slate-700 dark:text-slate-300 text-[11px] font-mono flex items-center gap-1.5 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-violet-600 animate-pulse" />
            <span>문서: 2026_회사_소개서_16p_중철대상.pdf</span>
          </span>
        </div>

        {/* Booklet Spread Card Simulation */}
        <div
          onClick={toggleBooklet}
          className={cn(
            "relative w-full max-w-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-2xl shadow-xl border border-slate-200/90 dark:border-slate-700 p-6 sm:p-8 space-y-4 select-none cursor-pointer transition-all duration-300 overflow-hidden",
            isHovered && "shadow-2xl translate-y-[-2px]"
          )}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-2.5">
              <div className={cn(
                "w-7 h-7 rounded-lg flex items-center justify-center transition-colors",
                isBooklet ? "bg-violet-50 dark:bg-violet-950/60 text-violet-600" : "bg-slate-100 dark:bg-slate-800 text-slate-600"
              )}>
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white">
                  Company Introduction Booklet (16 Pages)
                </span>
                <div className="text-[10px] font-mono text-slate-400">IMPOSITION ORDER: {isBooklet ? "Saddle-Stitch Pairs [16|1], [2|15]" : "Sequential [1|2], [3|4]"}</div>
              </div>
            </div>
            <span className={cn(
              "text-[10px] font-mono px-2.5 py-1 rounded-md font-bold border transition-colors",
              isBooklet
                ? "bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-800"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 border-slate-200"
            )}>
              {isBooklet ? "BOOKLET SPREAD" : "SEQUENTIAL"}
            </span>
          </div>

          {/* Visual Book Spread Simulation */}
          <div className="relative h-44 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/60 p-3 flex items-center justify-center">
            {isBooklet ? (
              <motion.div
                key="booklet"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full flex items-center justify-center gap-1.5"
              >
                {/* Left Page (Last page 16) */}
                <div className="w-1/2 h-full rounded-l-lg border-y border-l border-violet-300 dark:border-violet-700 bg-white dark:bg-slate-900 p-3 flex flex-col justify-between shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono font-bold text-violet-600 bg-violet-50 dark:bg-violet-950/60 px-1.5 rounded">
                      뒷표지 (Page 16)
                    </span>
                    <span className="text-[8px] font-mono text-slate-400">좌측</span>
                  </div>
                  <div className="space-y-1">
                    <div className="h-1.5 w-3/4 bg-slate-200 dark:bg-slate-700 rounded" />
                    <div className="h-1 w-full bg-slate-100 dark:bg-slate-800 rounded" />
                    <div className="h-1 w-2/3 bg-slate-100 dark:bg-slate-800 rounded" />
                  </div>
                  <div className="text-[8px] font-mono text-slate-400">BACK COVER</div>
                </div>

                {/* Center Fold / Spine */}
                <div className="w-1 h-full bg-slate-300 dark:bg-slate-600 rounded-full flex flex-col justify-around py-3">
                  <div className="w-1 h-3 bg-violet-500 rounded-full mx-auto" />
                  <div className="w-1 h-3 bg-violet-500 rounded-full mx-auto" />
                </div>

                {/* Right Page (First page 1) */}
                <div className="w-1/2 h-full rounded-r-lg border-y border-r border-violet-300 dark:border-violet-700 bg-white dark:bg-slate-900 p-3 flex flex-col justify-between shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[8px] font-mono text-slate-400">우측</span>
                    <span className="text-[9px] font-mono font-bold text-violet-600 bg-violet-50 dark:bg-violet-950/60 px-1.5 rounded">
                      앞표지 (Page 1)
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="h-1.5 w-4/5 bg-slate-200 dark:bg-slate-700 rounded" />
                    <div className="h-1 w-full bg-slate-100 dark:bg-slate-800 rounded" />
                    <div className="h-1 w-1/2 bg-slate-100 dark:bg-slate-800 rounded" />
                  </div>
                  <div className="text-[8px] font-mono text-slate-400 text-right">FRONT COVER</div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="sequential"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full flex items-center justify-center gap-3"
              >
                <div className="w-28 h-36 rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 p-2.5 flex flex-col justify-between shadow-2xs">
                  <span className="text-[9px] font-mono font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 px-1 rounded">
                    Page 1
                  </span>
                  <div className="space-y-1">
                    <div className="h-1.5 w-3/4 bg-slate-200 dark:bg-slate-700 rounded" />
                    <div className="h-1 w-full bg-slate-100 dark:bg-slate-800 rounded" />
                  </div>
                  <div className="text-[8px] font-mono text-rose-500">접으면 순서 꼬임</div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400" />
                <div className="w-28 h-36 rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 p-2.5 flex flex-col justify-between shadow-2xs">
                  <span className="text-[9px] font-mono font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 px-1 rounded">
                    Page 2
                  </span>
                  <div className="space-y-1">
                    <div className="h-1.5 w-3/4 bg-slate-200 dark:bg-slate-700 rounded" />
                    <div className="h-1 w-full bg-slate-100 dark:bg-slate-800 rounded" />
                  </div>
                  <div className="text-[8px] font-mono text-slate-400">단순 다음장</div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Diagnostic Metrics */}
          <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-xs">
            <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <div className="text-[10px] text-slate-400">제본 가공 용이성</div>
              <div className="font-bold text-violet-600 dark:text-violet-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                <span>{isBooklet ? "접어서 스테이플러로 즉시 완성" : "별도 페이지 수동 셔플 필요"}</span>
              </div>
            </div>
            <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <div className="text-[10px] text-slate-400">양면 인쇄 규격</div>
              <div className="font-bold text-slate-700 dark:text-slate-300">
                {isBooklet ? "짧은 쪽 넘김(Flip on short edge)" : "일반 양면"}
              </div>
            </div>
          </div>

          {/* Footer Quality Tag */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>제본 규격: 4의 배수 자동 보정 (Blank Page 자동 삽입)</span>
            <span className="text-violet-600 dark:text-violet-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>{isBooklet ? "중철 제본 배열 완료" : "순차 페이지"}</span>
            </span>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-lg mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-violet-600" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 소책자본:</span>
            <span className="text-violet-600 dark:text-violet-400 font-bold">2026_소개서_소책자_중철본.pdf</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">양면 인쇄 제본용</span>
            <span className="px-2 py-0.5 rounded bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-800 text-[10px] font-black">
              BOOKLET EXPORT
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 카드를 클릭하면 소책자 마주보는 스프레드와 순차 페이지 상태가 실시간 토글됩니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
