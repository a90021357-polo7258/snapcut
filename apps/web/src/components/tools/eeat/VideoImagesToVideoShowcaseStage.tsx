import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Film,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Zap,
  Sliders,
  CheckCircle2,
  ShieldCheck,
  Images,
  Clock,
  Gauge,
  Layers,
  Maximize2,
  ChevronRight,
  Camera,
  SunMedium,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';

interface VideoImagesToVideoShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

// 8개 시네마틱 연속 스틸컷 이미지 시퀀스
const PHOTO_SEQUENCE = [
  { id: 1, title: '사진 01: 도심 여명', src: SAMPLE_VIDEOS.city, time: '05:30 AM' },
  { id: 2, title: '사진 02: 일출 스카이라인', src: SAMPLE_VIDEOS.drone, time: '06:15 AM' },
  { id: 3, title: '사진 03: 설산 아침 햇살', src: SAMPLE_VIDEOS.mountain, time: '07:00 AM' },
  { id: 4, title: '사진 04: 에메랄드 오션', src: SAMPLE_VIDEOS.ocean, time: '11:30 AM' },
  { id: 5, title: '사진 05: 해변 서핑 액션', src: SAMPLE_VIDEOS.surfer, time: '02:00 PM' },
  { id: 6, title: '사진 06: 도심 스트리트', src: SAMPLE_VIDEOS.skater, time: '04:45 PM' },
  { id: 7, title: '사진 07: 석양 캠프파이어', src: SAMPLE_VIDEOS.campfire, time: '07:15 PM' },
  { id: 8, title: '사진 08: 심야 산악 텐트', src: SAMPLE_VIDEOS.hiker, time: '09:30 PM' },
];

interface ModeOption {
  id: string;
  label: string;
  fps: number;
  frameDelayMs: number;
  tag: string;
  desc: string;
}

const MODE_OPTIONS: ModeOption[] = [
  { id: 'timelapse', label: '고속 타임랩스 (24 FPS)', fps: 24, frameDelayMs: 250, tag: 'Timelapse 24fps', desc: '자연 풍경, 구름, 일출의 시간 흐름을 압축한 시네마틱 영상' },
  { id: 'hyperlapse', label: '부드러운 하이퍼랩스 (60 FPS)', fps: 60, frameDelayMs: 120, tag: 'Hyperlapse 60fps', desc: '고속 연사 셔터 사진을 60fps 초부드러운 모션으로 합성' },
  { id: 'slideshow', label: '감성 슬라이드쇼 (장당 1.2초)', fps: 1, frameDelayMs: 1200, tag: 'Ken Burns Slideshow', desc: '사진마다 은은한 줌인과 디졸브를 입힌 스토리텔링 비디오' },
];

