import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Rewind,
  FastForward,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Zap,
  Volume2,
  VolumeX,
  Layers,
  CheckCircle2,
  ArrowLeftRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';

interface VideoReverseShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

// 8개 시네마틱 실사 프레임 썸네일 스트립 (하단 정적 타임라인 트랙용)
const FILM_FRAMES = [
  SAMPLE_VIDEOS.surfer,
  SAMPLE_VIDEOS.skater,
  SAMPLE_VIDEOS.drone,
  SAMPLE_VIDEOS.city,
  SAMPLE_VIDEOS.mountain,
  SAMPLE_VIDEOS.hiker,
  SAMPLE_VIDEOS.ocean,
  SAMPLE_VIDEOS.campfire,
];

export function VideoReverseShowcaseStage({ spec }: VideoReverseShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [direction, setDirection] = useState<'reverse' | 'forward'>('reverse');
  const [reverseAudio, setReverseAudio] = useState<'mute' | 'reverse'>('mute');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(7.20);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const durationSec = 8.4;

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 수렴 시연 후 사용자 인터랙션 인계
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    // 1단계: 정방향에서 시작
    setDirection('forward');
    setCurrentTimeSec(1.2);
    setIsPlaying(true);

    // 2단계: 0.5초 후 역재생(Reverse) 모드로 자동 전환 락온
    const timer1 = setTimeout(() => {
      setDirection('reverse');
      setCurrentTimeSec(7.2);
    }, 500);

    // 3단계: 자동 시연 종료 후 사용자 자유 조작 인계
    const timer2 = setTimeout(() => {
      setDirection('reverse');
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

  // 실시간 재생 애니메이션 루프: 실제 1배속 자연스러운 시간 속도
  // 역방향일 때는 끝(8.4s) ➔ 처음(0.0s)으로 감소, 정방향일 때는 0.0s ➔ 8.4s로 증가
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
        if (direction === 'reverse') {
          const next = prev - delta;
          return next <= 0.1 ? durationSec : next;
        } else {
          const next = prev + delta;
          return next >= durationSec - 0.1 ? 0 : next;
        }
      });

      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, direction, durationSec]);

  // 초 단위를 '00:SS.ms' 형식으로 변환
  const formatTimecode = (sec: number) => {
    const s = Math.floor(sec);
    const ms = Math.floor((sec % 1) * 100);
    return `00:${s.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
  };

  const progressPercent = (currentTimeSec / durationSec) * 100;

  // 현재 시간에 맞춘 8개 프레임 중 활성 썸네일 (약 1.05초마다 부드럽게 1칸 이동)
  const currentFrameHighlightIndex = Math.min(
    FILM_FRAMES.length - 1,
    Math.floor((currentTimeSec / durationSec) * FILM_FRAMES.length)
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-slate-50/95 dark:bg-slate-900/95 p-4 sm:p-6 md:p-8 space-y-6 select-none overflow-hidden"
    >
      {/* ── 1. Top Telemetry & Precision Hub (화이트 카드 덱) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-3.5 h-3.5 rounded-full bg-purple-500 animate-pulse shadow-[0_0_12px_rgba(168,85,247,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">
                0.01초 단위 타임라인 역방향 리버스 엔진
              </span>
              <span className="px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-400 border border-purple-200 dark:border-purple-800/60 font-mono text-[10px] font-bold">
                REVERSE PTS ENGINE
              </span>
            </div>
            </div>
        </div>

        {/* 퀵 방향 전환 및 오디오 토글 버튼군 */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => {
              autoSweepTriggeredRef.current = true;
              setDirection('reverse');
            }}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5",
              direction === 'reverse'
                ? "bg-purple-600 text-white shadow-sm"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
            )}
          >
            <Rewind className="w-3.5 h-3.5" />
            <span>역재생 (Reverse)</span>
          </button>
          <button
            type="button"
            onClick={() => {
              autoSweepTriggeredRef.current = true;
              setDirection('forward');
            }}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5",
              direction === 'forward'
                ? "bg-purple-600 text-white shadow-sm"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
            )}
          >
            <FastForward className="w-3.5 h-3.5" />
            <span>정방향 (Normal)</span>
          </button>
          <button
            type="button"
            onClick={() => setReverseAudio(reverseAudio === 'mute' ? 'reverse' : 'mute')}
            className="px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all cursor-pointer text-xs font-mono font-bold flex items-center gap-1"
            title="오디오 처리 옵션"
          >
            {reverseAudio === 'mute' ? <VolumeX className="w-3.5 h-3.5 text-purple-600" /> : <Volume2 className="w-3.5 h-3.5 text-pink-500" />}
            <span>{reverseAudio === 'mute' ? '소음 음소거' : '소리도 역재생'}</span>
          </button>
        </div>
      </div>

      {/* ── 2. Cinematic Video Viewport with HUD (단일 고화질 실사 비디오 안정 렌더링) ── */}
      <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden bg-slate-950 border border-slate-200/80 dark:border-white/10 shadow-xl group aspect-video sm:h-[380px] md:h-[440px] flex items-center justify-center">
        {/* 안정된 단일 고화질 액션 비디오 (서핑 파도 실사) */}
        <img
          src={SAMPLE_VIDEOS.surfer}
          alt="Original Surfing Video Frame"
          className="w-full h-full object-cover transition-all duration-300"
          style={{
            filter: direction === 'reverse' ? 'contrast(1.06) saturate(1.05)' : 'none',
          }}
        />

        {/* HUD 그라데이션 오버레이 */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/60 pointer-events-none" />

        {/* ── Top HUD Badges ── */}
        <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-white font-mono text-xs flex items-center gap-2 shadow-lg">
              <span className={`w-2 h-2 rounded-full ${direction === 'reverse' ? 'bg-purple-400 animate-ping' : 'bg-green-400'}`} />
              <span className="font-bold tracking-wider">{formatTimecode(currentTimeSec)}</span>
              <span className="text-white/40">/</span>
              <span className="text-white/60">00:08.40</span>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-purple-400 font-mono text-xs shadow-lg">
              <Rewind className="w-3.5 h-3.5" />
              <span className="font-bold">
                {direction === 'reverse' ? '◄ REWINDING 08.40s ➔ 00.00s' : 'FORWARD 00.00s ➔ 08.40s ►'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-xl bg-purple-600 text-white font-mono text-xs font-black shadow-lg flex items-center gap-1.5">
              <Rewind className="w-3.5 h-3.5" />
              {direction === 'reverse' ? 'REVERSE MODE' : 'NORMAL MODE'}
            </span>
          </div>
        </div>

        {/* ── Center Shutter Play/Pause Button ── */}
        <button
          type="button"
          onClick={() => setIsPlaying(!isPlaying)}
          className="relative z-10 w-16 h-16 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center shadow-2xl backdrop-blur-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1 text-purple-400" />}
        </button>

        {/* ── Bottom HUD Footer ── */}
        <div className="absolute bottom-4 inset-x-4 flex items-center justify-between text-xs font-mono text-white/80 z-10">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-purple-300 font-bold">
              POSITION: {Math.round(progressPercent)}%
            </span>
            <span className="hidden sm:inline-block text-white/60">
              AUDIO: {reverseAudio === 'mute' ? 'Auto Muted (소음 차단)' : 'Backmasked (역방향)'}
            </span>
          </div>

          <div className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-white/90 font-bold">
            FFmpeg 서버 역재생 렌더러
          </div>
        </div>
      </div>

      {/* ── 3. Filmstrip Timeline Bar (실제 8프레임 시네마틱 썸네일 스트립) ── */}
      <div className="hidden space-y-2 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-700 dark:text-slate-300">
              역방향 타임라인 트랙 (끝 ➔ 처음으로 역진행)
            </span>
            <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-purple-600 dark:text-purple-400">
              {direction === 'reverse' ? '◄ 100% ➔ 0%' : '► 0% ➔ 100%'}
            </span>
          </div>
          <span className="text-purple-600 dark:text-purple-400 font-bold">
            CURRENT: {formatTimecode(currentTimeSec)} / 00:08.40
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
                  <div className="absolute inset-0 border-2 border-purple-400 bg-purple-400/15 shadow-inner" />
                )}
                <div className="absolute bottom-1 right-1 px-1 rounded bg-black/70 text-[9px] font-mono text-white/80">
                  #0{idx + 1}
                </div>
              </div>
            );
          })}

          {/* 재생 헤드 스위퍼 (8.4초 동안 자연스러운 1배속 이동) */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-purple-400 shadow-[0_0_12px_rgba(168,85,247,1)] z-20 pointer-events-none transition-all duration-75"
            style={{ left: `${progressPercent}%` }}
          >
            <div className="absolute -top-1.5 -left-1.5 w-4 h-4 rounded-full bg-purple-400 border-2 border-white shadow-md" />
          </div>
        </div>

        {/* 안내 가이드 텍스트 */}
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-1">
          <span>⚡ FFmpeg reverse 필터로 프레임을 역배열하여 자연스러운 역재생 영상을 생성합니다.</span>
          <span className="text-purple-600 dark:text-purple-400 font-bold">
            {direction === 'reverse' ? '역재생 활성화됨' : '정방향 재생 중'}
          </span>
        </div>
      </div>

      {/* ── 4. 3-Deck Precision Telemetry (정갈한 화이트 카드 덱 3종) ── */}
      <div className="hidden grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
            <Rewind className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
            <span>TIMELINE DIRECTION</span>
          </div>
          <div className="text-xl sm:text-2xl font-black font-mono text-slate-900 dark:text-white">
            {direction === 'reverse' ? 'Reverse (끝 ➔ 처음)' : 'Forward (처음 ➔ 끝)'}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            타임라인 역방향 렌더링
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
            {reverseAudio === 'mute' ? (
              <VolumeX className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 text-pink-600 dark:text-pink-400" />
            )}
            <span>AUDIO STREAM</span>
          </div>
          <div className="text-xl sm:text-2xl font-black font-mono text-slate-900 dark:text-white">
            {reverseAudio === 'mute' ? 'Auto Muted' : 'Backmasked'}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {reverseAudio === 'mute' ? '소음 완전 차단 무음 처리' : '역방향 사운드 연출'}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>FRAME CACHE STATUS</span>
          </div>
          <div className="text-xl sm:text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400">
            HTTPS · Auto-Delete
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            부드러운 프레임 역배열 재생
          </p>
        </div>
      </div>
    </div>
  );
}