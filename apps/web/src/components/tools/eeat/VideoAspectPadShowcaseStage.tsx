import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Smartphone,
  Maximize2,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Zap,
  Sliders,
  CheckCircle2,
  ShieldCheck,
  Palette,
  Eye,
  Layers,
  ArrowRight,
  Square,
  RectangleHorizontal,
  RectangleVertical,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';

interface VideoAspectPadShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

// 8개 시네마틱 실사 프레임 썸네일 스트립
const FILM_FRAMES = [
  SAMPLE_VIDEOS.ocean,
  SAMPLE_VIDEOS.drone,
  SAMPLE_VIDEOS.mountain,
  SAMPLE_VIDEOS.city,
  SAMPLE_VIDEOS.skater,
  SAMPLE_VIDEOS.surfer,
  SAMPLE_VIDEOS.campfire,
  SAMPLE_VIDEOS.hiker,
];

interface RatioOption {
  id: string;
  label: string;
  tag: string;
  ratioClass: string;
  outputRes: string;
  paddingDesc: string;
  icon: typeof Smartphone;
}

const RATIO_OPTIONS: RatioOption[] = [
  { id: '9:16', label: '9:16 세로 숏폼', tag: 'Reels / Shorts', ratioClass: 'aspect-[9/16] max-h-[460px] w-auto mx-auto', outputRes: '1080 × 1920', paddingDesc: '상하 +420px 레터박스 여백 패딩', icon: Smartphone },
  { id: '1:1', label: '1:1 정사각', tag: 'Instagram Feed', ratioClass: 'aspect-square max-h-[420px] w-auto mx-auto', outputRes: '1080 × 1080', paddingDesc: '상하 +240px 균일 패딩', icon: Square },
  { id: '4:5', label: '4:5 세로 피드', tag: 'Portrait Post', ratioClass: 'aspect-[4/5] max-h-[440px] w-auto mx-auto', outputRes: '1080 × 1350', paddingDesc: '상하 +375px 세로 최적화', icon: RectangleVertical },
  { id: '16:9', label: '16:9 가로 와이드', tag: 'YouTube Original', ratioClass: 'aspect-[16/9] w-full', outputRes: '1920 × 1080', paddingDesc: '원본 비율 유지 (패딩 0px)', icon: RectangleHorizontal },
];

interface ColorOption {
  id: string;
  name: string;
  hex: string;
  borderClass: string;
  textClass: string;
}

const COLOR_OPTIONS: ColorOption[] = [
  { id: 'black', name: '매트 블랙', hex: '#0B0F17', borderClass: 'border-slate-800', textClass: 'text-white' },
  { id: 'white', name: '퓨어 화이트', hex: '#FFFFFF', borderClass: 'border-slate-300', textClass: 'text-slate-900' },
  { id: 'navy', name: '딥 네이비', hex: '#0F172A', borderClass: 'border-indigo-900', textClass: 'text-white' },
  { id: 'orange', name: '스냅 오렌지', hex: '#FF4200', borderClass: 'border-orange-500', textClass: 'text-white' },
  { id: 'slate', name: '모던 그레이', hex: '#334155', borderClass: 'border-slate-500', textClass: 'text-white' },
];

type Alignment = 'center' | 'top' | 'bottom';

