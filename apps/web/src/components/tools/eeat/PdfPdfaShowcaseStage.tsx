import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Archive,
  ShieldCheck,
  CheckCircle2,
  FolderDown,
  RefreshCw,
  FileCheck,
  AlertCircle,
  Sparkles,
  Award,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

export function PdfPdfaShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPdfa, setIsPdfa] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 PDF/A 변환 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: 일반 PDF 비표준 상태 노출
    setIsPdfa(false);

    // 2단계: 1.0초 후 ISO 19005-1 PDF/A-1b 영구보존 규격으로 자동 전환
    const timer1 = setTimeout(() => {
      setIsPdfa(true);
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

  const togglePdfa = () => {
    setIsPdfa((prev) => !prev);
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
                <Archive className="w-4 h-4 text-emerald-600" />
                ISO 19005-1 PDF/A ARCHIVAL CONVERSION ENGINE (PDF/A 장기 보존 표준 변환)
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                PDF/A-1b COMPLIANT
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/40 text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300">
            <Award className="w-3.5 h-3.5" />
            <span>표준 적합성: {isPdfa ? "PDF/A-1b 공식 규격 통과" : "비표준 (폰트 누락 위험)"}</span>
          </div>
          <button
            type="button"
            onClick={togglePdfa}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isPdfa
                ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-emerald-500/25 hover:opacity-95"
                : "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isPdfa ? "PDF/A 장기보존 뷰" : "일반 PDF 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: PDF/A Archival Comparison Frame ── */}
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
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>문서: 2026_특허출원_공공기관_제출용_명세서.pdf</span>
          </span>
        </div>

        {/* Diagnostic Card */}
        <div
          onClick={togglePdfa}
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
                isPdfa ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600" : "bg-amber-50 dark:bg-amber-950/60 text-amber-600"
              )}>
                {isPdfa ? <ShieldCheck className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
              </div>
              <div>
                <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white">
                  2026 Patent Specification (특허 명세서)
                </span>
                <div className="text-[10px] font-mono text-slate-400">ARCHIVAL STANDARD: {isPdfa ? "ISO 19005-1 (PDF/A-1b)" : "PDF 1.7 (Non-standard)"}</div>
              </div>
            </div>
            <span className={cn(
              "text-[10px] font-mono px-2.5 py-1 rounded-md font-bold border transition-colors",
              isPdfa
                ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
                : "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"
            )}>
              {isPdfa ? "PDF/A-1b CERTIFIED" : "STANDARD PDF"}
            </span>
          </div>

          {/* Compliance Checklist */}
          <div className="space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between text-slate-500">
              <span className="font-bold">공공기관 장기보존 검증 요건</span>
              <span className={cn(
                "font-bold transition-colors",
                isPdfa ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600"
              )}>
                {isPdfa ? "PDF/A 표준 적합성 검사 통과" : "폰트 외부 참조 경고"}
              </span>
            </div>

            {/* Checklist items */}
            <div className="p-3 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-2 text-[11px]">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">폰트 완전 내장 (Font Embedding):</span>
                <span className={cn("font-bold flex items-center gap-1", isPdfa ? "text-emerald-600" : "text-rose-500")}>
                  {isPdfa ? <CheckCircle2 className="w-3.5 h-3.5" /> : null}
                  {isPdfa ? "모든 글꼴 서브셋 임베딩 완료" : "시스템 폰트 의존 (위험)"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">색상 프로파일 정의 (ICC Profile):</span>
                <span className={cn("font-bold flex items-center gap-1", isPdfa ? "text-emerald-600" : "text-slate-400")}>
                  {isPdfa ? <CheckCircle2 className="w-3.5 h-3.5" /> : null}
                  {isPdfa ? "Device-Independent sRGB" : "미정의"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">비표준 자바스크립트/동영상 제거:</span>
                <span className={cn("font-bold flex items-center gap-1", isPdfa ? "text-emerald-600" : "text-slate-400")}>
                  {isPdfa ? <CheckCircle2 className="w-3.5 h-3.5" /> : null}
                  {isPdfa ? "안전 차단 및 제거 완료" : "잠재 위험 요소 허용"}
                </span>
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
                <div className="text-[10px] text-slate-400">장기 보존 규격</div>
                <div className="font-bold text-slate-700 dark:text-slate-300">
                  {isPdfa ? "ISO 장기 보존 규격" : "환경 변경 시 깨짐 위험"}
                </div>
              </div>
              <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
                <div className="text-[10px] text-slate-400">기관 제출 승인율</div>
                <div className="font-bold text-emerald-600 dark:text-emerald-400">
                  {isPdfa ? "기관 제출 규격 호환" : "보완 요구 가능성"}
                </div>
              </div>
            </div>
          </div>

          {/* Footer Quality Tag */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>국가기록원 / 법원 / 특허청 표준 준수</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>{isPdfa ? "PDF/A 인증 완료" : "일반 문서"}</span>
            </span>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-lg mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-emerald-600" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 장기보존본:</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">2026_특허명세서_PDFA_보존본.pdf</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">ISO 공식 적합성 통과</span>
            <span className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-[10px] font-black">
              PDF/A-1b EXPORT
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 카드를 클릭하면 일반 PDF와 ISO PDF/A 장기보존 규격 상태가 실시간 토글됩니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
