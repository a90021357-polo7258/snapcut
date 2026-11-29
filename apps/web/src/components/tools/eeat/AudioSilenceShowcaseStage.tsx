import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Scissors,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Zap,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Sliders,
  Volume2,
  Activity,
  Layers,
  ArrowRight,
  VolumeX,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface AudioSilenceShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

type SilencePreset = 'dialogue' | 'interview' | 'lecture' | 'aggressive';

interface PresetConfig {
  id: SilencePreset;
  label: string;
  thresholdDb: number;
  minDurationSec: number;
  paddingSec: number;
  timeSavedPercent: number;
}

const PRESETS: PresetConfig[] = [
  { id: 'dialogue', label: '일상 대화 (-30dB / 0.4s)', thresholdDb: -30, minDurationSec: 0.4, paddingSec: 0.1, timeSavedPercent: 28 },
  { id: 'interview', label: '인터뷰 (-35dB / 0.5s)', thresholdDb: -35, minDurationSec: 0.5, paddingSec: 0.15, timeSavedPercent: 35 },
  { id: 'lecture', label: '강의 녹음 (-40dB / 0.6s)', thresholdDb: -40, minDurationSec: 0.6, paddingSec: 0.2, timeSavedPercent: 42 },
  { id: 'aggressive', label: '강력 절삭 (-25dB / 0.3s)', thresholdDb: -25, minDurationSec: 0.3, paddingSec: 0.05, timeSavedPercent: 48 },
];

