import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileSpreadsheet,
  CheckCircle2,
  FolderDown,
  RefreshCw,
  Table,
  Sparkles,
  FileCheck,
  Maximize2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

export function PdfExcelToPdfShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPdf, setIsPdf] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 엑셀 ➔ PDF 1페이지 자동 피팅 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: 열이 잘려 인쇄가 쪼개지는 Excel 상태 노출
    setIsPdf(false);

    // 2단계: 1.0초 후 1페이지에 딱 맞춘 인쇄 표준 PDF로 자동 변환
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
          <div className="w-3.5 h-3.5 rounded-full bg-emerald-600 animate-pulse shadow-[0_0_12px_rgba(16,185,129,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tracking-wider flex items-center gap-1.5">
                <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                EXCEL SPREADSHEET TO AUTO-FIT VECTOR PDF (엑셀 ➔ PDF 1페이지 맞춤 변환)
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                AUTO-FIT PAGE
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/40 text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300">
            <Maximize2 className="w-3.5 h-3.5" />
            <span>출력 규격: {isPdf ? "A4 가로 1장 맞춤" : "열 잘림 (2장 분할 인쇄 위험)"}</span>
          </div>
          <button
            type="button"
            onClick={toggleFormat}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isPdf
                ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-emerald-500/25 hover:opacity-95"
                : "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isPdf ? "맞춤 PDF 인쇄 뷰" : "엑셀 시트 원본 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: Excel Sheet vs Fit PDF Frame ── */}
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
            <span className="w-2 h-2 rounded-full bg-emerald-600" />
            <span>문서: 2026_분기별_재무제표_결산서.xlsx</span>
          </span>
        </div>

        {/* Sheet Card Simulation */}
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
                isPdf ? "bg-red-50 dark:bg-red-950/60 text-red-600" : "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600"
              )}>
                {isPdf ? <FileCheck className="w-4 h-4" /> : <FileSpreadsheet className="w-4 h-4" />}
              </div>
              <div>
                <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white">
                  Financial Statement Report (재무제표 보고서)
                </span>
                <div className="text-[10px] font-mono text-slate-400">OUTPUT: {isPdf ? "Auto-Fit Landscape Vector PDF" : "Raw Excel Sheet (.xlsx)"}</div>
              </div>
            </div>
            <span className={cn(
              "text-[10px] font-mono px-2.5 py-1 rounded-md font-bold border transition-colors",
              isPdf
                ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
                : "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"
            )}>
              {isPdf ? "FIT-TO-PAGE PDF" : "OVERFLOW XLSX"}
            </span>
          </div>

          {/* Visual Spreadsheet Layout Simulation */}
          <div className="relative rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4 space-y-3">
            <div className="flex items-center justify-between text-[11px] font-mono border-b border-slate-200 dark:border-slate-700 pb-2">
              <span className="font-bold text-slate-700 dark:text-slate-300">
                손익계산서 데이터 테이블 (총 5개 컬럼)
              </span>
              <span className={cn(
                "px-2 py-0.5 rounded text-[10px] font-bold",
                isPdf ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60" : "bg-rose-50 text-rose-600 dark:bg-rose-950/60"
              )}>
                {isPdf ? "가로 1페이지 인쇄 보증" : "오른쪽 열 인쇄 잘림 위험"}
              </span>
            </div>

            {/* Simulated Table */}
            <div className="border border-slate-200 dark:border-slate-700 rounded overflow-hidden text-[10px] font-mono">
              <div className="grid grid-cols-5 bg-emerald-50 dark:bg-emerald-950/40 p-1.5 font-bold text-slate-700 dark:text-slate-300 text-center">
                <span>항목</span>
                <span>Q1 실적</span>
                <span>Q2 실적</span>
                <span>Q3 실적</span>
                <span className={cn(isPdf ? "text-emerald-600 dark:text-emerald-400" : "text-rose-500 line-through")}>
                  Q4 전망
                </span>
              </div>
              <div className="grid grid-cols-5 p-1.5 border-t border-slate-100 dark:border-slate-800 text-center text-slate-600 dark:text-slate-400">
                <span>매출액</span>
                <span>12.4억</span>
                <span>15.8억</span>
                <span>18.2억</span>
                <span className={cn(isPdf ? "font-bold text-emerald-600 dark:text-emerald-400" : "text-slate-400")}>
                  24.5억
                </span>
              </div>
              <div className="grid grid-cols-5 p-1.5 border-t border-slate-100 dark:border-slate-800 text-center text-slate-600 dark:text-slate-400">
                <span>영업이익</span>
                <span>3.2억</span>
                <span>4.5억</span>
                <span>5.1억</span>
                <span className={cn(isPdf ? "font-bold text-emerald-600 dark:text-emerald-400" : "text-slate-400")}>
                  7.8억
                </span>
              </div>
            </div>
          </div>

          {/* Diagnostic Metrics */}
          <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-xs">
            <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <div className="text-[10px] text-slate-400">가로 열(Columns) 맞춤</div>
              <div className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                <span>{isPdf ? "전체 컬럼 한 페이지 표기" : "마지막 열 분할 인쇄"}</span>
              </div>
            </div>
            <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <div className="text-[10px] text-slate-400">보고용 인쇄 규격</div>
              <div className="font-bold text-slate-700 dark:text-slate-300">
                {isPdf ? "A4 가로 표준 비율 고정" : "인쇄 시 용지 설정 필요"}
              </div>
            </div>
          </div>

          {/* Footer Quality Tag */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>렌더러: 스마트 표 셀 경계 벡터 스케일러</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>{isPdf ? "1페이지 자동 맞춤 완료" : "시트 원본"}</span>
            </span>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-lg mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-emerald-600" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 PDF본:</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">2026_분기별_재무제표_맞춤인쇄.pdf</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">A4 가로 자동 피팅</span>
            <span className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-[10px] font-black">
              PDF EXPORT
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 카드를 클릭하면 1페이지 맞춤 PDF와 원본 Excel 시트 상태가 실시간 토글됩니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
