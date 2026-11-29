// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/AudioSpeedViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR audio-speed
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FastForward, 
  Disc, 
  Sliders, 
  Activity, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  Layers,
  Zap,
  Lock,
  Play
} from 'lucide-react';
import { SnapCutAudioMotionBackground } from './SnapCutAudioMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] AudioSpeedViewer0: 릴투릴 오디오 마운트 및 WSOLA 엔진 초기화 (MOUNT)
 */
export const AudioSpeedViewer0: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutAudioMotionBackground mode="decode" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Disc className="w-3.5 h-3.5 text-amber-400 animate-spin" style={{ animationDuration: '4s' }} />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            REEL-TO-REEL AUDIO MOUNTER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          WSOLA TIMESTRETCH READY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE: LECTURE_AUDIO.MP3</span>
              <span className="text-amber-400 font-bold">1.0x NOMINAL SPEED</span>
            </div>

            {/* 릴투릴 듀얼 휠 & 테이프 시각화 */}
            <div className="relative h-20 bg-black/70 rounded-xl border border-white/10 p-2 flex items-center justify-between gap-4 overflow-hidden">
              {/* Left Reel */}
              <div className="w-14 h-14 rounded-full border-2 border-dashed border-amber-400/60 flex items-center justify-center animate-spin" style={{ animationDuration: '6s' }}>
                <div className="w-6 h-6 rounded-full bg-slate-800 border border-amber-400 flex items-center justify-center text-[6px] font-mono font-black text-amber-300">
                  REEL L
                </div>
              </div>

              {/* 중앙 테이프 스트립 */}
              <div className="flex-1 space-y-1">
                <div className="h-0.5 bg-gradient-to-r from-amber-500 via-yellow-300 to-amber-500 rounded-full" />
                <div className="flex items-center justify-between text-[7px] font-mono text-white/50">
                  <span>PITCH LOCK: ENGAGED</span>
                  <span className="text-emerald-400">0 SEMITONES DRIFT</span>
                </div>
              </div>

              {/* Right Reel */}
              <div className="w-14 h-14 rounded-full border-2 border-dashed border-amber-400/60 flex items-center justify-center animate-spin" style={{ animationDuration: '6s' }}>
                <div className="w-6 h-6 rounded-full bg-slate-800 border border-amber-400 flex items-center justify-center text-[6px] font-mono font-black text-amber-300">
                  REEL R
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>ALGORITHM: WSOLA PHASE VOCODER</span>
              <span className="text-emerald-400 font-bold">NO CHIPMUNK EFFECT</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">NOMINAL DURATION: 10m 00s</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> AUDIO BUFFER LOADED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            WSOLA AUDIO PLAYLOAD MOUNTED: READY FOR SPEED ADJUSTMENT
          </span>
        </div>
        <span className="font-mono text-[10px] text-amber-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 02] AudioSpeedViewer1: 아코디언 눈금자 배속 슬라이더 (ACCORDION)
 */
