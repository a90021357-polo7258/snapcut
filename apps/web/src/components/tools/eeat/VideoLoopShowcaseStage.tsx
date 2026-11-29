import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Repeat,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Zap,
  Infinity,
  Layers,
  CheckCircle2,
  ArrowLeftRight,
  RefreshCw,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';

interface VideoLoopShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

// 8개 시네마틱 실사 프레임 썸네일 스트립 (하단 정적 타임라인 트랙용)
const FILM_FRAMES = [
  SAMPLE_VIDEOS.city,
  SAMPLE_VIDEOS.mountain,
  SAMPLE_VIDEOS.drone,
  SAMPLE_VIDEOS.hiker,
  SAMPLE_VIDEOS.ocean,
  SAMPLE_VIDEOS.campfire,
  SAMPLE_VIDEOS.skater,
  SAMPLE_VIDEOS.surfer,
];

const LOOP_PRESETS = [
  { count: 2, label: '2회 반복', desc: '짧은 클립 2회 연속 재생' },
  { count: 3, label: '3회 반복', desc: '쇼츠/릴스용 표준 루프' },
  { count: 4, label: '4회 반복', desc: '스마트스토어 상세페이지 배너' },
  { count: 8, label: '8회 반복', desc: '디지털 사이니지 / 전광판' },
];

