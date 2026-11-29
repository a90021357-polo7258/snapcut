import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Play,
  Pause,
  RotateCcw,
  Zap,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Sliders,
  Volume2,
  Activity,
  Layers,
  ArrowRight,
  Filter,
  Wind,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface AudioNoiseShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

type NoisePreset = 'ac-fan' | 'white-noise' | 'electric-hum' | 'wind';

interface PresetConfig {
  id: NoisePreset;
  label: string;
  detectedNoise: string;
  noiseDb: number;
  snrImprovementDb: number;
  reductionDb: number;
}

const PRESETS: PresetConfig[] = [
  { id: 'ac-fan', label: '에어컨 / 팬 소음 (-18dB)', detectedNoise: '에어컨/환풍기 지속 소음 (120Hz~400Hz)', noiseDb: -34.8, snrImprovementDb: 16.2, reductionDb: 18 },
  { id: 'white-noise', label: '마이크 화이트노이즈 (-15dB)', detectedNoise: '마이크 프리앰프 치찰음/히스 (2kHz~8kHz)', noiseDb: -38.2, snrImprovementDb: 14.5, reductionDb: 15 },
  { id: 'electric-hum', label: '전기 험 노이즈 (60Hz)', detectedNoise: '접지 불량 전기 험 (60Hz & 120Hz 하모닉)', noiseDb: -31.4, snrImprovementDb: 18.0, reductionDb: 22 },
  { id: 'wind', label: '야외 바람소리 (-12dB)', detectedNoise: '야외 돌풍 저주파 럼블 (<100Hz)', noiseDb: -29.0, snrImprovementDb: 12.8, reductionDb: 14 },
];

