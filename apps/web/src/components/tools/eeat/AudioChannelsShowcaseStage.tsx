import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Radio,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Zap,
  CheckCircle2,
  ShieldCheck,
  Music2,
  Layers,
  ArrowRight,
  Sliders,
  Volume2,
  Compass,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface AudioChannelsShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

// 16개 좌측(L) 채널 주파수 캡슐 바
const L_CHANNEL_BARS = [30, 60, 90, 45, 80, 50, 70, 40, 85, 60, 35, 75, 50, 80, 65, 40];
// 16개 우측(R) 채널 주파수 캡슐 바
const R_CHANNEL_BARS = [50, 70, 40, 85, 60, 35, 75, 30, 60, 90, 45, 80, 65, 45, 85, 55];

type ChannelPreset = 'mono-sum' | 'left-only' | 'right-only' | 'stereo-wide';

export function AudioChannelsShowcaseStage({ spec }: AudioChannelsShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activePreset, setActivePreset] = useState<ChannelPreset>('mono-sum');
  const [panBalance, setPanBalance] = useState<number>(0); // Center: 0 (-50 L ~ +50 R)
  const [phaseProtection, setPhaseProtection] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(12.0);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const totalDurationSec = 60.0;

  // 프리셋 선택
  const handleSelectPreset = (preset: ChannelPreset) => {
    setActivePreset(preset);
    if (preset === 'mono-sum') {
      setPanBalance(0);
    } else if (preset === 'left-only') {
      setPanBalance(-50);
    } else if (preset === 'right-only') {
      setPanBalance(50);
    } else if (preset === 'stereo-wide') {
      setPanBalance(0);
    }
  };

  // 화면 진입 시 1회 자동 스윕
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    handleSelectPreset('left-only');
    const timer = setTimeout(() => {
      handleSelectPreset('mono-sum');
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

  // 실시간 재생 헤드 루프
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
        const next = prev + deltaSec;
        if (next >= totalDurationSec) return 0.0;
        return next;
      });

      animFrameRef.current = requestAnimationFrame(updatePlayhead);
    };

    animFrameRef.current = requestAnimationFrame(updatePlayhead);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying]);

  // 시간 포맷
  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    const ms = Math.floor((sec % 1) * 100);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(ms).padStart(2, '0')}`;
  };

  // L/R 믹스 가중치 계산
  const leftWeight = (50 - panBalance) / 100; // 0 ~ 1.0
  const rightWeight = (50 + panBalance) / 100; // 0 ~ 1.0

  return (
    <div ref={containerRef} className="p-5 sm:p-7 space-y-6" data-module-id="audio-channels-showcase">
      {/* ── 단 1줄의 컴팩트 제어 툴바 (상하 텍스트 중복 0% 헌법) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/10 text-sky-600">
            <Compass className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700 dark:text-slate-200">채널 변환 모드</span>
          <span className="rounded-full bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300 px-2 py-0.5 text-[10px] font-semibold border border-sky-200 dark:border-sky-800">
            3D SPATIAL STEREO
          </span>
        </div>

        {/* 프리셋 선택 탭 */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60">
          {(
            [
              { id: 'mono-sum', label: '모노 머지 (L+R 통합)' },
              { id: 'left-only', label: 'Left 채널 단독' },
              { id: 'right-only', label: 'Right 채널 단독' },
              { id: 'stereo-wide', label: '와이드 스테레오' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              onClick={() => handleSelectPreset(item.id)}
              className={cn(
                "px-2.5 py-1 rounded-lg text-xs font-medium transition-all",
                activePreset === item.id
                  ? "bg-white dark:bg-slate-700 text-sky-600 dark:text-sky-400 font-bold shadow-xs border border-sky-500/20"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── 슬림 일체형 채널 컨트롤 바 (단 1줄 직관 제어) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-2xs">
        {/* 채널 레이아웃 뱃지 */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/80">
          <Layers className="w-3.5 h-3.5 text-blue-500" />
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">채널 레이아웃</span>
          <span className="text-xs font-black font-mono text-blue-600 dark:text-blue-400">
            {activePreset === 'mono-sum' ? '1-Ch Mono' : activePreset === 'stereo-wide' ? '2-Ch 3D Spatial' : '1-Ch Solo'}
          </span>
        </div>

        {/* 세로 구분선 */}
        <div className="hidden sm:block h-6 w-px bg-slate-200 dark:bg-slate-700" />

        {/* 팬 밸런스 슬라이더 */}
        <div className="flex-1 min-w-[200px] max-w-sm flex items-center gap-3">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400 shrink-0">L/R 밸런스</span>
          <input
            type="range"
            min="-50"
            max="50"
            step="1"
            value={panBalance}
            onChange={(e) => setPanBalance(parseInt(e.target.value))}
            className="w-full accent-sky-600 cursor-pointer h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none"
          />
          <span className="text-xs font-black font-mono px-2 py-0.5 rounded bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 border border-sky-200/80 shrink-0 min-w-[64px] text-center">
            {panBalance === 0 ? 'CENTER' : panBalance < 0 ? `L ${Math.abs(panBalance)}%` : `R ${panBalance}%`}
          </span>
        </div>

        {/* 세로 구분선 */}
        <div className="hidden sm:block h-6 w-px bg-slate-200 dark:bg-slate-700" />

        {/* 위상 간섭 보호 원터치 토글 */}
        <button
          onClick={() => setPhaseProtection(!phaseProtection)}
          className={cn(
            "px-3.5 py-1.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer shadow-xs",
            phaseProtection
              ? "bg-sky-600 hover:bg-sky-700 text-white"
              : "bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200"
          )}
        >
          {phaseProtection ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>위상 상쇄 방지 ON</span>
            </>
          ) : (
            <>
              <RotateCcw className="w-3.5 h-3.5" />
              <span>방지 OFF</span>
            </>
          )}
        </button>
      </div>

      {/* ── 메인 쇼케이스 뷰포트: 홈 화면의 [3D SPATIAL] L/R 캡슐 바 분리 대형 스테이지 ── */}
      <div className="relative rounded-2xl overflow-hidden border border-sky-200/80 dark:border-slate-700 bg-gradient-to-br from-sky-50/50 via-white to-sky-50/20 dark:from-slate-800 dark:to-slate-900 shadow-xs p-5 sm:p-7 flex flex-col justify-between min-h-[340px] select-none">
        {/* 상단 룰러 & 채널 상태 뱃지 */}
        <div className="flex items-center justify-between text-xs font-mono text-sky-800/80 dark:text-sky-300 border-b border-sky-200/70 dark:border-slate-700 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="font-bold text-sky-700 dark:text-sky-400">LEFT CH (45°L)</span>
            <span className="text-sky-500/60">•</span>
            <span className="text-[11px] text-sky-800/70 dark:text-sky-300 font-bold">
              {activePreset === 'mono-sum' ? 'DUAL MONO MERGE' : '3D SPATIAL STEREO'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-sky-50 text-sky-800 font-bold border border-sky-300 shadow-2xs text-[10px]">
              RIGHT CH (45°R)
            </span>
            <span className="font-bold">01:00.00</span>
          </div>
        </div>

        {/* ── 중앙 L/R 분리 캡슐 바 트랙 (홈 화면 AudioChannelsVisual 1:1 대형화) ── */}
        <div className="flex flex-col justify-around my-6 gap-4">
          {/* L Channel Capsule Track */}
          <div className="flex items-center gap-4 bg-white dark:bg-slate-800/90 p-4 rounded-2xl border border-sky-200 dark:border-slate-700 shadow-xs">
            <span className="text-sm font-mono font-black text-sky-600 dark:text-sky-400 w-16 shrink-0">
              LEFT (L)
            </span>
            <div className="flex items-center gap-2 flex-1 h-14 px-2">
              {L_CHANNEL_BARS.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-full bg-sky-500 transition-all duration-300"
                  style={{ height: `${h * leftWeight}%` }}
                />
              ))}
            </div>
            <span className="text-xs font-mono font-bold text-sky-700 dark:text-sky-300 w-12 text-right shrink-0">
              {Math.round(leftWeight * 100)}%
            </span>
          </div>

          {/* R Channel Capsule Track */}
          <div className="flex items-center gap-4 bg-white dark:bg-slate-800/90 p-4 rounded-2xl border border-blue-200 dark:border-slate-700 shadow-xs">
            <span className="text-sm font-mono font-black text-blue-600 dark:text-blue-400 w-16 shrink-0">
              RIGHT (R)
            </span>
            <div className="flex items-center gap-2 flex-1 h-14 px-2">
              {R_CHANNEL_BARS.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-full bg-blue-600 transition-all duration-300"
                  style={{ height: `${h * rightWeight}%` }}
                />
              ))}
            </div>
            <span className="text-xs font-mono font-bold text-blue-700 dark:text-blue-300 w-12 text-right shrink-0">
              {Math.round(rightWeight * 100)}%
            </span>
          </div>
        </div>

        {/* ── 하단 컨트롤 바: 재생/일시정지 + 공간음향 상태 ── */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-sky-200/70 dark:border-slate-700 pt-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-xs transition-all"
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
            <span className="text-sky-700 dark:text-sky-400 font-bold">Phase In-Sync</span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span className="text-slate-400">Pan & Balance Studio</span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span className="text-blue-700 dark:text-blue-400 font-bold">Stereo Expand</span>
          </div>
        </div>
      </div>
    </div>
  );
}
