import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Presentation,
  CheckCircle2,
  FolderDown,
  RefreshCw,
  Move,
  Sparkles,
  FileCode2,
  Layers,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

export function PdfToPptShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPpt, setIsPpt] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 PDF ➔ PPT 객체 분해 복원 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: 객체가 고정된 잠긴 PDF 상태 노출
    setIsPpt(false);

    // 2단계: 1.0초 후 슬라이드 개별 객체로 분해된 PPT로 자동 복원
    const timer1 = setTimeout(() => {
      setIsPpt(true);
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

  const toggleFormat = () => {
    setIsPpt((prev) => !prev);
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
          <div className="w-3.5 h-3.5 rounded-full bg-amber-500 animate-pulse shadow-[0_0_12px_rgba(245,158,11,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tracking-wider flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-amber-500" />
                PDF SLIDE VECTOR RE-ASSEMBLY TO EDITABLE PPTX (PDF ➔ PPT 슬라이드 객체 분해 복원)
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-amber-500 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                EDITABLE SHAPES
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-800/40 text-xs font-mono font-bold text-amber-700 dark:text-amber-300">
            <Move className="w-3.5 h-3.5" />
            <span>객체 분해율: {isPpt ? "개별 도형/텍스트 편집 가능" : "선택 불가 (고정 슬라이드)"}</span>
          </div>
          <button
            type="button"
            onClick={toggleFormat}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isPpt
                ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-amber-500/25 hover:opacity-95"
                : "bg-red-600 text-white hover:bg-red-700 border border-red-500"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isPpt ? "PPT 편집 객체 뷰" : "PDF 고정 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: PDF Slide vs Decomposed PPTX Objects Frame ── */}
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
            <span className="w-2 h-2 rounded-full bg-red-600" />
            <span>원본: 2026_기업소개_피치덱.pdf</span>
          </span>
        </div>

        {/* Slide Canvas Simulation */}
        <div
          onClick={toggleFormat}
          className={cn(
            "relative w-full max-w-lg aspect-16/10 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-2xl shadow-xl border border-slate-200/90 dark:border-slate-700 p-6 sm:p-7 flex flex-col justify-between select-none cursor-pointer transition-all duration-300 overflow-hidden",
            isHovered && "shadow-2xl translate-y-[-2px]"
          )}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-slate-400">SLIDE 01 · PITCH PRESENTATION</span>
            </div>
            <span className={cn(
              "text-[10px] font-mono px-2 py-0.5 rounded font-bold border",
              isPpt
                ? "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"
                : "bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800"
            )}>
              {isPpt ? "DECOMPOSED SHAPES" : "FLATTENED PDF"}
            </span>
          </div>

          {/* Decomposed Elements Demonstration */}
          <div className="space-y-3 my-auto">
            {/* Element 1: Title Box with bounding handles */}
            <div className={cn(
              "p-2 rounded transition-all",
              isPpt ? "border border-dashed border-amber-500 bg-amber-50/30 dark:bg-amber-950/20" : "border-transparent"
            )}>
              <div className="flex items-center justify-between">
                <h4 className="text-base sm:text-lg font-black tracking-tight text-slate-900 dark:text-white">
                  글로벌 SaaS 시장의 게임 체인저
                </h4>
                {isPpt && <span className="text-[9px] font-mono text-amber-600 dark:text-amber-400 font-bold">[텍스트 박스 선택됨]</span>}
              </div>
            </div>

            {/* Element 2: 2 Column Sub Cards */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className={cn(
                "p-2.5 rounded-lg transition-all",
                isPpt
                  ? "border border-dashed border-amber-500/80 bg-white dark:bg-slate-800 shadow-xs"
                  : "bg-slate-50 dark:bg-slate-800/40 border border-transparent"
              )}>
                <div className="font-bold text-[11px] text-slate-700 dark:text-slate-300">
                  {isPpt ? "✏️ 객체 1: 연간 성장률 240%" : "연간 성장률 240%"}
                </div>
                <div className="text-[10px] text-slate-400 mt-1">
                  {isPpt ? "도형 크기 및 색상 변경 가능" : "수정 불가"}
                </div>
              </div>
              <div className={cn(
                "p-2.5 rounded-lg transition-all",
                isPpt
                  ? "border border-dashed border-amber-500/80 bg-white dark:bg-slate-800 shadow-xs"
                  : "bg-slate-50 dark:bg-slate-800/40 border border-transparent"
              )}>
                <div className="font-bold text-[11px] text-slate-700 dark:text-slate-300">
                  {isPpt ? "✏️ 객체 2: 유료 구독 유지율 92%" : "유료 구독 유지율 92%"}
                </div>
                <div className="text-[10px] text-slate-400 mt-1">
                  {isPpt ? "수치 직접 타이핑 수정 가능" : "수정 불가"}
                </div>
              </div>
            </div>
          </div>

          {/* Footer Quality Tag */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>엔진: 슬라이드 벡터 객체 리빌더</span>
            <span className="text-amber-600 dark:text-amber-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>{isPpt ? "슬라이드 개별 객체화 완료" : "잠긴 PDF"}</span>
            </span>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-lg mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-amber-500" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 파워포인트본:</span>
            <span className="text-amber-600 dark:text-amber-400 font-bold">2026_기업소개_편집가능.pptx</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">개별 도형/텍스트 분해</span>
            <span className="px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 text-[10px] font-black">
              PPTX EXPORT
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 슬라이드를 클릭하면 개별 객체가 분해된 PPT와 고정된 PDF 상태가 실시간 토글됩니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
