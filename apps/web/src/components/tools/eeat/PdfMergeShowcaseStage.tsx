import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  FileText,
  Layers,
  Sparkles,
  ShieldCheck,
  Download,
  CheckCircle2,
  Lock,
  ArrowRight,
  Move,
  RefreshCw,
  FolderArchive,
  Bookmark,
  Plus,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SnapCutPdfMotionBackground } from './humbleops_anchored/viewers/SnapCutPdfMotionBackground';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface PdfMergeShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

interface DocItem {
  id: string;
  name: string;
  pages: number;
  size: string;
  badgeColor: string;
  borderColor: string;
  bgColor: string;
  iconColor: string;
  desc: string;
}

const INITIAL_DOCS: DocItem[] = [
  {
    id: 'doc-a',
    name: '01_사업계획서_요약본.pdf',
    pages: 4,
    size: '1.2 MB',
    badgeColor: 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30',
    borderColor: 'border-amber-400/80',
    bgColor: 'bg-amber-50/90 dark:bg-amber-950/40',
    iconColor: 'text-amber-500',
    desc: '핵심 비즈니스 모델 및 시장 분석',
  },
  {
    id: 'doc-b',
    name: '02_재무재표_2026_1Q.pdf',
    pages: 5,
    size: '2.4 MB',
    badgeColor: 'bg-orange-500/15 text-[#FF4200] border-orange-500/30',
    borderColor: 'border-orange-500/80',
    bgColor: 'bg-orange-50/90 dark:bg-orange-950/40',
    iconColor: 'text-[#FF4200]',
    desc: '손익계산서 및 현금흐름 5개년',
  },
  {
    id: 'doc-c',
    name: '03_첨부_특허증_사본.pdf',
    pages: 3,
    size: '850 KB',
    badgeColor: 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border-indigo-500/30',
    borderColor: 'border-indigo-400/80',
    bgColor: 'bg-indigo-50/90 dark:bg-indigo-950/40',
    iconColor: 'text-indigo-500',
    desc: 'PCT 국제 출원 인증 및 라이선스',
  },
];

/**
 * 🏛️ PDF Merge Showcase Stage (Option A: Hybrid Motion Model)
 * - 1단계: 뷰포트 스크롤 진입 시 1회 맛보기 자동 바인딩 시연 (Auto-Sweep 1.2s)
 * - 2단계: 시연 완료 후 마우스 커서 호버/클릭으로 3개 문서 분리 ↔ 결합 자유 인터랙션
 */
