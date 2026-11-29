import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Flame,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Zap,
  Sliders,
  CheckCircle2,
  ShieldCheck,
  Type,
  Palette,
  Layers,
  Eye,
  Check,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';

interface VideoBurnSubtitlesShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

// 8개 시네마틱 실사 프레임 썸네일 스트립
const FILM_FRAMES = [
  SAMPLE_VIDEOS.ocean,
  SAMPLE_VIDEOS.surfer,
  SAMPLE_VIDEOS.drone,
  SAMPLE_VIDEOS.skater,
  SAMPLE_VIDEOS.mountain,
  SAMPLE_VIDEOS.city,
  SAMPLE_VIDEOS.campfire,
  SAMPLE_VIDEOS.hiker,
];

interface StylePreset {
  id: string;
  name: string;
  tag: string;
  textClass: string;
  strokeClass: string;
  bgClass: string;
  fontDesc: string;
}

const STYLE_PRESETS: StylePreset[] = [
  {
    id: 'yellow-stroke',
    name: '숏폼 시그니처 옐로우 (추천)',
    tag: 'TikTok / Reels',
    textClass: 'text-[#FFE500]',
    strokeClass: '[text-shadow:_0_2px_0_#000,_0_-2px_0_#000,_2px_0_0_#000,_-2px_0_0_#000,_2px_2px_0_#000,_-2px_-2px_0_#000,_2px_-2px_0_#000,_-2px_2px_0_#000]',
    bgClass: 'bg-transparent',
    fontDesc: '시선 집중 굵은 외곽선 옐로우 폰트',
  },
  {
    id: 'pure-white',
    name: '모던 미니멀 화이트',
    tag: 'YouTube Vlog',
    textClass: 'text-white',
    strokeClass: 'drop-shadow-[0_4px_8px_rgba(0,0,0,0.85)]',
    bgClass: 'bg-transparent',
    fontDesc: '은은한 소프트 섀도우 미니멀 화이트',
  },
  {
    id: 'black-box',
    name: '블랙 박스 하이라이트',
    tag: 'News / Interview',
    textClass: 'text-white',
    strokeClass: '',
    bgClass: 'bg-black/80 px-4 py-1.5 rounded-lg border border-white/20 shadow-xl',
    fontDesc: '가독성 극대화 반투명 블랙 박스',
  },
  {
    id: 'cyan-glow',
    name: '네온 사이언 글로우',
    tag: 'Trendy Tech',
    textClass: 'text-cyan-300',
    strokeClass: 'drop-shadow-[0_0_12px_rgba(34,211,238,0.9)]',
    bgClass: 'bg-transparent',
    fontDesc: '미래지향적 네온 발광 자막 스타일',
  },
];

type FontSizeOption = 'sm' | 'md' | 'lg';

