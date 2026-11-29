import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  FileText,
  Scissors,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Download,
  CheckSquare,
  Square,
  RefreshCw,
  FolderDown,
  Layers,
  Trash2,
  FileCheck,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface PdfSplitShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

interface PageItem {
  num: number;
  title: string;
  isExtracted: boolean;
  type: string;
  previewColor: string;
}

const INITIAL_PAGES: PageItem[] = [
  { num: 1, title: '표지 및 서문', isExtracted: false, type: 'COVER', previewColor: 'bg-slate-200 dark:bg-slate-700' },
  { num: 2, title: '핵심 실행 전략', isExtracted: true, type: 'CORE', previewColor: 'bg-sky-400' },
  { num: 3, title: '재무 분석 차트', isExtracted: true, type: 'FINANCE', previewColor: 'bg-sky-400' },
  { num: 4, title: '맺음말 및 서명', isExtracted: false, type: 'END', previewColor: 'bg-slate-200 dark:bg-slate-700' },
];

/**
 * 🏛️ PDF Split / Extract / Remove Showcase Stage (Option A: Hybrid Motion Model)
 * - 1단계: 뷰포트 스크롤 진입 시 1회 맛보기 자동 절취/추출/삭제 시연 (Auto-Sweep 1.2s)
 * - 2단계: 시연 완료 후 마우스 커서 호버/클릭으로 개별 페이지 선택 ↔ 추출 자유 인터랙션
 */
