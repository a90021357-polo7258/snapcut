// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/VideoSpeedViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR video-speed
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Gauge, 
  FastForward, 
  Rewind, 
  Film, 
  Activity, 
  CheckCircle2, 
  Download, 
  Sparkles,
  Layers,
  Music,
  Zap,
  Sliders
} from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] VideoSpeedViewer0: 타임스탬프 재매핑 (PTS REMAP)
 */
export const VideoSpeedViewer0: React.FC<ViewerProps> = () => {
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
          <Gauge className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PTS TIMESTAMP REMAPPER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          PTS Sync
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            {/* 밀리초 PTS 재계산 타임라인 */}
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">FRAME PTS DELTA: 0.50x RATE</span>
              <span className="text-amber-400 font-bold">INTERVAL: 33.3ms ➔ 16.6ms</span>
            </div>

            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex flex-col justify-between overflow-hidden">
              <div className="flex items-center justify-between text-[9px] font-mono text-white/40 border-b border-white/10 pb-1">
                <span>00:00.000</span>
                <span>00:01.500</span>
                <span>00:03.000 (SCALED)</span>
              </div>

              {/* 프레임 마커 스트립 */}
              <div className="relative flex items-center justify-between px-1">
                {Array.from({ length: 12 }).map((_, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-1">
                    <div className="w-1.5 h-6 rounded-sm bg-amber-400/80 shadow-[0_0_8px_rgba(245,158,11,0.5)]" />
                    <span className="text-[7px] font-mono text-white/50">{`F${idx * 5}`}</span>
                  </div>
                ))}

                {/* 실시간 타임스탬프 스캐너 바 */}
                <motion.div
                  animate={{ left: ['0%', '100%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="absolute top-0 bottom-0 w-0.5 bg-rose-400 shadow-[0_0_10px_#fb7185]"
                />
              </div>

              <div className="flex items-center justify-between text-[9px] font-mono text-amber-300">
                <span>TIMEBASE: 1/90000</span>
                <span>PTS SYNC: ACTIVE</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/60">
              <span>RATE RANGE: 0.25x ~ 16.0x</span>
              <span className="text-emerald-400 font-bold">PTS SYNC LOCKED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">CLOCK SYNC: LOCKED</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> PRECISION PTS RECALCULATION
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Gauge className="w-4 h-4 text-amber-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            프레임 타임스탬프(PTS) 재매핑 및 오디오·비디오 싱크 정렬
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold border border-amber-500/30">
            PTS SYNC
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] VideoSpeedViewer1: 프레임 블렌딩 보간 (INTERPOLATE)
 */
export const VideoSpeedViewer1: React.FC<ViewerProps> = () => {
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
          <Layers className="w-3.5 h-3.5 text-sky-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            60 FPS MOTION BLEND INTERPOLATION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono text-[10px] font-black tracking-wide">
          60 FPS Smooth
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-sky-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">0.25x SLOW MOTION BLENDING</span>
              <span className="text-sky-400 font-bold">ANTI-STUTTER: ACTIVE</span>
            </div>

            {/* 프레임 보간 시각화: Frame A + Interpolated B + Frame C */}
            <div className="flex items-center justify-center gap-2 py-2">
              <div className="w-20 h-16 rounded border border-white/20 bg-slate-800 flex flex-col items-center justify-center text-[10px] font-mono">
                <span className="text-white/50">FRAME 01</span>
                <span className="text-sky-300 font-bold">ORIG FRAME</span>
              </div>

              <div className="flex flex-col items-center">
                <Sparkles className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '3s' }} />
                <span className="text-[8px] font-mono text-amber-300">BLEND</span>
              </div>

              <div className="w-24 h-18 rounded-lg border-2 border-sky-400 bg-sky-950/60 flex flex-col items-center justify-center text-[10px] font-mono shadow-[0_0_20px_rgba(56,189,248,0.3)]">
                <span className="text-sky-200">INTERPOLATED</span>
                <span className="text-sky-300 font-black">60 FPS SYNTH</span>
              </div>

              <div className="flex flex-col items-center">
                <Sparkles className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '3s' }} />
                <span className="text-[8px] font-mono text-amber-300">BLEND</span>
              </div>

              <div className="w-20 h-16 rounded border border-white/20 bg-slate-800 flex flex-col items-center justify-center text-[10px] font-mono">
                <span className="text-white/50">FRAME 02</span>
                <span className="text-sky-300 font-bold">ORIG FRAME</span>
              </div>
            </div>

            <div className="p-2 rounded bg-sky-950/40 border border-sky-500/20 flex items-center justify-between text-[10px] font-mono text-sky-200">
              <span>JUDDER REDUCTION: -94.2%</span>
              <span>SMOOTHNESS: CINEMATIC</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">FRAME SYNC: STEADY</span>
            <span className="text-sky-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> INTELLIGENT FRAME BLENDING
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-sky-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            슬로우 모션 끊김을 줄이는 60fps 모션 블렌딩 적용
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-sky-500/20 text-sky-300 font-mono text-[10px] font-bold border border-sky-500/30">
            60 FPS SMOOTH
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] VideoSpeedViewer2: 사운드 타임스트레치 (PITCH LOCK)
 */
