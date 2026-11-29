import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutGrid,
  FileText,
  CheckCircle2,
  FolderDown,
  RefreshCw,
  Printer,
  Sparkles,
  Layers,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

export function PdfNupShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [layoutMode, setLayoutMode] = useState<'4up' | '1up'>('4up');
  const [isHovered, setIsHovered] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 모아찍기 변환 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: 1-up 낱장 인쇄 상태 노출
    setLayoutMode('1up');

    // 2단계: 1.0초 후 4-up 유인물 모아찍기로 자동 전환
    const timer1 = setTimeout(() => {
      setLayoutMode('4up');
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

  const toggleLayout = () => {
    setLayoutMode((prev) => (prev === '4up' ? '1up' : '4up'));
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
          <div className="w-3.5 h-3.5 rounded-full bg-indigo-600 animate-pulse shadow-[0_0_12px_rgba(79,70,229,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tracking-wider flex items-center gap-1.5">
                <LayoutGrid className="w-4 h-4 text-indigo-600" />
                N-UP MULTI-PAGE IMPOSITION ENGINE (PDF 모아찍기 배치)
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-indigo-600 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                -75% PAPER SAVE
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200/60 dark:border-indigo-800/40 text-xs font-mono font-bold text-indigo-700 dark:text-indigo-300">
            <Layers className="w-3.5 h-3.5" />
            <span>용지 절감: {layoutMode === '4up' ? "4장 ➔ 1장 (75% 절감)" : "낱장 인쇄 (100% 소모)"}</span>
          </div>
          <button
            type="button"
            onClick={toggleLayout}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              layoutMode === '4up'
                ? "bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-indigo-500/25 hover:opacity-95"
                : "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{layoutMode === '4up' ? "4-up 모아찍기 뷰" : "1-up 낱장 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: N-up Multi-Page Imposition Frame ── */}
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
            <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse" />
            <span>문서: 2026_신제품_발표자료_슬라이드_48p.pdf</span>
          </span>
        </div>

        {/* Sheet Card Simulation */}
        <div
          onClick={toggleLayout}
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
                layoutMode === '4up' ? "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600" : "bg-slate-100 dark:bg-slate-800 text-slate-600"
              )}>
                <Printer className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white">
                  Presentation Handout Deck (유인물 배포본)
                </span>
                <div className="text-[10px] font-mono text-slate-400">IMPOSITION GRID: {layoutMode === '4up' ? "2x2 (4 Pages Per Sheet)" : "1x1 (Single Page)"}</div>
              </div>
            </div>
            <span className={cn(
              "text-[10px] font-mono px-2.5 py-1 rounded-md font-bold border transition-colors",
              layoutMode === '4up'
                ? "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 border-slate-200"
            )}>
              {layoutMode === '4up' ? "4-UP HANDOUT" : "1-UP SINGLE"}
            </span>
          </div>

          {/* Visual N-up Page Layout Grid */}
          <div className="relative h-44 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/60 p-3 flex items-center justify-center">
            {layoutMode === '4up' ? (
              <motion.div
                key="4up"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full grid grid-cols-2 grid-rows-2 gap-2"
              >
                {[1, 2, 3, 4].map((num) => (
                  <div
                    key={num}
                    className="rounded-md border border-indigo-200 dark:border-indigo-800 bg-white dark:bg-slate-900 p-2 flex flex-col justify-between shadow-2xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] font-mono font-bold text-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 px-1 rounded">
                        P.{num}
                      </span>
                      <div className="w-2 h-2 rounded-full bg-indigo-400" />
                    </div>
                    <div className="space-y-1">
                      <div className="h-1.5 w-3/4 bg-slate-200 dark:bg-slate-700 rounded" />
                      <div className="h-1 w-full bg-slate-100 dark:bg-slate-800 rounded" />
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="1up"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="w-28 h-36 rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 p-3 flex flex-col justify-between shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-mono font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 px-1.5 rounded">
                    P.1
                  </span>
                  <div className="w-2 h-2 rounded-full bg-slate-400" />
                </div>
                <div className="space-y-1.5">
                  <div className="h-2 w-3/4 bg-slate-200 dark:bg-slate-700 rounded" />
                  <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded" />
                  <div className="h-1.5 w-5/6 bg-slate-100 dark:bg-slate-800 rounded" />
                </div>
              </motion.div>
            )}
          </div>

          {/* Diagnostic Metrics */}
          <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-xs">
            <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <div className="text-[10px] text-slate-400">총 인쇄 장수 (48페이지 기준)</div>
              <div className="font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                <span>{layoutMode === '4up' ? "단 12장으로 인쇄 완료" : "48장 대량 인쇄"}</span>
              </div>
            </div>
            <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <div className="text-[10px] text-slate-400">배포 편의성</div>
              <div className="font-bold text-slate-700 dark:text-slate-300">
                {layoutMode === '4up' ? "회의 참석자용 핸드아웃 최적" : "두꺼운 유인물 뭉치"}
              </div>
            </div>
          </div>

          {/* Footer Quality Tag */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>출력 옵션: 가로 2행 x 세로 2열 4-up 그리드</span>
            <span className="text-indigo-600 dark:text-indigo-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>{layoutMode === '4up' ? "용지 75% 절약 모드" : "낱장 기본 모드"}</span>
            </span>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-lg mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-indigo-600" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 유인물본:</span>
            <span className="text-indigo-600 dark:text-indigo-400 font-bold">2026_발표자료_4up_유인물.pdf</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">A4 규격 자동 맞춤</span>
            <span className="px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-[10px] font-black">
              4-UP EXPORT
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 카드를 클릭하면 4-up 모아찍기와 1-up 낱장 상태가 실시간 토글됩니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
