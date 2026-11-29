import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Zap,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Music2,
  Clock,
  Gauge,
  Sliders,
  Volume2,
  Activity,
  ArrowRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface AudioSpeedShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

type SpeedPreset = '0.5x' | '0.75x' | '1.0x' | '1.25x' | '1.5x' | '2.0x';

export function AudioSpeedShowcaseStage({ spec }: AudioSpeedShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [speed, setSpeed] = useState<number>(1.5); // 기본 1.5x 강의/유튜브 최적 배속
  const [pitchLock, setPitchLock] = useState<boolean>(true); // WSOLA 피치 락온
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(10.0);
  const [wheelRotation, setWheelRotation] = useState<number>(0);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const originalDurationSec = 60.0;
  const newDurationSec = originalDurationSec / speed; // 배속에 따른 실제 재생 시간

  // 프리셋 선택 핸들러
  const handleSelectPreset = (preset: SpeedPreset) => {
    switch (preset) {
      case '0.5x': setSpeed(0.5); break;
      case '0.75x': setSpeed(0.75); break;
      case '1.0x': setSpeed(1.0); break;
      case '1.25x': setSpeed(1.25); break;
      case '1.5x': setSpeed(1.5); break;
      case '2.0x': setSpeed(2.0); break;
    }
  };

  // 화면 진입 시 1회 자동 스윕
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    setSpeed(1.0);
    const timer = setTimeout(() => {
      setSpeed(1.5);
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

  // 실시간 재생 및 휠 회전 루프 (배속에 비례하여 회전 속도 증가)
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
        const next = prev + deltaSec * speed;
        if (next >= originalDurationSec) return 0.0;
        return next;
      });

      // 휠 회전 각도 갱신
      setWheelRotation((prev) => (prev + deltaSec * speed * 180) % 360);

      animFrameRef.current = requestAnimationFrame(updatePlayhead);
    };

    animFrameRef.current = requestAnimationFrame(updatePlayhead);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, speed]);

  // 시간 포맷
  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    const ms = Math.floor((sec % 1) * 100);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(ms).padStart(2, '0')}`;
  };

  const playheadPercent = (currentTimeSec / originalDurationSec) * 100;
  const timeSavedPercent = ((1 - 1 / speed) * 100).toFixed(0);

  return (
    <div ref={containerRef} className="p-5 sm:p-7 space-y-6" data-module-id="audio-speed-showcase">
      {/* ── 단 1줄의 컴팩트 제어 툴바 (상하 텍스트 중복 0% 헌법) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-lime-500/10 text-lime-600">
            <Zap className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700 dark:text-slate-200">재생 속도 템포 모드</span>
          <span className="rounded-full bg-lime-50 text-lime-800 dark:bg-lime-950/60 dark:text-lime-300 px-2 py-0.5 text-[10px] font-semibold border border-lime-200 dark:border-lime-800">
            WSOLA PITCH-SAFE
          </span>
        </div>

        {/* 배속 퀵 프리셋 버튼 */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60">
          {(
            [
              { id: '0.5x', label: '0.5x' },
              { id: '0.75x', label: '0.75x' },
              { id: '1.0x', label: '1.0x (표준)' },
              { id: '1.25x', label: '1.25x' },
              { id: '1.5x', label: '1.5x (추천)' },
              { id: '2.0x', label: '2.0x' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              onClick={() => handleSelectPreset(item.id)}
              className={cn(
                "px-2.5 py-1 rounded-lg text-xs font-mono font-medium transition-all",
                (item.id === '0.5x' && speed === 0.5) ||
                (item.id === '0.75x' && speed === 0.75) ||
                (item.id === '1.0x' && speed === 1.0) ||
                (item.id === '1.25x' && speed === 1.25) ||
                (item.id === '1.5x' && speed === 1.5) ||
                (item.id === '2.0x' && speed === 2.0)
                  ? "bg-white dark:bg-slate-700 text-lime-700 dark:text-lime-400 font-bold shadow-xs border border-lime-500/20"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── 슬림 일체형 배속 컨트롤 바 (단 1줄 직관 제어) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-2xs">
        {/* 속도 슬라이더 컨트롤러 */}
        <div className="flex-1 min-w-[220px] max-w-sm flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 shrink-0">
            <Gauge className="w-4 h-4 text-lime-600" />
            <span>재생 배속</span>
          </div>
          <input
            type="range"
            min="0.25"
            max="3.0"
            step="0.05"
            value={speed}
            onChange={(e) => setSpeed(parseFloat(e.target.value))}
            className="w-full accent-lime-600 cursor-pointer h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none"
          />
          <span className="text-xs font-black font-mono px-2 py-0.5 rounded bg-lime-50 dark:bg-lime-950/60 text-lime-700 dark:text-lime-400 border border-lime-300/80 shrink-0 min-w-[56px] text-center">
            {speed.toFixed(2)}x
          </span>
        </div>

        {/* 세로 구분선 */}
        <div className="hidden sm:block h-6 w-px bg-slate-200 dark:bg-slate-700" />

        {/* 변경 후 재생 시간 */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600">
          <Clock className="w-3.5 h-3.5 text-blue-500" />
          <span className="text-xs text-slate-500 dark:text-slate-400">재생 시간</span>
          <span className="text-xs font-black font-mono text-slate-900 dark:text-white">{formatTime(newDurationSec)}</span>
          <span className="text-[11px] font-bold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
            {speed >= 1.0 ? `-${timeSavedPercent}% 절약` : `+${Math.abs(Number(timeSavedPercent))}%`}
          </span>
        </div>

        {/* 세로 구분선 */}
        <div className="hidden sm:block h-6 w-px bg-slate-200 dark:bg-slate-700" />

        {/* 원음 피치 보존 원터치 토글 */}
        <button
          onClick={() => setPitchLock(!pitchLock)}
          className={cn(
            "px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-xs",
            pitchLock
              ? "bg-lime-600 hover:bg-lime-700 text-white"
              : "bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200"
          )}
        >
          {pitchLock ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>원음 음정 보존 ON</span>
            </>
          ) : (
            <>
              <RotateCcw className="w-3.5 h-3.5" />
              <span>음정 변동 (칩멍크)</span>
            </>
          )}
        </button>
      </div>

      {/* ── 메인 쇼케이스 뷰포트: 홈 화면의 [TIME STRETCH] 듀얼 휠 & 룰러 대형 스테이지 ── */}
      <div className="relative rounded-2xl overflow-hidden border border-lime-200/80 dark:border-slate-700 bg-gradient-to-br from-lime-50/50 via-white to-lime-50/20 dark:from-slate-800 dark:to-slate-900 shadow-xs p-5 sm:p-7 flex flex-col justify-between min-h-[340px] select-none">
        {/* 상단 룰러 & BPM 타임스트레치 뱃지 */}
        <div className="flex items-center justify-between text-xs font-mono text-lime-800/80 dark:text-lime-300 border-b border-lime-200/70 dark:border-slate-700 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="font-bold">TIME-STRETCH</span>
            <span className="text-lime-500/60">•</span>
            <span className="text-[11px] text-lime-800/70 dark:text-lime-400 font-bold">
              BPM {Math.round(120)} ➔ {Math.round(120 * speed)} ({speed}x)
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-lime-50 text-lime-800 font-bold border border-lime-300 shadow-2xs text-[10px]">
              {pitchLock ? "PITCH LOCKED (±0 CENTS)" : "CHIPMUNK EFFECT"}
            </span>
            <span className="font-bold">{formatTime(newDurationSec)}</span>
          </div>
        </div>

        {/* ── 중앙 듀얼 회전 휠 & 타임스트레치 아코디언 게이지 (홈 화면 AudioSpeedVisual의 1:1 대형화) ── */}
        <div className="grid grid-cols-1 md:grid-cols-[auto_1fr_auto] items-center gap-6 my-6 px-2">
          {/* 좌측 테이프 릴 휠 */}
          <div className="flex flex-col items-center">
            <div
              style={{ transform: `rotate(${wheelRotation}deg)` }}
              className="relative w-24 h-24 rounded-full border-4 border-lime-500/80 bg-white dark:bg-slate-800 shadow-md flex items-center justify-center transition-transform duration-75"
            >
              <div className="w-8 h-8 rounded-full border-2 border-lime-500/60 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-lime-600" />
              </div>
              <div className="absolute inset-x-2.5 h-1 bg-lime-500/40" />
              <div className="absolute inset-y-2.5 w-1 bg-lime-500/40" />
              <div className="absolute inset-0 rotate-45 flex items-center justify-center pointer-events-none">
                <div className="w-full h-1 bg-lime-500/30" />
              </div>
            </div>
            <span className="text-[11px] font-mono font-bold text-lime-800 dark:text-lime-400 mt-2">
              FEED REEL ({speed.toFixed(1)}x)
            </span>
          </div>

          {/* 중앙: 타임스트레치 아코디언 룰러 및 프리셋 뱃지 콘솔 */}
          <div className="flex flex-col items-center justify-center space-y-4 w-full">
            {/* 배속 뱃지 셀렉터 바 */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {['0.5x', '0.75x', '1.0x', '1.25x', '1.5x', '2.0x'].map((spd) => {
                const isCur = parseFloat(spd) === speed;
                return (
                  <button
                    key={spd}
                    onClick={() => setSpeed(parseFloat(spd))}
                    className={cn(
                      "px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all shadow-xs cursor-pointer",
                      isCur
                        ? "bg-lime-600 text-white shadow-lime-500/25 scale-105"
                        : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100"
                    )}
                  >
                    {spd}
                  </button>
                );
              })}
            </div>

            {/* 타임스트레치 룰러 (배속에 따라 실시간 압축/이완 애니메이션) */}
            <div className="w-full bg-white dark:bg-slate-800/90 p-4 rounded-2xl border border-lime-200 dark:border-slate-700 shadow-xs">
              <div className="flex items-center justify-between text-xs font-mono text-slate-500 pb-2 border-b border-slate-100 dark:border-slate-700">
                <span className="text-lime-800 dark:text-lime-400 font-bold">
                  TIME COMPRESSION: {(speed * 100).toFixed(0)}%
                </span>
                <span className="text-slate-400">
                  {isPlaying ? `재생 중 (${formatTime(currentTimeSec / speed)})` : '일시정지'}
                </span>
              </div>

              {/* 룰러 눈금선들 */}
              <div className="relative h-12 flex items-center justify-between gap-1 overflow-hidden pt-2">
                {Array.from({ length: 32 }).map((_, idx) => {
                  const isMajor = idx % 4 === 0;
                  const passed = (idx / 32) * 100 <= playheadPercent;
                  return (
                    <motion.div
                      key={idx}
                      animate={{
                        scaleX: 1 / speed,
                      }}
                      className={cn(
                        "flex-1 rounded-full transition-all duration-150",
                        isMajor ? "h-8" : "h-4",
                        passed
                          ? "bg-lime-600 shadow-xs"
                          : "bg-slate-200 dark:bg-slate-700"
                      )}
                    />
                  );
                })}
              </div>
            </div>

            <span className="text-xs font-mono text-lime-800 dark:text-lime-300 font-bold">
              WSOLA 타임도메인 알고리즘 · 음정 왜곡 없는 배속 재생 중
            </span>
          </div>

          {/* 우측 테이프 릴 휠 */}
          <div className="flex flex-col items-center">
            <div
              style={{ transform: `rotate(${wheelRotation}deg)` }}
              className="relative w-24 h-24 rounded-full border-4 border-lime-500/80 bg-white dark:bg-slate-800 shadow-md flex items-center justify-center transition-transform duration-75"
            >
              <div className="w-8 h-8 rounded-full border-2 border-lime-500/60 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-lime-600" />
              </div>
              <div className="absolute inset-x-2.5 h-1 bg-lime-500/40" />
              <div className="absolute inset-y-2.5 w-1 bg-lime-500/40" />
              <div className="absolute inset-0 rotate-45 flex items-center justify-center pointer-events-none">
                <div className="w-full h-1 bg-lime-500/30" />
              </div>
            </div>
            <span className="text-[11px] font-mono font-bold text-lime-800 dark:text-lime-400 mt-2">
              TAKEUP REEL ({speed.toFixed(1)}x)
            </span>
          </div>
        </div>

        {/* ── 하단 컨트롤 바: 재생/일시정지 + 타임 상태 ── */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-lime-200/70 dark:border-slate-700 pt-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-lime-600 hover:bg-lime-700 text-white text-xs font-bold shadow-xs transition-all"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              <span>{isPlaying ? '일시정지' : '미리듣기'}</span>
            </button>
            <button
              onClick={() => setCurrentTimeSec(0)}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-800 dark:hover:text-white transition-all"
              title="처음으로 되감기"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300 ml-1">
              {formatTime(currentTimeSec / speed)} / {formatTime(newDurationSec)}
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono text-slate-500 dark:text-slate-400">
            <span className="text-lime-800 dark:text-lime-400 font-bold">0.5x SLOW</span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span className="text-slate-400">Formant Preservation</span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span className="text-lime-800 dark:text-lime-400 font-bold">2.0x FAST</span>
          </div>
        </div>
      </div>
    </div>
  );
}
