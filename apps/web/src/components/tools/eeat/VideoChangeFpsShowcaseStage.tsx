import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Film,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Zap,
  Activity,
  Layers,
  CheckCircle2,
  Clock,
  Sliders,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';

interface VideoChangeFpsShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

// 8개 시네마틱 실사 프레임 썸네일 스트립 (하단 정적 타임라인 트랙용)
const FILM_FRAMES = [
  SAMPLE_VIDEOS.skater,
  SAMPLE_VIDEOS.drone,
  SAMPLE_VIDEOS.city,
  SAMPLE_VIDEOS.mountain,
  SAMPLE_VIDEOS.hiker,
  SAMPLE_VIDEOS.ocean,
  SAMPLE_VIDEOS.campfire,
  SAMPLE_VIDEOS.surfer,
];

const FPS_PRESETS = [
  { fps: 24, label: '24 FPS 시네마틱', tag: 'Cinematic Film', desc: '영화관 필름 감성의 자연스러운 모션 블러' },
  { fps: 30, label: '30 FPS 웹 표준', tag: 'Web Standard', desc: '유튜브 및 소셜 미디어 표준 밸런스' },
  { fps: 60, label: '60 FPS 스무스', tag: 'Butter Smooth', desc: '스포츠/액션 고주기 부드러운 모션' },
  { fps: 120, label: '120 FPS 울트라', tag: 'Ultra High', desc: 'AI 프레임 보간 기반 슈퍼 슬로우 대응' },
];