export function AudioNoiseShowcaseStage({ spec }: AudioNoiseShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activePreset, setActivePreset] = useState<NoisePreset>('ac-fan');
  const [isDenoiseActive, setIsDenoiseActive] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(12.0);
  const [pulseTick, setPulseTick] = useState<number>(0);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const currentPreset = PRESETS.find((p) => p.id === activePreset) || PRESETS[0];
  const totalDurationSec = 60.0;

  // 16개 주파수 밴드 데이터 (목소리 피크 + 노이즈 플로어)
  const voiceBands = [25, 45, 80, 95, 85, 70, 90, 85, 65, 55, 75, 60, 45, 30, 20, 15];
  const noiseFloor = [35, 38, 40, 36, 38, 42, 39, 37, 38, 41, 39, 38, 36, 35, 34, 32];

  // 프리셋 선택
  const handleSelectPreset = (preset: NoisePreset) => {
    setActivePreset(preset);
    setIsDenoiseActive(true);
  };

  // 화면 진입 시 1회 자동 스윕
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    setIsDenoiseActive(false);
    const timer = setTimeout(() => {
      setIsDenoiseActive(true);
      setActivePreset('ac-fan');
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
      if (tickCount % 5 === 0) {
        setPulseTick((prev) => (prev + 1) % 100);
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

  const playheadPercent = (currentTimeSec / totalDurationSec) * 100;

  return (
    <div ref={containerRef} className="p-5 sm:p-7 space-y-6" data-module-id="audio-noise-showcase">
      {/* ── 단 1줄의 컴팩트 제어 툴바 (상하 텍스트 중복 0% 헌법) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-500/10 text-teal-600">
            <Filter className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700 dark:text-slate-200">노이즈 리덕션 모드</span>
          <span className="rounded-full bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300 px-2 py-0.5 text-[10px] font-semibold border border-teal-200 dark:border-teal-800">
            SPECTRAL SUBTRACTION
          </span>
        </div>

        {/* 프리셋 선택 탭 */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              onClick={() => handleSelectPreset(p.id)}
              className={cn(
                "px-2.5 py-1 rounded-lg text-xs font-mono font-medium transition-all",
                activePreset === p.id
                  ? "bg-white dark:bg-slate-700 text-teal-700 dark:text-teal-400 font-bold shadow-xs border border-teal-500/20"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── 슬림 일체형 디노이즈 스마트 바 (단 1줄 직관 제어) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-2xs">
        {/* 잡음 검출 및 SNR 개선 대조 뱃지 */}
        <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800/80">
            <Wind className="w-3.5 h-3.5 text-amber-500" />
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">검출 잡음</span>
            <span className="text-xs font-black font-mono text-amber-600 dark:text-amber-400">
              {currentPreset.noiseDb} dBFS
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-slate-400 font-mono text-xs font-bold">
            <span>➔</span>
            <span className="px-2 py-0.5 rounded-md bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 border border-teal-200/80 dark:border-teal-800/60 text-[11px]">
              +{currentPreset.snrImprovementDb} dB SNR 개선
            </span>
            <span>➔</span>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800/80">
            <ShieldCheck className="w-3.5 h-3.5 text-teal-500" />
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">감쇄 필터</span>
            <span className="text-xs font-black font-mono text-teal-600 dark:text-teal-400">
              -{currentPreset.reductionDb} dB
            </span>
          </div>
        </div>

        {/* 원터치 디노이즈 토글 버튼 */}
        <button
          onClick={() => setIsDenoiseActive(!isDenoiseActive)}
          className={cn(
            "px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-xs",
            isDenoiseActive
              ? "bg-teal-600 hover:bg-teal-700 text-white"
              : "bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200"
          )}
        >
          {isDenoiseActive ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>디노이즈 적용 중 (배경 잡음 저감)</span>
            </>
          ) : (
            <>
              <RotateCcw className="w-4 h-4" />
              <span>원본 잡음 듣기 (OFF)</span>
            </>
          )}
        </button>
      </div>

      {/* ── 메인 쇼케이스 뷰포트: [FFT DENOISE] 듀얼 주파수 스펙트로그램 대형 스테이지 ── */}
      <div className="relative rounded-2xl overflow-hidden border border-teal-200/80 dark:border-slate-700 bg-gradient-to-br from-teal-50/50 via-white to-teal-50/20 dark:from-slate-800 dark:to-slate-900 shadow-xs p-5 sm:p-7 flex flex-col justify-between min-h-[360px] select-none">
        {/* 상단 룰러 & FFT 상태 뱃지 */}
        <div className="flex items-center justify-between text-xs font-mono text-teal-800/80 dark:text-teal-300 border-b border-teal-200/70 dark:border-slate-700 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="font-bold">FFT SPECTRAL DENOISER</span>
            <span className="text-teal-500/60">•</span>
            <span className="text-[11px] text-teal-700/70 dark:text-teal-400 font-bold">
              {isDenoiseActive
                ? `스펙트럼 감산 적용 (-${currentPreset.reductionDb}dB 노이즈 감쇄)`
                : '잡음 포함 원음 모니터링'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-teal-50 text-teal-800 font-bold border border-teal-300 shadow-2xs text-[10px]">
              SPECTRAL SUBTRACTION
            </span>
            <span className="font-bold">01:00.00</span>
          </div>
        </div>

        {/* ── 중앙 비교 비주얼: 상단 노이즈 스펙트럼 ➔ 하단 클린 보이스 스펙트럼 ── */}
        <div className="flex flex-col justify-around my-6 gap-5">
          {/* 1. 상단: 노이즈가 깔려있는 원본 스펙트럼 */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs font-mono text-slate-500 px-1">
              <span className="font-bold text-slate-700 dark:text-slate-300">
                1. 원본 스펙트럼 (NOISY SPECTRUM) · 하단에 두껍게 깔린 회색 지속 소음 플로어
              </span>
              <span className="text-amber-600 font-bold text-[11px]">
                NOISE FLOOR: {currentPreset.noiseDb} dBFS (목소리 마스킹)
              </span>
            </div>

            <div className="relative h-20 bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-200 dark:border-slate-700 p-3 flex items-end justify-between gap-1 overflow-hidden shadow-xs">
              {voiceBands.map((vHeight, i) => {
                const nHeight = noiseFloor[i];
                const dynamicNoise = isPlaying ? ((pulseTick + i * 2) % 6) - 3 : 0;
                const totalHeight = Math.min(100, vHeight + nHeight * 0.7 + dynamicNoise);

                return (
                  <div key={i} className="flex-1 flex flex-col justify-end items-center h-full gap-0.5">
                    {/* 음성 피크 바 */}
                    <div
                      className="w-full rounded-t-sm bg-amber-400/80 transition-all duration-100"
                      style={{ height: `${totalHeight * 0.6}%` }}
                    />
                    {/* 바닥 노이즈 층 */}
                    <div
                      className="w-full rounded-b-sm bg-slate-400/60 dark:bg-slate-500/60 transition-all duration-100"
                      style={{ height: `${nHeight * 0.4}%` }}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* 중앙 감산 필터 파이프라인 화살표 */}
          <div className="flex items-center justify-center gap-3 py-1">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-teal-300 dark:via-teal-700 to-transparent" />
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-300 dark:border-teal-700 text-teal-800 dark:text-teal-300 text-xs font-mono font-bold shadow-xs">
              <Sparkles className="w-3.5 h-3.5 fill-current text-teal-600" />
              <span>FFT SPECTRAL SUBTRACTION (-{currentPreset.reductionDb} dB NOISE REDUCTION)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-teal-300 dark:via-teal-700 to-transparent" />
          </div>

          {/* 2. 하단: 잡음이 말끔히 제거된 크리스탈 클리어 보이스 스펙트럼 */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs font-mono text-slate-500 px-1">
              <span className="font-bold text-teal-800 dark:text-teal-300">
                2. 노이즈 제거 결과물 (CRYSTAL CLEAN VOICE) · 바닥 잡음 저감 및 음성 선명도 유지
              </span>
              <span className="text-teal-600 font-bold text-[11px]">
                신호 대 잡음비 +{currentPreset.snrImprovementDb} dB 대폭 개선
              </span>
            </div>

            <div className={cn(
              "relative h-20 rounded-2xl border p-3 flex items-end justify-between gap-1 overflow-hidden shadow-xs transition-all duration-300",
              isDenoiseActive
                ? "bg-teal-50/80 dark:bg-teal-950/40 border-teal-300 dark:border-teal-700"
                : "bg-white dark:bg-slate-800 border-slate-200 opacity-60"
            )}>
              {voiceBands.map((vHeight, i) => {
                const dynamicVoice = isPlaying && isDenoiseActive ? ((pulseTick + i) % 4) - 2 : 0;
                const cleanHeight = Math.max(12, vHeight + dynamicVoice);

                return (
                  <div key={i} className="flex-1 flex flex-col justify-end items-center h-full">
                    <motion.div
                      animate={{ height: `${cleanHeight}%` }}
                      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                      className={cn(
                        "w-full rounded-full transition-all duration-100",
                        isDenoiseActive
                          ? "bg-gradient-to-t from-teal-600 to-teal-400 shadow-xs shadow-teal-500/30"
                          : "bg-slate-300 dark:bg-slate-600"
                      )}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── 하단 컨트롤 바: 재생/일시정지 + 디노이즈 상태 ── */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-teal-200/70 dark:border-slate-700 pt-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-xs transition-all"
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
            <span className="text-teal-700 dark:text-teal-400 font-bold">FFT Denoise Engine</span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span className="text-slate-400">Voice Formant Protected</span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span className="text-teal-700 dark:text-teal-400 font-bold">
              +{currentPreset.snrImprovementDb} dB SNR Boost
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
