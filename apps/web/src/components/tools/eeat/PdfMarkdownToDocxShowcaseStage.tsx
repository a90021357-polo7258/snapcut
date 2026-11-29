import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  CheckCircle2,
  FolderDown,
  RefreshCw,
  Sparkles,
  FileSpreadsheet,
  ListOrdered,
  FileCheck,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

export function PdfMarkdownToDocxShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDocx, setIsDocx] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 마크다운 ➔ 오피스 규격 워드 문서 변환 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: 마크다운 소스 뷰 노출
    setIsDocx(false);

    // 2단계: 1.0초 후 기업 보고서 규격 Word (.docx)로 자동 변환
    const timer1 = setTimeout(() => {
      setIsDocx(true);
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
    setIsDocx((prev) => !prev);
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
          <div className="w-3.5 h-3.5 rounded-full bg-blue-700 animate-pulse shadow-[0_0_12px_rgba(29,78,216,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tracking-wider flex items-center gap-1.5">
                <FileCheck className="w-4 h-4 text-blue-700" />
                MARKDOWN TO ENTERPRISE DOCX (마크다운 ➔ 오피스 보고서 규격 Word 변환)
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-blue-700 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                OFFICE SYNC
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200/60 dark:border-blue-800/40 text-xs font-mono font-bold text-blue-700 dark:text-blue-300">
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>오피스 결속: {isDocx ? "MS Word 표준 스타일시트 1:1 결속" : "원시 마크다운 소스"}</span>
          </div>
          <button
            type="button"
            onClick={toggleFormat}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isDocx
                ? "bg-gradient-to-r from-blue-700 to-indigo-700 text-white shadow-blue-500/25 hover:opacity-95"
                : "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isDocx ? "워드 DOCX 뷰" : "마크다운 소스 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: Raw Markdown vs Word DOCX Frame ── */}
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
            <span className="w-2 h-2 rounded-full bg-blue-700" />
            <span>원본: PROJECT_PROPOSAL.md</span>
          </span>
        </div>

        {/* Document Sheet Simulation */}
        <div
          onClick={toggleFormat}
          className={cn(
            "relative w-full max-w-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-2xl shadow-xl border border-slate-200/90 dark:border-slate-700 p-6 sm:p-8 space-y-4 select-none cursor-pointer transition-all duration-300 overflow-hidden",
            isHovered && "shadow-2xl translate-y-[-2px]"
          )}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-700" />
              <span className="text-[11px] font-mono font-bold text-slate-800 dark:text-slate-200">
                {isDocx ? "MICROSOFT_WORD_COMPLIANT.DOCX · OFFICE 365" : "MARKDOWN_SOURCE_TEXT.MD"}
              </span>
            </div>
            <span className={cn(
              "text-[10px] font-mono px-2 py-0.5 rounded font-bold border",
              isDocx
                ? "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-700"
            )}>
              {isDocx ? "OFFICE DOCX" : "MARKDOWN"}
            </span>
          </div>

          {/* Document Content Simulation */}
          <div className="space-y-3 font-mono text-xs">
            {isDocx ? (
              // Office Word Style: Blue accent Heading 1, clean bullet points, structured table
              <div className="space-y-3 p-4 rounded-xl bg-blue-50/20 dark:bg-blue-950/20 border border-blue-200/60 dark:border-blue-800/60">
                <div className="border-b-2 border-blue-600 pb-1.5">
                  <div className="text-[10px] text-blue-600 dark:text-blue-400 font-bold font-sans">
                    스타일: [제목 1 (Heading 1)]
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white font-sans">
                    신규 미디어 자동화 파이프라인 제안서
                  </h3>
                </div>
                <div className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 font-sans">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                    <span>추진 배경: 엣지 기반 고속 인페인팅 엔진 탑재</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                    <span>기대 효과: 서버 비용 90% 절감 및 처리 지연 시간 제로화</span>
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden text-[10px]">
                  <div className="bg-blue-100 dark:bg-blue-900/60 font-bold px-3 py-1.5 text-blue-950 dark:text-blue-200 flex justify-between">
                    <span>구분</span>
                    <span>클라우드 방식</span>
                    <span>SNAP CUT 웹 방식</span>
                  </div>
                  <div className="px-3 py-1.5 bg-white dark:bg-slate-800 flex justify-between border-t border-slate-100 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                    <span>지연 시간</span>
                    <span className="text-red-500 font-bold">1,400ms</span>
                    <span className="text-emerald-500 font-bold">12ms</span>
                  </div>
                </div>
              </div>
            ) : (
              // Raw Markdown Stream Style
              <div className="p-3.5 bg-slate-100 dark:bg-slate-950 rounded-xl text-slate-600 dark:text-slate-400 text-[11px] font-mono leading-relaxed space-y-1">
                <div># 신규 미디어 자동화 파이프라인 제안서</div>
                <div>- 추진 배경: 엣지 기반 고속 인페인팅 엔진 탑재</div>
                <div>- 기대 효과: 서버 비용 90% 절감...</div>
                <div className="text-slate-500">| 구분 | 수동 작업 | SNAP CUT 웹 |</div>
                <div className="text-slate-500">|---|---|---|</div>
                <div>| 지연 시간 | 1,400ms | 12ms |</div>
              </div>
            )}
          </div>

          {/* Diagnostic Metrics */}
          <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-xs">
            <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <div className="text-[10px] text-slate-400">Word 네비게이션 창 연동</div>
              <div className="font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                <span>{isDocx ? "H1~H3 목차 자동 계층화" : "목차 없음"}</span>
              </div>
            </div>
            <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <div className="text-[10px] text-slate-400">오피스 표(Table) 음영</div>
              <div className="font-bold text-slate-700 dark:text-slate-300">
                {isDocx ? "표 헤더 강조 + 테두리 완비" : "파이프(|) 텍스트"}
              </div>
            </div>
          </div>

          {/* Footer Quality Tag */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>엔진: Server OpenXML DOCX 변환 엔진</span>
            <span className="text-blue-600 dark:text-blue-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>{isDocx ? "오피스 DOCX 변환 완료" : "원시 마크다운"}</span>
            </span>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-lg mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-blue-700" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 Word본:</span>
            <span className="text-blue-700 dark:text-blue-400 font-bold">미디어파이프라인_제안서.docx</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">Office 365 호환</span>
            <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-[10px] font-black">
              DOCX EXPORT
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 카드를 클릭하면 오피스 DOCX 상태와 날 것의 원시 마크다운 상태가 실시간 토글됩니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
