import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileVideo,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Zap,
  HardDrive,
  Sliders,
  CheckCircle2,
  ShieldCheck,
  Instagram,
  Youtube,
  ArrowRight,
  Share2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';

interface GifToVideoShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

// 8개 시네마틱 실사 프레임 썸네일 스트립
const FILM_FRAMES = [
  SAMPLE_VIDEOS.surfer,
  SAMPLE_VIDEOS.skater,
  SAMPLE_VIDEOS.city,
  SAMPLE_VIDEOS.drone,
  SAMPLE_VIDEOS.ocean,
  SAMPLE_VIDEOS.mountain,
  SAMPLE_VIDEOS.campfire,
  SAMPLE_VIDEOS.hiker,
];

type TargetFormat = 'mp4' | 'webm';

export function GifToVideoShowcaseStage({ spec }: GifToVideoShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedFormat, setSelectedFormat] = useState<TargetFormat>('mp4');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(2.10);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const originalDurationSec = 14.8;
  const originalGifMb = 18.4;
  const compressedVideoMb = selectedFormat === 'mp4' ? 1.2 : 0.9;
  const savePercent = Math.round(((originalGifMb - compressedVideoMb) / originalGifMb) * 100);

  // [Option A] 하이브리드 모션: 화면 진입 시 자동 시연
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    setSelectedFormat('mp4');
    setIsPlaying(true);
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

  // 실시간 재생 애니메이션 루프: 1배속 자연스러운 스위핑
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
                GIF 움짤 ➔ SNS 숏폼 H.264 비디오 초고속 변환기
              </span>
              <span className="px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-400 border border-purple-200 dark:border-purple-800/60 font-mono text-[10px] font-bold">
                -{savePercent}% SUPER DIET
              </span>
            </div>
            </div>
        </div>

        {/* 타겟 포맷 탭 선택군 */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {(['mp4', 'webm'] as TargetFormat[]).map((fmt) => (
            <button
              key={fmt}
              type="button"
              onClick={() => {
                autoSweepTriggeredRef.current = true;
                setSelectedFormat(fmt);
              }}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer uppercase",
                selectedFormat === fmt
                  ? "bg-purple-600 text-white shadow-sm"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              )}
            >
              {fmt === 'mp4' ? 'MP4 (인스타/쇼츠 최적화)' : 'WebM (초경량 웹)'}
            </button>
          ))}
        </div>
      </div>

      {/* ── 2. Cinematic Video Viewport with Conversion Flow HUD (단일 실사 비디오) ── */}
      <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden bg-slate-950 border border-slate-200/80 dark:border-white/10 shadow-xl group aspect-video sm:h-[380px] md:h-[440px] flex items-center justify-center">
        {/* 안정된 단일 고화질 실사 비디오 (서퍼 실사 에셋) */}
        <img
          src={SAMPLE_VIDEOS.surfer}
          alt="Surfer Video Frame"
          className="w-full h-full object-cover"
        />

        {/* HUD 그라데이션 오버레이 */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/60 pointer-events-none" />

        {/* ── Top HUD Badges ── */}
        <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-white font-mono text-xs flex items-center gap-2 shadow-lg">
              <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-purple-400 animate-pulse' : 'bg-slate-400'}`} />
              <span className="font-bold tracking-wider">{formatTimecode(currentTimeSec)}</span>
              <span className="text-white/40">/</span>
              <span className="text-white/60">00:14.80</span>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-purple-300 font-mono text-xs shadow-lg">
              <HardDrive className="w-3.5 h-3.5 text-purple-400" />
              <span className="font-bold">{originalGifMb}MB ➔ {compressedVideoMb}MB (-{savePercent}%)</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-xl bg-purple-600 text-white font-mono text-xs font-black shadow-lg flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              REELS & SHORTS READY
            </span>
          </div>
        </div>

        {/* 중앙 변환 매핑 카드 (Floating Container Flow) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
          <div className="hidden sm:flex items-center gap-4 px-6 py-3.5 rounded-2xl bg-slate-900/85 backdrop-blur-md border border-white/15 text-white shadow-2xl">
            <div className="text-center space-y-0.5">
              <div className="text-[10px] font-mono text-white/50 uppercase">Input GIF File</div>
              <div className="text-base font-black text-rose-400 font-mono">.GIF (256색)</div>
              <div className="text-[10px] font-mono text-white/70">{originalGifMb}MB · 무거운 용량</div>
            </div>

            <div className="flex flex-col items-center justify-center px-2">
              <div className="w-8 h-8 rounded-full bg-purple-500/20 border border-purple-400/40 flex items-center justify-center text-purple-400 animate-pulse">
                <ArrowRight className="w-4 h-4" />
              </div>
              <span className="text-[9px] font-mono text-purple-300 mt-1">-{savePercent}%</span>
            </div>

            <div className="text-center space-y-0.5">
              <div className="text-[10px] font-mono text-white/50 uppercase">Output Video</div>
              <div className="text-base font-black text-emerald-400 font-mono">.{selectedFormat.toUpperCase()}</div>
              <div className="text-[10px] font-mono text-white/70">{compressedVideoMb}MB · H.264 60FPS</div>
            </div>
          </div>
        </div>

        {/* ── Center Shutter Play/Pause Button (모바일) ── */}
        <button
          type="button"
          onClick={() => setIsPlaying(!isPlaying)}
          className="relative z-30 sm:hidden w-16 h-16 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center shadow-2xl backdrop-blur-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1 text-purple-400" />}
        </button>

        {/* ── Bottom HUD Footer ── */}
        <div className="absolute bottom-4 inset-x-4 flex items-center justify-between text-xs font-mono text-white/80 z-10">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-purple-300 font-bold">
              SNS UPLOAD: 인스타그램 릴스, 유튜브 쇼츠, 틱톡 폭넓은 호환
            </span>
          </div>
          <span className="hidden sm:inline-block text-white/60">
            {originalGifMb}MB의 무거운 GIF를 {compressedVideoMb}MB MP4로 빠르게 경량 변환
          </span>
        </div>
      </div>

      {/* ── 3. Filmstrip Timeline Deck (8프레임 실사 썸네일 스트립) ── */}
      <div className="hidden p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
            <Sliders className="w-4 h-4 text-purple-600" />
            <span>비디오 프레임 변환 타임라인 (H.264/AAC 고화질 트랜스코딩)</span>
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
            className="absolute top-1 bottom-1 w-1 bg-purple-500 z-10 pointer-events-none rounded-full shadow-[0_0_10px_rgba(168,85,247,0.9)] transition-all duration-75"
            style={{ left: `${Math.min(99, Math.max(1, progressPercent))}%` }}
          >
            <div className="w-3 h-3 rounded-full bg-purple-500 -ml-1 -mt-1 shadow-md" />
          </div>
        </div>
      </div>

      {/* ── 4. Bottom 3-Deck Precision Telemetry Cards (정갈한 화이트 카드 덱) ── */}
      <div className="hidden grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 카드 1: 용량 90% 이상 다이어트 */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Storage Diet</span>
            <HardDrive className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            용량 -93% 극적 절감
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            프레임마다 통째로 압축되는 비효율적인 GIF 구조를 시간축(Inter-frame) 예측 압축 MP4로 치환하여 파일 크기를 10분의 1로 줄입니다.
          </p>
        </div>

        {/* 카드 2: 인스타그램/쇼츠 업로드 100% 호환 */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">SNS Compatible</span>
            <Share2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            릴스 & 쇼츠 폭넓은 호환
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            GIF 파일이 업로드되지 않는 인스타그램 릴스, 피드, 유튜브 쇼츠에 바로 등록할 수 있는 표준 H.264 비디오로 즉시 변환합니다.
          </p>
        </div>

        {/* 카드 3: 사내망 무유출 보안 */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">no permanent server storage</span>
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            브라우저 우선 프라이빗
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            FFmpeg 서버 엔진에서 HTTPS 암호화 전송으로 변환되며, 업로드·결과 파일은 약 1시간 후 순차적으로 자동 삭제됩니다.
          </p>
        </div>
      </div>
    </div>
  );
}