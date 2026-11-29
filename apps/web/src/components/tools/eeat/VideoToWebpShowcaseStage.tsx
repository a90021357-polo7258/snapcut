import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Globe,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Zap,
  Repeat,
  Sliders,
  CheckCircle2,
  ShieldCheck,
  HardDrive,
  Layers,
  ArrowRight,
  Gauge,
  Share2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';

interface VideoToWebpShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

// 8개 시네마틱 실사 프레임 썸네일 스트립
const FILM_FRAMES = [
  SAMPLE_VIDEOS.city,
  SAMPLE_VIDEOS.skater,
  SAMPLE_VIDEOS.drone,
  SAMPLE_VIDEOS.mountain,
  SAMPLE_VIDEOS.ocean,
  SAMPLE_VIDEOS.campfire,
  SAMPLE_VIDEOS.surfer,
  SAMPLE_VIDEOS.hiker,
];

interface FpsOption {
  fps: number;
  label: string;
  tag: string;
  webpMb: string;
  gifMb: string;
  savePercent: number;
  desc: string;
}

const FPS_OPTIONS: FpsOption[] = [
  { fps: 24, label: '24 FPS', tag: 'Smooth Motion', webpMb: '3.1 MB', gifMb: '14.2 MB', savePercent: 78, desc: '60fps 비디오처럼 부드러운 고주사율 웹 애니메이션' },
  { fps: 15, label: '15 FPS (추천)', tag: 'Balanced Web', webpMb: '1.8 MB', gifMb: '8.6 MB', savePercent: 79, desc: '웹사이트 Hero 배너 및 UI 컴포넌트 황금 표준' },
  { fps: 12, label: '12 FPS', tag: 'Ultra Slim', webpMb: '1.1 MB', gifMb: '6.4 MB', savePercent: 83, desc: '초경량 모바일 웹용 최소 용량 프리셋' },
];

type WidthOption = 640 | 480 | 320;

