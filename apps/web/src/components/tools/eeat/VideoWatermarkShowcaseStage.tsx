import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Sliders,
  CheckCircle2,
  Play,
  Pause,
  RotateCcw,
  Layers,
  Image as ImageIcon,
  Type,
  Grid,
  Maximize,
  Move,
  CornerDownRight,
  Sun,
  Eye,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';

interface VideoWatermarkShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

// 8개 시네마틱 실사 프레임 썸네일 스트립
const FILM_FRAMES = [
  SAMPLE_VIDEOS.drone,
  SAMPLE_VIDEOS.mountain,
  SAMPLE_VIDEOS.city,
  SAMPLE_VIDEOS.ocean,
  SAMPLE_VIDEOS.surfer,
  SAMPLE_VIDEOS.skater,
  SAMPLE_VIDEOS.campfire,
  SAMPLE_VIDEOS.hiker,
];

type WatermarkType = 'logo' | 'text';
type AnchorPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'middle-left'
  | 'center'
  | 'middle-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

interface AnchorInfo {
  id: AnchorPosition;
  label: string;
  cssClasses: string;
}

const ANCHOR_POSITIONS: AnchorInfo[] = [
  { id: 'top-left', label: '좌상단', cssClasses: 'top-4 left-4' },
  { id: 'top-center', label: '상단중앙', cssClasses: 'top-4 left-1/2 -translate-x-1/2' },
  { id: 'top-right', label: '우상단', cssClasses: 'top-4 right-4' },
  { id: 'middle-left', label: '좌중앙', cssClasses: 'top-1/2 -translate-y-1/2 left-4' },
  { id: 'center', label: '정중앙', cssClasses: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' },
  { id: 'middle-right', label: '우중앙', cssClasses: 'top-1/2 -translate-y-1/2 right-4' },
  { id: 'bottom-left', label: '좌하단', cssClasses: 'bottom-4 left-4' },
  { id: 'bottom-center', label: '하단중앙', cssClasses: 'bottom-4 left-1/2 -translate-x-1/2' },
  { id: 'bottom-right', label: '우하단 (추천)', cssClasses: 'bottom-4 right-4' },
];

export function VideoWatermarkShowcaseStage({ spec }: VideoWatermarkShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [wmType, setWmType] = useState<WatermarkType>('logo');
  const [position, setPosition] = useState<AnchorPosition>('bottom-right');
  const [opacityPercent, setOpacityPercent] = useState<number>(75);
  const [scaleFactor, setScaleFactor] = useState<number>(1.0); // 0.8 (소형), 1.0 (중형), 1.3 (대형)
  const [customText, setCustomText] = useState<string>('© SnapCut Studio 2026');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(2.40);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const clipDurationSec = 6.2;

  // 화면 진입 시 중앙 -> 우하단 부드러운 위치 락온 자동 시연
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    setPosition('center');
    setIsPlaying(true);

    const timer = setTimeout(() => {
      setPosition('bottom-right');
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

  const currentAnchor = ANCHOR_POSITIONS.find((a) => a.id === position) || ANCHOR_POSITIONS[8];

  return (
    <div
      ref={containerRef}
      className="relative rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/95 dark:bg-slate-900/95 p-4 sm:p-6 shadow-xl backdrop-blur-xl space-y-6"
    >
      {/* ── Top Header Deck: Title & Quick Badges ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-orange-500/10 dark:bg-orange-500/20 flex items-center justify-center text-[#FF4200]">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                영상 불펌 방지 로고 워터마크 초정밀 합성
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[11px] font-mono font-bold">
                알파 채널 투명 유지
              </span>
            </div>
          </div>
        </div>

        {/* Mode Switcher: Logo vs Text */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
          <button
            onClick={() => setWmType('logo')}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5",
              wmType === 'logo'
                ? "bg-[#FF4200] text-white shadow-md shadow-orange-500/20"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            )}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>투명 PNG 로고</span>
          </button>
          <button
            onClick={() => setWmType('text')}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5",
              wmType === 'text'
                ? "bg-[#FF4200] text-white shadow-md shadow-orange-500/20"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            )}
          >
            <Type className="w-3.5 h-3.5" />
            <span>저작권 텍스트 서명</span>
          </button>
        </div>
      </div>

      {/* ── Control Bar: 9-Grid Position Anchor & Slider Deck ── */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        {/* 9-Grid Interactive Anchor Selector (4 Cols) */}
        <div className="md:col-span-5 p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
              <Grid className="w-3.5 h-3.5 text-[#FF4200]" />
              9대 위치 앵커 (Position Anchor)
            </label>
            <span className="text-xs font-mono font-bold text-[#FF4200]">
              {currentAnchor.label}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-lg bg-slate-100 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800">
            {ANCHOR_POSITIONS.map((pos) => {
              const isSelected = position === pos.id;
              return (
                <button
                  key={pos.id}
                  onClick={() => setPosition(pos.id)}
                  className={cn(
                    "py-2 px-1 text-[11px] font-mono rounded transition-all text-center flex flex-col items-center justify-center gap-0.5",
                    isSelected
                      ? "bg-[#FF4200] text-white font-bold shadow-md shadow-orange-500/30 scale-105"
                      : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-orange-50 dark:hover:bg-slate-700"
                  )}
                >
                  <span className="text-[10px] opacity-80">
                    {pos.id.includes('top') ? '▲' : pos.id.includes('bottom') ? '▼' : '◆'}
                  </span>
                  <span>{pos.label.replace(' (추천)', '')}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Opacity & Scale Slider Deck (7 Cols) */}
        <div className="md:col-span-7 p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-3 flex flex-col justify-between">
          {/* Opacity Slider */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5 text-[#FF4200]" />
                투명도 (Opacity)
              </span>
              <span className="text-xs font-mono font-bold text-[#FF4200]">
                {opacityPercent}%
              </span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {[25, 50, 75, 100].map((op) => (
                <button
                  key={op}
                  onClick={() => setOpacityPercent(op)}
                  className={cn(
                    "py-1.5 rounded-lg border text-xs font-medium text-center transition-all",
                    opacityPercent === op
                      ? "bg-orange-500/10 border-orange-500/40 text-[#FF4200] font-bold shadow-sm"
                      : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50"
                  )}
                >
                  {op}% {op === 75 ? '(추천)' : ''}
                </button>
              ))}
            </div>
          </div>

          {/* Scale Size */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                <Maximize className="w-3.5 h-3.5 text-[#FF4200]" />
                크기 배율 (Scale)
              </span>
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white">
                {scaleFactor === 0.8 ? '소형 (80%)' : scaleFactor === 1.0 ? '중형 (100% 표준)' : '대형 (130%)'}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { factor: 0.8, label: '소형 (80%)' },
                { factor: 1.0, label: '중형 (100% 표준)' },
                { factor: 1.3, label: '대형 (130%)' },
              ].map((sc) => (
                <button
                  key={sc.factor}
                  onClick={() => setScaleFactor(sc.factor)}
                  className={cn(
                    "py-1.5 rounded-lg border text-xs font-medium text-center transition-all",
                    scaleFactor === sc.factor
                      ? "bg-orange-500/10 border-orange-500/40 text-[#FF4200] font-bold shadow-sm"
                      : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50"
                  )}
                >
                  {sc.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Showcase Viewport: Watermarked Drone Video Stream ── */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-300/80 dark:border-slate-800 bg-slate-900/95 shadow-2xl p-4 sm:p-6 flex items-center justify-center min-h-[380px]">
        <div className="relative w-full max-w-4xl aspect-video rounded-xl overflow-hidden shadow-2xl border border-white/20 select-none">
          {/* Main Drone Video Layer */}
          <img
            src={SAMPLE_VIDEOS.drone}
            alt="Drone 4K Real-world Video"
            className="w-full h-full object-cover"
          />

          {/* Top Video Specs Badge */}
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/60 backdrop-blur-md border border-white/20 text-white font-mono text-[11px] flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>4K 60FPS MASTER SOURCE (1920×1080)</span>
          </div>

          {/* ── Interactive Watermark Overlay Layer ── */}
          <motion.div
            layout
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
            className={cn(
              "absolute z-10 transition-transform duration-200 pointer-events-none select-none",
              currentAnchor.cssClasses
            )}
            style={{
              opacity: opacityPercent / 100,
              transform: `scale(${scaleFactor})`,
              transformOrigin: position.includes('left') ? 'left center' : position.includes('right') ? 'right center' : 'center center',
            }}
          >
            {wmType === 'logo' ? (
              /* Logo Watermark Pill */
              <div className="px-3 py-1.5 rounded-xl bg-black/55 backdrop-blur-md border border-white/30 text-white shadow-2xl flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-[#FF4200] flex items-center justify-center shadow-md">
                  <Sparkles className="w-3.5 h-3.5 text-white" />
                </div>
                <div>
                  <div className="text-[12px] font-black tracking-wider uppercase font-mono leading-none">
                    SNAPCUT<span className="text-[#FF4200]">.STUDIO</span>
                  </div>
                  <div className="text-[8px] text-white/70 font-mono tracking-widest leading-none mt-0.5">
                    VERIFIED CREATOR
                  </div>
                </div>
              </div>
            ) : (
              /* Text Watermark Pill */
              <div className="px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-md border border-white/30 text-white shadow-2xl font-mono text-xs font-bold flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#FF4200]" />
                <span>{customText}</span>
              </div>
            )}
          </motion.div>

          {/* Coordinate Reticle Marker Overlay (Subtle) */}
          <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-black/50 backdrop-blur-md text-white/80 font-mono text-[10px] flex items-center gap-1">
            <span>위치 앵커: {currentAnchor.label}</span>
            <span className="text-orange-400 font-bold">| RGBA 알파 채널 {opacityPercent}%</span>
          </div>
        </div>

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
            8프레임 워터마크 오버레이 타임라인 스트립
          </span>
          <span className="text-slate-400">
            전체 프레임 정밀 오버레이
          </span>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
          {FILM_FRAMES.map((frame, idx) => (
            <div
              key={idx}
              className="relative aspect-video rounded-md overflow-hidden border border-slate-200 dark:border-slate-700 group hover:border-[#FF4200] transition-colors"
            >
              <img src={frame} alt={`Frame ${idx + 1}`} className="w-full h-full object-cover" />
              {/* Micro Watermark Dot on Each Frame */}
              <div className="absolute bottom-1 right-1 w-2 h-2 rounded-full bg-[#FF4200] border border-white/60 shadow" />
              <div className="absolute inset-0 bg-black/15 group-hover:bg-transparent transition-colors" />
              <div className="absolute bottom-0.5 left-1 text-[9px] font-mono text-white bg-black/60 px-1 rounded">
                00:0{idx}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── White Card 3-Deck Telemetry ── */}
      <div className="hidden grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Deck 1: Alpha Blending Engine */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Alpha Compositor</span>
            <span className="px-2 py-0.5 rounded bg-orange-500/10 text-[#FF4200] text-[10px] font-bold font-mono">
              32-bit RGBA
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-black text-slate-900 dark:text-white font-mono">
              투명도 {opacityPercent}% 블렌딩
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            알파 채널 안티앨리어싱 보존 및 배경색 번짐 없는 정밀 결속
          </p>
        </div>

        {/* Deck 2: Overlay Coordinate Matrix */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Anchor Coordinates</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold font-mono">
              {currentAnchor.label}
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-black text-slate-900 dark:text-white font-mono">
              {position === 'bottom-right' ? 'X: 1648, Y: 968' : position === 'center' ? 'X: 960, Y: 540' : 'X: 32, Y: 32'}
            </span>
            <span className="text-xs text-emerald-600 font-mono font-bold">오프셋 16px</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            4K(3840×2160) 및 FHD(1920×1080) 해상도 반응형 자동 스케일링
          </p>
        </div>

        {/* Deck 3: WASM FFmpeg Overlay Command */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">FFMPEG FILTER PIPELINE</span>
            <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-bold font-mono">
              FFmpeg 합성
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xs font-bold text-slate-900 dark:text-white font-mono truncate">
              overlay={position === 'bottom-right' ? 'W-w-16:H-h-16' : position === 'center' ? '(W-w)/2:(H-h)/2' : '16:16'}:format=auto
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            HTTPS 암호화 전송 · 약 1시간 후 순차 자동 삭제
          </p>
        </div>
      </div>
    </div>
  );
}