// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/StabilizeVideoViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR stabilize-video
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Activity, 
  Crosshair, 
  Sliders, 
  SplitSquareVertical, 
  Download, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles,
  Zap,
  TrendingDown,
  RefreshCw,
  Compass
} from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] StabilizeVideoViewer0: 비디오 모션 벡터 스캔 (SCAN)
 */
export const StabilizeVideoViewer0: React.FC<ViewerProps> = () => {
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
          <Activity className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            VIDSTAB 2-PASS SCANNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          6-AXIS GYRO DETECTION
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE: ACTION_CAM_4K.MP4</span>
              <span className="text-amber-400 font-bold">1,820 FRAMES SCANNED</span>
            </div>

            {/* 자이로 모션 벡터 그리드 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 overflow-hidden flex items-center justify-center">
              {/* 그리드 라인 */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:16px_16px]" />

              {/* 모션 벡터 트래킹 포인트들 */}
              <div className="relative w-full h-full flex items-center justify-center">
                <div className="absolute top-2 left-6 flex items-center gap-1">
                  <Crosshair className="w-3.5 h-3.5 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
                  <span className="text-[8px] font-mono text-amber-300">TRK_01 (+3.4px)</span>
                </div>
                <div className="absolute bottom-2 right-8 flex items-center gap-1">
                  <Crosshair className="w-3.5 h-3.5 text-rose-400 animate-ping" style={{ animationDuration: '2s' }} />
                  <span className="text-[8px] font-mono text-rose-300">TRK_08 (ROLL: 4.2°)</span>
                </div>
                <div className="absolute top-4 right-12 flex items-center gap-1">
                  <Crosshair className="w-3 h-3 text-cyan-400" />
                  <span className="text-[8px] font-mono text-cyan-300">TRK_14 (-2.1px)</span>
                </div>
                <div className="w-24 h-12 rounded border border-dashed border-amber-400/60 bg-amber-500/10 flex flex-col items-center justify-center">
                  <Compass className="w-4 h-4 text-amber-300 animate-pulse" />
                  <span className="text-[8px] font-mono text-white/90 mt-0.5">HORIZON DRIFT</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-ping" />
                SHAKE RMS: 12.6px (HIGH JITTER)
              </span>
              <span className="text-amber-400">PASS 1/2 COMPLETE</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">ANALYSIS: 320 TRANSFORMS LOGGED</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> GYRO MATRIX READY
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            MOTION VECTORS PARSED: 2-PASS VIDSTAB INITIALIZED
          </span>
        </div>
        <span className="font-mono text-[10px] text-amber-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 02] StabilizeVideoViewer1: 6축 자이로 모션 트래킹 (TRACK)
 */
export const StabilizeVideoViewer1: React.FC<ViewerProps> = () => {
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
          <Crosshair className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            TRAJECTORY TRACER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          PITCH / YAW / ROLL
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">TRACKING: 6-DOF CAMERA PATH</span>
              <span className="text-cyan-400 font-bold">ACCURACY: ULTRA (15)</span>
            </div>

            {/* 흔들림 vs 보정 궤적 비교 그래프 */}
            <div className="relative h-20 bg-black/70 rounded-xl border border-white/10 p-2.5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[9px] font-mono">
                <span className="text-rose-400 flex items-center gap-1">
                  <span className="w-2 h-0.5 bg-rose-400" /> RAW JITTER (+18px / -14px)
                </span>
                <span className="text-emerald-400 flex items-center gap-1">
                  <span className="w-2 h-0.5 bg-emerald-400" /> FILTERED SMOOTH PATH
                </span>
              </div>

              {/* 시각적 파형 라인 */}
              <div className="relative h-9 flex items-center justify-center overflow-hidden">
                <svg className="w-full h-8 overflow-visible" viewBox="0 0 280 32">
                  {/* 날것의 흔들림 빨간 라인 */}
                  <path
                    d="M 0,16 Q 20,4 40,28 T 80,6 T 120,26 T 160,8 T 200,24 T 240,5 T 280,16"
                    fill="none"
                    stroke="#f43f5e"
                    strokeWidth="1.5"
                    strokeOpacity="0.8"
                  />
                  {/* 부드러운 스무딩 초록 라인 */}
                  <path
                    d="M 0,16 Q 70,14 140,16 T 280,16"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2.5"
                  />
                </svg>
              </div>

              <div className="flex items-center justify-between text-[8px] font-mono text-white/50">
                <span>ROLL ROTATION: ±5.4°</span>
                <span>HORIZONTAL DRIFT: 3.2mm</span>
                <span>Z-AXIS SHUTTER: COMPENSATED</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>ALGORITHM: L1 OPTIMIZED</span>
              <span className="text-cyan-400">SMOOTH GAUSSIAN KERNEL</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SHAKINESS INDEX: 8.4/10</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> TRAJECTORY SMOOTHED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            CAMERA SHAKE PROFILE MAP CONSTRUCTED
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 03] StabilizeVideoViewer2: 짐벌 안정화 강도 제어 (STABILIZE)
 */
export const StabilizeVideoViewer2: React.FC<ViewerProps> = () => {
  const [smoothValue, setSmoothValue] = useState(30);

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
          <Sliders className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            STABILIZER CONTROLLER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          SMOOTH RADIUS: {smoothValue}F
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">PARAM: VIDSTABTRANSFORM PASS 2</span>
              <span className="text-emerald-400 font-bold">VIBRATION DAMPENING: -89.4%</span>
            </div>

            {/* 스무딩 슬라이더 및 크롭 마진 카드 */}
            <div className="space-y-2 bg-black/60 rounded-xl border border-white/10 p-2.5">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-white/80">SMOOTHING BUFFER:</span>
                <span className="text-emerald-300 font-bold">{smoothValue} FRAMES (GIMBAL EMULATION)</span>
              </div>
              <input
                type="range"
                min="5"
                max="60"
                value={smoothValue}
                onChange={(e) => setSmoothValue(Number(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />

              <div className="grid grid-cols-2 gap-2 pt-1 text-[9px] font-mono">
                <div className="rounded bg-slate-800/80 p-1.5 border border-white/5 flex items-center justify-between">
                  <span className="text-white/50">ZOOM/CROP:</span>
                  <span className="text-amber-300 font-bold">OPT-CROP 1.04x</span>
                </div>
                <div className="rounded bg-slate-800/80 p-1.5 border border-white/5 flex items-center justify-between">
                  <span className="text-white/50">BORDER FILL:</span>
                  <span className="text-emerald-300 font-bold">REFLECT/REPLICATE</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span className="flex items-center gap-1 text-emerald-400 font-bold">
                <TrendingDown className="w-3 h-3" /> JITTER ELIMINATION: 92%
              </span>
              <span className="text-white/60">TRIPOD LOCK: DISABLED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">INTERPOLATION: BICUBIC SPLINE</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> STEADICAM READY
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            SMOOTHING COEFFICIENT APPLIED (CINEMATIC GLIDE)
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 04] StabilizeVideoViewer3: 실시간 전후 분할 비교 (COMPARE)
 */
export const StabilizeVideoViewer3: React.FC<ViewerProps> = () => {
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
          <SplitSquareVertical className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SPLIT A/B COMPARATOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          BEFORE vs AFTER PREVIEW
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-2.5 flex flex-col justify-between">
            {/* 좌우 A/B 분할 뷰포트 */}
            <div className="relative h-28 rounded-lg overflow-hidden border border-white/15 flex">
              {/* 왼쪽: Raw Shaky */}
              <div className="w-1/2 h-full bg-rose-950/40 relative flex flex-col justify-between p-2 border-r-2 border-cyan-400">
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
                  <span className="text-[9px] font-mono font-bold text-rose-300">RAW HANDHELD</span>
                </div>
                <div className="space-y-0.5 text-[8px] font-mono text-rose-200/80">
                  <p>SHAKE: SEVERE</p>
                  <p>DRIFT: ±16.4px</p>
                </div>
                <span className="text-[8px] font-mono text-rose-400/60 uppercase">ORIGINAL JITTER</span>
              </div>

              {/* 오른쪽: Vidstab Stabilized */}
              <div className="w-1/2 h-full bg-emerald-950/40 relative flex flex-col justify-between p-2">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-mono font-bold text-emerald-300 flex items-center gap-1">
                    <CheckCircle2 className="w-2.5 h-2.5" /> STABILIZED
                  </span>
                  <span className="px-1 rounded bg-emerald-500/30 text-emerald-200 text-[7px] font-mono font-bold">
                    -91% JITTER
                  </span>
                </div>
                <div className="space-y-0.5 text-[8px] font-mono text-emerald-200/80">
                  <p>HORIZON: LOCKED</p>
                  <p>DRIFT: &lt; 0.3px</p>
                </div>
                <span className="text-[8px] font-mono text-emerald-400/80 uppercase">SMOOTH CINEMATIC</span>
              </div>

              {/* 중앙 분할 핸들 배지 */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded-full bg-cyan-400 text-black font-mono text-[7px] font-black shadow-lg">
                SPLIT
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50 pt-1">
              <span>SYNC: FRAME-ACCURATE</span>
              <span className="text-cyan-400 font-bold">STABLE FRAME FLOW</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">METRIC: SSIM 0.985 / PSNR 42dB</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> STABILIZATION CHECKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            A/B HARDWARE COMPARISON VERIFIED: SMOOTH HORIZON LOCK
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 05] StabilizeVideoViewer4: 무손실 안정화 비디오 저장 (EXPORT)
 */
export const StabilizeVideoViewer4: React.FC<ViewerProps> = () => {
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
            STABILIZED RENDER COMPLETE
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
              <span className="text-white/60">TARGET: STABILIZED_ACTION_4K.MP4</span>
              <span className="text-emerald-400 font-bold">100% COMPLETE</span>
            </div>

            {/* 다운로드 카드 및 세부 스펙 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2.5 flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-mono font-bold text-white">4K ULTRA HD STABILIZED</span>
                </div>
                <p className="text-[10px] font-mono text-emerald-300">
                  SHAKE REDUCED • HIGH QUALITY CRF 18
                </p>
                <p className="text-[9px] font-mono text-white/50">
                  FILE SIZE: 84.2 MB • BORDER REPLICATED
                </p>
              </div>

              <div className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-black font-mono font-black text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-500/20 hover:scale-105 transition-transform cursor-pointer">
                <Download className="w-3.5 h-3.5 text-black" />
                <span>SAVE MP4</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>HARDWARE ACCELERATION: ACTIVE</span>
              <span className="text-emerald-400 font-bold">NO WATERMARK</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">ENCODER: H.264 / AAC 320kbps</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> STABILIZED EXPORT
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-xs font-mono font-medium text-white/90">
            CINEMATIC STABILIZATION EXPORT READY: DIRECT DOWNLOAD
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

