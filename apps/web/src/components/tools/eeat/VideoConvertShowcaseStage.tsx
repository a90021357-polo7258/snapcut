import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileVideo,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Zap,
  ArrowRight,
  Sliders,
  CheckCircle2,
  ShieldCheck,
  Cpu,
  Layers,
  Monitor,
  Share2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';

interface VideoConvertShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

// 8개 시네마틱 실사 프레임 썸네일 스트립
const FILM_FRAMES = [
  SAMPLE_VIDEOS.drone,
  SAMPLE_VIDEOS.mountain,
  SAMPLE_VIDEOS.city,
  SAMPLE_VIDEOS.skater,
  SAMPLE_VIDEOS.ocean,
  SAMPLE_VIDEOS.campfire,
  SAMPLE_VIDEOS.surfer,
  SAMPLE_VIDEOS.hiker,
];

interface FormatOption {
  format: 'mp4' | 'mov' | 'webm';
  label: string;
  tag: string;
  codec: string;
  desc: string;
}

const FORMAT_OPTIONS: FormatOption[] = [
  {
    format: 'mp4',
    label: 'MP4 (H.264)',
    tag: '범용 표준',
    codec: 'H.264 / AAC',
    desc: '유튜브, 웹, 스마트폰, PC 등 주요 기기 폭넓은 호환',
  },
  {
    format: 'mov',
    label: 'MOV (Apple)',
    tag: '애플 생태계',
    codec: 'Apple ProRes / HEVC',
    desc: '맥OS, 아이폰, 파이널컷 프로 네이티브 최적화 고품질 컨테이너',
  },
  {
    format: 'webm',
    label: 'WebM (VP9)',
    tag: '초고효율 웹',
    codec: 'VP9 / Opus',
    desc: '크롬/안드로이드 웹 페이지 로딩 속도를 극대화하는 차세대 오픈 규격',
  },
];

type QualityLevel = 'high' | 'balanced' | 'small';

