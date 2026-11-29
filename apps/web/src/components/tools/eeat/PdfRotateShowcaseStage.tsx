import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  RotateCw,
  RotateCcw,
  CheckCircle2,
  FolderDown,
  RefreshCw,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface PageRotateItem {
  num: number;
  title: string;
  defaultAngle: number;
  currentAngle: number;
}

const INITIAL_ROTATED_PAGES: PageRotateItem[] = [
  { num: 1, title: "세금계산서 (스캔 90° 회전 필요)", defaultAngle: 90, currentAngle: 0 },
  { num: 2, title: "입금증 (스캔 270° 회전 필요)", defaultAngle: 270, currentAngle: 0 },
  { num: 3, title: "계약서 (정상 정방향 0°)", defaultAngle: 0, currentAngle: 0 },
  { num: 4, title: "도면 (스캔 180° 상하반전 필요)", defaultAngle: 180, currentAngle: 0 },
];

export function PdfRotateShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pages, setPages] = useState<PageRotateItem[]>(INITIAL_ROTATED_PAGES);
  const [isFixed, setIsFixed] = useState(true); // true: 0도 정방향, false: 삐딱한 원본 스캔 각도
  const [activePageIndex, setActivePageIndex] = useState<number>(0);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 수평 정렬 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: 삐딱한 원본 각도 노출
    setIsFixed(false);

    // 2단계: 1.0초 후 수평 0도 정방향으로 일괄 회전 보정
    const timer1 = setTimeout(() => {
      setIsFixed(true);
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

  const toggleRotateState = () => {
    setIsFixed((prev) => !prev);
  };

  const rotateSinglePage = (idx: number, delta: number) => {
    setPages((prev) =>
      prev.map((p, i) =>
        i === idx ? { ...p, currentAngle: (p.currentAngle + delta + 360) % 360 } : p
      )
    );
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-slate-50/90 dark:bg-slate-900/90 p-4 sm:p-6 md:p-8 space-y-6 select-none overflow-hidden"
    >
      {/* ── Top Telemetry & SnapCut Signature Hub ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-3.5 h-3.5 rounded-full bg-indigo-600 animate-pulse shadow-[0_0_12px_rgba(79,70,229,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tracking-wider flex items-center gap-1.5">
                <RotateCw className="w-4 h-4 text-indigo-600" />
                PDF PAGE ROTATE ENGINE
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-indigo-600 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                PAGE ROTATE
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200/60 dark:border-indigo-800/40 text-xs font-mono font-bold text-indigo-700 dark:text-indigo-300">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>정렬 상태: {isFixed ? "수평 정렬 (0° 정방향)" : "삐딱한 스캔 원본"}</span>
          </div>
          <button
            type="button"
            onClick={toggleRotateState}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isFixed
                ? "bg-gradient-to-r from-indigo-500 to-indigo-600 text-white shadow-indigo-500/25 hover:opacity-95"
                : "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isFixed ? "0° 수평 보정 완료 뷰" : "스캔 원본 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: 4-Page Rotation Deck ── */}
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
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            <span>문서: 2026_세무_및_영수증_스캔본.pdf (총 4p)</span>
          </span>
        </div>

        {/* ── 4-Grid Rotating Document Sheets ── */}
        <div className="relative w-full max-w-2xl flex flex-col items-center justify-center py-4">
          <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4 relative z-10">
            {pages.map((page, idx) => {
              const displayAngle = isFixed ? 0 : page.defaultAngle;
              const isActive = activePageIndex === idx;

              return (
                <div
                  key={page.num}
                  onClick={() => setActivePageIndex(idx)}
                  className={cn(
                    "relative rounded-2xl border p-3.5 sm:p-4 flex flex-col justify-between shadow-md transition-all duration-300 cursor-pointer overflow-hidden backdrop-blur-md bg-white dark:bg-slate-900",
                    isActive
                      ? "border-indigo-400 ring-2 ring-indigo-400/40 shadow-xl scale-102 bg-indigo-50/20 dark:bg-indigo-950/30"
                      : "border-slate-200 dark:border-slate-800 opacity-85 hover:opacity-100"
                  )}
                  style={{ minHeight: '210px' }}
                >
                  {/* Header */}
                  <div className="flex items-center justify-between z-10">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-black bg-indigo-600 text-white shadow-xs">
                      P.{page.num}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-indigo-600 dark:text-indigo-400">
                      {displayAngle}°
                    </span>
                  </div>

                  {/* Rotatable Page Simulation */}
                  <div className="relative my-2 h-24 flex items-center justify-center overflow-hidden">
                    <motion.div
                      animate={{ rotate: displayAngle }}
                      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                      className="w-16 h-20 bg-slate-50 dark:bg-slate-800 border-2 border-indigo-200 dark:border-indigo-800 rounded-lg p-1.5 flex flex-col justify-between shadow-xs select-none"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[6px] font-mono font-black text-indigo-600">DOC</span>
                        <span className="w-1 h-1 rounded-full bg-indigo-500" />
                      </div>
                      <div className="space-y-1">
                        <div className="h-1 bg-slate-300 dark:bg-slate-700 rounded w-full" />
                        <div className="h-1 bg-slate-300 dark:bg-slate-700 rounded w-4/5" />
                        <div className="h-1 bg-slate-300 dark:bg-slate-700 rounded w-3/4" />
                      </div>
                      <span className="text-[5px] font-mono text-center text-slate-400">A4 300DPI</span>
                    </motion.div>
                  </div>

                  {/* Individual Control Buttons */}
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        rotateSinglePage(idx, -90);
                      }}
                      className="p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-indigo-600"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-bold text-slate-700 dark:text-slate-300 truncate max-w-[60px]">
                      {page.title.split(' ')[0]}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        rotateSinglePage(idx, 90);
                      }}
                      className="p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-indigo-600"
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-xl mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-indigo-600" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 새 문서:</span>
            <span className="text-indigo-600 dark:text-indigo-400 font-bold">2026_세무_및_영수증_회전보정본.pdf</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">4장 전수 수평 정렬 (0° 확정)</span>
            <span className="px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-[10px] font-black">
              METADATA ROTATE
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 회전 보정 버튼을 누르거나 각 카드 하단 화살표를 눌러 90°씩 개별 회전할 수 있습니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
