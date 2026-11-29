import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Minimize2,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Zap,
  Sliders,
  CheckCircle2,
  ShieldCheck,
  SplitSquareVertical,
  HardDrive,
  Cpu,
  Layers,
  ArrowDown,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';

interface VideoCompressShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

// 8개 시네마틱 실사 프레임 썸네일 스트립
const FILM_FRAMES = [
  SAMPLE_VIDEOS.mountain,
  SAMPLE_VIDEOS.drone,
  SAMPLE_VIDEOS.ocean,
  SAMPLE_VIDEOS.city,
  SAMPLE_VIDEOS.skater,
  SAMPLE_VIDEOS.campfire,
  SAMPLE_VIDEOS.surfer,
  SAMPLE_VIDEOS.hiker,
];

type QualityOption = 'light' | 'balanced' | 'strong';
type ResolutionOption = 'original' | '1080p' | '720p' | '480p';

interface CompressTier {
  quality: QualityOption;
  label: string;
  tag: string;
  crf: number;
  originalMb: number;
  compressedMb: number;
  savePercent: number;
  bitrate: string;
  desc: string;
}

const COMPRESS_TIERS: CompressTier[] = [
  {
    quality: 'light',
    label: '최고화질 (Light)',
    tag: 'CRF 18',
    crf: 18,
    originalMb: 540,
    compressedMb: 297,
    savePercent: 45,
    bitrate: '26.4 Mbps',
    desc: '전문 영상 보관 및 대형 디스플레이용 최고화질 압축',
  },
  {
    quality: 'balanced',
    label: '표준 밸런스 (추천)',
    tag: 'CRF 23',
    crf: 23,
    originalMb: 540,
    compressedMb: 48,
    savePercent: 91,
    bitrate: '4.2 Mbps',
    desc: '화질 저하를 최소화한 권장 CRF 압축 비율',
  },
  {
    quality: 'strong',
    label: '최대 압축 (Strong)',
    tag: 'CRF 28',
    crf: 28,
    originalMb: 540,
    compressedMb: 27,
    savePercent: 95,
    bitrate: '2.4 Mbps',
    desc: '이메일 첨부, 메신저 전송을 위한 극대화 용량 절감',
  },
];

