import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Lock,
  Unlock,
  ShieldCheck,
  Key,
  FolderDown,
  RefreshCw,
  CheckCircle2,
  FileText,
  Printer,
  Copy,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

export function PdfProtectShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLocked, setIsLocked] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 잠금 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: 잠금 전 비암호화 문서 상태
    setIsLocked(false);

    // 2단계: 1.0초 후 AES-256 비트 암호화 잠금 활성화
    const timer1 = setTimeout(() => {
      setIsLocked(true);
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

  const toggleLock = () => {
    setIsLocked((prev) => !prev);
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
          <div className="w-3.5 h-3.5 rounded-full bg-amber-500 animate-pulse shadow-[0_0_12px_rgba(245,158,11,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tracking-wider flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-amber-500" />
                AES-256 MILITARY-GRADE ENCRYPTION
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-amber-500 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                AES-256 LOCK
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-800/40 text-xs font-mono font-bold text-amber-700 dark:text-amber-300">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>암호화 처리: HTTPS 전송 · 약 1시간 후 자동 삭제</span>
          </div>
          <button
            type="button"
            onClick={toggleLock}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isLocked
                ? "bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-amber-500/25 hover:opacity-95"
                : "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isLocked ? "암호화 잠금 완료 뷰" : "비암호화 원본 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: Secured PDF Sheet Frame ── */}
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
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span>문서: 2026_미공개_재무제표_대외비.pdf</span>
          </span>
        </div>

        {/* A4 Security Sheet Frame */}
        <div
          onClick={toggleLock}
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
                isLocked ? "bg-amber-50 dark:bg-amber-950/60 text-amber-600" : "bg-slate-100 dark:bg-slate-800 text-slate-600"
              )}>
                {isLocked ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
              </div>
              <div>
                <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white">
                  2026년 상반기 결산 재무제표 (대외비)
                </span>
                <div className="text-[10px] font-mono text-slate-400">FIN-2026-CONFIDENTIAL</div>
              </div>
            </div>
            <span className={cn(
              "text-[10px] font-mono px-2.5 py-1 rounded-md font-bold border transition-colors",
              isLocked
                ? "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 border-slate-200"
            )}>
              {isLocked ? "AES-256 LOCKED" : "UNPROTECTED"}
            </span>
          </div>

          {/* Security Permissions Grid */}
          <div className="space-y-3 py-1 font-mono text-xs">
            {/* Key Password Mask */}
            <div className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <span className="font-bold text-slate-500 flex items-center gap-1.5">
                <Key className="w-3.5 h-3.5 text-amber-500" />
                열람 비밀번호:
              </span>
              <div className="flex items-center gap-1.5">
                <span className={cn(
                  "px-2.5 py-0.5 rounded text-[11px] font-bold tracking-widest transition-all",
                  isLocked ? "bg-amber-500/15 text-amber-600 border border-amber-500/30" : "bg-slate-200 dark:bg-slate-800 text-slate-400"
                )}>
                  {isLocked ? "••••••••••••" : "(설정 안 됨)"}
                </span>
              </div>
            </div>

            {/* Permission 1: Printing */}
            <div className="flex items-center justify-between p-2 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 text-[11px]">
              <span className="font-bold text-slate-500 flex items-center gap-1.5">
                <Printer className="w-3.5 h-3.5" />
                고해상도 인쇄 권한:
              </span>
              <span className={cn(
                "font-bold",
                isLocked ? "text-rose-600" : "text-emerald-600"
              )}>
                {isLocked ? "인쇄 금지 (차단됨)" : "자유 인쇄 가능"}
              </span>
            </div>

            {/* Permission 2: Copying */}
            <div className="flex items-center justify-between p-2 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 text-[11px]">
              <span className="font-bold text-slate-500 flex items-center gap-1.5">
                <Copy className="w-3.5 h-3.5" />
                텍스트 및 이미지 복사:
              </span>
              <span className={cn(
                "font-bold",
                isLocked ? "text-rose-600" : "text-emerald-600"
              )}>
                {isLocked ? "복사 금지 (차단됨)" : "자유 복사 가능"}
              </span>
            </div>
          </div>

          {/* Footer Security Stamp Tag */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>보안 레벨: 최고 등급 (256-bit)</span>
            <span className="text-amber-600 dark:text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-500" />
              <span>{isLocked ? "암호화 보호 활성" : "보호 비활성"}</span>
            </span>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-lg mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-amber-500" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 암호화본:</span>
            <span className="text-amber-600 dark:text-amber-400 font-bold">2026_미공개_재무제표_보호본.pdf</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">HTTPS · ~1시간 후 삭제</span>
            <span className="px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 text-[10px] font-black">
              AES-256 ENCRYPTION
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 문서를 클릭하면 AES-256 비트 암호화 잠금 상태가 실시간 토글됩니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
