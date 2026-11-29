import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Unlock,
  Lock,
  CheckCircle2,
  FolderDown,
  RefreshCw,
  KeyRound,
  ShieldAlert,
  FileCheck,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

export function PdfUnlockShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isUnlocked, setIsUnlocked] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 잠금 해제 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: 잠겨 있는 상태 노출
    setIsUnlocked(false);

    // 2단계: 1.0초 후 비밀번호 복호화 및 잠금 해제
    const timer1 = setTimeout(() => {
      setIsUnlocked(true);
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

  const toggleUnlock = () => {
    setIsUnlocked((prev) => !prev);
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
          <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_12px_rgba(16,185,129,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tracking-wider flex items-center gap-1.5">
                <Unlock className="w-4 h-4 text-emerald-500" />
                INSTANT PDF DECRYPTION ENGINE
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-emerald-500 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                INSTANT DECRYPT
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/40 text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300">
            <FileCheck className="w-3.5 h-3.5" />
            <span>상태: {isUnlocked ? "암호 잠금 해제 완료" : "비밀번호 잠김 상태"}</span>
          </div>
          <button
            type="button"
            onClick={toggleUnlock}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isUnlocked
                ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-emerald-500/25 hover:opacity-95"
                : "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isUnlocked ? "잠금 해제 완료 뷰" : "암호 잠김 문서 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: Decrypted PDF Sheet Frame ── */}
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
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>문서: 2026_특허출원_명세서_보안문서.pdf</span>
          </span>
        </div>

        {/* A4 Sheet Frame */}
        <div
          onClick={toggleUnlock}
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
                isUnlocked ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600" : "bg-rose-50 dark:bg-rose-950/60 text-rose-600"
              )}>
                {isUnlocked ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
              </div>
              <div>
                <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white">
                  2026년도 AI 미디어 처리 핵심 특허 명세서
                </span>
                <div className="text-[10px] font-mono text-slate-400">PAT-2026-UNLOCKED</div>
              </div>
            </div>
            <span className={cn(
              "text-[10px] font-mono px-2.5 py-1 rounded-md font-bold border transition-colors",
              isUnlocked
                ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
                : "bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800"
            )}>
              {isUnlocked ? "UNLOCKED (해제됨)" : "PASSWORD PROTECTED"}
            </span>
          </div>

          {/* Document Content / Unlock Key Simulation */}
          <div className="space-y-3 py-1 font-mono text-xs">
            {/* Password Auth Result */}
            <div className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <span className="font-bold text-slate-500 flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5 text-emerald-500" />
                마스터 암호 인증:
              </span>
              <div className="flex items-center gap-1.5 text-emerald-600 font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{isUnlocked ? "인증 성공 (암호 제거됨)" : "암호 입력 필요"}</span>
              </div>
            </div>

            {/* Content Preview */}
            <div className="p-3 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-1.5 text-[11px]">
              <div className="text-slate-500 font-bold">[특허 요약문 열람]</div>
              <div className={cn(
                "transition-all leading-relaxed",
                isUnlocked
                  ? "text-slate-700 dark:text-slate-300"
                  : "blur-[3px] text-slate-400 select-none"
              )}>
                본 문서는 웹 브라우저에서 별도 프로그램 설치 없이 PDF 잠금 해제와 문서 변환을 간편하게 처리하는 워크플로에 관한 것으로...
              </div>
            </div>
          </div>

          {/* Footer Security Stamp Tag */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>열람 제약: 0건 (완전 자유 해제)</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              <span>{isUnlocked ? "복호화 해제 완료" : "잠금 상태"}</span>
            </span>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-lg mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-emerald-500" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 잠금 해제본:</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">2026_특허출원_명세서_잠금해제본.pdf</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">HTTPS 전송 · 약 1시간 후 자동 삭제</span>
            <span className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-[10px] font-black">
              PDF DECRYPTED
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 문서를 클릭하면 잠금 해제 상태와 암호 잠김 상태가 실시간 토글됩니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
