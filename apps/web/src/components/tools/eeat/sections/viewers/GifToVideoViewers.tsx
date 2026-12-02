// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/GifToVideoViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR gif-to-video & presets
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
  ArrowRight
} from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] GifToVideoViewer0: GIF 프레임 파싱 (PARSE)
 */
export const GifToVideoViewer0: React.FC<ViewerProps> = () => {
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
          <FileImage className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            GIF GCE FRAME PARSER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono text-[10px] font-black tracking-wide">
          HTTPS · 1H AUTO-DELETE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-sky-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE: ANIMATED_MEME.GIF</span>
              <span className="text-sky-400 font-bold">FRAMES: 64 FRAMES</span>
            </div>

            {/* GIF 프레임 시퀀스 파싱 뷰어 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2.5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[9px] font-mono text-white/50">
                <span>DELAY: 40ms (25 FPS)</span>
                <span className="text-amber-300 font-bold">GCE HEADER VALIDATED</span>
                <span>ALPHA: TRANSPARENT</span>
              </div>

              {/* 프레임 캐시 스트립 */}
              <div className="flex items-center gap-1.5 overflow-hidden py-1">
                {[1, 2, 3, 4, 5, 6, 7].map((f) => (
                  <div
                    key={f}
                    className="flex-1 h-9 rounded bg-slate-800 border border-sky-500/30 flex flex-col items-center justify-center text-[8px] font-mono text-white/70 relative overflow-hidden"
                  >
                    <span className="text-[7px] text-sky-400">F#{f}</span>
                    <span className="text-[6px] text-white/40">40ms</span>
                    {f === 3 && (
                      <div className="absolute inset-0 bg-sky-400/20 border border-sky-400 animate-pulse" />
                    )}
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between text-[9px] font-mono text-sky-300">
                <span>COLOR DEPTH: 8-BIT INDEXED (256 COLORS)</span>
                <span>PARSED: SERVER READY</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>RAW FILE SIZE: 28.4 MB</span>
              <span className="text-emerald-400">FFMPEG PIPELINE READY</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">PARSED 64 FRAMES</span>
            <span className="text-sky-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> GIF STREAM LOCKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            PARSER: 64/64 FRAMES LOADED IN RAM
          </span>
        </div>
        <span className="font-mono text-[10px] text-sky-400 font-bold">HTTPS ENCRYPTED</span>
      </div>
    </div>
  );
};

/**
 * [STEP 02] GifToVideoViewer1: 256색 팔레트 복원 (COLOR)
 */
export const GifToVideoViewer1: React.FC<ViewerProps> = () => {
  const [ditherSmooth, setDitherSmooth] = useState(true);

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
          <Palette className="w-3.5 h-3.5 text-indigo-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            24-BIT TRUECOLOR RESTORATION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          8-Bit ➔ 24-Bit RGB
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">COLOR PROFILE DE-BANDING</span>
              <span className="text-indigo-400 font-bold">16.7M COLORS</span>
            </div>

            {/* 비교 패널: 256색 디더링 vs 24비트 스무딩 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex items-center justify-between gap-2">
              {/* 좌측: GIF 8비트 원본 */}
              <div className="flex-1 h-full rounded-lg bg-slate-800/90 border border-white/10 p-1.5 flex flex-col justify-between">
                <div className="flex items-center justify-between text-[8px] font-mono text-white/50">
                  <span>BEFORE: 8-BIT</span>
                  <span className="text-rose-400">256 COLORS</span>
                </div>
                <div className="h-6 rounded bg-gradient-to-r from-red-600 via-yellow-500 to-blue-600 opacity-60 flex items-center justify-center">
                  <span className="text-[7px] font-mono text-black font-bold bg-white/80 px-1 rounded">
                    BANDING ARTIFACTS
                  </span>
                </div>
                <span className="text-[7px] font-mono text-white/40">DITHER NOISE DETECTED</span>
              </div>

              <div className="flex flex-col items-center justify-center text-indigo-400">
                <ArrowRight className="w-4 h-4" />
              </div>

              {/* 우측: 24비트 트루컬러 복원 */}
              <div className="flex-1 h-full rounded-lg bg-indigo-950/40 border border-indigo-500/30 p-1.5 flex flex-col justify-between">
                <div className="flex items-center justify-between text-[8px] font-mono text-white/50">
                  <span className="text-indigo-300">AFTER: 24-BIT</span>
                  <span className="text-emerald-400">SMOOTH RGB</span>
                </div>
                <div className="h-6 rounded bg-gradient-to-r from-red-500 via-amber-400 via-emerald-400 to-sky-500 flex items-center justify-center">
                  <span className="text-[7px] font-mono text-white font-bold bg-black/70 px-1 rounded">
                    SMOOTH GRADIENT
                  </span>
                </div>
                <span className="text-[7px] font-mono text-emerald-300">BALANCED COLOR</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>DE-DITHER FILTER: ACTIVE</span>
              <span className="text-emerald-400">CHROMA UPSCALED 4:4:4</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">COLOR SPACE: BT.709</span>
            <span className="text-indigo-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> TRUECOLOR RESTORED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-mono font-medium text-white/90">
            DITHER SMOOTHING FILTER APPLIED
          </span>
        </div>
        <button
          onClick={() => setDitherSmooth(!ditherSmooth)}
          className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 text-[10px] font-mono border border-indigo-500/30 hover:bg-indigo-500/30 transition-colors"
        >
          {ditherSmooth ? 'FILTER: HIGH' : 'FILTER: OFF'}
        </button>
      </div>
    </div>
  );
};

/**
 * [STEP 03] GifToVideoViewer2: H.264 MP4 인코딩 (ENCODE)
 */
export const GifToVideoViewer2: React.FC<ViewerProps> = () => {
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
          <Cpu className="w-3.5 h-3.5 text-emerald-400 animate-spin" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            FFMPEG H.264 ENCODER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          -90.4% DIET
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">WEBCODECS HARDWARE ENCODE</span>
              <span className="text-emerald-400 font-bold">FAST ENCODING</span>
            </div>

            {/* 압축 비교 게이지 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2.5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[9px] font-mono">
                <span className="text-rose-400">ORIGINAL GIF: 28.4 MB (100%)</span>
                <span className="text-emerald-400 font-bold">MP4 RESULT: 2.1 MB (7.4%)</span>
              </div>

              {/* 볼륨 그래프 */}
              <div className="space-y-1.5">
                <div className="w-full h-2 rounded bg-rose-950/60 overflow-hidden">
                  <div className="w-full h-full bg-rose-500/80" />
                </div>
                <div className="w-full h-2 rounded bg-slate-800 overflow-hidden relative">
                  <motion.div 
                    initial={{ width: '100%' }}
                    animate={{ width: '7.4%' }}
                    transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1, ease: 'easeInOut' }}
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 shadow-[0_0_8px_#34d399]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-[9px] font-mono text-emerald-300">
                <span>EVEN DIMENSION PADDING: 640x360</span>
                <span>CRF: 20 (HIGH FIDELITY)</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>COLOR PROFILE: YUV420P</span>
              <span className="text-emerald-400 font-bold">-26.3 MB SAVED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">CODEC: AVC1 / H.264 HIGH</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> 92.6% COMPRESSED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-mono font-medium text-white/90">
            H.264 ENCODING: 100% COMPLETE
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">2.1 MB</span>
      </div>
    </div>
  );
};

