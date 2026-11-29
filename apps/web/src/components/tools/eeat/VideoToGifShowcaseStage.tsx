import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Film,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Zap,
  Repeat,
  Sliders,
  CheckCircle2,
  ShieldCheck,
  Palette,
  Layers,
  ArrowRight,
  Gauge,
  Share2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';

interface VideoToGifShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

// 8개 시네마틱 실사 프레임 썸네일 스트립
const FILM_FRAMES = [
  SAMPLE_VIDEOS.skater,
  SAMPLE_VIDEOS.surfer,
  SAMPLE_VIDEOS.city,
  SAMPLE_VIDEOS.drone,
  SAMPLE_VIDEOS.mountain,
  SAMPLE_VIDEOS.ocean,
  SAMPLE_VIDEOS.campfire,
  SAMPLE_VIDEOS.hiker,
];

interface FpsOption {
  fps: number;
  label: string;
  tag: string;
  estMb: string;
  desc: string;
}

const FPS_OPTIONS: FpsOption[] = [
  { fps: 24, label: '24 FPS', tag: 'Smooth 24fps', estMb: '4.8 MB', desc: '끊김 없는 극강의 부드러운 고주사율 움짤' },
  { fps: 15, label: '15 FPS (추천)', tag: 'Standard Web', estMb: '2.6 MB', desc: '커뮤니티 및 블로그 게시용 황금 밸런스 규격' },
  { fps: 10, label: '10 FPS', tag: 'Slim Light', estMb: '1.4 MB', desc: '댓글 및 메신저 전송용 초경량 다이어트' },
];

type WidthOption = 640 | 480 | 320;

