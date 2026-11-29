import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Volume2,
  VolumeX,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Zap,
  Activity,
  Sliders,
  CheckCircle2,
  ShieldCheck,
  AlertTriangle,
  Radio,
  SlidersHorizontal,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';

interface VideoLoudnormShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

// 8개 시네마틱 실사 프레임 썸네일 스트립
const FILM_FRAMES = [
  SAMPLE_VIDEOS.campfire,
  SAMPLE_VIDEOS.surfer,
  SAMPLE_VIDEOS.city,
  SAMPLE_VIDEOS.skater,
  SAMPLE_VIDEOS.drone,
  SAMPLE_VIDEOS.mountain,
  SAMPLE_VIDEOS.ocean,
  SAMPLE_VIDEOS.hiker,
];

// 24개 실시간 오디오 파형 바 높이 및 피크 데이터 (불안정한 원본 vs 평준화 완료)
const RAW_AUDIO_BARS = [
  18, 35, 92, 100, 24, 15, 88, 96, 12, 28, 95, 100, 42, 19, 85, 98, 14, 22, 90, 100, 31, 16, 82, 94,
]; // 들쑥날쑥하며 100%에 달하는 피크 클리핑 발생

const NORMALIZED_AUDIO_BARS = [
  48, 55, 62, 58, 52, 49, 56, 60, 54, 50, 58, 62, 55, 51, 57, 61, 53, 50, 56, 59, 54, 52, 57, 58,
]; // EBU R128 표준 -16 LUFS로 고르게 정렬된 이상적 음압

