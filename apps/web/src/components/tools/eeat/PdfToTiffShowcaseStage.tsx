import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Printer,
  Sparkles,
  Layers,
  ZoomIn,
  CheckCircle2,
  Download,
  Sliders,
  Crop,
  ShieldCheck,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface PdfToTiffShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

type CmykChannel = 'ALL' | 'C' | 'M' | 'Y' | 'K';

/**
 * 🏛️ PDF to TIFF Dedicated Showcase Stage
 * - 핵심 시각 증명: [PRESS READY CMYK & 600 DPI PRINT MASTER]
 * - 상업 인쇄소 프레스 감리 시뮬레이터 (재단선/도련 3mm, CMYK 4채널 분판 분리)
 * - 단 1줄 컴팩트 툴바 & 마스터 승인 단일 오렌지 테두리 스마트 바
 */
export function PdfToTiffShowcaseStage({ spec }: PdfToTiffShowcaseStageProps) {
  const [activeChannel, setActiveChannel] = useState<CmykChannel>('ALL');
  const [isZoomActive, setIsZoomActive] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const channels: { id: CmykChannel; label: string; color: string; desc: string }[] = [
    { id: 'ALL', label: 'CMYK 4도 합성', color: '#FF4200', desc: '최종 인쇄 완성본 감리' },
    { id: 'C', label: 'C (Cyan 청색판)', color: '#00A3E0', desc: '사이언 잉크 전용 분판' },
    { id: 'M', label: 'M (Magenta 적색판)', color: '#E4007F', desc: '마젠타 잉크 전용 분판' },
    { id: 'Y', label: 'Y (Yellow 황색판)', color: '#FFD100', desc: '옐로우 잉크 전용 분판' },
    { id: 'K', label: 'K (Black 먹색판)', color: '#231F20', desc: '텍스트 & 섀도우 키플레이트' },
  ];

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => setIsExporting(false), 1200);
  };

  return (
    <div className="w-full space-y-4 select-none">
      {/* ── 단 1줄 컴팩트 툴바 (쇼케이스 상하 텍스트 중복 0% 헌법) ── */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-500/10 text-[#FF4200]">
            <Printer className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
            PDF 인쇄소 출판용 TIFF 변환 모드
          </span>
          <span className="rounded-full bg-orange-50 dark:bg-orange-950/40 text-[#FF4200] border border-orange-200/60 dark:border-orange-800/60 px-2 py-0.5 text-[10px] font-mono font-bold tracking-wider">
            600 DPI CMYK PRESS-READY
          </span>
        </div>

        {/* CMYK 4채널 분판 인스펙터 토글 */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl">
          {channels.map((ch) => (
            <button
              key={ch.id}
              onClick={() => setActiveChannel(ch.id)}
              className={cn(
                'px-2.5 py-1 text-xs font-mono font-bold rounded-lg transition-all cursor-pointer',
                activeChannel === ch.id
                  ? 'bg-white dark:bg-slate-700 text-[#FF4200] shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              )}
            >
              {ch.id}
            </button>
          ))}
        </div>
      </div>

      {/* ── 슬림 일체형 스마트 바 (마스터 승인 단일 오렌지 테두리 토큰) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-800 border border-[#FF4200]/40 ring-1 ring-[#FF4200]/25 shadow-[0_2px_12px_rgba(255,66,0,0.12)]">
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap text-xs font-mono">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-300">
            <FileText className="w-3.5 h-3.5 text-slate-500" />
            <span>PDF 원본 문서 (RGB 72 DPI)</span>
          </div>

          <span className="text-slate-400 font-bold">➔</span>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200/60 dark:border-purple-800/60 text-purple-700 dark:text-purple-400 font-bold">
            <Printer className="w-3.5 h-3.5" />
            <span>CMYK 4도 분판 + 3mm 도련 재단</span>
          </div>

          <span className="text-slate-400 font-bold">➔</span>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-400 font-bold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>600 DPI 무손실 TIFF (LZW 압축) 18.5 MB</span>
          </div>
        </div>

        <button
          onClick={handleExport}
          disabled={isExporting}
          className="px-4 py-1.5 rounded-xl bg-[#FF4200] hover:bg-[#E03A00] text-white text-xs font-mono font-bold flex items-center gap-2 shadow-xs transition-all cursor-pointer disabled:opacity-50"
        >
          <Download className="w-3.5 h-3.5" />
          <span>{isExporting ? '인쇄용 TIFF 생성 중...' : '인쇄용 600 DPI TIFF 다운로드'}</span>
        </button>
      </div>

      {/* ── 메인 쇼케이스 뷰포트: 상업 인쇄소 프레스 감리 시뮬레이터 ── */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-700 bg-gradient-to-br from-amber-50/20 via-white to-orange-50/20 dark:from-slate-800 dark:to-slate-900 shadow-xs p-5 sm:p-7 flex flex-col justify-between min-h-[380px]">
        {/* 상단 룰러 & 규격 헤더 */}
        <div className="flex items-center justify-between text-xs font-mono text-slate-500 border-b border-slate-200/70 dark:border-slate-700 pb-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-700 dark:text-slate-200">
              COMMERCIAL PRESS INSPECTOR
            </span>
            <span>•</span>
            <span className="text-[#FF4200] font-bold">600 DPI LZW COMPRESSION</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-purple-600 dark:text-purple-400 font-bold">
              ISO 12647-2 상업 인쇄 표준
            </span>
            <span>•</span>
            <span>도련(Bleed): 3.0mm 재단 여백 포함</span>
          </div>
        </div>

        {/* ── 인쇄소 감리 프레임: 재단선(Crop Marks) + 도련(Bleed) + CMYK 분판 ── */}
        <div className="my-5 flex flex-col items-center justify-center">
          <div className="relative p-6 bg-slate-100 dark:bg-slate-900/90 rounded-2xl border border-slate-300 dark:border-slate-700 max-w-xl w-full shadow-inner">
            {/* 좌상단/우상단 재단선 (Crop Marks) */}
            <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-slate-500" />
            <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-slate-500" />
            <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-slate-500" />
            <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-slate-500" />

            {/* 상단 CMYK 컬러 제어 바 (Color Control Strips) */}
            <div className="flex items-center justify-between mb-3 px-2">
              <div className="flex items-center gap-1">
                <span className="w-3 h-2 bg-[#00A3E0] rounded-xs" title="100% Cyan" />
                <span className="w-3 h-2 bg-[#E4007F] rounded-xs" title="100% Magenta" />
                <span className="w-3 h-2 bg-[#FFD100] rounded-xs" title="100% Yellow" />
                <span className="w-3 h-2 bg-[#231F20] rounded-xs" title="100% Black" />
                <span className="text-[9px] font-mono text-slate-500 ml-1">FOGRA39 COLOR STRIP</span>
              </div>
              <span className="text-[9px] font-mono font-bold text-slate-500">
                BLEED 3.0mm • A4 (216 × 303mm)
              </span>
            </div>

            {/* 인쇄 대상 시트 이미지 (CMYK 채널 필터 적용) */}
            <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white h-56 flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&auto=format&fit=crop&q=80"
                alt="Commercial Print Master TIFF"
                className={cn(
                  'w-full h-full object-cover transition-all duration-300',
                  activeChannel === 'C' && 'filter hue-rotate-180 contrast-125 saturate-200',
                  activeChannel === 'M' && 'filter hue-rotate-290 contrast-125 saturate-200',
                  activeChannel === 'Y' && 'filter hue-rotate-60 contrast-125 saturate-200',
                  activeChannel === 'K' && 'filter grayscale contrast-150'
                )}
              />

              {/* 분판 오버레이 뱃지 */}
              <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded bg-black/80 backdrop-blur-md text-[10px] font-mono text-white border border-white/20 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: channels.find(c => c.id === activeChannel)?.color }} />
                <span className="font-bold">{channels.find(c => c.id === activeChannel)?.label}</span>
                <span className="text-slate-400">• {channels.find(c => c.id === activeChannel)?.desc}</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── 하단 텔레메트리 뱃지 바 (단일 캔버스 일체형) ── */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-600 dark:text-slate-400 border-t border-slate-200/70 dark:border-slate-700 pt-3">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-purple-500" />
              해상도: <strong className="text-slate-800 dark:text-white">600 DPI 초고해상도 (인쇄소 납품 규격)</strong>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              색공간: <strong className="text-slate-800 dark:text-white">U.S. Web Coated (SWOP) CMYK</strong>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              압축: <strong className="text-slate-800 dark:text-white">LZW 무손실 인코딩</strong>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FF4200] animate-pulse" />
            <span className="font-bold text-[#FF4200]">인쇄 재단선·도련 3.0mm 적용</span>
          </div>
        </div>
      </div>
    </div>
  );
}
