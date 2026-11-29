import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldAlert,
  FileText,
  CheckCircle2,
  FolderDown,
  RefreshCw,
  Stamp,
  Lock,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

export function PdfWatermarkShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasWatermark, setHasWatermark] = useState(true);
  const [watermarkText, setWatermarkText] = useState('CONFIDENTIAL · 대외비');
  const [opacity, setOpacity] = useState(0.22);
  const [isHovered, setIsHovered] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 워터마크 각인 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: 무자국 원본 노출
    setHasWatermark(false);

    // 2단계: 1.0초 후 대외비 사선 워터마크 각인
    const timer1 = setTimeout(() => {
      setHasWatermark(true);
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

  const toggleWatermark = () => {
    setHasWatermark((prev) => !prev);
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
          <div className="w-3.5 h-3.5 rounded-full bg-rose-600 animate-pulse shadow-[0_0_12px_rgba(225,29,72,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tracking-wider flex items-center gap-1.5">
                <Stamp className="w-4 h-4 text-rose-600" />
                SECURITY WATERMARK ENGINE
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-rose-600 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                CONFIDENTIAL SEAL
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200/60 dark:border-rose-800/40 text-xs font-mono font-bold text-rose-700 dark:text-rose-300">
            <Lock className="w-3.5 h-3.5" />
            <span>대각선 텍스트 워터마크 (45° Diagonal)</span>
          </div>
          <button
            type="button"
            onClick={toggleWatermark}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              hasWatermark
                ? "bg-gradient-to-r from-rose-500 to-rose-600 text-white shadow-rose-500/25 hover:opacity-95"
                : "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{hasWatermark ? "워터마크 각인 뷰" : "무자국 원본 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: SnapCut Signature A4 Sheet with Watermark Overlay ── */}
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
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            <span>문서: 2026_신제품_핵심설계_대외비문서.pdf</span>
          </span>
        </div>

        {/* A4 Document Sheet Frame with Watermark */}
        <div
          onClick={toggleWatermark}
          className={cn(
            "relative w-full max-w-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-2xl shadow-xl border border-slate-200/90 dark:border-slate-700 p-6 sm:p-8 space-y-4 select-none cursor-pointer transition-all duration-300 overflow-hidden",
            isHovered && "shadow-2xl translate-y-[-2px]"
          )}
        >
          {/* Watermark Diagonal Overlay Matrix */}
          <AnimatePresence>
            {hasWatermark && (
              <motion.div
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 pointer-events-none z-10 flex flex-col items-center justify-center overflow-hidden"
              >
                {/* 3-Row Diagonal Watermark Pattern */}
                <div className="space-y-16 -rotate-30 transform scale-110 select-none">
                  {[1, 2, 3].map((row) => (
                    <div
                      key={row}
                      className="text-center font-black tracking-widest text-rose-600/30 dark:text-rose-400/25 whitespace-nowrap text-lg sm:text-2xl font-mono uppercase"
                    >
                      {watermarkText} · DO NOT COPY · {row}
                    </div>
                  ))}
                </div>

                {/* Center Security Seal Stamp */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full border-4 border-dashed border-rose-500/30 flex flex-col items-center justify-center text-rose-600/35 rotate-12">
                  <ShieldAlert className="w-8 h-8" />
                  <span className="text-[10px] font-black font-mono mt-1">CONFIDENTIAL</span>
                  <span className="text-[8px] font-mono">RESTRICTED</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Document Header */}
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-rose-50 dark:bg-rose-950/50 flex items-center justify-center text-rose-600">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white">
                  2026 차세대 하드웨어 설계 명세서
                </span>
                <div className="text-[10px] font-mono text-slate-400">SPEC-2026-CONFIDENTIAL</div>
              </div>
            </div>
            <span className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 font-bold border border-rose-200/60 dark:border-rose-800/40">
              INTERNAL USE ONLY
            </span>
          </div>

          {/* Dummy Paper Paragraph Lines */}
          <div className="space-y-2 opacity-70 py-1">
            <div className="h-2.5 bg-slate-100 dark:bg-slate-800 rounded w-full" />
            <div className="h-2.5 bg-slate-100 dark:bg-slate-800 rounded w-5/6" />
            <div className="h-2.5 bg-slate-100 dark:bg-slate-800 rounded w-4/6" />
            <div className="h-2.5 bg-slate-100 dark:bg-slate-800 rounded w-full" />
          </div>

          {/* Security Hash Stamp Tag */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>보안 등급: 1급 기밀 (AES-256)</span>
            <span className="text-rose-600 dark:text-rose-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              <span>워터마크 각인 활성</span>
            </span>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-lg mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-rose-600" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 새 문서:</span>
            <span className="text-rose-600 dark:text-rose-400 font-bold">2026_신제품_핵심설계_워터마크본.pdf</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">45° 사선 타일 (무손실 100%)</span>
            <span className="px-2 py-0.5 rounded bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 text-[10px] font-black">
              WATERMARK APPLIED
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 문서 시트를 클릭하면 보안 워터마크가 즉시 날인되거나 해제됩니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
