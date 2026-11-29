import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Binary,
  CheckCircle2,
  FolderDown,
  RefreshCw,
  Sliders,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

export function PdfNumberingShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasNumbers, setHasNumbers] = useState(true);
  const [position, setPosition] = useState<'bottom-center' | 'bottom-right' | 'top-right'>('bottom-center');
  const [format, setFormat] = useState<'dash' | 'plain' | 'page_of'>('dash');
  const [isHovered, setIsHovered] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 넘버링 레이저 삽입 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: 번호 없는 원본 노출
    setHasNumbers(false);

    // 2단계: 1.0초 후 하단 중앙에 번호 자동 매김
    const timer1 = setTimeout(() => {
      setHasNumbers(true);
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

  const toggleNumbering = () => {
    setHasNumbers((prev) => !prev);
  };

  const getPageNumberText = (num: number) => {
    if (format === 'dash') return `- 0${num} -`;
    if (format === 'plain') return `${num}`;
    return `Page ${num} of 12`;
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
          <div className="w-3.5 h-3.5 rounded-full bg-purple-600 animate-pulse shadow-[0_0_12px_rgba(147,51,234,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tracking-wider flex items-center gap-1.5">
                <Binary className="w-4 h-4 text-purple-600" />
                AUTO PAGE NUMBERING ENGINE
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-purple-600 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                AUTO INDEX
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200/60 dark:border-purple-800/40 text-xs font-mono font-bold text-purple-700 dark:text-purple-300">
            <Sliders className="w-3.5 h-3.5" />
            <span>위치: 하단 중앙 (Footer Center)</span>
          </div>
          <button
            type="button"
            onClick={toggleNumbering}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              hasNumbers
                ? "bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-purple-500/25 hover:opacity-95"
                : "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{hasNumbers ? "번호 삽입 완료 뷰" : "번호 없는 원본 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: Dual Spread Document Sheets ── */}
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
            <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
            <span>문서: 2026_연간_학술지_원고.pdf (총 12p)</span>
          </span>
        </div>

        {/* ── Dual Spread Sheet Layout (Left / Right) ── */}
        <div className="relative w-full max-w-xl flex items-center justify-center gap-4 sm:gap-6 py-4">
          {/* Left Page (01) */}
          <div
            onClick={toggleNumbering}
            className={cn(
              "relative flex-1 bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-700 rounded-2xl shadow-lg p-4 sm:p-6 flex flex-col justify-between cursor-pointer transition-all duration-300",
              isHovered && "shadow-xl translate-y-[-2px]"
            )}
            style={{ minHeight: '260px' }}
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
              <span className="text-[10px] font-mono font-bold text-slate-400">PAGE LEFT</span>
              <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500">
                제 1 장 개요
              </span>
            </div>

            <div className="space-y-2 opacity-70 my-3">
              <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded w-full" />
              <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded w-5/6" />
              <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded w-4/6" />
              <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded w-full" />
            </div>

            {/* Injected Page Number Footer */}
            <div className="pt-2 border-t border-purple-100 dark:border-purple-900/40 flex items-center justify-center">
              {hasNumbers ? (
                <motion.span
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="px-2.5 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 text-[11px] font-mono font-black border border-purple-200 dark:border-purple-800 shadow-2xs"
                >
                  {getPageNumberText(1)}
                </motion.span>
              ) : (
                <span className="text-[10px] font-mono text-slate-300 dark:text-slate-600">번호 없음</span>
              )}
            </div>
          </div>

          {/* Right Page (02) */}
          <div
            onClick={toggleNumbering}
            className={cn(
              "relative flex-1 bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-700 rounded-2xl shadow-lg p-4 sm:p-6 flex flex-col justify-between cursor-pointer transition-all duration-300",
              isHovered && "shadow-xl translate-y-[-2px]"
            )}
            style={{ minHeight: '260px' }}
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
              <span className="text-[10px] font-mono font-bold text-slate-400">PAGE RIGHT</span>
              <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500">
                제 2 장 연구방법
              </span>
            </div>

            <div className="space-y-2 opacity-70 my-3">
              <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded w-full" />
              <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded w-4/6" />
              <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded w-5/6" />
              <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded w-full" />
            </div>

            {/* Injected Page Number Footer */}
            <div className="pt-2 border-t border-purple-100 dark:border-purple-900/40 flex items-center justify-center">
              {hasNumbers ? (
                <motion.span
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="px-2.5 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 text-[11px] font-mono font-black border border-purple-200 dark:border-purple-800 shadow-2xs"
                >
                  {getPageNumberText(2)}
                </motion.span>
              ) : (
                <span className="text-[10px] font-mono text-slate-300 dark:text-slate-600">번호 없음</span>
              )}
            </div>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-xl mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-purple-600" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 새 문서:</span>
            <span className="text-purple-600 dark:text-purple-400 font-bold">2026_연간_학술지_원고_페이지번호본.pdf</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">12장 전수 인덱싱 완료</span>
            <span className="px-2 py-0.5 rounded bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 text-[10px] font-black">
              AUTO NUMBERING
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 번호 매기기 버튼을 누르거나 시트를 클릭하여 페이지 번호 일괄 삽입을 토글할 수 있습니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
