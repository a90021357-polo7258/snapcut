// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/NormalizeAudioViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR normalize-audio
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  Volume2, 
  Sliders, 
  Activity, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Layers,
  Zap,
  TrendingUp
} from 'lucide-react';
import { SnapCutAudioMotionBackground } from './SnapCutAudioMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] NormalizeAudioViewer0: EBU R128 음량 분석 (SCAN)
 */
export const NormalizeAudioViewer0: React.FC<ViewerProps> = () => {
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
          <BarChart3 className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            EBU R128 LOUDNESS SCANNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          RAW: -23.4 LUFS (QUIET)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE: RAW_PODCAST.WAV</span>
              <span className="text-amber-400 font-bold">ITU-R BS.1770-4 2-PASS</span>
            </div>

            {/* 통합 음량 측정 지표 */}
            <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2 font-mono text-[9px]">
              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
                <span className="text-white/60">INTEGRATED LOUDNESS (I):</span>
                <span className="text-amber-300 font-bold">-23.4 LUFS</span>
              </div>
              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
                <span className="text-white/60">LOUDNESS RANGE (LRA):</span>
                <span className="text-cyan-300 font-bold">8.2 LU</span>
              </div>
              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
                <span className="text-white/60">TRUE PEAK MAX (TP):</span>
                <span className="text-emerald-300 font-bold">-6.2 dBTP</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>TARGET GAP: +9.4 dB NEEDED</span>
              <span className="text-amber-400 font-bold">NORMALIZATION REQUIRED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">AUDIT: BROADCAST UNDER-VOLUME</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> PASS 1 COMPLETE
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            LOUDNESS METRICS MEASURED: READY FOR TARGET NORMALIZATION
          </span>
        </div>
        <span className="font-mono text-[10px] text-amber-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 02] NormalizeAudioViewer1: 스트리밍 플랫폼 타겟 프리셋 (PRESETS)
 */
export const NormalizeAudioViewer1: React.FC<ViewerProps> = () => {
  const [targetPreset, setTargetPreset] = useState<'youtube' | 'spotify' | 'podcast' | 'broadcast'>('youtube');

  const targets = {
    youtube: { lufs: -14, label: 'YouTube / Shorts', boost: '+9.4 dB' },
    spotify: { lufs: -14, label: 'Spotify Standard', boost: '+9.4 dB' },
    podcast: { lufs: -16, label: 'Apple Podcasts', boost: '+7.4 dB' },
    broadcast: { lufs: -23, label: 'EBU R128 TV', boost: '+0.4 dB' },
  };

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
          <Sliders className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            TARGET LOUDNESS SELECTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          TARGET: {targets[targetPreset].lufs} LUFS ({targets[targetPreset].boost})
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">PLATFORM STANDARDS</span>
              <span className="text-cyan-400 font-bold">{targets[targetPreset].label}</span>
            </div>

            {/* 4대 플랫폼 프리셋 버튼 */}
            <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2">
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { id: 'youtube', name: 'YouTube (-14 LUFS)', sub: 'Music & Shorts' },
                  { id: 'spotify', name: 'Spotify (-14 LUFS)', sub: 'Global Streaming' },
                  { id: 'podcast', name: 'Apple (-16 LUFS)', sub: 'Podcast Spoken' },
                  { id: 'broadcast', name: 'EBU (-23 LUFS)', sub: 'TV Broadcast' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTargetPreset(item.id as any)}
                    className={`p-1.5 rounded-lg border font-mono text-[8px] font-bold text-left transition-all ${
                      targetPreset === item.id
                        ? 'border-cyan-400 bg-cyan-500/20 text-cyan-300'
                        : 'border-white/10 bg-slate-800/60 text-white/60 hover:border-white/20'
                    }`}
                  >
                    <span className="block font-bold">{item.name}</span>
                    <span className="text-[6px] text-white/40 block">{item.sub}</span>
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between text-[8px] font-mono text-white/50 pt-0.5">
                <span>DYNAMIC GAIN: {targets[targetPreset].boost}</span>
                <span className="text-emerald-400">TRUE PEAK LIMIT: -1.0 dBTP</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>LOUDNESS TARGETED</span>
              <span className="text-cyan-400 font-bold">NO ALGORITHM REDUCTION</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">TARGET PROFILE LOCKED</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> EBU R128 CALIBRATED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            PLATFORM LOUDNESS COEFFICIENT ARMED: {targets[targetPreset].lufs} LUFS
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 03] NormalizeAudioViewer2: 듀얼 LED 블록 미터기 전후 비교 (METERS)
 */
export const NormalizeAudioViewer2: React.FC<ViewerProps> = () => {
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
          <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            DUAL LED LADDER METERS
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          [-23.4 LUFS] ➔ [-14.0 LUFS]
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">A/B LOUDNESS COMPARISON</span>
              <span className="text-emerald-400 font-bold">+9.4 dB GAIN BOOST</span>
            </div>

            {/* 듀얼 세로형 LED 블록 미터 */}
            <div className="grid grid-cols-2 gap-3 bg-black/70 rounded-xl border border-white/10 p-2.5">
              {/* Before */}
              <div className="space-y-1">
                <div className="flex justify-between text-[8px] font-mono text-white/50">
                  <span>RAW INPUT</span>
                  <span className="text-rose-400">-23.4 LUFS</span>
                </div>
                {/* 10-Segment LED Block */}
                <div className="flex items-center gap-1 h-8">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <div
                      key={i}
                      className={`flex-1 h-full rounded-sm ${
                        i < 4 ? 'bg-amber-500/70' : 'bg-slate-800'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[7px] font-mono text-white/40 block">UNDER-POWERED</span>
              </div>

              {/* After */}
              <div className="space-y-1">
                <div className="flex justify-between text-[8px] font-mono text-white/50">
                  <span>NORMALIZED</span>
                  <span className="text-emerald-300 font-bold">-14.0 LUFS</span>
                </div>
                {/* 10-Segment LED Block */}
                <div className="flex items-center gap-1 h-8">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <div
                      key={i}
                      className={`flex-1 h-full rounded-sm ${
                        i < 8 ? 'bg-emerald-400 animate-pulse' : 'bg-slate-800'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[7px] font-mono text-emerald-400 font-bold block">
                  YOUTUBE LOUDNESS TARGET
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>LOUDNESS MATCH: 100.0%</span>
              <span className="text-emerald-400 font-bold">BALANCED DYNAMICS</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">COMPARISON VERIFIED</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> DYNAMICS PRESERVED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            AUDIO GAIN COMPENSATED TO INDUSTRY STANDARD -14 LUFS
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 04] NormalizeAudioViewer3: 트루피크 리미터 가드 (LIMITER)
 */
export const NormalizeAudioViewer3: React.FC<ViewerProps> = () => {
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
          <ShieldCheck className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            TRUE-PEAK INTER-SAMPLE GUARD
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          TP CEILING: -1.0 dBTP
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-2.5 flex flex-col justify-between">
            {/* 파형 리미터 가드 뷰 */}
            <div className="relative h-24 bg-slate-950 rounded-lg border border-cyan-500/30 p-2 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[8px] font-mono">
                <span className="text-white/60">INTER-SAMPLE INTERPOLATION (4x OVERSAMPLING)</span>
                <span className="text-emerald-400 font-bold">CLIPPING: 0 PEAKS</span>
              </div>

              {/* 32-Bar 파형 리미트 시각화 */}
              <div className="h-10 flex items-center justify-between gap-1 px-2 relative">
                {/* -1.0 dBTP 가이드라인 */}
                <div className="absolute inset-x-0 top-1 h-0.5 border-t border-dashed border-rose-400/60" />

                {Array.from({ length: 32 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-gradient-to-t from-cyan-500 to-teal-300 rounded-full"
                    style={{
                      height: `${Math.min(90, 30 + Math.sin(i * 0.5) * 50)}%`,
                    }}
                  />
                ))}
              </div>

              <div className="flex items-center justify-between text-[7px] font-mono text-white/50">
                <span className="text-rose-400">-1.0 dBTP HARD CEILING</span>
                <span className="text-cyan-300">CLEAN LIMITING</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50 pt-1">
              <span>ALGORITHM: 4x OVERSAMPLED ISP</span>
              <span className="text-cyan-400 font-bold">NO DISTORTION RETAINED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">DSP NORM PROCESS: 100%</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> AUDIO PACKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            EBU R128 NORMALIZATION ENGINE APPLIED WITH -1.0 dBTP GUARD
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 05] NormalizeAudioViewer4: 정규화 완료 음원 다운로드 (EXPORT)
 */
export const NormalizeAudioViewer4: React.FC<ViewerProps> = () => {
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
            EBU R128 MASTER READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          -14 LUFS CERTIFIED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">TARGET: NORMALIZED_MASTER_R128.MP3</span>
              <span className="text-emerald-400 font-bold">100% COMPLETE</span>
            </div>

            {/* 다운로드 카드 및 세부 스펙 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2.5 flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <Volume2 className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-mono font-bold text-white">NORMALIZED MASTER</span>
                </div>
                <p className="text-[10px] font-mono text-emerald-300">
                  LOUDNESS: -14.0 LUFS • PEAK: -1.0 dBTP
                </p>
                <p className="text-[9px] font-mono text-white/50">
                  FILE SIZE: 8.4 MB • 320kbps CBR STEREO
                </p>
              </div>

              <div className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-black font-mono font-black text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-500/20 hover:scale-105 transition-transform cursor-pointer">
                <Download className="w-3.5 h-3.5 text-black" />
                <span>SAVE AUDIO</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>HARDWARE ACCELERATION: ACTIVE</span>
              <span className="text-emerald-400 font-bold">YOUTUBE / SPOTIFY VERIFIED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">CONTAINER: MP3 / ID3v2</span>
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
            LOUDNESS NORMALIZATION FINISHED: DIRECT DOWNLOAD READY
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

