import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileSpreadsheet,
  CheckCircle2,
  FolderDown,
  RefreshCw,
  Calculator,
  Sparkles,
  FileCode2,
  TableProperties,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

export function PdfToExcelShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isExcel, setIsExcel] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 PDF ➔ Excel 수식 복원 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: 수식 불가능한 정적 PDF 표 노출
    setIsExcel(false);

    // 2단계: 1.0초 후 수식과 셀 연산이 살아있는 Excel 시트로 자동 복원
    const timer1 = setTimeout(() => {
      setIsExcel(true);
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
    setIsExcel((prev) => !prev);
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
                <TableProperties className="w-4 h-4 text-teal-600" />
                PDF TABLE DATA RECOVERY TO ACTIVE EXCEL (PDF 표 ➔ 엑셀 수식 데이터 복원)
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-teal-600 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                CALCULABLE XLSX
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200/60 dark:border-teal-800/40 text-xs font-mono font-bold text-teal-700 dark:text-teal-300">
            <Calculator className="w-3.5 h-3.5" />
            <span>데이터 연산성: {isExcel ? "셀 수식(=SUM) 활성" : "계산 불가 (단순 텍스트 선)"}</span>
          </div>
          <button
            type="button"
            onClick={toggleFormat}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isExcel
                ? "bg-gradient-to-r from-teal-600 to-emerald-600 text-white shadow-teal-500/25 hover:opacity-95"
                : "bg-red-600 text-white hover:bg-red-700 border border-red-500"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isExcel ? "엑셀 시트 복원 뷰" : "PDF 정적 표 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: PDF Table vs Excel Cells Frame ── */}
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
            <span>원본: 2026_영업_실적_집계_보고서.pdf</span>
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
                isExcel ? "bg-teal-50 dark:bg-teal-950/60 text-teal-600" : "bg-red-50 dark:bg-red-950/60 text-red-600"
              )}>
                {isExcel ? <FileSpreadsheet className="w-4 h-4" /> : <FileCode2 className="w-4 h-4" />}
              </div>
              <div>
                <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white">
                  Sales Revenue Analytics (매출 집계표)
                </span>
                <div className="text-[10px] font-mono text-slate-400">STATUS: {isExcel ? "Dynamic XLSX with =SUM" : "Static PDF Vector Table"}</div>
              </div>
            </div>
            <span className={cn(
              "text-[10px] font-mono px-2.5 py-1 rounded-md font-bold border transition-colors",
              isExcel
                ? "bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-800"
                : "bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800"
            )}>
              {isExcel ? "ACTIVE FORMULA XLSX" : "LOCKED PDF TABLE"}
            </span>
          </div>

          {/* Visual Spreadsheet Layout Simulation */}
          <div className="relative rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4 space-y-3">
            <div className="flex items-center justify-between text-[11px] font-mono border-b border-slate-200 dark:border-slate-700 pb-2">
              <span className="font-bold text-slate-700 dark:text-slate-300">
                수식 입력줄: {isExcel ? <strong className="text-teal-600">=SUM(C2:C4)</strong> : <span className="text-slate-400">수식 없음</span>}
              </span>
              <span className={cn(
                "px-2 py-0.5 rounded text-[10px] font-bold",
                isExcel ? "bg-teal-50 text-teal-600 dark:bg-teal-950/60" : "bg-slate-100 text-slate-400 dark:bg-slate-800"
              )}>
                {isExcel ? "실시간 연산 셀" : "정적 텍스트"}
              </span>
            </div>

            {/* Simulated Table */}
            <div className="border border-slate-200 dark:border-slate-700 rounded overflow-hidden text-[10px] font-mono">
              <div className="grid grid-cols-4 bg-teal-50 dark:bg-teal-950/40 p-1.5 font-bold text-slate-700 dark:text-slate-300 text-center">
                <span>지역본부</span>
                <span>목표액</span>
                <span>달성액</span>
                <span>달성률</span>
              </div>
              <div className="grid grid-cols-4 p-1.5 border-t border-slate-100 dark:border-slate-800 text-center text-slate-600 dark:text-slate-400">
                <span>서울/수도권</span>
                <span>10.0억</span>
                <span>12.5억</span>
                <span className="text-teal-600 font-bold">125%</span>
              </div>
              <div className="grid grid-cols-4 p-1.5 border-t border-slate-100 dark:border-slate-800 text-center text-slate-600 dark:text-slate-400">
                <span>영남/호남권</span>
                <span>8.0억</span>
                <span>8.8억</span>
                <span className="text-teal-600 font-bold">110%</span>
              </div>
              <div className="grid grid-cols-4 p-1.5 border-t-2 border-slate-300 dark:border-slate-600 bg-slate-100/60 dark:bg-slate-800/80 text-center font-bold">
                <span className="text-slate-700 dark:text-slate-300">합계 (Total)</span>
                <span>18.0억</span>
                <span className={cn(isExcel ? "text-teal-600 dark:text-teal-400 font-black" : "text-slate-500")}>
                  21.3억
                </span>
                <span className="text-emerald-600 font-black">118.3%</span>
              </div>
            </div>
          </div>

          {/* Diagnostic Metrics */}
          <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-xs">
            <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <div className="text-[10px] text-slate-400">데이터 셀 구조화</div>
              <div className="font-bold text-teal-600 dark:text-teal-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                <span>{isExcel ? "행/열 셀 단위 분리" : "수정 불가 벡터 선"}</span>
              </div>
            </div>
            <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <div className="text-[10px] text-slate-400">스프레드시트 재활용</div>
              <div className="font-bold text-slate-700 dark:text-slate-300">
                {isExcel ? "피벗 테이블 & 차트 연동 가능" : "재입력 필요"}
              </div>
            </div>
          </div>

          {/* Footer Quality Tag */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>엔진: 정밀 표 인식 및 데이터 추출 파이프라인</span>
            <span className="text-teal-600 dark:text-teal-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>{isExcel ? "엑셀 데이터 시트 복원 완료" : "잠긴 PDF"}</span>
            </span>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-lg mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-teal-600" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 엑셀본:</span>
            <span className="text-teal-600 dark:text-teal-400 font-bold">2026_영업실적_수식복원.xlsx</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">수식 및 셀 복원</span>
            <span className="px-2 py-0.5 rounded bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 text-[10px] font-black">
              XLSX EXPORT
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 카드를 클릭하면 수식이 살아있는 Excel 시트와 정적 PDF 표 상태가 실시간 토글됩니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
