import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  CheckCircle2,
  FolderDown,
  RefreshCw,
  Edit3,
  Sparkles,
  FileCode2,
  Type,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

export function PdfToWordShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isWord, setIsWord] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 PDF ➔ Word 편집 복원 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: 수정 불가 고정 PDF 상태 노출
    setIsWord(false);

    // 2단계: 1.0초 후 편집 가능한 Word 문서로 자동 복원
    const timer1 = setTimeout(() => {
      setIsWord(true);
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
    setIsWord((prev) => !prev);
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
                <Edit3 className="w-4 h-4 text-blue-600" />
                PDF REVERSE-ENGINEERED TO EDITABLE DOCX (PDF ➔ Word 편집 복원)
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-blue-600 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                EDITABLE DOCX
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200/60 dark:border-blue-800/40 text-xs font-mono font-bold text-blue-700 dark:text-blue-300">
            <Type className="w-3.5 h-3.5" />
            <span>문서 편집성: {isWord ? "자유로운 글자 수정 가능" : "수정 불가 (고정 레이아웃)"}</span>
          </div>
          <button
            type="button"
            onClick={toggleFormat}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isWord
                ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-blue-500/25 hover:opacity-95"
                : "bg-red-600 text-white hover:bg-red-700 border border-red-500"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isWord ? "Word 편집 문서 뷰" : "PDF 원본 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: PDF vs Word Simulation Frame ── */}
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
            <span>원본: 2026_기업_업무협약서_최종본.pdf</span>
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
                isWord ? "bg-blue-50 dark:bg-blue-950/60 text-blue-600" : "bg-red-50 dark:bg-red-950/60 text-red-600"
              )}>
                {isWord ? <FileText className="w-4 h-4" /> : <FileCode2 className="w-4 h-4" />}
              </div>
              <div>
                <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white">
                  MOU Business Agreement (업무 협약서)
                </span>
                <div className="text-[10px] font-mono text-slate-400">STATUS: {isWord ? "Editable Word (.docx)" : "Read-Only Fixed PDF"}</div>
              </div>
            </div>
            <span className={cn(
              "text-[10px] font-mono px-2.5 py-1 rounded-md font-bold border transition-colors",
              isWord
                ? "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800"
                : "bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800"
            )}>
              {isWord ? "EDITABLE DOCX" : "LOCKED PDF"}
            </span>
          </div>

          {/* Visual Document Layout Simulation */}
          <div className="relative rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4 space-y-3">
            <div className="flex items-center justify-between text-[11px] font-mono border-b border-slate-200 dark:border-slate-700 pb-2">
              <span className="font-bold text-slate-700 dark:text-slate-300">
                제 2 조 [공동 사업 협력 범위]
              </span>
              <span className={cn(
                "px-2 py-0.5 rounded text-[10px] font-bold",
                isWord ? "bg-blue-50 text-blue-600 dark:bg-blue-950/60" : "bg-slate-100 text-slate-400 dark:bg-slate-800"
              )}>
                {isWord ? "커서 타이핑 편집 활성" : "텍스트 수정 잠김"}
              </span>
            </div>

            {/* Document Content Box with simulated Word typing cursor */}
            <div className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-slate-100 dark:border-slate-800 space-y-2 text-xs leading-relaxed">
              <p className="text-slate-700 dark:text-slate-300 text-[11px]">
                양 당사자는 본 협약에 따라 웹 기반 문서 자동화 솔루션의 공동 개발 및{' '}
                {isWord ? (
                  <span className="bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 border-b-2 border-blue-600 px-1 py-0.5 rounded">
                    글로벌 마케팅 판로 개척<span className="inline-block w-0.5 h-3 bg-blue-600 ml-0.5 animate-pulse" />
                  </span>
                ) : (
                  <span className="text-slate-500">글로벌 마케팅 판로 개척 (수정 불가)</span>
                )}{' '}
                을 위해 상호 신뢰를 바탕으로 적극 협력한다.
              </p>
            </div>
          </div>

          {/* Diagnostic Metrics */}
          <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-xs">
            <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <div className="text-[10px] text-slate-400">단락/폰트 스타일 분해</div>
              <div className="font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                <span>{isWord ? "편집용 단락 객체 복원" : "고정 벡터 좌표"}</span>
              </div>
            </div>
            <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <div className="text-[10px] text-slate-400">MS Office / 한글 호환</div>
              <div className="font-bold text-slate-700 dark:text-slate-300">
                {isWord ? "표준 OOXML .docx 생성" : "수정 불가 PDF"}
              </div>
            </div>
          </div>

          {/* Footer Quality Tag */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>변환 엔진: AI 기반 문단 구조화 파이프라인</span>
            <span className="text-blue-600 dark:text-blue-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>{isWord ? "편집 가능한 워드 복원 완료" : "잠긴 PDF"}</span>
            </span>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-lg mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-blue-600" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 워드본:</span>
            <span className="text-blue-600 dark:text-blue-400 font-bold">2026_기업_업무협약서_편집가능.docx</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">DOCX 표준 호환</span>
            <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-[10px] font-black">
              DOCX EXPORT
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 카드를 클릭하면 편집 가능한 Word 문서와 고정된 PDF 상태가 실시간 토글됩니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