export const AudioSpeedViewer1: React.FC<ViewerProps> = () => {
  const [speed, setSpeed] = useState(1.5);
  const newDuration = (10 / speed).toFixed(1);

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
          <FastForward className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ACCORDION TIME DILATION RULER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          {speed.toFixed(2)}x ➔ {newDuration}m DURATION
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">TIME DILATION FACTOR: {(1 / speed).toFixed(2)}</span>
              <span className="text-cyan-400 font-bold">{speed.toFixed(2)}x SPEED ACTIVE</span>
            </div>

            {/* 프리셋 버튼 및 슬라이더 */}
            <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2">
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { label: '0.75x Slow', val: 0.75 },
                  { label: '1.0x Normal', val: 1.0 },
                  { label: '1.25x YouTube', val: 1.25 },
                  { label: '2.0x Fast', val: 2.0 },
                ].map((item) => (
                  <button
                    key={item.val}
                    type="button"
                    onClick={() => setSpeed(item.val)}
                    className={`p-1.5 rounded-lg border font-mono text-[8px] font-bold text-center transition-all ${
                      speed === item.val
                        ? 'border-cyan-400 bg-cyan-500/20 text-cyan-300'
                        : 'border-white/10 bg-slate-800/60 text-white/60 hover:border-white/20'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* 미세 슬라이더 */}
              <div className="flex items-center gap-2 pt-1 font-mono text-[9px]">
                <span className="text-white/50">FINE:</span>
                <input
                  type="range"
                  min="0.5"
                  max="2.5"
                  step="0.05"
                  value={speed}
                  onChange={(e) => setSpeed(Number(e.target.value))}
                  className="flex-1 accent-cyan-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                />
                <span className="text-cyan-300 font-bold w-12 text-right">{speed.toFixed(2)}x</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>TIME SAVED: {(10 - Number(newDuration)).toFixed(1)} MINUTES</span>
              <span className="text-cyan-400 font-bold">PITCH PRESERVED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">TIME SCALING BOUND</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> SPEED LOCKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            ACCORDION TIME-SERIES EXPANDED/COMPRESSED
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 03] AudioSpeedViewer2: WSOLA 위상 보존 피치 락 (PITCH LOCK)
 */
export const AudioSpeedViewer2: React.FC<ViewerProps> = () => {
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
          <Lock className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            WSOLA PITCH-PRESERVED STRETCH
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          Pitch Retained (0.00st)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">AUDIO TIMESTRETCH: 2.0x SPEED</span>
              <span className="text-emerald-400 font-bold">PITCH SHIFT: 0.00 SEMITONES</span>
            </div>

            {/* 일반 배속 vs WSOLA 비교 박스 */}
            <div className="space-y-1.5 bg-black/70 rounded-xl border border-white/10 p-2 font-mono text-[8px]">
              <div className="bg-rose-950/40 border border-rose-500/30 p-1.5 rounded flex items-center justify-between">
                <span className="text-rose-300">일반 가속: 다람쥐 목소리 변조 (+12st)</span>
                <span className="text-rose-400 font-bold">CHIPMUNK FX (BAD)</span>
              </div>

              <div className="bg-emerald-950/40 border border-emerald-500/40 p-1.5 rounded flex items-center justify-between shadow-md">
                <span className="text-emerald-300 font-bold">WSOLA 알고리즘: 원음 피치 유지</span>
                <span className="text-emerald-200 font-black">ORIGINAL TONE PRESERVED</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>ALGORITHM: WSOLA (Waveform Similarity Overlap-Add)</span>
              <span className="text-emerald-400 font-bold">NATURAL VOICE</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">PHASE DRIFT: &lt; 0.01%</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> PITCH LOCKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            WSOLA OVERLAP-ADD ENGINE ELIMINATED CHIPMUNK VOICE DISTORTION
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 04] AudioSpeedViewer3: 릴투릴 2배속 회전 청취 (AUDITION)
 */
export const AudioSpeedViewer3: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutAudioMotionBackground mode="loudnorm" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Disc className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: '2s' }} />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            VARIABLE RPM AUDITION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          2x ROTATION SPEED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-2.5 flex flex-col justify-between">
            {/* 고속 회전 릴 뷰포트 */}
            <div className="relative h-24 bg-slate-950 rounded-lg border border-cyan-500/30 p-2 flex items-center justify-around overflow-hidden">
              {/* Left Fast Reel */}
              <div className="w-16 h-16 rounded-full border-2 border-cyan-400 flex items-center justify-center animate-spin" style={{ animationDuration: '1.5s' }}>
                <div className="w-8 h-8 rounded-full bg-slate-900 border border-cyan-400 flex items-center justify-center text-[7px] font-mono font-bold text-cyan-300">
                  2.0x
                </div>
              </div>

              {/* 중앙 파형 스피드업 */}
              <div className="space-y-1 text-center">
                <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-200 font-mono text-[9px] font-bold block">
                  SPEED AUDITION PLAYING
                </span>
                <span className="text-[8px] font-mono text-white/50 block">
                  CLEAR DIALOGUE • NO JUTTER
                </span>
              </div>

              {/* Right Fast Reel */}
              <div className="w-16 h-16 rounded-full border-2 border-cyan-400 flex items-center justify-center animate-spin" style={{ animationDuration: '1.5s' }}>
                <div className="w-8 h-8 rounded-full bg-slate-900 border border-cyan-400 flex items-center justify-center text-[7px] font-mono font-bold text-cyan-300">
                  2.0x
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50 pt-1">
              <span>WSOLA RESAMPLE ENGINE: ACTIVE</span>
              <span className="text-cyan-400 font-bold">CRYSTAL SPEECH</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">AUDITION CONFIRMED</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> DYNAMICS READY
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            AUDITION VERIFIED: PITCH-LOCKED AUDIO PACKED FOR RENDER
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 05] AudioSpeedViewer4: 배속 변경 음원 다운로드 (EXPORT)
 */
export const AudioSpeedViewer4: React.FC<ViewerProps> = () => {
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
          <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PITCH-PRESERVED SPEED AUDIO READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          1.5x WSOLA SAVED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">TARGET: SPEED_1.5X_MASTER.MP3</span>
              <span className="text-emerald-400 font-bold">100% COMPLETE</span>
            </div>

            {/* 다운로드 카드 및 세부 스펙 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2.5 flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <FastForward className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-mono font-bold text-white">1.5x TIMESTRETCH MP3</span>
                </div>
                <p className="text-[10px] font-mono text-emerald-300">
                  DURATION: 06m 40s (10m ➔ 6.6m) • 320kbps
                </p>
                <p className="text-[9px] font-mono text-white/50">
                  PITCH SHIFT: 0.00st • FFMPEG TEMPO EXPORT
                </p>
              </div>

              <div className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-black font-mono font-black text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-500/20 hover:scale-105 transition-transform cursor-pointer">
                <Download className="w-3.5 h-3.5 text-black" />
                <span>SAVE AUDIO</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>HARDWARE ACCELERATION: ACTIVE</span>
              <span className="text-emerald-400 font-bold">NATURAL VOICE TONE</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">CONTAINER: MP3 / CBR 320k</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> AUDIO PACKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-xs font-mono font-medium text-white/90">
            WSOLA SPEED TRANSFORMATION COMPLETED: DIRECT DOWNLOAD READY
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