export function VideoLoudnormShowcaseStage({ spec }: VideoLoudnormShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isNormalized, setIsNormalized] = useState<boolean>(true); // true = EBU R128 평준화, false = 원본 불균일
  const [targetPreset, setTargetPreset] = useState<'youtube' | 'broadcast' | 'podcast'>('youtube');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(3.20);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());
  const [waveOffset, setWaveOffset] = useState<number>(0);

  const originalDurationSec = 14.8;

  // [Option A] 하이브리드 모션: 화면 진입 시 원본(불안정)에서 EBU R128 평준화로 1회 자동 수렴 시연
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    // 1단계: 원본 불균일 상태에서 시작
    setIsNormalized(false);
    setIsPlaying(true);

    // 2단계: 0.6초 후 EBU R128 표준 평준화로 자동 수렴
    const timer = setTimeout(() => {
      setIsNormalized(true);
    }, 700);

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

  // 실시간 재생 애니메이션 루프: 파형 롤링 및 타임라인 스위핑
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
        return next >= originalDurationSec ? 0 : next;
      });

      setWaveOffset((prev) => (prev + 1) % 24);

      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, originalDurationSec]);

  // 초 단위를 '00:SS.ms' 형식으로 변환
  const formatTimecode = (sec: number) => {
    const s = Math.floor(sec);
    const ms = Math.floor((sec % 1) * 100);
    return `00:${s.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
  };

  const progressPercent = (currentTimeSec / originalDurationSec) * 100;

  // 파형 데이터 동적 생성
  const activeBars = isNormalized ? NORMALIZED_AUDIO_BARS : RAW_AUDIO_BARS;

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
                EBU R128 글로벌 방송 표준 라우드니스 평준화
              </span>
              <span className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60 font-mono text-[10px] font-bold">
                2-PASS FFMPEG ENGINE
              </span>
            </div>
            </div>
        </div>

        {/* 원본 vs 평준화 A/B 모드 토글 버튼군 */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => {
              autoSweepTriggeredRef.current = true;
              setIsNormalized(false);
            }}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5",
              !isNormalized
                ? "bg-rose-500 text-white shadow-sm"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
            )}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>불균일 원본 (Erratic)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              autoSweepTriggeredRef.current = true;
              setIsNormalized(true);
            }}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5",
              isNormalized
                ? "bg-emerald-500 text-white shadow-sm"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
            )}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>EBU R128 평준화 완료</span>
          </button>
        </div>
      </div>

      {/* ── 2. Cinematic Video Viewport with Real-time LUFS Audio Visualizer (단일 실사 비디오) ── */}
      <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden bg-slate-950 border border-slate-200/80 dark:border-white/10 shadow-xl group aspect-video sm:h-[380px] md:h-[440px] flex items-center justify-center">
        {/* 안정된 단일 고화질 실사 비디오 (캠프파이어 실사 에셋) */}
        <img
          src={SAMPLE_VIDEOS.campfire}
          alt="Campfire Video Frame"
          className="w-full h-full object-cover"
        />

        {/* HUD 그라데이션 오버레이 */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-slate-950/70 pointer-events-none" />

        {/* ── Top HUD Badges ── */}
        <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-white font-mono text-xs flex items-center gap-2 shadow-lg">
              <span className={`w-2 h-2 rounded-full ${isPlaying ? (isNormalized ? 'bg-emerald-400 animate-pulse' : 'bg-rose-500 animate-ping') : 'bg-slate-400'}`} />
              <span className="font-bold tracking-wider">{formatTimecode(currentTimeSec)}</span>
              <span className="text-white/40">/</span>
              <span className="text-white/60">00:14.80</span>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 font-mono text-xs shadow-lg">
              <Activity className={cn("w-3.5 h-3.5", isNormalized ? "text-emerald-400" : "text-rose-400")} />
              <span className={cn("font-bold", isNormalized ? "text-emerald-300" : "text-rose-400")}>
                {isNormalized ? "EBU R128 TARGET: -16.0 LUFS" : "ERRATIC: -28.0 ~ -6.0 LUFS"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className={cn(
              "px-3 py-1 rounded-xl text-white font-mono text-xs font-black shadow-lg flex items-center gap-1.5",
              isNormalized ? "bg-emerald-500" : "bg-rose-500 animate-pulse"
            )}>
              {isNormalized ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
              {isNormalized ? "NORMALIZED (균일 음압)" : "PEAK CLIPPING (+1.8 dBFS)"}
            </span>
          </div>
        </div>

        {/* ── 실시간 24-Bar 다이내믹 LUFS 오디오 파형 레이어 ── */}
        <div className="absolute inset-x-6 top-20 bottom-24 flex items-end justify-center gap-1.5 sm:gap-2 pointer-events-none z-10 px-4">
          {activeBars.map((baseH, idx) => {
            // 애니메이션 파동 계산
            const dynamicH = isPlaying
              ? Math.max(10, Math.min(100, baseH + Math.sin((idx + waveOffset) * 0.8) * (isNormalized ? 8 : 22)))
              : baseH;

            const isClipping = !isNormalized && dynamicH > 85;

            return (
              <div
                key={idx}
                className="flex-1 flex flex-col items-center justify-end h-full max-w-[20px]"
              >
                <div
                  className={cn(
                    "w-full rounded-t-sm transition-all duration-100 shadow-md",
                    isClipping
                      ? "bg-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.9)]"
                      : isNormalized
                      ? "bg-gradient-to-t from-emerald-500 to-teal-400 shadow-[0_0_8px_rgba(16,185,129,0.5)]"
                      : "bg-gradient-to-t from-amber-500 to-rose-400"
                  )}
                  style={{ height: `${dynamicH}%` }}
                />
              </div>
            );
          })}
        </div>

        {/* ── Center Shutter Play/Pause Button ── */}
        <button
          type="button"
          onClick={() => setIsPlaying(!isPlaying)}
          className="relative z-20 w-16 h-16 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center shadow-2xl backdrop-blur-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1 text-emerald-400" />}
        </button>

        {/* ── Bottom HUD Footer ── */}
        <div className="absolute bottom-4 inset-x-4 flex items-center justify-between text-xs font-mono text-white/80 z-10">
          <div className="flex items-center gap-2">
            <span className={cn(
              "px-2.5 py-1 rounded-lg backdrop-blur-md border font-bold",
              isNormalized
                ? "bg-emerald-950/60 border-emerald-500/40 text-emerald-300"
                : "bg-rose-950/60 border-rose-500/40 text-rose-300"
            )}>
              TRUE PEAK: {isNormalized ? "-1.5 dBFS (안전 마진 100%)" : "+1.8 dBFS (디지털 클리핑 발생)"}
            </span>
          </div>
          <span className="hidden sm:inline-block text-white/60">
            {isNormalized ? "FFmpeg 2-Pass 알고리즘으로 오디오 음량 균일화" : "갑작스러운 굉음 및 소리 찢어짐 위험"}
          </span>
        </div>
      </div>

      {/* ── 3. Filmstrip Timeline Deck (8프레임 실사 썸네일 스트립) ── */}
      <div className="hidden p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
            <Radio className="w-4 h-4 text-emerald-600" />
            <span>오디오 스트림 트랙 타임라인 (비디오 스트림 직접 복사 · 재인코딩 생략)</span>
          </div>
          <span className="text-xs font-mono text-slate-500">
            {formatTimecode(currentTimeSec)} / 00:14.80 ({progressPercent.toFixed(0)}%)
          </span>
        </div>

        {/* 8개 프레임 실사 썸네일 스트립 */}
        <div className="relative pt-1">
          <div className="grid grid-cols-8 gap-1.5 sm:gap-2 h-14 sm:h-16 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-950 p-1 border border-slate-200 dark:border-slate-800">
            {FILM_FRAMES.map((src, idx) => (
              <div
                key={idx}
                className="relative h-full rounded-lg overflow-hidden border border-slate-300 dark:border-slate-800"
              >
                <img
                  src={src}
                  alt={`Frame ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* 재생 헤드 (Playhead Needle) */}
          <div
            className="absolute top-1 bottom-1 w-1 bg-emerald-500 z-10 pointer-events-none rounded-full shadow-[0_0_10px_rgba(16,185,129,0.9)] transition-all duration-75"
            style={{ left: `${Math.min(99, Math.max(1, progressPercent))}%` }}
          >
            <div className="w-3 h-3 rounded-full bg-emerald-500 -ml-1 -mt-1 shadow-md" />
          </div>
        </div>
      </div>

      {/* ── 4. Bottom 3-Deck Precision Telemetry Cards (정갈한 화이트 카드 덱) ── */}
      <div className="hidden grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 카드 1: EBU R128 글로벌 표준 음압 */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">EBU R128 Standard</span>
            <Activity className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            -16.0 LUFS 정규화
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            유튜브, 인스타그램, 넷플릭스 등 주요 미디어 플랫폼의 음량 기준에 맞춰 안정적으로 정규화합니다.
          </p>
        </div>

        {/* 카드 2: True Peak 클리핑 방지 리미터 */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">True Peak Limiter</span>
            <Zap className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            -1.5 dBFS 리미터
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            스마트폰 스피커나 이어폰에서 발생하는 디지털 왜곡과 찢어짐(Clipping)을 효과적으로 억제합니다.
          </p>
        </div>

        {/* 카드 3: 사내망 무유출 보안 */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Stream Copy</span>
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            비디오 스트림 카피
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            비디오 트랙은 손실 없이 초고속 복사(-c:v copy)하고 오디오 트랙만 정밀 리샘플링하여 즉각 변환합니다.
          </p>
        </div>
      </div>
    </div>
  );
}