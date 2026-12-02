// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/ReplaceAudioViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR replace-audio
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Music, 
  VolumeX, 
  Sliders, 
  Film, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  MicOff, 
  Radio, 
  Layers,
  Zap,
  Volume2
} from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] ReplaceAudioViewer0: 원본 비디오 & 신규 BGM 마운트 (MOUNT)
 */
export const ReplaceAudioViewer0: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutVideoMotionBackground mode="mount" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Layers className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            DUAL TRACK INPUT MOUNTER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          VIDEO + NEW AUDIO SYNC
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">TRACKS MOUNTED: 2 CHANNELS</span>
              <span className="text-amber-400 font-bold">READY FOR REPLACEMENT</span>
            </div>

            {/* 듀얼 트랙 카드 */}
            <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2">
              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5 text-[10px] font-mono">
                <div className="flex items-center gap-2">
                  <Film className="w-4 h-4 text-amber-400" />
                  <div>
                    <p className="text-white font-medium">Source_Footage.mp4</p>
                    <p className="text-[8px] text-white/40">1080p 60FPS • HAS NOISY MIC AUDIO</p>
                  </div>
                </div>
                <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[8px] font-bold">
                  TARGET VIDEO
                </span>
              </div>

              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-cyan-500/30 text-[10px] font-mono">
                <div className="flex items-center gap-2">
                  <Music className="w-4 h-4 text-cyan-400 animate-pulse" />
                  <div>
                    <p className="text-cyan-200 font-medium">Cinematic_Soundtrack.wav</p>
                    <p className="text-[8px] text-cyan-300/60">48kHz • 24-BIT STEREO • 320kbps</p>
                  </div>
                </div>
                <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[8px] font-bold">
                  NEW BGM
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>SYNC STRATEGY: DURATION MATCH</span>
              <span className="text-emerald-400 font-bold">STREAM MULTIPLEXER INIT</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">DURATION: 03m 45s MATCHED</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> INPUTS SECURED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            VIDEO STREAM & NEW SOUNDTRACK LOADED IN HARNESS
          </span>
        </div>
        <span className="font-mono text-[10px] text-amber-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 02] ReplaceAudioViewer1: 기존 오디오 트랙 스트립 (STRIP)
 */
export const ReplaceAudioViewer1: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutVideoMotionBackground mode="keyframe" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <VolumeX className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ORIGINAL AUDIO STRIPPER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          -an FILTER (STRIP AUDIO)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">OPERATION: STRIP ORIGINAL TRACK</span>
              <span className="text-rose-400 font-bold">ISOLATION SECURED</span>
            </div>

            {/* 원본 오디오 스트립 가시화 */}
            <div className="space-y-2 bg-black/60 rounded-xl border border-white/10 p-2.5">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-white/80">EMBEDDED AUDIO:</span>
                <span className="text-rose-400 font-bold flex items-center gap-1">
                  <MicOff className="w-3 h-3" /> PERMANENTLY REMOVED
                </span>
              </div>

              {/* 주파수 소거 파형 */}
              <div className="relative h-10 bg-slate-950 rounded-lg border border-rose-500/30 flex items-center justify-center overflow-hidden">
                <div className="flex items-center gap-1 w-full justify-center px-4 opacity-40">
                  {Array.from({ length: 32 }).map((_, i) => (
                    <div
                      key={i}
                      className="w-1 bg-rose-500/40 rounded-full"
                      style={{ height: '3px' }}
                    />
                  ))}
                </div>
                <div className="absolute inset-0 bg-rose-950/20 flex items-center justify-center">
                  <span className="px-2 py-0.5 rounded bg-rose-500 text-black font-mono font-black text-[9px] shadow-lg flex items-center gap-1">
                    <VolumeX className="w-3 h-3" /> AUDIO STREAM DETACHED
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-[8px] font-mono text-white/50">
                <span>WIND NOISE: ZEROED</span>
                <span>ORIGINAL VOICEOVER: PURGED</span>
                <span>VIDEO CONTAINER: CLEAN</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>COMMAND: -map 0:v -an</span>
              <span className="text-emerald-400 font-bold">READY FOR MUX</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">AUDIO TRACK: REMOVED</span>
            <span className="text-rose-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> TRACK STRIPPED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-rose-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            ORIGINAL NOISY SOUNDTRACK COMPLETELY REMOVED
          </span>
        </div>
        <span className="font-mono text-[10px] text-rose-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 03] ReplaceAudioViewer2: 신규 BGM 싱크 & 볼륨 믹싱 (MIX)
 */
