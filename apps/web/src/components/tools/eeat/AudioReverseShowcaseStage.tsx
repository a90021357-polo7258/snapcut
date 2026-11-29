import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  RotateCcw,
  Play,
  Pause,
  Sparkles,
  Zap,
  CheckCircle2,
  ShieldCheck,
  Music2,
  Clock,
  ArrowLeftRight,
  Sliders,
  Volume2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface AudioReverseShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

// 48개 원본 주파수 오디오 파형
const ORIGINAL_WAVE_BARS = [
  15, 25, 40, 30, 50, 70, 85, 95, 80, 65, 90, 75,
  60, 85, 95, 70, 55, 80, 90, 60, 45, 75, 85, 65,
  50, 40, 30, 20, 35, 25, 15, 25, 45, 65, 80, 90,
  75, 60, 45, 30, 20, 35, 50, 40, 25, 18, 12, 10,
];

// 거울처럼 뒤집힌 48개 역방향 파형
const REVERSED_WAVE_BARS = [...ORIGINAL_WAVE_BARS].reverse();

type ReversePreset = 'full' | 'pingpong' | 'outro5s' | 'ambient';

export function AudioReverseShowcaseStage({ spec }: AudioReverseShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activePreset, setActivePreset] = useState<ReversePreset>('full');
  const [isReversed, setIsReversed] = useState<boolean>(true);
  const [phaseInvert, setPhaseInvert] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(45.0);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const totalDurationSec = 60.0;

  // 프리셋 선택
  const handleSelectPreset = (preset: ReversePreset) => {
    setActivePreset(preset);
    setIsReversed(true);
    if (preset === 'full') {
      setCurrentTimeSec(59.9);
    } else if (preset === 'outro5s') {
      setCurrentTimeSec(55.0);
    } else {
      setCurrentTimeSec(45.0);
    }
  };

  // 화면 진입 시 정방향 -> 역방향 자동 스윕
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    setIsReversed(false);
    const timer = setTimeout(() => {
      setIsReversed(true);
      setCurrentTimeSec(55.0);
    }, 750);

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

  // 실시간 재생 헤드 루프 (역재생 모드일 땐 오른쪽에서 왼쪽으로 감소)
  useEffect(() => {
    if (!isPlaying) {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      return;
    }

    lastTimeRef.current = performance.now();
    const updatePlayhead = (now: number) => {
      const deltaSec = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      setCurrentTimeSec((prev) => {
        if (isReversed) {
          const next = prev - deltaSec;
          if (next <= 0.0) return totalDurationSec;
          return next;
        } else {
          const next = prev + deltaSec;
          if (next >= totalDurationSec) return 0.0;
          return next;
        }
      });

      animFrameRef.current = requestAnimationFrame(updatePlayhead);
    };

    animFrameRef.current = requestAnimationFrame(updatePlayhead);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, isReversed]);

  // 시간 포맷
  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    const ms = Math.floor((sec % 1) * 100);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(ms).padStart(2, '0')}`;
  };

  const currentBars = isReversed ? REVERSED_WAVE_BARS : ORIGINAL_WAVE_BARS;
  const playheadPercent = (currentTimeSec / totalDurationSec) * 100;

  return (
    <div ref={containerRef} className="p-5 sm:p-7 space-y-6" data-module-id="audio-reverse-showcase">
      {/* ── 단 1줄의 컴팩트 제어 툴바 (상하 텍스트 중복 0% 헌법) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600">
            <RotateCcw className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700 dark:text-slate-200">오디오 역재생 모드</span>
          <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
            AUDIO BACKMASKING
          </span>
        </div>

        {/* 프리셋 선택 탭 */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60">
          {(
            [
              { id: 'full', label: '전체 역재생 (Full)' },
              { id: 'pingpong', label: '핑퐁 왕복 루프' },
              { id: 'outro5s', label: '아웃트로 5초 리버스' },
              { id: 'ambient', label: '앰비언트 스웰' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              onClick={() => handleSelectPreset(item.id)}
              className={cn(
                "px-2.5 py-1 rounded-lg text-xs font-mono font-medium transition-all",
                activePreset === item.id
                  ? "bg-white dark:bg-slate-700 text-amber-600 dark:text-amber-400 font-bold shadow-xs border border-amber-500/20"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── 슬림 일체형 리버스 스마트 바 (단 1줄 직관 제어) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-2xs">
        {/* 재생 방향 듀얼 세그먼트 토글 */}
        <div className="flex items-center gap-2.5">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <ArrowLeftRight className="w-4 h-4 text-amber-500" />
            <span>재생 방향</span>
          </span>
          <div className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-700/80 gap-1">
            <button
              onClick={() => setIsReversed(false)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer",
                !isReversed
                  ? "bg-white dark:bg-slate-600 text-slate-900 dark:text-white shadow-xs"
                  : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              )}
            >
              ▶ 정방향 (Normal)
            </button>
            <button
              onClick={() => setIsReversed(true)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer",
                isReversed
                  ? "bg-amber-500 text-white shadow-xs"
                  : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              )}
            >
              ◀ 역방향 (Reverse)
            </button>
          </div>
        </div>

        {/* 세로 구분선 */}
        <div className="hidden sm:block h-6 w-px bg-slate-200 dark:bg-slate-700" />

        {/* 위상 반전 및 무손실 처리 상태 */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setPhaseInvert(!phaseInvert)}
            className={cn(
              "px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-all cursor-pointer",
              phaseInvert
                ? "bg-blue-500/10 border-blue-500/40 text-blue-600 dark:text-blue-400 font-bold"
                : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700"
            )}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>위상 반전 180°: {phaseInvert ? 'ON' : 'OFF'}</span>
          </button>

          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 text-xs font-bold border border-emerald-200/80 dark:border-emerald-800/80">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            <span>HTTPS 암호화 오디오 반전 처리</span>
          </span>
        </div>
      </div>

      {/* ── 메인 쇼케이스 뷰포트: 소프트 앰버 DAW 캔버스 (홈 프리뷰와 100% 일체화) ── */}
      <div className="relative rounded-2xl overflow-hidden border border-amber-200/60 dark:border-slate-700 bg-gradient-to-br from-amber-50/40 via-white to-amber-50/20 dark:from-slate-800 dark:to-slate-900 shadow-xs p-5 sm:p-7 flex flex-col justify-between min-h-[300px] select-none">
        {/* 상단 룰러 & 역재생 뱃지 */}
        <div className="flex items-center justify-between text-xs font-mono text-amber-800/80 dark:text-amber-300 border-b border-amber-200/70 dark:border-slate-700 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="font-bold">{isReversed ? '01:00.00' : '00:00.00'}</span>
            <span className="text-amber-500/60">•</span>
            <span className="text-[11px] text-amber-700/70 dark:text-amber-400">
              {isReversed ? '역방향 백스마킹 렌더링 (거울상 파형)' : '정방향 원본 렌더링'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20 text-[10px] font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              {isReversed ? 'Reverse Audio Active (← 스위핑)' : 'Forward Audio Active'}
            </span>
            <span className="font-bold">{isReversed ? '00:00.00' : '01:00.00'}</span>
          </div>
        </div>

        {/* ── 중앙 인터랙티브 캔버스: 거울처럼 반전된 48-Bar 파형 및 역방향 재생 헤드 ── */}
        <div className="relative my-8">
          {/* 역재생 방향 안내 화살표 오버레이 */}
          <div className="absolute top-1 left-2 z-10 text-[10px] font-mono font-bold text-amber-600 flex items-center gap-1.5">
            <RotateCcw className="w-3 h-3 animate-spin" />
            <span>PLAYHEAD MOTION: {isReversed ? 'RIGHT ➔ LEFT (역방향 스위핑)' : 'LEFT ➔ RIGHT (정방향)'}</span>
          </div>

          {/* 48-Bar 정밀 파형 렌더러 */}
          <div className="relative h-28 flex items-center justify-between gap-[2px] sm:gap-1 px-1">
            {currentBars.map((baseHeight, i) => {
              const barPercent = (i / currentBars.length) * 100;
              const isPassed = isReversed ? barPercent >= playheadPercent : barPercent <= playheadPercent;

              return (
                <div
                  key={i}
                  className="flex-1 flex flex-col items-center justify-center h-full group cursor-pointer"
                  onClick={() => {
                    setCurrentTimeSec((i / currentBars.length) * totalDurationSec);
                  }}
                >
                  <motion.div
                    animate={{
                      height: `${Math.max(10, baseHeight)}%`,
                    }}
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                    className={cn(
                      "w-full rounded-full transition-all duration-150",
                      isPassed
                        ? "bg-gradient-to-t from-amber-500 to-amber-400 shadow-xs shadow-amber-500/30"
                        : "bg-slate-300 dark:bg-slate-600/70"
                    )}
                  />
                </div>
              );
            })}

            {/* 로즈 다이아몬드 재생 헤드 (홈 프리뷰와 100% 동일) */}
            <div
              className="absolute top-0 bottom-0 pointer-events-none transition-all duration-75 z-20 flex flex-col items-center"
              style={{ left: `${playheadPercent}%` }}
            >
              <div className="w-3 h-3 rotate-45 bg-rose-500 shadow-sm border border-white -mt-1.5 shrink-0" />
              <div className="w-[1.5px] h-full bg-rose-500/80 shadow-xs" />
            </div>
          </div>

          {/* 하단 기준선 */}
          <div className="absolute bottom-0 left-0 right-0 border-t border-dashed border-amber-200/60 dark:border-slate-700 z-10 flex justify-between text-[10px] font-mono text-amber-700/40 dark:text-slate-500 px-2 pointer-events-none">
            <span>{isReversed ? 'END OF REVERSE' : 'START: 00:00.00'}</span>
            <span>{isReversed ? 'START OF REVERSE' : 'END: 01:00.00'}</span>
          </div>
        </div>

        {/* ── 하단 컨트롤 바: 재생/일시정지 + 타임스탬프 ── */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-amber-200/70 dark:border-slate-700 pt-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold shadow-xs transition-all"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              <span>{isPlaying ? '일시정지' : '미리듣기'}</span>
            </button>

            <button
              onClick={() => {
                setCurrentTimeSec(isReversed ? totalDurationSec : 0);
                setIsPlaying(true);
              }}
              className="p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 text-xs transition-all"
              title="리셋"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            <span className="text-xs font-mono font-bold text-amber-900 dark:text-amber-300 ml-1">
              현재 위치: {formatTime(currentTimeSec)}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="text-slate-500">모드:</span>
            <span className="font-bold text-amber-700 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
              {isReversed ? '거울상 180° 백스마킹 역재생' : '정방향 원본 재생'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
