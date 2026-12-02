// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/ImagesToVideoViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR images-to-video
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Images, 
  Gauge, 
  MoveHorizontal, 
  Film, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  Sliders,
  Layers,
  Zap,
  Play
} from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] ImagesToVideoViewer0: 사진 시퀀스 일괄 마운트 (MOUNT)
 */
export const ImagesToVideoViewer0: React.FC<ViewerProps> = () => {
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
          <Images className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            IMAGE SEQUENCE INGESTION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          60 STILL FRAMES LOADED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE: DSC_0001.JPG ~ DSC_0060.JPG</span>
              <span className="text-amber-400 font-bold">4K RESOLUTION (3840x2160)</span>
            </div>

            {/* 필름스트립 시퀀스 썸네일 그리드 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex items-center justify-between gap-1.5 overflow-hidden">
              {[1, 15, 30, 45, 60].map((num, idx) => (
                <div
                  key={idx}
                  className="relative flex-1 h-full rounded-lg bg-slate-800 border border-white/10 flex flex-col justify-between p-1.5 group-hover:border-amber-400/50 transition-colors"
                >
                  <div className="flex items-center justify-between text-[8px] font-mono text-white/50">
                    <span>#{num}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400/80" />
                  </div>
                  <div className="w-full h-7 bg-slate-950/60 rounded flex items-center justify-center">
                    <Images className="w-3.5 h-3.5 text-amber-300/80" />
                  </div>
                  <span className="text-[7px] font-mono text-amber-300 truncate text-center">
                    {(num * 0.05).toFixed(2)}s
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>COLOR SPACE: sRGB (8-BIT RGB)</span>
              <span className="text-emerald-400 font-bold">DIMENSION UNIFORMITY 100%</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">DEMUXER: IMAGE2 CONTINUOUS</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> 60 FRAMES SERIALIZED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            SEQUENCE BUFFER SECURED: READY FOR FPS ENCODING
          </span>
        </div>
        <span className="font-mono text-[10px] text-amber-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 02] ImagesToVideoViewer1: 프레임 레이트 및 재생 시간 제어 (RATE)
 */
export const ImagesToVideoViewer1: React.FC<ViewerProps> = () => {
  const [fps, setFps] = useState(24);
  const totalDuration = (60 / fps).toFixed(2);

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
          <Gauge className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            FPS & DURATION ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          {fps} FPS ➔ {totalDuration}s DURATION
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SPEED PRESETS: TIMELAPSE</span>
              <span className="text-cyan-400 font-bold">{fps} FRAMES / SECOND</span>
            </div>

            {/* FPS 프리셋 버튼 및 슬라이더 */}
            <div className="space-y-2 bg-black/60 rounded-xl border border-white/10 p-2.5">
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { label: '1 FPS (Slide)', val: 1 },
                  { label: '12 FPS (Clay)', val: 12 },
                  { label: '24 FPS (Film)', val: 24 },
                  { label: '60 FPS (Hyper)', val: 60 },
                ].map((item) => (
                  <button
                    key={item.val}
                    type="button"
                    onClick={() => setFps(item.val)}
                    className={`p-1.5 rounded-lg border font-mono text-[8px] font-bold text-center transition-all ${
                      fps === item.val
                        ? 'border-cyan-400 bg-cyan-500/20 text-cyan-300 shadow-sm shadow-cyan-500/30'
                        : 'border-white/10 bg-slate-800/60 text-white/60 hover:border-white/20'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 pt-1 text-[9px] font-mono">
                <span className="text-white/60">FINE TUNE:</span>
                <input
                  type="range"
                  min="1"
                  max="60"
                  value={fps}
                  onChange={(e) => setFps(Number(e.target.value))}
                  className="flex-1 accent-cyan-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                />
                <span className="text-cyan-300 font-bold w-12 text-right">{fps} FPS</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>TIME DELTA: {(1000 / fps).toFixed(1)}ms / FRAME</span>
              <span className="text-cyan-400 font-bold">FRAME DROP: 0%</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">PTS FORMULA: N / {fps} * TB</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> DURATION SYNCHRONIZED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            FRAME INTERVAL LOCKED: {totalDuration}s CONTINUOUS TIMELINE
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 03] ImagesToVideoViewer2: 켄 번스(Ken Burns) 모션 다이내믹스 (MOTION)
 */
export const ImagesToVideoViewer2: React.FC<ViewerProps> = () => {
  const [motionType, setMotionType] = useState<'static' | 'zoomin' | 'pan'>('zoomin');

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
          <MoveHorizontal className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            KEN BURNS MOTION ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          {motionType === 'zoomin' ? 'SMOOTH ZOOM-IN (1.15x)' : motionType === 'pan' ? 'SLOW HORIZONTAL PAN' : 'STATIC TIME-SERIES'}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">CINEMATIC DYNAMICS: CAMERA DRIFT</span>
              <span className="text-emerald-400 font-bold">EASING: EXPO.OUT</span>
            </div>

            {/* 모션 선택기 UI */}
            <div className="space-y-2 bg-black/60 rounded-xl border border-white/10 p-2.5">
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => setMotionType('static')}
                  className={`p-1.5 rounded-lg border font-mono text-[8px] font-bold text-center transition-all ${
                    motionType === 'static'
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                      : 'border-white/10 bg-slate-800/60 text-white/60 hover:border-white/20'
                  }`}
                >
                  STATIC (No Zoom)
                </button>
                <button
                  type="button"
                  onClick={() => setMotionType('zoomin')}
                  className={`p-1.5 rounded-lg border font-mono text-[8px] font-bold text-center transition-all ${
                    motionType === 'zoomin'
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                      : 'border-white/10 bg-slate-800/60 text-white/60 hover:border-white/20'
                  }`}
                >
                  ZOOM-IN (1.0x ➔ 1.15x)
                </button>
                <button
                  type="button"
                  onClick={() => setMotionType('pan')}
                  className={`p-1.5 rounded-lg border font-mono text-[8px] font-bold text-center transition-all ${
                    motionType === 'pan'
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                      : 'border-white/10 bg-slate-800/60 text-white/60 hover:border-white/20'
                  }`}
                >
                  PAN (Left ➔ Right)
                </button>
              </div>

              {/* 켄 번스 시각 뷰파인더 가이드라인 */}
              <div className="relative h-9 bg-slate-950 rounded-lg border border-emerald-500/30 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-2 border border-dashed border-emerald-400/60 rounded flex items-center justify-center">
                  <span className="text-[8px] font-mono text-emerald-300/80">
                    INTERPOLATION MATRIX: BICUBIC RESAMPLING
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>MOTION BLUR: OPTIONAL SUB-STEP</span>
              <span className="text-emerald-400 font-bold">SMOOTH PREVIEW</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">KEN BURNS FILTER APPLIED</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> TRAJECTORY ACTIVE
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            CINEMATIC CAMERA PAN APPLIED TO STILL FRAMES
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 04] ImagesToVideoViewer3: 실시간 GOP 비디오 인코딩 합성 (STREAM)
 */
export const ImagesToVideoViewer3: React.FC<ViewerProps> = () => {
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
          <Zap className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            H.264 GOP VIDEO SYNTHESIZER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          CRF 17 • HIGH PROFILE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">PIPELINE: LIBX264 4K ENCODE</span>
              <span className="text-cyan-400 font-bold">ENCODING IN PROGRESS</span>
            </div>

            {/* 인코딩 프로그레스 및 I/P 프레임 맵 */}
            <div className="space-y-2 bg-black/60 rounded-xl border border-white/10 p-2.5">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-white/80">ENCODING PROGRESS:</span>
                <span className="text-emerald-400 font-bold">100% COMPLETE (60/60 FRAMES)</span>
              </div>

              {/* 진행률 바 */}
              <div className="relative w-full h-3 bg-slate-800 rounded-full overflow-hidden border border-white/10">
                <div className="h-full bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400 w-full animate-pulse" />
              </div>

              <div className="grid grid-cols-2 gap-2 text-[9px] font-mono pt-1">
                <div className="flex items-center justify-between bg-slate-800/80 px-2 py-1 rounded">
                  <span className="text-white/60">PIX_FMT:</span>
                  <span className="text-cyan-300 font-bold">YUV420P (MAX COMPAT)</span>
                </div>
                <div className="flex items-center justify-between bg-slate-800/80 px-2 py-1 rounded">
                  <span className="text-white/60">COLOR MATRIX:</span>
                  <span className="text-emerald-300 font-bold">BT.709 FULL RANGE</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>BITRATE: ~24.5 Mbps</span>
              <span className="text-cyan-400 font-bold">STABLE EXPOSURE</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">GOP LENGTH: 24 (1s I-FRAME)</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> STREAM SYNTHESIZED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            VIDEO STREAM SYNTHESIS FINISHED: PACKING MP4 CONTAINER
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 05] ImagesToVideoViewer4: 타임랩스 비디오 내보내기 (EXPORT)
 */
export const ImagesToVideoViewer4: React.FC<ViewerProps> = () => {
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
            TIMELAPSE MP4 COMPLETE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          4K ULTRA HD READY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">TARGET: TIMELAPSE_4K_60FPS.MP4</span>
              <span className="text-emerald-400 font-bold">100% COMPLETE</span>
            </div>

            {/* 다운로드 카드 및 세부 스펙 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2.5 flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <Film className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-mono font-bold text-white">4K 60FPS TIMELAPSE</span>
                </div>
                <p className="text-[10px] font-mono text-emerald-300">
                  DURATION: 02.50s • CRF 17 • KEN BURNS ZOOM
                </p>
                <p className="text-[9px] font-mono text-white/50">
                  FILE SIZE: 38.4 MB • 60 STILLS MERGED
                </p>
              </div>

              <div className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-black font-mono font-black text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-500/20 hover:scale-105 transition-transform cursor-pointer">
                <Download className="w-3.5 h-3.5 text-black" />
                <span>SAVE MP4</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>HARDWARE ACCELERATION: ACTIVE</span>
              <span className="text-emerald-400 font-bold">UNIVERSAL COMPATIBILITY</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">CONTAINER: MP4 / YUV420P</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> READY FOR INSTANT USE
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-xs font-mono font-medium text-white/90">
            TIMELAPSE RENDER FINISHED: DIRECT DOWNLOAD READY
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

