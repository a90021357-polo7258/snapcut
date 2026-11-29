import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layers,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Zap,
  Sliders,
  CheckCircle2,
  ShieldCheck,
  Combine,
  Scissors,
  ArrowRight,
  Clock,
  Film,
  Shuffle,
  FileVideo,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';

interface VideoMergeShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

interface ClipItem {
  id: number;
  name: string;
  durationSec: number;
  videoSrc: string;
  res: string;
  badge: string;
}

const CLIPS: ClipItem[] = [
  { id: 1, name: '클립 1: 오션 와이드', durationSec: 2.0, videoSrc: SAMPLE_VIDEOS.ocean, res: '1080p 60fps', badge: 'CLIP 01' },
  { id: 2, name: '클립 2: 도심 드론', durationSec: 2.0, videoSrc: SAMPLE_VIDEOS.drone, res: '1080p 60fps', badge: 'CLIP 02' },
  { id: 3, name: '클립 3: 산악 하이커', durationSec: 2.0, videoSrc: SAMPLE_VIDEOS.hiker, res: '1080p 60fps', badge: 'CLIP 03' },
];

type TransitionMode = 'cut' | 'crossfade' | 'wipe';

export function VideoMergeShowcaseStage({ spec }: VideoMergeShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [transitionMode, setTransitionMode] = useState<TransitionMode>('cut');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(1.20);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const totalDurationSec = CLIPS.reduce((acc, c) => acc + c.durationSec, 0); // 6.0초

  // 현재 시간에 해당하는 클립 계산
  let currentClipIndex = 0;
  let accumulatedTime = 0;
  for (let i = 0; i < CLIPS.length; i++) {
    if (currentTimeSec < accumulatedTime + CLIPS[i].durationSec) {
      currentClipIndex = i;
      break;
    }
    accumulatedTime += CLIPS[i].durationSec;
  }
  const currentClip = CLIPS[currentClipIndex] || CLIPS[0];

  // 화면 진입 시 컷 -> 크로스페이드 전환 자동 시연
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    setTransitionMode('crossfade');
    setIsPlaying(true);

    const timer = setTimeout(() => {
      setTransitionMode('cut');
    }, 800);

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
          if (next >= totalDurationSec) {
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
  }, [isPlaying, totalDurationSec]);

  return (
    <div
      ref={containerRef}
      className="relative rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/95 dark:bg-slate-900/95 p-4 sm:p-6 shadow-xl backdrop-blur-xl space-y-6"
    >
      {/* ── Top Header Deck: Title & Quick Badges ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-orange-500/10 dark:bg-orange-500/20 flex items-center justify-center text-[#FF4200]">
            <Combine className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                다중 비디오 클립 스트림 결합 및 단일 영상 병합
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[11px] font-mono font-bold">
                무재인코딩 Concat
              </span>
            </div>
          </div>
        </div>

        {/* Transition Mode Switcher */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
          {[
            { id: 'cut', label: '스트림 카피 컷', icon: Scissors },
            { id: 'crossfade', label: '크로스페이드 (디졸브)', icon: Sparkles },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTransitionMode(t.id as TransitionMode)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5",
                transitionMode === t.id
                  ? "bg-[#FF4200] text-white shadow-md shadow-orange-500/20"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              <t.icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ── Control Bar: Multi-Clip Sequence Queue ── */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-600 dark:text-slate-300">
          <span className="flex items-center gap-1.5">
            <Film className="w-3.5 h-3.5 text-[#FF4200]" />
            병합 대기 클립 시퀀스 큐 (Concat Sequence Queue)
          </span>
          <span className="text-[#FF4200]">
            총 {CLIPS.length}개 클립 · {totalDurationSec.toFixed(1)}초 통합
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {CLIPS.map((clip, idx) => {
            const isCurrentlyPlaying = currentClipIndex === idx;
            return (
              <div
                key={clip.id}
                className={cn(
                  "p-3 rounded-xl border transition-all flex items-center gap-3 relative overflow-hidden",
                  isCurrentlyPlaying
                    ? "bg-white dark:bg-slate-800 border-[#FF4200] shadow-md ring-2 ring-orange-500/20"
                    : "bg-white/70 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-700/80"
                )}
              >
                {/* Thumbnail */}
                <div className="w-16 h-10 rounded-lg overflow-hidden border border-black/10 shrink-0 relative">
                  <img src={clip.videoSrc} alt={clip.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/20" />
                  <span className="absolute bottom-0.5 right-1 text-[9px] font-mono text-white bg-black/60 px-1 rounded">
                    {clip.durationSec.toFixed(1)}s
                  </span>
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {clip.name}
                    </span>
                    {isCurrentlyPlaying && (
                      <span className="px-1.5 py-0.2 rounded bg-orange-500 text-white font-mono text-[9px] font-bold animate-pulse">
                        PLAYING
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                    <span>{clip.badge}</span>
                    <span>·</span>
                    <span>{clip.res}</span>
                  </div>
                </div>

                {/* Order Number Badge */}
                <div className="w-5 h-5 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-[10px] font-mono font-bold text-slate-600 dark:text-slate-300">
                  {idx + 1}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Main Showcase Viewport: Seamless Merged Video Stream ── */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-300/80 dark:border-slate-800 bg-slate-900/95 shadow-2xl p-4 sm:p-6 flex items-center justify-center min-h-[380px]">
        <div className="relative w-full max-w-4xl aspect-video rounded-xl overflow-hidden shadow-2xl border border-white/20 select-none">
          {/* Active Merged Video Stream */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentClip.id}
              initial={{ opacity: transitionMode === 'crossfade' ? 0.3 : 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: transitionMode === 'crossfade' ? 0.3 : 1 }}
              transition={{ duration: transitionMode === 'crossfade' ? 0.35 : 0 }}
              className="w-full h-full"
            >
              <img
                src={currentClip.videoSrc}
                alt={currentClip.name}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </AnimatePresence>

          {/* Current Clip Status Overlay */}
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/60 backdrop-blur-md border border-white/20 text-white font-mono text-[11px] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FF4200] animate-ping" />
            <span className="font-bold">{currentClip.badge}:</span>
            <span>{currentClip.name}</span>
            <span className="text-white/40">({currentClip.res})</span>
          </div>

          {/* Transition Mode Tag */}
          <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-emerald-500/85 backdrop-blur-md text-white font-mono text-[11px] flex items-center gap-1.5 shadow-lg">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>
              {transitionMode === 'cut' ? '0초 스트림 카피 결합' : '0.8s 크로스페이드'}
            </span>
          </div>

          {/* Multi-Clip Segment Timeline Bar on Video Bottom */}
          <div className="absolute bottom-12 left-4 right-4 bg-black/60 backdrop-blur-md p-2 rounded-xl border border-white/10 space-y-1">
            <div className="flex items-center justify-between text-[10px] font-mono text-white/80 px-1">
              <span>클립 1 (0.0s~2.0s)</span>
              <span>클립 2 (2.0s~4.0s)</span>
              <span>클립 3 (4.0s~6.0s)</span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/20 overflow-hidden relative flex">
              {/* Segment 1 */}
              <div className="flex-1 border-r border-black/40 relative">
                {currentClipIndex === 0 && (
                  <div
                    className="h-full bg-[#FF4200] transition-all"
                    style={{ width: `${(currentTimeSec / 2.0) * 100}%` }}
                  />
                )}
                {currentClipIndex > 0 && <div className="h-full bg-emerald-500 w-full" />}
              </div>
              {/* Segment 2 */}
              <div className="flex-1 border-r border-black/40 relative">
                {currentClipIndex === 1 && (
                  <div
                    className="h-full bg-[#FF4200] transition-all"
                    style={{ width: `${((currentTimeSec - 2.0) / 2.0) * 100}%` }}
                  />
                )}
                {currentClipIndex > 1 && <div className="h-full bg-emerald-500 w-full" />}
              </div>
              {/* Segment 3 */}
              <div className="flex-1 relative">
                {currentClipIndex === 2 && (
                  <div
                    className="h-full bg-[#FF4200] transition-all"
                    style={{ width: `${((currentTimeSec - 4.0) / 2.0) * 100}%` }}
                  />
                )}
              </div>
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
            <span className="text-white/40"> / {totalDurationSec.toFixed(1)}s</span>
          </div>
          <button
            onClick={() => setCurrentTimeSec(0)}
            className="text-white/60 hover:text-white transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ── 8-Frame Multi-Clip Filmstrip Timeline ── */}
      <div className="hidden space-y-1.5 bg-white dark:bg-slate-800 p-3 rounded-xl border border-slate-200/80 dark:border-slate-700">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#FF4200]" />
            3개 클립 순차 결속 필름스트립 (Concat Demuxer)
          </span>
          <span className="text-slate-400">
            트랜지션 포인트 결속 완료
          </span>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
          {/* 3 frames from Clip 1 */}
          <div className="relative aspect-video rounded-md overflow-hidden border border-slate-200 dark:border-slate-700">
            <img src={SAMPLE_VIDEOS.ocean} alt="Clip 1 Frame 1" className="w-full h-full object-cover" />
            <div className="absolute bottom-0.5 right-1 text-[8px] font-mono text-white bg-black/60 px-0.5 rounded">C1-1</div>
          </div>
          <div className="relative aspect-video rounded-md overflow-hidden border border-slate-200 dark:border-slate-700">
            <img src={SAMPLE_VIDEOS.ocean} alt="Clip 1 Frame 2" className="w-full h-full object-cover" />
            <div className="absolute bottom-0.5 right-1 text-[8px] font-mono text-white bg-black/60 px-0.5 rounded">C1-2</div>
          </div>
          <div className="relative aspect-video rounded-md overflow-hidden border-2 border-orange-500">
            <img src={SAMPLE_VIDEOS.ocean} alt="Clip 1 Cut Point" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-orange-500/20 flex items-center justify-center text-[9px] font-bold text-white">CUT 1</div>
          </div>

          {/* 2 frames from Clip 2 */}
          <div className="relative aspect-video rounded-md overflow-hidden border border-slate-200 dark:border-slate-700">
            <img src={SAMPLE_VIDEOS.drone} alt="Clip 2 Frame 1" className="w-full h-full object-cover" />
            <div className="absolute bottom-0.5 right-1 text-[8px] font-mono text-white bg-black/60 px-0.5 rounded">C2-1</div>
          </div>
          <div className="relative aspect-video rounded-md overflow-hidden border-2 border-orange-500">
            <img src={SAMPLE_VIDEOS.drone} alt="Clip 2 Cut Point" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-orange-500/20 flex items-center justify-center text-[9px] font-bold text-white">CUT 2</div>
          </div>

          {/* 3 frames from Clip 3 */}
          <div className="relative aspect-video rounded-md overflow-hidden border border-slate-200 dark:border-slate-700">
            <img src={SAMPLE_VIDEOS.hiker} alt="Clip 3 Frame 1" className="w-full h-full object-cover" />
            <div className="absolute bottom-0.5 right-1 text-[8px] font-mono text-white bg-black/60 px-0.5 rounded">C3-1</div>
          </div>
          <div className="relative aspect-video rounded-md overflow-hidden border border-slate-200 dark:border-slate-700">
            <img src={SAMPLE_VIDEOS.hiker} alt="Clip 3 Frame 2" className="w-full h-full object-cover" />
            <div className="absolute bottom-0.5 right-1 text-[8px] font-mono text-white bg-black/60 px-0.5 rounded">C3-2</div>
          </div>
          <div className="relative aspect-video rounded-md overflow-hidden border border-emerald-500">
            <img src={SAMPLE_VIDEOS.hiker} alt="Clip 3 End" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-emerald-500/20 flex items-center justify-center text-[9px] font-bold text-white">END</div>
          </div>
        </div>
      </div>

      {/* ── White Card 3-Deck Telemetry ── */}
      <div className="hidden grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Deck 1: Combined Timeline Duration */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Merged Timeline</span>
            <span className="px-2 py-0.5 rounded bg-orange-500/10 text-[#FF4200] text-[10px] font-bold font-mono">
              3개 클립 일체화
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-black text-slate-900 dark:text-white font-mono">
              총 {totalDurationSec.toFixed(1)}초 풀버전
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            2.0s + 2.0s + 2.0s = 단일 MP4 파일로 스트림 결합
          </p>
        </div>

        {/* Deck 2: Stream Copy Concat Engine */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Concat Demuxer</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold font-mono">
              스트림 카피 병합
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-black text-slate-900 dark:text-white font-mono">
              무재인코딩 결합
            </span>
            <span className="text-xs text-emerald-600 font-mono font-bold">화질 저하 0%</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            픽셀 재압축 없는 비트스트림 결속으로 원본 4K 화질 유지
          </p>
        </div>

        {/* Deck 3: PTS Audio/Video Sync */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">PTS Retime Sync</span>
            <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-bold font-mono">
              타임라인 정렬
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xs font-bold text-slate-900 dark:text-white font-mono truncate">
              -f concat -safe 0 -c copy
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            타임스탬프 리베이스로 싱크 밀림과 프레임 드랍 효과적 예방
          </p>
        </div>
      </div>
    </div>
  );
}