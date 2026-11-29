import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  CheckCircle2,
  FolderDown,
  RefreshCw,
  Printer,
  Sparkles,
  BookOpen,
  FileCode2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

export function PdfMarkdownToPdfShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPdf, setIsPdf] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 마크다운 텍스트 ➔ 스위스 타이포그래피 PDF 조판 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: 마크다운 기호가 노출된 플레인 텍스트 상태 노출
    setIsPdf(false);

    // 2단계: 1.0초 후 스위스 스타일 타이포그래피 PDF로 자동 변환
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
          <div className="w-3.5 h-3.5 rounded-full bg-violet-600 animate-pulse shadow-[0_0_12px_rgba(124,58,237,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tracking-wider flex items-center gap-1.5">
                <FileCode2 className="w-4 h-4 text-violet-600" />
                MARKDOWN TO SWISS TYPOGRAPHY PDF (마크다운 ➔ 스위스 타이포그래피 PDF 조판)
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-violet-600 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                SWISS TYPESET
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-violet-50 dark:bg-violet-950/40 border border-violet-200/60 dark:border-violet-800/40 text-xs font-mono font-bold text-violet-700 dark:text-violet-300">
            <BookOpen className="w-3.5 h-3.5" />
            <span>조판 엔진: {isPdf ? "스위스 인터내셔널 그리드 + 코드 하이라이트" : "원시 마크다운 소스"}</span>
          </div>
          <button
            type="button"
            onClick={toggleFormat}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isPdf
                ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-violet-500/25 hover:opacity-95"
                : "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isPdf ? "스위스 조판 PDF 뷰" : "원시 마크다운 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: Raw Markdown vs Swiss PDF Frame ── */}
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
            <span className="w-2 h-2 rounded-full bg-violet-600" />
            <span>원본: ARCHITECTURE_SPEC.md</span>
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
              <span className="w-2.5 h-2.5 rounded-full bg-violet-500" />
              <span className="text-[11px] font-mono font-bold text-slate-800 dark:text-slate-200">
                {isPdf ? "TECHNICAL_WHITE_PAPER.PDF · SWISS STYLE" : "RAW_SOURCE_STREAM.MD"}
              </span>
            </div>
            <span className={cn(
              "text-[10px] font-mono px-2 py-0.5 rounded font-bold border",
              isPdf
                ? "bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-800"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-700"
            )}>
              {isPdf ? "SWISS TYPESET PDF" : "MARKDOWN"}
            </span>
          </div>

          {/* Document Content Simulation */}
          <div className="space-y-3 font-mono text-xs">
            {isPdf ? (
              // Swiss Typographic PDF Style: Bold geometric headings, clean code block, subtle rule
              <div className="space-y-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/80">
                <div>
                  <div className="text-[10px] font-bold tracking-widest text-violet-600 dark:text-violet-400 uppercase">
                    SYSTEM ARCHITECTURE
                  </div>
                  <h3 className="text-base sm:text-lg font-black tracking-tight text-slate-900 dark:text-white mt-0.5">
                    1. Structured Markdown Engine
                  </h3>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                  문서 변환 파이프라인은 HTTPS 암호화 전송으로 처리되며, 업로드 및 결과 파일은 약 1시간 후 순차적으로 자동 삭제됩니다.
                </p>
                <div className="p-2.5 rounded-lg bg-slate-900 text-emerald-400 font-mono text-[10px] space-y-0.5 shadow-inner">
                  <div className="text-slate-500">// TypeScript Pipeline Config</div>
                  <div>export const SANDBOX_LEVEL = 'LEVEL_3_STRICT';</div>
                  <div>export const AUTO_DELETE_HOURS = 1;</div>
                </div>
              </div>
            ) : (
              // Raw Markdown Stream Style
              <div className="p-3.5 bg-slate-100 dark:bg-slate-950 rounded-xl text-slate-600 dark:text-slate-400 text-[11px] font-mono leading-relaxed space-y-1">
                <div># 1. Structured Markdown Engine</div>
                <div className="text-slate-400">문서 변환 파이프라인은 **HTTPS 암호화 전송**으로 처리되며...</div>
                <div className="text-slate-500">```typescript</div>
                <div>export const SANDBOX_LEVEL = 'LEVEL_3_STRICT';</div>
                <div className="text-slate-500">```</div>
              </div>
            )}
          </div>

          {/* Diagnostic Metrics */}
          <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-xs">
            <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <div className="text-[10px] text-slate-400">코드 문법 강조 (Prism)</div>
              <div className="font-bold text-violet-600 dark:text-violet-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                <span>{isPdf ? "다크 테마 문법 하이라이트" : "일반 텍스트"}</span>
              </div>
            </div>
            <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <div className="text-[10px] text-slate-400">A4 조판 여백</div>
              <div className="font-bold text-slate-700 dark:text-slate-300">
                {isPdf ? "스위스 8pt 그리드 적용" : "여백 없음"}
              </div>
            </div>
          </div>

          {/* Footer Quality Tag */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>엔진: Server 마크다운 AST 파서 & PDF 렌더링 엔진</span>
            <span className="text-violet-600 dark:text-violet-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>{isPdf ? "스위스 조판 완료" : "원시 마크다운"}</span>
            </span>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-lg mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-violet-600" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 PDF본:</span>
            <span className="text-violet-600 dark:text-violet-400 font-bold">아키텍처명세서_기술백서.pdf</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">스위스 스타일 조판</span>
            <span className="px-2 py-0.5 rounded bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-800 text-[10px] font-black">
              PDF EXPORT
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 카드를 클릭하면 스위스 조판 PDF 상태와 날 것의 원시 마크다운 상태가 실시간 토글됩니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