export const VideoSpeedViewer2: React.FC<ViewerProps> = () => {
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
          <Music className="w-3.5 h-3.5 text-purple-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            WSOLA PITCH-PRESERVED STRETCH
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          Pitch Retained
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">AUDIO TIMESTRETCH: 2.0x SPEED</span>
              <span className="text-purple-400 font-bold">PITCH SHIFT: 0.00 SEMITONES</span>
            </div>

            {/* 오디오 파형 비교 그래픽 (헬륨 변조 방지) */}
            <div className="flex flex-col gap-2 bg-black/60 p-2.5 rounded-xl border border-white/10">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-rose-400">일반 가속: 헬륨가스 다람쥐 음성 변조 (+12st)</span>
                <span className="text-rose-500 font-bold">CHIPMUNK FX (BAD)</span>
              </div>
              <div className="h-4 w-full bg-slate-800 rounded flex items-center px-1">
                <div className="h-2 w-full bg-gradient-to-r from-rose-500/40 to-rose-400 rounded-sm opacity-60" />
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono mt-1">
                <span className="text-emerald-400 font-bold">WSOLA 알고리즘: 원음 피치 유지</span>
                <span className="text-emerald-400 font-bold">ORIGINAL TONE (LOCKED)</span>
              </div>
              <div className="h-5 w-full bg-emerald-950/60 border border-emerald-500/40 rounded flex items-center px-1">
                <div className="h-3 w-full bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-300 rounded-sm shadow-[0_0_10px_#10b981]" />
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>ALGORITHM: WSOLA (Waveform Similarity Overlap-Add)</span>
              <span className="text-purple-300">NATURAL VOICE</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">PHASE DRIFT: &lt; 0.01%</span>
            <span className="text-purple-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> PITCH DISTORTION REDUCED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Music className="w-4 h-4 text-purple-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            속도를 2배로 올려도 음성 변조를 줄이는 원음 피치(WSOLA) 유지
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-purple-500/20 text-purple-300 font-mono text-[10px] font-bold border border-purple-500/30">
            PITCH LOCKED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] VideoSpeedViewer3: 실시간 A/B 프리뷰 (PREVIEW)
 */
export const VideoSpeedViewer3: React.FC<ViewerProps> = () => {
  const [speed, setSpeed] = useState<number>(2.0);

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
          <Sliders className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            REAL-TIME RATE CONTROLLER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          Live Scrub
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">WEBCODECS LIVE PLAYBACK</span>
              <span className="text-cyan-400 font-bold">{speed.toFixed(2)}x ACTIVE</span>
            </div>

            {/* 속도 선택 프리셋 탭 */}
            <div className="flex items-center justify-center gap-2 py-1">
              {[0.5, 0.75, 1.0, 1.25, 1.5, 2.0, 4.0].map((s) => (
                <button
                  key={s}
                  onClick={() => setSpeed(s)}
                  className={`px-2.5 py-1.5 rounded-lg text-[10px] font-mono font-bold transition-all ${
                    speed === s
                      ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/30 scale-105'
                      : 'bg-black/60 text-white/70 hover:bg-white/10 border border-white/15'
                  }`}
                >
                  {s}x
                </button>
              ))}
            </div>

            {/* 재생 인디케이터 게이지 */}
            <div className="p-2.5 rounded-lg bg-black/60 border border-white/10 flex items-center justify-between text-[10px] font-mono">
              <div className="flex items-center gap-2">
                <FastForward className="w-4 h-4 text-cyan-400" />
                <span className="text-white">PREVIEW LATENCY: 0.001s</span>
              </div>
              <span className="text-cyan-300 font-bold">HARDWARE ACCELERATED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SLIDER PREVIEW: SMOOTH</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> INSTANT VISUAL SCRUB
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            하드웨어 가속 실시간 비디오 렌더러 무지연 배속 모니터링 완결
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-300 font-mono text-[10px] font-bold border border-cyan-500/30">
            {speed}x READY
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] VideoSpeedViewer4: 무손실 MP4 패킹 (EXPORT)
 */
export const VideoSpeedViewer4: React.FC<ViewerProps> = () => {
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
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            RETIMED VIDEO EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          Direct Export
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 flex flex-col items-center justify-center gap-2 p-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.3)]">
              <Download className="w-6 h-6 animate-bounce" />
            </div>

            <div className="flex flex-col items-center text-center">
              <span className="text-[13px] font-bold text-white">
                SPEED_RETIMED_4K.MP4
              </span>
              <span className="text-[10px] font-mono text-emerald-400 mt-0.5">
                2.0x HYPERLAPSE · PITCH LOCKED · 60 FPS
              </span>
            </div>

            <div className="flex items-center gap-2 mt-1">
              <span className="px-2 py-0.5 rounded bg-white/10 text-white/80 font-mono text-[9px] border border-white/10">
                0% QUALITY LOSS
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[9px] border border-emerald-500/40">
                PTS COMPLIANT
              </span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">PACKING SPEED: 0.08s</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> DIRECT CONTAINER MUXING
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            화질 저하 없는 4K 초고화질 무재인코딩 패킷 익스포트 및 다운로드 완결
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold border border-emerald-500/30">
            EXPORT READY
          </span>
        </div>
      </div>
    </div>
  );
};

