import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  CheckCircle2,
  FolderDown,
  RefreshCw,
  Smartphone,
  Sparkles,
  LayoutTemplate,
  Monitor,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

export function PdfToHtmlShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHtml, setIsHtml] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 고정 PDF ➔ 반응형 HTML5 리플로우 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: 고정 비율 PDF 뷰 노출
    setIsHtml(false);

    // 2단계: 1.0초 후 반응형 시맨틱 HTML5 뷰로 자동 변환
    const timer1 = setTimeout(() => {
      setIsHtml(true);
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
    setIsHtml((prev) => !prev);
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
          <div className="w-3.5 h-3.5 rounded-full bg-indigo-600 animate-pulse shadow-[0_0_12px_rgba(79,70,229,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tracking-wider flex items-center gap-1.5">
                <Code2 className="w-4 h-4 text-indigo-600" />
                PDF TO SEMANTIC RESPONSIVE HTML5 (PDF ➔ 시맨틱 반응형 웹 문서 변환)
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-indigo-600 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                HTML5 REFLOW
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200/60 dark:border-indigo-800/40 text-xs font-mono font-bold text-indigo-700 dark:text-indigo-300">
            <Smartphone className="w-3.5 h-3.5" />
            <span>모바일 가독성: {isHtml ? "텍스트 자동 리플로우 적용" : "수동 줌인 필요 (불편)"}</span>
          </div>
          <button
            type="button"
            onClick={toggleFormat}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isHtml
                ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-indigo-500/25 hover:opacity-95"
                : "bg-red-600 text-white hover:bg-red-700 border border-red-500"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isHtml ? "반응형 HTML5 뷰" : "고정 비율 PDF 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: Fixed PDF vs Responsive HTML5 Frame ── */}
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
            <span>원본: 2026_클라우드_인프라_보고서.pdf</span>
          </span>
        </div>

        {/* Document Frame Simulation */}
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
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
              <span className="text-[11px] font-mono font-bold text-slate-800 dark:text-slate-200">
                {isHtml ? "index.html · W3C VALID SEMANTIC HTML5" : "PAGE 1 · FIXED VECTOR PDF"}
              </span>
            </div>
            <span className={cn(
              "text-[10px] font-mono px-2 py-0.5 rounded font-bold border",
              isHtml
                ? "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800"
                : "bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800"
            )}>
              {isHtml ? "RESPONSIVE DOM" : "FIXED CANVAS"}
            </span>
          </div>

          {/* Body Content Simulation */}
          <div className="space-y-3">
            <div className={cn(
              "p-3 rounded-lg border transition-all",
              isHtml
                ? "bg-indigo-50/30 dark:bg-indigo-950/20 border-indigo-200/60 dark:border-indigo-800/40"
                : "bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700"
            )}>
              <div className="flex items-center justify-between text-[11px] font-mono text-indigo-600 dark:text-indigo-400 font-bold mb-1">
                <span>{isHtml ? "<article class=\"prose\">" : "[고정된 A4 프레임]"}</span>
                {isHtml && <span className="text-[9px] text-slate-400">Flex/Grid 자동 줄바꿈</span>}
              </div>
              <h4 className="text-base sm:text-lg font-black tracking-tight text-slate-900 dark:text-white">
                차세대 분산 엣지 컴퓨팅 전략
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                {isHtml ? (
                  "본문 텍스트가 화면 폭에 맞추어 유연하게 흐르며, 스크린 리더와 모바일 브라우저에서 확대 없이 편안하게 읽을 수 있습니다."
                ) : (
                  "고정 비율 픽셀 폰트로 인해 화면이 좁은 모바일에서는 글자가 너무 작게 표시되어 확대(Zoom-in)가 필요합니다."
                )}
              </p>
            </div>

            <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] font-mono">
              <span className="text-slate-500">웹 접근성 (a11y):</span>
              <span className="font-bold text-indigo-600 dark:text-indigo-400">
                {isHtml ? "WCAG 2.1 AA 시맨틱 태그 준수" : "접근성 태그 부재 (스크린리더 미지원)"}
              </span>
            </div>
          </div>

          {/* Footer Quality Tag */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>엔진: 시맨틱 DOM 트리 생성 파이프라인</span>
            <span className="text-indigo-600 dark:text-indigo-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>{isHtml ? "웹 문서 변환 완료" : "잠긴 PDF"}</span>
            </span>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-lg mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-indigo-600" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 HTML본:</span>
            <span className="text-indigo-600 dark:text-indigo-400 font-bold">인프라보고서_웹문서.html</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">반응형 리플로우 보증</span>
            <span className="px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-[10px] font-black">
              HTML5 EXPORT
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 카드를 클릭하면 반응형 HTML5 상태와 고정 비율 PDF 상태가 실시간 토글됩니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
