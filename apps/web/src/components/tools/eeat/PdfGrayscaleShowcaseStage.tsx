import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Palette,
  Droplets,
  CheckCircle2,
  FolderDown,
  RefreshCw,
  Printer,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

export function PdfGrayscaleShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isGrayscale, setIsGrayscale] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 흑백 변환 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: 풀컬러 원본 상태 노출
    setIsGrayscale(false);

    // 2단계: 1.0초 후 흑백 그레이스케일로 자동 전환
    const timer1 = setTimeout(() => {
      setIsGrayscale(true);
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

  const toggleGrayscale = () => {
    setIsGrayscale((prev) => !prev);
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
          <div className="w-3.5 h-3.5 rounded-full bg-slate-700 dark:bg-slate-300 animate-pulse shadow-[0_0_12px_rgba(100,116,139,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tracking-wider flex items-center gap-1.5">
                <Palette className="w-4 h-4 text-slate-700 dark:text-slate-300" />
                PURE MONOCHROME CONVERSION ENGINE (PDF 흑백/그레이스케일 변환)
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-slate-800 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                K-100% GRAYSCALE
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
            <Droplets className="w-3.5 h-3.5" />
            <span>토너 절감: {isGrayscale ? "잉크 소모 최대 80% 절약" : "풀컬러 4색 잉크 소모"}</span>
          </div>
          <button
            type="button"
            onClick={toggleGrayscale}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isGrayscale
                ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 shadow-slate-700/25 hover:opacity-95"
                : "bg-gradient-to-r from-amber-500 to-rose-500 text-white hover:opacity-90"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isGrayscale ? "흑백 그레이스케일 뷰" : "풀컬러 원본 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: Grayscale Comparison Frame ── */}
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
            <span className="w-2 h-2 rounded-full bg-slate-600 animate-pulse" />
            <span>문서: 2026_기업_브로슈어_프린트제출용.pdf</span>
          </span>
        </div>

        {/* Comparison Document Card */}
        <div
          onClick={toggleGrayscale}
          className={cn(
            "relative w-full max-w-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-2xl shadow-xl border border-slate-200/90 dark:border-slate-700 p-6 sm:p-8 space-y-5 select-none cursor-pointer transition-all duration-300 overflow-hidden",
            isHovered && "shadow-2xl translate-y-[-2px]"
          )}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-2.5">
              <div className={cn(
                "w-7 h-7 rounded-lg flex items-center justify-center transition-colors",
                isGrayscale ? "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300" : "bg-amber-50 dark:bg-amber-950/60 text-amber-600"
              )}>
                <Printer className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white">
                  2026 Company Brochure Print Deck
                </span>
                <div className="text-[10px] font-mono text-slate-400">COLOR SPACE: {isGrayscale ? "DeviceGray (8-bit)" : "DeviceRGB / CMYK"}</div>
              </div>
            </div>
            <span className={cn(
              "text-[10px] font-mono px-2.5 py-1 rounded-md font-bold border transition-colors",
              isGrayscale
                ? "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-600"
                : "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"
            )}>
              {isGrayscale ? "MONOCHROME K-100%" : "FULL COLOR"}
            </span>
          </div>

          {/* Color Channel Visualizer */}
          <div className="space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between text-slate-500">
              <span className="font-bold">색상 채널 및 잉크 프로파일</span>
              <span className={cn(
                "font-bold transition-colors",
                isGrayscale ? "text-slate-700 dark:text-slate-300" : "text-amber-600 dark:text-amber-400"
              )}>
                {isGrayscale ? "단일 블랙 채널 (컬러 잉크 절약)" : "4색 CMYK 혼합 분판 (고비용)"}
              </span>
            </div>

            {/* Visual Color Chips */}
            <div className="p-3 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-500">적용된 팔레트 스펙트럼:</span>
                <span className="font-bold text-slate-700 dark:text-slate-300">
                  {isGrayscale ? "256 단계 정밀 그레이스케일" : "1,670만 색상 풀컬러"}
                </span>
              </div>
              <div className="h-4 w-full rounded-md overflow-hidden flex transition-all duration-500">
                {isGrayscale ? (
                  <div className="w-full h-full bg-gradient-to-r from-black via-slate-500 to-white" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-r from-rose-500 via-amber-400 via-emerald-500 via-sky-500 to-violet-600" />
                )}
              </div>
            </div>

            {/* Diagnostic Metrics */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
                <div className="text-[10px] text-slate-400">텍스트 벡터 명암비</div>
                <div className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>고대비 선명도 유지</span>
                </div>
              </div>
              <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
                <div className="text-[10px] text-slate-400">인쇄 비용 절감률</div>
                <div className="font-bold text-slate-700 dark:text-slate-300">
                  {isGrayscale ? "컬러 대비 인쇄 비용 절감" : "정상 인쇄 비용"}
                </div>
              </div>
            </div>
          </div>

          {/* Footer Quality Tag */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>인쇄 규격: ISO 12647 모노크롬 표준</span>
            <span className="text-slate-700 dark:text-slate-300 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>{isGrayscale ? "그레이스케일 최적화" : "컬러 원본"}</span>
            </span>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-lg mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-slate-700 dark:text-slate-300" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 흑백본:</span>
            <span className="text-slate-700 dark:text-slate-300 font-bold">2026_브로슈어_모노크롬.pdf</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">흑백 인쇄 제출 규격 호환</span>
            <span className="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 text-[10px] font-black">
              MONO EXPORT
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 카드를 클릭하면 풀컬러 원본과 모노크롬 그레이스케일 상태가 실시간 토글됩니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
