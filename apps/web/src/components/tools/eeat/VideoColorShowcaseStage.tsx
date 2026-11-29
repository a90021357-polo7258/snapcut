import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Palette,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Zap,
  Sliders,
  Sun,
  Contrast,
  Droplet,
  SplitSquareVertical,
  CheckCircle2,
  ShieldCheck,
  Eye,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';

interface VideoColorShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

// 8개 시네마틱 실사 프레임 썸네일 스트립
const FILM_FRAMES = [
  SAMPLE_VIDEOS.ocean,
  SAMPLE_VIDEOS.surfer,
  SAMPLE_VIDEOS.city,
  SAMPLE_VIDEOS.skater,
  SAMPLE_VIDEOS.mountain,
  SAMPLE_VIDEOS.drone,
  SAMPLE_VIDEOS.campfire,
  SAMPLE_VIDEOS.hiker,
];

interface ColorPreset {
  id: string;
  label: string;
  tag: string;
  brightness: number;
  contrast: number;
  saturation: number;
  gamma: number;
  cssFilter: string;
  desc: string;
}

const COLOR_PRESETS: ColorPreset[] = [
  {
    id: 'original',
    label: '원본 (1:1 Bypass)',
    tag: 'Raw Rec.709',
    brightness: 0,
    contrast: 1.0,
    saturation: 1.0,
    gamma: 1.0,
    cssFilter: 'none',
    desc: '무보정 원본 카메라 센서 비디오',
  },
  {
    id: 'cinematic',
    label: '시네마틱 틸&오렌지',
    tag: 'Teal & Orange',
    brightness: 0.04,
    contrast: 1.25,
    saturation: 1.35,
    gamma: 1.05,
    cssFilter: 'contrast(1.22) saturate(1.35) brightness(1.04) hue-rotate(-8deg)',
    desc: '할리우드 영화 특유의 풍부한 암부와 따뜻한 피부톤',
  },
  {
    id: 'golden',
    label: '골든아워 웜톤',
    tag: 'Golden Hour',
    brightness: 0.08,
    contrast: 1.15,
    saturation: 1.4,
    gamma: 1.1,
    cssFilter: 'contrast(1.15) saturate(1.4) brightness(1.08) sepia(0.18)',
    desc: '노을빛의 따스하고 감성적인 브이로그 톤앤매너',
  },
  {
    id: 'vivid',
    label: '비비드 HDR',
    tag: 'Vivid HDR',
    brightness: 0.02,
    contrast: 1.3,
    saturation: 1.55,
    gamma: 0.95,
    cssFilter: 'contrast(1.3) saturate(1.55) brightness(1.02)',
    desc: '풍경과 바다의 색채를 극대화하는 선명한 HDR 룩',
  },
  {
    id: 'noir',
    label: '필름 느와르 흑백',
    tag: 'Film Noir B&W',
    brightness: 0.0,
    contrast: 1.45,
    saturation: 0.0,
    gamma: 1.0,
    cssFilter: 'grayscale(1) contrast(1.45) brightness(1.0)',
    desc: '깊은 콘트라스트의 클래식 35mm 흑백 필름 질감',
  },
];