export function VideoChangeFpsShowcaseStage({ spec }: VideoChangeFpsShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedFps, setSelectedFps] = useState<number>(24);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(2.40);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const totalDuration = 10.0; // 10초 쇼케이스 클립

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 수렴 시연 후 사용자 인터랙션 인계
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    // 1단계: 60fps 고주기 모드에서 시작
    setSelectedFps(60);
    setIsPlaying(true);

    // 2단계: 0.5초 후 24fps 시네마틱으로 전환 시연
    const timer1 = setTimeout(() => {
      setSelectedFps(24);
    }, 500);

    // 3단계: 자동 시연 종료 후 사용자 자유 조작 인계
    const timer2 = setTimeout(() => {
      setSelectedFps(24);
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

  // 실시간 재생 애니메이션 루프: 실제 1배속 자연스러운 시간 속도로 10초 루프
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
        const next = prev + delta;
        return next >= totalDuration ? 0 : next;
      });

      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, totalDuration]);

  const activePresetInfo = FPS_PRESETS.find((p) => p.fps === selectedFps) || FPS_PRESETS[0];

  // 초 단위를 '00:SS.ms' 형식으로 변환
  const formatTimecode = (sec: number) => {
    const s = Math.floor(sec);
    const ms = Math.floor((sec % 1) * 100);
    return `00:${s.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
  };

  // 현재 시간(10초)에 맞춘 8개 프레임 중 활성 썸네일 (약 1.25초마다 부드럽게 1칸 이동)
  const currentFrameHighlightIndex = Math.min(
    FILM_FRAMES.length - 1,
    Math.floor((currentTimeSec / totalDuration) * FILM_FRAMES.length)
  );

  // 1초 단위 내의 현재 프레임 번호 계산 (자연스러운 카운터)
  const currentSecondFraction = currentTimeSec % 1;
  const currentFrameInSec = Math.min(selectedFps, Math.floor(currentSecondFraction * selectedFps) + 1);

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-slate-50/95 dark:bg-slate-900/95 p-4 sm:p-6 md:p-8 space-y-6 select-none overflow-hidden"
    >
      {/* ── 1. Top Telemetry & Precision Hub (화이트 카드 덱) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-3.5 h-3.5 rounded-full bg-cyan-500 animate-pulse shadow-[0_0_12px_rgba(6,182,212,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">
                시네마틱 프레임레이트(FPS) 리샘플링 엔진
              </span>
              <span className="px-2 py-0.5 rounded-md bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-800/60 font-mono text-[10px] font-bold">
                FFMPEG PTS SYNC
              </span>
            </div>
            </div>
        </div>

        {/* 퀵 프리셋 버튼군 */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {FPS_PRESETS.map((preset) => (
            <button
              key={preset.fps}
              type="button"
              onClick={() => {
                autoSweepTriggeredRef.current = true;
                setSelectedFps(preset.fps);
              }}
              className={cn(
                "px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer",
                selectedFps === preset.fps
                  ? "bg-cyan-600 text-white shadow-sm"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              )}
            >
              {preset.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setSelectedFps(24);
              setCurrentTimeSec(0);
            }}
            className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all cursor-pointer"
            title="기본 24 FPS 리셋"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ── 2. Cinematic Video Viewport with HUD (단일 고화질 실사 비디오 안정 렌더링) ── */}
      <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden bg-slate-950 border border-slate-200/80 dark:border-white/10 shadow-xl group aspect-video sm:h-[380px] md:h-[440px] flex items-center justify-center">
        {/* 안정된 단일 고화질 액션 비디오 (스케이트보더 트릭 실사) */}
        <img
          src={SAMPLE_VIDEOS.skater}
          alt="Original Skater Video Frame"
          className="w-full h-full object-cover transition-all duration-300"
          style={{
            // 24fps 시네마틱 모션 블러 효과 시뮬레이션
            filter:
              selectedFps === 24
                ? 'blur(0.4px) contrast(1.05) saturate(1.1)'
                : selectedFps === 30
                ? 'contrast(1.02)'
                : 'contrast(1.06) brightness(1.02)',
          }}
        />

        {/* HUD 그라데이션 오버레이 */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/60 pointer-events-none" />

        {/* 24 FPS 시네마틱 모드일 때의 영화관 레터박스 & 감성 틴트 */}
        {selectedFps === 24 && (
          <div className="absolute inset-0 pointer-events-none border-y-12 sm:border-y-16 border-black/80 transition-all duration-300" />
        )}

        {/* ── Top HUD Badges ── */}
        <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-white font-mono text-xs flex items-center gap-2 shadow-lg">
              <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-red-500 animate-pulse' : 'bg-slate-400'}`} />
              <span className="font-bold tracking-wider">{formatTimecode(currentTimeSec)}</span>
              <span className="text-white/40">/</span>
              <span className="text-white/60">00:10.00</span>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-cyan-400 font-mono text-xs shadow-lg">
              <Activity className="w-3.5 h-3.5 text-cyan-400" />
              <span className="font-bold">1080P FHD · {selectedFps} FPS</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-xl bg-cyan-500 text-white font-mono text-xs font-black shadow-lg flex items-center gap-1.5">
              <Film className="w-3.5 h-3.5" />
              {activePresetInfo.tag.toUpperCase()}
            </span>
          </div>
        </div>

        {/* ── Center Shutter Play/Pause Button ── */}
        <button
          type="button"
          onClick={() => setIsPlaying(!isPlaying)}
          className="relative z-10 w-16 h-16 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center shadow-2xl backdrop-blur-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1 text-cyan-400" />}
        </button>

        {/* ── Bottom HUD Footer ── */}
        <div className="absolute bottom-4 inset-x-4 flex items-center justify-between text-xs font-mono text-white/80 z-10">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-cyan-300 font-bold">
              FRAME: {currentFrameInSec} / {selectedFps} F (1 SEC)
            </span>
            <span className="hidden sm:inline-block text-white/60">
              FRAME INTERVAL: {(1000 / selectedFps).toFixed(1)}ms
            </span>
          </div>

          <div className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-white/90 font-bold">
            FFmpeg 프레임 레이트 리샘플링
          </div>
        </div>
      </div>

      {/* ── 3. Filmstrip Timeline Bar (실제 8프레임 시네마틱 썸네일 스트립) ── */}
      <div className="hidden space-y-2 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-700 dark:text-slate-300">
              1초 프레임 버퍼 시퀀스 ({selectedFps} FRAMES/SEC)
            </span>
            <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-cyan-600 dark:text-cyan-400">
              PTS STEP: {(1 / selectedFps).toFixed(4)}s
            </span>
          </div>
          <span className="text-cyan-600 dark:text-cyan-400 font-bold">
            CURRENT TIME: {formatTimecode(currentTimeSec)}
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
                  <div className="absolute inset-0 border-2 border-cyan-400 bg-cyan-400/15 shadow-inner" />
                )}
                <div className="absolute bottom-1 right-1 px-1 rounded bg-black/70 text-[9px] font-mono text-white/80">
                  #0{idx + 1}
                </div>
              </div>
            );
          })}

          {/* 실시간 타임라인 룰러 틱 마크 */}
          <div className="absolute inset-0 flex justify-between items-center pointer-events-none px-2 opacity-30">
            {Array.from({ length: 24 }).map((_, i) => (
              <div key={i} className={`w-px bg-white ${i % 4 === 0 ? 'h-4' : 'h-2'}`} />
            ))}
          </div>

          {/* 재생 헤드 스위퍼 (10초 동안 자연스럽게 1회 스위핑) */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-cyan-400 shadow-[0_0_12px_rgba(6,182,212,1)] z-20 pointer-events-none transition-all duration-75"
            style={{ left: `${(currentTimeSec / totalDuration) * 100}%` }}
          >
            <div className="absolute -top-1.5 -left-1.5 w-4 h-4 rounded-full bg-cyan-400 border-2 border-white shadow-md" />
          </div>
        </div>

        {/* 안내 가이드 텍스트 */}
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-1">
          <span>⚡ 비디오 프레임에 맞춰 PTS 타임베이스를 실시간으로 재구성합니다.</span>
          <span className="text-cyan-600 dark:text-cyan-400 font-bold">{activePresetInfo.desc}</span>
        </div>
      </div>

      {/* ── 4. 3-Deck Precision Telemetry (정갈한 화이트 카드 덱 3종) ── */}
      <div className="hidden grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
            <Film className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
            <span>TARGET FRAMERATE</span>
          </div>
          <div className="text-xl sm:text-2xl font-black font-mono text-slate-900 dark:text-white">
            {selectedFps} FPS <span className="text-xs font-normal text-slate-400">({(1000 / selectedFps).toFixed(1)}ms)</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {activePresetInfo.tag}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
            <Layers className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>FRAME RATIO (60FPS BASE)</span>
          </div>
          <div className="text-xl sm:text-2xl font-black font-mono text-slate-900 dark:text-white">
            {selectedFps < 60
              ? `-${Math.round((1 - selectedFps / 60) * 100)}% 절감`
              : `+${Math.round((selectedFps / 60 - 1) * 100)}% 증강`}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            타임베이스 리샘플링 비트레이트 최적화
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>AUDIO LIP-SYNC</span>
          </div>
          <div className="text-xl sm:text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400">
            PTS Synced
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            FFmpeg 타임스탬프 동기화
          </p>
        </div>
      </div>
    </div>
  );
}