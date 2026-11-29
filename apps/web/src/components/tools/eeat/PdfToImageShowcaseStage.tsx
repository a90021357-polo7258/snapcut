import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Sparkles,
  Download,
  RefreshCw,
  FolderDown,
  Layers,
  ZoomIn,
  FileImage,
  Printer,
  CheckCircle2,
  Sliders,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface PdfToImageShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

type RasterFormat = 'PNG' | 'JPG' | 'TIFF' | 'WEBP';

interface FormatConfig {
  format: RasterFormat;
  ext: string;
  label: string;
  dpi: number;
  badge: string;
  color: string;
  pages: {
    num: number;
    title: string;
    size: string;
    imgUrl: string;
  }[];
}

const FORMAT_CONFIGS: Record<RasterFormat, FormatConfig> = {
  PNG: {
    format: 'PNG',
    ext: '.png',
    label: 'PNG (300 DPI 무손실)',
    dpi: 300,
    badge: '300 DPI LOSSLESS',
    color: '#FF4200',
    pages: [
      {
        num: 1,
        title: '표지 & 경영 전략 요약',
        size: '1.8 MB',
        imgUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&auto=format&fit=crop&q=80',
      },
      {
        num: 2,
        title: '글로벌 시장 성장률 인포그래픽',
        size: '3.2 MB',
        imgUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
      },
      {
        num: 3,
        title: '연간 손익 계산서 및 재무제표',
        size: '2.4 MB',
        imgUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
      },
    ],
  },
  JPG: {
    format: 'JPG',
    ext: '.jpg',
    label: 'JPG (초경량 고화질 95%)',
    dpi: 200,
    badge: 'WEB OPTIMIZED 95%',
    color: '#3B82F6',
    pages: [
      {
        num: 1,
        title: '표지 & 경영 전략 요약',
        size: '420 KB',
        imgUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&auto=format&fit=crop&q=80',
      },
      {
        num: 2,
        title: '글로벌 시장 성장률 인포그래픽',
        size: '780 KB',
        imgUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
      },
      {
        num: 3,
        title: '연간 손익 계산서 및 재무제표',
        size: '610 KB',
        imgUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
      },
    ],
  },
  TIFF: {
    format: 'TIFF',
    ext: '.tiff',
    label: 'TIFF (출판·인쇄소 600 DPI)',
    dpi: 600,
    badge: 'PRINT 600 DPI CMYK',
    color: '#8B5CF6',
    pages: [
      {
        num: 1,
        title: '표지 & 경영 전략 요약',
        size: '14.2 MB',
        imgUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&auto=format&fit=crop&q=80',
      },
      {
        num: 2,
        title: '글로벌 시장 성장률 인포그래픽',
        size: '22.8 MB',
        imgUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
      },
      {
        num: 3,
        title: '연간 손익 계산서 및 재무제표',
        size: '18.5 MB',
        imgUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
      },
    ],
  },
  WEBP: {
    format: 'WEBP',
    ext: '.webp',
    label: 'WebP (차세대 웹 압축)',
    dpi: 300,
    badge: 'NEXT-GEN WEBP',
    color: '#10B981',
    pages: [
      {
        num: 1,
        title: '표지 & 경영 전략 요약',
        size: '340 KB',
        imgUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&auto=format&fit=crop&q=80',
      },
      {
        num: 2,
        title: '글로벌 시장 성장률 인포그래픽',
        size: '620 KB',
        imgUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
      },
      {
        num: 3,
        title: '연간 손익 계산서 및 재무제표',
        size: '480 KB',
        imgUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
      },
    ],
  },
};

/**
 * 🏛️ PDF to Image/PNG/JPG/TIFF Showcase Stage
 * - 단 1줄 컴팩트 툴바 + 포맷 맞춤 전환
 * - 단일 오렌지 테두리 스마트 바 (마스터 승인 토큰)
 * - 3-Page 초고해상도 래스터라이징 인터랙티브 덱
 * - 낱장 다운로드 및 ZIP 일괄 묶음 추출 시각 증명
 */
