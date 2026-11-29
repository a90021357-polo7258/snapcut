// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/PitchShiftViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR pitch-shift
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Music2, 
  Sliders, 
  Activity, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Volume2,
  Play,
  RotateCcw,
  Zap
} from 'lucide-react';
import { SnapCutAudioMotionBackground } from './SnapCutAudioMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] PitchShiftViewer0: 원곡 루트 키 및 주파수 분석 (SCALE ANALYZER)
 */
export const PitchShiftViewer0: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutAudioMotionBackground mode="spectrum" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Music2 className="w-3.5 h-3.5 text-pink-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ROOT KEY & SCALE DETECTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/40 font-mono text-[10px] font-black tracking-wide">
          ORIGINAL: A MINOR (440.0 Hz)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-pink-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE: VOCAL_TRACK.WAV</span>
              <span className="text-pink-400 font-bold">FFT F0 PITCH DETECT</span>
            </div>

            {/* F0 주파수 스펙트럼 분석 디스플레이 */}
            <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2 font-mono text-[9px]">
              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
                <span className="text-white/60">FUNDAMENTAL FREQUENCY (F0):</span>
                <span className="text-pink-300 font-bold">440.00 Hz (A4)</span>
              </div>
              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
                <span className="text-white/60">HARMONIC CONFIDENCE:</span>
                <span className="text-cyan-300 font-bold">99.4% (EXCELLENT)</span>
              </div>
              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
                <span className="text-white/60">ESTIMATED SCALE:</span>
                <span className="text-emerald-300 font-bold">A NATURAL MINOR</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>TEMPO: 120.0 BPM</span>
              <span className="text-pink-400 font-bold">READY FOR KEY SHIFT</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">DETECTION: PITCH TRACKED</span>
            <span className="text-pink-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> F0 LOCKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-pink-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            ROOT KEY IDENTIFIED: READY FOR SYNTHESIZER KEYBOARD AUDITION
          </span>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white/10 text-white/70">
          STEP 1/5
        </span>
      </div>
    </div>
  );
};

/**
 * [STEP 02] PitchShiftViewer1: 2-옥타브 인터랙티브 피아노 건반 신디사이저 (PIANO KEYBOARD)
 */
