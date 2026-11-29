import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  CheckCircle2,
  FolderDown,
  RefreshCw,
  Printer,
  Sparkles,
  FileCheck,
  ShieldCheck,
  Layers,
  Image as ImageIcon,
  Grid,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

export function ImageToPdfShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPdf, setIsPdf] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 이미지 ➔ A4 PDF 결속 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: 분산 이미지 낱장 상태 노출
    setIsPdf(false);

    // 2단계: 1.0초 후 A4 규격 결속 PDF로 자동 바인딩
    const timer1 = setTimeout(() => {
      setIsPdf(true);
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
    setIsPdf((prev) => !prev);
  };

  const toolNameUpper = spec.toolId.replace('-to-pdf', '').toUpperCase();
  const isTiff = spec.toolId === 'tiff-to-pdf';
  const isGif = spec.toolId === 'gif-to-pdf';
  const isHeic = spec.toolId === 'heic-to-pdf';

  // Format-specific simulation metadata
  const fileItems = isTiff
    ? [
        { name: 'CAD_FLOOR_PLAN.tiff', meta: '4800×3600 · 48 MB (대용량)', dpi: '1200 DPI CAD' },
        { name: 'BLUEPRINT_ELEVATION.tiff', meta: '3600×2400 · 32 MB (도면)', dpi: '600 DPI LZW' },
        { name: 'STRUCTURAL_DETAIL.tiff', meta: '2400×1800 · 18 MB (스캔)', dpi: '300 DPI Fit' },
      ]
    : isGif
    ? [
        { name: 'FRAME_01_START.gif', meta: '24 FPS 키프레임 · 1.4 MB', dpi: 'Frame 01' },
        { name: 'FRAME_12_ACTION.gif', meta: '24 FPS 모션 캡처 · 1.8 MB', dpi: 'Frame 12' },
        { name: 'FRAME_24_LOOP.gif', meta: '24 FPS 루프 엔드 · 1.5 MB', dpi: 'Frame 24' },
      ]
    : isHeic
    ? [
        { name: 'IPHONE_RECEIPT_01.heic', meta: '4032×3024 · 2.9 MB (HEIF)', dpi: '300 DPI Fit' },
        { name: 'TAX_INVOICE_PHOTO.heic', meta: '3024×4032 · 3.4 MB (영수증)', dpi: '300 DPI Fit' },
        { name: 'CONTRACT_PROOF.heic', meta: '4032×3024 · 3.1 MB (계약서)', dpi: '300 DPI Fit' },
      ]
    : [
        { name: `영수증_스캔.${toolNameUpper.toLowerCase()}`, meta: '1920×1080 · 1.8 MB', dpi: '300 DPI Fit' },
        { name: `계약_증빙사진.${toolNameUpper.toLowerCase()}`, meta: '2400×1600 · 2.4 MB', dpi: '300 DPI Fit' },
        { name: `신분증_사본.${toolNameUpper.toLowerCase()}`, meta: '1600×1200 · 1.2 MB', dpi: '300 DPI Fit' },
      ];

  const outputFileName = isTiff
    ? 'TIFF_건축설계도면_A4_A3_표준바인더.pdf'
    : isGif
    ? 'GIF_24FPS_모션스토리보드_A4_바인더.pdf'
    : isHeic
    ? 'HEIC_관공서세무제출용_A4_표준바인더.pdf'
    : `${toolNameUpper}_A4_인쇄용_표준바인더.pdf`;

  const rawViewWarning = isTiff
    ? '⚠️ 초고해상도 TIFF 낱장 분산 (대용량 98MB · 관공서 뷰어 호환 불가 위험)'
    : isGif
    ? '⚠️ 움직이는 모션 애니메이션 상태 (종이 인쇄 및 공문서 첨부 불가)'
    : isHeic
    ? '⚠️ Apple HEIF 특수 포맷 (Windows 및 관공서 시스템에서 파일 열람 불가)'
    : '⚠️ 낱장 분산 상태 (인쇄 및 관공서 제출 시 규격 오류 위험)';

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full bg-slate-50/90 dark:bg-slate-900/90 p-4 sm:p-6 md:p-8 space-y-6 select-none overflow-hidden"
    >
      {/* ── Top Telemetry & SnapCut Signature Hub (단 1줄의 정갈한 툴바) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-3.5 h-3.5 rounded-full bg-rose-600 animate-pulse shadow-[0_0_12px_rgba(225,29,72,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tracking-wider flex items-center gap-1.5">
                <FileCheck className="w-4 h-4 text-rose-600" />
                ONLINE {toolNameUpper} TO A4 PDF BINDER
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-rose-600 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                {isTiff ? "A4/A3 1200 DPI" : isGif ? "24 FPS BIND" : isHeic ? "HEIF ➔ PDF" : "A4 300 DPI"}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200/60 dark:border-rose-800/40 text-xs font-mono font-bold text-rose-700 dark:text-rose-300">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>문서 상태: {isPdf ? "A4 인쇄용 단일 PDF 결속 완결" : "제각각 분산된 낱장 원본"}</span>
          </div>
          <button
            type="button"
            onClick={toggleFormat}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isPdf
                ? "bg-gradient-to-r from-rose-600 to-red-600 text-white shadow-rose-500/25 hover:opacity-95"
                : "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isPdf ? "A4 규격 PDF 결속 뷰" : "분산 낱장 이미지 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: Dispersed Images vs Structured A4 PDF Binder ── */}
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
            <span className="w-2 h-2 rounded-full bg-rose-600 animate-ping" />
            <span>소스: {isPdf ? "단일 A4 통합 문서 바인더 (3 Pages)" : `3개 분산 .${toolNameUpper.toLowerCase()} 파일`}</span>
          </span>
        </div>

        {/* Dynamic Canvas Simulation Frame */}
        <div
          onClick={toggleFormat}
          className={cn(
            "relative w-full max-w-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-2xl shadow-xl border border-slate-200/90 dark:border-slate-700 p-6 sm:p-8 space-y-4 select-none cursor-pointer transition-all duration-300 overflow-hidden",
            isHovered && "shadow-2xl translate-y-[-2px]"
          )}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-2.5">
              <div className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center transition-colors",
                isPdf ? "bg-rose-50 dark:bg-rose-950/60 text-rose-600" : "bg-blue-50 dark:bg-blue-950/60 text-blue-600"
              )}>
                {isPdf ? <FileCheck className="w-4 h-4" /> : <Layers className="w-4 h-4" />}
              </div>
              <div>
                <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white">
                  {isPdf ? "A4 인쇄소·관공서 제출용 표준 PDF 패키지" : `분산된 원본 ${toolNameUpper} 파일 묶음`}
                </span>
                <div className="text-[10px] font-mono text-slate-400">
                  {isPdf ? "ISO 32000-1 표준 · 여백 15mm 자동 정렬 · 폰트 서브셋 정밀 결속" : "각기 다른 해상도 · 인쇄 불가 규격 · 낱장 분산"}
                </div>
              </div>
            </div>
            <span className={cn(
              "text-[10px] font-mono px-2.5 py-1 rounded-md font-bold border transition-colors",
              isPdf
                ? "bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800"
                : "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"
            )}>
              {isPdf ? "STANDARDIZED PDF BIND" : "RAW DISPERSED"}
            </span>
          </div>

          {/* Visual Simulation Body */}
          <AnimatePresence mode="wait">
            {isPdf ? (
              /* [A4 PDF 결속 뷰] 정돈된 단일 A4 바인더 시트 */
              <motion.div
                key="pdf-view"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className="rounded-xl border border-rose-200/80 dark:border-rose-900/40 bg-gradient-to-b from-rose-500/5 via-slate-50 to-slate-50 dark:from-rose-950/20 dark:to-slate-900/60 p-5 space-y-4"
              >
                {/* A4 Page Outline Representation */}
                <div className="relative mx-auto w-full max-w-md bg-white dark:bg-slate-900 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 p-4 space-y-3">
                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 border-b border-slate-100 dark:border-slate-800 pb-2">
                    <span className="font-bold text-rose-600 flex items-center gap-1">
                      <Printer className="w-3 h-3" /> A4 STANDARD (210 × 297 mm)
                    </span>
                    <span>PAGE 1 OF 3</span>
                  </div>

                  {/* 3 Grid Images neatly nested into the PDF page */}
                  <div className="grid grid-cols-3 gap-2 py-1">
                    {fileItems.map((item, idx) => (
                      <div key={item.name} className="aspect-3/4 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center p-2 text-center overflow-hidden">
                        <div className="w-6 h-6 rounded bg-rose-50 dark:bg-rose-950/60 text-rose-600 flex items-center justify-center text-[10px] font-bold mb-1">
                          0{idx + 1}
                        </div>
                        <span className="text-[9px] font-mono text-slate-500 truncate w-full" title={item.name}>
                          {item.name.replace(`.${toolNameUpper.toLowerCase()}`, '')}
                        </span>
                        <span className="text-[8px] font-mono text-emerald-600">{item.dpi}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 pt-1 border-t border-slate-100 dark:border-slate-800">
                    <span>{isTiff ? "LZW 무손실 압축: -78.4%" : isGif ? "24 FPS 프레임 분해: 전체 매핑" : "무손실 Deflate: -68.4% 절감"}</span>
                    <span className="text-rose-600 font-bold">벡터 PDF 결속</span>
                  </div>
                </div>
              </motion.div>
            ) : (
              /* [분산 낱장 뷰] 정돈되지 않은 흩어진 원본 파일들 */
              <motion.div
                key="raw-view"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className="rounded-xl border border-amber-200/80 dark:border-amber-900/40 bg-amber-50/50 dark:bg-amber-950/10 p-5 space-y-3"
              >
                <div className="text-[11px] font-mono text-amber-700 dark:text-amber-400 font-bold flex items-center gap-1.5">
                  <span>{rawViewWarning}</span>
                </div>
                <div className="space-y-2">
                  {fileItems.map((item) => (
                    <div key={item.name} className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-amber-200/60 dark:border-amber-800/40 flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-700 dark:text-slate-300 flex items-center gap-2">
                        <ImageIcon className="w-3.5 h-3.5 text-amber-500" />
                        {item.name}
                      </span>
                      <span className="text-slate-400 text-[10px]">{item.meta}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-xl mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-rose-600" />
            <span className="text-slate-800 dark:text-white font-bold">산출물:</span>
            <span className="text-rose-600 dark:text-rose-400 font-bold">
              {outputFileName}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">
              {isTiff ? "1200 DPI 도면 결속 완결" : isGif ? "24 FPS 전 프레임 패키징" : "300 DPI 패키징 완결"}
            </span>
            <span className="px-2 py-0.5 rounded bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 text-[10px] font-black">
              {isTiff ? "LZW PACK" : isGif ? "FRAME SLICE" : "PDF BIND"}
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 카드를 클릭하면 분산 낱장 이미지 ↔ A4 규격 PDF 결속 시뮬레이션이 즉시 토글됩니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
