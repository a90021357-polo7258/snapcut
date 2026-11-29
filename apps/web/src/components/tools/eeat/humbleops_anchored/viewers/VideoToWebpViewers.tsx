// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/VideoToWebpViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR video-to-webp & presets
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileImage, 
  Film, 
  Palette, 
  Activity, 
  Cpu, 
  CheckCircle2, 
  Download, 
  Sparkles, 
  Layers,
  Repeat,
  Zap,
  Sliders,
  Eye
} from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] VideoToWebpViewer0: 비디오 프레임 디코드 (DECODE)
 */
export const VideoToWebpViewer0: React.FC<ViewerProps> = () => {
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
          <Film className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            WEBCODECS FRAME DEMUXER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          HTTPS · 1H Delete
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE: HERO_MOTION.MP4</span>
              <span className="text-cyan-400 font-bold">1920x1080 · 60 FPS</span>
            </div>

            {/* 비디오 타임라인 슬라이서 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2.5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[9px] font-mono text-white/50">
                <span>IN: 00:00.00</span>
                <span className="text-amber-300 font-bold">RANGE: 4.00s (KEY ANIMATION)</span>
                <span>OUT: 00:04.00</span>
              </div>

              {/* 프레임 캐시 맵 */}
              <div className="relative h-6 bg-slate-800 rounded-md overflow-hidden flex items-center px-1 gap-1">
                <div className="absolute inset-y-0 left-0 right-0 bg-cyan-500/10" />
                {[1, 2, 3, 4, 5, 6, 7, 8].map((idx) => (
                  <div
                    key={idx}
                    className="flex-1 h-4 rounded-sm bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center text-[7px] font-mono text-cyan-300"
                  >
                    F{idx * 15}
                  </div>
                ))}
                <motion.div
                  animate={{ left: ['0%', '100%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="absolute top-0 bottom-0 w-0.5 bg-cyan-300 shadow-[0_0_8px_#67e8f9]"
                />
              </div>

              <div className="flex items-center justify-between text-[9px] font-mono text-cyan-300">
                <span>DECODED FRAMES: 120 FRAMES</span>
                <span>YUV ➔ RGB HARDWARE CONVERT</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>ALPHA CHANNEL: DETECTED (AUTO-MASK)</span>
              <span className="text-emerald-400">STREAM READY</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">DURATION: 4.0s</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> DECODING SYNCHRONIZED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            DECODER: 120/120 FRAMES PARSED
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 02] VideoToWebpViewer1: 차세대 WebP 인코딩 (WEBP)
 */
export const VideoToWebpViewer1: React.FC<ViewerProps> = () => {
  const [lossless, setLossless] = useState(false);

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
          <Layers className="w-3.5 h-3.5 text-teal-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            VP8 ANIMATED WEBP ENCODER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/40 font-mono text-[10px] font-black tracking-wide">
          24-Bit + Alpha
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-teal-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">ENCODER COMPRESSION SPECS</span>
              <span className="text-teal-400 font-bold">16.7M TRUECOLOR</span>
            </div>

            {/* 인코딩 설정 그리드 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex items-center justify-between gap-2">
              <div className="flex-1 h-full rounded-lg bg-teal-950/30 border border-teal-500/30 p-1.5 flex flex-col justify-between">
                <span className="text-[8px] font-mono text-white/50">FORMAT</span>
                <span className="text-[11px] font-mono font-bold text-teal-300">ANIMATED WEBP</span>
                <span className="text-[7px] font-mono text-emerald-400">VP8X EXTENDED</span>
              </div>
              <div className="flex-1 h-full rounded-lg bg-slate-800/80 border border-white/10 p-1.5 flex flex-col justify-between">
                <span className="text-[8px] font-mono text-white/50">COLOR DEPTH</span>
                <span className="text-[11px] font-mono font-bold text-white">24-BIT RGB</span>
                <span className="text-[7px] font-mono text-cyan-300">NO DITHERING</span>
              </div>
              <div className="flex-1 h-full rounded-lg bg-slate-800/80 border border-white/10 p-1.5 flex flex-col justify-between">
                <span className="text-[8px] font-mono text-white/50">TRANSPARENCY</span>
                <span className="text-[11px] font-mono font-bold text-white">8-BIT ALPHA</span>
                <span className="text-[7px] font-mono text-teal-400">CLEAN EDGES</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>QUALITY: {lossless ? '100% (LOSSLESS)' : '85% (OPTIMAL)'}</span>
              <span className="text-emerald-400">SAVINGS: ~68% VS GIF</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">ALGORITHM: LIBWEBP SERVER</span>
            <span className="text-teal-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> CHROMA SUBSAMPLING 4:2:0
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-teal-400" />
          <span className="text-xs font-mono font-medium text-white/90">
            MODE: {lossless ? 'LOSSLESS 100%' : 'HIGH-QUALITY WEBP COMPRESSION'}
          </span>
        </div>
        <button
          onClick={() => setLossless(!lossless)}
          className="px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 text-[10px] font-mono border border-teal-500/30 hover:bg-teal-500/30 transition-colors"
        >
          {lossless ? 'SWITCH: OPTIMAL' : 'SWITCH: LOSSLESS'}
        </button>
      </div>
    </div>
  );
};

/**
 * [STEP 03] VideoToWebpViewer2: 프레임 간격 조율 (TIMING)
 */
export const VideoToWebpViewer2: React.FC<ViewerProps> = () => {
  const [fps, setFps] = useState<number>(30);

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
          <Sliders className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            FPS TIMING & FRAME-DROP OPTIMIZER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          {fps} FPS · Loop: Inf
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">FPS BALANCER</span>
              <span className="text-cyan-400 font-bold">INTERVAL: {Math.round(1000 / fps)}ms</span>
            </div>

            {/* FPS 프리셋 선택 뷰어 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[9px] font-mono text-white/50">
                <span>TARGET FPS</span>
                <span className="text-amber-300">ESTIMATED SIZE: {fps === 15 ? '680 KB' : fps === 24 ? '1.1 MB' : '1.4 MB'}</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[15, 24, 30].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFps(f)}
                    className={`py-1.5 rounded-lg border text-center transition-all ${
                      fps === f
                        ? 'bg-cyan-500/30 border-cyan-400 text-white font-bold shadow-[0_0_10px_rgba(6,182,212,0.3)]'
                        : 'bg-slate-800/60 border-white/10 text-white/60 hover:text-white'
                    }`}
                  >
                    <span className="block text-[11px] font-mono">{f} FPS</span>
                    <span className="block text-[8px] font-mono text-white/40">
                      {f === 15 ? 'ULTRA SLIM' : f === 24 ? 'CINEMATIC' : 'SMOOTH'}
                    </span>
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between text-[9px] font-mono text-cyan-300">
                <span>INTER-FRAME DIFFERENTIAL: ENABLED</span>
                <span>INFINITE LOOP ATOM: INJECTED</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>KEYFRAME INTERVAL: 60</span>
              <span className="text-emerald-400">SMOOTH LOOP PLAYBACK</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">TOTAL FRAMES: {fps * 4}</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> TIMING LOCKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <Repeat className="w-4 h-4 text-cyan-400 animate-spin" />
          <span className="text-xs font-mono font-medium text-white/90">
            LOOP TAG: INFINITE LOOP (0 = NEVER END)
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">{fps} FPS</span>
      </div>
    </div>
  );
};

/**
 * [STEP 04] VideoToWebpViewer3: 실시간 미리보기 (PREVIEW)
 */
export const VideoToWebpViewer3: React.FC<ViewerProps> = () => {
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
          <Eye className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            LIVE ANIMATED WEBP VIEWPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          1.4 MB · WebP
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">LIVE PLAYBACK: HERO_MOTION.webp</span>
              <span className="text-emerald-400 font-bold">AUTOPLAY ON</span>
            </div>

            {/* 실시간 WebP 렌더 박스 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex items-center justify-between gap-3 overflow-hidden">
              <div className="w-24 h-full rounded bg-slate-800/90 border border-emerald-500/40 flex items-center justify-center relative overflow-hidden">
                <motion.div
                  animate={{ scale: [1, 1.08, 1], rotate: [0, 2, -2, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-8 h-8 rounded bg-gradient-to-tr from-cyan-500 to-emerald-400 flex items-center justify-center text-black font-extrabold text-[10px] shadow-lg"
                >
                  WebP
                </motion.div>
                <div className="absolute bottom-1 right-1 px-1 rounded bg-black/70 text-[6px] font-mono text-emerald-400">
                  LOOP
                </div>
              </div>

              <div className="flex-1 space-y-1 font-mono">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-white/60">FILE SIZE</span>
                  <span className="text-emerald-400 font-bold">1.4 MB (64% CUT)</span>
                </div>
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-white/60">RESOLUTION</span>
                  <span className="text-white font-bold">1920x1080</span>
                </div>
                <div className="flex items-center justify-between text-[9px] text-teal-300">
                  <span>PAGESPEED SCORE</span>
                  <span className="font-bold">100 / 100</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>LOOP: ACTIVE</span>
              <span className="text-emerald-400">HTML &lt;img&gt; NATIVE READY</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">RENDER PASS: VERIFIED</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> CLEAN FRAMES
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-mono font-medium text-white/90">
            PLAYBACK: STANDARD WEBP LOOP
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">SMOOTH</span>
      </div>
    </div>
  );
};

/**
 * [STEP 05] VideoToWebpViewer4: WebP 파일 저장 (EXPORT)
 */
export const VideoToWebpViewer4: React.FC<ViewerProps> = () => {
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
            ANIMATED WEBP READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          PageSpeed 100
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">EXPORT FILE: HERO_MOTION.webp</span>
              <span className="text-emerald-400 font-bold">1.4 MB · 30 FPS</span>
            </div>

            {/* 다운로드 프리뷰 카드 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex items-center justify-between gap-3">
              <div className="w-14 h-14 rounded-lg bg-emerald-950/40 border border-emerald-500/40 flex flex-col items-center justify-center text-emerald-400">
                <FileImage className="w-6 h-6 animate-pulse" />
                <span className="text-[7px] font-mono font-bold mt-1">WEBP</span>
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-white font-bold">HERO_MOTION.webp</span>
                  <span className="text-emerald-400 font-bold">1.4 MB</span>
                </div>
                <div className="text-[9px] font-mono text-white/50">
                  FORMAT: ANIMATED WEBP (VP8X) · 1920x1080
                </div>
                <div className="text-[9px] font-mono text-teal-300">
                  COMPATIBLE: CHROME / SAFARI / NOTION / GITHUB
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>NO WATERMARK</span>
              <span className="text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SAVED TO DOWNLOADS</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> EXPORT VERIFIED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <Download className="w-4 h-4 text-emerald-400 animate-bounce" />
          <span className="text-xs font-mono font-medium text-white/90">
            READY TO SAVE: 1.4 MB WEBP
          </span>
        </div>
        <button className="px-3 py-1 rounded bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-mono font-bold transition-colors shadow-lg shadow-emerald-500/20">
          DOWNLOAD
        </button>
      </div>
    </div>
  );
};

