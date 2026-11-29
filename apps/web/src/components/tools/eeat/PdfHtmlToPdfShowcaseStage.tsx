import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Globe,
  CheckCircle2,
  FolderDown,
  RefreshCw,
  Printer,
  Sparkles,
  FileCheck,
  ExternalLink,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

export function PdfHtmlToPdfShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPdf, setIsPdf] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 웹페이지 ➔ 인쇄 규격 PDF 변환 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: 브라우저 웹 화면 상태 노출
    setIsPdf(false);

    // 2단계: 1.0초 후 CSS 인쇄 규격 PDF로 자동 변환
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
          <div className="w-3.5 h-3.5 rounded-full bg-cyan-600 animate-pulse shadow-[0_0_12px_rgba(8,145,178,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tracking-wider flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-cyan-600" />
                WEB HTML TO PRINT-READY PDF (웹 HTML ➔ 인쇄 규격 PDF 변환)
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-cyan-600 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                CSS PRINT READY
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-200/60 dark:border-cyan-800/40 text-xs font-mono font-bold text-cyan-700 dark:text-cyan-300">
            <Printer className="w-3.5 h-3.5" />
            <span>조판 품질: {isPdf ? "A4 페이지 나눔 최적화" : "무한 스크롤 웹 화면"}</span>
          </div>
          <button
            type="button"
            onClick={toggleFormat}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isPdf
                ? "bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-cyan-500/25 hover:opacity-95"
                : "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isPdf ? "인쇄 PDF 뷰" : "웹페이지 브라우저 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: Web Page vs Print PDF Frame ── */}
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
            <span className="w-2 h-2 rounded-full bg-cyan-600" />
            <span>소스: https://docs.antigravity.io/spec.html</span>
          </span>
        </div>

        {/* Document Sheet Card Simulation */}
        <div
          onClick={toggleFormat}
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
                isPdf ? "bg-red-50 dark:bg-red-950/60 text-red-600" : "bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600"
              )}>
                {isPdf ? <FileCheck className="w-4 h-4" /> : <Globe className="w-4 h-4" />}
              </div>
              <div>
                <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white">
                  Technical Documentation (기술 문서)
                </span>
                <div className="text-[10px] font-mono text-slate-400">OUTPUT: {isPdf ? "Standard A4 Vector PDF (Page 1 of 2)" : "Interactive Web HTML View"}</div>
              </div>
            </div>
            <span className={cn(
              "text-[10px] font-mono px-2.5 py-1 rounded-md font-bold border transition-colors",
              isPdf
                ? "bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800"
                : "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800"
            )}>
              {isPdf ? "CLEAN PRINT PDF" : "RAW HTML VIEW"}
            </span>
          </div>

          {/* Document Content Box */}
          <div className="relative rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4 space-y-3">
            <div className="flex items-center justify-between text-[11px] font-mono border-b border-slate-200 dark:border-slate-700 pb-2">
              <span className="font-bold text-slate-700 dark:text-slate-300">
                1. System Architecture Overview
              </span>
              <span className={cn(
                "px-2 py-0.5 rounded text-[10px] font-bold",
                isPdf ? "bg-cyan-50 text-cyan-600 dark:bg-cyan-950/60" : "bg-slate-100 text-slate-400 dark:bg-slate-800"
              )}>
                {isPdf ? "A4 페이지 경계 정돈됨" : "반응형 웹 요소 (스크롤바)"}
              </span>
            </div>

            <div className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-slate-100 dark:border-slate-800 space-y-2 text-xs leading-relaxed">
              <p className="text-slate-700 dark:text-slate-300 text-[11px]">
                SNAP CUT 문서 변환 엔진은 HTML 레이아웃과 스타일을 인쇄용 PDF 규격에 맞춰 변환하며, 처리 파일은 약 1시간 후 자동 삭제됩니다.
              </p>
              <div className="p-2 rounded bg-slate-50 dark:bg-slate-800 font-mono text-[10px] text-cyan-700 dark:text-cyan-300 flex items-center justify-between">
                <span>[링크] https://api.antigravity.io/v2/cluster</span>
                <span className="text-[9px] text-slate-400 font-bold">{isPdf ? "클릭 가능한 하이퍼링크 유지" : "웹 링크"}</span>
              </div>
            </div>
          </div>

          {/* Diagnostic Metrics */}
          <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-xs">
            <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <div className="text-[10px] text-slate-400">인쇄 조판 및 여백</div>
              <div className="font-bold text-cyan-600 dark:text-cyan-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                <span>{isPdf ? "표준 20mm 여백 자동 적용" : "화면 크기 가변"}</span>
              </div>
            </div>
            <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <div className="text-[10px] text-slate-400">하이퍼링크 보존</div>
              <div className="font-bold text-slate-700 dark:text-slate-300">
                {isPdf ? "PDF 내 클릭 가능한 링크 보존" : "웹페이지 링크"}
              </div>
            </div>
          </div>

          {/* Footer Quality Tag */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>엔진: 헤드리스 Chromium CSS Paged Media 렌더러</span>
            <span className="text-cyan-600 dark:text-cyan-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>{isPdf ? "인쇄용 규격 PDF 변환 완료" : "웹 HTML 소스"}</span>
            </span>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-lg mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-cyan-600" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 PDF본:</span>
            <span className="text-cyan-600 dark:text-cyan-400 font-bold">Antigravity_기술문서_인쇄본.pdf</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">A4 규격 조판 완료</span>
            <span className="px-2 py-0.5 rounded bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800 text-[10px] font-black">
              PDF EXPORT
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 카드를 클릭하면 인쇄용 PDF 상태와 원본 브라우저 웹 화면 상태가 실시간 토글됩니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
