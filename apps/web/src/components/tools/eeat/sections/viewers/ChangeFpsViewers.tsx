// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/ChangeFpsViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR change-fps
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Activity, 
  Film, 
  Layers, 
  Sparkles, 
  CheckCircle2, 
  Download, 
  Zap, 
  Sliders,
  Clock,
  Clapperboard
} from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] ChangeFpsViewer0: 입력 분석 (ANALYZE)
 */
export const ChangeFpsViewer0: React.FC<ViewerProps> = () => {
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
          <Activity className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            FPS DETECTOR & TIMECODE PARSER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono text-[10px] font-black tracking-wide">
          Source: 59.94 FPS
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-sky-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            {/* FPS 분석 매트릭스 카드 */}
            <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-black/60 border border-white/10">
              <div className="flex items-center gap-2">
                <Film className="w-4 h-4 text-sky-400" />
                <div className="flex flex-col">
                  <span className="text-[11px] font-mono font-bold text-white">INPUT NATIVE STREAM</span>
                  <span className="text-[9px] font-mono text-white/50">H.264 · 1920×1080 · 16:9</span>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 text-[10px] font-mono font-black">
                59.940 FPS
              </span>
            </div>

            {/* 프레임 버퍼 틱 시각화 */}
            <div className="p-2.5 rounded-lg bg-sky-950/40 border border-sky-500/30 flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-sky-200">FRAME CADENCE ANALYSIS</span>
                <span className="text-emerald-400 font-bold">STABLE 16.68ms DELTA</span>
              </div>
              <div className="flex items-center gap-1">
                {Array.from({ length: 20 }).map((_, idx) => (
                  <motion.div
                    key={idx}
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.2, repeat: Infinity, delay: idx * 0.05 }}
                    className="flex-1 h-3 rounded-sm bg-sky-400/80 shadow-[0_0_6px_#38bdf8]"
                  />
                ))}
              </div>
              <span className="text-[9px] font-mono text-white/50">
                GOP LENGTH: 30 FRAMES · CFR SYNCED
              </span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">TIMECODE: DROP-FRAME NTSC</span>
            <span className="text-sky-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> NATIVE FPS VERIFIED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-sky-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            원본 비디오 초당 프레임 수(FPS) 및 타임코드 인덱싱 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-sky-500/20 text-sky-300 font-mono text-[10px] font-bold border border-sky-500/30">
            59.94 FPS
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] ChangeFpsViewer1: 목표 프레임레이트 (CONFIG)
 */
export const ChangeFpsViewer1: React.FC<ViewerProps> = () => {
  const [targetFps, setTargetFps] = useState<number>(24);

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
          <Clapperboard className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            TARGET FPS PRESET SELECTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          {targetFps} FPS Target
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">CINEMATIC PRESETS</span>
              <span className="text-amber-400 font-bold">{targetFps === 24 ? 'CINEMA FEEL' : targetFps === 30 ? 'WEB STANDARD' : 'HIGH SMOOTH'}</span>
            </div>

            {/* 프리셋 버튼 그리드 */}
            <div className="grid grid-cols-4 gap-2 py-1">
              {[
                { fps: 24, label: '영화 감성', desc: '24.00 fps' },
                { fps: 30, label: '유튜브 웹', desc: '30.00 fps' },
                { fps: 60, label: '부드러움', desc: '60.00 fps' },
                { fps: 120, label: '울트라', desc: '120.0 fps' },
              ].map((p) => (
                <button
                  key={p.fps}
                  onClick={() => setTargetFps(p.fps)}
                  className={`flex flex-col items-center justify-center p-2 rounded-xl border transition-all ${
                    targetFps === p.fps
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.25)] scale-105'
                      : 'bg-black/60 border-white/10 text-white/70 hover:bg-white/10'
                  }`}
                >
                  <span className="font-mono text-[14px] font-black">{p.fps}</span>
                  <span className="text-[9px] font-semibold mt-0.5">{p.label}</span>
                </button>
              ))}
            </div>

            <div className="p-2 rounded-lg bg-black/60 border border-white/10 flex items-center justify-between text-[10px] font-mono">
              <span className="text-white/60">FRAME INTERVAL: {(1000 / targetFps).toFixed(2)}ms</span>
              <span className="text-amber-300 font-bold">READY TO RESAMPLE</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">MODE: {targetFps === 24 ? 'FILMIC 24P' : 'DIGITAL'}</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> ONE-CLICK PRESET LOCK
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Clapperboard className="w-4 h-4 text-amber-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            24fps 영화감성, 30fps 유튜브 웹, 60fps 극강 부드러움 타겟 설정 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold border border-amber-500/30">
            {targetFps} FPS
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] ChangeFpsViewer2: 모션 보간/다운샘플 (INTERPOLATE)
 */