export function VideoConvertShowcaseStage({ spec }: VideoConvertShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedFormat, setSelectedFormat] = useState<'mp4' | 'mov' | 'webm'>('mp4');
  const [selectedQuality, setSelectedQuality] = useState<QualityLevel>('balanced');
  const [isStreamCopy, setIsStreamCopy] = useState<boolean>(true); // 무재인코딩 0초 스트림 카피 여부
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(3.15);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const originalDurationSec = 14.8;

  // [Option A] 하이브리드 모션: 화면 진입 시 1회 포맷 전환 시연 (MOV -> MP4)
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    // 1단계: MOV 포맷에서 시작
    setSelectedFormat('mov');
    setIsPlaying(true);

    // 2단계: 0.6초 후 범용 표준인 MP4로 자동 전환 시연
    const timer = setTimeout(() => {
      setSelectedFormat('mp4');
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

  const currentFormatInfo = FORMAT_OPTIONS.find((f) => f.format === selectedFormat) || FORMAT_OPTIONS[0];

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-slate-50/95 dark:bg-slate-900/95 p-4 sm:p-6 md:p-8 space-y-6 select-none overflow-hidden"
    >
      {/* ── 1. Top Telemetry & Precision Hub (화이트 카드 덱) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-3.5 h-3.5 rounded-full bg-blue-500 animate-pulse shadow-[0_0_12px_rgba(59,130,246,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">
                4K 비트스트림 무재인코딩 포맷 트랜스코더
              </span>
              <span className="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800/60 font-mono text-[10px] font-bold">
                DIRECT STREAM COPY
              </span>
            </div>
            </div>
        </div>

        {/* 타겟 포맷 탭 및 화질 모드 선택군 */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {FORMAT_OPTIONS.map((f) => (
            <button
              key={f.format}
              type="button"
              onClick={() => {
                autoSweepTriggeredRef.current = true;
                setSelectedFormat(f.format);
              }}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer",
                selectedFormat === f.format
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              )}
            >
              {f.label}
            </button>
          ))}

          <div className="h-5 w-px bg-slate-200 dark:bg-slate-700 mx-1 hidden sm:block" />

          {/* 화질 모드 퀵 칩 */}
          {(['high', 'balanced', 'small'] as QualityLevel[]).map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => setSelectedQuality(q)}
              className={cn(
                "px-2.5 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer",
                selectedQuality === q
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-bold"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
              )}
            >
              {q === 'high' ? '고화질' : q === 'balanced' ? '표준(추천)' : '경량화'}
            </button>
          ))}
        </div>
      </div>

      {/* ── 2. Cinematic Video Viewport with Conversion HUD (단일 실사 비디오) ── */}
      <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden bg-slate-950 border border-slate-200/80 dark:border-white/10 shadow-xl group aspect-video sm:h-[380px] md:h-[440px] flex items-center justify-center">
        {/* 안정된 단일 고화질 실사 비디오 (드론 비행 실사 에셋) */}
        <img
          src={SAMPLE_VIDEOS.drone}
          alt="Original Drone Video Frame"
          className="w-full h-full object-cover"
        />

        {/* HUD 그라데이션 오버레이 */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/60 pointer-events-none" />

        {/* ── Top HUD Badges ── */}
        <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-white font-mono text-xs flex items-center gap-2 shadow-lg">
              <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-blue-400 animate-pulse' : 'bg-slate-400'}`} />
              <span className="font-bold tracking-wider">{formatTimecode(currentTimeSec)}</span>
              <span className="text-white/40">/</span>
              <span className="text-white/60">00:14.80</span>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-blue-300 font-mono text-xs shadow-lg">
              <FileVideo className="w-3.5 h-3.5 text-blue-400" />
              <span className="font-bold">INPUT: IPHONE MOV (HEVC)</span>
              <ArrowRight className="w-3 h-3 text-white/50" />
              <span className="font-bold text-white">OUTPUT: {selectedFormat.toUpperCase()}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-xl bg-blue-600 text-white font-mono text-xs font-black shadow-lg flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-300" />
              0-SEC STREAM COPY
            </span>
          </div>
        </div>

        {/* 중앙 변환 매핑 카드 (Floating Container Flow) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
          <div className="hidden sm:flex items-center gap-4 px-6 py-3.5 rounded-2xl bg-slate-900/85 backdrop-blur-md border border-white/15 text-white shadow-2xl">
            <div className="text-center space-y-0.5">
              <div className="text-[10px] font-mono text-white/50 uppercase">Original Container</div>
              <div className="text-base font-black text-rose-400 font-mono">.MOV (Apple)</div>
              <div className="text-[10px] font-mono text-white/70">HEVC · 3840x2160</div>
            </div>

            <div className="flex flex-col items-center justify-center px-2">
              <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-400/40 flex items-center justify-center text-blue-400 animate-pulse">
                <ArrowRight className="w-4 h-4" />
              </div>
              <span className="text-[9px] font-mono text-blue-300 mt-1">Stream Copy Mux</span>
            </div>

            <div className="text-center space-y-0.5">
              <div className="text-[10px] font-mono text-white/50 uppercase">Target Container</div>
              <div className="text-base font-black text-emerald-400 font-mono">.{selectedFormat.toUpperCase()}</div>
              <div className="text-[10px] font-mono text-white/70">{currentFormatInfo.codec}</div>
            </div>
          </div>
        </div>

        {/* ── Center Shutter Play/Pause Button (모바일/클릭) ── */}
        <button
          type="button"
          onClick={() => setIsPlaying(!isPlaying)}
          className="relative z-30 sm:hidden w-16 h-16 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center shadow-2xl backdrop-blur-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1 text-blue-400" />}
        </button>

        {/* ── Bottom HUD Footer ── */}
        <div className="absolute bottom-4 inset-x-4 flex items-center justify-between text-xs font-mono text-white/80 z-10">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-blue-300 font-bold">
              COMPATIBILITY: {selectedFormat === 'mp4' ? '주요 웹/SNS/TV 폭넓은 지원' : selectedFormat === 'mov' ? '파이널컷/iOS 최적화' : '초고속 웹 스트리밍'}
            </span>
          </div>
          <span className="hidden sm:inline-block text-white/60">
            {currentFormatInfo.desc}
          </span>
        </div>
      </div>

      {/* ── 3. Filmstrip Timeline Deck (8프레임 실사 썸네일 스트립) ── */}
      <div className="hidden p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
            <Sliders className="w-4 h-4 text-blue-600" />
            <span>비디오 비트스트림 타임라인 (손실 없는 1:1 트랜스먹싱)</span>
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
            className="absolute top-1 bottom-1 w-1 bg-blue-500 z-10 pointer-events-none rounded-full shadow-[0_0_10px_rgba(59,130,246,0.9)] transition-all duration-75"
            style={{ left: `${Math.min(99, Math.max(1, progressPercent))}%` }}
          >
            <div className="w-3 h-3 rounded-full bg-blue-500 -ml-1 -mt-1 shadow-md" />
          </div>
        </div>
      </div>

      {/* ── 4. Bottom 3-Deck Precision Telemetry Cards (정갈한 화이트 카드 덱) ── */}
      <div className="hidden grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 카드 1: 0초 무재인코딩 비트스트림 복사 */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Stream Copy Engine</span>
            <Zap className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            무재인코딩 스트림 변환
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            코덱이 호환되는 경우 비디오 픽셀을 다시 압축하지 않고 컨테이너만 교체하여 원본 화질을 그대로 유지합니다.
          </p>
        </div>

        {/* 카드 2: 범용 기기 및 SNS 100% 호환 */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Universal Playback</span>
            <Monitor className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            호환 재생 오류 개선
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            아이폰 특유의 MOV나 구형 코덱 영상에서 발생하는 메신저 전송 불가 및 편집기 임포트 오류를 줄여줍니다.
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
            FFmpeg 서버 엔진에서 HTTPS 암호화 전송으로 변환되며, 업로드 및 결과 파일은 약 1시간 후 순차적으로 자동 삭제됩니다.
          </p>
        </div>
      </div>
    </div>
  );
}