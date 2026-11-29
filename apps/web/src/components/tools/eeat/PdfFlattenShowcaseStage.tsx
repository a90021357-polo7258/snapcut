import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layers,
  CheckCircle2,
  FolderDown,
  RefreshCw,
  Lock,
  CheckSquare,
  Square,
  FileCheck,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

export function PdfFlattenShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFlattened, setIsFlattened] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 평탄화 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: 수정 가능한 폼 필드 원본 노출
    setIsFlattened(false);

    // 2단계: 1.0초 후 단일 벡터 배경으로 압착 평탄화
    const timer1 = setTimeout(() => {
      setIsFlattened(true);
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

  const toggleFlatten = () => {
    setIsFlattened((prev) => !prev);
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
          <div className="w-3.5 h-3.5 rounded-full bg-blue-600 animate-pulse shadow-[0_0_12px_rgba(37,99,235,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tracking-wider flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-blue-600" />
                VECTOR FORM FLATTEN ENGINE
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-blue-600 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                FORM FLATTEN
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200/60 dark:border-blue-800/40 text-xs font-mono font-bold text-blue-700 dark:text-blue-300">
            <FileCheck className="w-3.5 h-3.5" />
            <span>상태: {isFlattened ? "평탄화 완료 (수정 불가 고정)" : "양식 폼 수정 가능"}</span>
          </div>
          <button
            type="button"
            onClick={toggleFlatten}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isFlattened
                ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-blue-500/25 hover:opacity-95"
                : "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isFlattened ? "평탄화 완료 뷰" : "양식 폼 원본 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: Application Form Sheet with Form Fields ── */}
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
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span>문서: 2026_법인_계좌개설_신청서_양식.pdf</span>
          </span>
        </div>

        {/* A4 Form Sheet Frame */}
        <div
          onClick={toggleFlatten}
          className={cn(
            "relative w-full max-w-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-2xl shadow-xl border border-slate-200/90 dark:border-slate-700 p-6 sm:p-8 space-y-4 select-none cursor-pointer transition-all duration-300 overflow-hidden",
            isHovered && "shadow-2xl translate-y-[-2px]"
          )}
        >
          {/* Form Header */}
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white">
                법인 금융거래 신청 및 동의서
              </span>
              <div className="text-[10px] font-mono text-slate-400">FORM-NO: 2026-KR-7729</div>
            </div>
            <span className={cn(
              "text-[10px] font-mono px-2.5 py-1 rounded-md font-bold border transition-colors",
              isFlattened
                ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
                : "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800"
            )}>
              {isFlattened ? "FLATTENED (고정)" : "INTERACTIVE FORM"}
            </span>
          </div>

          {/* Form Fields Simulation */}
          <div className="space-y-3 py-1">
            {/* Field 1: Corporate Name */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-2 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <span className="text-[11px] font-mono font-bold text-slate-500">법인명 / 상호:</span>
              <div className={cn(
                "px-3 py-1 rounded text-xs font-mono font-bold transition-all",
                isFlattened
                  ? "bg-transparent text-slate-800 dark:text-slate-200 border-transparent"
                  : "bg-white dark:bg-slate-950 border border-blue-300 text-blue-600 shadow-2xs"
              )}>
                (주)스냅컷엔터프라이즈
              </div>
            </div>

            {/* Field 2: Registration No */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-2 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <span className="text-[11px] font-mono font-bold text-slate-500">사업자 등록번호:</span>
              <div className={cn(
                "px-3 py-1 rounded text-xs font-mono font-bold transition-all",
                isFlattened
                  ? "bg-transparent text-slate-800 dark:text-slate-200 border-transparent"
                  : "bg-white dark:bg-slate-950 border border-blue-300 text-blue-600 shadow-2xs"
              )}>
                107-88-12345
              </div>
            </div>

            {/* Field 3: Checkboxes */}
            <div className="flex items-center justify-between p-2 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 text-[11px] font-mono">
              <span className="font-bold text-slate-500">약관 동의 및 전자서명 확인:</span>
              <div className="flex items-center gap-1.5 text-blue-600 font-bold">
                <CheckSquare className="w-4 h-4" />
                <span>동의 완료</span>
              </div>
            </div>
          </div>

          {/* Footer Security Stamp Tag */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>뷰어 호환성: 표준 지원 (모바일/웹/인쇄)</span>
            <span className="text-blue-600 dark:text-blue-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              <span>{isFlattened ? "레이어 단일화 완료" : "양식 레이어 분리 상태"}</span>
            </span>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-lg mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-blue-600" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 새 문서:</span>
            <span className="text-blue-600 dark:text-blue-400 font-bold">2026_법인_계좌개설_신청서_평탄화본.pdf</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">단일 벡터 압착 (위변조 0%)</span>
            <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-[10px] font-black">
              LAYER FLATTENED
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 신청서 시트를 클릭하면 입력 폼이 단일 배경으로 즉시 평탄화되거나 폼 상태로 복귀합니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