export const PitchShiftViewer1: React.FC<ViewerProps> = () => {
  const [activeKey, setActiveKey] = useState<number>(3); // +3 Semitones (C)
  const keys = [
    { note: 'A', semi: 0, isBlack: false },
    { note: 'A#', semi: 1, isBlack: true },
    { note: 'B', semi: 2, isBlack: false },
    { note: 'C', semi: 3, isBlack: false },
    { note: 'C#', semi: 4, isBlack: true },
    { note: 'D', semi: 5, isBlack: false },
    { note: 'D#', semi: 6, isBlack: true },
    { note: 'E', semi: 7, isBlack: false },
    { note: 'F', semi: 8, isBlack: false },
    { note: 'F#', semi: 9, isBlack: true },
    { note: 'G', semi: 10, isBlack: false },
    { note: 'G#', semi: 11, isBlack: true },
    { note: 'A5', semi: 12, isBlack: false },
  ];

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutAudioMotionBackground mode="spectrum" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Music2 className="w-3.5 h-3.5 text-pink-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            2-OCTAVE SYNTH PIANO
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/40 font-mono text-[10px] font-black tracking-wide">
          SHIFT: +{activeKey} SEMITONES (C MINOR)
        </div>
      </div>

      {/* 중앙 피아노 건반 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-pink-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">AUDITION: REAL-TIME KEY SELECT</span>
            <span className="text-pink-400 font-bold">CLICK KEY TO SHIFT</span>
          </div>

          {/* 피아노 건반 렌더링 */}
          <div className="relative w-full h-[120px] bg-slate-950 rounded-xl border border-white/10 p-2 flex items-stretch justify-center gap-1 shadow-inner overflow-hidden">
            {keys.map((k) => {
              const isSelected = activeKey === k.semi;
              if (k.isBlack) {
                return (
                  <button
                    key={k.note}
                    onClick={() => setActiveKey(k.semi)}
                    className={`relative z-10 -mx-2.5 w-6 h-[72px] rounded-b-md transition-all ${
                      isSelected
                        ? 'bg-pink-500 border border-pink-300 shadow-[0_0_15px_rgba(236,72,153,0.8)]'
                        : 'bg-black border border-white/20 hover:bg-slate-800'
                    }`}
                  >
                    <span className="absolute bottom-1.5 inset-x-0 text-center font-mono text-[8px] font-bold text-white/80">
                      {k.note}
                    </span>
                  </button>
                );
              }
              return (
                <button
                  key={k.note}
                  onClick={() => setActiveKey(k.semi)}
                  className={`flex-1 rounded-b-lg border transition-all flex flex-col justify-end pb-2 items-center ${
                    isSelected
                      ? 'bg-pink-950/80 border-pink-400 text-pink-300 shadow-[0_0_12px_rgba(236,72,153,0.5)]'
                      : 'bg-slate-100 border-slate-300 hover:bg-white text-slate-800'
                  }`}
                >
                  <span className="font-mono text-[9px] font-black">
                    {k.note}
                  </span>
                  <span className="font-mono text-[7px] text-black/50">
                    {k.semi > 0 ? `+${k.semi}` : '0'}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1 text-white/70">
            <span>CHIPMUNK REMOVAL: ON</span>
            <span className="text-emerald-400 font-bold">PITCH MULTIPLIER: 1.189x</span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-pink-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            TARGET KEY SELECTED: +{activeKey} SEMITONES (C MINOR)
          </span>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white/10 text-white/70">
          STEP 2/5
        </span>
      </div>
    </div>
  );
};

/**
 * [STEP 03] PitchShiftViewer2: 정밀 세미톤 및 센트 튜너 슬라이더 (SEMITONE & CENT SLIDER)
 */
export const PitchShiftViewer2: React.FC<ViewerProps> = () => {
  const [semitone, setSemitone] = useState<number>(3);
  const [cents, setCents] = useState<number>(0);

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutAudioMotionBackground mode="spectrum" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Sliders className="w-3.5 h-3.5 text-pink-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            MICRO-TUNING DIAL
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/40 font-mono text-[10px] font-black tracking-wide">
          FINE TUNE: +{semitone} st ({cents > 0 ? `+${cents}` : cents} cents)
        </div>
      </div>

      {/* 중앙 듀얼 슬라이더 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-pink-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">PITCH RANGE: -12 TO +12 SEMITONES</span>
            <span className="text-pink-400 font-bold">1 CENT PRECISION</span>
          </div>

          <div className="space-y-3 bg-slate-900/90 rounded-xl border border-white/10 p-3">
            {/* 세미톤 슬라이더 */}
            <div>
              <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                <span className="text-white/70">SEMITONE SHIFT (COARSE)</span>
                <span className="text-pink-400 font-bold">+{semitone} ST (C)</span>
              </div>
              <input
                type="range"
                min="-12"
                max="12"
                step="1"
                value={semitone}
                onChange={(e) => setSemitone(Number(e.target.value))}
                className="w-full accent-pink-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between text-[8px] font-mono text-white/40 mt-0.5">
                <span>-12 (OCT DOWN)</span>
                <span>0 (ORIGINAL)</span>
                <span>+12 (OCT UP)</span>
              </div>
            </div>

            {/* 센트 슬라이더 */}
            <div>
              <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                <span className="text-white/70">CENTS DETUNE (FINE)</span>
                <span className="text-cyan-400 font-bold">{cents > 0 ? `+${cents}` : cents} CENTS</span>
              </div>
              <input
                type="range"
                min="-50"
                max="50"
                step="1"
                value={cents}
                onChange={(e) => setCents(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between text-[8px] font-mono text-white/40 mt-0.5">
                <span>-50 CENTS</span>
                <span>0</span>
                <span>+50 CENTS</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">TARGET FREQ: 523.25 Hz (C5)</span>
            <span className="text-pink-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> FORMANT ALIGNED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-pink-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            FINE TUNING APPLIED: NATURAL VOCAL FORMANT LOCKED
          </span>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white/10 text-white/70">
          STEP 3/5
        </span>
      </div>
    </div>
  );
};

/**
 * [STEP 04] PitchShiftViewer3: 포먼트 보존 엔진 (FORMANT PRESERVATION)
 */
export const PitchShiftViewer3: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutAudioMotionBackground mode="codec" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <ShieldCheck className="w-3.5 h-3.5 text-pink-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            FORMANT PRESERVER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          CHIPMUNK FX: 0% (ELIMINATED)
        </div>
      </div>

      {/* 중앙 포먼트 비교 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-pink-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">SPECTRAL ENVELOPE FILTER</span>
            <span className="text-pink-400 font-bold">VOCAL TRACT INTACT</span>
          </div>

          {/* 비교 카드 2종 */}
          <div className="space-y-2">
            <div className="p-2.5 rounded-xl border border-red-500/30 bg-red-950/20 flex items-center justify-between font-mono text-[10px]">
              <div>
                <span className="text-red-400 font-bold block">NAIVE RESAMPLING:</span>
                <span className="text-white/60 text-[9px]">Vocal tract shrinks ➔ High-pitched chipmunk tone</span>
              </div>
              <span className="px-2 py-0.5 rounded bg-red-500/30 text-red-300 font-bold text-[9px]">
                REJECTED
              </span>
            </div>

            <div className="p-2.5 rounded-xl border border-emerald-500/40 bg-emerald-950/30 flex items-center justify-between font-mono text-[10px]">
              <div>
                <span className="text-emerald-400 font-bold block">RUBBERBAND WSOLA FORMANT LOCK:</span>
                <span className="text-white/80 text-[9px]">Vocal tract preserved ➔ Deep natural human timbre</span>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-500/30 text-emerald-300 font-bold text-[9px]">
                ACTIVE
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">TEMPO DRIFT: 0.00%</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> NATURAL VOICE RETAINED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            FORMANT ENVELOPE APPLIED: NATURAL AUDIO TIMBRE
          </span>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white/10 text-white/70">
          STEP 4/5
        </span>
      </div>
    </div>
  );
};

/**
 * [STEP 05] PitchShiftViewer4: 무손실 피치 시프트 오디오 출력 (EXPORT)
 */
export const PitchShiftViewer4: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutAudioMotionBackground mode="export" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Download className="w-3.5 h-3.5 text-pink-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PITCH-SHIFTED MASTER EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/40 font-mono text-[10px] font-black tracking-wide">
          STATUS: 100% COMPLETE
        </div>
      </div>

      {/* 중앙 최종 렌더 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-pink-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">EXPORT SPECIFICATION</span>
            <span className="text-pink-400 font-bold">RENDER COMPLETE</span>
          </div>

          {/* 최종 결과 메트릭 */}
          <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2.5 font-mono text-[9px]">
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">ORIGINAL KEY:</span>
              <span className="text-white font-bold">A MINOR (440.0 Hz)</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">SHIFTED KEY:</span>
              <span className="text-pink-400 font-bold">C MINOR (+3 SEMITONES / 523.25 Hz)</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">DURATION & TEMPO:</span>
              <span className="text-emerald-400 font-bold">03:42.50 (TEMPO LOCKED)</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">AUDIO CODEC:</span>
              <span className="text-cyan-400 font-bold">320kbps MP3 / 24-bit 48kHz WAV</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">FILE SIZE: 8.5 MB</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> READY TO DOWNLOAD
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-pink-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            MASTER PITCH-SHIFTED AUDIO EXPORTED (0 ERRORS)
          </span>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white/10 text-white/70">
          STEP 5/5
        </span>
      </div>
    </div>
  );
};

