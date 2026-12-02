// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/ReverseAudioViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR reverse-audio
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  RotateCcw, 
  Activity, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Volume2,
  Play,
  Layers,
  ArrowLeft,
  ArrowRight,
  Disc
} from 'lucide-react';
import { SnapCutAudioMotionBackground } from './SnapCutAudioMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] ReverseAudioViewer0: PCM 오디오 버퍼 스캔 (BUFFER SCAN)
 */
export const ReverseAudioViewer0: React.FC<ViewerProps> = () => {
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
          <RotateCcw className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PCM BUFFER SCANNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          SAMPLES: 4,410,000 (01:40.00)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE: MASTER_AUDIO.WAV</span>
              <span className="text-cyan-400 font-bold">FORWARD BUFFER MOUNTED</span>
            </div>

            {/* PCM 버퍼 메트릭 */}
            <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2 font-mono text-[9px]">
              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
                <span className="text-white/60">SAMPLE RATE & BIT DEPTH:</span>
                <span className="text-cyan-300 font-bold">44.1 kHz / 24-bit PCM</span>
              </div>
              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
                <span className="text-white/60">CHANNEL CONFIGURATION:</span>
                <span className="text-pink-300 font-bold">2 CH (INTERLEAVED STEREO)</span>
              </div>
              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
                <span className="text-white/60">BUFFER RANGE (FORWARD):</span>
                <span className="text-emerald-300 font-bold">[0 ➔ 4,409,999]</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>TIME DIRECTION: LTR (00:00 ➔ 01:40)</span>
              <span className="text-cyan-400 font-bold">READY TO INVERT</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">BUFFER STATUS: ALL FRAMES LOADED</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> BUFFER READY
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            PCM BUFFER LOADED: READY FOR 180° REVERSE INVERSION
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
 * [STEP 02] ReverseAudioViewer1: 180° 역방향 버퍼 인버터 (BUFFER INVERTER)
 */
export const ReverseAudioViewer1: React.FC<ViewerProps> = () => {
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
          <RotateCcw className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            180° SAMPLE INVERTER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          POINTER: [N-1 ➔ 0] MAPPING
        </div>
      </div>

      {/* 중앙 인버터 다이어그램 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">ALGORITHM: FFMPEG AREVERSE FILTER</span>
            <span className="text-cyan-400 font-bold">180° RE-INDEXING</span>
          </div>

          {/* 배열 반전 시각화 */}
          <div className="space-y-2 bg-slate-900/90 rounded-xl border border-white/10 p-3">
            {/* 정방향 스트림 */}
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-white/60 flex items-center gap-1">
                <ArrowRight className="w-3 h-3 text-white/50" /> FORWARD:
              </span>
              <div className="flex gap-1.5">
                {['[00:00]', '[00:25]', '[00:50]', '[01:15]', '[01:40]'].map((t, idx) => (
                  <span key={idx} className="px-1.5 py-0.5 rounded bg-slate-800 text-white/70 border border-white/5">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* 반전 변환 화살표 */}
            <div className="flex items-center justify-center gap-2 py-1 text-cyan-400 font-mono text-[10px]">
              <span className="w-12 h-px bg-cyan-500/40" />
              <RotateCcw className="w-4 h-4 animate-spin" />
              <span>180° TIME-FLIP MATRIX</span>
              <span className="w-12 h-px bg-cyan-500/40" />
            </div>

            {/* 역방향 스트림 */}
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-cyan-400 font-bold flex items-center gap-1">
                <ArrowLeft className="w-3 h-3 text-cyan-400" /> REVERSED:
              </span>
              <div className="flex gap-1.5">
                {['[01:40]', '[01:15]', '[00:50]', '[00:25]', '[00:00]'].map((t, idx) => (
                  <span key={idx} className="px-1.5 py-0.5 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-500/30 font-bold">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">STEREO PHASE: PRESERVED</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> ARRAY INVERTED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            PCM SAMPLES 180° RE-INDEXED: WAVEFORM MIRRORING READY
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
 * [STEP 03] ReverseAudioViewer2: 거울상 미러링 파형 & 역방향 룰러 (MIRRORED WAVEFORM)
 */
export const ReverseAudioViewer2: React.FC<ViewerProps> = () => {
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
          <Activity className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            MIRRORED WAVEFORM & REVERSE RULER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          RULER: 01:40 ➔ 00:00 (RTL)
        </div>
      </div>

      {/* 중앙 48-Bar 미러 파형 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">REVERSE WAVEFORM ENVELOPE</span>
            <span className="text-cyan-400 font-bold">BACKMASKING PATTERN</span>
          </div>

          {/* 파형 캔버스 (48-Bar 거울상 파형) */}
          <div className="relative w-full h-[110px] bg-slate-950/90 rounded-xl border border-white/10 p-2 flex flex-col justify-between overflow-hidden">
            {/* 상단 역방향 룰러 */}
            <div className="flex items-center justify-between text-[8px] font-mono text-cyan-400/80 border-b border-white/5 pb-1">
              <span>01:40 (START)</span>
              <span>01:15</span>
              <span>00:50 (MID)</span>
              <span>00:25</span>
              <span>00:00 (END)</span>
            </div>

            {/* 48-Bar 역방향 파형 바 */}
            <div className="flex items-center justify-between gap-1 h-[70px] px-1">
              {Array.from({ length: 36 }).map((_, i) => {
                // 거울상 미러링 높이 (오른쪽이 높고 왼쪽이 낮게 시작하는 역전 포락선)
                const height = Math.sin((i / 36) * Math.PI) * 55 + Math.cos(i * 0.8) * 15 + 15;
                const isHead = i === 10;
                return (
                  <div
                    key={i}
                    className={`flex-1 rounded-full transition-all ${
                      isHead
                        ? 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.9)] scale-y-110'
                        : i < 10
                        ? 'bg-cyan-400/90 shadow-[0_0_5px_rgba(34,211,238,0.5)]'
                        : 'bg-slate-700/60'
                    }`}
                    style={{ height: `${Math.max(8, Math.min(65, height))}px` }}
                  />
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1 text-white/70">
            <span>PLAYHEAD: REVERSE SCANNING</span>
            <span className="text-cyan-400 font-bold">TRANSIENT PRESERVED</span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            MIRRORED WAVEFORM RENDERED: BACKMASKING AUDITION READY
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
 * [STEP 04] ReverseAudioViewer3: 실시간 백스마킹 역재생 오디션 (REVERSE AUDITION)
 */
export const ReverseAudioViewer3: React.FC<ViewerProps> = () => {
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
          <Play className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            BACKMASK AUDITION MONITOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          BACKWARDS PLAYBACK: ACTIVE
        </div>
      </div>

      {/* 중앙 오디션 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">AUDITION: REAL-TIME REVERSE DSP</span>
            <span className="text-cyan-400 font-bold">RTL SWEEP PLAYHEAD</span>
          </div>

          {/* 오디션 컨트롤 모니터 */}
          <div className="space-y-2 bg-slate-900/90 rounded-xl border border-white/10 p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Disc className="w-8 h-8 text-cyan-400 animate-spin" />
                <div>
                  <span className="text-[11px] font-mono text-white font-bold block">
                    REVERSE PLAYBACK ACTIVE
                  </span>
                  <span className="text-[9px] font-mono text-white/50">
                    Sweep Direction: Right ➔ Left (RTL)
                  </span>
                </div>
              </div>
              <div className="text-right font-mono text-[11px]">
                <span className="text-cyan-400 font-bold block">-00:48.30</span>
                <span className="text-white/40 text-[9px]">REMAINING</span>
              </div>
            </div>

            {/* 실시간 텔레메트리 바 */}
            <div className="space-y-1 font-mono text-[9px]">
              <div className="flex justify-between text-white/60">
                <span>BUFFER CONSUMPTION</span>
                <span className="text-cyan-300">51.7% PLAYED</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="w-[51.7%] h-full bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">NOISE FLOOR: -84 dB (SILENT)</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> CLEAN BACKWARD SOUND
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            AUDITION VERIFIED: READY FOR HIGH-QUALITY REVERSED EXPORT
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
 * [STEP 05] ReverseAudioViewer4: 무손실 역재생 오디오 출력 (EXPORT)
 */
export const ReverseAudioViewer4: React.FC<ViewerProps> = () => {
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
          <Download className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            REVERSED MASTER EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          STATUS: 100% COMPLETE
        </div>
      </div>

      {/* 중앙 최종 렌더 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">EXPORT SPECIFICATION</span>
            <span className="text-cyan-400 font-bold">RENDER COMPLETE</span>
          </div>

          {/* 최종 결과 메트릭 */}
          <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2.5 font-mono text-[9px]">
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">PLAYBACK ORIENTATION:</span>
              <span className="text-cyan-400 font-bold">180° FULL REVERSE (RTL)</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">AUDIO CODEC & BITRATE:</span>
              <span className="text-white font-bold">320kbps MP3 / 24-bit PCM WAV</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">DURATION & FIDELITY:</span>
              <span className="text-emerald-400 font-bold">01:40.00 (PCM WAV OUTPUT)</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">FILE SIZE:</span>
              <span className="text-cyan-300 font-bold">4.2 MB (OPTIMIZED)</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">RENDER PASS: HIGH-FIDELITY</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> READY TO DOWNLOAD
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            MASTER REVERSED AUDIO EXPORTED (0 ERRORS)
          </span>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white/10 text-white/70">
          STEP 5/5
        </span>
      </div>
    </div>
  );
};

