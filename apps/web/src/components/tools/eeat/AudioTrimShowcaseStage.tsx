import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Scissors,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Zap,
  Sliders,
  CheckCircle2,
  ShieldCheck,
  Volume2,
  Music,
  Clock,
  Radio,
  Repeat,
  Download,
  Check,
  TrendingUp,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SnapCutAudioMotionBackground } from './humbleops_anchored/viewers/SnapCutAudioMotionBackground';

interface AudioTrimShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

// 48개 정밀 주파수 오디오 파형 피크 데이터 (기존 AudioCutterVisual의 리듬감과 밀도감 완벽 계승)
const WAVE_BARS = [
  15, 25, 40, 30, 50, 70, 85, 95, 80, 65, 90, 75,
  60, 85, 95, 70, 55, 80, 90, 60, 45, 75, 85, 65,
  50, 40, 30, 20, 35, 25, 15, 25, 45, 65, 80, 90,
  75, 60, 45, 30, 20, 35, 50, 40, 25, 18, 12, 10,
];

type QuickPreset = 'ringtone' | 'shorts' | 'tiktok';
type AudioFormat = 'mp3' | 'wav' | 'm4a';

export function AudioTrimShowcaseStage({ spec }: AudioTrimShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activePreset, setActivePreset] = useState<QuickPreset>('ringtone');
  const [startSec, setStartSec] = useState<number>(15.0);
  const [endSec, setEndSec] = useState<number>(45.0);
  const [isLooping, setIsLooping] = useState<boolean>(true);
  const [fadeIn, setFadeIn] = useState<boolean>(true);
  const [fadeOut, setFadeOut] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(15.0);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const totalDurationSec = 60.0; // 1분 기준 DAW 트랙

  // 프리셋 선택 핸들러
  const handleSelectPreset = (preset: QuickPreset) => {
    setActivePreset(preset);
    if (preset === 'ringtone') {
      setStartSec(15.0);
      setEndSec(45.0);
      setCurrentTimeSec(15.0);
    } else if (preset === 'shorts') {
      setStartSec(20.0);
      setEndSec(35.0);
      setCurrentTimeSec(20.0);
    } else if (preset === 'tiktok') {
      setStartSec(25.0);
      setEndSec(35.0);
      setCurrentTimeSec(25.0);
    }
  };

  // 화면 진입 시 쇼츠 -> 벨소리 프리셋 자동 스윕 시연
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    handleSelectPreset('shorts');
    setIsPlaying(true);

    const timer = setTimeout(() => {
      handleSelectPreset('ringtone');
    }, 850);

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

  // 타임라인 재생 스위퍼 (선택 구간 루프 재생)
  useEffect(() => {
    const loop = (now: number) => {
      const deltaSec = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      if (isPlaying) {
        setCurrentTimeSec((prev) => {
          const next = prev + deltaSec * 1.5;
          if (next >= endSec) {
            return isLooping ? startSec : endSec;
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
  }, [isPlaying, isLooping, startSec, endSec]);

  // 비율 계산
  const startPercent = (startSec / totalDurationSec) * 100;
  const endPercent = (endSec / totalDurationSec) * 100;
  const currentPercent = (currentTimeSec / totalDurationSec) * 100;
  const durationSec = endSec - startSec;

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    const ms = Math.floor((sec % 1) * 100);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(ms).padStart(2, '0')}`;
  };

  return (
    <div
      ref={containerRef}
      className="relative p-5 sm:p-7 space-y-6"
    >
      {/* ── Top Header Deck: Simplified Non-redundant Toolbar ── */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-amber-500/10 dark:bg-amber-500/20 flex items-center justify-center text-amber-600">
            <Scissors className="w-4 h-4" />
          </div>
          <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
            파형 편집 스튜디오
          </span>
          <span className="px-2 py-0.5 rounded-md bg-amber-500 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-2xs">
            DAW SLICER
          </span>
        </div>

        {/* Quick Presets Buttons */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
          <span className="text-[11px] font-mono text-slate-400 pl-2">추천 프리셋:</span>
          {[
            { id: 'ringtone', label: '벨소리 (30초)' },
            { id: 'shorts', label: '쇼츠 인트로 (15초)' },
            { id: 'tiktok', label: '틱톡 훅 (10초)' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => handleSelectPreset(item.id as QuickPreset)}
              className={cn(
                "px-2.5 py-1 rounded-lg text-xs font-semibold transition-all",
                activePreset === item.id
                  ? "bg-amber-500 text-white shadow-sm font-bold"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── 슬림 일체형 트림 컨트롤 바 (단 1줄 직관 제어) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-2xs">
        {/* 시작 지점 (In-Point) */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-slate-700 dark:text-slate-200">시작 지점</span>
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-700/80 p-1 rounded-xl">
            <button
              onClick={() => setStartSec((prev) => Math.max(0, prev - 1))}
              className="w-6 h-6 rounded-lg bg-white dark:bg-slate-600 flex items-center justify-center text-xs font-bold text-slate-700 dark:text-slate-200 shadow-xs hover:bg-slate-50 transition-colors cursor-pointer"
              title="1초 감소"
            >
              -
            </button>
            <span className="font-black font-mono text-xs px-2 min-w-[64px] text-center text-amber-600 dark:text-amber-400">
              {formatTime(startSec)}
            </span>
            <button
              onClick={() => setStartSec((prev) => Math.min(endSec - 1, prev + 1))}
              className="w-6 h-6 rounded-lg bg-white dark:bg-slate-600 flex items-center justify-center text-xs font-bold text-slate-700 dark:text-slate-200 shadow-xs hover:bg-slate-50 transition-colors cursor-pointer"
              title="1초 증가"
            >
              +
            </button>
          </div>
        </div>

        {/* 세로 구분선 */}
        <div className="hidden sm:block h-6 w-px bg-slate-200 dark:bg-slate-700" />

        {/* 종료 지점 (Out-Point) & 선택 길이 */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-slate-700 dark:text-slate-200">종료 지점</span>
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-700/80 p-1 rounded-xl">
            <button
              onClick={() => setEndSec((prev) => Math.max(startSec + 1, prev - 1))}
              className="w-6 h-6 rounded-lg bg-white dark:bg-slate-600 flex items-center justify-center text-xs font-bold text-slate-700 dark:text-slate-200 shadow-xs hover:bg-slate-50 transition-colors cursor-pointer"
              title="1초 감소"
            >
              -
            </button>
            <span className="font-black font-mono text-xs px-2 min-w-[64px] text-center text-amber-600 dark:text-amber-400">
              {formatTime(endSec)}
            </span>
            <button
              onClick={() => setEndSec((prev) => Math.min(totalDurationSec, prev + 1))}
              className="w-6 h-6 rounded-lg bg-white dark:bg-slate-600 flex items-center justify-center text-xs font-bold text-slate-700 dark:text-slate-200 shadow-xs hover:bg-slate-50 transition-colors cursor-pointer"
              title="1초 증가"
            >
              +
            </button>
          </div>
          <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-200/80">
            {durationSec.toFixed(1)}초 선택
          </span>
        </div>

        {/* 세로 구분선 */}
        <div className="hidden sm:block h-6 w-px bg-slate-200 dark:bg-slate-700" />

        {/* 페이드 전환 토글 */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setFadeIn(!fadeIn)}
            className={cn(
              "px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer",
              fadeIn
                ? "bg-amber-500/10 border-amber-500/40 text-amber-700 dark:text-amber-400 font-bold"
                : "border-slate-200 dark:border-slate-700 text-slate-400"
            )}
          >
            페이드인 {fadeIn ? 'ON' : 'OFF'}
          </button>
          <button
            onClick={() => setFadeOut(!fadeOut)}
            className={cn(
              "px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer",
              fadeOut
                ? "bg-amber-500/10 border-amber-500/40 text-amber-700 dark:text-amber-400 font-bold"
                : "border-slate-200 dark:border-slate-700 text-slate-400"
            )}
          >
            페이드아웃 {fadeOut ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      {/* ── Main Showcase Viewport: Clean Light DAW Audio Cutter Visual (홈 프리뷰와 100% 일체화) ── */}
      <div className="relative rounded-2xl overflow-hidden border border-amber-200/60 dark:border-slate-700 bg-gradient-to-br from-amber-50/40 via-white to-amber-50/20 dark:from-slate-800 dark:to-slate-900 shadow-xs p-5 sm:p-7 flex flex-col justify-between min-h-[300px] select-none">
        {/* 🏛️ 스위스 인더스트리얼 오디오 테크니컬 마스터 배경 엔진 상속 */}
        <SnapCutAudioMotionBackground mode="decode" className="opacity-20 pointer-events-none" />

        {/* Top Header of the Cutter Visual */}
        <div className="relative z-10 flex items-center justify-between text-xs font-mono text-amber-800/80 dark:text-amber-300 border-b border-amber-200/70 dark:border-slate-700 pb-2.5">
          <span className="font-bold">00:00.00</span>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-md bg-amber-100/80 dark:bg-amber-900/40 text-amber-900 dark:text-amber-300 font-bold border border-amber-300/60 shadow-2xs text-[11px]">
              TRIM REGION · {durationSec.toFixed(1)}s
            </span>
          </div>
          <span className="font-bold">{formatTime(totalDurationSec)}</span>
        </div>

        {/* Central Waveform Stage with In/Out Brackets & Playhead */}
        <div className="relative w-full h-36 my-4 flex items-center justify-between">
          {/* Active Selection Region Highlight Box (중앙 앰버 하이라이트 박스) */}
          <div
            className="absolute top-0 bottom-0 bg-amber-500/15 border-y-2 border-amber-400 rounded-sm pointer-events-none transition-all duration-200 shadow-[0_0_16px_rgba(245,158,11,0.2)]"
            style={{
              left: `${startPercent}%`,
              width: `${endPercent - startPercent}%`,
            }}
          />

          {/* Left In-Point Handle */}
          <div
            className="absolute top-0 bottom-0 w-2.5 bg-amber-500 rounded-l shadow-md flex items-center justify-center -translate-x-full z-10 cursor-ew-resize"
            style={{ left: `${startPercent}%` }}
          >
            <div className="w-0.5 h-6 bg-white rounded-full" />
          </div>

          {/* Right Out-Point Handle */}
          <div
            className="absolute top-0 bottom-0 w-2.5 bg-amber-500 rounded-r shadow-md flex items-center justify-center translate-x-full z-10 cursor-ew-resize"
            style={{ left: `${endPercent}%` }}
          >
            <div className="w-0.5 h-6 bg-white rounded-full" />
          </div>

          {/* Playhead Vertical Line with Diamond Pointer */}
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-rose-500 shadow-md z-20 pointer-events-none transition-all duration-75"
            style={{ left: `${currentPercent}%` }}
          >
            <div className="w-2.5 h-2.5 -translate-x-[4px] bg-rose-500 rotate-45 shadow" />
            <div className="absolute -bottom-5 -translate-x-1/2 px-1.5 py-0.5 rounded bg-rose-500 text-white font-mono text-[9px] font-bold shadow">
              {formatTime(currentTimeSec)}
            </div>
          </div>

          {/* 48 Clean Waveform Bars */}
          <div className="flex items-center gap-1 w-full h-full justify-between px-1 z-0">
            {WAVE_BARS.map((h, i) => {
              const barPercent = (i / WAVE_BARS.length) * 100;
              const isInside = barPercent >= startPercent && barPercent <= endPercent;

              return (
                <div
                  key={i}
                  className="flex-1 flex flex-col items-center justify-center h-full"
                >
                  <motion.div
                    animate={{
                      height: `${h}%`,
                      scaleY: isInside ? (isPlaying ? 1.05 : 1) : 0.85,
                    }}
                    transition={{ duration: 0.2 }}
                    className={cn(
                      "w-full rounded-full transition-all duration-300",
                      isInside
                        ? "bg-amber-500 shadow-xs"
                        : "bg-slate-200 dark:bg-slate-700 opacity-60"
                    )}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Cutter Information & DAW Status Bar */}
        <div className="flex flex-wrap items-center justify-between text-xs font-mono text-slate-600 dark:text-slate-300 pt-2.5 border-t border-amber-200/60 dark:border-slate-700">
          <span className="flex items-center gap-1.5 text-amber-700 dark:text-amber-400 font-bold">
            <Scissors className="w-3.5 h-3.5" />
            <span>START: {formatTime(startSec)}</span>
          </span>
          <span className="text-slate-400 dark:text-slate-500 font-medium">
            DAW Precision Cutter · Fine Snapping
          </span>
          <span className="text-amber-700 dark:text-amber-400 font-bold">
            END: {formatTime(endSec)}
          </span>
        </div>

        {/* Global Play/Pause Control Floating Button */}
        <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-slate-700 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-8 h-8 rounded-full bg-amber-500 hover:bg-amber-600 flex items-center justify-center transition-colors shadow-md shadow-amber-500/20 text-white"
            >
              {isPlaying ? (
                <Pause className="w-3.5 h-3.5 fill-current" />
              ) : (
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              )}
            </button>
            <button
              onClick={() => setCurrentTimeSec(startSec)}
              className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-700 dark:text-slate-300 transition-colors"
              title="구간 처음으로"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setIsLooping(!isLooping)}
              className={cn(
                "flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono transition-all",
                isLooping
                  ? "bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-300/60 font-bold"
                  : "bg-slate-100 dark:bg-slate-700 text-slate-500"
              )}
            >
              <Repeat className="w-3.5 h-3.5" />
              <span>구간 반복 {isLooping ? 'ON' : 'OFF'}</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
            <span>재생 위치:</span>
            <span className="text-amber-600 dark:text-amber-400 font-bold">{formatTime(currentTimeSec)}</span>
            <span>/ {formatTime(totalDurationSec)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
