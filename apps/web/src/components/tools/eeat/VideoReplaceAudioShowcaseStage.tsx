import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Music,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Zap,
  Sliders,
  CheckCircle2,
  ShieldCheck,
  Volume2,
  VolumeX,
  Disc,
  Radio,
  Layers,
  ArrowRight,
  Headphones,
  Check,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';

interface VideoReplaceAudioShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

// 8개 시네마틱 실사 프레임 썸네일 스트립
const FILM_FRAMES = [
  SAMPLE_VIDEOS.ocean,
  SAMPLE_VIDEOS.drone,
  SAMPLE_VIDEOS.skater,
  SAMPLE_VIDEOS.surfer,
  SAMPLE_VIDEOS.mountain,
  SAMPLE_VIDEOS.city,
  SAMPLE_VIDEOS.campfire,
  SAMPLE_VIDEOS.hiker,
];

interface AudioTrack {
  id: string;
  title: string;
  genre: string;
  duration: string;
  bitrate: string;
  tag: string;
}

const AUDIO_TRACKS: AudioTrack[] = [
  { id: 'lofi', title: 'Cinematic Lofi Chill', genre: 'Lofi / Beats', duration: '2:45', bitrate: '320 kbps AAC', tag: '스튜디오 추천' },
  { id: 'acoustic', title: 'Acoustic Sunrise Glow', genre: 'Acoustic Folk', duration: '3:10', bitrate: '320 kbps AAC', tag: '브이로그 최적화' },
  { id: 'trendy', title: 'Dynamic Shorts Beats', genre: 'Future Bass', duration: '1:30', bitrate: '320 kbps AAC', tag: '릴스 / 쇼츠' },
  { id: 'mute', title: 'Mute Audio Track', genre: 'Complete Silent', duration: '0:00', bitrate: '0 kbps (무음)', tag: '잡음 완전 제거' },
];