export function AudioSilenceShowcaseStage({ spec }: AudioSilenceShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activePreset, setActivePreset] = useState<SilencePreset>('dialogue');
  const [isJumpCutActive, setIsJumpCutActive] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(10.0);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const currentPreset = PRESETS.find((p) => p.id === activePreset) || PRESETS[0];
  const originalDurationSec = 60.0;
  const timeSavedSec = (originalDurationSec * currentPreset.timeSavedPercent) / 100;
  const compactDurationSec = originalDurationSec - timeSavedSec;

  // 프리셋 선택
  const handleSelectPreset = (preset: SilencePreset) => {
    setActivePreset(preset);
    setIsJumpCutActive(true);
  };

  // 화면 진입 시 1회 자동 스윕
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    setIsJumpCutActive(false);
    const timer = setTimeout(() => {
      setIsJumpCutActive(true);
      setActivePreset('dialogue');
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

  // 실시간 재생 헤드 루프 (침묵 구간 도달 시 스마트 점프 컷 스킵)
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
        let next = prev + deltaSec;

        // 점프 컷 활성화 상태에서 특정 침묵 구간(예: 14초~18초, 32초~37초)을 만나면 즉시 다음 음성으로 순간이동
        if (isJumpCutActive) {
          if (next >= 14.0 && next < 18.0) next = 18.2;
          if (next >= 32.0 && next < 37.0) next = 37.2;
          if (next >= 48.0 && next < 52.0) next = 52.2;
        }

        if (next >= originalDurationSec) return 0.0;
        return next;
      });

      animFrameRef.current = requestAnimationFrame(updatePlayhead);
    };

    animFrameRef.current = requestAnimationFrame(updatePlayhead);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, isJumpCutActive]);

  // 시간 포맷
  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    const ms = Math.floor((sec % 1) * 100);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(ms).padStart(2, '0')}`;
  };

  const playheadPercent = (currentTimeSec / originalDurationSec) * 100;

  // 원본 시퀀스 조각 (음성 vs 무음)
  // [시작, 끝, 유형, 높이]
  const rawSegments = [
    { start: 0, end: 14, type: 'speech', label: '스피치 발화 1 (00:00 ~ 00:14)' },
    { start: 14, end: 18, type: 'silence', label: '침묵 4.0초' },
    { start: 18, end: 32, type: 'speech', label: '스피치 발화 2 (00:18 ~ 00:32)' },
    { start: 32, end: 37, type: 'silence', label: '침묵 5.0초' },
    { start: 37, end: 48, type: 'speech', label: '스피치 발화 3 (00:37 ~ 00:48)' },
    { start: 48, end: 52, type: 'silence', label: '침묵 4.0초' },
    { start: 52, end: 60, type: 'speech', label: '스피치 발화 4 (00:52 ~ 01:00)' },
  ];

  return (
    <div ref={containerRef} className="p-5 sm:p-7 space-y-6" data-module-id="audio-silence-showcase">
      {/* ── 단 1줄의 컴팩트 제어 툴바 (상하 텍스트 중복 0% 헌법) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600">
            <Scissors className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700 dark:text-slate-200">무음 삭제 모드</span>
          <span className="rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 px-2 py-0.5 text-[10px] font-semibold border border-emerald-200 dark:border-emerald-800">
            SMART JUMP-CUT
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
                  ? "bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 font-bold shadow-xs border border-emerald-500/20"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── 슬림 일체형 무음 제거 스마트 바 (단 1줄 직관 제어) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-2xs">
        {/* 감지된 무음 구간 뱃지 */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800/80">
          <VolumeX className="w-3.5 h-3.5 text-rose-500" />
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">감지된 침묵</span>
          <span className="text-xs font-black font-mono text-rose-600 dark:text-rose-400">14개 구간 ({timeSavedSec.toFixed(1)}초)</span>
        </div>

        {/* 세로 구분선 */}
        <div className="hidden sm:block h-6 w-px bg-slate-200 dark:bg-slate-700" />

        {/* 단축 후 러닝타임 */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/80">
          <Clock className="w-3.5 h-3.5 text-emerald-500" />
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">단축 후</span>
          <span className="text-xs font-black font-mono text-emerald-600 dark:text-emerald-400">{formatTime(compactDurationSec)}</span>
          <span className="text-[11px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300">
            -{timeSavedSec.toFixed(0)}초 절약
          </span>
        </div>

        {/* 세로 구분선 */}
        <div className="hidden sm:block h-6 w-px bg-slate-200 dark:bg-slate-700" />

        {/* 점프 컷 활성화 원터치 버튼 */}
        <button
          onClick={() => setIsJumpCutActive(!isJumpCutActive)}
          className={cn(
            "px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer shadow-xs",
            isJumpCutActive
              ? "bg-emerald-600 hover:bg-emerald-700 text-white"
              : "bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200"
          )}
        >
          {isJumpCutActive ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>점프컷 적용 중 (침묵 자동 스킵 ON)</span>
            </>
          ) : (
            <>
              <RotateCcw className="w-4 h-4" />
              <span>점프컷 OFF (원본 청취)</span>
            </>
          )}
        </button>
      </div>

      {/* ── 메인 쇼케이스 뷰포트: [SILENCE CUT] 원본 침묵 트랙 vs 점프 컷 압축 트랙 대형 스테이지 ── */}
      <div className="relative rounded-2xl overflow-hidden border border-emerald-200/80 dark:border-slate-700 bg-gradient-to-br from-emerald-50/50 via-white to-emerald-50/20 dark:from-slate-800 dark:to-slate-900 shadow-xs p-5 sm:p-7 flex flex-col justify-between min-h-[360px] select-none">
        {/* 상단 룰러 & 텔레메트리 뱃지 */}
        <div className="flex items-center justify-between text-xs font-mono text-emerald-800/80 dark:text-emerald-300 border-b border-emerald-200/70 dark:border-slate-700 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="font-bold">SILENCE GATE SCANNER</span>
            <span className="text-emerald-500/60">•</span>
            <span className="text-[11px] text-emerald-700/70 dark:text-emerald-400 font-bold">
              {isJumpCutActive
                ? `점프 컷 모드 가동 (총 ${timeSavedSec.toFixed(1)}초 침묵 절삭)`
                : '원본 모니터링 모드 (정적 포함)'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-emerald-50 text-emerald-800 font-bold border border-emerald-300 shadow-2xs text-[10px]">
              {currentPreset.thresholdDb} dB GATE
            </span>
            <span className="font-bold">{isJumpCutActive ? formatTime(compactDurationSec) : '01:00.00'}</span>
          </div>
        </div>

        {/* ── 중앙 비교 비주얼: 상단 원본 트랙 (침묵 빗금 표시) ➔ 하단 점프 컷 압축 트랙 ── */}
        <div className="flex flex-col justify-around my-6 gap-5">
          {/* 1. 상단: 원본 오디오 스트림 (발화 구간 + 침묵 빗금 박스) */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs font-mono text-slate-500 px-1">
              <span className="font-bold text-slate-700 dark:text-slate-300">
                1. 원본 오디오 (RAW STREAM) · 침묵 구간 자동 감지
              </span>
              <span className="text-rose-600 font-bold text-[11px]">
                붉은 빗금 구역 = 불필요한 침묵 (총 3개 구간 / 13.0초)
              </span>
            </div>

            <div className="relative h-16 bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-200 dark:border-slate-700 p-2 flex items-center overflow-hidden shadow-xs">
              {rawSegments.map((seg, idx) => {
                const widthPct = ((seg.end - seg.start) / originalDurationSec) * 100;
                const isSilence = seg.type === 'silence';

                return (
                  <div
                    key={idx}
                    style={{ width: `${widthPct}%` }}
                    className={cn(
                      "h-full rounded-lg flex items-center justify-center relative overflow-hidden transition-all mx-[1px]",
                      isSilence
                        ? "bg-rose-50/80 dark:bg-rose-950/40 border border-dashed border-rose-300 dark:border-rose-700"
                        : "bg-emerald-500/20 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700"
                    )}
                    title={seg.label}
                  >
                    {isSilence ? (
                      <div className="flex flex-col items-center">
                        <span className="text-[9px] font-mono font-black text-rose-600 dark:text-rose-400">
                          {seg.label}
                        </span>
                        <span className="text-[7px] font-mono text-rose-500">DELETE ✂</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center gap-1 w-full px-2 h-full">
                        {Array.from({ length: 6 }).map((_, barIdx) => (
                          <div
                            key={barIdx}
                            className="flex-1 rounded-full bg-emerald-600/70"
                            style={{ height: `${30 + (barIdx % 3) * 30}%` }}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* 실시간 재생 헤드 트래커 */}
              <div
                className="absolute top-0 bottom-0 pointer-events-none transition-all duration-75 z-20 flex flex-col items-center"
                style={{ left: `${playheadPercent}%` }}
              >
                <div className="w-2.5 h-2.5 rotate-45 bg-rose-500 shadow-xs border border-white -mt-1 shrink-0" />
                <div className="w-[1.5px] h-full bg-rose-500 shadow-xs" />
              </div>
            </div>
          </div>

          {/* 중앙 변환 인디케이터 화살표 */}
          <div className="flex items-center justify-center gap-3 py-1">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-emerald-300 dark:via-emerald-700 to-transparent" />
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-400 text-xs font-mono font-bold shadow-xs">
              <Zap className="w-3.5 h-3.5 fill-current text-amber-500" />
              <span>SMART JUMP-CUT COMPRESSION (-{currentPreset.timeSavedPercent}% RUNTIME)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-emerald-300 dark:via-emerald-700 to-transparent" />
          </div>

          {/* 2. 하단: 점프 컷 완료 콤팩트 스트림 (침묵이 사라지고 음성만 매끄럽게 연결) */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs font-mono text-slate-500 px-1">
              <span className="font-bold text-emerald-800 dark:text-emerald-300">
                2. 점프 컷 결과물 (COMPACT JUMP-CUT STREAM) · 무음 구간 자동 정리 완료
              </span>
              <span className="text-emerald-600 font-bold text-[11px]">
                단축 재생 시간: {formatTime(compactDurationSec)} (말소리 끊김 없음)
              </span>
            </div>

            <div className={cn(
              "relative h-16 rounded-2xl border p-2 flex items-center overflow-hidden shadow-xs transition-all duration-300",
              isJumpCutActive
                ? "bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700"
                : "bg-white dark:bg-slate-800 border-slate-200 opacity-60"
            )}>
              {/* 침묵이 제거되어 연속으로 이어진 음성 블록들 */}
              <div className="flex items-center w-full h-full gap-2">
                {[
                  { name: '스피치 발화 1', bars: 8 },
                  { name: '스피치 발화 2', bars: 10 },
                  { name: '스피치 발화 3', bars: 8 },
                  { name: '스피치 발화 4', bars: 6 },
                ].map((chunk, chunkIdx) => (
                  <div
                    key={chunkIdx}
                    className="flex-1 h-full bg-white dark:bg-slate-800 rounded-xl border border-emerald-300 dark:border-emerald-700 p-1.5 flex flex-col justify-between shadow-2xs"
                  >
                    <div className="flex items-center justify-between text-[8px] font-mono text-emerald-800 dark:text-emerald-300 font-bold">
                      <span>{chunk.name}</span>
                      <span className="text-emerald-600">SEAMLESS ⚡</span>
                    </div>
                    <div className="flex items-end justify-between gap-1 h-6 px-1">
                      {Array.from({ length: chunk.bars }).map((_, barI) => (
                        <div
                          key={barI}
                          className="flex-1 rounded-full bg-emerald-500"
                          style={{ height: `${40 + (barI % 4) * 20}%` }}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── 하단 컨트롤 바: 재생/일시정지 + 무음 삭제 상태 ── */}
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
            <span className="text-emerald-700 dark:text-emerald-400 font-bold">Smart Silence Cut</span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span className="text-slate-400">Padding 0.1s Smooth Cut</span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span className="text-emerald-700 dark:text-emerald-400 font-bold">
              -{timeSavedSec.toFixed(1)}s Saved ({currentPreset.timeSavedPercent}%)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
