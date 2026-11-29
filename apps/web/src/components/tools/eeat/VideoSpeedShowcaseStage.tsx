import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FastForward,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Zap,
  Gauge,
  Music,
  Layers,
  CheckCircle2,
  Clock,
  Sliders,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';

interface VideoSpeedShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

// 8개 시네마틱 실사 프레임 썸네일 스트립 (도심 타임랩스 실사 에셋)
const FILM_FRAMES = [
  SAMPLE_VIDEOS.city,
  SAMPLE_VIDEOS.skater,
  SAMPLE_VIDEOS.drone,
  SAMPLE_VIDEOS.mountain,
  SAMPLE_VIDEOS.hiker,
  SAMPLE_VIDEOS.ocean,
  SAMPLE_VIDEOS.campfire,
  SAMPLE_VIDEOS.surfer,
];

const SPEED_PRESETS = [
  { factor: 0.25, label: '0.25x 초슬로우', tag: 'Super Slow', desc: '초고속 슬로우모션 디테일 분석' },
  { factor: 0.5, label: '0.5x 슬로우', tag: 'Cinematic Slow', desc: '드라마틱 감성 슬로우' },
  { factor: 1.0, label: '1.0x 표준', tag: 'Normal 1.0x', desc: '원본 1:1 표준 재생 속도' },
  { factor: 1.5, label: '1.5x 효율배속', tag: 'Brisk 1.5x', desc: '강의/유튜브 고효율 시청' },
  { factor: 2.0, label: '2.0x 타임랩스', tag: 'Hyper 2.0x', desc: '브이로그 고속 타임랩스' },
];

