// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/ExtractAudioViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR extract-audio
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileAudio, 
  Film, 
  Sliders, 
  Activity, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  Radio, 
  Layers,
  Zap,
  Music
} from 'lucide-react';
import { SnapCutAudioMotionBackground } from './SnapCutAudioMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] ExtractAudioViewer0: 비디오 컨테이너 오디오 스트림 감지 (PROBE)
 */
export const ExtractAudioViewer0: React.FC<ViewerProps> = () => {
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
          <Film className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            CONTAINER STREAM DEMUXER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          48kHz 320kbps AUDIO DETECTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE: MUSIC_VIDEO_4K.MP4</span>
              <span className="text-amber-400 font-bold">FFPROBE STREAM LOCK</span>
            </div>

            {/* 스트림 분리 매핑 */}
            <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2.5">
              <div className="flex items-center justify-between text-white/40 text-[9px] font-mono px-1">
                <span>Stream #0:0 [Video] ➔ 4K 60fps</span>
                <span className="text-rose-400">DISCARD</span>
              </div>

              <div className="flex items-center justify-between bg-amber-500/10 border border-amber-500/40 px-2 py-1.5 rounded-lg text-amber-300 font-mono text-[10px] font-bold">
                <span className="flex items-center gap-1.5">
                  <Music className="w-4 h-4 text-amber-400 animate-pulse" />
                  Stream #0:1 [Audio] ➔ AAC Stereo
                </span>
                <span className="px-1.5 py-0.5 rounded bg-amber-500 text-black text-[8px] font-black">
                  TARGET STREAM
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>EXTRACTION METHOD: DIRECT DEMUX</span>
              <span className="text-emerald-400 font-bold">AUDIO TRACK ISOLATED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">AUDIO STREAM IDENTIFIED</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> STREAM PARSED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            VIDEO STREAM ISOLATED: READY FOR AUDIO DEMUXING
          </span>
        </div>
        <span className="font-mono text-[10px] text-amber-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 02] ExtractAudioViewer1: 0.02초 초고속 비트스트림 분리 (SEPARATE)
 */
export const ExtractAudioViewer1: React.FC<ViewerProps> = () => {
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
          <Zap className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            BITSTREAM DEMUX SEPARATOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          AUDIO EXTRACTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">OPERATION: STRIP VIDEO TRACK</span>
              <span className="text-cyan-400 font-bold">DIRECT AUDIO PACKETS</span>
            </div>

            {/* 분리 다이어그램 */}
            <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2.5">
              <div className="grid grid-cols-2 gap-2 text-[9px] font-mono">
                <div className="rounded bg-slate-800/80 p-2 border border-white/5 opacity-50 text-center">
                  <span className="text-white/40 block">HEAVY 4K VIDEO:</span>
                  <span className="text-white font-bold block">820 MB (BYPASSED)</span>
                  <span className="text-[7px] text-rose-300">NO DECODING</span>
                </div>
                <div className="rounded bg-cyan-950/60 p-2 border border-cyan-500/40 text-center shadow-md">
                  <span className="text-cyan-400 block font-bold">EXTRACTED AUDIO:</span>
                  <span className="text-cyan-200 font-bold block">8.4 MB (320kbps)</span>
                  <span className="text-[7px] text-emerald-400">INSTANT EXTRACTION</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>COMMAND: -vn -c:a copy</span>
              <span className="text-cyan-400 font-bold">MINIMAL QUALITY LOSS</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">BITSTREAM SEPARATED</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> AUDIO PACKETS UNLOCKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            AUDIO TRACK STRIPPED IN RAW PCM BITSTREAM
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 03] ExtractAudioViewer2: 코덱 및 비트레이트 선택 (TRANSCODE)
 */
export const ExtractAudioViewer2: React.FC<ViewerProps> = () => {
  const [codec, setCodec] = useState<'mp3' | 'wav' | 'aac' | 'flac'>('mp3');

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
          <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            AUDIO CODEC & BITRATE SELECTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          {codec.toUpperCase()} (320kbps / 24-BIT)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">ENCODER: LAME / SOXR ENGINE</span>
              <span className="text-emerald-400 font-bold">TARGET PROFILE</span>
            </div>

            {/* 코덱 선택기 */}
            <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2">
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { id: 'mp3', label: 'MP3 320k', sub: 'Universal' },
                  { id: 'wav', label: 'WAV 24b', sub: 'Studio Raw' },
                  { id: 'aac', label: 'AAC 256k', sub: 'Apple Spec' },
                  { id: 'flac', label: 'FLAC', sub: 'Hi-Fi Lossless' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCodec(item.id as any)}
                    className={`p-1.5 rounded-lg border font-mono text-[8px] font-bold text-center transition-all ${
                      codec === item.id
                        ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                        : 'border-white/10 bg-slate-800/60 text-white/60 hover:border-white/20'
                    }`}
                  >
                    <span className="block font-bold">{item.label}</span>
                    <span className="text-[6px] text-white/40 block">{item.sub}</span>
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between text-[8px] font-mono text-white/60 pt-0.5">
                <span>SAMPLE RATE: 48,000 Hz</span>
                <span className="text-emerald-300">BITRATE: CONSTANT (CBR)</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>AUDIO FILTER: PASSTHROUGH / DOWNSAMPLE</span>
              <span className="text-emerald-400 font-bold">BITRATE MATCHED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">CODEC PROFILE CONFIGURED</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> READY FOR PACKING
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            TARGET CODEC & SAMPLE RATE PARAMETERS CONSTRUCTED
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 04] ExtractAudioViewer3: 음질 리샘플링 및 피크 리미터 (NORM)
 */
export const ExtractAudioViewer3: React.FC<ViewerProps> = () => {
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
          <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SOXR HIGH-PRECISION RESAMPLER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          48kHz STEREO ALIGNED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-2.5 flex flex-col justify-between">
            {/* 파형 스펙트로그램 */}
            <div className="relative h-24 bg-slate-950 rounded-lg border border-cyan-500/20 p-2 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[8px] font-mono text-white/50">
                <span>FREQUENCY RESPONSE: 20Hz ➔ 20kHz</span>
                <span className="text-cyan-400">CLIPPING: 0.00 dBFS (SAFE)</span>
              </div>

              {/* 32-Bar 다이내믹 파형 */}
              <div className="h-10 flex items-center justify-between gap-1 px-2">
                {Array.from({ length: 32 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-gradient-to-t from-cyan-500 to-teal-300 rounded-full animate-pulse"
                    style={{
                      height: `${25 + Math.sin(i * 0.4) * 45 + Math.cos(i * 0.7) * 20}%`,
                      animationDelay: `${i * 0.03}s`,
                    }}
                  />
                ))}
              </div>

              <div className="flex items-center justify-between text-[7px] font-mono text-white/40">
                <span>DYNAMIC RANGE: 98.4 dB</span>
                <span>NOISE FLOOR: -112 dBFS</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50 pt-1">
              <span>BIT DEPTH: 24-BIT ACCURACY</span>
              <span className="text-cyan-400 font-bold">NO DISTORTION</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">RESAMPLE CHECKED</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> BUFFER VALIDATED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            HIGH-FIDELITY AUDIO PAYLOAD PREPARED FOR INSTANT EXPORT
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 05] ExtractAudioViewer4: 추출 완료 음원 다운로드 (EXPORT)
 */
export const ExtractAudioViewer4: React.FC<ViewerProps> = () => {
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
            AUDIO EXTRACTION COMPLETE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          READY FOR DOWNLOAD
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">TARGET: EXTRACTED_SOUNDTRACK.MP3</span>
              <span className="text-emerald-400 font-bold">100% COMPLETE</span>
            </div>

            {/* 다운로드 카드 및 세부 스펙 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2.5 flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <FileAudio className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-mono font-bold text-white">STANDALONE MP3 320k</span>
                </div>
                <p className="text-[10px] font-mono text-emerald-300">
                  48kHz STEREO • 320 kbps CBR • ID3v2
                </p>
                <p className="text-[9px] font-mono text-white/50">
                  FILE SIZE: 8.4 MB • READY
                </p>
              </div>

              <div className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-black font-mono font-black text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-500/20 hover:scale-105 transition-transform cursor-pointer">
                <Download className="w-3.5 h-3.5 text-black" />
                <span>SAVE MP3</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>HARDWARE ACCELERATION: ACTIVE</span>
              <span className="text-emerald-400 font-bold">UNIVERSAL COMPATIBILITY</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">EXTRACTION FINISHED</span>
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
            AUDIO EXTRACTION FINISHED: DIRECT DOWNLOAD READY
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

