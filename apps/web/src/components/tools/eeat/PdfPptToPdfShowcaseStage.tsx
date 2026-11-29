import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Presentation,
  CheckCircle2,
  FolderDown,
  RefreshCw,
  Tv,
  Sparkles,
  FileCheck,
  MonitorPlay,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

export function PdfPptToPdfShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPdf, setIsPdf] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 PPT ➔ 발표 표준 PDF 변환 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: 폰트 누락 위험이 있는 PPT 상태 노출
    setIsPdf(false);

    // 2단계: 1.0초 후 폰트가 임베딩된 16:9 슬라이드 표준 PDF로 자동 변환
    const timer1 = setTimeout(() => {
      setIsPdf(true);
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
    setIsPdf((prev) => !prev);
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
          <div className="w-3.5 h-3.5 rounded-full bg-orange-600 animate-pulse shadow-[0_0_12px_rgba(234,88,12,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tracking-wider flex items-center gap-1.5">
                <Presentation className="w-4 h-4 text-orange-600" />
                POWERPOINT SLIDES TO PRESENTATION-READY PDF (PPT ➔ 발표 표준 PDF 변환)
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-orange-600 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                16:9 SLIDES PDF
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200/60 dark:border-orange-800/40 text-xs font-mono font-bold text-orange-700 dark:text-orange-300">
            <MonitorPlay className="w-3.5 h-3.5" />
            <span>투사 안정성: {isPdf ? "폰트 임베딩 레이아웃 고정" : "폰트 대체 깨짐 위험"}</span>
          </div>
          <button
            type="button"
            onClick={toggleFormat}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isPdf
                ? "bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-orange-500/25 hover:opacity-95"
                : "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isPdf ? "발표 PDF 뷰" : "PPT 슬라이드 원본 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: PPT Slide vs Vector PDF Simulation Frame ── */}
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
            <span className="w-2 h-2 rounded-full bg-orange-600" />
            <span>슬라이드: 2026_신제품_IR_발표자료.pptx</span>
          </span>
        </div>

        {/* Slide Card Simulation (16:9 Proportional Box) */}
        <div
          onClick={toggleFormat}
          className={cn(
            "relative w-full max-w-lg aspect-16/10 bg-slate-900 text-white rounded-2xl shadow-xl border border-slate-700 p-6 sm:p-7 flex flex-col justify-between select-none cursor-pointer transition-all duration-300 overflow-hidden",
            isHovered && "shadow-2xl translate-y-[-2px]"
          )}
        >
          {/* Subtle Stage Lighting Gradient */}
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-orange-600/20 rounded-full blur-3xl pointer-events-none" />

          {/* Slide Top Bar */}
          <div className="flex items-center justify-between z-10">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
              <span className="text-[11px] font-mono text-slate-400">SLIDE 04 / 24 · KEYNOTE FORMAT</span>
            </div>
            <span className={cn(
              "text-[10px] font-mono px-2.5 py-0.5 rounded font-bold border",
              isPdf
                ? "bg-orange-500/20 text-orange-400 border-orange-500/40"
                : "bg-rose-500/20 text-rose-400 border-rose-500/40"
            )}>
              {isPdf ? "FONTS EMBEDDED PDF" : "PPT UNPROTECTED"}
            </span>
          </div>

          {/* Slide Body Graphics */}
          <div className="space-y-3 z-10 my-auto">
            <div className="inline-block px-2.5 py-1 rounded bg-orange-500/20 border border-orange-500/40 text-[10px] font-mono font-bold text-orange-400">
              NEXT-GEN AI ACCELERATOR
            </div>
            <h3 className="text-lg sm:text-xl font-black tracking-tight text-white">
              웹 기반 문서 변환 파이프라인
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed max-w-md">
              {isPdf ? (
                <span>폰트와 벡터 다이어그램을 임베딩해 발표 환경에서도 서식을 안정적으로 유지합니다.</span>
              ) : (
                <span className="text-amber-400/90 font-mono text-[11px]">
                  ⚠️ 경고: 발표 PC에 폰트 미설치 시 굴림체로 강제 대체 및 줄바꿈 깨짐 위험 있음
                </span>
              )}
            </p>
          </div>

          {/* Slide Bottom Metrics */}
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-2 border-t border-slate-800 z-10">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>{isPdf ? "16:9 와이드스크린 고정" : "화면 비율 왜곡 위험"}</span>
            </span>
            <span className="text-orange-400 font-bold">
              {isPdf ? "인쇄 및 투사 안전" : "원본 PPTX"}
            </span>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-lg mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-orange-600" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 PDF본:</span>
            <span className="text-orange-600 dark:text-orange-400 font-bold">2026_신제품_IR_발표용.pdf</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">16:9 슬라이드 동결</span>
            <span className="px-2 py-0.5 rounded bg-orange-50 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800 text-[10px] font-black">
              PDF EXPORT
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 슬라이드를 클릭하면 발표용 PDF 표준 상태와 원본 PPT 슬라이드 상태가 실시간 토글됩니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
