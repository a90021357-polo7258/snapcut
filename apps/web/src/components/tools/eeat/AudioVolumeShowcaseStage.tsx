import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Volume2,
  Volume1,
  VolumeX,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Zap,
  CheckCircle2,
  ShieldCheck,
  Music2,
  Sliders,
  TrendingUp,
  Activity,
  AlertTriangle,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface AudioVolumeShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

type GainPreset = '+12dB' | '+6dB' | '+3dB' | '0dB' | '-6dB';

export function AudioVolumeShowcaseStage({ spec }: AudioVolumeShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [gainDb, setGainDb] = useState<number>(6.0); // 기본 +6.0 dB 부스트
  const [isLimiterActive, setIsLimiterActive] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(12.0);
  const [vuNeedleL, setVuNeedleL] = useState<number>(0);
  const [vuNeedleR, setVuNeedleR] = useState<number>(0);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const totalDurationSec = 60.0;

  // 프리셋 선택
  const handleSelectPreset = (preset: GainPreset) => {
    switch (preset) {
      case '+12dB': setGainDb(12.0); break;
      case '+6dB': setGainDb(6.0); break;
      case '+3dB': setGainDb(3.0); break;
      case '0dB': setGainDb(0.0); break;
      case '-6dB': setGainDb(-6.0); break;
    }
  };

  // 화면 진입 시 0dB -> +6dB 자동 스윕 시연
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    setGainDb(0.0);
    const timer = setTimeout(() => {
      setGainDb(6.0);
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

  // 실시간 재생 및 VU 바늘 루프
  useEffect(() => {
    if (!isPlaying) {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      return;
    }

    lastTimeRef.current = performance.now();
    let tick = 0;
    const updatePlayhead = (now: number) => {
      const deltaSec = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      setCurrentTimeSec((prev) => {
        const next = prev + deltaSec;
        if (next >= totalDurationSec) return 0.0;
        return next;
      });

      tick++;
      if (tick % 3 === 0) {
        // VU 바늘 스윙 계산 (데시벨 기준)
        const baseAngle = ((gainDb + 12) / 30) * 60 - 30; // -30도 ~ +30도
        const jitterL = (Math.sin(tick * 0.2) + Math.cos(tick * 0.4)) * 6;
        const jitterR = (Math.cos(tick * 0.25) + Math.sin(tick * 0.35)) * 6;
        setVuNeedleL(Math.max(-40, Math.min(40, baseAngle + jitterL)));
        setVuNeedleR(Math.max(-40, Math.min(40, baseAngle + jitterR)));
      }

      animFrameRef.current = requestAnimationFrame(updatePlayhead);
    };

    animFrameRef.current = requestAnimationFrame(updatePlayhead);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, gainDb]);

  // 마우스 휠로 게인 미세 조절
  const handleWheel = (e: React.WheelEvent) => {
    e.stopPropagation();
    const step = e.deltaY < 0 ? 0.5 : -0.5;
    setGainDb((prev) => {
      const next = Math.round((prev + step) * 10) / 10;
      return Math.min(18.0, Math.max(-24.0, next));
    });
  };

  // 노브 회전 각도 및 SVG 아크 길이 (-24dB ~ +18dB 범위)
  const rotationDeg = ((gainDb - 3.0) / 15.0) * 90;
  const dashLength = Math.max(30, Math.min(230, Math.round(((gainDb + 24) / 42) * 210)));

  // 시간 포맷 (00:12.34)
  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    const ms = Math.floor((sec % 1) * 100);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(ms).padStart(2, '0')}`;
  };

  // 출력 피크 수치 계산
  const basePeakDbfs = -12.4;
  const rawOutputPeak = basePeakDbfs + gainDb;
  const clampedOutputPeak = isLimiterActive ? Math.min(-0.1, rawOutputPeak) : rawOutputPeak;
  const isClipping = !isLimiterActive && rawOutputPeak > 0.0;

  return (
    <div ref={containerRef} className="p-5 sm:p-7 space-y-6" data-module-id="audio-volume-showcase">
      {/* ── 단 1줄의 컴팩트 제어 툴바 (상하 텍스트 중복 0% 헌법) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-500/10 text-purple-600">
            <Volume2 className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700 dark:text-slate-200">게인 정밀 모드</span>
          <span className="rounded-full bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300 px-2 py-0.5 text-[10px] font-semibold border border-purple-200 dark:border-purple-800">
            32-BIT FLOAT
          </span>
        </div>

        {/* 게인 퀵 프리셋 버튼 */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60">
          {(
            [
              { id: '+12dB', label: '+12 dB' },
              { id: '+6dB', label: '+6 dB (2배)' },
              { id: '+3dB', label: '+3 dB' },
              { id: '0dB', label: '0 dB (원본)' },
              { id: '-6dB', label: '-6 dB (절반)' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              onClick={() => handleSelectPreset(item.id)}
              className={cn(
                "px-2.5 py-1 rounded-lg text-xs font-mono font-medium transition-all",
                (item.id === '+12dB' && gainDb === 12.0) ||
                (item.id === '+6dB' && gainDb === 6.0) ||
                (item.id === '+3dB' && gainDb === 3.0) ||
                (item.id === '0dB' && gainDb === 0.0) ||
                (item.id === '-6dB' && gainDb === -6.0)
                  ? "bg-white dark:bg-slate-700 text-purple-600 dark:text-purple-400 font-bold shadow-xs border border-purple-500/20"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── 슬림 일체형 볼륨 컨트롤 바 (단 1줄 직관 제어) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-2xs">
        {/* 기준 피크 뱃지 */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/80">
          <Activity className="w-3.5 h-3.5 text-blue-500" />
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">기준 음압</span>
          <span className="text-xs font-black font-mono text-blue-600 dark:text-blue-400">{basePeakDbfs.toFixed(1)} dBFS</span>
        </div>

        {/* 게인 조절 슬라이더 & 배율 표시 */}
        <div className="flex-1 min-w-[200px] max-w-sm flex items-center gap-3">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400 shrink-0">볼륨 증폭</span>
          <input
            type="range"
            min="-24"
            max="18"
            step="0.5"
            value={gainDb}
            onChange={(e) => setGainDb(parseFloat(e.target.value))}
            className="w-full accent-purple-600 cursor-pointer h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none"
          />
          <span className="text-xs font-black font-mono px-2 py-0.5 rounded bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 border border-purple-200/80 shrink-0 min-w-[68px] text-center">
            {gainDb > 0 ? `+${gainDb.toFixed(1)}` : gainDb.toFixed(1)} dB
          </span>
        </div>

        {/* 안티 클리핑 리미터 원터치 토글 */}
        <button
          onClick={() => setIsLimiterActive(!isLimiterActive)}
          className={cn(
            "px-3.5 py-1.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer shadow-xs",
            isLimiterActive
              ? "bg-purple-600 hover:bg-purple-700 text-white"
              : "bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/40"
          )}
        >
          {isLimiterActive ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>안티 클리핑 ON (왜곡 방어)</span>
            </>
          ) : (
            <>
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>리미터 OFF</span>
            </>
          )}
        </button>
      </div>

      {/* ── 메인 쇼케이스 뷰포트: 홈 화면의 [ANALOG DRIVE] 원형 노브 & VU 미터 대형 스테이지 ── */}
      <div
        onWheel={handleWheel}
        className="relative rounded-2xl overflow-hidden border border-purple-200/80 dark:border-slate-700 bg-gradient-to-br from-purple-50/50 via-white to-purple-50/20 dark:from-slate-800 dark:to-slate-900 shadow-xs p-5 sm:p-7 flex flex-col justify-between min-h-[340px] select-none"
      >
        {/* 상단 룰러 & 노브 가이드 뱃지 */}
        <div className="flex items-center justify-between text-xs font-mono text-purple-800/80 dark:text-purple-300 border-b border-purple-200/70 dark:border-slate-700 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="font-bold">PRE-AMP GAIN</span>
            <span className="text-purple-500/60">•</span>
            <span className="text-[11px] text-purple-700/70 dark:text-purple-400 font-bold">
              PRECISION ANALOG DRIVE CONSOLE
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-purple-50 text-purple-800 font-bold border border-purple-300 shadow-2xs text-[10px]">
              CLICK / SCROLL ADJUST
            </span>
            <span className="font-bold">01:00.00</span>
          </div>
        </div>

        {/* ── 중앙 아날로그 콘솔: 대형 아날로그 노브 다이얼 + L/R 아날로그 VU 미터 ── */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-6 my-6">
          {/* 좌측: L채널 아날로그 VU 미터 */}
          <div className="flex flex-col items-center bg-white dark:bg-slate-800/90 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xs space-y-2">
            <div className="flex items-center justify-between w-full text-xs font-mono text-purple-700 dark:text-purple-300 font-bold border-b border-slate-100 dark:border-slate-700 pb-1.5">
              <span>LEFT CH VU</span>
              <span className="text-[10px] text-slate-400">ANALOG NEEDLE</span>
            </div>
            {/* VU 미터 바늘 SVG */}
            <div className="relative w-full h-24 flex items-center justify-center overflow-hidden">
              <svg viewBox="0 0 160 80" className="w-full h-full">
                {/* VU 눈금 아크 */}
                <path d="M 20 70 A 70 70 0 0 1 140 70" fill="none" stroke="#e2e8f0" strokeWidth="4" />
                <path d="M 115 28 A 70 70 0 0 1 140 70" fill="none" stroke="#f43f5e" strokeWidth="4" />
                {/* 눈금선들 */}
                {[-30, -20, -10, 0, 10, 20, 30].map((deg) => (
                  <line
                    key={deg}
                    x1="80"
                    y1="75"
                    x2={80 + Math.sin((deg * Math.PI) / 180) * 65}
                    y2={75 - Math.cos((deg * Math.PI) / 180) * 65}
                    stroke={deg > 15 ? "#f43f5e" : "#94a3b8"}
                    strokeWidth="1.5"
                  />
                ))}
                {/* 스윙 바늘 */}
                <line
                  x1="80"
                  y1="75"
                  x2={80 + Math.sin((vuNeedleL * Math.PI) / 180) * 65}
                  y2={75 - Math.cos((vuNeedleL * Math.PI) / 180) * 65}
                  stroke="#a855f7"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="transition-all duration-75"
                />
                <circle cx="80" cy="75" r="5" fill="#6b21a8" />
              </svg>
            </div>
            <span className="text-[10px] font-mono font-bold text-slate-500">
              L-PEAK: {Math.max(-24, clampedOutputPeak - 0.4).toFixed(1)} dBFS
            </span>
          </div>

          {/* 중앙: 대형 메탈릭 아날로그 드라이브 노브 (홈 화면의 AudioGainVisual 1:1 대형화) */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative w-36 h-36 flex items-center justify-center group cursor-pointer">
              {/* 원형 LED 눈금 링 */}
              <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full -rotate-90">
                <circle cx="50" cy="50" r="42" fill="none" stroke="#e2e8f0" strokeWidth="7" strokeDasharray="210 264" strokeLinecap="round" />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="#a855f7"
                  strokeWidth="7"
                  strokeDasharray={`${dashLength} 264`}
                  strokeLinecap="round"
                  className="transition-all duration-200 ease-out filter drop-shadow-[0_2px_8px_rgba(168,85,247,0.4)]"
                />
              </svg>

              {/* 회전 노브 캡 */}
              <div
                style={{ transform: `rotate(${rotationDeg}deg)` }}
                className="w-24 h-24 rounded-full bg-gradient-to-br from-white via-slate-50 to-slate-200 dark:from-slate-700 dark:to-slate-800 border-2 border-slate-300 dark:border-slate-600 shadow-lg flex flex-col items-center justify-center transition-transform duration-200 ease-out group-hover:border-purple-500 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.35)]"
              >
                {/* 상단 인디케이터 점 */}
                <div className="w-1.5 h-4 bg-purple-600 rounded-full mb-1 shadow-xs" />
                <span className="text-base font-mono font-black text-slate-900 dark:text-white leading-none mt-1">
                  {gainDb > 0 ? `+${gainDb.toFixed(1)}` : gainDb.toFixed(1)}
                </span>
                <span className="text-[10px] font-mono text-purple-700 dark:text-purple-300 font-bold mt-0.5">dB</span>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono text-slate-500 mt-2">
              <span className="text-purple-700 font-bold">-24 dB</span>
              <span className="text-slate-400 text-[11px]">Precision Analog Dial</span>
              <span className="text-purple-700 font-bold">+18 dB MAX</span>
            </div>
          </div>

          {/* 우측: R채널 아날로그 VU 미터 */}
          <div className="flex flex-col items-center bg-white dark:bg-slate-800/90 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xs space-y-2">
            <div className="flex items-center justify-between w-full text-xs font-mono text-purple-700 dark:text-purple-300 font-bold border-b border-slate-100 dark:border-slate-700 pb-1.5">
              <span>RIGHT CH VU</span>
              <span className="text-[10px] text-slate-400">ANALOG NEEDLE</span>
            </div>
            {/* VU 미터 바늘 SVG */}
            <div className="relative w-full h-24 flex items-center justify-center overflow-hidden">
              <svg viewBox="0 0 160 80" className="w-full h-full">
                {/* VU 눈금 아크 */}
                <path d="M 20 70 A 70 70 0 0 1 140 70" fill="none" stroke="#e2e8f0" strokeWidth="4" />
                <path d="M 115 28 A 70 70 0 0 1 140 70" fill="none" stroke="#f43f5e" strokeWidth="4" />
                {/* 눈금선들 */}
                {[-30, -20, -10, 0, 10, 20, 30].map((deg) => (
                  <line
                    key={deg}
                    x1="80"
                    y1="75"
                    x2={80 + Math.sin((deg * Math.PI) / 180) * 65}
                    y2={75 - Math.cos((deg * Math.PI) / 180) * 65}
                    stroke={deg > 15 ? "#f43f5e" : "#94a3b8"}
                    strokeWidth="1.5"
                  />
                ))}
                {/* 스윙 바늘 */}
                <line
                  x1="80"
                  y1="75"
                  x2={80 + Math.sin((vuNeedleR * Math.PI) / 180) * 65}
                  y2={75 - Math.cos((vuNeedleR * Math.PI) / 180) * 65}
                  stroke="#a855f7"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="transition-all duration-75"
                />
                <circle cx="80" cy="75" r="5" fill="#6b21a8" />
              </svg>
            </div>
            <span className="text-[10px] font-mono font-bold text-slate-500">
              R-PEAK: {Math.max(-24, clampedOutputPeak - 0.2).toFixed(1)} dBFS
            </span>
          </div>
        </div>

        {/* ── 하단 컨트롤 바: 재생/일시정지 + 드라이브 상태 ── */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-purple-200/70 dark:border-slate-700 pt-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-xs transition-all"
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
              {formatTime(currentTimeSec)} / 01:00.00
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono text-slate-500 dark:text-slate-400">
            <span className="text-purple-700 dark:text-purple-400 font-bold">32-Bit Float DSP</span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span className="text-slate-400">True Peak &lt; -0.1 dB</span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span className="text-purple-700 dark:text-purple-400 font-bold">
              {gainDb > 0 ? `+${gainDb.toFixed(1)}` : gainDb.toFixed(1)} dB Gain Applied
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
