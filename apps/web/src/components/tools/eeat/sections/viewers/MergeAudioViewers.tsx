// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/MergeAudioViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR merge-audio
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Layers, 
  Activity, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Sliders, 
  Play,
  RotateCcw,
  Zap,
  Music
} from 'lucide-react';
import { SnapCutAudioMotionBackground } from './SnapCutAudioMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] MergeAudioViewer0: 다중 오디오 파일 인메모리 버퍼 로드 (TRACK MOUNT)
 */
export const MergeAudioViewer0: React.FC<ViewerProps> = () => {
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
            MULTI-TRACK BUFFER MOUNT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          3 TRACKS MOUNTED (06:15.00)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE QUEUE: 3 FILES</span>
              <span className="text-indigo-400 font-bold">AUDIO BUFFER READY</span>
            </div>

            {/* 멀티트랙 리스트 덱 */}
            <div className="space-y-1.5 font-mono text-[9px]">
              <div className="p-1.5 rounded-lg bg-black/60 border border-indigo-500/30 flex items-center justify-between">
                <span className="text-indigo-300 font-bold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                  TRACK 1: INTRO_THEME.MP3
                </span>
                <span className="text-white/50">01:15.00 · 44.1kHz</span>
              </div>
              <div className="p-1.5 rounded-lg bg-black/60 border border-cyan-500/30 flex items-center justify-between">
                <span className="text-cyan-300 font-bold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  TRACK 2: MAIN_PODCAST.WAV
                </span>
                <span className="text-white/50">03:45.00 · 48.0kHz</span>
              </div>
              <div className="p-1.5 rounded-lg bg-black/60 border border-emerald-500/30 flex items-center justify-between">
                <span className="text-emerald-300 font-bold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  TRACK 3: OUTRO_CREDITS.FLAC
                </span>
                <span className="text-white/50">01:15.00 · 96.0kHz</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>TOTAL DURATION: 06:15.00</span>
              <span className="text-indigo-400 font-bold">READY TO RESAMPLE & SYNC</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">RETENTION: AUTO-DELETE ~1H</span>
            <span className="text-indigo-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> TRACKS LOADED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            3 TRACKS LOADED: ALIGNING SAMPLE RATES & CHANNELS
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
 * [STEP 02] MergeAudioViewer1: Sinc 무손실 리샘플링 및 채널 규격 일치 (SAMPLERATE SYNC)
 */
export const MergeAudioViewer1: React.FC<ViewerProps> = () => {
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
          <Zap className="w-3.5 h-3.5 text-indigo-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SINC RESAMPLER & PHASE ALIGNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          UNIFIED CLOCK: 48,000 Hz / STEREO
        </div>
      </div>

      {/* 중앙 리샘플링 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">FREQUENCY SYNCHRONIZATION</span>
            <span className="text-indigo-400 font-bold">SAMPLE RATE MATCHED</span>
          </div>

          {/* 리샘플링 변환 테이블 */}
          <div className="space-y-1.5 bg-slate-900/90 rounded-xl border border-white/10 p-2.5 font-mono text-[9px]">
            <div className="flex items-center justify-between bg-black/50 p-1.5 rounded border border-white/5">
              <span className="text-indigo-300">TR1 (44.1kHz)</span>
              <span className="text-white/40">➔ Sinc Interpolation ➔</span>
              <span className="text-emerald-400 font-bold">48,000 Hz LOCKED</span>
            </div>
            <div className="flex items-center justify-between bg-black/50 p-1.5 rounded border border-white/5">
              <span className="text-cyan-300">TR2 (48.0kHz)</span>
              <span className="text-white/40">➔ Native Passthrough ➔</span>
              <span className="text-emerald-400 font-bold">48,000 Hz LOCKED</span>
            </div>
            <div className="flex items-center justify-between bg-black/50 p-1.5 rounded border border-white/5">
              <span className="text-emerald-300">TR3 (96.0kHz)</span>
              <span className="text-white/40">➔ Anti-Aliasing Down ➔</span>
              <span className="text-emerald-400 font-bold">48,000 Hz LOCKED</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">PHASE CANCELLATION: 0% SAFE</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> CLOCKS UNIFIED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            SAMPLE RATES UNIFIED: READY FOR CROSSFADE TIMELINE SEQUENCING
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
 * [STEP 03] MergeAudioViewer2: 트랙 순서 재배치 및 크로스페이드 설정 (TIMELINE SEQUENCING)
 */
export const MergeAudioViewer2: React.FC<ViewerProps> = () => {
  const [crossfade, setCrossfade] = useState<number>(2.0);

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
          <Sliders className="w-3.5 h-3.5 text-indigo-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            CROSSFADE SEQUENCER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          TRANSITION: {crossfade === 0 ? 'GAPLESS (0s)' : `${crossfade.toFixed(1)}s CROSSFADE`}
        </div>
      </div>

      {/* 중앙 타임라인 시퀀스 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">3-TRACK MASTER TIMELINE</span>
            <span className="text-indigo-400 font-bold">DRAGGABLE SEQUENCE</span>
          </div>

          {/* 시퀀서 타임라인 바 */}
          <div className="space-y-2 bg-slate-950/90 rounded-xl border border-white/10 p-2.5">
            <div className="flex items-center gap-1 h-9 bg-slate-900 rounded-lg p-1 border border-white/5 relative overflow-hidden">
              {/* 트랙 1 */}
              <div className="w-[30%] h-full bg-indigo-600/70 border border-indigo-400/40 rounded flex items-center justify-center text-[8px] font-mono text-white font-bold">
                TR1: INTRO
              </div>

              {/* 크로스페이드 1 접합부 */}
              <div className="w-2 h-full bg-amber-400/80 rounded-full animate-pulse" title="Crossfade 1" />

              {/* 트랙 2 */}
              <div className="flex-1 h-full bg-cyan-600/70 border border-cyan-400/40 rounded flex items-center justify-center text-[8px] font-mono text-white font-bold">
                TR2: MAIN PODCAST
              </div>

              {/* 크로스페이드 2 접합부 */}
              <div className="w-2 h-full bg-amber-400/80 rounded-full animate-pulse" title="Crossfade 2" />

              {/* 트랙 3 */}
              <div className="w-[30%] h-full bg-emerald-600/70 border border-emerald-400/40 rounded flex items-center justify-center text-[8px] font-mono text-white font-bold">
                TR3: OUTRO
              </div>
            </div>

            {/* 크로스페이드 슬라이더 */}
            <div className="pt-1">
              <div className="flex justify-between text-[9px] font-mono text-white/70 mb-1">
                <span>OVERLAP BLEND TIME</span>
                <span className="text-indigo-400 font-bold">{crossfade}s S-CURVE FADE</span>
              </div>
              <input
                type="range"
                min="0"
                max="4"
                step="0.5"
                value={crossfade}
                onChange={(e) => setCrossfade(Number(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between text-[8px] font-mono text-white/40 mt-0.5">
                <span>0s (GAPLESS)</span>
                <span>2s (RECOMMENDED)</span>
                <span>4s (SLOW CROSSFADE)</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SEAMLESS TRANSITION</span>
            <span className="text-indigo-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> SEQUENCE ORDERED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            SEQUENCE CONFIGURED: READY FOR 32-BIT FLOAT BUFFER MIXING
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
 * [STEP 04] MergeAudioViewer3: 32-bit 부동소수점 무손실 버퍼 믹싱 (LOSSLESS MIXING)
 */
export const MergeAudioViewer3: React.FC<ViewerProps> = () => {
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
          <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            32-BIT FLOAT CONCAT ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          ENGINE: FFMPEG SERVER MERGE
        </div>
      </div>

      {/* 중앙 무손실 버퍼 믹싱 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">DIRECT STREAM BUFFER CONCAT</span>
            <span className="text-indigo-400 font-bold">MINIMAL QUALITY LOSS</span>
          </div>

          {/* 믹싱 프로세스 메트릭 */}
          <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2.5 font-mono text-[9px]">
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">TOTAL CONCATENATED LENGTH:</span>
              <span className="text-emerald-400 font-bold">06:11.00 (WITH 2s OVERLAPS)</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">AUDIO PIPELINE:</span>
              <span className="text-cyan-300 font-bold">32-bit Float High Headroom</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">TRANSITION SMOOTHING:</span>
              <span className="text-indigo-300 font-bold">Equal Power Crossfade Curve</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">ANTI-CLIPPING ACTIVE</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> BUFFER UNITED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            BUFFER DIRECTLY CONCATENATED: READY FOR UNIFIED MASTER EXPORT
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
 * [STEP 05] MergeAudioViewer4: 단일 파일 통합 음원 저장 (UNIFIED MASTER EXPORT)
 */
export const MergeAudioViewer4: React.FC<ViewerProps> = () => {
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
            UNIFIED AUDIO MASTER EXPORT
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
              <span className="text-white/60">UNIFIED MASTER TRACK:</span>
              <span className="text-indigo-300 font-bold">MASTER_MERGED_MIX.MP3</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">DURATION & TRANSITION:</span>
              <span className="text-emerald-400 font-bold">06:11.00 (2.0s SMOOTH BLENDS)</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">AUDIO CODEC & BITRATE:</span>
              <span className="text-white font-bold">320kbps MP3 / 24-bit 48kHz WAV</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">FILE SIZE:</span>
              <span className="text-cyan-300 font-bold">14.2 MB (OPTIMIZED)</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">DJ MIX & PODCAST READY</span>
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
            MASTER AUDIO COMBINED: HTTPS · AUTO-DELETE ~1H
          </span>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white/10 text-white/70">
          STEP 5/5
        </span>
      </div>
    </div>
  );
};

