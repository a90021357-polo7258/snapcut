import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Layers,
  Smartphone,
  Play,
  Pause,
  RotateCcw,
  Sliders,
  CheckCircle2,
  ShieldCheck,
  Eye,
  Sun,
  Maximize2,
  Square,
  RectangleHorizontal,
  Compass,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';

interface VideoBlurPadShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

// 8개 시네마틱 실사 프레임 썸네일 스트립
const FILM_FRAMES = [
  SAMPLE_VIDEOS.surfer,
  SAMPLE_VIDEOS.skater,
  SAMPLE_VIDEOS.drone,
  SAMPLE_VIDEOS.ocean,
  SAMPLE_VIDEOS.mountain,
  SAMPLE_VIDEOS.city,
  SAMPLE_VIDEOS.campfire,
  SAMPLE_VIDEOS.hiker,
];

interface RatioOption {
  id: string;
  label: string;
  tag: string;
  ratioClass: string;
  outputRes: string;
}

const RATIO_OPTIONS: RatioOption[] = [
  { id: '9:16', label: '9:16 세로 숏폼', tag: 'Shorts / Reels', ratioClass: 'aspect-[9/16] max-h-[460px] w-auto mx-auto', outputRes: '1080 × 1920' },
  { id: '1:1', label: '1:1 정사각 피드', tag: 'Instagram Feed', ratioClass: 'aspect-square max-h-[420px] w-auto mx-auto', outputRes: '1080 × 1080' },
  { id: '16:9', label: '16:9 가로 와이드', tag: 'YouTube Horizon', ratioClass: 'aspect-[16/9] w-full', outputRes: '1920 × 1080' },
];

interface BlurPreset {
  radius: number;
  label: string;
  desc: string;
}

const BLUR_PRESETS: BlurPreset[] = [
  { radius: 15, label: '15px 소프트', desc: '배경 디테일이 은은하게 살아있는 얕은 심도' },
  { radius: 30, label: '30px 표준 (추천)', desc: '방송국 숏폼 표준 시네마틱 가우시안 블러' },
  { radius: 55, label: '55px 딥 앰비언트', desc: '몽환적이고 부드러운 컬러 그라데이션 질감' },
];