export function PdfSplitShowcaseStage({ spec }: PdfSplitShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isRemoveMode = spec.toolId === 'remove-pages';
  const isExtractMode = spec.toolId === 'extract-pages';

  const [pages, setPages] = useState<PageItem[]>(INITIAL_PAGES);
  const [isExtractedView, setIsExtractedView] = useState(true);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // 추출/삭제된 페이지 목록
  const extractedCount = pages.filter((p) => p.isExtracted).length;
  const remainingCount = pages.filter((p) => !p.isExtracted).length;
  const extractedPageNums = pages
    .filter((p) => p.isExtracted)
    .map((p) => `P.${p.num}`)
    .join(', ');
  const remainingPageNums = pages
    .filter((p) => !p.isExtracted)
    .map((p) => `P.${p.num}`)
    .join(', ');

  // ── [1단계] 화면 진입 시 1회 맛보기 자동 시연 (Auto-Sweep 1.2s) ──
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);
    setIsExtractedView(false); // 전체 4장 원본 상태 노출

    // 0.5초 후 가위 절취선 활성화 & 분리 추출 상태로 모핑
    const timer1 = setTimeout(() => {
      setIsExtractedView(true);
    }, 500);

    // 1.5초 후 자동 시연 종료 ➔ 사용자 제어권 전환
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

  // 개별 페이지 클릭 토글
  const togglePageSelection = (num: number) => {
    setPages((prev) =>
      prev.map((p) => (p.num === num ? { ...p, isExtracted: !p.isExtracted } : p))
    );
  };

  const toggleExtractedView = () => {
    setIsExtractedView((prev) => !prev);
  };

  // 도구별 테마 색상 및 라벨 정의
  const themeColor = isRemoveMode ? "rose" : isExtractMode ? "indigo" : "sky";
  const themeHex = isRemoveMode ? "#f43f5e" : isExtractMode ? "#818cf8" : "#38bdf8";

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-slate-50/90 dark:bg-slate-900/90 p-4 sm:p-6 md:p-8 space-y-6 select-none overflow-hidden"
    >
      {/* ── Top Telemetry & SnapCut Signature Hub ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div 
            className="w-3.5 h-3.5 rounded-full animate-pulse shadow-[0_0_12px]" 
            style={{ backgroundColor: themeHex, boxShadow: `0 0 12px ${themeHex}cc` }}
          />
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              {isRemoveMode ? (
                <>
                  <Trash2 className="w-4 h-4 text-rose-600" />
                  페이지 삭제 모드
                </>
              ) : isExtractMode ? (
                <>
                  <FileCheck className="w-4 h-4 text-indigo-600" />
                  특정 페이지 추출 모드
                </>
              ) : (
                <>
                  <Scissors className="w-4 h-4 text-sky-600" />
                  페이지 분할 모드
                </>
              )}
            </span>
            <span 
              className={cn(
                "px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider text-white shadow-2xs",
                isRemoveMode ? "bg-rose-600" :
                isExtractMode ? "bg-indigo-600" :
                "bg-sky-600"
              )}
            >
              {isRemoveMode ? "PAGE PURGE" : "PAGE EXCERPT"}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div 
            className={cn(
              "hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-mono font-bold",
              isRemoveMode ? "bg-rose-50 dark:bg-rose-950/40 border-rose-200/60 dark:border-rose-800/40 text-rose-700 dark:text-rose-300" :
              isExtractMode ? "bg-indigo-50 dark:bg-indigo-950/40 border-indigo-200/60 dark:border-indigo-800/40 text-indigo-700 dark:text-indigo-300" :
              "bg-sky-50 dark:bg-sky-950/40 border-sky-200/60 dark:border-sky-800/40 text-sky-700 dark:text-sky-300"
            )}
          >
            {isRemoveMode ? <Trash2 className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
            <span>{isRemoveMode ? `삭제 대상: ${extractedCount}장 (${extractedPageNums || '없음'})` : `선택된 페이지: ${extractedCount}장 (${extractedPageNums})`}</span>
          </div>
          <button
            type="button"
            onClick={toggleExtractedView}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isExtractedView
                ? (isRemoveMode 
                    ? "bg-gradient-to-r from-rose-500 to-rose-600 text-white shadow-rose-500/25 hover:opacity-95" 
                    : isExtractMode
                    ? "bg-gradient-to-r from-indigo-500 to-indigo-600 text-white shadow-indigo-500/25 hover:opacity-95"
                    : "bg-gradient-to-r from-sky-500 to-sky-600 text-white shadow-sky-500/25 hover:opacity-95")
                : "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isExtractedView ? (isRemoveMode ? "삭제 완료 뷰" : "결과물 뷰") : "전체 원본 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: Visual Perforation & Page Extraction ── */}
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
            <span 
              className={cn(
                "w-2 h-2 rounded-full animate-pulse",
                isRemoveMode ? "bg-rose-500" : isExtractMode ? "bg-indigo-500" : "bg-sky-500"
              )} 
            />
            <span>원본: 2026_종합보고서.pdf (총 4p · 8.4 MB)</span>
          </span>
        </div>

        {/* ── Page Grid & Cutting Perforation ── */}
        <div className="relative w-full max-w-2xl flex flex-col items-center justify-center py-4">
          <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4 relative z-10">
            {pages.map((page) => {
              const isSelected = page.isExtracted;
              return (
                <motion.div
                  key={page.num}
                  onClick={() => togglePageSelection(page.num)}
                  layout
                  className={cn(
                    "relative rounded-2xl border p-3.5 sm:p-4 flex flex-col justify-between shadow-md cursor-pointer transition-all duration-300 bg-white dark:bg-slate-900",
                    isRemoveMode ? (
                      isSelected
                        ? "bg-rose-50/80 dark:bg-rose-950/30 border-rose-400 shadow-rose-500/15 ring-1 ring-rose-400/50"
                        : "border-slate-200 dark:border-slate-800 opacity-90 hover:opacity-100"
                    ) : isExtractMode ? (
                      isSelected
                        ? "bg-indigo-50/80 dark:bg-indigo-950/30 border-indigo-400 shadow-indigo-500/15 ring-1 ring-indigo-400/50"
                        : "border-slate-200 dark:border-slate-800 opacity-50 hover:opacity-80"
                    ) : (
                      isSelected
                        ? "bg-sky-50/80 dark:bg-sky-950/30 border-sky-400 shadow-sky-500/15 ring-1 ring-sky-400/50"
                        : "border-slate-200 dark:border-slate-800 opacity-50 hover:opacity-80"
                    ),
                    isExtractedView && isSelected && (
                      isRemoveMode
                        ? "opacity-30 scale-95 border-dashed border-rose-400"
                        : isExtractMode
                        ? "translate-y-[-8px] scale-102 bg-indigo-50 dark:bg-indigo-950/40 shadow-xl"
                        : "translate-y-[-8px] scale-102 bg-sky-50 dark:bg-sky-950/40 shadow-xl"
                    )
                  )}
                  style={{ minHeight: '200px' }}
                >
                  {/* Header with Checkbox */}
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "px-2 py-0.5 rounded-md text-[10px] font-mono font-black border",
                        isRemoveMode ? (
                          isSelected
                            ? "bg-rose-600 text-white border-rose-500 shadow-xs"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                        ) : isExtractMode ? (
                          isSelected
                            ? "bg-indigo-600 text-white border-indigo-500 shadow-xs"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700"
                        ) : (
                          isSelected
                            ? "bg-sky-600 text-white border-sky-500 shadow-xs"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700"
                        )
                      )}
                    >
                      P.{page.num}
                    </span>

                    <div>
                      {isRemoveMode ? (
                        isSelected ? (
                          <Trash2 className="w-4 h-4 text-rose-600 animate-pulse" />
                        ) : (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        )
                      ) : isExtractMode ? (
                        isSelected ? (
                          <CheckSquare className="w-4 h-4 text-indigo-600" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-400" />
                        )
                      ) : (
                        isSelected ? (
                          <CheckSquare className="w-4 h-4 text-sky-600" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-400" />
                        )
                      )}
                    </div>
                  </div>

                  {/* Page Mock Layout */}
                  <div className="space-y-1.5 my-2">
                    <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded w-full" />
                    <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded w-5/6" />
                    <div
                      className={cn(
                        "h-12 rounded-lg my-1.5 flex items-center justify-center p-2 border",
                        isRemoveMode ? (
                          isSelected
                            ? "bg-rose-100/50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 line-through"
                            : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                        ) : isExtractMode ? (
                          isSelected
                            ? "bg-indigo-100/50 dark:bg-indigo-950/40 border-indigo-300 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300"
                            : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400"
                        ) : (
                          isSelected
                            ? "bg-sky-100/50 dark:bg-sky-950/40 border-sky-300 dark:border-sky-800 text-sky-700 dark:text-sky-300"
                            : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400"
                        )
                      )}
                    >
                      <span className="text-[9px] font-mono font-bold text-center">
                        {page.title}
                      </span>
                    </div>
                    <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded w-4/6" />
                  </div>

                  {/* Footer Tag */}
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono">
                    <span
                      className={cn(
                        "font-bold",
                        isRemoveMode ? (
                          isSelected ? "text-rose-600 dark:text-rose-400" : "text-emerald-600 dark:text-emerald-400"
                        ) : isExtractMode ? (
                          isSelected ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400"
                        ) : (
                          isSelected ? "text-sky-600 dark:text-sky-400" : "text-slate-400"
                        )
                      )}
                    >
                      {isRemoveMode
                        ? (isSelected ? "✕ 삭제 대상" : "✓ 유지")
                        : isExtractMode
                        ? (isSelected ? "✓ 추출 대상" : "제외")
                        : (isSelected ? "✓ 분할 대상" : "제외")
                      }
                    </span>
                    <span className="text-slate-400">{page.type}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Cutting Perforation Scissors Center Line */}
          <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center pointer-events-none z-20">
            <div 
              className={cn(
                "h-full border-l-2 border-dashed shadow-xs",
                isRemoveMode ? "border-rose-400/80 shadow-rose-400/30" :
                isExtractMode ? "border-indigo-400/80 shadow-indigo-400/30" :
                "border-sky-400/80 shadow-sky-400/30"
              )} 
            />
            <div
              className={cn(
                "absolute w-8 h-8 rounded-full bg-white dark:bg-slate-900 border-2 shadow-md flex items-center justify-center transition-transform duration-500",
                isRemoveMode ? "border-rose-400 text-rose-600 dark:text-rose-400" :
                isExtractMode ? "border-indigo-400 text-indigo-600 dark:text-indigo-400" :
                "border-sky-400 text-sky-600 dark:text-sky-400",
                isExtractedView && "rotate-45 scale-110"
              )}
            >
              {isRemoveMode ? <Trash2 className="w-4 h-4" /> : isExtractMode ? <FileCheck className="w-4 h-4" /> : <Scissors className="w-4 h-4" />}
            </div>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div 
          className={cn(
            "w-full max-w-xl mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs",
            isRemoveMode ? "border-rose-200 dark:border-rose-800/60" : isExtractMode ? "border-indigo-200 dark:border-indigo-800/60" : "border-sky-200 dark:border-sky-800/60"
          )}
        >
          <div className="flex items-center gap-2">
            <FolderDown 
              className={cn(
                "w-4 h-4",
                isRemoveMode ? "text-rose-600 dark:text-rose-400" : isExtractMode ? "text-indigo-600 dark:text-indigo-400" : "text-sky-600 dark:text-sky-400"
              )} 
            />
            <span className="text-slate-800 dark:text-white font-bold">생성될 새 문서:</span>
            <span 
              className={cn(
                "font-bold",
                isRemoveMode ? "text-rose-600 dark:text-rose-400" : isExtractMode ? "text-indigo-600 dark:text-indigo-400" : "text-sky-600 dark:text-sky-400"
              )}
            >
              {isRemoveMode ? "2026_종합보고서_정제본.pdf" : isExtractMode ? "2026_종합보고서_추출본.pdf" : "2026_종합보고서_분할.pdf"}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">
              {isRemoveMode ? `총 ${remainingCount}장 (용량 25% 절감)` : `총 ${extractedCount}장 (원본 화질 100%)`}
            </span>
            <span 
              className={cn(
                "px-2 py-0.5 rounded border text-[10px] font-black",
                isRemoveMode ? "bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800" :
                isExtractMode ? "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800" :
                "bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-800"
              )}
            >
              {isRemoveMode ? "CLEAN REMOVE" : isExtractMode ? "PAGE EXTRACT" : "PDF SPLIT"}
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>
              {isRemoveMode 
                ? "💡 삭제할 페이지 카드를 클릭하면 즉시 비활성화되며 결과 문서에서 제외됩니다" 
                : "💡 각 페이지 카드를 클릭하여 추출/분할 대상을 자유롭게 변경할 수 있습니다"}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