export function PdfToImageShowcaseStage({ spec }: PdfToImageShowcaseStageProps) {
  // 도구 ID 기반 초기 포맷 결정
  const initialFormat = useMemo<RasterFormat>(() => {
    if (spec.toolId === 'pdf-to-jpg' || spec.toolId.includes('jpg')) return 'JPG';
    if (spec.toolId === 'pdf-to-tiff' || spec.toolId.includes('tiff')) return 'TIFF';
    return 'PNG'; // pdf-to-png, pdf-to-image 등 기본
  }, [spec.toolId]);

  const [activeFormat, setActiveFormat] = useState<RasterFormat>(initialFormat);
  const [activePageIndex, setActivePageIndex] = useState(1);
  const [isRenderedView, setIsRenderedView] = useState(true);
  const [isDownloadingZip, setIsDownloadingZip] = useState(false);

  useEffect(() => {
    setActiveFormat(initialFormat);
  }, [initialFormat]);

  const currentConfig = FORMAT_CONFIGS[activeFormat];
  const activePage = currentConfig.pages[activePageIndex];

  const handleDownloadZip = () => {
    setIsDownloadingZip(true);
    setTimeout(() => {
      setIsDownloadingZip(false);
    }, 1200);
  };

  return (
    <div className="w-full space-y-4 select-none">
      {/* ── 단 1줄 컴팩트 툴바 (쇼케이스 상하 텍스트 중복 0% 헌법) ── */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-500/10 text-[#FF4200]">
            <FileImage className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
            PDF 페이지 벡터 래스터라이즈 모드
          </span>
          <span className="rounded-full bg-orange-50 dark:bg-orange-950/40 text-[#FF4200] border border-orange-200/60 dark:border-orange-800/60 px-2 py-0.5 text-[10px] font-mono font-bold tracking-wider">
            {currentConfig.badge}
          </span>
        </div>

        {/* 타겟 포맷 래피드 토글 세그먼트 */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl">
          {(['PNG', 'JPG', 'TIFF', 'WEBP'] as RasterFormat[]).map((fmt) => (
            <button
              key={fmt}
              onClick={() => setActiveFormat(fmt)}
              className={cn(
                'px-2.5 py-1 text-xs font-mono font-bold rounded-lg transition-all cursor-pointer',
                activeFormat === fmt
                  ? 'bg-white dark:bg-slate-700 text-[#FF4200] shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              )}
            >
              {fmt}
            </button>
          ))}
        </div>
      </div>

      {/* ── 슬림 일체형 스마트 바 (마스터 승인 단일 오렌지 테두리 토큰) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-800 border border-[#FF4200]/40 ring-1 ring-[#FF4200]/25 shadow-[0_2px_12px_rgba(255,66,0,0.12)]">
        {/* 원본 문서 ➔ 래스터라이저 ➔ 타겟 이미지 파이프라인 */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap text-xs font-mono">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-300">
            <FileText className="w-3.5 h-3.5 text-slate-500" />
            <span>원본: 2026_기업_IR.pdf (3p, 8.4MB)</span>
          </div>

          <span className="text-slate-400 font-bold">➔</span>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200/60 dark:border-orange-800/60 text-[#FF4200] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF4200] animate-pulse" />
            <span>PDFium 래스터 {currentConfig.dpi} DPI</span>
          </div>

          <span className="text-slate-400 font-bold">➔</span>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-400 font-bold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>타겟: {currentConfig.format} 낱장 추출 완료</span>
          </div>
        </div>

        {/* 원클릭 ZIP 전체 일괄 저장 버튼 */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsRenderedView(!isRenderedView)}
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{isRenderedView ? '300 DPI 래스터 뷰' : 'PDF 원본 벡터 뷰'}</span>
          </button>

          <button
            onClick={handleDownloadZip}
            disabled={isDownloadingZip}
            className="px-4 py-1.5 rounded-xl bg-[#FF4200] hover:bg-[#E03A00] text-white text-xs font-mono font-bold flex items-center gap-2 shadow-xs transition-all cursor-pointer disabled:opacity-50"
          >
            <FolderDown className={cn("w-3.5 h-3.5", isDownloadingZip && "animate-bounce")} />
            <span>{isDownloadingZip ? 'ZIP 압축 패키징 중...' : `전체 3p ZIP 다운로드`}</span>
          </button>
        </div>
      </div>

      {/* ── 메인 쇼케이스 뷰포트: 3-Page 래스터 덱 인터랙션 ── */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-700 bg-gradient-to-br from-amber-50/30 via-white to-orange-50/20 dark:from-slate-800 dark:to-slate-900 shadow-xs p-5 sm:p-7 flex flex-col justify-between min-h-[380px]">
        {/* 상단 룰러 & 규격 헤더 */}
        <div className="flex items-center justify-between text-xs font-mono text-slate-500 border-b border-slate-200/70 dark:border-slate-700 pb-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-700 dark:text-slate-200">
              PDF VECTOR TO RASTER ENGINE
            </span>
            <span>•</span>
            <span className="text-[#FF4200] font-bold">{currentConfig.label}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">
              해상도: {currentConfig.dpi} DPI
            </span>
            <span>•</span>
            <span>HTTPS 전송 · 약 1시간 후 자동 삭제</span>
          </div>
        </div>

        {/* 3-Column Page Image Deck */}
        <div className="my-5 w-full grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {currentConfig.pages.map((page, idx) => {
            const isActive = activePageIndex === idx;
            return (
              <motion.div
                key={page.num}
                onClick={() => setActivePageIndex(idx)}
                layout
                className={cn(
                  'relative rounded-2xl border p-4 flex flex-col justify-between transition-all duration-300 cursor-pointer overflow-hidden backdrop-blur-md bg-white/90 dark:bg-slate-900/90',
                  isActive
                    ? 'border-[#FF4200]/50 ring-2 ring-[#FF4200]/25 shadow-md scale-102 bg-orange-50/30 dark:bg-orange-950/20'
                    : 'border-slate-200/80 dark:border-slate-800 opacity-85 hover:opacity-100 hover:border-slate-300 dark:hover:border-slate-700'
                )}
                style={{ minHeight: '230px' }}
              >
                {/* Header Badge */}
                <div className="flex items-center justify-between z-10">
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-black bg-[#FF4200] text-white shadow-xs">
                    PAGE {page.num}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[9px] font-mono font-bold border border-slate-200/80 dark:border-slate-700">
                    {isRenderedView ? `${currentConfig.dpi} DPI ${currentConfig.format}` : 'PDF VECTOR'}
                  </span>
                </div>

                {/* Thumbnail Preview */}
                <div className="relative my-2.5 rounded-xl overflow-hidden border border-slate-200/80 dark:border-slate-700 h-32 bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
                  {isRenderedView ? (
                    <img
                      src={page.imgUrl}
                      alt={page.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-1.5 p-3 text-center">
                      <FileText className="w-8 h-8 text-slate-400" />
                      <span className="text-[10px] font-mono text-slate-500">{page.title}</span>
                    </div>
                  )}

                  {isRenderedView && (
                    <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 text-[8px] font-mono font-black text-emerald-400 border border-emerald-400/30">
                      {page.size}
                    </div>
                  )}
                </div>

                {/* Footer Tag */}
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] font-mono z-10">
                  <span className="font-bold text-slate-800 dark:text-white truncate max-w-[130px]">
                    {page.title}
                  </span>
                  <span className="text-[#FF4200] font-bold flex items-center gap-1 hover:underline">
                    <Download className="w-3 h-3" />
                    <span>저장</span>
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ── 하단 텔레메트리 뱃지 바 (단일 캔버스 일체형) ── */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-600 dark:text-slate-400 border-t border-slate-200/70 dark:border-slate-700 pt-3">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              포맷: <strong className="text-slate-800 dark:text-white">{currentConfig.format} ({currentConfig.ext})</strong>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              해상도: <strong className="text-slate-800 dark:text-white">{currentConfig.dpi} DPI 초고해상도</strong>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-purple-500" />
              색공간: <strong className="text-slate-800 dark:text-white">{activeFormat === 'TIFF' ? 'CMYK 16-bit' : 'sRGB 32-bit'}</strong>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FF4200] animate-pulse" />
            <span className="font-bold text-[#FF4200]">SERVER PDF 래스터 엔진</span>
          </div>
        </div>
      </div>
    </div>
  );
}
