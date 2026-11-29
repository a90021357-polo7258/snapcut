import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Sliders,
  Play,
  Pause,
  RotateCcw,
  ShieldCheck,
  Radio,
  Activity,
  CheckCircle2,
  Volume2,
  Sparkles,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface AudioNormalizeShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

type TargetPreset = 'youtube' | 'spotify' | 'apple' | 'broadcast' | 'peak';

interface PresetConfig {
  id: TargetPreset;
  label: string;
  targetLufs: number;
  truePeak: number;
  platform: string;
}

const PRESETS: PresetConfig[] = [
  { id: 'youtube', label: 'YouTube (-14 LUFS)', targetLufs: -14.0, truePeak: -1.0, platform: 'YouTube / Shorts' },
  { id: 'spotify', label: 'Spotify (-14 LUFS)', targetLufs: -14.0, truePeak: -1.0, platform: 'Spotify Standard' },
  { id: 'apple', label: 'Apple Music (-16 LUFS)', targetLufs: -16.0, truePeak: -1.0, platform: 'Apple Sound Check' },
  { id: 'broadcast', label: '방송 규격 (-23 LUFS)', targetLufs: -23.0, truePeak: -2.0, platform: 'EBU R128 TV/Radio' },
  { id: 'peak', label: '피크 정규화 (0 dB)', targetLufs: -11.5, truePeak: -0.1, platform: 'Peak 100% Max' },
];

