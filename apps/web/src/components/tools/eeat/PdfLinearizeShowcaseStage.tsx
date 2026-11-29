import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap,
  Globe,
  CheckCircle2,
  FolderDown,
  RefreshCw,
  Clock,
  ArrowRight,
  Wifi,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

export function PdfLinearizeShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLinearized, setIsLinearized] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 선형화 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: 선형화 전 전체 다운로드 대기 상태 노출
    setIsLinearized(false);

    // 2단계: 1.0초 후 Fast Web View 선형화 즉시 로딩으로 자동 전환
    const timer1 = setTimeout(() => {
      setIsLinearized(true);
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

  const toggleLinearize = () => {
    setIsLinearized((prev) => !prev);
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
          <div className="w-3.5 h-3.5 rounded-full bg-cyan-500 animate-pulse shadow-[0_0_12px_rgba(6,182,212,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tracking-wider flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-cyan-500" />
                FAST WEB VIEW LINEARIZATION ENGINE (웹 스트리밍 선형화 최적화)
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-cyan-500 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                FAST WEB STREAM
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-200/60 dark:border-cyan-800/40 text-xs font-mono font-bold text-cyan-700 dark:text-cyan-300">
            <Clock className="w-3.5 h-3.5" />
            <span>첫 페이지 표시: {isLinearized ? "첫 페이지 우선 표시" : "전체 다운로드 후 표시"}</span>
          </div>
          <button
            type="button"
            onClick={toggleLinearize}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isLinearized
                ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-cyan-500/25 hover:opacity-95"
                : "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isLinearized ? "Fast Web View 뷰" : "일반 비선형화 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: Streaming Comparison Frame ── */}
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
            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
            <span>문서: 2026_대용량_제품카탈로그_200p.pdf</span>
          </span>
        </div>

        {/* Streaming Performance Card */}
        <div
          onClick={toggleLinearize}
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
                isLinearized ? "bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600" : "bg-slate-100 dark:bg-slate-800 text-slate-600"
              )}>
                <Globe className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white">
                  2026 전자 카탈로그 웹 스트리밍 벤치마크
                </span>
                <div className="text-[10px] font-mono text-slate-400">HTTP BYTE-RANGE STREAMING</div>
              </div>
            </div>
            <span className={cn(
              "text-[10px] font-mono px-2.5 py-1 rounded-md font-bold border transition-colors",
              isLinearized
                ? "bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 border-slate-200"
            )}>
              {isLinearized ? "FAST WEB VIEW ON" : "NON-LINEARISED"}
            </span>
          </div>

          {/* Network Streaming Timeline */}
          <div className="space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between text-slate-500">
              <span className="font-bold">웹 브라우저 로딩 체감 속도</span>
              <span className={cn(
                "font-bold transition-colors",
                isLinearized ? "text-cyan-600 dark:text-cyan-400" : "text-amber-500"
              )}>
                {isLinearized ? "첫 페이지 우선 렌더링" : "전체 수신 후 렌더링"}
              </span>
            </div>

            {/* Visual Stream Bar */}
            <div className="p-3 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-500">1페이지 렌더링 지점:</span>
                <span className={cn(
                  "font-bold",
                  isLinearized ? "text-cyan-600" : "text-slate-400"
                )}>
                  {isLinearized ? "바이트 레인지 0~32KB 수신 즉시 완료" : "120MB 전체 수신 후 렌더링"}
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-700",
                    isLinearized
                      ? "w-[98%] bg-gradient-to-r from-cyan-500 to-blue-500"
                      : "w-[15%] bg-amber-500"
                  )}
                />
              </div>
            </div>

            {/* Protocol Metrics */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
                <div className="text-[10px] text-slate-400">선형화 딕셔너리 구조</div>
                <div className="font-bold text-slate-700 dark:text-slate-300">
                  {isLinearized ? "첫 페이지 객체 선두 배치" : "객체 무작위 산재"}
                </div>
              </div>
              <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
                <div className="text-[10px] text-slate-400">바이트 서빙 호환성</div>
                <div className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>브라우저 우선 표준</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Quality Tag */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>웹 최적화: ISO 32000-1 선형화 표준</span>
            <span className="text-cyan-600 dark:text-cyan-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>{isLinearized ? "Fast Web View 활성" : "일반 파일"}</span>
            </span>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-lg mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-cyan-600" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 선형화본:</span>
            <span className="text-cyan-600 dark:text-cyan-400 font-bold">2026_카탈로그_선형화본.pdf</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">웹 문서 초기 열람 속도 개선</span>
            <span className="px-2 py-0.5 rounded bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800 text-[10px] font-black">
              FAST STREAM
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 카드를 클릭하면 Fast Web View 상태와 일반 대기 상태가 실시간 토글됩니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
