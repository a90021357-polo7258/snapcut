// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/AudioChannelsViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR audio-channels
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Sliders, 
  Activity, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Volume2,
  Layers,
  ArrowLeftRight,
  Compass,
  Zap
} from 'lucide-react';
import { SnapCutAudioMotionBackground } from './SnapCutAudioMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] AudioChannelsViewer0: 스테레오 L/R 채널 분리 스캔 (CHANNEL DE-INTERLEAVE)
 */
export const AudioChannelsViewer0: React.FC<ViewerProps> = () => {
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
          <Layers className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            STEREO L/R DE-INTERLEAVER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          2-CHANNEL DISCRETE PCM
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE: STEREO_MIX.WAV</span>
              <span className="text-indigo-400 font-bold">INTERLEAVED ➔ 2-TRACK</span>
            </div>

            {/* 좌우 채널 분리 카드 */}
            <div className="space-y-1.5 font-mono text-[9px]">
              {/* L 채널 */}
              <div className="bg-black/60 rounded-xl border border-indigo-500/30 p-2">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-indigo-300 font-bold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-indigo-400" />
                    LEFT CHANNEL (CH 1)
                  </span>
                  <span className="text-white/50">-14.2 LUFS / 100% L</span>
                </div>
                <div className="flex items-center gap-0.5 h-3">
                  {Array.from({ length: 24 }).map((_, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-indigo-400/80 rounded-full"
                      style={{ height: `${Math.sin(i * 0.4) * 8 + 4}px` }}
                    />
                  ))}
                </div>
              </div>

              {/* R 채널 */}
              <div className="bg-black/60 rounded-xl border border-cyan-500/30 p-2">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-cyan-300 font-bold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-cyan-400" />
                    RIGHT CHANNEL (CH 2)
                  </span>
                  <span className="text-white/50">-13.9 LUFS / 100% R</span>
                </div>
                <div className="flex items-center gap-0.5 h-3">
                  {Array.from({ length: 24 }).map((_, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-cyan-400/80 rounded-full"
                      style={{ height: `${Math.cos(i * 0.4) * 8 + 4}px` }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>CORRELATION: +0.88 (IN-PHASE)</span>
              <span className="text-indigo-400 font-bold">READY TO ROUTE</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">DISCRETE CHANNELS EXTRACTED</span>
            <span className="text-indigo-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> SPLIT COMPLETE
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            STEREO L/R DE-INTERLEAVED: SELECT CHANNEL ROUTING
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
 * [STEP 02] AudioChannelsViewer1: 채널 라우팅 매트릭스 & 스왑 (CHANNEL MATRIX & SWAP)
 */
export const AudioChannelsViewer1: React.FC<ViewerProps> = () => {
  const [mode, setMode] = useState<'stereo' | 'swap' | 'mono' | 'left' | 'right'>('swap');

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
          <ArrowLeftRight className="w-3.5 h-3.5 text-indigo-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ROUTING MATRIX & SWAP
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          MODE: {mode.toUpperCase()}
        </div>
      </div>

      {/* 중앙 매트릭스 선택 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">CROSS-BAR CHANNEL ROUTER</span>
            <span className="text-indigo-400 font-bold">CLICK PRESET MODE</span>
          </div>

          {/* 프리셋 선택 버튼 그리드 */}
          <div className="grid grid-cols-3 gap-2 bg-slate-900/90 rounded-xl border border-white/10 p-2.5">
            {[
              { id: 'swap', label: 'STEREO SWAP', desc: 'L ➔ R, R ➔ L 반전', badge: 'INVERT' },
              { id: 'mono', label: 'MONO DOWNMIX', desc: '(L + R) / 2 합산', badge: '1-CH' },
              { id: 'left', label: 'LEFT ONLY', desc: 'L 채널만 양쪽 복제', badge: 'DUAL-L' },
              { id: 'right', label: 'RIGHT ONLY', desc: 'R 채널만 양쪽 복제', badge: 'DUAL-R' },
              { id: 'stereo', label: 'TRUE STEREO', desc: '원본 분리 패스스루', badge: 'BYPASS' },
            ].map((p) => {
              const isSelected = mode === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setMode(p.id as any)}
                  className={`p-2 rounded-lg border text-left transition-all ${
                    isSelected
                      ? 'bg-indigo-600/30 border-indigo-400 text-white shadow-[0_0_10px_rgba(99,102,241,0.4)]'
                      : 'bg-black/40 border-white/5 text-white/60 hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[9px] font-bold">
                    <span>{p.label}</span>
                    <span className="text-[7px] px-1 py-0.5 rounded bg-white/10 text-white/50">{p.badge}</span>
                  </div>
                  <span className="font-mono text-[8px] text-white/40 block mt-0.5">{p.desc}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">ACTIVE: L/R CHANNELS RE-MAPPED</span>
            <span className="text-indigo-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> MATRIX APPLIED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            CHANNEL CONFIGURATION: {mode.toUpperCase()} ROUTED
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
 * [STEP 03] AudioChannelsViewer2: 3D 공간 팬 밸런스 슬라이더 (3D SPATIAL PANNING)
 */
export const AudioChannelsViewer2: React.FC<ViewerProps> = () => {
  const [pan, setPan] = useState<number>(0); // -100(L) to +100(R)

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
          <Compass className="w-3.5 h-3.5 text-indigo-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            3D SPATIAL PANNING
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          BALANCE: {pan === 0 ? 'CENTER (C)' : pan < 0 ? `${Math.abs(pan)}% LEFT` : `${pan}% RIGHT`}
        </div>
      </div>

      {/* 중앙 공간 팬 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">STEREO FIELD ANGLE: 45°L ~ 45°R</span>
            <span className="text-indigo-400 font-bold">PAN LAW: -3dB COMP</span>
          </div>

          <div className="space-y-3 bg-slate-900/90 rounded-xl border border-white/10 p-3">
            {/* 팬 밸런스 슬라이더 */}
            <div>
              <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                <span className="text-white/70">STEREO PAN POSITION</span>
                <span className="text-indigo-400 font-bold">
                  {pan === 0 ? 'CENTER (0)' : pan < 0 ? `L ${Math.abs(pan)}%` : `R ${pan}%`}
                </span>
              </div>
              <input
                type="range"
                min="-100"
                max="100"
                step="1"
                value={pan}
                onChange={(e) => setPan(Number(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between text-[8px] font-mono text-white/40 mt-0.5">
                <span>100% LEFT</span>
                <span>CENTER</span>
                <span>100% RIGHT</span>
              </div>
            </div>

            {/* 공간 각도 다이어그램 */}
            <div className="flex items-center justify-between bg-black/50 p-2 rounded-lg border border-white/5 font-mono text-[9px]">
              <span className="text-indigo-300">LEFT GAIN: {(50 - pan * 0.5).toFixed(0)}%</span>
              <span className="text-white/40">STEREO FIELD WIDTH: 100%</span>
              <span className="text-cyan-300">RIGHT GAIN: {(50 + pan * 0.5).toFixed(0)}%</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">ACOUSTIC STEREO SWEET SPOT</span>
            <span className="text-indigo-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> PAN ADJUSTED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            STEREO PAN SET: BALANCED ACOUSTIC FIELD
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
 * [STEP 04] AudioChannelsViewer3: 위상 상관계수 및 고니오미터 (PHASE CORRELATION)
 */
export const AudioChannelsViewer3: React.FC<ViewerProps> = () => {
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
          <Activity className="w-3.5 h-3.5 text-indigo-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PHASE CORRELATION METER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          CORRELATION: +0.94 (MONO SAFE)
        </div>
      </div>

      {/* 중앙 위상 미터 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">GONIOMETER POLAR DISPLAY</span>
            <span className="text-emerald-400 font-bold">PHASE CHECKED</span>
          </div>

          {/* 위상 상관 지표 */}
          <div className="space-y-2 bg-slate-900/90 rounded-xl border border-white/10 p-3 font-mono text-[9px]">
            <div className="flex justify-between items-center text-white/70">
              <span>PHASE COEFFICIENT r [-1.0 ~ +1.0]</span>
              <span className="text-emerald-400 font-bold">+0.94</span>
            </div>

            {/* 위상 바 */}
            <div className="w-full h-3 bg-slate-800 rounded-full relative overflow-hidden flex items-center px-1">
              <div className="absolute left-1/2 -translate-x-1/2 w-0.5 h-full bg-white/30 z-10" />
              <div className="w-full flex justify-between text-[7px] text-white/40 absolute inset-x-2">
                <span>-1 (OUT OF PHASE)</span>
                <span>0</span>
                <span>+1 (MONO CORRELATION)</span>
              </div>
              <div
                className="h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)] absolute"
                style={{ left: '50%', width: '47%' }}
              />
            </div>

            <div className="flex items-center justify-between pt-1 border-t border-white/5 text-white/60">
              <span>MONO COMPATIBILITY:</span>
              <span className="text-emerald-300 font-bold">PHASE BALANCED</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">NO PHASE INVERSION DETECTED</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> SAFE TO EXPORT
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            STEREO PHASE CHECKED: BALANCED FREQUENCY RESPONSE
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
 * [STEP 05] AudioChannelsViewer4: 다중 채널 오디오 출력 (EXPORT)
 */
export const AudioChannelsViewer4: React.FC<ViewerProps> = () => {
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
          <Download className="w-3.5 h-3.5 text-indigo-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            MULTI-CHANNEL MASTER EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          STATUS: 100% COMPLETE
        </div>
      </div>

      {/* 중앙 최종 렌더 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">EXPORT SPECIFICATION</span>
            <span className="text-indigo-400 font-bold">RENDER COMPLETE</span>
          </div>

          {/* 최종 결과 메트릭 */}
          <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2.5 font-mono text-[9px]">
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">CHANNEL MAPPING:</span>
              <span className="text-indigo-300 font-bold">STEREO SWAPPED (L ➔ R, R ➔ L)</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">AUDIO CODEC:</span>
              <span className="text-white font-bold">320kbps MP3 / 24-bit 48kHz WAV</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">PHASE CORRELATION:</span>
              <span className="text-emerald-400 font-bold">+0.94 (MONO SAFE)</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">FILE SIZE:</span>
              <span className="text-cyan-300 font-bold">5.8 MB (OPTIMIZED)</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">AUDIO PASS: HIGH-FIDELITY OUTPUT</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> READY TO DOWNLOAD
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            MASTER CHANNEL AUDIO EXPORTED (0 ERRORS)
          </span>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white/10 text-white/70">
          STEP 5/5
        </span>
      </div>
    </div>
  );
};

