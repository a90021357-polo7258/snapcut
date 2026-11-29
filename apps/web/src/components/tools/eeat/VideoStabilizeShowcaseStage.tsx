import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Zap,
  Sliders,
  CheckCircle2,
  ShieldCheck,
  Target,
  Maximize2,
  Layers,
  Crosshair,
  Activity,
  Split,
  Eye,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';

interface VideoStabilizeShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

// 8개 시네마틱 실사 프레임 썸네일 스트립
const FILM_FRAMES = [
  SAMPLE_VIDEOS.skater,
  SAMPLE_VIDEOS.hiker,
  SAMPLE_VIDEOS.drone,
  SAMPLE_VIDEOS.surfer,
  SAMPLE_VIDEOS.mountain,
  SAMPLE_VIDEOS.city,
  SAMPLE_VIDEOS.ocean,
  SAMPLE_VIDEOS.campfire,
];

interface StabilizeMode {
  id: string;
  label: string;
  tag: string;
  shakeReduction: string;
  cropPercent: string;
  desc: string;
}

const STABILIZE_MODES: StabilizeMode[] = [
  { id: 'gimbal', label: '짐벌 스무스 (추천)', tag: 'Gimbal Smooth', shakeReduction: '강력 떨림 보정', cropPercent: '3% 최소 크롭', desc: '화면 움직임 분석 보정으로 걸어가며 찍은 영상에 최적화' },
  { id: 'tripod', label: '삼각대 고정 (Lock)', tag: 'Tripod Mode', shakeReduction: '고정형 흔들림 억제', cropPercent: '6% 프레임 락', desc: '정지 상태 촬영처럼 카메라 흔들림을 강하게 억제' },
  { id: 'action', label: '액션캠 다이내믹', tag: 'Action Cam', shakeReduction: '동적 진동 필터링', cropPercent: '2% 광각 유지', desc: '역동적인 스포츠의 속도감은 유지하며 거친 진동만 필터링' },
];

