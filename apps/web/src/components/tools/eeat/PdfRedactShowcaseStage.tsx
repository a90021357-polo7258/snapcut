import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  EyeOff,
  CheckCircle2,
  FolderDown,
  RefreshCw,
  ShieldCheck,
  FileText,
  Lock,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

export function PdfRedactShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isRedacted, setIsRedacted] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 블랙아웃 마스킹 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: 마스킹 안 된 원본 개인정보 노출
    setIsRedacted(false);

    // 2단계: 1.0초 후 블랙아웃 마스킹 영구 적용
    const timer1 = setTimeout(() => {
      setIsRedacted(true);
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

  const toggleRedact = () => {
    setIsRedacted((prev) => !prev);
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
          <div className="w-3.5 h-3.5 rounded-full bg-slate-900 dark:bg-slate-100 animate-pulse shadow-[0_0_12px_rgba(15,23,42,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tracking-wider flex items-center gap-1.5">
                <EyeOff className="w-4 h-4 text-slate-900 dark:text-slate-100" />
                PERMANENT REDACTION ENGINE
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                PRIVACY REDACTION
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-mono font-bold text-slate-800 dark:text-slate-200">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>민감 정보 마스킹(블랙아웃) 지원</span>
          </div>
          <button
            type="button"
            onClick={toggleRedact}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isRedacted
                ? "bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:opacity-95"
                : "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isRedacted ? "블랙 마스킹 완료 뷰" : "개인정보 노출 원본 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: Identification Document Sheet with Redacted Bars ── */}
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
            <span className="w-2 h-2 rounded-full bg-slate-900 dark:bg-slate-100 animate-pulse" />
            <span>문서: 2026_개인정보_포함_용역계약서.pdf</span>
          </span>
        </div>

        {/* A4 Confidential Sheet Frame */}
        <div
          onClick={toggleRedact}
          className={cn(
            "relative w-full max-w-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-2xl shadow-xl border border-slate-200/90 dark:border-slate-700 p-6 sm:p-8 space-y-4 select-none cursor-pointer transition-all duration-300 overflow-hidden",
            isHovered && "shadow-2xl translate-y-[-2px]"
          )}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-900 dark:text-slate-100">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white">
                  프리랜서 용역계약서 및 정산 명세서
                </span>
                <div className="text-[10px] font-mono text-slate-400">DOC-ID: HR-2026-PRIVACY</div>
              </div>
            </div>
            <span className={cn(
              "text-[10px] font-mono px-2.5 py-1 rounded-md font-bold border transition-colors",
              isRedacted
                ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 border-transparent shadow-xs"
                : "bg-rose-50 text-rose-700 border-rose-200"
            )}>
              {isRedacted ? "REDACTED (보호됨)" : "UNPROTECTED (노출)"}
            </span>
          </div>

          {/* Sensitive Data Rows with Redaction Masks */}
          <div className="space-y-3 py-1 font-mono text-xs">
            {/* Row 1: Resident ID */}
            <div className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <span className="font-bold text-slate-500">주민등록번호:</span>
              <div className="relative">
                <span className="text-slate-800 dark:text-slate-200 font-bold">880512-1498721</span>
                {isRedacted && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    className="absolute inset-0 bg-slate-950 dark:bg-black rounded origin-left flex items-center justify-center text-[9px] text-white/90 font-bold tracking-widest"
                  >
                    [비식별화 마스킹]
                  </motion.div>
                )}
              </div>
            </div>

            {/* Row 2: Bank Account */}
            <div className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <span className="font-bold text-slate-500">지급 계좌번호:</span>
              <div className="relative">
                <span className="text-slate-800 dark:text-slate-200 font-bold">신한 110-384-998124</span>
                {isRedacted && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    className="absolute inset-0 bg-slate-950 dark:bg-black rounded origin-left flex items-center justify-center text-[9px] text-white/90 font-bold tracking-widest"
                  >
                    [계좌정보 비공개]
                  </motion.div>
                )}
              </div>
            </div>

            {/* Row 3: Phone Number */}
            <div className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <span className="font-bold text-slate-500">휴대폰 번호:</span>
              <div className="relative">
                <span className="text-slate-800 dark:text-slate-200 font-bold">010-8923-4412</span>
                {isRedacted && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    className="absolute inset-0 bg-slate-950 dark:bg-black rounded origin-left flex items-center justify-center text-[9px] text-white/90 font-bold tracking-widest"
                  >
                    [연락처 마스킹]
                  </motion.div>
                )}
              </div>
            </div>
          </div>

          {/* Footer Security Stamp Tag */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>텍스트 스트림: 선택 영역 삭제</span>
            <span className="text-slate-900 dark:text-white font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-500" />
              <span>{isRedacted ? "3개 개인정보 마스킹 완료" : "민감정보 노출 주의"}</span>
            </span>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-lg mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-slate-900 dark:text-slate-100" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 새 문서:</span>
            <span className="text-slate-900 dark:text-slate-100 font-bold">2026_개인정보_블랙마스킹본.pdf</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">선택 영역 텍스트 삭제 및 가림 처리</span>
            <span className="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-[10px] font-black">
              REDACTION APPLIED
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 계약서 시트를 클릭하면 민감 정보 3건이 블랙아웃 마스킹 처리됩니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