export function AudioNormalizeShowcaseStage({ spec }: AudioNormalizeShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activePreset, setActivePreset] = useState<TargetPreset>('youtube');
  const [isNormalized, setIsNormalized] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(14.5);
  const [vuTick, setVuTick] = useState<number>(0);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const currentPresetConfig = PRESETS.find((p) => p.id === activePreset) || PRESETS[0];
  const inputLufs = -23.8; // 입력 원본의 작은 음압
  const gainCompensationDb = (currentPresetConfig.targetLufs - inputLufs).toFixed(1);

  const totalDurationSec = 60.0;

  // 프리셋 선택 핸들러
  const handleSelectPreset = (preset: TargetPreset) => {
    setActivePreset(preset);
    setIsNormalized(true);
  };

  // 화면 진입 시 1회 자동 맛보기 시연
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    setIsNormalized(false);
    const timer = setTimeout(() => {
      setIsNormalized(true);
      setActivePreset('youtube');
    }, 800);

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

  // 실시간 재생 및 VU 미터 펄스 루프
  useEffect(() => {
    if (!isPlaying) {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      return;
    }

    lastTimeRef.current = performance.now();
    let tickCount = 0;
    const updatePlayhead = (now: number) => {
      const deltaSec = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      setCurrentTimeSec((prev) => {
        const next = prev + deltaSec;
        if (next >= totalDurationSec) return 0.0;
        return next;
      });

      tickCount++;
      if (tickCount % 6 === 0) {
        setVuTick((prev) => (prev + 1) % 100);
      }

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

  // 10단 LED 바 배열
  const LED_COUNT = 10;
  const rawBars = [3, 2, 4, 3, 2, 3, 4, 2, 3, 2];
  const boostBars = isNormalized
    ? [8, 9, 7, 8, 9, 8, 7, 9, 8, 7]
    : [3, 2, 4, 3, 2, 3, 4, 2, 3, 2];

  return (
    <div ref={containerRef} className="p-5 sm:p-7 space-y-6" data-module-id="audio-normalize-showcase">
      {/* ── 단 1줄의 컴팩트 제어 툴바 (상하 텍스트 중복 0% 헌법) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600">
            <Sliders className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700 dark:text-slate-200">라우드니스 정규화 모드</span>
          <span className="rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 px-2 py-0.5 text-[10px] font-semibold border border-emerald-200 dark:border-emerald-800">
            EBU R128
          </span>
        </div>

        {/* 타겟 스트리밍 플랫폼 프리셋 탭 */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              onClick={() => handleSelectPreset(p.id)}
              className={cn(
                "px-2.5 py-1 rounded-lg text-xs font-mono font-medium transition-all",
                activePreset === p.id
                  ? "bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 font-bold shadow-xs border border-emerald-500/20"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── 슬림 일체형 라우드니스 스마트 바 (단 1줄 직관 제어) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-2xs">
        {/* 원본 vs 목표 음량 대조 뱃지 */}
        <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/80">
            <Activity className="w-3.5 h-3.5 text-blue-500" />
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">현재 음량</span>
            <span className="text-xs font-black font-mono text-blue-600 dark:text-blue-400">{inputLufs} LUFS</span>
          </div>

          <div className="flex items-center gap-1.5 text-slate-400 font-mono text-xs font-bold">
            <span>➔</span>
            <span className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200/80 dark:border-emerald-800/60 text-[11px]">
              +{gainCompensationDb} dB 자동 보정
            </span>
            <span>➔</span>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/80">
            <Radio className="w-3.5 h-3.5 text-emerald-500" />
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">목표 ({currentPresetConfig.platform})</span>
            <span className="text-xs font-black font-mono text-emerald-600 dark:text-emerald-400">
              {currentPresetConfig.targetLufs.toFixed(1)} LUFS
            </span>
          </div>
        </div>

        {/* 원터치 정규화 토글 버튼 */}
        <button
          onClick={() => setIsNormalized(!isNormalized)}
          className={cn(
            "px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-xs",
            isNormalized
              ? "bg-emerald-500 hover:bg-emerald-600 text-white"
              : "bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200"
          )}
        >
          {isNormalized ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>정규화 음량 적용 중 (ON)</span>
            </>
          ) : (
            <>
              <RotateCcw className="w-4 h-4" />
              <span>원본 작은 소리 (OFF)</span>
            </>
          )}
        </button>
      </div>

      {/* ── 메인 쇼케이스 뷰포트: 홈 화면의 [LUFS TARGET] 듀얼 블록 비교 대형 스테이지 ── */}
      <div className="relative rounded-2xl overflow-hidden border border-emerald-200/80 dark:border-slate-700 bg-gradient-to-br from-emerald-50/50 via-white to-emerald-50/20 dark:from-slate-800 dark:to-slate-900 shadow-xs p-5 sm:p-7 flex flex-col justify-between min-h-[320px] select-none">
        {/* 상단 룰러 & 음압 상태 뱃지 */}
        <div className="flex items-center justify-between text-xs font-mono text-emerald-800/80 dark:text-emerald-300 border-b border-emerald-200/70 dark:border-slate-700 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="font-bold">EBU R128 · -14 LUFS</span>
            <span className="text-emerald-500/60">•</span>
            <span className="text-[11px] text-emerald-700/70 dark:text-emerald-400">
              {isNormalized ? `통합 음압 최적화 완료 (+${gainCompensationDb} dB)` : '원본 측정 모드 (RAW)'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-emerald-50 text-emerald-800 font-bold border border-emerald-300 shadow-2xs text-[10px]">
              TRUE PEAK: -0.1 dBTP
            </span>
            <span className="font-bold">01:00.00</span>
          </div>
        </div>

        {/* ── 중앙 듀얼 블록 비교 다이어그램: 홈 화면 AudioNormalizeVisual의 1:1 대형화 ── */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-4 my-6">
          {/* 좌측 블록: RAW (-24 LUFS) 미약 음압 */}
          <div className="flex flex-col items-center bg-white dark:bg-slate-800/90 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xs space-y-3">
            <div className="flex items-center justify-between w-full text-xs font-mono border-b border-slate-100 dark:border-slate-700 pb-2">
              <span className="font-bold text-slate-600 dark:text-slate-300">RAW (-24 LUFS)</span>
              <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-500 text-[10px] font-bold">
                LOW OUTPUT
              </span>
            </div>

            {/* 10단 멀티 바 LED 미터링 */}
            <div className="flex items-end justify-center gap-2 h-24 w-full px-2">
              {rawBars.map((activeLevel, i) => {
                const dynamicPulse = isPlaying ? ((vuTick + i * 2) % 3) - 1 : 0;
                const currentLevel = Math.max(1, activeLevel + dynamicPulse);
                return (
                  <div key={i} className="flex-1 flex flex-col justify-end gap-1 h-full max-w-[20px]">
                    {Array.from({ length: LED_COUNT }).map((_, ledIdx) => {
                      const isLit = ledIdx < currentLevel;
                      return (
                        <div
                          key={ledIdx}
                          className={cn(
                            "w-full h-1.5 rounded-xs transition-colors duration-100",
                            isLit
                              ? "bg-emerald-500/60 shadow-xs"
                              : "bg-slate-100 dark:bg-slate-700/60"
                          )}
                        />
                      );
                    })}
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between w-full text-[11px] font-mono text-slate-400 pt-1 border-t border-slate-100 dark:border-slate-700">
              <span>기존 음압: -23.8 LUFS</span>
              <span className="text-amber-600 font-semibold">소리 작음 / 청취 불편</span>
            </div>
          </div>

          {/* 중앙 화살표 & WASM 정규화 인포 뱃지 */}
          <div className="flex flex-col items-center justify-center gap-2 py-2">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-300 dark:border-emerald-700 text-emerald-600 dark:text-emerald-400 shadow-xs">
              <ArrowRight className="w-6 h-6 stroke-[2.5]" />
            </div>
            <span className="text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
              +{gainCompensationDb} dB
            </span>
          </div>

          {/* 우측 블록: BOOST (-14 LUFS) 정규화 최적화 음압 */}
          <div className={cn(
            "flex flex-col items-center p-5 rounded-2xl border transition-all duration-300 space-y-3 shadow-xs",
            isNormalized
              ? "bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700 shadow-emerald-500/10"
              : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 opacity-60"
          )}>
            <div className="flex items-center justify-between w-full text-xs font-mono border-b border-emerald-200/60 dark:border-emerald-800 pb-2">
              <span className="font-bold text-emerald-900 dark:text-emerald-200">
                BOOST ({currentPresetConfig.targetLufs.toFixed(1)} LUFS)
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500 text-white text-[10px] font-black shadow-2xs">
                {isNormalized ? "NORMALIZED" : "BYPASS"}
              </span>
            </div>

            {/* 10단 풀 컬러 LED 미터링 (그린 -> 앰버 -> 로즈) */}
            <div className="flex items-end justify-center gap-2 h-24 w-full px-2">
              {boostBars.map((activeLevel, i) => {
                const dynamicPulse = isPlaying && isNormalized ? ((vuTick + i * 3) % 4) - 1 : 0;
                const currentLevel = Math.max(1, Math.min(10, activeLevel + dynamicPulse));
                return (
                  <div key={i} className="flex-1 flex flex-col justify-end gap-1 h-full max-w-[20px]">
                    {Array.from({ length: LED_COUNT }).map((_, ledIdx) => {
                      const isLit = ledIdx < currentLevel;
                      // 색상: 상단 2단 로즈, 그 아래 2단 앰버, 나머지 에메랄드
                      let ledColor = "bg-slate-100 dark:bg-slate-700/60";
                      if (isLit) {
                        if (ledIdx >= 8) ledColor = "bg-rose-500 shadow-2xs";
                        else if (ledIdx >= 6) ledColor = "bg-amber-400 shadow-2xs";
                        else if (ledIdx >= 4) ledColor = "bg-emerald-500";
                        else ledColor = "bg-emerald-600";
                      }

                      return (
                        <div
                          key={ledIdx}
                          className={cn("w-full h-1.5 rounded-xs transition-colors duration-100", ledColor)}
                        />
                      );
                    })}
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between w-full text-[11px] font-mono text-emerald-800 dark:text-emerald-300 pt-1 border-t border-emerald-200/60 dark:border-emerald-800">
              <span className="font-bold">목표 음압: {currentPresetConfig.targetLufs} LUFS</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Low Distortion · True Peak 방어</span>
            </div>
          </div>
        </div>

        {/* ── 하단 컨트롤 바: 재생/일시정지 + 방송 규격 상태 ── */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-emerald-200/70 dark:border-slate-700 pt-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-all"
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
            <span className="text-emerald-700 dark:text-emerald-400 font-bold">BALANCED LEVEL</span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span className="text-slate-400">Broadcast Limiter</span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span className="text-emerald-700 dark:text-emerald-400 font-bold">
              {currentPresetConfig.targetLufs} LUFS (음량 정규화 적용)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