export function VideoToGifShowcaseStage({ spec }: VideoToGifShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedFps, setSelectedFps] = useState<number>(15);
  const [selectedWidth, setSelectedWidth] = useState<WidthOption>(480);
  const [isPaletteOpt, setIsPaletteOpt] = useState<boolean>(true); // 2-Pass Palettegen 양자화 여부
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(1.20);
  const [loopCount, setLoopCount] = useState<number>(1);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const clipDurationSec = 3.6; // 3.6초 클라이맥스 루프

  // [Option A] 하이브리드 모션: 화면 진입 시 1회 10 FPS -> 15 FPS 자동 수렴 시연
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    setSelectedFps(10);
    setIsPlaying(true);

    const timer = setTimeout(() => {
      setSelectedFps(15);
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

  // 실시간 재생 애니메이션 루프: 3.6초 무한 루프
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
        if (next >= clipDurationSec) {
          setLoopCount((c) => c + 1);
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
  }, [isPlaying, clipDurationSec]);

  // 초 단위를 '00:SS.ms' 형식으로 변환
  const formatTimecode = (sec: number) => {
    const s = Math.floor(sec);
    const ms = Math.floor((sec % 1) * 100);
    return `00:0${s}.${ms.toString().padStart(2, '0')}`;
  };

  const progressPercent = (currentTimeSec / clipDurationSec) * 100;

  const currentFpsInfo = FPS_OPTIONS.find((f) => f.fps === selectedFps) || FPS_OPTIONS[1];

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-slate-50/95 dark:bg-slate-900/95 p-4 sm:p-6 md:p-8 space-y-6 select-none overflow-hidden"
    >
      {/* ── 1. Top Telemetry & Precision Hub (화이트 카드 덱) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-3.5 h-3.5 rounded-full bg-rose-500 animate-pulse shadow-[0_0_12px_rgba(244,63,94,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">
                2-Pass 팔레트 양자화 고화질 GIF 움짤 생성기
              </span>
              <span className="px-2 py-0.5 rounded-md bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-800/60 font-mono text-[10px] font-bold">
                PALETTEGEN 256
              </span>
            </div>
            </div>
        </div>

        {/* FPS 탭 및 해상도 칩 선택군 */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {FPS_OPTIONS.map((f) => (
            <button
              key={f.fps}
              type="button"
              onClick={() => {
                autoSweepTriggeredRef.current = true;
                setSelectedFps(f.fps);
              }}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer",
                selectedFps === f.fps
                  ? "bg-rose-500 text-white shadow-sm"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              )}
            >
              {f.label}
            </button>
          ))}

          <div className="h-5 w-px bg-slate-200 dark:bg-slate-700 mx-1 hidden sm:block" />

          {/* 해상도 칩 */}
          {([640, 480, 320] as WidthOption[]).map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setSelectedWidth(w)}
              className={cn(
                "px-2.5 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer",
                selectedWidth === w
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-bold"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
              )}
            >
              {w}px
            </button>
          ))}
        </div>
      </div>

      {/* ── 2. Cinematic Video Viewport with GIF Loop HUD (단일 실사 비디오) ── */}
      <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden bg-slate-950 border border-slate-200/80 dark:border-white/10 shadow-xl group aspect-video sm:h-[380px] md:h-[440px] flex items-center justify-center">
        {/* 안정된 단일 고화질 실사 비디오 (스케이터 트릭 실사 에셋) */}
        <img
          src={SAMPLE_VIDEOS.skater}
          alt="Skater Video Frame"
          className="w-full h-full object-cover transition-all duration-300"
        />

        {/* HUD 그라데이션 오버레이 */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/60 pointer-events-none" />

        {/* ── Top HUD Badges ── */}
        <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-white font-mono text-xs flex items-center gap-2 shadow-lg">
              <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-rose-400 animate-pulse' : 'bg-slate-400'}`} />
              <span className="font-bold tracking-wider">{formatTimecode(currentTimeSec)}</span>
              <span className="text-white/40">/</span>
              <span className="text-white/60">00:03.60</span>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-rose-300 font-mono text-xs shadow-lg">
              <Repeat className="w-3.5 h-3.5 text-rose-400" />
              <span className="font-bold">LOOP #{loopCount} · {selectedFps} FPS</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-xl bg-rose-600 text-white font-mono text-xs font-black shadow-lg flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-amber-300" />
              256 DITHERED COLOR
            </span>
          </div>
        </div>

        {/* ── Center Shutter Play/Pause Button ── */}
        <button
          type="button"
          onClick={() => setIsPlaying(!isPlaying)}
          className="relative z-20 w-16 h-16 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center shadow-2xl backdrop-blur-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1 text-rose-400" />}
        </button>

        {/* ── Bottom HUD Footer ── */}
        <div className="absolute bottom-4 inset-x-4 flex items-center justify-between text-xs font-mono text-white/80 z-10">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-rose-300 font-bold">
              ESTIMATED GIF SIZE: {currentFpsInfo.estMb} ({selectedWidth}x{(selectedWidth * 0.5625).toFixed(0)}px)
            </span>
          </div>
          <span className="hidden sm:inline-block text-white/60">
            {currentFpsInfo.desc}
          </span>
        </div>
      </div>

      {/* ── 3. Filmstrip Timeline Deck (8프레임 실사 썸네일 스트립) ── */}
      <div className="hidden p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
            <Film className="w-4 h-4 text-rose-600" />
            <span>GIF 발췌 구간 타임라인 (0.0s ~ 3.6s 트릭 클라이맥스 씬)</span>
          </div>
          <span className="text-xs font-mono text-slate-500">
            {formatTimecode(currentTimeSec)} / 00:03.60 ({progressPercent.toFixed(0)}%)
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
            className="absolute top-1 bottom-1 w-1 bg-rose-500 z-10 pointer-events-none rounded-full shadow-[0_0_10px_rgba(244,63,94,0.9)] transition-all duration-75"
            style={{ left: `${Math.min(99, Math.max(1, progressPercent))}%` }}
          >
            <div className="w-3 h-3 rounded-full bg-rose-500 -ml-1 -mt-1 shadow-md" />
          </div>
        </div>
      </div>

      {/* ── 4. Bottom 3-Deck Precision Telemetry Cards (정갈한 화이트 카드 덱) ── */}
      <div className="hidden grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 카드 1: 2-Pass 팔레트 양자화 */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Palettegen 2-Pass</span>
            <Sparkles className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            색 뭉개짐 0% 디더링
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            영상 전체의 최적 256색 팔레트를 1차 스캔 후 Floyd-Steinberg 디더링으로 입혀 자글거림 없이 깨끗한 움짤을 만듭니다.
          </p>
        </div>

        {/* 카드 2: 무한 반복 심리스 루프 */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Seamless Loop</span>
            <Repeat className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            커뮤니티 폭넓은 호환
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            디시, 에펨코리아, 블로그, 노션 등 어디에 올려도 클릭 없이 즉시 무한 재생되는 표준 Netscape GIF 헤더를 각인합니다.
          </p>
        </div>

        {/* 카드 3: 사내망 무유출 보안 */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">no permanent server storage</span>
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            HTTPS · 약 1시간 후 삭제
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            FFmpeg 서버 엔진에서 HTTPS 암호화 전송으로 GIF를 생성하며, 업로드·결과 파일은 약 1시간 후 순차적으로 자동 삭제됩니다.
          </p>
        </div>
      </div>
    </div>
  );
}