export function VideoStabilizeShowcaseStage({ spec }: VideoStabilizeShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedMode, setSelectedMode] = useState<string>('gimbal');
  const [smoothingRadius, setSmoothingRadius] = useState<number>(30); // 10, 30, 60
  const [showVectors, setShowVectors] = useState<boolean>(true);
  const [compareSplit, setCompareSplit] = useState<number>(50); // Split slider 0~100%
  const [isComparing, setIsComparing] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(2.10);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const clipDurationSec = 5.2;

  // 화면 진입 시 스플릿 슬라이더 100% -> 50% 자동 시연
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    setCompareSplit(100);
    setIsPlaying(true);

    const timer = setTimeout(() => {
      setCompareSplit(50);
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

  const currentModeObj = STABILIZE_MODES.find((m) => m.id === selectedMode) || STABILIZE_MODES[0];

  return (
    <div
      ref={containerRef}
      className="relative rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/95 dark:bg-slate-900/95 p-4 sm:p-6 shadow-xl backdrop-blur-xl space-y-6"
    >
      {/* ── Top Header Deck: Title & Quick Badges ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-orange-500/10 dark:bg-orange-500/20 flex items-center justify-center text-[#FF4200]">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                비디오 손떨림 방지 2-Pass 스태빌라이저
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[11px] font-mono font-bold">
                FFmpeg 흔들림 보정
              </span>
            </div>
          </div>
        </div>

        {/* Feature Point Vector Overlay Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowVectors(!showVectors)}
            className={cn(
              "px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-all",
              showVectors
                ? "bg-orange-500/10 border-orange-500/40 text-[#FF4200] shadow-sm"
                : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100"
            )}
          >
            <Crosshair className="w-3.5 h-3.5" />
            <span>모션 추적 벡터 {showVectors ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </div>

      {/* ── Control Bar 1: Stabilization Mode Selection ── */}
      <div className="space-y-2">
        <label className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
          <Target className="w-3.5 h-3.5 text-[#FF4200]" />
          안정화 알고리즘 모드 (Stabilization Engine)
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {STABILIZE_MODES.map((mode) => {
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
                    <motion.span layoutId="stabilizeCheck" className="text-[#FF4200]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </motion.span>
                  )}
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">{mode.shakeReduction}</span>
                  <span className="text-slate-500 dark:text-slate-400">{mode.cropPercent}</span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                  {mode.desc}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Control Bar 2: Smoothing Filter & Comparison Slider Controls ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Smoothing Radius Presets */}
        <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-[#FF4200]" />
              스무딩 반경 필터 (Smoothing Window)
            </label>
            <span className="text-xs font-mono font-bold text-[#FF4200]">
              {smoothingRadius} 프레임
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { val: 10, label: '10 프레임 (가벼움)' },
              { val: 30, label: '30 프레임 (표준)' },
              { val: 60, label: '60 프레임 (울트라)' },
            ].map((item) => (
              <button
                key={item.val}
                onClick={() => setSmoothingRadius(item.val)}
                className={cn(
                  "py-1.5 px-2 rounded-lg border text-xs font-medium text-center transition-all",
                  smoothingRadius === item.val
                    ? "bg-orange-500/10 border-orange-500/40 text-[#FF4200] font-bold shadow-sm"
                    : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Split Comparison Slider Deck */}
        <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
              <Split className="w-3.5 h-3.5 text-[#FF4200]" />
              실시간 전후 분할 비교 슬라이더
            </label>
            <div className="flex items-center gap-2 text-xs font-mono font-bold">
              <span className="text-red-500">흔들림 {100 - compareSplit}%</span>
              <span className="text-slate-400">|</span>
              <span className="text-emerald-500">안정화 {compareSplit}%</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-mono text-slate-500">원본 (좌)</span>
            <input
              type="range"
              min="0"
              max="100"
              value={compareSplit}
              onChange={(e) => setCompareSplit(Number(e.target.value))}
              className="flex-1 accent-[#FF4200] cursor-pointer"
            />
            <span className="text-[11px] font-mono text-emerald-600 font-bold">보정 (우)</span>
          </div>
        </div>
      </div>

      {/* ── Main Showcase Viewport: Split-Screen Shaky vs Stabilized Stage ── */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-300/80 dark:border-slate-800 bg-slate-900/95 shadow-2xl p-4 sm:p-6 flex items-center justify-center min-h-[380px]">
        <div className="relative w-full max-w-4xl aspect-video rounded-xl overflow-hidden shadow-2xl border border-white/20 select-none">
          {/* Base Video: Right Stabilized Side (Smooth Glide) */}
          <div className="absolute inset-0 w-full h-full overflow-hidden">
            <img
              src={SAMPLE_VIDEOS.skater}
              alt="Gimbal Stabilized Smooth Stream"
              className="w-full h-full object-cover scale-[1.03]"
            />
            {/* Stabilized Badge on Right */}
            <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-emerald-500/85 backdrop-blur-md text-white font-mono text-[11px] flex items-center gap-1.5 shadow-lg">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>짐벌 스태빌라이저 보정본</span>
            </div>
          </div>

          {/* Left Shaky Video Overlay Layer (Clipped by compareSplit %) */}
          <div
            className="absolute inset-0 h-full overflow-hidden border-r-2 border-white shadow-2xl"
            style={{ width: `${compareSplit}%` }}
          >
            {/* Shaky Simulation Container (Using CSS vibration animation) */}
            <div className="w-[100vw] max-w-4xl h-full relative overflow-hidden animate-pulse">
              <img
                src={SAMPLE_VIDEOS.skater}
                alt="Handheld Shaky Raw Video"
                className="w-full h-full object-cover"
                style={{
                  transform: isPlaying ? 'translate(2px, -3px) rotate(0.4deg)' : 'none',
                  transition: 'transform 0.08s ease-in-out',
                }}
              />
              <div className="absolute inset-0 bg-red-950/15 pointer-events-none" />
            </div>

            {/* Shaky Badge on Left */}
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-red-600/85 backdrop-blur-md text-white font-mono text-[11px] flex items-center gap-1.5 shadow-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
              <span>거친 손떨림 원본</span>
            </div>
          </div>

          {/* Split Divider Handle */}
          <div
            className="absolute top-0 bottom-0 pointer-events-none flex items-center justify-center"
            style={{ left: `calc(${compareSplit}% - 12px)` }}
          >
            <div className="w-6 h-6 rounded-full bg-white shadow-xl border border-black/20 flex items-center justify-center text-slate-800 text-[10px]">
              ◀▶
            </div>
          </div>

          {/* Motion Vector Feature Points HUD (Interactive Tracking Dots) */}
          <AnimatePresence>
            {showVectors && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 pointer-events-none"
              >
                {/* 6 Tracking Reticles */}
                {[
                  { top: '25%', left: '20%' },
                  { top: '30%', left: '70%' },
                  { top: '65%', left: '35%' },
                  { top: '60%', left: '80%' },
                  { top: '45%', left: '50%' },
                  { top: '75%', left: '60%' },
                ].map((pos, idx) => (
                  <div
                    key={idx}
                    className="absolute w-5 h-5 -translate-x-1/2 -translate-y-1/2"
                    style={{ top: pos.top, left: pos.left }}
                  >
                    <div className="w-full h-full rounded border border-emerald-400/80 bg-emerald-500/15 animate-ping opacity-75" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="w-1 h-1 rounded-full bg-emerald-400" />
                    </div>
                  </div>
                ))}
                <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-emerald-400 font-mono text-[10px] flex items-center gap-1">
                  <span>1,240개 광학 모션 벡터 락온</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Video Spec Tag */}
          <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-white/80 font-mono text-[10px] flex items-center gap-1.5">
            <span>모드: {currentModeObj.label}</span>
            <span className="text-orange-400 font-bold">| {currentModeObj.shakeReduction}</span>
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
            8프레임 6축 자이로 안정화 타임라인 스트립
          </span>
          <span className="text-slate-400">
            부드러운 프레임 흔들림 보정
          </span>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
          {FILM_FRAMES.map((frame, idx) => (
            <div
              key={idx}
              className="relative aspect-video rounded-md overflow-hidden border border-slate-200 dark:border-slate-700 group hover:border-[#FF4200] transition-colors"
            >
              <img src={frame} alt={`Frame ${idx + 1}`} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/15 group-hover:bg-transparent transition-colors" />
              <div className="absolute bottom-0.5 right-1 text-[9px] font-mono text-white bg-black/60 px-1 rounded">
                00:0{idx}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── White Card 3-Deck Telemetry ── */}
      <div className="hidden grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Deck 1: Motion Tracking Matrix */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">2-Pass Tracking</span>
            <span className="px-2 py-0.5 rounded bg-orange-500/10 text-[#FF4200] text-[10px] font-bold font-mono">
              1차 모션 추적
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-black text-slate-900 dark:text-white font-mono">
              1,240 Vector Points
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            초당 60회 프레임 간 광학 궤적 분석 및 진동 방향 픽셀 단위 분리
          </p>
        </div>

        {/* Deck 2: Shake Reduction Performance */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Shake Reduction</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold font-mono">
              {currentModeObj.shakeReduction}
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-black text-slate-900 dark:text-white font-mono">
              0.04° 미세 롤링 보정
            </span>
            <span className="text-xs text-emerald-600 font-mono font-bold">{currentModeObj.cropPercent}</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            불필요한 화면 확대(Zoom)를 최소화하여 4K 원본 화각과 선명도를 최대한 유지
          </p>
        </div>

        {/* Deck 3: WASM FFmpeg vidstab Engine */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">FFmpeg VidStab Engine</span>
            <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-bold font-mono">
              2-PASS STAB
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xs font-bold text-slate-900 dark:text-white font-mono truncate">
              vidstabdetect ➔ vidstabtransform
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            HTTPS 암호화 전송 · 약 1시간 후 자동 삭제
          </p>
        </div>
      </div>
    </div>
  );
}