export function VideoReplaceAudioShowcaseStage({ spec }: VideoReplaceAudioShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedTrack, setSelectedTrack] = useState<string>('lofi');
  const [mixBalance, setMixBalance] = useState<'replace' | 'ambient' | 'original'>('replace');
  const [hasFade, setHasFade] = useState<boolean>(true);
  const [audioSource, setAudioSource] = useState<'new' | 'original'>('new'); // A/B 비교
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(2.30);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const clipDurationSec = 6.0;

  // 화면 진입 시 원본 잡음 소리 -> 새 BGM 스왑 자동 시연
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    setAudioSource('original');
    setIsPlaying(true);

    const timer = setTimeout(() => {
      setAudioSource('new');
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

  const currentTrackObj = AUDIO_TRACKS.find((t) => t.id === selectedTrack) || AUDIO_TRACKS[0];

  return (
    <div
      ref={containerRef}
      className="relative rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/95 dark:bg-slate-900/95 p-4 sm:p-6 shadow-xl backdrop-blur-xl space-y-6"
    >
      {/* ── Top Header Deck: Title & A/B Sound Switcher ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-orange-500/10 dark:bg-orange-500/20 flex items-center justify-center text-[#FF4200]">
            <Music className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                비디오 오디오 트랙 완전 대체 및 BGM 교체
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[11px] font-mono font-bold">
                영상 재인코딩 0%
              </span>
            </div>
          </div>
        </div>

        {/* A/B Audio Track Switcher */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
          <button
            onClick={() => setAudioSource('original')}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5",
              audioSource === 'original'
                ? "bg-slate-900 text-white shadow-sm"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            )}
          >
            <VolumeX className="w-3.5 h-3.5" />
            <span>잡음 심한 원본 오디오</span>
          </button>
          <button
            onClick={() => setAudioSource('new')}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5",
              audioSource === 'new'
                ? "bg-[#FF4200] text-white shadow-md shadow-orange-500/20"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            )}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>스튜디오 BGM 교체본 (추천)</span>
          </button>
        </div>
      </div>

      {/* ── Control Bar 1: Soundtrack Selection Cards ── */}
      <div className="space-y-2">
        <label className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
          <Disc className="w-3.5 h-3.5 text-[#FF4200]" />
          교체할 오디오 트랙 선택 (Select Soundtrack)
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
          {AUDIO_TRACKS.map((track) => {
            const isSelected = selectedTrack === track.id;
            return (
              <button
                key={track.id}
                onClick={() => setSelectedTrack(track.id)}
                className={cn(
                  "p-3 rounded-xl border text-left transition-all relative overflow-hidden flex flex-col justify-between",
                  isSelected
                    ? "bg-white dark:bg-slate-800 border-[#FF4200] shadow-md ring-2 ring-orange-500/20"
                    : "bg-white/70 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-700/80 hover:bg-white dark:hover:bg-slate-800"
                )}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                    {track.title}
                  </span>
                  {isSelected && (
                    <motion.span layoutId="trackCheck" className="text-[#FF4200]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </motion.span>
                  )}
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-slate-500 dark:text-slate-400">{track.genre}</span>
                  <span className={cn("font-bold", isSelected ? "text-[#FF4200]" : "text-slate-600 dark:text-slate-300")}>
                    {track.bitrate}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Control Bar 2: Mixing Balance & Fade Controls ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Audio Mixing Balance */}
        <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-2">
          <label className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-[#FF4200]" />
            오디오 믹싱 밸런스 (Mix Mode)
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { id: 'replace', label: '새 BGM 100% (완전 대체)' },
              { id: 'ambient', label: 'BGM 80% + 원음 20%' },
              { id: 'original', label: '원음 100% (유지)' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setMixBalance(item.id as any)}
                className={cn(
                  "py-1.5 px-2 rounded-lg border text-xs font-medium text-center transition-all",
                  mixBalance === item.id
                    ? "bg-orange-500/10 border-orange-500/40 text-[#FF4200] font-bold shadow-sm"
                    : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Fade In/Out Option */}
        <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 text-[#FF4200]" />
              오디오 페이드 전환 (Fade In / Out)
            </label>
            <span className="text-xs font-mono font-bold text-[#FF4200]">
              {hasFade ? '1.5초 스무스' : '즉시 시작'}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              onClick={() => setHasFade(true)}
              className={cn(
                "py-1.5 px-2 rounded-lg border text-xs font-medium text-center transition-all",
                hasFade
                  ? "bg-orange-500/10 border-orange-500/40 text-[#FF4200] font-bold shadow-sm"
                  : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50"
              )}
            >
              페이드 인/아웃 활성화 (추천)
            </button>
            <button
              onClick={() => setHasFade(false)}
              className={cn(
                "py-1.5 px-2 rounded-lg border text-xs font-medium text-center transition-all",
                !hasFade
                  ? "bg-orange-500/10 border-orange-500/40 text-[#FF4200] font-bold shadow-sm"
                  : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50"
              )}
            >
              페이드 없이 즉시 재생
            </button>
          </div>
        </div>
      </div>

      {/* ── Main Showcase Viewport: Video with Live Dynamic Audio Waveform Overlay ── */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-300/80 dark:border-slate-800 bg-slate-900/95 shadow-2xl p-4 sm:p-6 flex items-center justify-center min-h-[380px]">
        <div className="relative w-full max-w-4xl aspect-video rounded-xl overflow-hidden shadow-2xl border border-white/20 select-none">
          {/* Main Ocean Video Stream */}
          <img
            src={SAMPLE_VIDEOS.ocean}
            alt="Original 4K Video Stream"
            className="w-full h-full object-cover"
          />

          {/* Top Video Specs Badge */}
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/60 backdrop-blur-md border border-white/20 text-white font-mono text-[11px] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>4K 60FPS 무재인코딩 스트림 복사 (-c:v copy)</span>
          </div>

          {/* Current Active Audio Track Tag */}
          <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-[#FF4200]/90 backdrop-blur-md text-white font-mono text-[11px] flex items-center gap-1.5 shadow-lg">
            <Headphones className="w-3.5 h-3.5" />
            <span>
              {audioSource === 'new' ? currentTrackObj.title : '바람/잡음 원본 오디오'}
            </span>
          </div>

          {/* 24-Bar Dynamic Audio Waveform Overlay */}
          <div className="absolute bottom-12 left-4 right-4 bg-black/65 backdrop-blur-md p-3 rounded-xl border border-white/15 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-white text-xs font-mono shrink-0">
              <Volume2 className="w-4 h-4 text-[#FF4200]" />
              <span className="font-bold hidden sm:inline">{currentTrackObj.title}</span>
              <span className="text-white/50">({currentTrackObj.bitrate})</span>
            </div>

            {/* 24 Wave Bars */}
            <div className="flex-1 flex items-center justify-center gap-1 h-8">
              {[
                35, 60, 80, 45, 90, 70, 40, 95, 65, 85, 50, 100, 75, 55, 90, 45, 80, 60, 35, 70, 50, 85, 40, 65,
              ].map((height, idx) => (
                <motion.div
                  key={idx}
                  animate={{
                    height: isPlaying ? [`${height * 0.3}%`, `${height}%`, `${height * 0.4}%`] : '15%',
                  }}
                  transition={{
                    duration: 0.8,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    delay: idx * 0.03,
                    ease: 'easeInOut',
                  }}
                  className={cn(
                    "w-1 rounded-full transition-colors",
                    audioSource === 'new' ? "bg-[#FF4200]" : "bg-red-400"
                  )}
                  style={{ minHeight: '4px' }}
                />
              ))}
            </div>

            <div className="text-[11px] font-mono text-emerald-400 font-bold shrink-0">
              48kHz STEREO
            </div>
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
            8프레임 오디오 Mux 타임라인 스트립 (음성 동기화)
          </span>
          <span className="text-slate-400">
            오디오/비디오 타임라인 동기화
          </span>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
          {FILM_FRAMES.map((frame, idx) => (
            <div
              key={idx}
              className="relative aspect-video rounded-md overflow-hidden border border-slate-200 dark:border-slate-700 group hover:border-[#FF4200] transition-colors"
            >
              <img src={frame} alt={`Frame ${idx + 1}`} className="w-full h-full object-cover" />
              {/* Mini Audio Bar indicator */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-amber-400" />
              <div className="absolute inset-0 bg-black/15 group-hover:bg-transparent transition-colors" />
              <div className="absolute bottom-1.5 right-1 text-[9px] font-mono text-white bg-black/60 px-1 rounded">
                00:0{idx}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── White Card 3-Deck Telemetry ── */}
      <div className="hidden grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Deck 1: Zero-Re-encode Video Stream */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Stream Pass-Through</span>
            <span className="px-2 py-0.5 rounded bg-orange-500/10 text-[#FF4200] text-[10px] font-bold font-mono">
              -c:v copy
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-black text-slate-900 dark:text-white font-mono">
              원본 비디오 스트림 유지
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            비디오 픽셀을 다시 인코딩하지 않고 원본 비트스트림 그대로 보존
          </p>
        </div>

        {/* Deck 2: Audio Track Specs */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Audio Muxing</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold font-mono">
              {currentTrackObj.bitrate}
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-black text-slate-900 dark:text-white font-mono">
              48kHz AAC 스테레오
            </span>
            <span className="text-xs text-emerald-600 font-mono font-bold">스튜디오 표준</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            유튜브 쇼츠, 인스타 릴스, 틱톡 업로드 호환 음향 프로필
          </p>
        </div>

        {/* Deck 3: WASM FFmpeg Muxer Engine */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">FFMPEG MUX ENGINE</span>
            <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-bold font-mono">
              스트림 오디오 교체
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xs font-bold text-slate-900 dark:text-white font-mono truncate">
              -map 0:v:0 -map 1:a:0 -shortest
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            HTTPS 암호화 전송 · 약 1시간 후 순차 자동 삭제
          </p>
        </div>
      </div>
    </div>
  );
}