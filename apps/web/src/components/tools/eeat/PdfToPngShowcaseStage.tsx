import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileImage,
  Sparkles,
  Layers,
  Eye,
  CheckCircle2,
  Download,
  Sliders,
  Grid,
  Sun,
  Moon,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface PdfToPngShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

/**
 * 🏛️ PDF to PNG Dedicated Showcase Stage
 * - 핵심 시각 증명: [ALPHA TRANSPARENCY & 32-BIT LOSSLESS]
 * - 체커보드(Checkerboard) 투명 격자 위 배경 분리 실시간 시각화
 * - 단 1줄 컴팩트 툴바 & 마스터 승인 단일 오렌지 테두리 스마트 바
 */
export function PdfToPngShowcaseStage({ spec }: PdfToPngShowcaseStageProps) {
  const [bgMode, setBgMode] = useState<'checker' | 'white' | 'dark'>('checker');
  const [isTransparentActive, setIsTransparentActive] = useState(true);
  const [activePageIndex, setActivePageIndex] = useState(1);
  const [isExporting, setIsExporting] = useState(false);

  const samplePages = [
    {
      num: 1,
      title: '회사 CI 로고 & 헤더 벡터',
      badge: 'ALPHA TRANSPARENT',
      size: '1.4 MB',
      // 도표/로고가 있는 이미지
      imgUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    },
    {
      num: 2,
      title: '비즈니스 인포그래픽 차트',
      badge: '32-BIT RGBA',
      size: '2.6 MB',
      imgUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
    },
    {
      num: 3,
      title: '전자 서명 직인 & 공식 인증 마크',
      badge: 'CRYSTAL CLEAR',
      size: '1.1 MB',
      imgUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&auto=format&fit=crop&q=80',
    },
  ];

  const currentPage = samplePages[activePageIndex];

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
            <FileImage className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
            PDF 투명 배경 PNG 추출 모드
          </span>
          <span className="rounded-full bg-orange-50 dark:bg-orange-950/40 text-[#FF4200] border border-orange-200/60 dark:border-orange-800/60 px-2 py-0.5 text-[10px] font-mono font-bold tracking-wider">
            32-BIT ALPHA LOSSLESS
          </span>
        </div>

        {/* 배경 투명화 및 프리뷰 배경 모드 컨트롤 */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsTransparentActive(!isTransparentActive)}
            className={cn(
              'px-3 py-1 text-xs font-mono font-bold rounded-lg transition-all cursor-pointer border flex items-center gap-1.5',
              isTransparentActive
                ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-200 text-slate-500'
            )}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>배경 투명화: {isTransparentActive ? 'ON' : 'OFF (흰색)'}</span>
          </button>

          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl">
            <button
              onClick={() => setBgMode('checker')}
              className={cn(
                'px-2.5 py-1 text-xs font-mono font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1',
                bgMode === 'checker'
                  ? 'bg-white dark:bg-slate-700 text-[#FF4200] shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              )}
              title="투명 체커보드 배경"
            >
              <Grid className="w-3 h-3" />
              <span>체커보드</span>
            </button>
            <button
              onClick={() => setBgMode('white')}
              className={cn(
                'px-2 py-1 text-xs font-mono font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1',
                bgMode === 'white'
                  ? 'bg-white dark:bg-slate-700 text-[#FF4200] shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              )}
              title="흰색 배경"
            >
              <Sun className="w-3 h-3" />
            </button>
            <button
              onClick={() => setBgMode('dark')}
              className={cn(
                'px-2 py-1 text-xs font-mono font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1',
                bgMode === 'dark'
                  ? 'bg-white dark:bg-slate-700 text-[#FF4200] shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              )}
              title="다크 배경"
            >
              <Moon className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* ── 슬림 일체형 스마트 바 (마스터 승인 단일 오렌지 테두리 토큰) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-800 border border-[#FF4200]/40 ring-1 ring-[#FF4200]/25 shadow-[0_2px_12px_rgba(255,66,0,0.12)]">
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap text-xs font-mono">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-300">
            <Layers className="w-3.5 h-3.5 text-slate-500" />
            <span>PDF 원본 문서 (불투명 흰색 배경)</span>
          </div>

          <span className="text-slate-400 font-bold">➔</span>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200/60 dark:border-orange-800/60 text-[#FF4200] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF4200] animate-pulse" />
            <span>32-bit 알파 마스킹</span>
          </div>

          <span className="text-slate-400 font-bold">➔</span>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-400 font-bold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>무손실 PNG 300 DPI 추출 완료</span>
          </div>
        </div>

        <button
          onClick={handleExport}
          disabled={isExporting}
          className="px-4 py-1.5 rounded-xl bg-[#FF4200] hover:bg-[#E03A00] text-white text-xs font-mono font-bold flex items-center gap-2 shadow-xs transition-all cursor-pointer disabled:opacity-50"
        >
          <Download className="w-3.5 h-3.5" />
          <span>{isExporting ? 'PNG 패키징 중...' : '투명 PNG 다운로드'}</span>
        </button>
      </div>

      {/* ── 메인 쇼케이스 뷰포트: 투명 체커보드 실시간 래스터라이즈 캔버스 ── */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-700 bg-gradient-to-br from-amber-50/20 via-white to-orange-50/20 dark:from-slate-800 dark:to-slate-900 shadow-xs p-5 sm:p-7 flex flex-col justify-between min-h-[380px]">
        {/* 상단 룰러 & 규격 헤더 */}
        <div className="flex items-center justify-between text-xs font-mono text-slate-500 border-b border-slate-200/70 dark:border-slate-700 pb-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-700 dark:text-slate-200">
              PDF TRANSPARENT PNG EXTRACTOR
            </span>
            <span>•</span>
            <span className="text-[#FF4200] font-bold">300 DPI 서브픽셀 PNG</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">
              32-bit RGBA (알파 256계조)
            </span>
            <span>•</span>
            <span>HTTPS 전송 · 약 1시간 후 자동 삭제</span>
          </div>
        </div>

        {/* ── 메인 뷰포트: 투명 체커보드 캔버스 & 3페이지 썸네일 셀렉터 ── */}
        <div className="my-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* 좌측 메인 프리뷰: 체커보드 패턴 캔버스 */}
          <div
            className={cn(
              'lg:col-span-8 rounded-2xl border p-6 flex flex-col items-center justify-center relative overflow-hidden min-h-[280px] shadow-sm transition-colors',
              bgMode === 'checker'
                ? 'bg-[linear-gradient(45deg,#f1f5f9_25%,transparent_25%),linear-gradient(-45deg,#f1f5f9_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#f1f5f9_75%),linear-gradient(-45deg,transparent_75%,#f1f5f9_75%)] bg-[size:20px_20px] bg-[position:0_0,0_10px,10px_-10px,-10px_0px] dark:bg-[linear-gradient(45deg,#1e293b_25%,transparent_25%),linear-gradient(-45deg,#1e293b_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#1e293b_75%),linear-gradient(-45deg,transparent_75%,#1e293b_75%)] dark:bg-[size:20px_20px] dark:bg-[position:0_0,0_10px,10px_-10px,-10px_0px]'
                : bgMode === 'white'
                ? 'bg-white'
                : 'bg-slate-950'
            )}
          >
            {/* 상단 플로팅 태그 */}
            <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-white text-[10px] font-mono font-bold border border-white/20 flex items-center gap-1.5 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>PAGE {currentPage.num}: {currentPage.title}</span>
              </span>
            </div>

            {/* PNG 그래픽 요소 (투명 체커보드 위에 배치) */}
            <div className="relative max-w-md w-full p-4 rounded-xl flex flex-col items-center justify-center">
              <img
                src={currentPage.imgUrl}
                alt={currentPage.title}
                className={cn(
                  'w-full max-h-52 object-contain transition-all duration-300 drop-shadow-lg',
                  isTransparentActive ? 'opacity-95' : 'bg-white p-2 rounded-lg'
                )}
              />
              <div className="mt-2 text-center">
                <span className="inline-block px-3 py-1 rounded-full bg-slate-900/80 text-emerald-300 font-mono text-[11px] font-bold border border-emerald-500/30">
                  {isTransparentActive ? '✔ 투명 배경 적용 (체커보드 투과)' : '불투명 흰색 배경 적용'}
                </span>
              </div>
            </div>
          </div>

          {/* 우측 3페이지 선택 리스트 */}
          <div className="lg:col-span-4 space-y-2.5">
            <span className="text-xs font-mono text-slate-500 font-bold block mb-1">
              변환 대상 페이지 선택:
            </span>
            {samplePages.map((page, idx) => {
              const isSelected = activePageIndex === idx;
              return (
                <div
                  key={page.num}
                  onClick={() => setActivePageIndex(idx)}
                  className={cn(
                    'p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between',
                    isSelected
                      ? 'border-[#FF4200]/50 bg-orange-50/60 dark:bg-orange-950/30 shadow-xs'
                      : 'border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 hover:border-slate-300'
                  )}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-md bg-[#FF4200] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                      P{page.num}
                    </span>
                    <div className="text-left">
                      <h6 className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate max-w-[130px]">
                        {page.title}
                      </h6>
                      <span className="text-[10px] font-mono text-slate-400">
                        {page.size} • 300 DPI
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400">
                    {page.badge}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── 하단 텔레메트리 뱃지 바 (단일 캔버스 일체형) ── */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-600 dark:text-slate-400 border-t border-slate-200/70 dark:border-slate-700 pt-3">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              알파 채널: <strong className="text-slate-800 dark:text-white">8-bit Alpha (32-bit RGBA)</strong>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              해상도: <strong className="text-slate-800 dark:text-white">300 DPI 무손실 래스터</strong>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-orange-500" />
              안티앨리어싱: <strong className="text-slate-800 dark:text-white">서브픽셀 텍스트 적용</strong>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FF4200] animate-pulse" />
            <span className="font-bold text-[#FF4200]">SERVER 고해상도 PNG 변환</span>
          </div>
        </div>
      </div>
    </div>
  );
}
