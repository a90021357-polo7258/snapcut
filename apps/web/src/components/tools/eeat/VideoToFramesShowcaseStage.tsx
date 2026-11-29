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
  FolderArchive,
  Download,
  Image as ImageIcon,
  Grid,
  FileCode,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';

interface VideoToFramesShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

// 8개 시네마틱 실사 프레임 썸네일 스트립
const FILM_FRAMES = [
  SAMPLE_VIDEOS.hiker,
  SAMPLE_VIDEOS.mountain,
  SAMPLE_VIDEOS.drone,
  SAMPLE_VIDEOS.ocean,
  SAMPLE_VIDEOS.city,
  SAMPLE_VIDEOS.skater,
  SAMPLE_VIDEOS.campfire,
  SAMPLE_VIDEOS.surfer,
];

type ExtractMode = 'all' | 'nth' | 'keyframes';
type ImgFormat = 'png' | 'jpg';

export function VideoToFramesShowcaseStage({ spec }: VideoToFramesShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedMode, setSelectedMode] = useState<ExtractMode>('nth');
  const [nthInterval, setNthInterval] = useState<number>(10);
  const [imgFormat, setImgFormat] = useState<ImgFormat>('png');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(2.40);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const originalDurationSec = 14.8;
  const totalFrames = 370; // 25fps 기준 14.8초 = 370프레임
  const extractedCount = selectedMode === 'all' ? 370 : selectedMode === 'nth' ? Math.floor(370 / nthInterval) : 18;

  // [Option A] 하이브리드 모션: 화면 진입 시 1회 모드 시연
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    setSelectedMode('nth');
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
  const currentFrameIdx = Math.min(totalFrames, Math.floor((currentTimeSec / originalDurationSec) * totalFrames) + 1);

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-slate-50/95 dark:bg-slate-900/95 p-4 sm:p-6 md:p-8 space-y-6 select-none overflow-hidden"
    >
      {/* ── 1. Top Telemetry & Precision Hub (화이트 카드 덱) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-3.5 h-3.5 rounded-full bg-indigo-500 animate-pulse shadow-[0_0_12px_rgba(99,102,241,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">
                밀리초 단위 비디오 프레임 시퀀스 분할 추출기
              </span>
              <span className="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800/60 font-mono text-[10px] font-bold">
                {extractedCount} FRAMES READY
              </span>
            </div>
            </div>
        </div>

        {/* 추출 모드 탭 & 이미지 포맷 선택군 */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {[
            { mode: 'all' as ExtractMode, label: '전체 (370장)' },
            { mode: 'nth' as ExtractMode, label: '매 10프레임' },
            { mode: 'keyframes' as ExtractMode, label: '주요 키프레임' },
          ].map((m) => (
            <button
              key={m.mode}
              type="button"
              onClick={() => {
                autoSweepTriggeredRef.current = true;
                setSelectedMode(m.mode);
              }}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer",
                selectedMode === m.mode
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              )}
            >
              {m.label}
            </button>
          ))}

          <div className="h-5 w-px bg-slate-200 dark:bg-slate-700 mx-1 hidden sm:block" />

          {/* 이미지 포맷 칩 */}
          {(['png', 'jpg'] as ImgFormat[]).map((fmt) => (
            <button
              key={fmt}
              type="button"
              onClick={() => setImgFormat(fmt)}
              className={cn(
                "px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold uppercase transition-all cursor-pointer",
                imgFormat === fmt
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
              )}
            >
              {fmt}
            </button>
          ))}
        </div>
      </div>

      {/* ── 2. Cinematic Video Viewport with Frame Extraction HUD (단일 실사 비디오) ── */}
      <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden bg-slate-950 border border-slate-200/80 dark:border-white/10 shadow-xl group aspect-video sm:h-[380px] md:h-[440px] flex items-center justify-center">
        {/* 안정된 단일 고화질 실사 비디오 (트레커 실사 에셋) */}
        <img
          src={SAMPLE_VIDEOS.hiker}
          alt="Hiker Video Frame"
          className="w-full h-full object-cover transition-all duration-300"
        />

        {/* 프레임 사출 레이저 스캔 라인 이펙트 */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-gradient-to-b from-indigo-400 via-white to-indigo-400 shadow-[0_0_15px_rgba(129,140,248,0.9)] pointer-events-none transition-all duration-75"
          style={{ left: `${progressPercent}%` }}
        />

        {/* HUD 그라데이션 오버레이 */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/60 pointer-events-none" />

        {/* ── Top HUD Badges ── */}
        <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-white font-mono text-xs flex items-center gap-2 shadow-lg">
              <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-indigo-400 animate-pulse' : 'bg-slate-400'}`} />
              <span className="font-bold tracking-wider">{formatTimecode(currentTimeSec)}</span>
              <span className="text-white/40">/</span>
              <span className="text-white/60">00:14.80</span>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-indigo-300 font-mono text-xs shadow-lg">
              <Layers className="w-3.5 h-3.5 text-indigo-400" />
              <span className="font-bold">FRAME #{currentFrameIdx.toString().padStart(3, '0')} / {totalFrames}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-xl bg-indigo-600 text-white font-mono text-xs font-black shadow-lg flex items-center gap-1.5">
              <ImageIcon className="w-3.5 h-3.5 text-amber-300" />
              1920x1080 {imgFormat.toUpperCase()} EXPORT
            </span>
          </div>
        </div>

        {/* ── Center Shutter Play/Pause Button ── */}
        <button
          type="button"
          onClick={() => setIsPlaying(!isPlaying)}
          className="relative z-20 w-16 h-16 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center shadow-2xl backdrop-blur-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1 text-indigo-400" />}
        </button>

        {/* ── Bottom HUD Footer ── */}
        <div className="absolute bottom-4 inset-x-4 flex items-center justify-between text-xs font-mono text-white/80 z-10">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-indigo-300 font-bold">
              EJECTING: {extractedCount}장 이미지 시퀀스 ➔ ZIP 패키징 다운로드
            </span>
          </div>
          <span className="hidden sm:inline-block text-white/60">
            원본 해상도 기준으로 프레임 이미지 추출
          </span>
        </div>
      </div>

      {/* ── 3. Filmstrip Timeline Deck (8프레임 실사 썸네일 스트립) ── */}
      <div className="hidden p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
            <Grid className="w-4 h-4 text-indigo-600" />
            <span>프레임 시퀀스 추출 타임라인 (0.04s 단위 고정밀 샘플링)</span>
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
                <div className="absolute bottom-1 right-1 px-1 rounded bg-black/70 text-[9px] font-mono text-white/90">
                  #{(idx * 45 + 1).toString().padStart(3, '0')}
                </div>
              </div>
            ))}
          </div>

          {/* 재생 헤드 (Playhead Needle) */}
          <div
            className="absolute top-1 bottom-1 w-1 bg-indigo-500 z-10 pointer-events-none rounded-full shadow-[0_0_10px_rgba(99,102,241,0.9)] transition-all duration-75"
            style={{ left: `${Math.min(99, Math.max(1, progressPercent))}%` }}
          >
            <div className="w-3 h-3 rounded-full bg-indigo-500 -ml-1 -mt-1 shadow-md" />
          </div>
        </div>
      </div>

      {/* ── 4. Bottom 3-Deck Precision Telemetry Cards (정갈한 화이트 카드 덱) ── */}
      <div className="hidden grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 카드 1: 단일 픽셀 무손실 PNG 추출 */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">High-Res Frame Export</span>
            <Sparkles className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            원본 해상도 프레임 추출
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            재압축 아티팩트 없이 동영상의 각 프레임을 RGB 24비트 무손실 PNG 파일로 보존하여 최고 화질을 확보합니다.
          </p>
        </div>

        {/* 카드 2: ZIP 일괄 패키징 */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Instant ZIP Packaging</span>
            <FolderArchive className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            원클릭 ZIP 다운로드
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            여러 장의 프레임 이미지도 단일 압축 파일(ZIP)로 묶어 클릭 한 번으로 간편하게 저장합니다.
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
            FFmpeg 서버 엔진에서 HTTPS 암호화 전송으로 프레임을 추출하며, 업로드·결과 파일은 약 1시간 후 순차적으로 자동 삭제됩니다.
          </p>
        </div>
      </div>
    </div>
  );
}