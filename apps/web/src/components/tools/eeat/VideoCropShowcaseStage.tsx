import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Crop,
  Smartphone,
  Square,
  Tv,
  Sparkles,
  Zap,
  ShieldCheck,
  CheckCircle2,
  Maximize2,
  RotateCcw,
  Layers,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';

interface VideoCropShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

type CropAspect = '9:16' | '1:1' | '4:5' | '16:9';

interface CropPresetInfo {
  aspect: CropAspect;
  label: string;
  sub: string;
  widthRatio: number; // 16:9 기준 가로 폭 비율
  xOffset: number;    // %
  width: number;
  height: number;
}

const CROP_PRESETS: Record<CropAspect, CropPresetInfo> = {
  '9:16': {
    aspect: '9:16',
    label: '9:16 숏폼',
    sub: '쇼츠/릴스/틱톡',
    widthRatio: 31.64, // (9/16) / (16/9) * 100
    xOffset: 34.18,    // 가운데 정렬 (100 - 31.64) / 2
    width: 608,
    height: 1080,
  },
  '1:1': {
    aspect: '1:1',
    label: '1:1 정사각',
    sub: '인스타 피드',
    widthRatio: 56.25, // 1 / (16/9) * 100
    xOffset: 21.875,
    width: 1080,
    height: 1080,
  },
  '4:5': {
    aspect: '4:5',
    label: '4:5 세로',
    sub: '인스타 룩북',
    widthRatio: 45.0,  // (4/5) / (16/9) * 100
    xOffset: 27.5,
    width: 864,
    height: 1080,
  },
  '16:9': {
    aspect: '16:9',
    label: '16:9 가로',
    sub: '유튜브 원본',
    widthRatio: 100.0,
    xOffset: 0.0,
    width: 1920,
    height: 1080,
  },
};