/**
 * [STEP 04] GifToVideoViewer3: 루프 메타데이터 주입 (STREAM)
 */
export const GifToVideoViewer3: React.FC<ViewerProps> = () => {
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
          <Repeat className="w-3.5 h-3.5 text-amber-400 animate-spin" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            INFINITE LOOP & FAST-START ATOM
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          Fast-Start moov
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">MP4 CONTAINER STRUCTURING</span>
              <span className="text-amber-400 font-bold">MOOV ATOM RELOCATED</span>
            </div>

            {/* 루프 & 스트리밍 원형 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2.5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[9px] font-mono text-white/50">
                <span>[FTYP] [MOOV] [MDAT]</span>
                <span className="text-emerald-400 font-bold">STREAM READY</span>
                <span>LOOP: TRUE</span>
              </div>

              {/* 루프 모션 그래픽 */}
              <div className="flex items-center justify-center gap-3 py-1">
                <div className="px-3 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-[10px] flex items-center gap-1.5">
                  <Repeat className="w-3.5 h-3.5 animate-spin" />
                  <span>SEAMLESS INFINITE LOOP FLAG INJECTED</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-[9px] font-mono text-amber-300">
                <span>INSTAGRAM / DISCORD / SLACK READY</span>
                <span>CLEAN FRAME TIMING</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>MUXING: READY</span>
              <span className="text-emerald-400">INSTANT PLAYBACK</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">AUTOPLAY + MUTED + LOOP</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> STREAM OPTIMIZED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <Repeat className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-mono font-medium text-white/90">
            METADATA INJECTED: AUTOPLAY LOOP ATOM
          </span>
        </div>
        <span className="font-mono text-[10px] text-amber-400 font-bold">PASSED</span>
      </div>
    </div>
  );
};

/**
 * [STEP 05] GifToVideoViewer4: 고화질 MP4 저장 (EXPORT)
 */
export const GifToVideoViewer4: React.FC<ViewerProps> = () => {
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
            ULTRA-LIGHT MP4 READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          10x Faster Load
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">EXPORT FILE: ANIMATED_MEME.mp4</span>
              <span className="text-emerald-400 font-bold">2.1 MB · 60 FPS</span>
            </div>

            {/* 다운로드 프리뷰 카드 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex items-center justify-between gap-3">
              <div className="w-14 h-14 rounded-lg bg-emerald-950/40 border border-emerald-500/40 flex flex-col items-center justify-center text-emerald-400">
                <Film className="w-6 h-6 animate-pulse" />
                <span className="text-[7px] font-mono font-bold mt-1">H.264</span>
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-white font-bold">ANIMATED_MEME.mp4</span>
                  <span className="text-emerald-400 font-bold">2.1 MB</span>
                </div>
                <div className="text-[9px] font-mono text-white/50">
                  RESOLUTION: 640x360 · SMOOTH 24-BIT RGB
                </div>
                <div className="text-[9px] font-mono text-teal-300">
                  SNS COMPATIBLE: INSTAGRAM / SLACK / WEB
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>NO WATERMARK</span>
              <span className="text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">FILE SAVED TO DOWNLOADS</span>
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
            READY TO SAVE: 2.1 MB MP4
          </span>
        </div>
        <button className="px-3 py-1 rounded bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-mono font-bold transition-colors shadow-lg shadow-emerald-500/20">
          DOWNLOAD
        </button>
      </div>
    </div>
  );
};
