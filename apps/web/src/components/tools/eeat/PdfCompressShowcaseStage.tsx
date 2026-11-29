import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Minimize2,
  FileText,
  CheckCircle2,
  FolderDown,
  RefreshCw,
  Zap,
  ArrowRight,
  TrendingDown,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

export function PdfCompressShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isCompressed, setIsCompressed] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 압축 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: 압축 전 대용량 원본 노출
    setIsCompressed(false);

    // 2단계: 1.0초 후 초경량 압축 완료본으로 자동 전환
    const timer1 = setTimeout(() => {
      setIsCompressed(true);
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

  const toggleCompress = () => {
    setIsCompressed((prev) => !prev);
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
                <Minimize2 className="w-4 h-4 text-violet-600" />
                SMART VECTOR COMPRESSION ENGINE
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-violet-600 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                -91.3% COMPRESSION
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-violet-50 dark:bg-violet-950/40 border border-violet-200/60 dark:border-violet-800/40 text-xs font-mono font-bold text-violet-700 dark:text-violet-300">
            <TrendingDown className="w-3.5 h-3.5" />
            <span>용량 절감: 44.4 MB 절감 완료</span>
          </div>
          <button
            type="button"
            onClick={toggleCompress}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isCompressed
                ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-violet-500/25 hover:opacity-95"
                : "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isCompressed ? "초경량 압축 완료 뷰" : "비압축 원본 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: Compression Comparison Frame ── */}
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
            <span>문서: 2026_글로벌_연례보고서_고화질.pdf</span>
          </span>
        </div>

        {/* Dynamic Metric Comparison Card */}
        <div
          onClick={toggleCompress}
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
                isCompressed ? "bg-violet-50 dark:bg-violet-950/60 text-violet-600" : "bg-slate-100 dark:bg-slate-800 text-slate-600"
              )}>
                <Minimize2 className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white">
                  2026 Global Annual Report (연례보고서)
                </span>
                <div className="text-[10px] font-mono text-slate-400">PDF OPTIMIZATION ENGINE</div>
              </div>
            </div>
            <span className={cn(
              "text-[10px] font-mono px-2.5 py-1 rounded-md font-bold border transition-colors",
              isCompressed
                ? "bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-800"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 border-slate-200"
            )}>
              {isCompressed ? "COMPRESSED (-91.3%)" : "ORIGINAL (HEAVY)"}
            </span>
          </div>

          {/* Size Comparison Bar */}
          <div className="space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between text-slate-500">
              <span className="font-bold">파일 용량 변화 대조</span>
              <span className={cn(
                "font-bold transition-colors",
                isCompressed ? "text-violet-600 dark:text-violet-400" : "text-rose-500"
              )}>
                {isCompressed ? "4.2 MB (이메일 첨부 즉시 가능)" : "48.6 MB (대용량 첨부 제한 초과)"}
              </span>
            </div>

            {/* Visual Gauge Bar */}
            <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden relative">
              <div
                className={cn(
                  "h-full rounded-full transition-all duration-700",
                  isCompressed
                    ? "w-[8.7%] bg-gradient-to-r from-violet-500 to-indigo-500"
                    : "w-full bg-rose-500"
                )}
              />
            </div>

            {/* Specs Breakdown */}
            <div className="grid grid-cols-2 gap-2 pt-2">
              <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
                <div className="text-[10px] text-slate-400">래스터 이미지 리샘플링</div>
                <div className="font-bold text-slate-700 dark:text-slate-300">
                  {isCompressed ? "스마트 150 DPI 다운샘플" : "원본 600 DPI 미최적화"}
                </div>
              </div>
              <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
                <div className="text-[10px] text-slate-400">텍스트 벡터 선명도</div>
                <div className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>가독성·선명도 유지</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Quality Tag */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>웹 최적화: 스마트 스트림 압축</span>
            <span className="text-violet-600 dark:text-violet-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>{isCompressed ? "초경량 최적화 완료" : "대용량 비압축"}</span>
            </span>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-lg mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-violet-600" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 압축본:</span>
            <span className="text-violet-600 dark:text-violet-400 font-bold">2026_글로벌_연례보고서_압축본.pdf</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">HTTPS 처리 · 1시간 뒤 자동 삭제</span>
            <span className="px-2 py-0.5 rounded bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-800 text-[10px] font-black">
              4.2 MB EXPORT
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 카드를 클릭하면 비압축 원본(48.6MB)과 초경량 압축본(4.2MB) 상태가 실시간 토글됩니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
