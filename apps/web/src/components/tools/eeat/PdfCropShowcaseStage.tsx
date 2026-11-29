import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Crop,
  CheckCircle2,
  FolderDown,
  RefreshCw,
  Maximize2,
  Scan,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

export function PdfCropShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isCropped, setIsCropped] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 크롭 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: 넓은 여백과 스캔 그림자가 있는 원본 상태 노출
    setIsCropped(false);

    // 2단계: 1.0초 후 여백 정밀 트리밍 본문 확장으로 자동 전환
    const timer1 = setTimeout(() => {
      setIsCropped(true);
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

  const toggleCrop = () => {
    setIsCropped((prev) => !prev);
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
                <Crop className="w-4 h-4 text-amber-500" />
                AUTO BOUNDING-BOX CROP ENGINE (PDF 여백 자르기 및 트리밍)
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-amber-500 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                +38% READABILITY
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-800/40 text-xs font-mono font-bold text-amber-700 dark:text-amber-300">
            <Maximize2 className="w-3.5 h-3.5" />
            <span>유효 본문 비율: {isCropped ? "94% (본문 중심 확대)" : "56% (불필요 여백 낭비)"}</span>
          </div>
          <button
            type="button"
            onClick={toggleCrop}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isCropped
                ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-amber-500/25 hover:opacity-95"
                : "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isCropped ? "여백 자르기 완료 뷰" : "넓은 여백 원본 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: PDF Cropping Comparison Frame ── */}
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
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span>문서: 2026_도서스캔_강의자료_여백과다.pdf</span>
          </span>
        </div>

        {/* Visual Simulated Page Sheet */}
        <div
          onClick={toggleCrop}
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
                isCropped ? "bg-amber-50 dark:bg-amber-950/60 text-amber-600" : "bg-slate-100 dark:bg-slate-800 text-slate-600"
              )}>
                <Crop className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white">
                  2026 Lecture Notes & Book Scan (강의 교재)
                </span>
                <div className="text-[10px] font-mono text-slate-400">PAGE BOUNDS: {isCropped ? "TrimBox / CropBox 맞춤" : "MediaBox (과다 여백)"}</div>
              </div>
            </div>
            <span className={cn(
              "text-[10px] font-mono px-2.5 py-1 rounded-md font-bold border transition-colors",
              isCropped
                ? "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 border-slate-200"
            )}>
              {isCropped ? "CROPPED & EXPANDED" : "UNTRIMMED MARGIN"}
            </span>
          </div>

          {/* Visual Crop Box Simulation */}
          <div className="relative h-44 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/60 flex items-center justify-center overflow-hidden">
            {/* Outer Uncropped Margin Indicator */}
            <div className={cn(
              "absolute inset-0 border-2 border-dashed border-rose-400/50 transition-opacity duration-300 pointer-events-none flex items-center justify-center",
              isCropped ? "opacity-0" : "opacity-100"
            )}>
              <span className="text-[10px] font-mono text-rose-500 bg-white/90 dark:bg-slate-900/90 px-2 py-0.5 rounded border border-rose-300">
                삭제 대상 불필요 여백 (상하좌우 45mm)
              </span>
            </div>

            {/* Inner Content Box (Expands when cropped) */}
            <motion.div
              layout
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className={cn(
                "rounded-lg shadow-md border bg-white dark:bg-slate-900 p-4 flex flex-col justify-between transition-all",
                isCropped
                  ? "w-[92%] h-[88%] border-amber-400 dark:border-amber-600"
                  : "w-[56%] h-[56%] border-slate-300 dark:border-slate-600"
              )}
            >
              <div className="space-y-1.5">
                <div className="h-2 w-3/4 bg-slate-300 dark:bg-slate-700 rounded" />
                <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded" />
                <div className="h-1.5 w-5/6 bg-slate-200 dark:bg-slate-800 rounded" />
              </div>
              <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                <span>CHAPTER 04. VECTOR GEOMETRY</span>
                <span className={cn("font-bold", isCropped ? "text-amber-600" : "text-slate-400")}>
                  {isCropped ? "가독성 최적화" : "글씨 축소됨"}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Diagnostic Metrics */}
          <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-xs">
            <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <div className="text-[10px] text-slate-400">모바일/태블릿 가독성</div>
              <div className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                <span>핀치줌 없이 즉시 읽기 가능</span>
              </div>
            </div>
            <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <div className="text-[10px] text-slate-400">용지 규격 트리밍</div>
              <div className="font-bold text-slate-700 dark:text-slate-300">
                {isCropped ? "사방 여백 균일 10mm 밀착" : "비대칭 스캔 여백"}
              </div>
            </div>
          </div>

          {/* Footer Quality Tag */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>크롭 박스 파서: PDF CropBox / TrimBox 자동 산출</span>
            <span className="text-amber-600 dark:text-amber-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>{isCropped ? "본문 중심 최적화 완료" : "여백 과다"}</span>
            </span>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-lg mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-amber-600" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 트리밍본:</span>
            <span className="text-amber-600 dark:text-amber-400 font-bold">2026_강의자료_여백정리본.pdf</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">사방 균등 트리밍 0.08s</span>
            <span className="px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 text-[10px] font-black">
              TRIMMED EXPORT
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 카드를 클릭하면 넓은 여백 원본과 본문 중심 트리밍 확대 상태가 실시간 토글됩니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
