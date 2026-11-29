import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Scissors,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Zap,
  ShieldCheck,
  CheckCircle2,
  Film,
  Clock,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';
import { SnapCutVideoMotionBackground } from './humbleops_anchored/viewers/SnapCutVideoMotionBackground';

interface VideoTrimShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

// 8개 시네마틱 프레임 썸네일 스트립 에셋
const FILM_FRAMES = [
  SAMPLE_VIDEOS.mountain,
  SAMPLE_VIDEOS.drone,
  SAMPLE_VIDEOS.city,
  SAMPLE_VIDEOS.hiker,
  SAMPLE_VIDEOS.ocean,
  SAMPLE_VIDEOS.campfire,
  SAMPLE_VIDEOS.skater,
  SAMPLE_VIDEOS.surfer,
];

// 초 단위를 '00:SS.ms' 형식으로 변환
function formatTimecode(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  const ms = Math.floor((seconds % 1) * 100);
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
}

export function VideoTrimShowcaseStage({ spec }: VideoTrimShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const totalDuration = 30.0; // 30초 샘플 영상
  const [startS, setStartS] = useState(4.2);
  const [endS, setEndS] = useState(18.5);
  const [currentTime, setCurrentTime] = useState(11.45);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activePreset, setActivePreset] = useState<string | null>('custom');
  const [isDragging, setIsDragging] = useState<'start' | 'end' | 'playhead' | null>(null);

  const autoSweepTriggeredRef = useRef(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 수렴 시연
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    // 1단계: 전체 선택 상태에서 시작
    setStartS(0);
    setEndS(30);
    setCurrentTime(0);
    setIsPlaying(false);

    // 2단계: 0.3초 후 4.2s ~ 18.5s로 정밀 락온
    const timer1 = setTimeout(() => {
      setStartS(4.2);
      setEndS(18.5);
      setCurrentTime(4.2);
      setIsPlaying(true);
    }, 400);

    // 3단계: 자동 시연 종료 후 사용자 인터랙션 인계
    const timer2 = setTimeout(() => {
      setIsPlaying(true);
    }, 1400);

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

  // 실시간 재생 애니메이션 루프
  useEffect(() => {
    if (!isPlaying) {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
      return;
    }

    lastTimeRef.current = performance.now();

    const loop = (now: number) => {
      const delta = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      setCurrentTime((prev) => {
        let next = prev + delta;
        // 선택된 구간(startS ~ endS) 내에서 무한 루프
        if (next >= endS) {
          next = startS;
        }
        return next;
      });

      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [isPlaying, startS, endS]);

  // 프리셋 적용 함수
  const applyPreset = (presetName: string, start: number, end: number) => {
    setActivePreset(presetName);
    setStartS(start);
    setEndS(end);
    setCurrentTime(start);
  };

  // 타임라인 포인터 이벤트 (핸들 및 플레이헤드 드래그 조작)
  const handlePointerDown = (type: 'start' | 'end' | 'playhead', e: React.PointerEvent) => {
    e.stopPropagation();
    setIsDragging(type);
    setActivePreset(null);
  };

  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!timelineRef.current) return;
    const rect = timelineRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const ratio = x / rect.width;
    const clickedTime = Math.round(ratio * totalDuration * 100) / 100;
    setCurrentTime(clickedTime);
  };

  useEffect(() => {
    if (!isDragging) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (!timelineRef.current) return;
      const rect = timelineRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
      const ratio = x / rect.width;
      const newTime = Math.max(0, Math.min(totalDuration, Math.round(ratio * totalDuration * 100) / 100));

      if (isDragging === 'start') {
        const validStart = Math.min(newTime, endS - 0.5);
        setStartS(Math.max(0, validStart));
        if (currentTime < validStart) setCurrentTime(validStart);
      } else if (isDragging === 'end') {
        const validEnd = Math.max(newTime, startS + 0.5);
        setEndS(Math.min(totalDuration, validEnd));
        if (currentTime > validEnd) setCurrentTime(validEnd);
      } else if (isDragging === 'playhead') {
        setCurrentTime(newTime);
      }
    };

    const handlePointerUp = () => {
      setIsDragging(null);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [isDragging, startS, endS, currentTime, totalDuration]);

  // 계산된 메트릭
  const duration = Math.max(0.1, endS - startS);
  const originalSizeMB = 48.2;
  const estimatedSizeMB = Math.max(1.2, Math.round((originalSizeMB * (duration / totalDuration)) * 10) / 10);
  const reductionPercent = Math.max(0, Math.round(((originalSizeMB - estimatedSizeMB) / originalSizeMB) * 100));

  const startPercent = (startS / totalDuration) * 100;
  const endPercent = (endS / totalDuration) * 100;
  const currentPercent = (currentTime / totalDuration) * 100;

  // 현재 시간에 따라 활성화할 비디오 썸네일 결정
  const activeFrameIndex = Math.min(
    FILM_FRAMES.length - 1,
    Math.floor((currentTime / totalDuration) * FILM_FRAMES.length)
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-slate-50/95 dark:bg-slate-900/95 p-4 sm:p-6 md:p-8 space-y-6 select-none overflow-hidden"
    >
      {/* ── 1. Top Telemetry & Precision Hub ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-3.5 h-3.5 rounded-full bg-amber-500 animate-pulse shadow-[0_0_12px_rgba(245,158,11,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">
                시작·종료 시간 지정 비디오 구간 자르기 (예시)
              </span>
              <span className="px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/60 font-mono text-[10px] font-bold">
                FAST / PRECISE CUT
              </span>
            </div>
            </div>
        </div>

        {/* 퀵 프리셋 버튼군 */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => applyPreset('shorts', 4.0, 19.0)}
            className={cn(
              "px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer",
              activePreset === 'shorts'
                ? "bg-amber-500 text-white shadow-sm"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
            )}
          >
            15s 숏폼/릴스
          </button>
          <button
            type="button"
            onClick={() => applyPreset('highlight', 10.0, 20.0)}
            className={cn(
              "px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer",
              activePreset === 'highlight'
                ? "bg-amber-500 text-white shadow-sm"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
            )}
          >
            10s 핵심 하이라이트
          </button>
          <button
            type="button"
            onClick={() => applyPreset('intro-cut', 5.0, 30.0)}
            className={cn(
              "px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer",
              activePreset === 'intro-cut'
                ? "bg-amber-500 text-white shadow-sm"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
            )}
          >
            앞 5초 인트로 컷
          </button>
          <button
            type="button"
            onClick={() => applyPreset('full', 0.0, 30.0)}
            className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all cursor-pointer"
            title="전체 복원"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ── 2. Cinematic Video Viewport with HUD ── */}
      <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden bg-slate-950 border border-slate-200/80 dark:border-white/10 shadow-xl group aspect-video sm:h-[380px] md:h-[440px] flex items-center justify-center">
        {/* 🏛️ 스위스 인더스트리얼 비디오 테크니컬 마스터 배경 엔진 상속 */}
        <SnapCutVideoMotionBackground mode="scrubber" className="opacity-35 pointer-events-none" />

        {/* Dynamic Video Frame Layer */}
        <img
          src={FILM_FRAMES[activeFrameIndex]}
          alt="Video Frame Preview"
          className="w-full h-full object-cover transition-opacity duration-150 relative z-10"
        />

        {/* Cinematic Vignette & Exclude Overlay */}
        <div className="absolute inset-0 bg-radial from-transparent via-black/20 to-black/70 pointer-events-none" />

        {/* Current Timecode HUD (Top Left) */}
        <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
          <div className="px-3 py-1.5 rounded-lg bg-black/70 backdrop-blur-md border border-white/15 text-white flex items-center gap-2 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
            <span className="font-mono text-xs font-black tracking-wider text-rose-400">
              {formatTimecode(currentTime)}
            </span>
            <span className="text-white/40 font-mono text-[10px]">/ 00:30.00</span>
          </div>
          <div className="hidden sm:flex px-2.5 py-1.5 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-[11px] font-mono text-emerald-400 font-bold">
            예시: 30초 샘플 영상
          </div>
        </div>

        {/* Selected State Badge (Top Right) */}
        <div className="absolute top-4 right-4 z-20">
          <div className={cn(
            "px-3 py-1.5 rounded-lg backdrop-blur-md border text-xs font-mono font-bold flex items-center gap-1.5 shadow-lg transition-all",
            currentTime >= startS && currentTime <= endS
              ? "bg-amber-500/90 border-amber-400 text-white shadow-amber-500/30"
              : "bg-black/70 border-white/15 text-slate-400"
          )}>
            <Scissors className="w-3.5 h-3.5" />
            <span>
              {currentTime >= startS && currentTime <= endS ? "KEEP (발췌 대상)" : "EXCLUDED (소거 예정)"}
            </span>
          </div>
        </div>

        {/* Center Play/Pause Floating Action Button */}
        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          className="absolute z-20 w-16 h-16 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md border border-white/25 text-white flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 shadow-2xl cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="w-7 h-7 text-amber-400 fill-current" />
          ) : (
            <Play className="w-7 h-7 text-amber-400 fill-current ml-1" />
          )}
        </button>

        {/* Center Bottom HUD Info */}
        <div className="absolute bottom-4 inset-x-4 z-20 flex items-center justify-between pointer-events-none">
          <div className="px-3 py-1.5 rounded-lg bg-black/65 backdrop-blur-md border border-white/15 text-white/90 text-xs font-mono">
            발췌 범위: <strong className="text-amber-400">{formatTimecode(startS)}</strong> ~ <strong className="text-amber-400">{formatTimecode(endS)}</strong> ({duration.toFixed(2)}초)
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-black/65 backdrop-blur-md border border-white/15 text-white/90 text-xs font-mono">
            서버 FFmpeg 구간 추출 (예시)
          </div>
        </div>
      </div>

      {/* ── 3. High-Precision Filmstrip Timeline Engine ── */}
      <div className="hidden space-y-2 p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-sm">
        {/* Time Ruler (눈금자) */}
        <div className="relative h-5 w-full flex justify-between items-end px-1 text-[10px] font-mono text-slate-400 select-none">
          <span>00:00</span>
          <span>00:05</span>
          <span>00:10</span>
          <span>00:15</span>
          <span>00:20</span>
          <span>00:25</span>
          <span>00:30</span>
        </div>

        {/* Main Filmstrip Track */}
        <div
          ref={timelineRef}
          onClick={handleTimelineClick}
          className="relative h-18 sm:h-20 w-full rounded-xl bg-slate-950 overflow-hidden cursor-pointer select-none border border-slate-300 dark:border-slate-700 shadow-inner"
        >
          {/* Top Film Perforation Holes */}
          <div className="absolute top-1 inset-x-0 z-20 flex justify-between px-2 pointer-events-none opacity-40">
            {[...Array(24)].map((_, i) => (
              <span key={i} className="w-1.5 h-1 bg-white/70 rounded-xs shadow-2xs" />
            ))}
          </div>

          {/* Continuous Frames Filmstrip */}
          <div className="absolute inset-0 flex">
            {FILM_FRAMES.map((src, i) => (
              <div key={i} className="flex-1 h-full relative overflow-hidden border-r border-black/40">
                <img
                  src={src}
                  alt={`Frame ${i}`}
                  className="w-full h-full object-cover filter saturate-90 brightness-95"
                />
              </div>
            ))}
          </div>

          {/* Bottom Film Perforation Holes */}
          <div className="absolute bottom-1 inset-x-0 z-20 flex justify-between px-2 pointer-events-none opacity-40">
            {[...Array(24)].map((_, i) => (
              <span key={i} className="w-1.5 h-1 bg-white/70 rounded-xs shadow-2xs" />
            ))}
          </div>

          {/* ── Left Excluded Mask (Dimmed Out Strip) ── */}
          <div
            className="absolute top-0 bottom-0 left-0 bg-black/65 backdrop-blur-[1px] z-10 pointer-events-none border-r border-amber-400/50"
            style={{ width: `${startPercent}%` }}
          >
            <div className="w-full h-full opacity-20 bg-[repeating-linear-gradient(45deg,#fff,#fff_4px,transparent_4px,transparent_8px)]" />
          </div>

          {/* ── Right Excluded Mask (Dimmed Out Strip) ── */}
          <div
            className="absolute top-0 bottom-0 right-0 bg-black/65 backdrop-blur-[1px] z-10 pointer-events-none border-l border-amber-400/50"
            style={{ width: `${100 - endPercent}%` }}
          >
            <div className="w-full h-full opacity-20 bg-[repeating-linear-gradient(45deg,#fff,#fff_4px,transparent_4px,transparent_8px)]" />
          </div>

          {/* ── Active Selected Region Highlight ── */}
          <div
            className="absolute top-0 bottom-0 z-15 border-y-2 border-amber-400 bg-amber-500/15 pointer-events-none shadow-[0_0_20px_rgba(245,158,11,0.25)] flex items-center justify-center"
            style={{
              left: `${startPercent}%`,
              width: `${endPercent - startPercent}%`,
            }}
          >
            <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-amber-500/80 text-white font-mono text-[10px] font-black tracking-wider shadow-sm">
              KEEP {duration.toFixed(2)}s
            </span>
          </div>

          {/* ── Left IN Handle Bracket ── */}
          <div
            onPointerDown={(e) => handlePointerDown('start', e)}
            className="absolute top-0 bottom-0 z-30 w-4 -ml-2 flex items-center justify-center cursor-ew-resize group"
            style={{ left: `${startPercent}%` }}
          >
            <div className="w-3.5 h-full rounded-l-md bg-amber-500 border border-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.6)] flex flex-col items-center justify-center gap-1 transition-transform group-hover:scale-105">
              <div className="w-0.5 h-4 bg-white/90 rounded-full" />
            </div>
            {/* IN Tooltip */}
            <div className="absolute -top-7 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded bg-amber-600 text-white font-mono text-[9px] font-bold shadow-md whitespace-nowrap pointer-events-none">
              IN: {startS.toFixed(2)}s
            </div>
          </div>

          {/* ── Right OUT Handle Bracket ── */}
          <div
            onPointerDown={(e) => handlePointerDown('end', e)}
            className="absolute top-0 bottom-0 z-30 w-4 -mr-2 flex items-center justify-center cursor-ew-resize group"
            style={{ left: `${endPercent}%` }}
          >
            <div className="w-3.5 h-full rounded-r-md bg-amber-500 border border-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.6)] flex flex-col items-center justify-center gap-1 transition-transform group-hover:scale-105">
              <div className="w-0.5 h-4 bg-white/90 rounded-full" />
            </div>
            {/* OUT Tooltip */}
            <div className="absolute -top-7 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded bg-amber-600 text-white font-mono text-[9px] font-bold shadow-md whitespace-nowrap pointer-events-none">
              OUT: {endS.toFixed(2)}s
            </div>
          </div>

          {/* ── Playhead Needle (Scrubber) ── */}
          <div
            onPointerDown={(e) => handlePointerDown('playhead', e)}
            className="absolute top-0 bottom-0 w-1 -ml-0.5 bg-rose-500 z-40 cursor-ew-resize pointer-events-auto shadow-[0_0_10px_#f43f5e]"
            style={{ left: `${currentPercent}%` }}
          >
            {/* Top Playhead Marker */}
            <div className="w-3.5 h-3.5 -translate-x-[5px] -translate-y-1 bg-rose-500 rotate-45 rounded-xs shadow-md" />
            {/* Bottom Playhead Marker */}
            <div className="absolute bottom-0 w-3.5 h-3.5 -translate-x-[5px] translate-y-1 bg-rose-500 rotate-45 rounded-xs shadow-md" />
          </div>
        </div>

        {/* Timeline Interaction Guidance */}
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400 pt-1">
          <span>💡 좌우 핸들을 마우스로 드래그하거나 타임라인을 클릭하여 재생 위치를 조절하세요</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">
            선택 길이: {duration.toFixed(2)}초
          </span>
        </div>
      </div>

      {/* ── 4. Telemetry Triple Metric Cards (SnapCut Signature 3-Deck) ── */}
      <div className="hidden grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <Scissors className="w-3.5 h-3.5 text-amber-500" />
            <span>선택 발췌 구간</span>
          </div>
          <div className="text-base font-black text-slate-900 dark:text-white font-mono">
            {duration.toFixed(2)}s <span className="text-xs text-slate-400 font-normal">/ {totalDuration}s</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {formatTimecode(startS)} ➔ {formatTimecode(endS)} 구간 선택 (예시)
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <Zap className="w-3.5 h-3.5 text-emerald-500" />
            <span>예상 경량화 용량 (예시)</span>
          </div>
          <div className="text-base font-black text-emerald-600 dark:text-emerald-400 font-mono">
            {estimatedSizeMB} MB <span className="text-xs text-emerald-500 font-bold">(-{reductionPercent}%)</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            예시 원본 {originalSizeMB} MB ➔ 선택 구간만 추출
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
            <span>처리 방식 & 보관 정책</span>
          </div>
          <div className="text-base font-black text-slate-900 dark:text-white font-mono">
            빠른 컷 · 정밀 컷
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            서버 FFmpeg 처리 · 약 1시간 후 자동 삭제
          </p>
        </div>
      </div>
    </div>
  );
}