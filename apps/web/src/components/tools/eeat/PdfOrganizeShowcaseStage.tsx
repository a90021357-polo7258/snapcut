import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  FileText,
  GripVertical,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Download,
  RefreshCw,
  FolderDown,
  Layers,
  ArrowUpDown,
  MoveHorizontal,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface PdfOrganizeShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

interface OrganizePageItem {
  id: string;
  originalNum: number;
  currentNum: number;
  title: string;
  badge: string;
  accentColor: string;
}

const SHUFFLED_PAGES: OrganizePageItem[] = [
  { id: 'p3', originalNum: 3, currentNum: 1, title: '재무 결산 차트', badge: 'FINANCE', accentColor: 'border-amber-400/80 bg-amber-500/10 text-amber-300' },
  { id: 'p1', originalNum: 1, currentNum: 2, title: '표지 및 목차', badge: 'COVER', accentColor: 'border-sky-400/80 bg-sky-500/10 text-sky-300' },
  { id: 'p4', originalNum: 4, currentNum: 3, title: '맺음말 및 서명', badge: 'SIGN', accentColor: 'border-emerald-400/80 bg-emerald-500/10 text-emerald-300' },
  { id: 'p2', originalNum: 2, currentNum: 4, title: '사업 실행 계획', badge: 'PLAN', accentColor: 'border-indigo-400/80 bg-indigo-500/10 text-indigo-300' },
];

const ORDERED_PAGES: OrganizePageItem[] = [
  { id: 'p1', originalNum: 1, currentNum: 1, title: '표지 및 목차', badge: 'COVER', accentColor: 'border-sky-400/80 bg-sky-500/10 text-sky-300' },
  { id: 'p2', originalNum: 2, currentNum: 2, title: '사업 실행 계획', badge: 'PLAN', accentColor: 'border-indigo-400/80 bg-indigo-500/10 text-indigo-300' },
  { id: 'p3', originalNum: 3, currentNum: 3, title: '재무 결산 차트', badge: 'FINANCE', accentColor: 'border-amber-400/80 bg-amber-500/10 text-amber-300' },
  { id: 'p4', originalNum: 4, currentNum: 4, title: '맺음말 및 서명', badge: 'SIGN', accentColor: 'border-emerald-400/80 bg-emerald-500/10 text-emerald-300' },
];

/**
 * 🏛️ PDF Organize Showcase Stage (Option A: Hybrid Motion Model)
 * - 1단계: 뷰포트 진입 시 뒤섞인 페이지(3-1-4-2)가 정순(1-2-3-4)으로 부드럽게 재배열되는 자동 시연
 * - 2단계: 시연 완료 후 마우스 드래그/클릭으로 순서 재정렬 자유 인터랙션 지원
 */
export function PdfOrganizeShowcaseStage({ spec }: PdfOrganizeShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pages, setPages] = useState<OrganizePageItem[]>(ORDERED_PAGES);
  const [isSorted, setIsSorted] = useState(true);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // ── [1단계] 화면 진입 시 1회 맛보기 자동 시연 (Auto-Sweep 1.2s) ──
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);
    setIsSorted(false);
    setPages(SHUFFLED_PAGES); // 뒤섞인 상태로 시작

    // 0.6초 후 올바른 1-2-3-4 순서로 매끄럽게 재배열
    const timer1 = setTimeout(() => {
      setIsSorted(true);
      setPages(ORDERED_PAGES);
    }, 600);

    // 1.5초 후 사용자 제어권 전환
    const timer2 = setTimeout(() => {
      setAutoSweepActive(false);
    }, 1500);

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

  // 정렬/뒤섞임 수동 토글
  const toggleSortState = () => {
    if (isSorted) {
      setIsSorted(false);
      setPages(SHUFFLED_PAGES);
    } else {
      setIsSorted(true);
      setPages(ORDERED_PAGES);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-slate-50/90 dark:bg-slate-900/90 p-4 sm:p-6 md:p-8 space-y-6 select-none overflow-hidden"
    >
      {/* ── Top Telemetry & SnapCut Signature Hub ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-3.5 h-3.5 rounded-full bg-emerald-600 animate-pulse shadow-[0_0_12px_rgba(5,150,105,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tracking-wider flex items-center gap-1.5">
                <ArrowUpDown className="w-4 h-4 text-emerald-600" />
                VISUAL PAGE REORDER ENGINE
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                PAGE REORDER
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/40 text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>정렬 상태: {isSorted ? "정순 (1-2-3-4)" : "뒤섞임 (3-1-4-2)"}</span>
          </div>
          <button
            type="button"
            onClick={toggleSortState}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isSorted
                ? "bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-emerald-500/25 hover:opacity-95"
                : "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isSorted ? "재배열 완료 뷰" : "뒤섞인 원본 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: Drag & Drop Interactive Page Cards ── */}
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
            <span>문서: 2026_사업기획서_스캔본.pdf (총 4p)</span>
          </span>
        </div>

        {/* ── Page Grid with Smooth Layout Animation ── */}
        <div className="relative w-full max-w-2xl flex flex-col items-center justify-center py-4">
          <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4 relative z-10">
            {pages.map((page, idx) => (
              <motion.div
                key={page.id}
                layout
                transition={{
                  type: 'spring',
                  stiffness: 350,
                  damping: 25,
                }}
                className={cn(
                  "relative rounded-2xl border p-3.5 sm:p-4 flex flex-col justify-between shadow-md transition-all duration-300 backdrop-blur-sm bg-white dark:bg-slate-900",
                  page.accentColor,
                  "hover:translate-y-[-4px] hover:shadow-xl cursor-grab active:cursor-grabbing"
                )}
                style={{ minHeight: '210px' }}
              >
                {/* Header with Sequence Number & Drag Grip */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-black bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-xs">
                      #{idx + 1}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      (원: P.{page.originalNum})
                    </span>
                  </div>

                  <GripVertical className="w-4 h-4 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors" />
                </div>

                {/* Page Mock Content */}
                <div className="space-y-1.5 my-2">
                  <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded w-full" />
                  <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded w-5/6" />
                  <div className="h-12 rounded-lg my-1.5 flex items-center justify-center p-2 border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 font-bold">
                    <span className="text-[9px] font-mono text-center">
                      {page.title}
                    </span>
                  </div>
                  <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded w-4/6" />
                </div>

                {/* Footer Tag */}
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono">
                  <span className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>순서 확정</span>
                  </span>
                  <span className="text-slate-400 font-bold">{page.badge}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-xl mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-emerald-600" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 새 문서:</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">2026_사업기획서_순서정렬본.pdf</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">4장 전수 재배열 (무손실 100%)</span>
            <span className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-[10px] font-black">
              PAGE REORDER READY
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 순서 정렬 버튼을 누르면 뒤섞인 페이지가 올바른 1-2-3-4 순서로 매끄럽게 재배열됩니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