export function VideoCropShowcaseStage({ spec }: VideoCropShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedAspect, setSelectedAspect] = useState<CropAspect>('9:16');
  const [xPosRatio, setXPosRatio] = useState<number>(34.18); // %
  const [isDragging, setIsDragging] = useState(false);
  const autoSweepTriggeredRef = useRef(false);

  const preset = CROP_PRESETS[selectedAspect];

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 수렴 시연
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    // 1단계: 16:9 원본 전체 상태 노출
    setSelectedAspect('16:9');
    setXPosRatio(0);

    // 2단계: 0.4초 후 9:16 숏폼 뷰파인더로 부드럽게 락온
    const timer = setTimeout(() => {
      setSelectedAspect('9:16');
      setXPosRatio(34.18);
    }, 450);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !autoSweepTriggeredRef.current) {
            triggerAutoSweep();
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [triggerAutoSweep]);

  const handleSelectAspect = (aspect: CropAspect) => {
    setSelectedAspect(aspect);
    setXPosRatio(CROP_PRESETS[aspect].xOffset);
  };

  // 뷰파인더 좌우 드래그 이동 (리프레이밍)
  const handlePointerDown = (e: React.PointerEvent) => {
    if (selectedAspect === '16:9') return;
    setIsDragging(true);
  };

  useEffect(() => {
    if (!isDragging) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
      const ratio = (x / rect.width) * 100;
      const maxOffset = 100 - preset.widthRatio;
      setXPosRatio(Math.max(0, Math.min(maxOffset, ratio - preset.widthRatio / 2)));
    };

    const handlePointerUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [isDragging, preset.widthRatio]);

  // 계산된 픽셀 오프셋
  const pixelX = Math.round((xPosRatio / 100) * 1920);

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-slate-50/95 dark:bg-slate-900/95 p-4 sm:p-6 md:p-8 space-y-6 select-none overflow-hidden"
    >
      {/* ── 1. Top Telemetry & Precision Hub ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-3.5 h-3.5 rounded-full bg-violet-600 animate-pulse shadow-[0_0_12px_rgba(124,58,237,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">
                9:16 숏폼 & 인스타그램 비디오 스마트 크롭
              </span>
              <span className="px-2 py-0.5 rounded-md bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-800/60 font-mono text-[10px] font-bold">
                FFMPEG CROP
              </span>
            </div>
            </div>
        </div>

        {/* 4대 화면 비율 프리셋 탭 */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {(Object.keys(CROP_PRESETS) as CropAspect[]).map((aspect) => {
            const p = CROP_PRESETS[aspect];
            const active = selectedAspect === aspect;
            return (
              <button
                key={aspect}
                type="button"
                onClick={() => handleSelectAspect(aspect)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs",
                  active
                    ? "bg-violet-600 text-white shadow-md shadow-violet-500/20 scale-102"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                )}
              >
                {aspect === '9:16' && <Smartphone className="w-3.5 h-3.5" />}
                {aspect === '1:1' && <Square className="w-3.5 h-3.5" />}
                {aspect === '4:5' && <Crop className="w-3.5 h-3.5" />}
                {aspect === '16:9' && <Tv className="w-3.5 h-3.5" />}
                <span>{p.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── 2. Viewfinder Video Viewport ── */}
      <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden bg-slate-950 border border-slate-200/80 dark:border-white/10 shadow-xl group aspect-video sm:h-[380px] md:h-[440px] flex items-center justify-center">
        {/* Background Full 16:9 Video Frame */}
        <img
          src={SAMPLE_VIDEOS.skater}
          alt="Original Skater Video 16:9"
          className="w-full h-full object-cover filter brightness-95"
        />

        {/* ── Left Excluded Dim Mask ── */}
        <div
          className="absolute top-0 bottom-0 left-0 bg-black/75 backdrop-blur-[2px] z-10 transition-all duration-300 pointer-events-none"
          style={{ width: `${xPosRatio}%` }}
        >
          <div className="w-full h-full opacity-25 bg-[repeating-linear-gradient(45deg,#fff,#fff_4px,transparent_4px,transparent_8px)]" />
        </div>

        {/* ── Right Excluded Dim Mask ── */}
        <div
          className="absolute top-0 bottom-0 right-0 bg-black/75 backdrop-blur-[2px] z-10 transition-all duration-300 pointer-events-none"
          style={{ width: `${Math.max(0, 100 - (xPosRatio + preset.widthRatio))}%` }}
        >
          <div className="w-full h-full opacity-25 bg-[repeating-linear-gradient(45deg,#fff,#fff_4px,transparent_4px,transparent_8px)]" />
        </div>

        {/* ── Central Active Crop Viewfinder ── */}
        <div
          onPointerDown={handlePointerDown}
          className={cn(
            "absolute top-0 bottom-0 z-20 border-2 border-violet-400 shadow-[0_0_30px_rgba(139,92,246,0.35)] transition-all duration-300 cursor-grab active:cursor-grabbing group",
            isDragging ? "border-violet-300" : ""
          )}
          style={{
            left: `${xPosRatio}%`,
            width: `${preset.widthRatio}%`,
          }}
        >
          {/* Rule of Thirds Grid Lines (3분할 가이드) */}
          <div className="absolute inset-0 pointer-events-none grid grid-cols-3 grid-rows-3 opacity-30">
            <div className="border-r border-b border-white" />
            <div className="border-r border-b border-white" />
            <div className="border-b border-white" />
            <div className="border-r border-b border-white" />
            <div className="border-r border-b border-white" />
            <div className="border-b border-white" />
            <div className="border-r border-white" />
            <div className="border-r border-white" />
            <div />
          </div>

          {/* 4 Corners Corner Brackets (뷰파인더 코너 각선) */}
          <div className="absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2 border-white pointer-events-none" />
          <div className="absolute top-0 right-0 w-3.5 h-3.5 border-t-2 border-r-2 border-white pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b-2 border-l-2 border-white pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-2 border-r-2 border-white pointer-events-none" />

          {/* Viewfinder Center HUD Badge */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-violet-600/90 text-white font-mono text-[10px] font-black tracking-wider shadow-md pointer-events-none whitespace-nowrap">
            {preset.label} · {preset.width}×{preset.height}
          </div>

          {/* Drag Handle Center Grip */}
          {selectedAspect !== '16:9' && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-black/60 text-white/80 font-mono text-[9px] pointer-events-none whitespace-nowrap backdrop-blur-xs">
              ↔ 좌우로 드래그하여 중심 피사체 이동
            </div>
          )}
        </div>

        {/* Global HUD Top Left */}
        <div className="absolute top-4 left-4 z-30 flex items-center gap-2 pointer-events-none">
          <div className="px-3 py-1.5 rounded-lg bg-black/70 backdrop-blur-md border border-white/15 text-white flex items-center gap-2 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-violet-400 animate-ping" />
            <span className="font-mono text-xs font-black text-violet-300">
              16:9 원본 (1920×1080)
            </span>
          </div>
        </div>

        {/* Global HUD Bottom Info */}
        <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between pointer-events-none">
          <div className="px-3 py-1.5 rounded-lg bg-black/65 backdrop-blur-md border border-white/15 text-white/90 text-xs font-mono">
            출력 해상도: <strong className="text-violet-400">{preset.width} × {preset.height} px</strong>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-black/65 backdrop-blur-md border border-white/15 text-white/90 text-xs font-mono">
            FFmpeg 서버 정밀 크롭 리프레이밍
          </div>
        </div>
      </div>

      {/* ── 3. Quick Anchor Buttons ── */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs">
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
          <Crop className="w-3.5 h-3.5 text-violet-500" />
          <span>피사체 빠른 앵커 정렬:</span>
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setXPosRatio(0)}
            className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-mono font-medium text-slate-700 dark:text-slate-300 cursor-pointer"
          >
            좌측 정렬 (X: 0)
          </button>
          <button
            type="button"
            onClick={() => setXPosRatio(preset.xOffset)}
            className="px-2.5 py-1 rounded bg-violet-50 dark:bg-violet-950/60 border border-violet-200 dark:border-violet-800/60 text-xs font-mono font-bold text-violet-700 dark:text-violet-300 cursor-pointer"
          >
            중앙 정렬 (피사체 중심)
          </button>
          <button
            type="button"
            onClick={() => setXPosRatio(100 - preset.widthRatio)}
            className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-mono font-medium text-slate-700 dark:text-slate-300 cursor-pointer"
          >
            우측 정렬
          </button>
        </div>
      </div>

      {/* ── 4. Telemetry Triple Metric Cards (SnapCut Signature 3-Deck) ── */}
      <div className="hidden grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <Smartphone className="w-3.5 h-3.5 text-violet-500" />
            <span>타겟 숏폼 규격</span>
          </div>
          <div className="text-base font-black text-slate-900 dark:text-white font-mono">
            {preset.label} <span className="text-xs text-slate-400 font-normal">({preset.sub})</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {preset.width}×{preset.height}px 모바일 풀스크린 최적화
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <Crop className="w-3.5 h-3.5 text-emerald-500" />
            <span>크롭 좌표 오프셋</span>
          </div>
          <div className="text-base font-black text-emerald-600 dark:text-emerald-400 font-mono">
            X: {pixelX}px <span className="text-xs text-emerald-500 font-bold">Y: 0px</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            블랙바 레터박스 0% 순수 화면 꽉 참
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
            <span>처리 방식 & 화질 유지</span>
          </div>
          <div className="text-base font-black text-slate-900 dark:text-white font-mono">
            FFmpeg 정밀 크롭
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            FFmpeg 서버 비디오 크롭 필터 파이프라인
          </p>
        </div>
      </div>
    </div>
  );
}