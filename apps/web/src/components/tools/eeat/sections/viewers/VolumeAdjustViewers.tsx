// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/VolumeAdjustViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR volume-adjust
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Volume2, 
  VolumeX, 
  Volume1, 
  Sliders, 
  Gauge, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  Activity, 
  Layers,
  Zap,
  ShieldAlert
} from 'lucide-react';
import { SnapCutAudioMotionBackground } from './SnapCutAudioMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] VolumeAdjustViewer0: 피크 및 RMS 헤드룸 스캔 (SCAN)
 */
export const VolumeAdjustViewer0: React.FC<ViewerProps> = () => {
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
          <Gauge className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            HEADROOM & RMS ANALYZER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          PEAK: -8.4 dBFS (HEADROOM +8.4dB)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE: QUIET_VOICEOVER.MP3</span>
              <span className="text-amber-400 font-bold">LOW AUDIO LEVEL</span>
            </div>

            {/* 헤드룸 측정 인디케이터 바 */}
            <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2.5">
              <div className="flex items-center justify-between text-[9px] font-mono">
                <span className="text-white/60">CURRENT RMS:</span>
                <span className="text-amber-300 font-bold">-22.5 dBFS (QUIET)</span>
              </div>

              {/* 볼륨 게이지 바 */}
              <div className="relative h-4 bg-slate-950 rounded-full border border-white/10 overflow-hidden flex items-center p-0.5">
                <div className="h-full bg-gradient-to-r from-teal-500 to-amber-400 rounded-full w-[45%]" />
                <div className="absolute right-3 text-[7px] font-mono text-white/40">0 dBFS CEILING</div>
              </div>

              <div className="flex items-center justify-between text-[8px] font-mono text-white/40">
                <span>SAFE BOOST MARGIN: UP TO +8.0 dB</span>
                <span>TRUE PEAK: -7.9 dBTP</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>SCANNER: ITU-R BS.1770</span>
              <span className="text-emerald-400 font-bold">BOOST SAFE READY</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">HEADROOM PARSED</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> GAIN PROFILE READY
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            HEADROOM BUFFER CALCULATED: READY FOR ANALOG DRIVE
          </span>
        </div>
        <span className="font-mono text-[10px] text-amber-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 02] VolumeAdjustViewer1: 대형 아날로그 드라이브 노브 다이얼 (GAIN)
 */
export const VolumeAdjustViewer1: React.FC<ViewerProps> = () => {
  const [gainDb, setGainDb] = useState(4.5);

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
          <Sliders className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ANALOG DRIVE ROTARY KNOB
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          GAIN: {gainDb >= 0 ? `+${gainDb.toFixed(1)}` : gainDb.toFixed(1)} dB
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">AMPLIFICATION MULTIPLIER: {(Math.pow(10, gainDb / 20)).toFixed(2)}x</span>
              <span className="text-cyan-400 font-bold">SMOOTH 64-BIT FLOAT</span>
            </div>

            {/* 노브 및 슬라이더 카드 */}
            <div className="flex items-center justify-between bg-black/60 rounded-xl border border-white/10 p-2.5 gap-4">
              {/* 메탈릭 가상 노브 */}
              <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-slate-700 via-slate-900 to-black border-2 border-cyan-400/60 flex items-center justify-center shadow-lg shadow-cyan-500/10">
                <div
                  className="w-1.5 h-6 bg-cyan-400 rounded-full absolute -top-1"
                  style={{
                    transformOrigin: 'bottom center',
                    transform: `rotate(${(gainDb / 12) * 120}deg)`,
                  }}
                />
                <span className="font-mono text-[9px] font-black text-cyan-200">
                  {gainDb >= 0 ? `+${gainDb.toFixed(1)}` : gainDb.toFixed(1)}
                </span>
              </div>

              {/* 슬라이더 제어 */}
              <div className="flex-1 space-y-1 font-mono">
                <div className="flex items-center justify-between text-[8px] text-white/50">
                  <span>-12 dB (Attenuate)</span>
                  <span className="text-cyan-300 font-bold">0 dB</span>
                  <span>+12 dB (Boost)</span>
                </div>
                <input
                  type="range"
                  min="-12"
                  max="12"
                  step="0.5"
                  value={gainDb}
                  onChange={(e) => setGainDb(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                />
                <div className="flex justify-between text-[7px] text-white/40">
                  <span>50% POWER</span>
                  <span>100% NOMINAL</span>
                  <span>400% POWER</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>RESOLUTION: 0.1 dB CONTINUOUS</span>
              <span className="text-cyan-400 font-bold">CLICK-FREE VOLUME FADE</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">DSP GAIN FACTOR APPLIED</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> GAIN LOCKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            PRECISION GAIN ROTARY DIAL ENGAGED: REAL-TIME DSP SCALING
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 03] VolumeAdjustViewer2: 스테레오 L/R 아날로그 VU 미터기 (VU METER)
 */
export const VolumeAdjustViewer2: React.FC<ViewerProps> = () => {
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
          <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            STEREO L/R ANALOG VU METERS
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          BALLISTICS: 300ms INTEGRATION
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">BALLISTIC RESPONSE: 300ms</span>
              <span className="text-emerald-400 font-bold">DUAL NEEDLE SWING</span>
            </div>

            {/* 듀얼 아날로그 VU 미터기 카드 */}
            <div className="grid grid-cols-2 gap-2 bg-black/70 rounded-xl border border-white/10 p-2">
              {/* Left Channel */}
              <div className="relative h-20 bg-slate-950 rounded-lg border border-amber-500/30 p-1.5 overflow-hidden flex flex-col justify-between">
                <span className="text-[8px] font-mono text-amber-400 font-bold">LEFT VU (-2.1 dB)</span>
                {/* 바늘 애니메이션 */}
                <div className="relative h-10 flex items-center justify-center">
                  <div className="w-full h-0.5 bg-slate-800 rounded absolute" />
                  <div
                    className="w-1 bg-amber-400 rounded-full h-8 origin-bottom animate-pulse shadow-[0_0_6px_#f59e0b]"
                    style={{ transform: 'rotate(15deg)' }}
                  />
                </div>
                <div className="flex justify-between text-[6px] font-mono text-white/40">
                  <span>-20</span>
                  <span>-7</span>
                  <span className="text-amber-300">0</span>
                  <span className="text-rose-400">+3</span>
                </div>
              </div>

              {/* Right Channel */}
              <div className="relative h-20 bg-slate-950 rounded-lg border border-amber-500/30 p-1.5 overflow-hidden flex flex-col justify-between">
                <span className="text-[8px] font-mono text-amber-400 font-bold">RIGHT VU (-1.8 dB)</span>
                {/* 바늘 애니메이션 */}
                <div className="relative h-10 flex items-center justify-center">
                  <div className="w-full h-0.5 bg-slate-800 rounded absolute" />
                  <div
                    className="w-1 bg-amber-400 rounded-full h-8 origin-bottom animate-pulse shadow-[0_0_6px_#f59e0b]"
                    style={{ transform: 'rotate(22deg)' }}
                  />
                </div>
                <div className="flex justify-between text-[6px] font-mono text-white/40">
                  <span>-20</span>
                  <span>-7</span>
                  <span className="text-amber-300">0</span>
                  <span className="text-rose-400">+3</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>WARMTH: TAPE ANALOG EMULATION</span>
              <span className="text-emerald-400 font-bold">NOMINAL 0 VU</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">STEREO BALANCE: IN-PHASE</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> VU BALLISTICS OK
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            STEREO L/R VU METERS TRACKING DYNAMIC BALLISTICS
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 04] VolumeAdjustViewer3: 스마트 소프트 클리핑 리미터 (LIMITER)
 */
export const VolumeAdjustViewer3: React.FC<ViewerProps> = () => {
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
          <Zap className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            BRICKWALL TRUE-PEAK LIMITER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          CEILING: -0.1 dBTP
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-2.5 flex flex-col justify-between">
            {/* 리미터 파형 & 포화 커브 */}
            <div className="relative h-24 bg-slate-950 rounded-lg border border-cyan-500/30 p-2 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[8px] font-mono">
                <span className="text-white/60">TAPE SATURATION KNEE: SOFT</span>
                <span className="text-emerald-400 font-bold">DIGITAL CLIPPING: 0%</span>
              </div>

              {/* 리미터 클리핑 방지 SVG 곡선 */}
              <div className="h-10 flex items-center justify-center">
                <svg className="w-full h-8 overflow-visible" viewBox="0 0 260 32">
                  {/* 리미터 천장 라인 */}
                  <line x1="0" y1="4" x2="260" y2="4" stroke="#f43f5e" strokeWidth="1" strokeDasharray="3 3" />
                  {/* 소프트 무빙 곡선 */}
                  <path
                    d="M 0,28 Q 65,24 130,8 T 260,6"
                    fill="none"
                    stroke="#06b6d4"
                    strokeWidth="2.5"
                  />
                </svg>
              </div>

              <div className="flex items-center justify-between text-[7px] font-mono text-white/50">
                <span className="text-rose-400">-0.1 dBTP BRICKWALL THRESHOLD</span>
                <span className="text-cyan-300">LOOKAHEAD: 5ms BUFFER</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50 pt-1">
              <span>ALGORITHM: INTER-SAMPLE PEAK (ISP)</span>
              <span className="text-cyan-400 font-bold">WARMTH PRESERVED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">REDUCED DIGITAL CLIPPING</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> LIMITER VERIFIED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            BRICKWALL TRUE-PEAK LIMITER ARMED: TRUE-PEAK PROTECTED
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 05] VolumeAdjustViewer4: 볼륨 조절 완료 음원 다운로드 (EXPORT)
 */
export const VolumeAdjustViewer4: React.FC<ViewerProps> = () => {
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
            MASTER AUDIO BOOST READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          +4.5 dB GAIN BOOSTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">TARGET: BOOSTED_VOICEOVER.MP3</span>
              <span className="text-emerald-400 font-bold">100% COMPLETE</span>
            </div>

            {/* 다운로드 카드 및 세부 스펙 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2.5 flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <Volume2 className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-mono font-bold text-white">BOOSTED AUDIO MASTER</span>
                </div>
                <p className="text-[10px] font-mono text-emerald-300">
                  GAIN: +4.5 dB • PEAK: -0.1 dBTP • 320kbps
                </p>
                <p className="text-[9px] font-mono text-white/50">
                  FILE SIZE: 6.2 MB • FULL DYNAMIC RANGE
                </p>
              </div>

              <div className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-black font-mono font-black text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-500/20 hover:scale-105 transition-transform cursor-pointer">
                <Download className="w-3.5 h-3.5 text-black" />
                <span>SAVE AUDIO</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>HARDWARE ACCELERATION: ACTIVE</span>
              <span className="text-emerald-400 font-bold">STUDIO MASTER QUALITY</span>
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
            VOLUME GAIN ADJUSTMENT COMPLETED: DIRECT DOWNLOAD READY
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