export function VideoSpeedShowcaseStage({ spec }: VideoSpeedShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedSpeed, setSelectedSpeed] = useState<number>(2.0);
  const [keepPitch, setKeepPitch] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(2.40);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const originalDurationSec = 14.8;
  const targetDurationSec = (originalDurationSec / selectedSpeed).toFixed(1);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 수렴 시연 후 사용자 인터랙션 인계
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    // 1단계: 1.0x 표준에서 시작
    setSelectedSpeed(1.0);
    setIsPlaying(true);

    // 2단계: 0.5초 후 2.0x 타임랩스로 가속 시연
    const timer1 = setTimeout(() => {
      setSelectedSpeed(2.0);
    }, 500);

    // 3단계: 자동 시연 종료 후 사용자 자유 조작 인계
    const timer2 = setTimeout(() => {
      setSelectedSpeed(2.0);
    }, 1200);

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

  // 실시간 재생 애니메이션 루프: 선택된 배속(selectedSpeed)에 비례하여 타임라인 스위핑
  useEffect(() => {
    if (!isPlaying) {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      return;
    }

    lastTimeRef.current = performance.now();

    const loop = (now: number) => {
      const delta = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      setCurrentTimeSec((prev) => {
        const next = prev + delta * selectedSpeed;
        return next >= originalDurationSec ? 0 : next;
      });

      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, selectedSpeed, originalDurationSec]);

  const activePresetInfo = SPEED_PRESETS.find((p) => p.factor === selectedSpeed) || SPEED_PRESETS[2];

  // 초 단위를 '00:SS.ms' 형식으로 변환
  const formatTimecode = (sec: number) => {
    const s = Math.floor(sec);
    const ms = Math.floor((sec % 1) * 100);
    return `00:${s.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
  };

  const progressPercent = (currentTimeSec / originalDurationSec) * 100;

  // 현재 시간에 맞춘 8개 프레임 중 활성 썸네일
  const currentFrameHighlightIndex = Math.min(
    FILM_FRAMES.length - 1,
    Math.floor((currentTimeSec / originalDurationSec) * FILM_FRAMES.length)
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-slate-50/95 dark:bg-slate-900/95 p-4 sm:p-6 md:p-8 space-y-6 select-none overflow-hidden"
    >
      {/* ── 1. Top Telemetry & Precision Hub (화이트 카드 덱) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-3.5 h-3.5 rounded-full bg-amber-500 animate-pulse shadow-[0_0_12px_rgba(245,158,11,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">
                0.25x~16x 가변 배속 및 피치 보존 엔진
              </span>
              <span className="px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/60 font-mono text-[10px] font-bold">
                WSOLA PITCH-LOCK
              </span>
            </div>
            </div>
        </div>

        {/* 퀵 프리셋 버튼군 및 피치 락 토글 */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {SPEED_PRESETS.map((preset) => (
            <button
              key={preset.factor}
              type="button"
              onClick={() => {
                autoSweepTriggeredRef.current = true;
                setSelectedSpeed(preset.factor);
              }}
              className={cn(
                "px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer",
                selectedSpeed === preset.factor
                  ? "bg-amber-500 text-white shadow-sm"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              )}
            >
              {preset.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setKeepPitch(!keepPitch)}
            className={cn(
              "px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1",
              keepPitch
                ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800"
                : "bg-slate-100 dark:bg-slate-800 text-slate-500"
            )}
            title="음정 보존(Pitch Lock) 토글"
          >
            <Music className="w-3.5 h-3.5" />
            <span>{keepPitch ? '음정보존 ON' : '음정변형'}</span>
          </button>
        </div>
      </div>

      {/* ── 2. Cinematic Video Viewport with HUD (단일 고화질 실사 비디오) ── */}
      <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden bg-slate-950 border border-slate-200/80 dark:border-white/10 shadow-xl group aspect-video sm:h-[380px] md:h-[440px] flex items-center justify-center">
        {/* 안정된 단일 고화질 비디오 (도심 타임랩스 실사) */}
        <img
          src={SAMPLE_VIDEOS.city}
          alt="Original City Timelapse Frame"
          className="w-full h-full object-cover transition-all duration-300"
          style={{
            filter: selectedSpeed > 1 ? 'contrast(1.08) brightness(1.02)' : 'contrast(1.02)',
          }}
        />

        {/* HUD 그라데이션 오버레이 */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/60 pointer-events-none" />

        {/* ── Top HUD Badges ── */}
        <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-white font-mono text-xs flex items-center gap-2 shadow-lg">
              <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-amber-400 animate-pulse' : 'bg-slate-400'}`} />
              <span className="font-bold tracking-wider">{formatTimecode(currentTimeSec)}</span>
              <span className="text-white/40">/</span>
              <span className="text-white/60">00:14.80</span>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-amber-400 font-mono text-xs shadow-lg">
              <Gauge className="w-3.5 h-3.5" />
              <span className="font-bold">SPEED: {selectedSpeed}x ({activePresetInfo.tag})</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-xl bg-amber-500 text-white font-mono text-xs font-black shadow-lg flex items-center gap-1.5">
              <FastForward className="w-3.5 h-3.5" />
              {selectedSpeed}X PLAYBACK
            </span>
          </div>
        </div>

        {/* ── Center Shutter Play/Pause Button ── */}
        <button
          type="button"
          onClick={() => setIsPlaying(!isPlaying)}
          className="relative z-10 w-16 h-16 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center shadow-2xl backdrop-blur-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1 text-amber-400" />}
        </button>

        {/* ── Bottom HUD Footer ── */}
        <div className="absolute bottom-4 inset-x-4 flex items-center justify-between text-xs font-mono text-white/80 z-10">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-amber-300 font-bold">
              ESTIMATED RUNTIME: {targetDurationSec}초 (기존 {originalDurationSec}s)
            </span>
            <span className="hidden sm:inline-block text-white/60">
              AUDIO: {keepPitch ? 'WSOLA Pitch Lock (보존)' : 'Variable Drift'}
            </span>
          </div>

          <div className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-white/90 font-bold">
            FFmpeg PTS 리매핑 배속
          </div>
        </div>
      </div>

      {/* ── 3. Filmstrip Timeline Bar (실제 8프레임 시네마틱 썸네일 스트립) ── */}
      <div className="hidden space-y-2 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-700 dark:text-slate-300">
              가감속 타임라인 트랙 ({selectedSpeed}x ACCELERATION)
            </span>
            <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-amber-600 dark:text-amber-400">
              {selectedSpeed > 1 ? `+${Math.round((selectedSpeed - 1) * 100)}% 속도 향상` : `${Math.round((1 - selectedSpeed) * 100)}% 슬로우`}
            </span>
          </div>
          <span className="text-amber-600 dark:text-amber-400 font-bold">
            CURRENT: {formatTimecode(currentTimeSec)} / 00:14.80
          </span>
        </div>

        {/* 8-Frame Filmstrip Thumbnails Layer (안정적인 정적 필름 롤) */}
        <div className="relative w-full h-16 sm:h-20 rounded-xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-slate-800 flex">
          {FILM_FRAMES.map((src, idx) => {
            const isThumbActive = idx === currentFrameHighlightIndex;
            return (
              <div key={idx} className="relative flex-1 h-full overflow-hidden border-r border-black/40 group/thumb">
                <img
                  src={src}
                  alt={`Frame ${idx + 1}`}
                  className={cn(
                    "w-full h-full object-cover transition-opacity duration-300",
                    isThumbActive ? "opacity-100 brightness-110" : "opacity-60 brightness-75"
                  )}
                />
                {isThumbActive && (
                  <div className="absolute inset-0 border-2 border-amber-400 bg-amber-400/15 shadow-inner" />
                )}
                <div className="absolute bottom-1 right-1 px-1 rounded bg-black/70 text-[9px] font-mono text-white/80">
                  #0{idx + 1}
                </div>
              </div>
            );
          })}

          {/* 재생 헤드 스위퍼 */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-amber-400 shadow-[0_0_12px_rgba(245,158,11,1)] z-20 pointer-events-none transition-all duration-75"
            style={{ left: `${progressPercent}%` }}
          >
            <div className="absolute -top-1.5 -left-1.5 w-4 h-4 rounded-full bg-amber-400 border-2 border-white shadow-md" />
          </div>
        </div>

        {/* 안내 가이드 텍스트 */}
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-1">
          <span>⚡ FFmpeg atempo와 setpts 필터로 비디오와 오디오 싱크 밀림을 최소화합니다.</span>
          <span className="text-amber-600 dark:text-amber-400 font-bold">{activePresetInfo.desc}</span>
        </div>
      </div>

      {/* ── 4. 3-Deck Precision Telemetry (정갈한 화이트 카드 덱 3종) ── */}
      <div className="hidden grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
            <Gauge className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>SPEED FACTOR</span>
          </div>
          <div className="text-xl sm:text-2xl font-black font-mono text-slate-900 dark:text-white">
            {selectedSpeed}x Speed
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {activePresetInfo.tag} 가변 배속
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
            <FastForward className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>ESTIMATED RUNTIME</span>
          </div>
          <div className="text-xl sm:text-2xl font-black font-mono text-slate-900 dark:text-white">
            {targetDurationSec}초 <span className="text-xs font-normal text-slate-400">(기존 {originalDurationSec}s)</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            비디오 클립 최종 러닝타임
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
            <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>AUDIO PITCH STATUS</span>
          </div>
          <div className="text-xl sm:text-2xl font-black font-mono text-blue-600 dark:text-blue-400">
            {keepPitch ? 'WSOLA Lock' : 'Variable Drift'}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {keepPitch ? '음성 피치 왜곡 0% 본래 음조 유지' : '가변 칩멍크 사운드'}
          </p>
        </div>
      </div>
    </div>
  );
}