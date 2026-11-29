import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileSearch,
  CheckCircle2,
  FolderDown,
  RefreshCw,
  Search,
  Sparkles,
  MousePointer,
  Copy,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

export function PdfOcrShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isSearchable, setIsSearchable] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const [highlightWord, setHighlightWord] = useState(true);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 OCR 텍스트 레이어 합성 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: 검색 불가 스캔 이미지 노출
    setIsSearchable(false);
    setHighlightWord(false);

    // 2단계: 1.0초 후 투명 텍스트 레이어 및 검색 하이라이트 자동 활성화
    const timer1 = setTimeout(() => {
      setIsSearchable(true);
      setHighlightWord(true);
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

  const toggleSearchable = () => {
    setIsSearchable((prev) => !prev);
    setHighlightWord((prev) => !prev);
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
                <FileSearch className="w-4 h-4 text-blue-600" />
                OPTICAL OCR INVISIBLE TEXT-LAYER SYNTHESIS (검색 가능한 PDF 변환)
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-blue-600 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                SEARCHABLE PDF
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200/60 dark:border-blue-800/40 text-xs font-mono font-bold text-blue-700 dark:text-blue-300">
            <Search className="w-3.5 h-3.5" />
            <span>검색/복사: {isSearchable ? "텍스트 검색 레이어 활성" : "인식 불가 (단순 이미지)"}</span>
          </div>
          <button
            type="button"
            onClick={toggleSearchable}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isSearchable
                ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-blue-500/25 hover:opacity-95"
                : "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isSearchable ? "검색 가능 PDF 뷰" : "스캔 이미지 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: OCR Searchable Text Simulation Frame ── */}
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
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
            <span>문서: 2026_특허_스캔_원본_비검색문서.pdf</span>
          </span>
        </div>

        {/* OCR Sheet Card Simulation */}
        <div
          onClick={toggleSearchable}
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
                isSearchable ? "bg-blue-50 dark:bg-blue-950/60 text-blue-600" : "bg-slate-100 dark:bg-slate-800 text-slate-600"
              )}>
                <FileSearch className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white">
                  Scanned Contract & Patent Document (스캔 계약서)
                </span>
                <div className="text-[10px] font-mono text-slate-400">TEXT LAYER: {isSearchable ? "Invisible OCR Embedded" : "Bitmap Only (No Text)"}</div>
              </div>
            </div>
            <span className={cn(
              "text-[10px] font-mono px-2.5 py-1 rounded-md font-bold border transition-colors",
              isSearchable
                ? "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800"
                : "bg-rose-50 dark:bg-rose-950/60 text-rose-600 border-rose-200"
            )}>
              {isSearchable ? "SEARCHABLE & SELECTABLE" : "NON-SEARCHABLE IMAGE"}
            </span>
          </div>

          {/* Simulated Document Preview with Highlight / Selection */}
          <div className="relative rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4 space-y-3">
            {/* Search Input Bar Mock */}
            <div className="flex items-center justify-between bg-white dark:bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-mono">
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <Search className="w-3.5 h-3.5 text-blue-600" />
                <span>검색어: <strong className="text-blue-600">인공지능 가속기</strong></span>
              </div>
              <span className={cn(
                "text-[10px] font-bold px-2 py-0.5 rounded",
                isSearchable ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400" : "bg-slate-100 text-slate-400 dark:bg-slate-800"
              )}>
                {isSearchable ? "1 / 1개 일치 (매칭)" : "0개 일치 (검색 불가)"}
              </span>
            </div>

            {/* Document Text Body with Highlight */}
            <div className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-slate-100 dark:border-slate-800 space-y-2 text-xs leading-relaxed font-sans">
              <div className="text-[11px] text-slate-500 font-mono border-b border-slate-100 dark:border-slate-800 pb-1">
                제 4 조 [기술 사양 및 특허 범위]
              </div>
              <p className="text-slate-700 dark:text-slate-300 text-[11px]">
                본 계약에 명시된 독점 라이선스 대상 기술은 차세대 신경망 추론 엔진 및 고성능{' '}
                {isSearchable ? (
                  <span className="bg-yellow-200 dark:bg-yellow-500/30 text-blue-800 dark:text-yellow-200 px-1 py-0.5 rounded font-bold underline decoration-blue-500 shadow-2xs">
                    인공지능 가속기
                  </span>
                ) : (
                  <span className="text-slate-400">인공지능 가속기 (스캔 비트맵 - 선택 불가)</span>
                )}{' '}
                문서 처리 자동화 파이프라인의 전체 구성을 포괄한다.
              </p>
            </div>
          </div>

          {/* Diagnostic Metrics */}
          <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-xs">
            <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <div className="text-[10px] text-slate-400">마우스 텍스트 드래그 복사</div>
              <div className="font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1">
                <MousePointer className="w-3 h-3" />
                <span>{isSearchable ? "Ctrl+C 즉시 복사 가능" : "드래그 불가 (그림 파일)"}</span>
              </div>
            </div>
            <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <div className="text-[10px] text-slate-400">키워드 본문 검색 (Ctrl+F)</div>
              <div className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                <span>{isSearchable ? "텍스트 위치 탐색 지원" : "검색 무반응 (스캔본)"}</span>
              </div>
            </div>
          </div>

          {/* Footer Quality Tag */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>OCR 엔진: Tesseract 서버 다국어 모델</span>
            <span className="text-blue-600 dark:text-blue-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>{isSearchable ? "투명 벡터 레이어 삽입 완료" : "단순 비트맵"}</span>
            </span>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-lg mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-blue-600" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 검색본:</span>
            <span className="text-blue-600 dark:text-blue-400 font-bold">2026_특허계약서_검색가능본.pdf</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">비가시성 텍스트 포함</span>
            <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-[10px] font-black">
              OCR EXPORT
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 카드를 클릭하면 검색 가능한 OCR 레이어와 단순 스캔본 상태가 실시간 토글됩니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