export function VideoAspectPadShowcaseStage({ spec }: VideoAspectPadShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedRatio, setSelectedRatio] = useState<string>('9:16');
  const [selectedColor, setSelectedColor] = useState<ColorOption>(COLOR_OPTIONS[0]);
  const [alignment, setAlignment] = useState<Alignment>('center');
  const [showSafeGuide, setShowSafeGuide] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(2.15);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const clipDurationSec = 6.0;

  // 화면 진입 시 1:1 -> 9:16 자동 시연
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    setSelectedRatio('1:1');
    setIsPlaying(true);

    const timer = setTimeout(() => {
      setSelectedRatio('9:16');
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

  // 타임라인 재생 스위퍼 (1배속 자연스러운 재생)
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

  const currentRatioObj = RATIO_OPTIONS.find((r) => r.id === selectedRatio) || RATIO_OPTIONS[0];

  return (
    <div
      ref={containerRef}
      className="relative rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/95 dark:bg-slate-900/95 p-4 sm:p-6 shadow-xl backdrop-blur-xl space-y-6"
    >
      {/* ── Top Header Deck: Title & Quick Badges ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-orange-500/10 dark:bg-orange-500/20 flex items-center justify-center text-[#FF4200]">
            <Smartphone className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                비디오 화면비 레터박스 여백 패딩 리프레임
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[11px] font-mono font-bold">
                피사체 크롭 0%
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSafeGuide(!showSafeGuide)}
            className={cn(
              "px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-all",
              showSafeGuide
                ? "bg-orange-500/10 border-orange-500/40 text-[#FF4200] shadow-sm"
                : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100"
            )}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>숏폼 안전선 {showSafeGuide ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </div>

      {/* ── Control Bar 1: Target Aspect Ratio Tabs ── */}
      <div className="space-y-2">
        <label className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
          <Maximize2 className="w-3.5 h-3.5 text-[#FF4200]" />
          목표 화면 비율 (Target Aspect Ratio)
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {RATIO_OPTIONS.map((ratio) => {
            const isSelected = selectedRatio === ratio.id;
            const IconComponent = ratio.icon;
            return (
              <button
                key={ratio.id}
                onClick={() => setSelectedRatio(ratio.id)}
                className={cn(
                  "p-3 rounded-xl border text-left transition-all relative overflow-hidden flex flex-col justify-between",
                  isSelected
                    ? "bg-white dark:bg-slate-800 border-[#FF4200] shadow-md ring-2 ring-orange-500/20"
                    : "bg-white/70 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-700/80 hover:bg-white dark:hover:bg-slate-800"
                )}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <IconComponent className={cn("w-4 h-4", isSelected ? "text-[#FF4200]" : "text-slate-500")} />
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      {ratio.label}
                    </span>
                  </div>
                  {isSelected && (
                    <motion.span layoutId="ratioCheck" className="text-[#FF4200]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </motion.span>
                  )}
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-slate-500 dark:text-slate-400">{ratio.tag}</span>
                  <span className={cn("font-bold", isSelected ? "text-[#FF4200]" : "text-slate-600 dark:text-slate-300")}>
                    {ratio.outputRes}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Control Bar 2: Padding Color & Alignment Deck ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Padding Fill Color */}
        <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-2">
          <label className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
            <Palette className="w-3.5 h-3.5 text-[#FF4200]" />
            패딩 여백 색상 (Padding Fill)
          </label>
          <div className="flex items-center gap-2">
            {COLOR_OPTIONS.map((col) => (
              <button
                key={col.id}
                onClick={() => setSelectedColor(col)}
                className={cn(
                  "flex-1 py-1.5 px-2 rounded-lg border text-xs font-medium flex items-center justify-center gap-1.5 transition-all",
                  selectedColor.id === col.id
                    ? "border-orange-500 ring-2 ring-orange-500/20 font-bold shadow-sm"
                    : "border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50"
                )}
              >
                <span
                  className="w-3.5 h-3.5 rounded-full border border-black/20 shadow-inner"
                  style={{ backgroundColor: col.hex }}
                />
                <span className="text-[11px] text-slate-700 dark:text-slate-300 hidden md:inline">
                  {col.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Video Alignment */}
        <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-2">
          <label className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-[#FF4200]" />
            영상 배치 위치 (Alignment)
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(['center', 'top', 'bottom'] as Alignment[]).map((pos) => (
              <button
                key={pos}
                onClick={() => setAlignment(pos)}
                className={cn(
                  "py-1.5 px-2 rounded-lg border text-xs font-medium text-center capitalize transition-all",
                  alignment === pos
                    ? "bg-orange-500/10 border-orange-500/40 text-[#FF4200] font-bold shadow-sm"
                    : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50"
                )}
              >
                {pos === 'center' ? '중앙 정렬 (Center)' : pos === 'top' ? '상단 정렬 (Top)' : '하단 정렬 (Bottom)'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main Showcase Viewport: Adaptive Aspect Ratio Canvas ── */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-300/80 dark:border-slate-800 bg-slate-900/95 shadow-2xl p-4 sm:p-6 flex items-center justify-center min-h-[380px]">
        {/* Background Canvas (Target Aspect Ratio Frame) */}
        <motion.div
          layout
          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          className={cn(
            "relative rounded-xl overflow-hidden shadow-2xl border border-white/10 flex flex-col justify-between transition-colors duration-300",
            currentRatioObj.ratioClass
          )}
          style={{ backgroundColor: selectedColor.hex }}
        >
          {/* Top Padding Area (for top or center alignment) */}
          <div
            className={cn(
              "flex items-center justify-between px-3 py-1.5 text-[10px] font-mono select-none opacity-80",
              selectedColor.id === 'white' ? 'text-slate-700' : 'text-white/70'
            )}
          >
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {currentRatioObj.id} CANVAS
            </span>
            <span className="font-bold">{currentRatioObj.outputRes}</span>
          </div>

          {/* Actual 16:9 Video Layer inside Padded Canvas */}
          <div
            className={cn(
              "w-full transition-all duration-300 relative flex items-center justify-center",
              alignment === 'center' ? 'my-auto' : alignment === 'top' ? 'mt-0 mb-auto' : 'mt-auto mb-0'
            )}
          >
            <div className="relative w-full aspect-video rounded-md overflow-hidden shadow-lg border border-white/20">
              <img
                src={SAMPLE_VIDEOS.ocean}
                alt="16:9 Original Ocean Landscape Video"
                className="w-full h-full object-cover"
              />

              {/* Original Aspect Overlay Indicator */}
              <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/60 backdrop-blur-md border border-white/20 text-white font-mono text-[10px] flex items-center gap-1">
                <span>16:9 ORIGINAL (1920×1080)</span>
              </div>

              {/* Playing Status Pill */}
              <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-emerald-500/80 backdrop-blur-md text-white font-mono text-[10px] flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                <span>60 FPS PASS-THROUGH</span>
              </div>
            </div>
          </div>

          {/* Safe Zone Overlay for 9:16 Shorts */}
          <AnimatePresence>
            {showSafeGuide && selectedRatio === '9:16' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 pointer-events-none border-2 border-dashed border-red-500/40 rounded-xl flex flex-col justify-between p-3"
              >
                {/* Top Safe Margin */}
                <div className="text-[10px] font-mono text-red-400 bg-red-950/60 px-1.5 py-0.5 rounded w-fit border border-red-500/30">
                  ▲ 상단 헤더 안전영역 (여백 140px)
                </div>

                {/* Right UI Icons Dummy */}
                <div className="self-end space-y-2 pr-1">
                  <div className="w-6 h-6 rounded-full bg-white/20 border border-white/40 flex items-center justify-center text-[9px] text-white">❤️</div>
                  <div className="w-6 h-6 rounded-full bg-white/20 border border-white/40 flex items-center justify-center text-[9px] text-white">💬</div>
                  <div className="w-6 h-6 rounded-full bg-white/20 border border-white/40 flex items-center justify-center text-[9px] text-white">↗️</div>
                </div>

                {/* Bottom Caption Safe Zone */}
                <div className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded w-fit border border-emerald-500/30">
                  ▼ 하단 자막/사운드 안전영역
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Padding Area Label */}
          <div
            className={cn(
              "flex items-center justify-between px-3 py-1.5 text-[10px] font-mono select-none opacity-80",
              selectedColor.id === 'white' ? 'text-slate-700' : 'text-white/70'
            )}
          >
            <span>{currentRatioObj.paddingDesc}</span>
            <span className="text-[#FF4200] font-bold">브라우저 우선</span>
          </div>
        </motion.div>

        {/* Global Play/Pause Control Floating Button */}
        <div className="absolute bottom-4 left-6 flex items-center gap-3 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 text-white z-10">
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
            8프레임 시네마틱 타임라인 스트립 (패딩 영역 보존)
          </span>
          <span className="text-slate-400">
            원본 프레임레이트 타임라인 동기화
          </span>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
          {FILM_FRAMES.map((frame, idx) => (
            <div
              key={idx}
              className="relative aspect-video rounded-md overflow-hidden border border-slate-200 dark:border-slate-700 group hover:border-[#FF4200] transition-colors"
            >
              <img src={frame} alt={`Frame ${idx + 1}`} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
              <div className="absolute bottom-0.5 right-1 text-[9px] font-mono text-white bg-black/60 px-1 rounded">
                00:0{idx}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── White Card 3-Deck Telemetry ── */}
      <div className="hidden grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Deck 1: Aspect Conversion */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Aspect Reframe</span>
            <span className="px-2 py-0.5 rounded bg-orange-500/10 text-[#FF4200] text-[10px] font-bold font-mono">
              비율 변환
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-black text-slate-900 dark:text-white font-mono">
              16:9 ➔ {currentRatioObj.id}
            </span>
            <span className="text-xs text-slate-500 font-mono">({currentRatioObj.outputRes})</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            피사체 잘림(Crop) 없이 전체 구도를 유지하며 안전 마진 적용
          </p>
        </div>

        {/* Deck 2: Padding Geometry */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Padding Geometry</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold font-mono">
              {selectedColor.name}
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-black text-slate-900 dark:text-white font-mono">
              {selectedRatio === '9:16' ? '상하 +420px' : selectedRatio === '1:1' ? '상하 +240px' : '0px 무여백'}
            </span>
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-mono font-bold">오차 0px</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {alignment === 'center' ? '상하 균등 대칭 패딩' : alignment === 'top' ? '상단 밀착 하단 여백 패딩' : '하단 밀착 상단 여백 패딩'}
          </p>
        </div>

        {/* Deck 3: WASM FFmpeg Stream */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">FFMPEG FILTER ENGINE</span>
            <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-bold font-mono">
              FFmpeg 패딩
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-bold text-slate-900 dark:text-white font-mono truncate">
              pad={currentRatioObj.outputRes.replace(' × ', ':')}:(ow-iw)/2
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