export function VideoImagesToVideoShowcaseStage({ spec }: VideoImagesToVideoShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedMode, setSelectedMode] = useState<string>('timelapse');
  const [currentFrameIndex, setCurrentFrameIndex] = useState<number>(0);
  const [isKenBurns, setIsKenBurns] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const currentModeObj = MODE_OPTIONS.find((m) => m.id === selectedMode) || MODE_OPTIONS[0];

  // 화면 진입 시 슬라이드쇼 -> 타임랩스 전환 자동 시연
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    setSelectedMode('slideshow');
    setIsPlaying(true);

    const timer = setTimeout(() => {
      setSelectedMode('timelapse');
    }, 900);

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

  // 프레임 시퀀스 재생 루프
  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setCurrentFrameIndex((prev) => (prev + 1) % PHOTO_SEQUENCE.length);
    }, currentModeObj.frameDelayMs);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, currentModeObj.frameDelayMs]);

  const activePhoto = PHOTO_SEQUENCE[currentFrameIndex];

  return (
    <div
      ref={containerRef}
      className="relative rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/95 dark:bg-slate-900/95 p-4 sm:p-6 shadow-xl backdrop-blur-xl space-y-6"
    >
      {/* ── Top Header Deck: Title & Quick Badges ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-orange-500/10 dark:bg-orange-500/20 flex items-center justify-center text-[#FF4200]">
            <Images className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                연속 사진 ➔ 타임랩스 비디오 제작
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[11px] font-mono font-bold">
                60fps 고화질 MP4
              </span>
            </div>
          </div>
        </div>

        {/* Ken Burns Motion Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsKenBurns(!isKenBurns)}
            className={cn(
              "px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-all",
              isKenBurns
                ? "bg-orange-500/10 border-orange-500/40 text-[#FF4200] shadow-sm"
                : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100"
            )}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>켄 번스(Ken Burns) 줌 {isKenBurns ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </div>

      {/* ── Control Bar 1: Mode Selection Cards ── */}
      <div className="space-y-2">
        <label className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
          <Gauge className="w-3.5 h-3.5 text-[#FF4200]" />
          합성 모드 및 재생 속도 (Timelapse Rendering Mode)
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {MODE_OPTIONS.map((mode) => {
            const isSelected = selectedMode === mode.id;
            return (
              <button
                key={mode.id}
                onClick={() => setSelectedMode(mode.id)}
                className={cn(
                  "p-3 rounded-xl border text-left transition-all relative overflow-hidden flex flex-col justify-between",
                  isSelected
                    ? "bg-white dark:bg-slate-800 border-[#FF4200] shadow-md ring-2 ring-orange-500/20"
                    : "bg-white/70 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-700/80 hover:bg-white dark:hover:bg-slate-800"
                )}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    {mode.label}
                  </span>
                  {isSelected && (
                    <motion.span layoutId="modeCheck" className="text-[#FF4200]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </motion.span>
                  )}
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-[#FF4200] font-bold">{mode.tag}</span>
                  <span className="text-slate-500 dark:text-slate-400">
                    {mode.frameDelayMs}ms / frame
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                  {mode.desc}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Main Showcase Viewport: Dynamic Photo Timelapse Player ── */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-300/80 dark:border-slate-800 bg-slate-900/95 shadow-2xl p-4 sm:p-6 flex items-center justify-center min-h-[380px]">
        <div className="relative w-full max-w-4xl aspect-video rounded-xl overflow-hidden shadow-2xl border border-white/20 select-none">
          {/* Active Timelapse Frame with smooth Crossfade & Ken Burns Zoom */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0.4 }}
              animate={{
                opacity: 1,
                scale: isKenBurns ? [1.0, 1.05] : 1.0,
              }}
              exit={{ opacity: 0.6 }}
              transition={{
                duration: currentModeObj.frameDelayMs / 1000,
                ease: 'linear',
              }}
              className="w-full h-full relative"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </AnimatePresence>

          {/* Top Video Specs Badge */}
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/60 backdrop-blur-md border border-white/20 text-white font-mono text-[11px] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>1920×1080 FHD MP4 · {currentModeObj.fps} FPS</span>
          </div>

          {/* Current Frame Index Badge */}
          <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-[#FF4200]/90 backdrop-blur-md text-white font-mono text-[11px] flex items-center gap-1.5 shadow-lg">
            <Camera className="w-3.5 h-3.5" />
            <span>
              프레임 {currentFrameIndex + 1} / {PHOTO_SEQUENCE.length} ({activePhoto.time})
            </span>
          </div>

          {/* Bottom Photo Title Pill */}
          <div className="absolute bottom-3 left-3 px-3 py-1 rounded bg-black/60 backdrop-blur-md text-white font-mono text-xs flex items-center gap-2 border border-white/10">
            <span className="font-bold">{activePhoto.title}</span>
            <span className="text-white/40">|</span>
            <span className="text-orange-400">0.08s 렌더링</span>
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
            <span className="text-orange-400 font-bold">Frame 0{currentFrameIndex + 1}</span>
            <span className="text-white/40"> / 08</span>
          </div>
          <button
            onClick={() => setCurrentFrameIndex(0)}
            className="text-white/60 hover:text-white transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ── 8-Frame Photo Sequence Strip (Interactive Frame Selector) ── */}
      <div className="hidden space-y-1.5 bg-white dark:bg-slate-800 p-3 rounded-xl border border-slate-200/80 dark:border-slate-700">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#FF4200]" />
            8장 연속 스틸컷 시퀀스 스트립 (클릭 시 해당 프레임 점프)
          </span>
          <span className="text-[#FF4200] font-bold">
            프레임 {currentFrameIndex + 1} 활성화 중
          </span>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
          {PHOTO_SEQUENCE.map((item, idx) => {
            const isSelected = currentFrameIndex === idx;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentFrameIndex(idx)}
                className={cn(
                  "relative aspect-video rounded-md overflow-hidden border transition-all text-left",
                  isSelected
                    ? "border-[#FF4200] ring-2 ring-orange-500/40 scale-105 z-10 shadow-md"
                    : "border-slate-200 dark:border-slate-700 opacity-70 hover:opacity-100"
                )}
              >
                <img src={item.src} alt={item.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/15 group-hover:bg-transparent" />
                <div className="absolute bottom-0.5 right-1 text-[8px] font-mono text-white bg-black/60 px-0.5 rounded">
                  0{idx + 1}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── White Card 3-Deck Telemetry ── */}
      <div className="hidden grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Deck 1: Photo Sequence Multiplexer */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Sequence Multiplexer</span>
            <span className="px-2 py-0.5 rounded bg-orange-500/10 text-[#FF4200] text-[10px] font-bold font-mono">
              8장 연속 컷
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-black text-slate-900 dark:text-white font-mono">
              60fps 비디오 스트림 결속
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            JPG/PNG 원본 해상도를 균일 1080p FHD로 리스케일링 및 YUV420p 색역 매핑
          </p>
        </div>

        {/* Deck 2: Frame Rate & Cadence Engine */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Timelapse Cadence</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold font-mono">
              {currentModeObj.tag}
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-black text-slate-900 dark:text-white font-mono">
              {currentModeObj.fps} FPS 보간
            </span>
            <span className="text-xs text-emerald-600 font-mono font-bold">균일 프레임 간격</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            부드러운 시간 압축으로 별 궤적, 일출, 도심 트래픽 타임랩스 제작 지원
          </p>
        </div>

        {/* Deck 3: WASM FFmpeg Image Sequencer Engine */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">FFMPEG SEQUENCER</span>
            <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-bold font-mono">
              HTTPS 서버 처리
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xs font-bold text-slate-900 dark:text-white font-mono truncate">
              -framerate {currentModeObj.fps} -i img_%02d.jpg -c:v libx264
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