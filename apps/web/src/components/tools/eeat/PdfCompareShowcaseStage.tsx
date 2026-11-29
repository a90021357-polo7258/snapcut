import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GitCompare,
  CheckCircle2,
  FolderDown,
  RefreshCw,
  FileText,
  Plus,
  Minus,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

export function PdfCompareShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDiffMode, setIsDiffMode] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 Diff 하이라이트 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: 하이라이트 없는 일반 텍스트 노출
    setIsDiffMode(false);

    // 2단계: 1.0초 후 신구 Diff 컬러 하이라이트 활성화
    const timer1 = setTimeout(() => {
      setIsDiffMode(true);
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

  const toggleDiff = () => {
    setIsDiffMode((prev) => !prev);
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
          <div className="w-3.5 h-3.5 rounded-full bg-teal-600 animate-pulse shadow-[0_0_12px_rgba(13,148,136,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tracking-wider flex items-center gap-1.5">
                <GitCompare className="w-4 h-4 text-teal-600" />
                VISUAL PDF DIFF ENGINE
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-teal-600 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                VISUAL DIFF
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200/60 dark:border-teal-800/40 text-xs font-mono font-bold text-teal-700 dark:text-teal-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>총 2건의 변경사항 감지됨 (+1 추가, -1 삭제)</span>
          </div>
          <button
            type="button"
            onClick={toggleDiff}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isDiffMode
                ? "bg-gradient-to-r from-teal-500 to-teal-600 text-white shadow-teal-500/25 hover:opacity-95"
                : "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isDiffMode ? "Diff 하이라이트 뷰" : "일반 텍스트 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: Side-by-Side Dual Document Comparison Sheets ── */}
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
            <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
            <span>대조 문서: 계약서_v1.0.pdf ↔ 계약서_v2.0_개정판.pdf</span>
          </span>
        </div>

        {/* ── Side-by-Side Dual Sheets (v1.0 Left / v2.0 Right) ── */}
        <div
          onClick={toggleDiff}
          className="relative w-full max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 py-4 cursor-pointer"
        >
          {/* Left: Original v1.0 */}
          <div
            className={cn(
              "relative bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-700 rounded-2xl shadow-lg p-4 sm:p-5 flex flex-col justify-between transition-all duration-300",
              isHovered && "shadow-xl translate-y-[-2px]"
            )}
            style={{ minHeight: '260px' }}
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
              <span className="text-[10px] font-mono font-bold text-slate-400 flex items-center gap-1">
                <FileText className="w-3 h-3" />
                <span>ORIGINAL (v1.0)</span>
              </span>
              <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 font-bold">
                이전 버전
              </span>
            </div>

            <div className="space-y-2.5 text-xs font-mono my-3">
              <div className="p-1.5 rounded bg-slate-50 dark:bg-slate-800/40 text-[11px] text-slate-600 dark:text-slate-400">
                제 4 조 (대금 지급 조건)
              </div>
              <div className={cn(
                "p-2 rounded text-[11px] transition-all",
                isDiffMode
                  ? "bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 text-rose-700 dark:text-rose-300 font-bold line-through"
                  : "bg-slate-50 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300"
              )}>
                - 납품 완료 후 30일 이내 현금 지급
              </div>
              <div className="p-2 rounded bg-slate-50 dark:bg-slate-800/40 text-[11px] text-slate-500">
                - 지체상금율: 1일당 1,000분의 1.5
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>작성일: 2026.01.15</span>
              <span className="text-rose-600 font-bold flex items-center gap-0.5">
                <Minus className="w-3 h-3" />
                <span>1개 조항 삭제/변경</span>
              </span>
            </div>
          </div>

          {/* Right: Revised v2.0 */}
          <div
            className={cn(
              "relative bg-white dark:bg-slate-900 border border-teal-300 dark:border-teal-700/60 rounded-2xl shadow-lg p-4 sm:p-5 flex flex-col justify-between transition-all duration-300",
              isHovered && "shadow-xl translate-y-[-2px]"
            )}
            style={{ minHeight: '260px' }}
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
              <span className="text-[10px] font-mono font-bold text-teal-600 dark:text-teal-400 flex items-center gap-1">
                <FileText className="w-3 h-3" />
                <span>REVISED (v2.0)</span>
              </span>
              <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 font-bold border border-teal-200 dark:border-teal-800">
                최신 개정판
              </span>
            </div>

            <div className="space-y-2.5 text-xs font-mono my-3">
              <div className="p-1.5 rounded bg-slate-50 dark:bg-slate-800/40 text-[11px] text-slate-600 dark:text-slate-400">
                제 4 조 (대금 지급 조건)
              </div>
              <div className={cn(
                "p-2 rounded text-[11px] transition-all",
                isDiffMode
                  ? "bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300 font-bold shadow-2xs"
                  : "bg-slate-50 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300"
              )}>
                - 납품 검수 승인 즉시 7일 이내 계좌 입금
              </div>
              <div className="p-2 rounded bg-slate-50 dark:bg-slate-800/40 text-[11px] text-slate-500">
                - 지체상금율: 1일당 1,000분의 1.5
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>개정일: 2026.03.10</span>
              <span className="text-emerald-600 font-bold flex items-center gap-0.5">
                <Plus className="w-3 h-3" />
                <span>1개 조항 신설/단축</span>
              </span>
            </div>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-2xl mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-teal-600" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 리포트:</span>
            <span className="text-teal-600 dark:text-teal-400 font-bold">계약서_신구_대조_Diff_리포트.pdf</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">실시간 텍스트 & 레이아웃 Diff</span>
            <span className="px-2 py-0.5 rounded bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 text-[10px] font-black">
              VISUAL DIFF READY
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 문서 카드를 클릭하면 변경된 조항의 신구 Diff 하이라이트가 토글됩니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
