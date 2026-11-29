// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/TrimAudioViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR trim-audio
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Scissors, 
  Play, 
  Pause, 
  Volume2, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  Sliders,
  Layers,
  Zap,
  Repeat
} from 'lucide-react';
import { SnapCutAudioMotionBackground } from './SnapCutAudioMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] TrimAudioViewer0: 오디오 PCM 파형 디코딩 (SCAN)
 */
export const TrimAudioViewer0: React.FC<ViewerProps> = () => {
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
          <Volume2 className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PCM WAVEFORM DECODER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          96kHz 24-BIT STEREO
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE: MASTER_TRACK.WAV</span>
              <span className="text-amber-400 font-bold">DURATION: 03m 45s</span>
            </div>

            {/* 48-Bar 정밀 파형 캔버스 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex items-center justify-between gap-0.5 overflow-hidden">
              {Array.from({ length: 48 }).map((_, idx) => {
                const heightPercent = 15 + Math.sin(idx * 0.3) * 35 + Math.cos(idx * 0.7) * 25;
                return (
                  <div
                    key={idx}
                    className="flex-1 bg-gradient-to-t from-amber-500 to-amber-300 rounded-full"
                    style={{
                      height: `${Math.max(10, Math.min(100, heightPercent))}%`,
                    }}
                  />
                );
              })}
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>PEAK: -0.8 dBFS</span>
              <span className="text-emerald-400 font-bold">HTTPS ENCRYPTED STREAM BUFFER</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">AUDIO TRIM BUFFER READY</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> STREAM UNPACKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            AUDIO BUFFER DECODED: READY FOR IN/OUT TRIM SELECTION
          </span>
        </div>
        <span className="font-mono text-[10px] text-amber-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 02] TrimAudioViewer1: 듀얼 인/아웃 슬라이더 핸들 (RANGE)
 */
export const TrimAudioViewer1: React.FC<ViewerProps> = () => {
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
          <Scissors className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            DUAL IN/OUT TRIM HANDLES
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          [00:15.200 ➔ 01:45.800]
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SELECTED LENGTH: 01m 30s 600ms</span>
              <span className="text-emerald-400 font-bold">PRECISION: ±1 SAMPLE</span>
            </div>

            {/* 인/아웃 핸들이 걸린 파형 타임라인 */}
            <div className="relative h-20 bg-black/70 rounded-xl border border-white/10 p-2 flex items-center justify-between gap-0.5 overflow-hidden">
              {/* 왼쪽 버려질 구간 (딤 처리) */}
              <div className="absolute left-0 top-0 bottom-0 w-[15%] bg-black/70 z-10 border-r-2 border-emerald-400">
                <span className="text-[7px] font-mono text-white/40 p-1 block">TRIM</span>
              </div>

              {/* 오른쪽 버려질 구간 (딤 처리) */}
              <div className="absolute right-0 top-0 bottom-0 w-[25%] bg-black/70 z-10 border-l-2 border-emerald-400">
                <span className="text-[7px] font-mono text-white/40 p-1 block text-right">TRIM</span>
              </div>

              {/* 48-Bar 파형 */}
              {Array.from({ length: 48 }).map((_, idx) => {
                const isSelected = idx >= 7 && idx <= 36;
                const heightPercent = 20 + Math.sin(idx * 0.4) * 35 + Math.cos(idx * 0.8) * 20;
                return (
                  <div
                    key={idx}
                    className={`flex-1 rounded-full transition-all ${
                      isSelected
                        ? 'bg-gradient-to-t from-emerald-500 to-teal-300'
                        : 'bg-slate-700/40'
                    }`}
                    style={{
                      height: `${Math.max(12, Math.min(100, heightPercent))}%`,
                    }}
                  />
                );
              })}
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span className="text-emerald-300 font-bold">IN: 00:15.200</span>
              <span className="text-emerald-300 font-bold">OUT: 01:45.800</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SELECTION BOUNDARIES</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> RANGE LOCKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            SAMPLE-ACCURATE MARKERS BOUND TO AUDIO TIME-SERIES
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 03] TrimAudioViewer2: 로즈 다이아몬드 재생 헤드 & 크로스페이드 (PLAYHEAD)
 */
export const TrimAudioViewer2: React.FC<ViewerProps> = () => {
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
          <Clock className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ROSE DIAMOND PLAYHEAD
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          POS: 00:42.500 (ACTIVE)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">CROSSFADE: 5ms DE-CLICKER</span>
              <span className="text-cyan-400 font-bold">SMOOTH EDGE FADE</span>
            </div>

            {/* 다이아몬드 재생 헤드가 있는 파형 */}
            <div className="relative h-20 bg-black/70 rounded-xl border border-white/10 p-2 flex items-center justify-between gap-0.5 overflow-hidden">
              {/* 로즈 다이아몬드 재생 헤드 */}
              <div className="absolute left-[45%] top-0 bottom-0 w-0.5 bg-rose-400 z-20 shadow-[0_0_8px_#fb7185]">
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-rose-500 border border-white" />
              </div>

              {Array.from({ length: 48 }).map((_, idx) => {
                const heightPercent = 25 + Math.sin(idx * 0.45) * 30 + Math.cos(idx * 0.6) * 20;
                return (
                  <div
                    key={idx}
                    className="flex-1 rounded-full bg-gradient-to-t from-cyan-500 to-teal-300"
                    style={{
                      height: `${Math.max(12, Math.min(100, heightPercent))}%`,
                    }}
                  />
                );
              })}
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>ZERO CROSSING DETECTION: ON</span>
              <span className="text-cyan-400 font-bold">SMOOTH TRANSITION</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">HEAD ALIGNMENT: FRAME-LOCKED</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> AUDIO SCRUBBING READY
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            DIAMOND PLAYHEAD ENGAGED: SCRUBBING WITH MICRO-CROSSFADE
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 04] TrimAudioViewer3: 실시간 오디션 루프 청취 (AUDITION)
 */
export const TrimAudioViewer3: React.FC<ViewerProps> = () => {
  const [isPlaying, setIsPlaying] = useState(true);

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
          <Repeat className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SELECTION LOOP AUDITION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          REAL-TIME PLAYBACK
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">AUDITION BUFFER: 01:30.600</span>
              <span className="text-amber-400 font-bold">LOOPING ACTIVE</span>
            </div>

            {/* 청취 재생 컨트롤러 카드 */}
            <div className="space-y-2 bg-black/60 rounded-xl border border-white/10 p-2.5">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 text-black font-mono font-bold text-xs shadow-md hover:bg-amber-400 transition-colors"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isPlaying ? 'PAUSE AUDITION' : 'PLAY LOOP'}</span>
                </button>

                <div className="text-right font-mono text-[9px]">
                  <span className="text-amber-300 font-bold block">00:42.500 / 01:30.600</span>
                  <span className="text-white/40">LOOP SEAMLESS</span>
                </div>
              </div>

              {/* 동적 이퀄라이저 바 */}
              <div className="h-6 bg-slate-950 rounded flex items-center justify-between px-2 gap-1 border border-white/5">
                {Array.from({ length: 24 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-amber-400/80 rounded-full animate-pulse"
                    style={{
                      height: `${20 + (i % 6) * 15}%`,
                      animationDelay: `${i * 0.04}s`,
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>PREVIEW: WEB AUDIO API</span>
              <span className="text-amber-400 font-bold">VERIFIED CUT</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">AUDITION CONFIRMED</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> READY FOR SLICE
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            AUDITION LOOP VERIFIED: READY FOR AUDIO EXPORT
          </span>
        </div>
        <span className="font-mono text-[10px] text-amber-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 05] TrimAudioViewer4: 무손실 잘라내기 완료 음원 다운로드 (EXPORT)
 */
export const TrimAudioViewer4: React.FC<ViewerProps> = () => {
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
            TRIMMED AUDIO READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          DIRECT TRIM
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">TARGET: TRIMMED_AUDIO_MASTER.MP3</span>
              <span className="text-emerald-400 font-bold">100% COMPLETE</span>
            </div>

            {/* 다운로드 카드 및 세부 스펙 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2.5 flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <Scissors className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-mono font-bold text-white">TRIMMED AUDIO CLIP</span>
                </div>
                <p className="text-[10px] font-mono text-emerald-300">
                  DURATION: 01:30.600 • 320kbps MP3 • ID3 INTACT
                </p>
                <p className="text-[9px] font-mono text-white/50">
                  FILE SIZE: 3.6 MB • FFMPEG SLICE
                </p>
              </div>

              <div className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-black font-mono font-black text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-500/20 hover:scale-105 transition-transform cursor-pointer">
                <Download className="w-3.5 h-3.5 text-black" />
                <span>SAVE AUDIO</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>HARDWARE ACCELERATION: ACTIVE</span>
              <span className="text-emerald-400 font-bold">DIRECT STREAM COPY</span>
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
            AUDIO SLICE COMPLETED: DIRECT DOWNLOAD READY
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

