import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Music2,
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
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface AudioPitchShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

type PitchPreset = '+12st' | '+4st' | '0st' | '-4st' | '-12st';

interface PianoKey {
  note: string;
  octave: number;
  freq: number;
  isBlack: boolean;
  semitoneOffset: number;
}

// 2-옥타브 건반 리스트 (C3 ~ C5)
const PIANO_KEYS: PianoKey[] = [
  { note: 'C', octave: 3, freq: 130.81, isBlack: false, semitoneOffset: -12 },
  { note: 'C#', octave: 3, freq: 138.59, isBlack: true, semitoneOffset: -11 },
  { note: 'D', octave: 3, freq: 146.83, isBlack: false, semitoneOffset: -10 },
  { note: 'D#', octave: 3, freq: 155.56, isBlack: true, semitoneOffset: -9 },
  { note: 'E', octave: 3, freq: 164.81, isBlack: false, semitoneOffset: -8 },
  { note: 'F', octave: 3, freq: 174.61, isBlack: false, semitoneOffset: -7 },
  { note: 'F#', octave: 3, freq: 185.00, isBlack: true, semitoneOffset: -6 },
  { note: 'G', octave: 3, freq: 196.00, isBlack: false, semitoneOffset: -5 },
  { note: 'G#', octave: 3, freq: 207.65, isBlack: true, semitoneOffset: -4 },
  { note: 'A', octave: 3, freq: 220.00, isBlack: false, semitoneOffset: -3 },
  { note: 'A#', octave: 3, freq: 233.08, isBlack: true, semitoneOffset: -2 },
  { note: 'B', octave: 3, freq: 246.94, isBlack: false, semitoneOffset: -1 },

  { note: 'C', octave: 4, freq: 261.63, isBlack: false, semitoneOffset: 0 },
  { note: 'C#', octave: 4, freq: 277.18, isBlack: true, semitoneOffset: 1 },
  { note: 'D', octave: 4, freq: 293.66, isBlack: false, semitoneOffset: 2 },
  { note: 'D#', octave: 4, freq: 311.13, isBlack: true, semitoneOffset: 3 },
  { note: 'E', octave: 4, freq: 329.63, isBlack: false, semitoneOffset: 4 },
  { note: 'F', octave: 4, freq: 349.23, isBlack: false, semitoneOffset: 5 },
  { note: 'F#', octave: 4, freq: 369.99, isBlack: true, semitoneOffset: 6 },
  { note: 'G', octave: 4, freq: 392.00, isBlack: false, semitoneOffset: 7 },
  { note: 'G#', octave: 4, freq: 415.30, isBlack: true, semitoneOffset: 8 },
  { note: 'A', octave: 4, freq: 440.00, isBlack: false, semitoneOffset: 9 },
  { note: 'A#', octave: 4, freq: 466.16, isBlack: true, semitoneOffset: 10 },
  { note: 'B', octave: 4, freq: 493.88, isBlack: false, semitoneOffset: 11 },

  { note: 'C', octave: 5, freq: 523.25, isBlack: false, semitoneOffset: 12 },
];

function playSynthTone(freq: number) {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gainNode.gain.setValueAtTime(0.001, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.38);
    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 450);
  } catch {
    // 오디오 컨텍스트 보안 예외 무시
  }
}