export function VideoBurnSubtitlesShowcaseStage({ spec }: VideoBurnSubtitlesShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedStyle, setSelectedStyle] = useState<string>('yellow-stroke');
  const [fontSize, setFontSize] = useState<FontSizeOption>('md');
  const [isHardsubbed, setIsHardsubbed] = useState<boolean>(true); // A/B 비교: 자막 없음 vs 하드서브 각인
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(2.15);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const clipDurationSec = 5.6;

  // 화면 진입 시 자막 미각인 -> 하드서브 각인 전환 자동 시연
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    setIsHardsubbed(false);
    setIsPlaying(true);

    const timer = setTimeout(() => {
      setIsHardsubbed(true);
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

  const currentPreset = STYLE_PRESETS.find((p) => p.id === selectedStyle) || STYLE_PRESETS[0];

  return (
    <div
      ref={containerRef}
      className="relative rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/95 dark:bg-slate-900/95 p-4 sm:p-6 shadow-xl backdrop-blur-xl space-y-6"
    >
      {/* ── Top Header Deck: Title & A/B Switcher ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-orange-500/10 dark:bg-orange-500/20 flex items-center justify-center text-[#FF4200]">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                비디오 프레임 자막 각인 (하드서브)
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[11px] font-mono font-bold">
                SNS 폰트 유실 0%
              </span>
            </div>
          </div>
        </div>

        {/* A/B Switcher */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
          <button
            onClick={() => setIsHardsubbed(false)}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5",
              !isHardsubbed
                ? "bg-slate-900 text-white shadow-sm"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            )}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>자막 미표시 원본</span>
          </button>
          <button
            onClick={() => setIsHardsubbed(true)}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5",
              isHardsubbed
                ? "bg-[#FF4200] text-white shadow-md shadow-orange-500/20"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            )}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>하드서브 번인 완료본 (추천)</span>
          </button>
        </div>
      </div>

      {/* ── Control Bar 1: Subtitle Style Presets ── */}
      <div className="space-y-2">
        <label className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
          <Palette className="w-3.5 h-3.5 text-[#FF4200]" />
          자막 타이포그래피 프리셋 (Typography Preset)
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {STYLE_PRESETS.map((preset) => {
            const isSelected = selectedStyle === preset.id;
            return (
              <button
                key={preset.id}
                onClick={() => setSelectedStyle(preset.id)}
                className={cn(
                  "p-3 rounded-xl border text-left transition-all relative overflow-hidden flex flex-col justify-between",
                  isSelected
                    ? "bg-white dark:bg-slate-800 border-[#FF4200] shadow-md ring-2 ring-orange-500/20"
                    : "bg-white/70 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-700/80 hover:bg-white dark:hover:bg-slate-800"
                )}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    {preset.name}
                  </span>
                  {isSelected && (
                    <motion.span layoutId="presetCheck" className="text-[#FF4200]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </motion.span>
                  )}
                </div>
                <div className="text-[11px] font-mono text-[#FF4200] font-bold">
                  {preset.tag}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                  {preset.fontDesc}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Control Bar 2: Font Size Controls ── */}
      <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
            <Type className="w-3.5 h-3.5 text-[#FF4200]" />
            자막 크기 (Font Size)
          </label>
          <span className="text-xs font-mono font-bold text-[#FF4200]">
            {fontSize === 'sm' ? '24px (소형)' : fontSize === 'md' ? '32px (중형 표준)' : '44px (대형 쇼츠)'}
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: 'sm', label: '소형 (24px)', desc: '다큐/자연물' },
            { id: 'md', label: '중형 (32px 추천)', desc: '유튜브 가로 표준' },
            { id: 'lg', label: '대형 (44px)', desc: '틱톡/쇼츠 세로 최적화' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setFontSize(item.id as FontSizeOption)}
              className={cn(
                "py-2 px-3 rounded-lg border text-xs font-medium text-center transition-all flex flex-col items-center justify-center gap-0.5",
                fontSize === item.id
                  ? "bg-orange-500/10 border-orange-500/40 text-[#FF4200] font-bold shadow-sm"
                  : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50"
              )}
            >
              <span>{item.label}</span>
              <span className="text-[10px] opacity-75">{item.desc}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ── Main Showcase Viewport: Video Stream with Hardsubbed Subtitle Layer ── */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-300/80 dark:border-slate-800 bg-slate-900/95 shadow-2xl p-4 sm:p-6 flex items-center justify-center min-h-[380px]">
        <div className="relative w-full max-w-4xl aspect-video rounded-xl overflow-hidden shadow-2xl border border-white/20 select-none">
          {/* Main Ocean Video Stream */}
          <img
            src={SAMPLE_VIDEOS.ocean}
            alt="Ocean Video with Burned Subtitles"
            className="w-full h-full object-cover"
          />

          {/* Top Video Specs Badge */}
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/60 backdrop-blur-md border border-white/20 text-white font-mono text-[11px] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>4K 60FPS 픽셀 레벨 하드서브 각인 (-vf subtitles)</span>
          </div>

          {/* Hardsubbed Subtitle Overlay on Video Frame */}
          <AnimatePresence>
            {isHardsubbed && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute bottom-12 left-4 right-4 flex items-center justify-center pointer-events-none"
              >
                <div
                  className={cn(
                    "text-center transition-all duration-300",
                    currentPreset.bgClass
                  )}
                >
                  <p
                    className={cn(
                      "font-black tracking-tight leading-tight",
                      currentPreset.textClass,
                      currentPreset.strokeClass,
                      fontSize === 'sm'
                        ? 'text-sm sm:text-base md:text-xl'
                        : fontSize === 'md'
                        ? 'text-base sm:text-xl md:text-2xl'
                        : 'text-xl sm:text-2xl md:text-3xl'
                    )}
                  >
                    영상 프레임에 자막을 직접 합성해 다양한 SNS 플랫폼에서 일관되게 표시됩니다.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Telemetry Tag */}
          <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-white/80 font-mono text-[10px] flex items-center gap-1.5">
            <span>각인 상태: {isHardsubbed ? '하드서브 각인 완료' : '미각인'}</span>
            <span className="text-orange-400 font-bold">| 스타일: {currentPreset.name}</span>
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
            8프레임 픽셀 하드서브 각인 타임라인 스트립
          </span>
          <span className="text-slate-400">
            전체 프레임 안티앨리어싱 보존
          </span>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
          {FILM_FRAMES.map((frame, idx) => (
            <div
              key={idx}
              className="relative aspect-video rounded-md overflow-hidden border border-slate-200 dark:border-slate-700 group hover:border-[#FF4200] transition-colors"
            >
              <img src={frame} alt={`Frame ${idx + 1}`} className="w-full h-full object-cover" />
              {/* Burned Subtitle Text on each frame */}
              <div className="absolute bottom-1 left-1 right-1 text-center">
                <span className="text-[7px] font-bold text-yellow-300 bg-black/60 px-0.5 rounded">
                  자막 각인
                </span>
              </div>
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
              <div className="absolute top-0.5 left-1 text-[8px] font-mono text-white bg-black/60 px-0.5 rounded">
                00:0{idx}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── White Card 3-Deck Telemetry ── */}
      <div className="hidden grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Deck 1: Pixel Level Hardsub Engine */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Hardsub Engine</span>
            <span className="px-2 py-0.5 rounded bg-orange-500/10 text-[#FF4200] text-[10px] font-bold font-mono">
              RGBA 픽셀 각인
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-black text-slate-900 dark:text-white font-mono">
              폰트 깨짐 없는 고정 표시
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            외장 자막 파일 없이 영상 단일 파일로 릴스·틱톡·스마트TV 폭넓은 호환
          </p>
        </div>

        {/* Deck 2: Typography Anti-Aliasing */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Typography Engine</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold font-mono">
              {currentPreset.name}
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-black text-slate-900 dark:text-white font-mono">
              Sub-Pixel 자막 렌더
            </span>
            <span className="text-xs text-emerald-600 font-mono font-bold">뭉개짐 0%</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            선명한 글자 외곽선과 그림자로 어떤 배경 영상에서도 높은 가독성 확보
          </p>
        </div>

        {/* Deck 3: WASM Subtitles Filter */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">FFMPEG FILTER PIPELINE</span>
            <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-bold font-mono">
              FFmpeg 번인
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xs font-bold text-slate-900 dark:text-white font-mono truncate">
              -vf subtitles=sub.srt:force_style='FontSize=32'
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