export function VideoToWebpShowcaseStage({ spec }: VideoToWebpShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedFps, setSelectedFps] = useState<number>(15);
  const [selectedWidth, setSelectedWidth] = useState<WidthOption>(480);
  const [quality, setQuality] = useState<number>(75);
  const [isLoop, setIsLoop] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(1.40);
  const [loopCount, setLoopCount] = useState<number>(1);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const clipDurationSec = 3.6; // 3.6초 클라이맥스 루프

  // [Option A] 하이브리드 모션: 화면 진입 시 12 FPS -> 15 FPS 자동 수렴 시연
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    setSelectedFps(12);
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
          <div className="w-3.5 h-3.5 rounded-full bg-teal-500 animate-pulse shadow-[0_0_12px_rgba(20,184,166,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">
                차세대 애니메이션 WebP 변환 엔진
              </span>
              <span className="px-2 py-0.5 rounded-md bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400 border border-teal-200 dark:border-teal-800/60 font-mono text-[10px] font-bold">
                -{currentFpsInfo.savePercent}% VS GIF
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
                  ? "bg-teal-600 text-white shadow-sm"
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

      {/* ── 2. Cinematic Video Viewport with WebP Loop HUD (단일 실사 비디오) ── */}
      <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden bg-slate-950 border border-slate-200/80 dark:border-white/10 shadow-xl group aspect-video sm:h-[380px] md:h-[440px] flex items-center justify-center">
        {/* 안정된 단일 고화질 실사 비디오 (도심 타임랩스 실사 에셋) */}
        <img
          src={SAMPLE_VIDEOS.city}
          alt="City Video Frame"
          className="w-full h-full object-cover transition-all duration-300"
        />

        {/* HUD 그라데이션 오버레이 */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/60 pointer-events-none" />

        {/* ── Top HUD Badges ── */}
        <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-white font-mono text-xs flex items-center gap-2 shadow-lg">
              <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-teal-400 animate-pulse' : 'bg-slate-400'}`} />
              <span className="font-bold tracking-wider">{formatTimecode(currentTimeSec)}</span>
              <span className="text-white/40">/</span>
              <span className="text-white/60">00:03.60</span>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-teal-300 font-mono text-xs shadow-lg">
              <Globe className="w-3.5 h-3.5 text-teal-400" />
              <span className="font-bold">ANIMATED WEBP · {selectedFps} FPS</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-xl bg-teal-600 text-white font-mono text-xs font-black shadow-lg flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              24-BIT TRUE COLOR
            </span>
          </div>
        </div>

        {/* 중앙 용량 절감 비교 뱃지 (Floating Comparison) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
          <div className="hidden sm:flex items-center gap-4 px-6 py-3.5 rounded-2xl bg-slate-900/85 backdrop-blur-md border border-white/15 text-white shadow-2xl">
            <div className="text-center space-y-0.5">
              <div className="text-[10px] font-mono text-white/50 uppercase">Legacy GIF</div>
              <div className="text-base font-black text-rose-400 font-mono">{currentFpsInfo.gifMb}</div>
              <div className="text-[10px] font-mono text-white/70">256색 한계</div>
            </div>

            <div className="flex flex-col items-center justify-center px-2">
              <div className="w-8 h-8 rounded-full bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-teal-400 animate-pulse">
                <ArrowRight className="w-4 h-4" />
              </div>
              <span className="text-[9px] font-mono text-teal-300 mt-1">-{currentFpsInfo.savePercent}%</span>
            </div>

            <div className="text-center space-y-0.5">
              <div className="text-[10px] font-mono text-white/50 uppercase">Animated WebP</div>
              <div className="text-base font-black text-emerald-400 font-mono">{currentFpsInfo.webpMb}</div>
              <div className="text-[10px] font-mono text-white/70">1670만 트루컬러</div>
            </div>
          </div>
        </div>

        {/* ── Center Shutter Play/Pause Button (모바일) ── */}
        <button
          type="button"
          onClick={() => setIsPlaying(!isPlaying)}
          className="relative z-30 sm:hidden w-16 h-16 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center shadow-2xl backdrop-blur-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1 text-teal-400" />}
        </button>

        {/* ── Bottom HUD Footer ── */}
        <div className="absolute bottom-4 inset-x-4 flex items-center justify-between text-xs font-mono text-white/80 z-10">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-teal-300 font-bold">
              ESTIMATED WEBP SIZE: {currentFpsInfo.webpMb} ({selectedWidth}x{(selectedWidth * 0.5625).toFixed(0)}px)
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
            <Repeat className="w-4 h-4 text-teal-600" />
            <span>WebP 애니메이션 프레임 타임라인 (0.0s ~ 3.6s 심리스 루프)</span>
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
            className="absolute top-1 bottom-1 w-1 bg-teal-500 z-10 pointer-events-none rounded-full shadow-[0_0_10px_rgba(20,184,166,0.9)] transition-all duration-75"
            style={{ left: `${Math.min(99, Math.max(1, progressPercent))}%` }}
          >
            <div className="w-3 h-3 rounded-full bg-teal-500 -ml-1 -mt-1 shadow-md" />
          </div>
        </div>
      </div>

      {/* ── 4. Bottom 3-Deck Precision Telemetry Cards (정갈한 화이트 카드 덱) ── */}
      <div className="hidden grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 카드 1: GIF 대비 70% 이상 용량 절감 */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Storage Diet</span>
            <HardDrive className="w-4 h-4 text-teal-600" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            GIF 대비 큰 용량 절감
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            구형 GIF 알고리즘 대비 비트 압축 효율이 월등히 높아 웹페이지 로딩 속도와 트래픽 비용을 획기적으로 낮춥니다.
          </p>
        </div>

        {/* 카드 2: 24비트 트루컬러 & 무손실 디더링 */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">True Color</span>
            <Sparkles className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            1670만 트루컬러 지원
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            GIF의 고질적인 256색 계단 현상(Banding)과 자글거림 없이 그라데이션과 인물 피부톤을 실사 원본 수준으로 재현합니다.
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
            FFmpeg 및 libwebp 서버 엔진으로 변환되며, 업로드·결과 파일은 HTTPS 전송 후 약 1시간 뒤 순차적으로 자동 삭제됩니다.
          </p>
        </div>
      </div>
    </div>
  );
}