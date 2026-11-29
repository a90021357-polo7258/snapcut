import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Wrench,
  AlertTriangle,
  CheckCircle2,
  FolderDown,
  RefreshCw,
  FileX,
  FileCheck2,
  ShieldCheck,
  Binary,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

export function PdfRepairShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isRepaired, setIsRepaired] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 복구 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: 손상된 오류 원본 상태 노출
    setIsRepaired(false);

    // 2단계: 1.0초 후 깨진 헤더와 스트림을 자동 복구
    const timer1 = setTimeout(() => {
      setIsRepaired(true);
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

  const toggleRepair = () => {
    setIsRepaired((prev) => !prev);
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
          <div className="w-3.5 h-3.5 rounded-full bg-rose-600 animate-pulse shadow-[0_0_12px_rgba(225,29,72,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tracking-wider flex items-center gap-1.5">
                <Wrench className="w-4 h-4 text-rose-600" />
                BINARY PDF STREAM RECONSTRUCTION ENGINE (손상된 PDF 구조 복구)
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-rose-600 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                STREAM RECOVERY
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200/60 dark:border-rose-800/40 text-xs font-mono font-bold text-rose-700 dark:text-rose-300">
            <Binary className="w-3.5 h-3.5" />
            <span>상태: {isRepaired ? "오브젝트 구조 복구 완료" : "오류: Corrupted Header"}</span>
          </div>
          <button
            type="button"
            onClick={toggleRepair}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isRepaired
                ? "bg-gradient-to-r from-rose-600 to-red-600 text-white shadow-rose-500/25 hover:opacity-95"
                : "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isRepaired ? "복구 완료본 뷰" : "손상된 원본 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: Corrupted vs Repaired Comparison Frame ── */}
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
            <span className="w-2 h-2 rounded-full bg-rose-600 animate-pulse" />
            <span>문서: 2026_긴급_복구대상_손상보고서.pdf</span>
          </span>
        </div>

        {/* Diagnostic Sheet Frame */}
        <div
          onClick={toggleRepair}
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
                isRepaired ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600" : "bg-rose-50 dark:bg-rose-950/60 text-rose-600"
              )}>
                {isRepaired ? <FileCheck2 className="w-4 h-4" /> : <FileX className="w-4 h-4" />}
              </div>
              <div>
                <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white">
                  2026 손상 보고서 진단 및 복구 결과
                </span>
                <div className="text-[10px] font-mono text-slate-400">BINARY XREF RECOVERY</div>
              </div>
            </div>
            <span className={cn(
              "text-[10px] font-mono px-2.5 py-1 rounded-md font-bold border transition-colors",
              isRepaired
                ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
                : "bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800"
            )}>
              {isRepaired ? "REPAIRED (복구 완료)" : "CORRUPTED (열기 불가)"}
            </span>
          </div>

          {/* Diagnostic Console Box */}
          <div className="space-y-3 font-mono text-xs">
            <div className={cn(
              "p-3 rounded-lg border transition-all text-[11px] leading-relaxed space-y-1.5",
              isRepaired
                ? "bg-emerald-50/40 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-slate-700 dark:text-slate-300"
                : "bg-rose-50/50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300"
            )}>
              <div className="font-bold flex items-center gap-1.5">
                {isRepaired ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>바이너리 재구성 완료: 모든 스트림 복원됨</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-600 animate-bounce" />
                    <span>Error: Corrupted xref table (오프셋 0x4F2A 읽기 실패)</span>
                  </>
                )}
              </div>
              <div className="text-[10px] opacity-80">
                {isRepaired
                  ? "• 24개 페이지 트리 구조 재생성 완료\n• 깨진 트레일러 딕셔너리 재할당 성공\n• 텍스트 및 이미지 레이어 손실 0%"
                  : "• 파일 끝(EOF) 마커 누락으로 PDF 뷰어 충돌\n• 페이지 스트림 파싱 중단"}
              </div>
            </div>

            {/* Spec Attributes Grid */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="p-2 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
                <div className="text-[10px] text-slate-400">복원된 페이지 수</div>
                <div className="font-bold text-slate-700 dark:text-slate-300">
                  {isRepaired ? "24 / 24 페이지 (100%)" : "0 페이지 (로드 실패)"}
                </div>
              </div>
              <div className="p-2 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
                <div className="text-[10px] text-slate-400">데이터 손실률</div>
                <div className={cn(
                  "font-bold",
                  isRepaired ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600"
                )}>
                  {isRepaired ? "정상 복구됨" : "구조 손상 상태"}
                </div>
              </div>
            </div>
          </div>

          {/* Footer Quality Tag */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>서버 PDF 구조 복구 엔진</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              <span>{isRepaired ? "복구 정상화 완료" : "구조 오류 감지됨"}</span>
            </span>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-lg mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-rose-600" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 복구본:</span>
            <span className="text-rose-600 dark:text-rose-400 font-bold">2026_긴급_보고서_복구본.pdf</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">HTTPS 전송 · 약 1시간 후 자동 삭제</span>
            <span className="px-2 py-0.5 rounded bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 text-[10px] font-black">
              PDF REPAIRED
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 진단 카드를 클릭하면 손상 상태(에러 발생)와 복구 완료 상태가 실시간 토글됩니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
