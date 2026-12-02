// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/SilenceRemovalViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR silence-removal
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Scissors, 
  Activity, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Volume2,
  VolumeX,
  Play,
  Layers,
  Clock,
  Sliders,
  Zap
} from 'lucide-react';
import { SnapCutAudioMotionBackground } from './SnapCutAudioMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] SilenceRemovalViewer0: RMS 데시벨 음량 레벨 스캔 (AUDIO ENERGY SCAN)
 */
export const SilenceRemovalViewer0: React.FC<ViewerProps> = () => {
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
          <Activity className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            RMS ENERGY LEVEL SCANNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          IDLE GAPS DETECTED: 8 ZONES
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE: INTERVIEW_RAW.WAV</span>
              <span className="text-amber-400 font-bold">SILENCE GATE SCAN</span>
            </div>

            {/* 에너지 레벨 & 침묵 감지 지표 */}
            <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2 font-mono text-[9px]">
              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
                <span className="text-white/60">VOICE ACTIVITY TIME:</span>
                <span className="text-emerald-300 font-bold">02:18.40 (65.9%)</span>
              </div>
              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
                <span className="text-white/60">SILENCE / PAUSE TIME:</span>
                <span className="text-amber-300 font-bold">01:11.60 (34.1%)</span>
              </div>
              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
                <span className="text-white/60">NOISE FLOOR THRESHOLD:</span>
                <span className="text-cyan-300 font-bold">-38.5 dBFS</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>TOTAL DURATION: 03:30.00</span>
              <span className="text-amber-400 font-bold">READY TO CONFIGURE GATE</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">ANALYSIS: 34% POTENTIAL RUNTIME REDUCTION</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> SCAN COMPLETE
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            SILENCE GAPS IDENTIFIED: READY FOR THRESHOLD TUNING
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
 * [STEP 02] SilenceRemovalViewer1: 노이즈 게이트 임계값 및 패딩 설정 (THRESHOLD & GATE)
 */
export const SilenceRemovalViewer1: React.FC<ViewerProps> = () => {
  const [threshold, setThreshold] = useState<number>(-30);
  const [minDuration, setMinDuration] = useState<number>(0.3);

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
          <Sliders className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SILENCE GATE THRESHOLD
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          ESTIMATED TIME SAVED: -48.2s (23%)
        </div>
      </div>

      {/* 중앙 임계값 슬라이더 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">GATE SENSITIVITY CONTROLS</span>
            <span className="text-amber-400 font-bold">PRESERVE BREATH</span>
          </div>

          <div className="space-y-3 bg-slate-900/90 rounded-xl border border-white/10 p-3">
            {/* 데시벨 임계값 */}
            <div>
              <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                <span className="text-white/70">SILENCE THRESHOLD (dB)</span>
                <span className="text-amber-400 font-bold">{threshold} dBFS</span>
              </div>
              <input
                type="range"
                min="-50"
                max="-15"
                step="1"
                value={threshold}
                onChange={(e) => setThreshold(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between text-[8px] font-mono text-white/40 mt-0.5">
                <span>-50 dB (SENSITIVE)</span>
                <span>-30 dB (RECOMMENDED)</span>
                <span>-15 dB (AGGRESSIVE)</span>
              </div>
            </div>

            {/* 최소 지속 시간 */}
            <div>
              <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                <span className="text-white/70">MINIMUM SILENCE DURATION</span>
                <span className="text-cyan-400 font-bold">{minDuration}s</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="1.0"
                step="0.05"
                value={minDuration}
                onChange={(e) => setMinDuration(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between text-[8px] font-mono text-white/40 mt-0.5">
                <span>0.1s (TIGHT)</span>
                <span>0.3s (NATURAL PAUSE)</span>
                <span>1.0s (LONG GAPS)</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">PADDING MARGIN: 0.10s (VOICE-LOCK)</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> THRESHOLD CONFIGURED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            GATE THRESHOLD APPLIED: READY FOR AUDIO JUMP-CUT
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
 * [STEP 03] SilenceRemovalViewer2: 점프컷 슬라이싱 프리뷰 (JUMP-CUT SLICING)
 */
export const SilenceRemovalViewer2: React.FC<ViewerProps> = () => {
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
          <Scissors className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            JUMP-CUT SLICER COMPARISON
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          8 SILENT REGIONS CUT
        </div>
      </div>

      {/* 중앙 원본 vs 절삭 비교 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">ORIGINAL VS JUMP-CUT TIMELINE</span>
            <span className="text-amber-400 font-bold">1:1 ALIGNED</span>
          </div>

          {/* 타임라인 비교 덱 */}
          <div className="space-y-2 bg-slate-950/90 rounded-xl border border-white/10 p-2.5">
            {/* 상단 원본 트랙 (침묵 붉은 빗금 박스) */}
            <div>
              <div className="flex justify-between text-[8px] font-mono text-white/50 mb-1">
                <span>ORIGINAL (03:30)</span>
                <span className="text-rose-400 font-bold">RED HATCH: REMOVED SILENCE</span>
              </div>
              <div className="flex items-center gap-1 h-7 bg-slate-900 rounded-lg p-1 border border-white/5">
                <div className="w-[25%] h-full bg-amber-400/80 rounded flex items-center justify-center text-[7px] font-mono text-black font-bold">SPEECH 1</div>
                <div className="w-[15%] h-full bg-rose-950/80 border border-rose-500/40 rounded flex items-center justify-center text-[7px] font-mono text-rose-400">CUT</div>
                <div className="w-[30%] h-full bg-amber-400/80 rounded flex items-center justify-center text-[7px] font-mono text-black font-bold">SPEECH 2</div>
                <div className="w-[12%] h-full bg-rose-950/80 border border-rose-500/40 rounded flex items-center justify-center text-[7px] font-mono text-rose-400">CUT</div>
                <div className="w-[18%] h-full bg-amber-400/80 rounded flex items-center justify-center text-[7px] font-mono text-black font-bold">SPEECH 3</div>
              </div>
            </div>

            {/* 하단 점프컷 콤팩트 트랙 */}
            <div>
              <div className="flex justify-between text-[8px] font-mono text-white/50 mb-1">
                <span className="text-emerald-400 font-bold">COMPACT JUMP-CUT (02:25)</span>
                <span className="text-emerald-400 font-bold">COMPACT SPEECH</span>
              </div>
              <div className="flex items-center gap-0.5 h-7 bg-slate-900 rounded-lg p-1 border border-emerald-500/30">
                <div className="flex-1 h-full bg-emerald-500/80 rounded flex items-center justify-center text-[7px] font-mono text-black font-bold">SPEECH 1</div>
                <div className="w-1 h-full bg-white/40 rounded-full" />
                <div className="flex-1 h-full bg-emerald-500/80 rounded flex items-center justify-center text-[7px] font-mono text-black font-bold">SPEECH 2</div>
                <div className="w-1 h-full bg-white/40 rounded-full" />
                <div className="flex-1 h-full bg-emerald-500/80 rounded flex items-center justify-center text-[7px] font-mono text-black font-bold">SPEECH 3</div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1 text-white/70">
            <span>SAVED: 01:05.00 (-31%)</span>
            <span className="text-emerald-400 font-bold">SPEECH PROTECTED</span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            JUMP-CUT BUFFER REARRANGED: MICRO-CROSSFADE READY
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
 * [STEP 04] SilenceRemovalViewer3: 마이크로 크로스페이드 5ms 스무딩 (MICRO-CROSSFADE)
 */
export const SilenceRemovalViewer3: React.FC<ViewerProps> = () => {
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
          <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            5MS MICRO-CROSSFADE SMOOTHER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          CLICK ARTIFACTS: REDUCED
        </div>
      </div>

      {/* 중앙 크로스페이드 접합부 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">SEAM SPLICE ZERO-CROSSING</span>
            <span className="text-amber-400 font-bold">5ms S-CURVE BLEND</span>
          </div>

          {/* 접합부 시각화 */}
          <div className="space-y-2 bg-slate-900/90 rounded-xl border border-white/10 p-3 font-mono text-[9px]">
            <div className="flex items-center justify-between">
              <span className="text-white/70">SPLICE INTERPOLATION:</span>
              <span className="text-emerald-400 font-bold">ZERO-CROSSING PHASE SYNC</span>
            </div>

            {/* S-Curve 크로스페이드 그래픽 */}
            <div className="relative w-full h-[52px] bg-slate-950 rounded-lg border border-white/5 flex items-center justify-center overflow-hidden">
              <svg className="w-full h-full" viewBox="0 0 200 50" preserveAspectRatio="none">
                {/* Outgoing fade */}
                <path d="M 0,10 Q 90,10 100,45 L 0,45 Z" fill="rgba(245, 158, 11, 0.2)" />
                <path d="M 0,10 Q 90,10 100,45" stroke="#f59e0b" strokeWidth="2" fill="none" />
                {/* Incoming fade */}
                <path d="M 100,45 Q 110,10 200,10 L 200,45 Z" fill="rgba(16, 185, 129, 0.2)" />
                <path d="M 100,45 Q 110,10 200,10" stroke="#10b981" strokeWidth="2" fill="none" />
                {/* 접합선 */}
                <line x1="100" y1="0" x2="100" y2="50" stroke="white" strokeWidth="1" strokeDasharray="2,2" />
              </svg>
              <span className="absolute text-[8px] font-mono text-white/60 bg-black/70 px-1 rounded">
                5ms CROSSFADE
              </span>
            </div>

            <div className="flex items-center justify-between text-white/60 pt-1 border-t border-white/5">
              <span>NATURAL SPEECH FLOW:</span>
              <span className="text-emerald-300 font-bold">SMOOTH SPEECH CADENCE</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">AUDITION: SEAMLESS CONTINUITY</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> NO CLICKS DETECTED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            SPLICES SMOOTHED: READY FOR COMPACT AUDIO EXPORT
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
 * [STEP 05] SilenceRemovalViewer4: 압축본 고밀도 음원 저장 (EXPORT)
 */
export const SilenceRemovalViewer4: React.FC<ViewerProps> = () => {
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
          <Download className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            COMPACT MASTER EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          STATUS: 100% COMPLETE
        </div>
      </div>

      {/* 중앙 최종 렌더 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">EXPORT SPECIFICATION</span>
            <span className="text-amber-400 font-bold">RENDER COMPLETE</span>
          </div>

          {/* 최종 결과 메트릭 */}
          <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2.5 font-mono text-[9px]">
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">ORIGINAL RUNTIME:</span>
              <span className="text-white font-bold">03:30.00 (WITH SILENCE)</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">COMPACT RUNTIME:</span>
              <span className="text-emerald-400 font-bold">02:25.00 (-31.0% SAVED)</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">AUDIO CODEC & BITRATE:</span>
              <span className="text-cyan-400 font-bold">320kbps MP3 / 24-bit 48kHz WAV</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">FILE SIZE:</span>
              <span className="text-amber-300 font-bold">5.6 MB (-2.5 MB SAVED)</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">PODCAST & LECTURE READY</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> READY TO DOWNLOAD
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            COMPACT AUDIO SAVED: HTTPS · AUTO-DELETE ~1H
          </span>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white/10 text-white/70">
          STEP 5/5
        </span>
      </div>
    </div>
  );
};

