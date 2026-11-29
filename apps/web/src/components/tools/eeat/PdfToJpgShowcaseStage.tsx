import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Download,
  Gauge,
  Zap,
  Globe,
  Sliders,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface PdfToJpgShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

/**
 * 🏛️ PDF to JPG Dedicated Showcase Stage
 * - 핵심 시각 증명: [WEB OPTIMIZATION & -88% COMPACT JPG]
 * - 14.8MB PDF ➔ 1.2MB 초경량 웹 표준 JPG 압축 텔레메트리
 * - 단 1줄 컴팩트 툴바 & 마스터 승인 단일 오렌지 테두리 스마트 바
 */
export function PdfToJpgShowcaseStage({ spec }: PdfToJpgShowcaseStageProps) {
  const [qualityPreset, setQualityPreset] = useState<'95' | '85' | '75'>('95');
  const [isExporting, setIsExporting] = useState(false);

  const qualitySpecs = {
    '95': {
      label: '95% (권장 고화질)',
      size: '1.2 MB',
      reduction: '-91.8%',
      dpi: 200,
      loadTime: '표준',
      desc: '웹 게시 및 이메일 전송 최적 밸런스',
    },
    '85': {
      label: '85% (초경량 압축)',
      size: '680 KB',
      reduction: '-95.4%',
      dpi: 150,
      loadTime: '빠름',
      desc: '모바일 메신저 및 웹사이트 썸네일용',
    },
    '75': {
      label: '75% (최대 용량 절감)',
      size: '420 KB',
      reduction: '-97.1%',
      dpi: 120,
      loadTime: '경량',
      desc: '대량 아카이빙 및 초고속 전송용',
    },
  };

  const currentQuality = qualitySpecs[qualityPreset];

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
            <Globe className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
            PDF 웹 최적화 JPG 변환 모드
          </span>
          <span className="rounded-full bg-orange-50 dark:bg-orange-950/40 text-[#FF4200] border border-orange-200/60 dark:border-orange-800/60 px-2 py-0.5 text-[10px] font-mono font-bold tracking-wider">
            {currentQuality.reduction} WEB COMPRESSION
          </span>
        </div>

        {/* 퀄리티 프리셋 3대 토글 */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl">
          {(['95', '85', '75'] as const).map((q) => (
            <button
              key={q}
              onClick={() => setQualityPreset(q)}
              className={cn(
                'px-2.5 py-1 text-xs font-mono font-bold rounded-lg transition-all cursor-pointer',
                qualityPreset === q
                  ? 'bg-white dark:bg-slate-700 text-[#FF4200] shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              )}
            >
              품질 {q}%
            </button>
          ))}
        </div>
      </div>

      {/* ── 슬림 일체형 스마트 바 (마스터 승인 단일 오렌지 테두리 토큰) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-800 border border-[#FF4200]/40 ring-1 ring-[#FF4200]/25 shadow-[0_2px_12px_rgba(255,66,0,0.12)]">
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap text-xs font-mono">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-300">
            <FileText className="w-3.5 h-3.5 text-slate-500" />
            <span>원본 PDF 문서: 14.8 MB (고용량)</span>
          </div>

          <span className="text-slate-400 font-bold">➔</span>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200/60 dark:border-orange-800/60 text-[#FF4200] font-bold">
            <Zap className="w-3.5 h-3.5" />
            <span>MozJPEG 경량 인코딩</span>
          </div>

          <span className="text-slate-400 font-bold">➔</span>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-400 font-bold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>압축 완료: {currentQuality.size} ({currentQuality.reduction})</span>
          </div>
        </div>

        <button
          onClick={handleExport}
          disabled={isExporting}
          className="px-4 py-1.5 rounded-xl bg-[#FF4200] hover:bg-[#E03A00] text-white text-xs font-mono font-bold flex items-center gap-2 shadow-xs transition-all cursor-pointer disabled:opacity-50"
        >
          <Download className="w-3.5 h-3.5" />
          <span>{isExporting ? 'JPG 압축 저장 중...' : '웹용 초경량 JPG 다운로드'}</span>
        </button>
      </div>

      {/* ── 메인 쇼케이스 뷰포트: 용량 절감 게이지 & 웹 뷰포트 시뮬레이터 ── */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-700 bg-gradient-to-br from-amber-50/20 via-white to-orange-50/20 dark:from-slate-800 dark:to-slate-900 shadow-xs p-5 sm:p-7 flex flex-col justify-between min-h-[380px]">
        {/* 상단 룰러 & 규격 헤더 */}
        <div className="flex items-center justify-between text-xs font-mono text-slate-500 border-b border-slate-200/70 dark:border-slate-700 pb-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-700 dark:text-slate-200">
              PDF WEB-COMPACT JPG ENGINE
            </span>
            <span>•</span>
            <span className="text-[#FF4200] font-bold">{currentQuality.label}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">
              웹 로딩 속도: {currentQuality.loadTime}
            </span>
            <span>•</span>
            <span>sRGB 24-bit 웹 표준 호환</span>
          </div>
        </div>

        {/* ── 대형 용량 비교 및 시각 증명 ── */}
        <div className="my-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* 좌측 용량 절감 텔레메트리 카드 */}
          <div className="lg:col-span-5 p-5 rounded-2xl bg-white/95 dark:bg-slate-900/95 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-slate-500">용량 절감 비교 게이지</span>
              <span className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 font-mono text-xs font-bold border border-emerald-200 dark:border-emerald-800">
                {currentQuality.reduction} 감축
              </span>
            </div>

            {/* 용량 대조 바 */}
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-slate-500">변환 전 PDF 원본</span>
                  <span className="font-bold text-slate-700 dark:text-slate-300">14.8 MB (100%)</span>
                </div>
                <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-slate-400 w-full rounded-full" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-[#FF4200] font-bold">변환 후 압축 JPG</span>
                  <span className="font-bold text-[#FF4200]">{currentQuality.size} (8.2%)</span>
                </div>
                <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-orange-500 to-[#FF4200] rounded-full"
                    initial={{ width: '0%' }}
                    animate={{ width: '8.2%' }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                  />
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] font-mono text-slate-500 space-y-1">
              <div className="flex justify-between">
                <span>절약된 네트워크 대역폭:</span>
                <strong className="text-emerald-600 dark:text-emerald-400 font-bold">13.6 MB 절감</strong>
              </div>
              <div className="flex justify-between">
                <span>모바일 환경 로딩 시간:</span>
                <strong className="text-slate-800 dark:text-white font-bold">1.8초 ➔ 0.04초 단축</strong>
              </div>
            </div>
          </div>

          {/* 우측 브라우저 웹 표준 렌더링 뷰포트 */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200/90 dark:border-slate-800 overflow-hidden shadow-xs bg-slate-900 text-white flex flex-col">
            {/* 브라우저 상단 윈도우 바 */}
            <div className="px-3.5 py-2 bg-slate-950 border-b border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="ml-2 text-slate-300">https://snapcut.io/document_page_01.jpg</span>
              </div>
              <span className="text-[#FF4200] font-bold">WEB SPEED 0.04s</span>
            </div>

            {/* 실제 JPG 렌더링 이미지 */}
            <div className="relative p-4 flex items-center justify-center bg-slate-900 h-56 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&auto=format&fit=crop&q=80"
                alt="Web Optimized JPG"
                className="max-h-48 w-auto object-contain rounded-lg shadow-md"
              />
              <div className="absolute bottom-3 right-3 px-2 py-1 rounded bg-black/80 backdrop-blur-md text-[10px] font-mono text-emerald-400 border border-emerald-400/30">
                JPEG Q={qualityPreset} • {currentQuality.size}
              </div>
            </div>
          </div>
        </div>

        {/* ── 하단 텔레메트리 뱃지 바 (단일 캔버스 일체형) ── */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-600 dark:text-slate-400 border-t border-slate-200/70 dark:border-slate-700 pt-3">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              압축률: <strong className="text-slate-800 dark:text-white">{currentQuality.reduction} 초경량화</strong>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              색역: <strong className="text-slate-800 dark:text-white">sRGB 24-bit 전세계 표준 호환</strong>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-orange-500" />
              인코더: <strong className="text-slate-800 dark:text-white">Server PDF-to-JPG Engine</strong>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FF4200] animate-pulse" />
            <span className="font-bold text-[#FF4200]">고해상도 DPI 텍스트 선명도 유지</span>
          </div>
        </div>
      </div>
    </div>
  );
}