export function AudioPitchShowcaseStage({ spec }: AudioPitchShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [semitones, setSemitones] = useState<number>(2.0); // 기본 +2 반음
  const [fineCents, setFineCents] = useState<number>(0);
  const [formantPreserve, setFormantPreserve] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(15.0);
  const [activeNoteName, setActiveNoteName] = useState<string | null>('D4');
  const [activeFreq, setActiveFreq] = useState<number>(293.66);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const totalDurationSec = 60.0;

  // 프리셋 선택
  const handleSelectPreset = (preset: PitchPreset) => {
    switch (preset) {
      case '+12st': setSemitones(12.0); break;
      case '+4st': setSemitones(4.0); break;
      case '0st': setSemitones(0.0); break;
      case '-4st': setSemitones(-4.0); break;
      case '-12st': setSemitones(-12.0); break;
    }
  };

  // 화면 진입 시 0st -> +2st 자동 스윕
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    setSemitones(0.0);
    const timer = setTimeout(() => {
      setSemitones(2.0);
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

  // 건반 클릭 핸들러
  const handleKeyClick = (k: PianoKey) => {
    setActiveNoteName(`${k.note}${k.octave}`);
    setActiveFreq(k.freq);
    setSemitones(k.semitoneOffset);
    playSynthTone(k.freq);
  };

  // 시간 포맷
  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    const ms = Math.floor((sec % 1) * 100);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(ms).padStart(2, '0')}`;
  };

  // 주파수 배율 계산: 2^(semitones / 12)
  const frequencyMultiplier = Math.pow(2, (semitones + fineCents / 100) / 12);

  return (
    <div ref={containerRef} className="p-5 sm:p-7 space-y-6" data-module-id="audio-pitch-showcase">
      {/* ── 단 1줄의 컴팩트 제어 툴바 (상하 텍스트 중복 0% 헌법) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-pink-500/10 text-pink-600">
            <Music2 className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700 dark:text-slate-200">음정 피치 모드</span>
          <span className="rounded-full bg-pink-50 text-pink-700 dark:bg-pink-950/60 dark:text-pink-300 px-2 py-0.5 text-[10px] font-semibold border border-pink-200 dark:border-pink-800">
            FORMANT PRESERVED
          </span>
        </div>

        {/* 피치 퀵 프리셋 버튼 */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60">
          {(
            [
              { id: '+12st', label: '+12 st (옥타브↑)' },
              { id: '+4st', label: '+4 st (장3도)' },
              { id: '0st', label: '0 st (원음)' },
              { id: '-4st', label: '-4 st (장3도)' },
              { id: '-12st', label: '-12 st (옥타브↓)' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              onClick={() => handleSelectPreset(item.id)}
              className={cn(
                "px-2.5 py-1 rounded-lg text-xs font-mono font-medium transition-all",
                (item.id === '+12st' && semitones === 12.0) ||
                (item.id === '+4st' && semitones === 4.0) ||
                (item.id === '0st' && semitones === 0.0) ||
                (item.id === '-4st' && semitones === -4.0) ||
                (item.id === '-12st' && semitones === -12.0)
                  ? "bg-white dark:bg-slate-700 text-pink-600 dark:text-pink-400 font-bold shadow-xs border border-pink-500/20"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── 슬림 일체형 피치 컨트롤 바 (단 1줄 직관 제어) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-2xs">
        {/* 반음(Semitones) 조절 슬라이더 */}
        <div className="flex-1 min-w-[220px] max-w-sm flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 shrink-0">
            <Sliders className="w-4 h-4 text-pink-500" />
            <span>음정 조절</span>
          </div>
          <input
            type="range"
            min="-12"
            max="12"
            step="1"
            value={semitones}
            onChange={(e) => setSemitones(parseFloat(e.target.value))}
            className="w-full accent-pink-600 cursor-pointer h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none"
          />
          <span className="text-xs font-black font-mono px-2 py-0.5 rounded bg-pink-50 dark:bg-pink-950/60 text-pink-600 dark:text-pink-400 border border-pink-200/80 shrink-0 min-w-[64px] text-center">
            {semitones > 0 ? `+${semitones.toFixed(0)}` : semitones.toFixed(0)} 반음
          </span>
        </div>

        {/* 세로 구분선 */}
        <div className="hidden sm:block h-6 w-px bg-slate-200 dark:bg-slate-700" />

        {/* 현재 목표 음계 뱃지 */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600">
          <span className="text-xs text-slate-500 dark:text-slate-400">타겟 음계</span>
          <span className="text-xs font-black font-mono text-pink-600 dark:text-pink-400">
            {PIANO_KEYS.find((k) => k.semitoneOffset === Math.round(semitones))?.note || 'A3 (원음)'}
          </span>
          <span className="text-[11px] font-mono text-slate-400">
            (x{frequencyMultiplier.toFixed(2)}배)
          </span>
        </div>

        {/* 세로 구분선 */}
        <div className="hidden sm:block h-6 w-px bg-slate-200 dark:bg-slate-700" />

        {/* 포먼트 보존 토글 */}
        <button
          onClick={() => setFormantPreserve(!formantPreserve)}
          className={cn(
            "px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-xs",
            formantPreserve
              ? "bg-pink-600 hover:bg-pink-700 text-white"
              : "bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200"
          )}
        >
          {formantPreserve ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>포먼트 보존 ON (자연 보컬)</span>
            </>
          ) : (
            <>
              <RotateCcw className="w-3.5 h-3.5" />
              <span>보존 OFF</span>
            </>
          )}
        </button>
      </div>

      {/* ── 메인 쇼케이스 뷰포트: 홈 화면의 [FORMANT PITCH] 피아노 건반 신디사이저 대형 스테이지 ── */}
      <div className="relative rounded-2xl overflow-hidden border border-pink-200/80 dark:border-slate-700 bg-gradient-to-br from-pink-50/50 via-white to-pink-50/20 dark:from-slate-800 dark:to-slate-900 shadow-xs p-5 sm:p-7 flex flex-col justify-between min-h-[340px] select-none">
        {/* 상단 룰러 & 음계 인포 뱃지 */}
        <div className="flex items-center justify-between text-xs font-mono text-pink-800/80 dark:text-pink-300 border-b border-pink-200/70 dark:border-slate-700 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="font-bold">SEMITONE SHIFTER</span>
            <span className="text-pink-500/60">•</span>
            <span className="text-[11px] text-pink-700/70 dark:text-pink-400 font-bold">
              {semitones === 0
                ? "±0 NATURAL KEY (원본)"
                : semitones > 0
                ? `♯ +${semitones} SEMITONES (올림)`
                : `♭ ${semitones} SEMITONES (내림)`}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-pink-500 text-white font-bold shadow-2xs text-[10px] animate-pulse">
              ♪ {activeNoteName || 'C4'} ({Math.round(activeFreq)}Hz)
            </span>
            <span className="font-bold">01:00.00</span>
          </div>
        </div>

        {/* ── 중앙 피아노 건반 신디사이저: 홈 화면 AudioPitchVisual 1:1 대형화 ── */}
        <div className="relative my-6 flex flex-col items-center justify-center">
          {/* 피아노 키보드 프레임 */}
          <div className="relative flex items-start bg-slate-900 p-2 sm:p-3 rounded-2xl shadow-xl border border-slate-700 max-w-full overflow-x-auto">
            {PIANO_KEYS.map((k, idx) => {
              const isSelected = semitones === k.semitoneOffset;

              if (k.isBlack) {
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleKeyClick(k)}
                    className={cn(
                      "relative flex flex-col justify-end items-center pb-2 z-20 cursor-pointer select-none active:scale-95 transition-all duration-150",
                      "w-6 sm:w-8 h-24 sm:h-28 -mx-3 sm:-mx-4 rounded-b-md shadow-lg",
                      isSelected
                        ? "bg-gradient-to-t from-pink-600 to-rose-500 text-white shadow-pink-500/50 scale-105 border-b-2 border-white"
                        : "bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
                    )}
                    title={`${k.note}${k.octave} (${Math.round(k.freq)}Hz)`}
                  >
                    <span className="text-[8px] sm:text-[9px] font-mono font-bold leading-none pointer-events-none">
                      {k.note}
                    </span>
                  </button>
                );
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleKeyClick(k)}
                  className={cn(
                    "relative flex flex-col justify-end items-center pb-2 z-10 cursor-pointer select-none active:scale-95 transition-all duration-150",
                    "w-9 sm:w-11 h-40 sm:h-44 border-r border-slate-200 rounded-b-lg shadow-xs",
                    isSelected
                      ? "bg-gradient-to-t from-pink-500 to-pink-400 text-white font-black shadow-pink-500/40 scale-102 border-b-4 border-pink-700"
                      : "bg-white hover:bg-slate-50 text-slate-800"
                  )}
                  title={`${k.note}${k.octave} (${Math.round(k.freq)}Hz)`}
                >
                  <span className="text-[10px] sm:text-xs font-mono font-bold leading-none pointer-events-none">
                    {k.note}{k.octave}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between w-full max-w-2xl text-xs font-mono text-slate-500 mt-4 px-2">
            <span className="text-pink-700 font-bold">-12 SEMI (1 Octave Down)</span>
            <span className="text-slate-400">Click Keys for Synth Audio Feedback</span>
            <span className="text-pink-700 font-bold">+12 SEMI (1 Octave Up)</span>
          </div>
        </div>

        {/* ── 하단 컨트롤 바: 재생/일시정지 + 피치 텔레메트리 ── */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-pink-200/70 dark:border-slate-700 pt-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white text-xs font-bold shadow-xs transition-all"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              <span>{isPlaying ? '일시정지' : '미리듣기'}</span>
            </button>
            <button
              onClick={() => {
                setSemitones(0);
                setActiveNoteName('C4');
                setActiveFreq(261.63);
                playSynthTone(261.63);
              }}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-800 dark:hover:text-white transition-all"
              title="원음(C4)으로 리셋"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300 ml-1">
              {formatTime(currentTimeSec)} / 01:00.00
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono text-slate-500 dark:text-slate-400">
            <span className="text-pink-700 dark:text-pink-400 font-bold">Phase Vocoder Engine</span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span className="text-slate-400">Formant Shift 0%</span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span className="text-pink-700 dark:text-pink-400 font-bold">
              {semitones > 0 ? `+${semitones} ST` : `${semitones} ST`} Formant Safe
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