export const ChangeFpsViewer2: React.FC<ViewerProps> = () => {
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
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            MOTION BLUR & INTERPOLATION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          Motion Blur Synth
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SHUTTER ANGLE: 180° STANDARD</span>
              <span className="text-purple-400 font-bold">SMART DOWNSAMPLE</span>
            </div>

            {/* 프레임 리샘플링 시각화 */}
            <div className="flex flex-col gap-2 bg-black/60 p-2.5 rounded-xl border border-white/10">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-white/50">INPUT: 60 FRAMES</span>
                <span className="text-sky-300">60 FPS CADENCE</span>
              </div>
              <div className="flex items-center gap-1">
                {Array.from({ length: 15 }).map((_, idx) => (
                  <div key={idx} className="flex-1 h-2 rounded-xs bg-sky-500/40" />
                ))}
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono mt-1">
                <span className="text-purple-300 font-bold">OUTPUT: 24 FRAMES WITH MOTION BLEND</span>
                <span className="text-purple-400 font-bold">NO STUTTER</span>
              </div>
              <div className="flex items-center gap-1.5">
                {Array.from({ length: 8 }).map((_, idx) => (
                  <motion.div
                    key={idx}
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: idx * 0.1 }}
                    className="flex-1 h-3 rounded-sm bg-purple-400 shadow-[0_0_8px_#c084fc]"
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>ALGORITHM: MOTION VECTOR RESAMPLING</span>
              <span className="text-emerald-400">SMOOTH MOTION</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SMOOTHNESS: CINEMATIC</span>
            <span className="text-purple-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> NATURAL MOTION BLUR RETAINED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            모션 벡터 기반 프레임 보간 및 자연스러운 모션 블러 합성 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-purple-500/20 text-purple-300 font-mono text-[10px] font-bold border border-purple-500/30">
            MOTION BLEND OK
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] ChangeFpsViewer3: GOP 키프레임 재정렬 (ENCODE)
 */
export const ChangeFpsViewer3: React.FC<ViewerProps> = () => {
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
          <Layers className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            GOP KEYFRAME RESTRUCTURER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          High-Quality Encode
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">I/P/B FRAME SEQUENCE MAPPING</span>
              <span className="text-cyan-400 font-bold">GOP SIZE: 24 (1.0s)</span>
            </div>

            {/* I, P, B 프레임 정렬 덱 */}
            <div className="flex items-center justify-between gap-1 p-2 bg-black/60 rounded-xl border border-white/10">
              <div className="flex flex-col items-center gap-1">
                <div className="w-8 h-8 rounded-lg bg-rose-500/20 border border-rose-400 text-rose-300 font-mono text-[11px] font-black flex items-center justify-center">
                  I
                </div>
                <span className="text-[8px] font-mono text-white/50">KEY</span>
              </div>

              {Array.from({ length: 5 }).map((_, idx) => (
                <div key={idx} className="flex flex-col items-center gap-1">
                  <div className="w-7 h-8 rounded-lg bg-sky-500/20 border border-sky-400 text-sky-300 font-mono text-[10px] font-bold flex items-center justify-center">
                    {idx % 2 === 0 ? 'P' : 'B'}
                  </div>
                  <span className="text-[8px] font-mono text-white/40">{`#${idx + 1}`}</span>
                </div>
              ))}

              <div className="flex flex-col items-center gap-1">
                <div className="w-8 h-8 rounded-lg bg-rose-500/20 border border-rose-400 text-rose-300 font-mono text-[11px] font-black flex items-center justify-center">
                  I
                </div>
                <span className="text-[8px] font-mono text-white/50">KEY</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>BITSTREAM: H.264 HIGH PROFILE @ L4.1</span>
              <span className="text-emerald-400">SEEKABLE: READY</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">WIDELY COMPATIBLE</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> CLEAN GOP RESTRUCTURING
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            모든 스마트폰 및 브라우저 호환 I/P/B 프레임 시퀀스 재구성 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-300 font-mono text-[10px] font-bold border border-cyan-500/30">
            GOP LOCKED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] ChangeFpsViewer4: 완성 비디오 저장 (EXPORT)
 */
export const ChangeFpsViewer4: React.FC<ViewerProps> = () => {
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
            FPS CONVERSION COMPLETED
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          Instant Save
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
                CINEMATIC_24FPS_MASTER.MP4
              </span>
              <span className="text-[10px] font-mono text-emerald-400 mt-0.5">
                24.00 FPS · 1080p · MOTION BLUR SYNTH
              </span>
            </div>

            <div className="flex items-center gap-2 mt-1">
              <span className="px-2 py-0.5 rounded bg-white/10 text-white/80 font-mono text-[9px] border border-white/10">
                AUDIO SYNCED
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[9px] border border-emerald-500/40">
                SMOOTH PLAYBACK
              </span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">EXPORT LATENCY: 0.08s</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> READY FOR YOUTUBE & SNS
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            목표 프레임레이트로 완성된 고화질 비디오 즉각 다운로드 완결
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold border border-emerald-500/30">
            READY
          </span>
        </div>
      </div>
    </div>
  );
};

