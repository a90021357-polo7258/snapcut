import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  CheckCircle2,
  FolderDown,
  RefreshCw,
  Printer,
  Sparkles,
  FileCheck,
  ShieldCheck,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

export function PdfWordToPdfShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPdf, setIsPdf] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 Word ➔ PDF 고정 변환 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: Word 서식 변형 위험 상태 노출
    setIsPdf(false);

    // 2단계: 1.0초 후 서식 100% 동결 PDF로 자동 변환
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
          <div className="w-3.5 h-3.5 rounded-full bg-red-600 animate-pulse shadow-[0_0_12px_rgba(239,68,68,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tracking-wider flex items-center gap-1.5">
                <FileCheck className="w-4 h-4 text-red-600" />
                DOCX TO VECTOR PDF CONVERTER (Word ➔ PDF 서식 보존 변환)
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-red-600 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                LAYOUT FROZEN
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200/60 dark:border-red-800/40 text-xs font-mono font-bold text-red-700 dark:text-red-300">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>서식 안정성: {isPdf ? "레이아웃 서식 고정" : "디바이스별 글꼴 깨짐 위험"}</span>
          </div>
          <button
            type="button"
            onClick={toggleFormat}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isPdf
                ? "bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-red-500/25 hover:opacity-95"
                : "bg-blue-600 text-white hover:bg-blue-700 border border-blue-500"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isPdf ? "PDF 표준 변환 뷰" : "Word .docx 원본 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: Word vs PDF Document Simulation Frame ── */}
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
            <span className="w-2 h-2 rounded-full bg-blue-600" />
            <span>원본: 2026_투자제안서_사업계획서.docx</span>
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
                isPdf ? "bg-red-50 dark:bg-red-950/60 text-red-600" : "bg-blue-50 dark:bg-blue-950/60 text-blue-600"
              )}>
                {isPdf ? <FileCheck className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
              </div>
              <div>
                <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white">
                  2026 Pitch Deck Proposal (투자 제안서)
                </span>
                <div className="text-[10px] font-mono text-slate-400">FORMAT: {isPdf ? "PDF / ISO Standard" : "MS Word (.docx)"}</div>
              </div>
            </div>
            <span className={cn(
              "text-[10px] font-mono px-2.5 py-1 rounded-md font-bold border transition-colors",
              isPdf
                ? "bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800"
                : "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800"
            )}>
              {isPdf ? "STANDARDIZED PDF" : "EDITABLE DOCX"}
            </span>
          </div>

          {/* Visual Document Layout Simulation */}
          <div className="relative rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4 space-y-3">
            <div className="flex items-center justify-between text-[11px] font-mono border-b border-slate-200 dark:border-slate-700 pb-2">
              <span className="font-bold text-slate-700 dark:text-slate-300">
                1. 시장 규모 및 성장성 분석
              </span>
              <span className={cn(
                "px-2 py-0.5 rounded text-[10px] font-bold",
                isPdf ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60" : "bg-amber-50 text-amber-600 dark:bg-amber-950/60"
              )}>
                {isPdf ? "레이아웃 고정됨" : "뷰어에 따라 표 깨짐 위험"}
              </span>
            </div>

            {/* Document Content Box */}
            <div className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-slate-100 dark:border-slate-800 space-y-2 text-xs leading-relaxed">
              <p className="text-slate-600 dark:text-slate-400 text-[11px]">
                글로벌 미디어 SaaS 시장은 연평균 24.8% 성장하여 2028년 120억 달러에 도달할 것으로 전망됩니다.
              </p>
              
              {/* Mock Table */}
              <div className="border border-slate-200 dark:border-slate-700 rounded overflow-hidden text-[10px] font-mono">
                <div className="grid grid-cols-3 bg-slate-100 dark:bg-slate-800 p-1.5 font-bold text-slate-700 dark:text-slate-300">
                  <span>연도</span>
                  <span>시장규모</span>
                  <span>점유율</span>
                </div>
                <div className="grid grid-cols-3 p-1.5 border-t border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400">
                  <span>2024</span>
                  <span>$ 4.2 B</span>
                  <span>14.5%</span>
                </div>
                <div className="grid grid-cols-3 p-1.5 border-t border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400">
                  <span>2026 (E)</span>
                  <span className="font-bold text-red-600 dark:text-red-400">$ 8.1 B</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">28.0%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Diagnostic Metrics */}
          <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-xs">
            <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <div className="text-[10px] text-slate-400">폰트 및 타이포그래피</div>
              <div className="font-bold text-red-600 dark:text-red-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                <span>{isPdf ? "문서 글꼴 임베딩 적용" : "기기별 글꼴 대체 발생 가능"}</span>
              </div>
            </div>
            <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <div className="text-[10px] text-slate-400">인쇄 및 배포 안정성</div>
              <div className="font-bold text-slate-700 dark:text-slate-300">
                {isPdf ? "원본 서식 유지 인쇄 출력" : "여백 줄바꿈 틀어짐 위험"}
              </div>
            </div>
          </div>

          {/* Footer Quality Tag */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>렌더러: 표준 문서 PDF 변환 파이프라인</span>
            <span className="text-red-600 dark:text-red-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>{isPdf ? "인쇄 표준 PDF 변환 완료" : "워드 편집 원본"}</span>
            </span>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-lg mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-red-600" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 PDF본:</span>
            <span className="text-red-600 dark:text-red-400 font-bold">2026_투자제안서_서식동결.pdf</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">ISO 규격 표준</span>
            <span className="px-2 py-0.5 rounded bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800 text-[10px] font-black">
              PDF EXPORT
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 카드를 클릭하면 표준 PDF 변환본과 가변 Word .docx 상태가 실시간 토글됩니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