export function VideoLoopShowcaseStage({ spec }: VideoLoopShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loopCount, setLoopCount] = useState<number>(3);
  const [loopMode, setLoopMode] = useState<'standard' | 'pingpong'>('standard');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentLoopIndex, setCurrentLoopIndex] = useState<number>(1);
  const [clipTimeSec, setClipTimeSec] = useState<number>(1.20);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const baseClipDurationSec = 3.2;
  const totalDurationSec = (baseClipDurationSec * (loopMode === 'pingpong' ? loopCount * 2 : loopCount)).toFixed(1);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 수렴 시연 후 사용자 인터랙션 인계
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    // 1단계: 4회 반복에서 시작
    setLoopCount(4);
    setIsPlaying(true);

    // 2단계: 0.5초 후 3회 표준 루프로 전환 시연
    const timer1 = setTimeout(() => {
      setLoopCount(3);
    }, 500);

    // 3단계: 자동 시연 종료 후 사용자 자유 조작 인계
    const timer2 = setTimeout(() => {
      setLoopCount(3);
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

  // 실시간 1배속 루프 재생 시뮬레이션: 3.2초 클립이 자연스럽게 흐르고 끝나면 다음 루프로 인덱스 증가
  useEffect(() => {
    if (!isPlaying) {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      return;
    }

    lastTimeRef.current = performance.now();

    const loop = (now: number) => {
      const delta = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      setClipTimeSec((prev) => {
        const next = prev + delta;
        if (next >= baseClipDurationSec) {
          setCurrentLoopIndex((idx) => (idx >= loopCount ? 1 : idx + 1));
          return 0;
        }
        return next;
      });

      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, loopCount, baseClipDurationSec]);

  // 초 단위를 '00:SS.ms' 형식으로 변환
  const formatTimecode = (sec: number) => {
    const s = Math.floor(sec);
    const ms = Math.floor((sec % 1) * 100);
    return `00:${s.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
  };

  const segmentProgressPercent = (clipTimeSec / baseClipDurationSec) * 100;
  const overallProgressPercent =
    ((currentLoopIndex - 1 + clipTimeSec / baseClipDurationSec) / loopCount) * 100;

  // 현재 클립 시간에 맞춘 8개 프레임 중 활성 썸네일 (약 0.4초마다 부드럽게 1칸 이동)
  const currentFrameHighlightIndex = Math.min(
    FILM_FRAMES.length - 1,
    Math.floor((clipTimeSec / baseClipDurationSec) * FILM_FRAMES.length)
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-slate-50/95 dark:bg-slate-900/95 p-4 sm:p-6 md:p-8 space-y-6 select-none overflow-hidden"
    >
      {/* ── 1. Top Telemetry & Precision Hub (화이트 카드 덱) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_12px_rgba(16,185,129,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">
                무재인코딩 비디오 반복 결합 엔진
              </span>
              <span className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60 font-mono text-[10px] font-bold">
                STREAM LOOP COPY
              </span>
            </div>
            </div>
        </div>

        {/* 퀵 반복 횟수 및 모드 버튼군 */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {LOOP_PRESETS.map((preset) => (
            <button
              key={preset.count}
              type="button"
              onClick={() => {
                autoSweepTriggeredRef.current = true;
                setLoopCount(preset.count);
                setCurrentLoopIndex(1);
              }}
              className={cn(
                "px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer",
                loopCount === preset.count
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              )}
            >
              {preset.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setLoopMode(loopMode === 'standard' ? 'pingpong' : 'standard')}
            className={cn(
              "px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1",
              loopMode === 'pingpong'
                ? "bg-teal-600 text-white shadow-sm"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
            )}
            title="핑퐁 왕복 모드 토글"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            <span>핑퐁 모드</span>
          </button>
        </div>
      </div>

      {/* ── 2. Cinematic Video Viewport with HUD (단일 고화질 실사 비디오 안정 렌더링) ── */}
      <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden bg-slate-950 border border-slate-200/80 dark:border-white/10 shadow-xl group aspect-video sm:h-[380px] md:h-[440px] flex items-center justify-center">
        {/* 안정된 단일 고화질 루프 비디오 (도심 야경/빌딩 실사) */}
        <img
          src={SAMPLE_VIDEOS.city}
          alt="Original City Loop Video Frame"
          className="w-full h-full object-cover transition-all duration-300"
          style={{
            filter: 'contrast(1.05) saturate(1.06)',
          }}
        />

        {/* HUD 그라데이션 오버레이 */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/60 pointer-events-none" />

        {/* ── Top HUD Badges ── */}
        <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-white font-mono text-xs flex items-center gap-2 shadow-lg">
              <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-emerald-400 animate-ping' : 'bg-slate-400'}`} />
              <span className="font-bold tracking-wider">{formatTimecode(clipTimeSec)}</span>
              <span className="text-white/40">/</span>
              <span className="text-white/60">00:03.20</span>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-emerald-400 font-mono text-xs shadow-lg">
              <Infinity className="w-3.5 h-3.5 animate-pulse" />
              <span className="font-bold">
                REPETITION #{currentLoopIndex} OF {loopCount}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-xl bg-emerald-600 text-white font-mono text-xs font-black shadow-lg flex items-center gap-1.5">
              <Repeat className="w-3.5 h-3.5" />
              {loopMode === 'pingpong' ? 'PING-PONG BOUNCE' : 'STREAM CONCAT'}
            </span>
          </div>
        </div>

        {/* ── Center Shutter Play/Pause Button ── */}
        <button
          type="button"
          onClick={() => setIsPlaying(!isPlaying)}
          className="relative z-10 w-16 h-16 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center shadow-2xl backdrop-blur-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1 text-emerald-400" />}
        </button>

        {/* ── Bottom HUD Footer ── */}
        <div className="absolute bottom-4 inset-x-4 flex items-center justify-between text-xs font-mono text-white/80 z-10">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-emerald-300 font-bold">
              SEGMENT #{currentLoopIndex} ({Math.round(segmentProgressPercent)}%)
            </span>
            <span className="hidden sm:inline-block text-white/60">
              EXPANDED RUNTIME: {totalDurationSec}s
            </span>
          </div>

          <div className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-white/90 font-bold">
            FFmpeg 스트림 루프 처리
          </div>
        </div>
      </div>

      {/* ── 3. Filmstrip Segment Timeline Bar (실제 8프레임 시네마틱 썸네일 스트립) ── */}
      <div className="hidden space-y-3 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-700 dark:text-slate-300">
              세그먼트 결합 타임라인 ({loopCount} REPETITIONS)
            </span>
            <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
              ACTIVE #{currentLoopIndex}
            </span>
          </div>
          <span className="text-emerald-600 dark:text-emerald-400 font-bold">
            총 재생 시간: {totalDurationSec}s (기존 {baseClipDurationSec}s)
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
                  <div className="absolute inset-0 border-2 border-emerald-400 bg-emerald-400/15 shadow-inner" />
                )}
                <div className="absolute bottom-1 right-1 px-1 rounded bg-black/70 text-[9px] font-mono text-white/80">
                  #0{idx + 1}
                </div>
              </div>
            );
          })}

          {/* 재생 헤드 스위퍼 (전체 루프 타임라인을 자연스럽게 스위핑) */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,1)] z-20 pointer-events-none transition-all duration-75"
            style={{ left: `${overallProgressPercent}%` }}
          >
            <div className="absolute -top-1.5 -left-1.5 w-4 h-4 rounded-full bg-emerald-400 border-2 border-white shadow-md" />
          </div>
        </div>

        {/* 세그먼트 블록 바 (3.2초마다 1구간씩 부드럽게 채워짐) */}
        <div className="flex items-center gap-1.5 h-6 bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
          {Array.from({ length: loopCount }).map((_, i) => {
            const isCurrent = i + 1 === currentLoopIndex;
            const isPassed = i + 1 < currentLoopIndex;
            return (
              <div
                key={i}
                className="flex-1 h-full rounded bg-slate-200 dark:bg-slate-700 overflow-hidden relative"
              >
                <div
                  className={`h-full transition-all duration-75 ${
                    isCurrent
                      ? 'bg-emerald-500'
                      : isPassed
                      ? 'bg-emerald-700'
                      : 'bg-transparent'
                  }`}
                  style={{ width: isCurrent ? `${segmentProgressPercent}%` : isPassed ? '100%' : '0%' }}
                />
                <span className="absolute inset-0 flex items-center justify-center text-[9px] font-mono font-bold text-slate-700 dark:text-slate-300 pointer-events-none">
                  #{i + 1}
                </span>
              </div>
            );
          })}
        </div>

        {/* 안내 가이드 텍스트 */}
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-0.5">
          <span>⚡ FFmpeg stream_loop 명령어로 재압축 없이 스트림 복사 방식으로 결합을 수행합니다.</span>
          <span className="text-emerald-600 dark:text-emerald-400 font-bold">
            {loopCount}회 반복 연결 완료
          </span>
        </div>
      </div>

      {/* ── 4. 3-Deck Precision Telemetry (정갈한 화이트 카드 덱 3종) ── */}
      <div className="hidden grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
            <Repeat className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>LOOP MULTIPLIER</span>
          </div>
          <div className="text-xl sm:text-2xl font-black font-mono text-slate-900 dark:text-white">
            {loopCount}X <span className="text-xs font-normal text-slate-400">({loopCount}회 반복 결합)</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {loopMode === 'pingpong' ? '핑퐁 왕복 심리스 루프' : '표준 순차 연결 루프'}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
            <Layers className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            <span>TOTAL DURATION</span>
          </div>
          <div className="text-xl sm:text-2xl font-black font-mono text-slate-900 dark:text-white">
            {totalDurationSec}s
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            원본 {baseClipDurationSec}s ➔ {totalDurationSec}s 확장
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>TRANSITION SEAM</span>
          </div>
          <div className="text-xl sm:text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400">
            Seamless Loop
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            FFmpeg 구간 반복 프레임 연결
          </p>
        </div>
      </div>
    </div>
  );
}