export function VideoBlurPadShowcaseStage({ spec }: VideoBlurPadShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedRatio, setSelectedRatio] = useState<string>('9:16');
  const [blurRadius, setBlurRadius] = useState<number>(30);
  const [dimmingPercent, setDimmingPercent] = useState<number>(25); // 0%, 25%, 50%
  const [compareMode, setCompareMode] = useState<'blur' | 'black'>('blur'); // 블러 vs 검은 레터박스 비교
  const [hasDropShadow, setHasDropShadow] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(1.85);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const clipDurationSec = 5.4;

  // 화면 진입 시 블랙 레터박스 -> 블러 패딩 전환 자동 시연
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    setCompareMode('black');
    setIsPlaying(true);

    const timer = setTimeout(() => {
      setCompareMode('blur');
    }, 700);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          triggerAutoSweep();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [triggerAutoSweep]);

  // 타임라인 재생 스위퍼 (1배속 스위핑)
  useEffect(() => {
    const loop = (now: number) => {
      const deltaSec = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      if (isPlaying) {
        setCurrentTimeSec((prev) => {
          const next = prev + deltaSec;
          if (next >= clipDurationSec) {
            return 0;
          }
          return next;
        });
      }
      animFrameRef.current = requestAnimationFrame(loop);
    };

    lastTimeRef.current = performance.now();
    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, clipDurationSec]);

  const currentRatioObj = RATIO_OPTIONS.find((r) => r.id === selectedRatio) || RATIO_OPTIONS[0];

  return (
    <div
      ref={containerRef}
      className="relative rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/95 dark:bg-slate-900/95 p-4 sm:p-6 shadow-xl backdrop-blur-xl space-y-6"
    >
      {/* ── Top Header Deck: Title & Compare Switcher ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-orange-500/10 dark:bg-orange-500/20 flex items-center justify-center text-[#FF4200]">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                숏폼용 원본 배경 블러 패딩 확장
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[11px] font-mono font-bold">
                시네마틱 듀얼 레이어
              </span>
            </div>
          </div>
        </div>

        {/* Compare Mode Switcher */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
          <button
            onClick={() => setCompareMode('black')}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5",
              compareMode === 'black'
                ? "bg-slate-900 text-white shadow-sm"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            )}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-black border border-white/40" />
            <span>기존 검은 여백</span>
          </button>
          <button
            onClick={() => setCompareMode('blur')}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5",
              compareMode === 'blur'
                ? "bg-[#FF4200] text-white shadow-md shadow-orange-500/20"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            )}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>스마트 블러 패딩 (추천)</span>
          </button>
        </div>
      </div>

      {/* ── Control Bar 1: Aspect Ratio Selection ── */}
      <div className="space-y-2">
        <label className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
          <Maximize2 className="w-3.5 h-3.5 text-[#FF4200]" />
          목표 화면 비율 (Target Aspect Ratio)
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {RATIO_OPTIONS.map((ratio) => {
            const isSelected = selectedRatio === ratio.id;
            return (
              <button
                key={ratio.id}
                onClick={() => setSelectedRatio(ratio.id)}
                className={cn(
                  "p-3 rounded-xl border text-left transition-all flex items-center justify-between",
                  isSelected
                    ? "bg-white dark:bg-slate-800 border-[#FF4200] shadow-md ring-2 ring-orange-500/20"
                    : "bg-white/70 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-700/80 hover:bg-white dark:hover:bg-slate-800"
                )}
              >
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    {ratio.label}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                    {ratio.tag}
                  </div>
                </div>
                <div className="text-right">
                  <span className={cn("text-xs font-mono font-bold", isSelected ? "text-[#FF4200]" : "text-slate-600 dark:text-slate-300")}>
                    {ratio.outputRes}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Control Bar 2: Blur Intensity & Dimming Controls ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Blur Radius Preset */}
        <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-[#FF4200]" />
              가우시안 블러 강도 (Blur Radius)
            </label>
            <span className="text-xs font-mono font-bold text-[#FF4200]">
              {blurRadius}px
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {BLUR_PRESETS.map((preset) => (
              <button
                key={preset.radius}
                onClick={() => setBlurRadius(preset.radius)}
                className={cn(
                  "py-1.5 px-2 rounded-lg border text-xs font-medium text-center transition-all",
                  blurRadius === preset.radius
                    ? "bg-orange-500/10 border-orange-500/40 text-[#FF4200] font-bold shadow-sm"
                    : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50"
                )}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dimming & Shadow Controls */}
        <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
              <Sun className="w-3.5 h-3.5 text-[#FF4200]" />
              배경 어둡기 & 입체 섀도우
            </label>
            <button
              onClick={() => setHasDropShadow(!hasDropShadow)}
              className={cn(
                "px-2 py-0.5 rounded text-[11px] font-semibold border transition-all",
                hasDropShadow ? "bg-orange-500/10 border-orange-500/40 text-[#FF4200]" : "bg-slate-100 text-slate-500 border-slate-200"
              )}
            >
              드롭 섀도우 {hasDropShadow ? 'ON' : 'OFF'}
            </button>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {[0, 25, 45].map((dim) => (
              <button
                key={dim}
                onClick={() => setDimmingPercent(dim)}
                className={cn(
                  "py-1.5 px-2 rounded-lg border text-xs font-medium text-center transition-all",
                  dimmingPercent === dim
                    ? "bg-orange-500/10 border-orange-500/40 text-[#FF4200] font-bold shadow-sm"
                    : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50"
                )}
              >
                {dim === 0 ? '0% 내추럴' : dim === 25 ? '25% 표준대비' : '45% 다크포커스'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main Showcase Viewport: Gaussian Blur Padded Stage ── */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-300/80 dark:border-slate-800 bg-slate-900/95 shadow-2xl p-4 sm:p-6 flex items-center justify-center min-h-[380px]">
        {/* Adaptive Frame Container */}
        <motion.div
          layout
          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          className={cn(
            "relative rounded-xl overflow-hidden shadow-2xl border border-white/10 flex flex-col justify-between select-none",
            currentRatioObj.ratioClass
          )}
          style={{ backgroundColor: compareMode === 'black' ? '#000000' : '#0B0F17' }}
        >
          {/* 1. Background Blur Layer (Rendered only in Blur Mode) */}
          {compareMode === 'blur' && (
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img
                src={SAMPLE_VIDEOS.surfer}
                alt="Background Gaussian Blur Layer"
                className="w-full h-full object-cover scale-150 transition-all duration-300"
                style={{
                  filter: `blur(${blurRadius}px) brightness(${1 - dimmingPercent / 100}) saturate(1.2)`,
                }}
              />
              {/* Subtle Ambient Vignette Overlay */}
              <div className="absolute inset-0 bg-black/15 pointer-events-none" />
            </div>
          )}

          {/* Top Status Pill */}
          <div className="relative z-10 flex items-center justify-between px-3.5 py-2 text-[10px] font-mono text-white/80 backdrop-blur-sm bg-black/40">
            <span className="flex items-center gap-1.5">
              <span className={cn("w-1.5 h-1.5 rounded-full", compareMode === 'blur' ? "bg-[#FF4200] animate-pulse" : "bg-slate-400")} />
              {compareMode === 'blur' ? `GAUSSIAN BLUR (${blurRadius}px)` : 'LEGACY BLACK BARS'}
            </span>
            <span className="font-bold">{currentRatioObj.outputRes}</span>
          </div>

          {/* 2. Foreground Crisp Original Video Layer */}
          <div className="relative z-10 w-full my-auto px-1 flex items-center justify-center">
            <div
              className={cn(
                "relative w-full aspect-video rounded-lg overflow-hidden border border-white/30 transition-all duration-300",
                hasDropShadow ? "shadow-[0_20px_45px_rgba(0,0,0,0.85)] ring-1 ring-white/10" : "shadow-md"
              )}
            >
              <img
                src={SAMPLE_VIDEOS.surfer}
                alt="Sharp Original Video Stream"
                className="w-full h-full object-cover"
              />

              {/* In-Video Tag */}
              <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/60 backdrop-blur-md border border-white/20 text-white font-mono text-[10px]">
                16:9 4K CRISP FOREGROUND
              </div>

              {/* Hardware Acceleration Tag */}
              <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-emerald-500/80 backdrop-blur-md text-white font-mono text-[10px] flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                <span>60 FPS PASS-THROUGH</span>
              </div>
            </div>
          </div>

          {/* Bottom Telemetry Tag */}
          <div className="relative z-10 flex items-center justify-between px-3.5 py-2 text-[10px] font-mono text-white/80 backdrop-blur-sm bg-black/40">
            <span>
              {compareMode === 'blur' ? '배경과 본영상의 색감 자연스러운 연동' : '답답하고 투박한 여백'}
            </span>
            <span className="text-[#FF4200] font-bold">브라우저 우선</span>
          </div>
        </motion.div>

        {/* Global Play/Pause Control Floating Button */}
        <div className="absolute bottom-4 left-6 flex items-center gap-3 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 text-white z-20">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-7 h-7 rounded-full bg-white/20 hover:bg-[#FF4200] flex items-center justify-center transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current ml-0.5" />}
          </button>
          <div className="font-mono text-xs">
            <span className="text-orange-400 font-bold">{currentTimeSec.toFixed(2)}s</span>
            <span className="text-white/40"> / {clipDurationSec.toFixed(1)}s</span>
          </div>
          <button
            onClick={() => setCurrentTimeSec(0)}
            className="text-white/60 hover:text-white transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ── 8-Frame Filmstrip Timeline ── */}
      <div className="hidden space-y-1.5 bg-white dark:bg-slate-800 p-3 rounded-xl border border-slate-200/80 dark:border-slate-700">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#FF4200]" />
            8프레임 블러 배경 연동 타임라인 스트립
          </span>
          <span className="text-slate-400">
            원본 프레임레이트 동기화
          </span>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
          {FILM_FRAMES.map((frame, idx) => (
            <div
              key={idx}
              className="relative aspect-video rounded-md overflow-hidden border border-slate-200 dark:border-slate-700 group hover:border-[#FF4200] transition-colors"
            >
              <img src={frame} alt={`Frame ${idx + 1}`} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
              <div className="absolute bottom-0.5 right-1 text-[9px] font-mono text-white bg-black/60 px-1 rounded">
                00:0{idx}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── White Card 3-Deck Telemetry ── */}
      <div className="hidden grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Deck 1: Dual Layer Architecture */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Dual Layer Pipeline</span>
            <span className="px-2 py-0.5 rounded bg-orange-500/10 text-[#FF4200] text-[10px] font-bold font-mono">
              하이브리드 합성
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-black text-slate-900 dark:text-white font-mono">
              1080p + 4K Scale
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            전면 원본 영상 1:1 유지 + 후면 140% 업스케일 블러 캔버스
          </p>
        </div>

        {/* Deck 2: Gaussian Kernel Specs */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Gaussian Blur Kernel</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold font-mono">
              반경 {blurRadius}px
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-black text-slate-900 dark:text-white font-mono">
              {dimmingPercent}% Contrast Dim
            </span>
            <span className="text-xs text-emerald-600 font-mono font-bold">시각 무결성</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            피사체 시선 분산을 막는 지능형 명암비 & 앰비언트 채도 자동 보정
          </p>
        </div>

        {/* Deck 3: FFmpeg Complex Filtergraph */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">FFMPEG FILTERGRAPH</span>
            <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-bold font-mono">
              FFmpeg 합성
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xs font-bold text-slate-900 dark:text-white font-mono truncate">
              [0:v]boxblur={blurRadius}:5[bg];[bg][0:v]overlay
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            단일 패스 서버 FFmpeg 블러 합성
          </p>
        </div>
      </div>
    </div>
  );
}