export function PdfMergeShowcaseStage({ spec }: PdfMergeShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMerged, setIsMerged] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // 총 페이지 수 및 용량 계산
  const totalPages = INITIAL_DOCS.reduce((acc, doc) => acc + doc.pages, 0);

  // ── [1단계] 화면 진입 시 1회 맛보기 자동 시연 (Auto-Sweep 1.2s) ──
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);
    setIsMerged(false); // 먼저 흩어진 상태 노출

    // 0.4초 후 하나로 찰칵 결합
    const timer1 = setTimeout(() => {
      setIsMerged(true);
    }, 500);

    // 1.5초 후 자동 시연 종료 ➔ 사용자 자유 제어권 인계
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

  // 사용자 인터랙션 (호버 / 클릭 시 인터럽트 & 즉각 반응)
  const handleMouseEnter = () => {
    setIsHovered(true);
    if (!autoSweepActive) {
      // 호버 시 문서 분리 상태로 펼쳐서 구성 요소 확인 가능하게 지원
      setIsMerged(false);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (!autoSweepActive) {
      setIsMerged(true);
    }
  };

  const toggleMergeState = () => {
    setIsMerged((prev) => !prev);
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative w-full bg-slate-50/90 dark:bg-slate-900/90 p-4 sm:p-6 md:p-8 space-y-6 select-none overflow-hidden"
    >
      {/* ── Top Telemetry & SnapCut Signature Hub ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-3.5 h-3.5 rounded-full bg-amber-600 animate-pulse shadow-[0_0_12px_rgba(217,119,6,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tracking-wider flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-amber-600" />
                MULTI-DOCUMENT PDF BINDER
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-amber-600 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                BINDER STACK
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-800/40 text-xs font-mono font-bold text-amber-700 dark:text-amber-300">
            <Bookmark className="w-3.5 h-3.5" />
            <span>최대 20개 PDF 순서 병합</span>
          </div>
          <button
            type="button"
            onClick={toggleMergeState}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isMerged
                ? "bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-amber-500/25 hover:opacity-95"
                : "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isMerged ? "통합 바인더 결합 완료" : "문서 분리 펼침 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: 3-Stack A4 Document Binder Stage ── */}
      <div className="relative min-h-[380px] sm:min-h-[440px] md:min-h-[480px] rounded-2xl bg-white dark:bg-slate-950 border border-slate-200/90 dark:border-slate-800 shadow-sm flex flex-col items-center justify-center p-4 sm:p-8 overflow-hidden">
        {/* 🏛️ 스위스 인더스트리얼 PDF 문서 테크니컬 마스터 배경 엔진 상속 */}
        <SnapCutPdfMotionBackground mode="organize" className="opacity-25 pointer-events-none" />

        {/* Status Tag Overlay */}
        <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-white/90 dark:bg-black/80 backdrop-blur-md border border-slate-200/90 dark:border-white/10 text-slate-700 dark:text-slate-300 text-[11px] font-mono flex items-center gap-1.5 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span>{isMerged ? "상태: 1개 파일로 통합됨" : "상태: 3개 파일 큐 대기"}</span>
          </span>
        </div>

        {/* ── Visual Motion Engine ── */}
        <div className="relative w-full max-w-2xl h-[320px] sm:h-[360px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {!isMerged ? (
              /* ── 1. Unmerged Separated State (3개 낱개 파일 펼침 뷰) ── */
              <motion.div
                key="separated"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 z-10"
              >
                {INITIAL_DOCS.map((doc, idx) => (
                  <motion.div
                    key={doc.id}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.08, duration: 0.4 }}
                    className={cn(
                      "rounded-2xl border p-4 sm:p-5 flex flex-col justify-between shadow-md transition-transform duration-300 backdrop-blur-sm",
                      doc.bgColor,
                      doc.borderColor,
                      "hover:translate-y-[-4px] hover:shadow-xl"
                    )}
                    style={{ minHeight: '220px' }}
                  >
                    {/* Header */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className={cn("px-2 py-0.5 rounded-md text-[10px] font-mono font-bold border", doc.badgeColor)}>
                          PART {idx + 1}
                        </span>
                        <span className="text-[11px] font-mono font-bold text-slate-600 dark:text-slate-300">
                          {doc.pages} Pages
                        </span>
                      </div>
                      <div className="flex items-start gap-2 pt-1">
                        <FileText className={cn("w-5 h-5 shrink-0 mt-0.5", doc.iconColor)} />
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white line-clamp-2 leading-tight">
                          {doc.name}
                        </h4>
                      </div>
                      <p className="text-[10px] text-slate-600 dark:text-slate-400 font-mono">
                        {doc.desc}
                      </p>
                    </div>

                    {/* Dummy Paper Content Lines */}
                    <div className="space-y-1.5 my-3 opacity-60">
                      <div className="h-1.5 bg-slate-300 dark:bg-slate-700 rounded w-full" />
                      <div className="h-1.5 bg-slate-300 dark:bg-slate-700 rounded w-5/6" />
                      <div className="h-1.5 bg-slate-300 dark:bg-slate-700 rounded w-4/6" />
                    </div>

                    {/* Footer Info */}
                    <div className="pt-2 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between text-[10px] font-mono text-slate-500">
                      <span>{doc.size}</span>
                      <span className="font-bold text-slate-700 dark:text-slate-300">300 DPI 원본</span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              /* ── 2. Merged Unified State (단일 A4 바인더 3중 스택 결합) ── */
              <motion.div
                key="merged"
                initial={{ opacity: 0, scale: 0.92, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: -15 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full max-w-md z-10 flex flex-col items-center"
              >
                {/* Back Stack Layer 1 (Doc A shadow offset) */}
                <div className="absolute -top-3.5 w-[92%] h-64 rounded-2xl bg-amber-100/60 dark:bg-amber-950/30 border border-amber-300/60 dark:border-amber-400/30 shadow-md transform -rotate-2 pointer-events-none" />

                {/* Back Stack Layer 2 (Doc B shadow offset) */}
                <div className="absolute -top-1.5 w-[96%] h-64 rounded-2xl bg-orange-100/60 dark:bg-orange-950/30 border border-orange-300/60 dark:border-orange-500/30 shadow-md transform rotate-1.5 pointer-events-none" />

                {/* Main Unified Front Sheet */}
                <div className="relative w-full rounded-2xl bg-white dark:bg-slate-900 border-2 border-amber-500/80 shadow-[0_20px_50px_-15px_rgba(217,119,6,0.25)] p-6 sm:p-7 space-y-4 text-slate-900 dark:text-white">
                  {/* Top Binder Clamp Metallic Bar */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 text-white text-[10px] font-mono font-black shadow-md tracking-widest uppercase flex items-center gap-1.5 border border-white/30">
                    <Sparkles className="w-3 h-3 animate-spin" style={{ animationDuration: '6s' }} />
                    <span>BINDER CLAMP · 1 UNIFIED PDF</span>
                  </div>

                  {/* Document Header */}
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 pt-1">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 flex items-center justify-center text-amber-600">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-extrabold text-sm sm:text-base tracking-tight">
                          2026_통합_사업계획서_및_재무특허.pdf
                        </h3>
                        <p className="text-[10px] font-mono text-slate-400">
                          예시: 3개 PDF 파일 단일 문서 결합
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-black border border-emerald-200 dark:border-emerald-800">
                        {totalPages} PAGES
                      </span>
                    </div>
                  </div>

                  {/* Bound Chapters Preview Strip */}
                  <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-mono">
                    <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800">
                      <span className="text-amber-600 font-bold block">SECTION 1</span>
                      <span className="text-slate-500 dark:text-slate-400 text-[9px] truncate block">사업계획서 (4p)</span>
                    </div>
                    <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800">
                      <span className="text-amber-600 font-bold block">SECTION 2</span>
                      <span className="text-slate-500 dark:text-slate-400 text-[9px] truncate block">재무재표 (5p)</span>
                    </div>
                    <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800">
                      <span className="text-indigo-600 font-bold block">SECTION 3</span>
                      <span className="text-slate-500 dark:text-slate-400 text-[9px] truncate block">특허증 (3p)</span>
                    </div>
                  </div>

                  {/* Summary Footer */}
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
                    <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold">
                      <CheckCircle2 className="w-4 h-4" />
                      원본 페이지 순서 그대로 결합
                    </span>
                    <span className="text-slate-600 dark:text-slate-300 font-bold">
                      예시 용량: 4.45 MB
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-4 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 마우스 커서를 올리거나 클릭하면 낱개 문서 분리 ↔ 단일 바인더 결합 전환</span>
          </span>
        </div>
      </div>
    </div>
  );
}