export const ReplaceAudioViewer2: React.FC<ViewerProps> = () => {
  const [volume, setVolume] = useState(100);
  const [fadeIn, setFadeIn] = useState(true);

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutVideoMotionBackground mode="scrubber" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Sliders className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            BGM MIXER & SYNC ALIGNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          VOL: {volume}% • OFFSET: 0.00s
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOUNDTRACK WAVEFORM: 48kHz</span>
              <span className="text-cyan-400 font-bold">PEAK: -1.2 dBFS</span>
            </div>

            {/* BGM 파형 및 볼륨/페이드 슬라이더 */}
            <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2">
              {/* 28-Bar 다이내믹 파형 */}
              <div className="h-9 bg-slate-950 rounded-lg border border-cyan-500/20 flex items-center justify-between px-3 gap-0.5">
                {[12, 18, 24, 16, 28, 32, 22, 14, 26, 30, 20, 15, 27, 31, 25, 18, 22, 29, 32, 26, 17, 24, 28, 19, 14, 20, 27, 22].map(
                  (h, idx) => (
                    <div
                      key={idx}
                      className="w-1.5 bg-gradient-to-t from-cyan-500 to-teal-300 rounded-full animate-pulse"
                      style={{
                        height: `${(h / 32) * 100}%`,
                        animationDelay: `${idx * 0.04}s`,
                      }}
                    />
                  )
                )}
              </div>

              {/* 볼륨 조절 슬라이더 */}
              <div className="flex items-center gap-2 pt-1 text-[9px] font-mono">
                <Volume2 className="w-3.5 h-3.5 text-cyan-400" />
                <input
                  type="range"
                  min="0"
                  max="150"
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  className="flex-1 accent-cyan-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                />
                <span className="text-cyan-300 font-bold w-10 text-right">{volume}%</span>
              </div>

              <div className="flex items-center justify-between pt-0.5 text-[8px] font-mono">
                <button
                  type="button"
                  onClick={() => setFadeIn(!fadeIn)}
                  className={`px-2 py-0.5 rounded border transition-all ${
                    fadeIn
                      ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                      : 'border-white/10 bg-slate-800 text-white/50'
                  }`}
                >
                  FADE IN/OUT (1.5s): {fadeIn ? 'ON' : 'OFF'}
                </button>
                <span className="text-white/60">AUTODUCK: DISABLED</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>SYNC: ALIGNED</span>
              <span className="text-cyan-400 font-bold">FRAME-LOCK READY</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">RESAMPLE: SOXR HIGH-PRECISION</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> AUDIO LEVEL LOCKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            SOUNDTRACK VOLUME & FADE CURVES SYNCHRONIZED
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 04] ReplaceAudioViewer3: 무재인코딩 비디오-오디오 멀티플렉싱 (MUX)
 */
export const ReplaceAudioViewer3: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutVideoMotionBackground mode="stream" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Zap className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            STREAM PASS-THROUGH MUXER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          -c:v copy (0% QUALITY LOSS)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">FFMPEG MUX: VIDEO + AAC</span>
              <span className="text-emerald-400 font-bold">SPEED: 180x REALTIME</span>
            </div>

            {/* 멀티플렉서 패스스루 다이어그램 */}
            <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2.5">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-white/80">VIDEO STREAM STATUS:</span>
                <span className="text-emerald-300 font-bold">DIRECT BITSTREAM COPY</span>
              </div>

              {/* Muxing 파이프라인 카드 */}
              <div className="grid grid-cols-2 gap-2 text-[9px] font-mono pt-1">
                <div className="rounded bg-slate-800/90 p-1.5 border border-white/5 space-y-0.5">
                  <span className="text-white/50 block">VIDEO PASS-THROUGH:</span>
                  <span className="text-emerald-300 font-bold">NO RE-ENCODE (0.1s)</span>
                  <span className="text-[8px] text-white/40 block">CRF/BITRATE UNTOUCHED</span>
                </div>
                <div className="rounded bg-slate-800/90 p-1.5 border border-white/5 space-y-0.5">
                  <span className="text-white/50 block">AUDIO ENCODER:</span>
                  <span className="text-cyan-300 font-bold">AAC-LC 320kbps</span>
                  <span className="text-[8px] text-white/40 block">48,000 Hz STEREO</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>CONTAINER: ISO/IEC MP4</span>
              <span className="text-emerald-400 font-bold">FASTSTART MOOV HEAD</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">PIPELINE: STREAM MULTIPLEXED</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> MUXING COMPLETED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            VIDEO STREAM PRESERVED BIT-FOR-BIT: NEW SOUNDTRACK BOUND
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 05] ReplaceAudioViewer4: 완성본 비디오 저장 (EXPORT)
 */
export const ReplaceAudioViewer4: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutVideoMotionBackground mode="export" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            AUDIO REPLACED VIDEO READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          STUDIO QUALITY BGM
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">TARGET: FOOTAGE_WITH_STUDIO_BGM.MP4</span>
              <span className="text-emerald-400 font-bold">100% COMPLETE</span>
            </div>

            {/* 다운로드 카드 및 세부 스펙 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2.5 flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <Music className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-mono font-bold text-white">REPLACED SOUNDTRACK MP4</span>
                </div>
                <p className="text-[10px] font-mono text-emerald-300">
                  VIDEO: STREAM COPY • BGM: AAC 320kbps
                </p>
                <p className="text-[9px] font-mono text-white/50">
                  DURATION: 03:45 • BALANCED AUDIO
                </p>
              </div>

              <div className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-black font-mono font-black text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-500/20 hover:scale-105 transition-transform cursor-pointer">
                <Download className="w-3.5 h-3.5 text-black" />
                <span>SAVE MP4</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>HARDWARE ACCELERATION: ACTIVE</span>
              <span className="text-emerald-400 font-bold">NO RE-ENCODING ARTIFACTS</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">CONTAINER: MP4 / 60FPS</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> AUDIO REPLACED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-xs font-mono font-medium text-white/90">
            AUDIO REPLACEMENT COMPLETED: DIRECT DOWNLOAD READY
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