export function VideoCompressShowcaseStage({ spec }: VideoCompressShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedQuality, setSelectedQuality] = useState<QualityOption>('balanced');
  const [selectedResolution, setSelectedResolution] = useState<ResolutionOption>('original');
  const [splitPos, setSplitPos] = useState<number>(50); // Before/After 스플릿 비율 (0~100)
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(2.80);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const originalDurationSec = 14.8;

  // [Option A] 하이브리드 모션: 화면 진입 시 0% -> 50% 자동 스윕
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    setSplitPos(0);
    setIsPlaying(true);

    const startTime = performance.now();
    const duration = 1200;

    const animateSweep = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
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

  const currentTier = COMPRESS_TIERS.find((t) => t.quality === selectedQuality) || COMPRESS_TIERS[1];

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
                지능형 CRF 고효율 비디오 압축 엔진
              </span>
              <span className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60 font-mono text-[10px] font-bold">
                -{currentTier.savePercent}% SLIM
              </span>
            </div>
            </div>
        </div>

        {/* 3대 품질 티어 탭 & 해상도 셀렉트 */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {COMPRESS_TIERS.map((tier) => (
            <button
              key={tier.quality}
              type="button"
              onClick={() => {
                autoSweepTriggeredRef.current = true;
                setSelectedQuality(tier.quality);
              }}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer",
                selectedQuality === tier.quality
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              )}
            >
              {tier.label}
            </button>
          ))}

          <div className="h-5 w-px bg-slate-200 dark:bg-slate-700 mx-1 hidden sm:block" />

          {/* 해상도 칩 */}
          {(['original', '1080p', '720p'] as ResolutionOption[]).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setSelectedResolution(r)}
              className={cn(
                "px-2.5 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer",
                selectedResolution === r
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-bold"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
              )}
            >
              {r === 'original' ? '원본 4K' : r.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* ── 2. Cinematic Video Viewport with Split-Screen Before/After (단일 실사 비디오) ── */}
      <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden bg-slate-950 border border-slate-200/80 dark:border-white/10 shadow-xl group aspect-video sm:h-[380px] md:h-[440px] flex items-center justify-center">
        {/* 안정된 단일 고화질 실사 비디오 (설산 풍경 실사 에셋) */}
        {/* Before 레이어 (원본 4K, 540MB, 왼쪽 영역) */}
        <div className="absolute inset-0 w-full h-full">
          <img
            src={SAMPLE_VIDEOS.mountain}
            alt="Original 4K Video Frame"
            className="w-full h-full object-cover"
          />
        </div>

        {/* After 레이어 (CRF 압축본, 48MB, 오른쪽 영역, clip-path로 분할 표시) */}
        <div
          className="absolute inset-0 w-full h-full overflow-hidden"
          style={{
            clipPath: `polygon(${splitPos}% 0, 100% 0, 100% 100%, ${splitPos}% 100%)`,
          }}
        >
          <img
            src={SAMPLE_VIDEOS.mountain}
            alt="CRF Compressed Video Frame"
            className="w-full h-full object-cover"
          />
        </div>

        {/* 분할선 (Split Divider) & 드래그 핸들 */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white z-20 shadow-[0_0_10px_rgba(255,255,255,0.8)] pointer-events-none"
          style={{ left: `${splitPos}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-slate-900/90 text-white border-2 border-white flex items-center justify-center shadow-lg pointer-events-auto cursor-ew-resize">
            <SplitSquareVertical className="w-4 h-4 text-emerald-400" />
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
              <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-emerald-400 animate-pulse' : 'bg-slate-400'}`} />
              <span className="font-bold tracking-wider">{formatTimecode(currentTimeSec)}</span>
              <span className="text-white/40">/</span>
              <span className="text-white/60">00:14.80</span>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-emerald-400 font-mono text-xs shadow-lg">
              <HardDrive className="w-3.5 h-3.5" />
              <span className="font-bold">{currentTier.originalMb}MB ➔ {currentTier.compressedMb}MB (-{currentTier.savePercent}%)</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-xl bg-emerald-600 text-white font-mono text-xs font-black shadow-lg flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              육안 화질 차이 0% ({Math.round(splitPos)}%)
            </span>
          </div>
        </div>

        {/* 좌측 BEFORE / 우측 AFTER 라벨 */}
        <div className="absolute top-16 left-4 z-10 pointer-events-none">
          <span className="px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md text-white/70 font-mono text-[11px] font-bold border border-white/10">
            BEFORE (원본 540MB · 48Mbps)
          </span>
        </div>
        <div className="absolute top-16 right-4 z-10 pointer-events-none">
          <span className="px-2.5 py-1 rounded-md bg-emerald-600/80 backdrop-blur-md text-white font-mono text-[11px] font-bold border border-emerald-400/30">
            AFTER ({currentTier.compressedMb}MB · -{currentTier.savePercent}% 절감)
          </span>
        </div>

        {/* ── Center Shutter Play/Pause Button ── */}
        <button
          type="button"
          onClick={() => setIsPlaying(!isPlaying)}
          className="relative z-30 w-16 h-16 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center shadow-2xl backdrop-blur-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1 text-emerald-400" />}
        </button>

        {/* ── Bottom HUD Footer ── */}
        <div className="absolute bottom-4 inset-x-4 flex items-center justify-between text-xs font-mono text-white/80 z-10 pointer-events-none">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-emerald-300 font-bold">
              COMPRESSION RATIO: {currentTier.originalMb}MB ➔ {currentTier.compressedMb}MB (최대 {currentTier.savePercent}% 절감)
            </span>
          </div>
          <span className="hidden sm:inline-block text-white/60">
            슬라이더를 좌우로 밀어 원본과 압축본의 화질을 비교하세요
          </span>
        </div>
      </div>

      {/* ── 3. Filmstrip Timeline Deck (8프레임 실사 썸네일 스트립) ── */}
      <div className="hidden p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
            <Sliders className="w-4 h-4 text-emerald-600" />
            <span>비디오 프레임 버퍼 타임라인 (H.264/H.265 지능형 키프레임 압축)</span>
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
        {/* 카드 1: 인간 시각 무손실 CRF 23 */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Intelligent CRF</span>
            <Sparkles className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            고효율 CRF 압축
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            인간의 시각이 인지하기 힘든 영역만 스마트하게 덜어내어 텍스트와 세밀한 디테일 손실을 최소화합니다.
          </p>
        </div>

        {/* 카드 2: 최대 90% 용량 다이어트 */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Storage Diet</span>
            <Zap className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            최대 90% 용량 절감
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            500MB 대용량 영상도 50MB 안팎으로 다이어트되어 웹 로딩과 파일 전송 시간을 크게 줄여줍니다.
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
            FFmpeg 서버 엔진에서 HTTPS 암호화 전송으로 압축되며, 업로드·결과 파일은 약 1시간 후 순차적으로 자동 삭제됩니다.
          </p>
        </div>
      </div>
    </div>
  );
}