export function VideoColorShowcaseStage({ spec }: VideoColorShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedPresetId, setSelectedPresetId] = useState<string>('cinematic');
  const [brightness, setBrightness] = useState<number>(0.04);
  const [contrast, setContrast] = useState<number>(1.25);
  const [saturation, setSaturation] = useState<number>(1.35);
  const [gamma, setGamma] = useState<number>(1.05);

  const [splitPos, setSplitPos] = useState<number>(50); // Before/After 스플릿 비율 (0~100)
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(2.40);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const originalDurationSec = 14.8;

  // 프리셋 선택 핸들러
  const handleSelectPreset = (preset: ColorPreset) => {
    setSelectedPresetId(preset.id);
    setBrightness(preset.brightness);
    setContrast(preset.contrast);
    setSaturation(preset.saturation);
    setGamma(preset.gamma);
  };

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 스플릿 슬라이더 자동 스윕
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    // 1단계: 0%에서 시작
    setSplitPos(0);
    setIsPlaying(true);

    // 2단계: 0.6초에 걸쳐 50% 중앙으로 부드럽게 스윕
    const startTime = performance.now();
    const duration = 1200;

    const animateSweep = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setSplitPos(eased * 50);

      if (progress < 1) {
        requestAnimationFrame(animateSweep);
      }
    };

    requestAnimationFrame(animateSweep);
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

  // 동적 CSS 필터 계산 (엔진 1:1 정합)
  const computedFilter = `contrast(${contrast}) saturate(${saturation}) brightness(${1 + brightness}) ${
    selectedPresetId === 'golden' ? 'sepia(0.18)' : selectedPresetId === 'noir' ? 'grayscale(1)' : ''
  }`;

  const activePreset = COLOR_PRESETS.find((p) => p.id === selectedPresetId) || COLOR_PRESETS[1];

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-slate-50/95 dark:bg-slate-900/95 p-4 sm:p-6 md:p-8 space-y-6 select-none overflow-hidden"
    >
      {/* ── 1. Top Telemetry & Precision Hub (화이트 카드 덱) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-3.5 h-3.5 rounded-full bg-cyan-500 animate-pulse shadow-[0_0_12px_rgba(6,182,212,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">
                실시간 하드웨어 가속 비디오 컬러 그레이딩
              </span>
              <span className="px-2 py-0.5 rounded-md bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-800/60 font-mono text-[10px] font-bold">
                COLOR FILTER ENGINE
              </span>
            </div>
            </div>
        </div>

        {/* 5대 시네마틱 컬러 프리셋 탭 */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {COLOR_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleSelectPreset(preset)}
              className={cn(
                "px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer",
                selectedPresetId === preset.id
                  ? "bg-cyan-600 text-white shadow-sm"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              )}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── 2. Cinematic Video Viewport with Split-Screen Before/After (단일 고화질 실사 비디오) ── */}
      <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden bg-slate-950 border border-slate-200/80 dark:border-white/10 shadow-xl group aspect-video sm:h-[380px] md:h-[440px] flex items-center justify-center">
        {/* 안정된 단일 고화질 실사 비디오 (파도/에메랄드 해변 실사 에셋) */}
        {/* Before 레이어 (원본, 왼쪽 영역) */}
        <div className="absolute inset-0 w-full h-full">
          <img
            src={SAMPLE_VIDEOS.ocean}
            alt="Original Raw Video Frame"
            className="w-full h-full object-cover"
          />
        </div>

        {/* After 레이어 (컬러 보정본, 오른쪽 영역, clip-path로 분할 표시) */}
        <div
          className="absolute inset-0 w-full h-full overflow-hidden"
          style={{
            clipPath: `polygon(${splitPos}% 0, 100% 0, 100% 100%, ${splitPos}% 100%)`,
          }}
        >
          <img
            src={SAMPLE_VIDEOS.ocean}
            alt="Graded Video Frame"
            className="w-full h-full object-cover"
            style={{
              filter: computedFilter,
            }}
          />
        </div>

        {/* 분할선 (Split Divider) & 드래그 핸들 */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white z-20 shadow-[0_0_10px_rgba(255,255,255,0.8)] pointer-events-none"
          style={{ left: `${splitPos}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-slate-900/90 text-white border-2 border-white flex items-center justify-center shadow-lg pointer-events-auto cursor-ew-resize">
            <SplitSquareVertical className="w-4 h-4 text-cyan-400" />
          </div>
        </div>

        {/* 스플릿 슬라이더 인터랙션 투명 히트박스 */}
        <input
          type="range"
          min="0"
          max="100"
          value={splitPos}
          onChange={(e) => setSplitPos(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-25"
          aria-label="Before/After Split Slider"
        />

        {/* HUD 그라데이션 오버레이 */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/60 pointer-events-none" />

        {/* ── Top HUD Badges ── */}
        <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10 pointer-events-none">
          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-white font-mono text-xs flex items-center gap-2 shadow-lg">
              <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-cyan-400 animate-pulse' : 'bg-slate-400'}`} />
              <span className="font-bold tracking-wider">{formatTimecode(currentTimeSec)}</span>
              <span className="text-white/40">/</span>
              <span className="text-white/60">00:14.80</span>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-cyan-400 font-mono text-xs shadow-lg">
              <Palette className="w-3.5 h-3.5" />
              <span className="font-bold">{activePreset.tag}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-xl bg-cyan-600 text-white font-mono text-xs font-black shadow-lg flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              BEFORE vs AFTER ({Math.round(splitPos)}%)
            </span>
          </div>
        </div>

        {/* 좌측 BEFORE / 우측 AFTER 라벨 */}
        <div className="absolute top-16 left-4 z-10 pointer-events-none">
          <span className="px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md text-white/70 font-mono text-[11px] font-bold border border-white/10">
            BEFORE (원본)
          </span>
        </div>
        <div className="absolute top-16 right-4 z-10 pointer-events-none">
          <span className="px-2.5 py-1 rounded-md bg-cyan-500/80 backdrop-blur-md text-white font-mono text-[11px] font-bold border border-cyan-400/30">
            AFTER ({activePreset.tag})
          </span>
        </div>

        {/* ── Center Shutter Play/Pause Button ── */}
        <button
          type="button"
          onClick={() => setIsPlaying(!isPlaying)}
          className="relative z-30 w-16 h-16 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center shadow-2xl backdrop-blur-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1 text-cyan-400" />}
        </button>

        {/* ── Bottom HUD Footer ── */}
        <div className="absolute bottom-4 inset-x-4 flex items-center justify-between text-xs font-mono text-white/80 z-10 pointer-events-none">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-cyan-300 font-bold">
              COLOR PROFILE: Rec.709 sRGB · 10-bit Depth
            </span>
          </div>
          <span className="hidden sm:inline-block text-white/60">
            좌우 슬라이더를 드래그하여 전후 차이를 비교하세요
          </span>
        </div>
      </div>

      {/* ── 3. Filmstrip Timeline Deck (8프레임 실사 썸네일 스트립) ── */}
      <div className="hidden p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
            <Sliders className="w-4 h-4 text-cyan-600" />
            <span>정밀 컬러 파라미터 (엔진 1:1 동기화 슬라이더)</span>
          </div>
          <span className="text-xs font-mono text-slate-500">
            {formatTimecode(currentTimeSec)} / 00:14.80 ({progressPercent.toFixed(0)}%)
          </span>
        </div>

        {/* 4대 정밀 파라미터 미니 슬라이더 바 */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          {/* 밝기 */}
          <div className="space-y-1 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                <Sun className="w-3 h-3 text-amber-500" /> 밝기
              </span>
              <span className="font-bold text-slate-900 dark:text-white">
                {brightness > 0 ? `+${brightness.toFixed(2)}` : brightness.toFixed(2)}
              </span>
            </div>
            <input
              type="range"
              min="-0.5"
              max="0.5"
              step="0.02"
              value={brightness}
              onChange={(e) => {
                setBrightness(Number(e.target.value));
                setSelectedPresetId('custom');
              }}
              className="w-full accent-cyan-600 cursor-pointer h-1.5"
            />
          </div>

          {/* 대비 */}
          <div className="space-y-1 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                <Contrast className="w-3 h-3 text-indigo-500" /> 대비
              </span>
              <span className="font-bold text-slate-900 dark:text-white">
                {contrast.toFixed(2)}x
              </span>
            </div>
            <input
              type="range"
              min="0.5"
              max="2.5"
              step="0.05"
              value={contrast}
              onChange={(e) => {
                setContrast(Number(e.target.value));
                setSelectedPresetId('custom');
              }}
              className="w-full accent-cyan-600 cursor-pointer h-1.5"
            />
          </div>

          {/* 채도 */}
          <div className="space-y-1 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                <Droplet className="w-3 h-3 text-rose-500" /> 채도
              </span>
              <span className="font-bold text-slate-900 dark:text-white">
                {saturation.toFixed(2)}x
              </span>
            </div>
            <input
              type="range"
              min="0.0"
              max="2.5"
              step="0.05"
              value={saturation}
              onChange={(e) => {
                setSaturation(Number(e.target.value));
                setSelectedPresetId('custom');
              }}
              className="w-full accent-cyan-600 cursor-pointer h-1.5"
            />
          </div>

          {/* 감마 */}
          <div className="space-y-1 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                <Eye className="w-3 h-3 text-emerald-500" /> 감마
              </span>
              <span className="font-bold text-slate-900 dark:text-white">
                {gamma.toFixed(2)}
              </span>
            </div>
            <input
              type="range"
              min="0.5"
              max="2.0"
              step="0.05"
              value={gamma}
              onChange={(e) => {
                setGamma(Number(e.target.value));
                setSelectedPresetId('custom');
              }}
              className="w-full accent-cyan-600 cursor-pointer h-1.5"
            />
          </div>
        </div>

        {/* 8개 프레임 실사 썸네일 스트립 */}
        <div className="relative pt-2">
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
                  style={{
                    filter: computedFilter,
                  }}
                />
              </div>
            ))}
          </div>

          {/* 재생 헤드 (Playhead Needle) */}
          <div
            className="absolute top-1 bottom-1 w-1 bg-cyan-500 z-10 pointer-events-none rounded-full shadow-[0_0_10px_rgba(6,182,212,0.9)] transition-all duration-75"
            style={{ left: `${Math.min(99, Math.max(1, progressPercent))}%` }}
          >
            <div className="w-3 h-3 rounded-full bg-cyan-500 -ml-1 -mt-1 shadow-md" />
          </div>
        </div>
      </div>

      {/* ── 4. Bottom 3-Deck Precision Telemetry Cards (정갈한 화이트 카드 덱) ── */}
      <div className="hidden grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 카드 1: 비파괴 컬러 파이프라인 */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Non-Destructive</span>
            <Sparkles className="w-4 h-4 text-cyan-600" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            Rec.709 색역 보존
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            영상 데이터의 밴딩(Banding) 현상을 방지하는 10-bit 연산 파이프라인으로 화질 손상 없이 명암비를 극대화합니다.
          </p>
        </div>

        {/* 카드 2: 실시간 하드웨어 가속 */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Hardware Acceleration</span>
            <Zap className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            실시간 색감 프리뷰
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            브라우저 미리보기와 FFmpeg 서버 인코딩 파이프라인으로 영상의 색감·밝기·대비를 정밀하게 보정해 출력합니다.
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
            HTTPS 암호화 전송으로 안전하게 처리되며, 업로드된 영상은 처리 후 약 1시간 내 자동 삭제됩니다.
          </p>
        </div>
      </div>
    </div>
  );
}