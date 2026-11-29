import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileCode,
  CheckCircle2,
  FolderDown,
  RefreshCw,
  Copy,
  Sparkles,
  Check,
  Cpu,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

export function PdfToTextShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isText, setIsText] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [copied, setCopied] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 서식 PDF ➔ 순수 텍스트 추출 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: 서식이 엉킨 PDF 뷰 노출
    setIsText(false);

    // 2단계: 1.0초 후 정제된 순수 텍스트로 자동 추출
    const timer1 = setTimeout(() => {
      setIsText(true);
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
    setIsText((prev) => !prev);
  };

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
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
                <FileCode className="w-4 h-4 text-blue-600" />
                PDF TO CLEAN RAW TEXT EXTRACTION (PDF ➔ 순수 텍스트 초고속 추출)
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-blue-600 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                CLEAN TXT
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200/60 dark:border-blue-800/40 text-xs font-mono font-bold text-blue-700 dark:text-blue-300">
            <Cpu className="w-3.5 h-3.5" />
            <span>데이터 순도: {isText ? "노이즈 0% 순수 본문 텍스트" : "서식/태그 포함된 고정 PDF"}</span>
          </div>
          <button
            type="button"
            onClick={toggleFormat}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isText
                ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-blue-500/25 hover:opacity-95"
                : "bg-red-600 text-white hover:bg-red-700 border border-red-500"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isText ? "순수 텍스트 뷰" : "서식 PDF 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: Layout PDF vs Clean TXT Frame ── */}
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
            <span>원본: 2026_인공지능_연구_논문.pdf</span>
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
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
              <span className="text-[11px] font-mono font-bold text-slate-800 dark:text-slate-200">
                {isText ? "EXTRACTED_PAYLOAD.TXT · UTF-8 STRING" : "PAGE_01_RAW_SCAN.PDF"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {isText && (
                <button
                  type="button"
                  onClick={handleCopy}
                  className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 text-[10px] font-mono font-bold flex items-center gap-1 hover:bg-blue-100 transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? "복사됨!" : "텍스트 복사"}</span>
                </button>
              )}
              <span className={cn(
                "text-[10px] font-mono px-2 py-0.5 rounded font-bold border",
                isText
                  ? "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800"
                  : "bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800"
              )}>
                {isText ? "PURE DATA TXT" : "LOCKED PDF"}
              </span>
            </div>
          </div>

          {/* Text Content Simulation */}
          <div className="space-y-2 font-mono text-xs">
            {isText ? (
              // Clean Raw Text Payload
              <div className="p-3.5 rounded-xl bg-blue-50/40 dark:bg-blue-950/20 border border-blue-200/60 dark:border-blue-800/40 space-y-2">
                <div className="text-[10px] font-bold text-blue-700 dark:text-blue-300 border-b border-blue-100 dark:border-blue-900 pb-1">
                  [TEXT_STREAM] UTF-8 인코딩 정리 텍스트
                </div>
                <p className="text-[11px] text-slate-800 dark:text-slate-200 leading-relaxed">
                  "본 문서에서는 웹 기반 PDF 텍스트 추출 파이프라인을 통해 다단 레이아웃과 표 영역의 텍스트를 읽기 순서에 맞춰 구조화하는 방법을 정리하였다."
                </p>
                <div className="text-[10px] text-slate-400">
                  글자 수: 112자 | 단어 수: 21단어 | 토큰 크기: 48 tokens
                </div>
              </div>
            ) : (
              // Messy PDF Layout Copy Attempt
              <div className="p-3 bg-red-50/40 dark:bg-red-950/20 rounded-xl border border-red-200/60 dark:border-red-800/40 space-y-1.5 text-slate-600 dark:text-slate-400 text-[11px]">
                <div className="text-[10px] font-bold text-red-600 dark:text-red-400 flex items-center justify-between">
                  <span>[PDF 복사 시도 시 발생하는 깨짐 현상]</span>
                  <span className="text-[9px]">단락 분리 왜곡</span>
                </div>
                <div className="p-2 rounded bg-white/60 dark:bg-slate-900/60 text-[10px] font-mono leading-tight">
                  본 문서에서는 웹 기반 PDF 추출 엔진이\n[표 1-A 헤더] 다단 레이아웃 문서에서\n[페이지 1 하단 주석 14] 텍스트를 순서대로...
                </div>
              </div>
            )}
          </div>

          {/* Diagnostic Metrics */}
          <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-xs">
            <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <div className="text-[10px] text-slate-400">줄바꿈 정규화</div>
              <div className="font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                <span>{isText ? "불필요한 개행 자동 정리" : "줄바꿈 강제 분리 깨짐"}</span>
              </div>
            </div>
            <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <div className="text-[10px] text-slate-400">LLM 주입 적합도</div>
              <div className="font-bold text-slate-700 dark:text-slate-300">
                {isText ? "RAG / 프롬프트 즉시 주입 가능" : "전처리 정제 필요"}
              </div>
            </div>
          </div>

          {/* Footer Quality Tag */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>엔진: Server PDF 텍스트 스트림 추출 엔진</span>
            <span className="text-blue-600 dark:text-blue-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>{isText ? "순수 텍스트 추출 완료" : "레이아웃 PDF"}</span>
            </span>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-lg mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-blue-600" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 TXT본:</span>
            <span className="text-blue-600 dark:text-blue-400 font-bold">연구논문_본문_텍스트.txt</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">UTF-8 텍스트 추출</span>
            <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-[10px] font-black">
              TXT EXPORT
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 카드를 클릭하면 순수 텍스트 상태와 서식이 엉킨 원본 PDF 상태가 실시간 토글됩니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
