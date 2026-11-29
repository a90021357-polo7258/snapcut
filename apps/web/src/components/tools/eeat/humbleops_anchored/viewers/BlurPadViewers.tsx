// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/BlurPadViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR blur-pad & presets
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Maximize2, 
  Film, 
  Sparkles, 
  Activity, 
  Cpu, 
  CheckCircle2, 
  Download, 
  Layers,
  Smartphone,
  Sliders,
  Eye
} from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] BlurPadViewer0: 비디오 화면비 분석 (SCAN)
 */
export const BlurPadViewer0: React.FC<ViewerProps> = () => {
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
          <Film className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            BLUR PAD RATIO PARSER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          16:9 Landscape Detected
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE: RAW_LANDSCAPE.MP4</span>
              <span className="text-purple-400 font-bold">1920x1080 (16:9)</span>
            </div>

            {/* 화면비 비교 프리뷰 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex items-center justify-center gap-4">
              <div className="w-28 h-16 rounded bg-slate-800 border border-purple-500/40 flex flex-col items-center justify-center">
                <span className="text-[9px] font-mono font-bold text-white">CURRENT: 16:9</span>
                <span className="text-[7px] font-mono text-purple-300">HORIZONTAL</span>
              </div>
              <div className="text-purple-400 font-mono text-xs font-bold">➔</div>
              <div className="w-12 h-16 rounded bg-purple-950/40 border border-purple-400/80 flex flex-col items-center justify-center">
                <span className="text-[8px] font-mono font-bold text-purple-300">9:16</span>
                <span className="text-[6px] font-mono text-white/50">SHORTS</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>NO BLACK BARS</span>
              <span className="text-emerald-400">DUAL-LAYER READY</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">TARGET: 1080x1920 (9:16)</span>
            <span className="text-purple-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> READY FOR DUAL-LAYER
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            RATIO SCAN: PREPARED FOR 9:16 CINEMATIC BLUR
          </span>
        </div>
        <span className="font-mono text-[10px] text-purple-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 02] BlurPadViewer1: 배경 복제 & 스케일 (CLONE)
 */
export const BlurPadViewer1: React.FC<ViewerProps> = () => {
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
          <Layers className="w-3.5 h-3.5 text-fuchsia-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            DUAL-LAYER CLONING ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/40 font-mono text-[10px] font-black tracking-wide">
          2x Layer Composition
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-fuchsia-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">DUAL-LAYER SETUP</span>
              <span className="text-fuchsia-400 font-bold">BACKGROUND 316% SCALED</span>
            </div>

            {/* 레이어 분할 뷰포트 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex items-center justify-center">
              <div className="relative w-16 h-20 rounded bg-slate-950 border border-fuchsia-500/60 overflow-hidden flex items-center justify-center">
                {/* 배경 확대 복제 레이어 */}
                <div className="absolute inset-0 bg-gradient-to-tr from-purple-800 to-indigo-900 opacity-70 scale-150" />
                <span className="absolute top-1 text-[6px] font-mono text-fuchsia-300 bg-black/60 px-1 rounded">
                  CLONED BG
                </span>

                {/* 전경 16:9 메인 영상 레이어 */}
                <div className="relative w-14 h-8 rounded bg-slate-800 border-2 border-white shadow-xl flex items-center justify-center z-10">
                  <span className="text-[6px] font-mono font-bold text-white">ORIGINAL 1:1</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>FOREGROUND: PRESERVED</span>
              <span className="text-emerald-400">ASPECT PRESERVED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">LAYER 0: BG / LAYER 1: FG</span>
            <span className="text-fuchsia-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> CLONE SYNCHRONIZED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-fuchsia-400" />
          <span className="text-xs font-mono font-medium text-white/90">
            DUAL-LAYER: 9:16 BG CLONED & FG CENTERED
          </span>
        </div>
        <span className="font-mono text-[10px] text-fuchsia-400 font-bold">LOCKED</span>
      </div>
    </div>
  );
};

/**
 * [STEP 03] BlurPadViewer2: 가우시안 보케 블러 (GAUSSIAN)
 */
export const BlurPadViewer2: React.FC<ViewerProps> = () => {
  const [blurRadius, setBlurRadius] = useState<number>(30);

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
          <Sliders className="w-3.5 h-3.5 text-purple-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            GAUSSIAN BOKEH ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          {blurRadius}px Blur · Dim 25%
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">BLUR RADIUS & INTENSITY</span>
              <span className="text-purple-400 font-bold">{blurRadius}px GAUSSIAN FILTER</span>
            </div>

            {/* 블러 조절 패널 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[9px] font-mono text-white/50">
                <span>BLUR INTENSITY</span>
                <span className="text-purple-300 font-bold">{blurRadius}px RADIUS</span>
              </div>

              {/* 블러 프리셋 3종 */}
              <div className="grid grid-cols-3 gap-2">
                {[15, 30, 50].map((r) => (
                  <button
                    key={r}
                    onClick={() => setBlurRadius(r)}
                    className={`py-1.5 rounded-lg border text-center transition-all ${
                      blurRadius === r
                        ? 'bg-purple-500/30 border-purple-400 text-white font-bold shadow-[0_0_10px_rgba(168,85,247,0.3)]'
                        : 'bg-slate-800/60 border-white/10 text-white/60 hover:text-white'
                    }`}
                  >
                    <span className="block text-[10px] font-mono">{r}px</span>
                    <span className="block text-[7px] font-mono text-purple-300">
                      {r === 15 ? 'SUBTLE' : r === 30 ? 'BALANCED' : 'DEEP BOKEH'}
                    </span>
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between text-[9px] font-mono text-purple-300">
                <span>VIGNETTE DIMMING: 25%</span>
                <span>REALTIME COLOR SYNC: ENABLED</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>FILTER: 2-PASS GAUSSIAN BLUR</span>
              <span className="text-emerald-400">SMOOTH PREVIEW</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">BLUR: {blurRadius}px APPLIED</span>
            <span className="text-purple-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> BLUR FILTER ACTIVE
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-purple-400" />
          <span className="text-xs font-mono font-medium text-white/90">
            GAUSSIAN BOKEH: {blurRadius}px BACKGROUND BLUR
          </span>
        </div>
        <span className="font-mono text-[10px] text-purple-400 font-bold">{blurRadius}px</span>
      </div>
    </div>
  );
};

/**
 * [STEP 04] BlurPadViewer3: 하드웨어 2단 믹싱 (COMPOSE)
 */
export const BlurPadViewer3: React.FC<ViewerProps> = () => {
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
          <Cpu className="w-3.5 h-3.5 text-emerald-400 animate-spin" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            FFMPEG DUAL-MIX COMPOSITOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          Drop Shadow + Blur Mix
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">WEBCODECS HARDWARE MIXING</span>
              <span className="text-emerald-400 font-bold">1080x1920 (9:16)</span>
            </div>

            {/* 합성 진행 뷰포트 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2.5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[9px] font-mono">
                <span className="text-white/60">LAYER 0 (BG): GAUSSIAN 30px</span>
                <span className="text-emerald-400 font-bold">LAYER 1 (FG): SHARP</span>
              </div>

              {/* 믹싱 렌더링 게이지 */}
              <div className="space-y-1.5">
                <div className="w-full h-2 rounded bg-slate-800 overflow-hidden relative">
                  <motion.div
                    animate={{ width: ['0%', '100%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    className="h-full bg-gradient-to-r from-purple-500 to-emerald-400 shadow-[0_0_8px_#34d399]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-[9px] font-mono text-purple-300">
                <span>DROP SHADOW: 0px 8px 24px rgba(0,0,0,0.5)</span>
                <span>AUDIO: ORIGINAL TRACK</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>ENCODER: H.264 HARDWARE</span>
              <span className="text-emerald-400">FPS: 60.00</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">COMPOSITE PASS: COMPLETE</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> DUAL-LAYER MERGED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-mono font-medium text-white/90">
            COMPOSE: 9:16 CINEMATIC BLUR SHORTS READY
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">100%</span>
      </div>
    </div>
  );
};

/**
 * [STEP 05] BlurPadViewer4: 세련된 쇼츠 저장 (EXPORT)
 */
export const BlurPadViewer4: React.FC<ViewerProps> = () => {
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
            CINEMATIC BLUR SHORTS READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          1080x1920 (9:16)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">EXPORT: RAW_LANDSCAPE_blur_shorts.mp4</span>
              <span className="text-emerald-400 font-bold">16.8 MB · 60 FPS</span>
            </div>

            {/* 다운로드 프리뷰 카드 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex items-center justify-between gap-3">
              <div className="w-14 h-14 rounded-lg bg-emerald-950/40 border border-emerald-500/40 flex flex-col items-center justify-center text-emerald-400">
                <Smartphone className="w-6 h-6 animate-pulse" />
                <span className="text-[7px] font-mono font-bold mt-1">BLUR 9:16</span>
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-white font-bold">RAW_LANDSCAPE_blur_shorts.mp4</span>
                  <span className="text-emerald-400 font-bold">16.8 MB</span>
                </div>
                <div className="text-[9px] font-mono text-white/50">
                  RESOLUTION: 1080x1920 (BROADCAST QUALITY)
                </div>
                <div className="text-[9px] font-mono text-purple-300">
                  SHORTS / REELS / TIKTOK FORMAT READY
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
            READY TO SAVE: 16.8 MB BLUR SHORTS MP4
          </span>
        </div>
        <button className="px-3 py-1 rounded bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-mono font-bold transition-colors shadow-lg shadow-emerald-500/20">
          DOWNLOAD
        </button>
      </div>
    </div>
  );
};

