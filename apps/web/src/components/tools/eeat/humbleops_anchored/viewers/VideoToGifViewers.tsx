// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/VideoToGifViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR video-to-gif & presets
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
  Copy,
  Scissors
} from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] VideoToGifViewer0: 비디오 마운트 (LOCAL MOUNT)
 */
export const VideoToGifViewer0: React.FC<ViewerProps> = () => {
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
          <Film className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            GIF CLIP RANGE SELECTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono text-[10px] font-black tracking-wide">
          HTTPS · 1H Delete
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-sky-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">GIF SEGMENT SELECTION</span>
              <span className="text-sky-400 font-bold">RANGE: 00:01.20 ➔ 00:04.50</span>
            </div>

            {/* 움짤 타임라인 컷팅 슬라이더 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2.5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[9px] font-mono text-white/50">
                <span>IN: 01.20s</span>
                <span className="text-amber-300 font-bold">DURATION: 3.30s (GIF SWEET SPOT)</span>
                <span>OUT: 04.50s</span>
              </div>

              {/* 듀얼 핸들 트랙 */}
              <div className="relative h-6 bg-slate-800 rounded-md overflow-hidden flex items-center">
                <div className="absolute inset-y-0 left-[20%] right-[30%] bg-sky-500/30 border-x-2 border-sky-400" />
                <motion.div
                  animate={{ left: ['20%', '70%'] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
                  className="absolute top-0 bottom-0 w-0.5 bg-rose-400 shadow-[0_0_8px_#fb7185]"
                />
              </div>

              <div className="flex items-center justify-between text-[9px] font-mono text-sky-300">
                <span>TOTAL FRAMES: 49 FRAMES</span>
                <span>LOOPABLE: SEAMLESS</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>MEMORY ALLOCATION: 42 MB</span>
              <span className="text-emerald-400">HTTPS · AUTO-DELETE ~1H</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">TARGET DURATION: 3.3s</span>
            <span className="text-sky-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> GIF RANGE LOCKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Scissors className="w-4 h-4 text-sky-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            원본 영구 저장 없이 밀리초 단위 정밀 움짤 구간 지정 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-sky-500/20 text-sky-300 font-mono text-[10px] font-bold border border-sky-500/30">
            3.3s RANGE
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] VideoToGifViewer1: 팔레트 생성 (PALETTE GEN)
 */
export const VideoToGifViewer1: React.FC<ViewerProps> = () => {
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
          <Palette className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            2-PASS 256-COLOR PALETTEGEN
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          PaletteGen · 256C
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">ADAPTIVE QUANTIZATION</span>
              <span className="text-amber-400 font-bold">256 COLORS EXTRACTED</span>
            </div>

            {/* 256색 팔레트 매트릭스 그리드 */}
            <div className="p-2 rounded-xl bg-black/60 border border-white/10 flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-[9px] font-mono text-white/50">
                <span>DITHERING: FLOYD-STEINBERG</span>
                <span className="text-emerald-400">NO COLOR BANDING</span>
              </div>

              {/* 16x4 팔레트 칩 시각화 */}
              <div className="grid grid-cols-16 gap-0.5 h-10 w-full overflow-hidden rounded">
                {Array.from({ length: 64 }).map((_, idx) => {
                  const hue = (idx * 360) / 64;
                  return (
                    <motion.div
                      key={idx}
                      animate={{ opacity: [0.6, 1, 0.6] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: (idx % 16) * 0.04 }}
                      className="h-full rounded-xs"
                      style={{ backgroundColor: `hsl(${hue}, 80%, 55%)` }}
                    />
                  );
                })}
              </div>

              <div className="flex items-center justify-between text-[9px] font-mono text-amber-300">
                <span>TRANSPARENCY CHROMA: SUPPORTED</span>
                <span>HISTOGRAM WEIGHTED</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>COLOR ACCURACY: 99.4%</span>
              <span className="text-emerald-400">PALETTE CACHED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">OPTIMAL PALETTE: 256 COLORS</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> CUSTOM PALETTE GENERATED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-amber-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            인공지능 색상 분포 분석 기반 맞춤형 256색 고화질 팔레트 생성 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold border border-amber-500/30">
            256C OK
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] VideoToGifViewer2: 프레임 스킵 (FPS OPTIMIZE)
 */
export const VideoToGifViewer2: React.FC<ViewerProps> = () => {
  const [fps, setFps] = useState<number>(24);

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
          <Activity className="w-3.5 h-3.5 text-purple-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            FPS & RESOLUTION RESAMPLER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          {fps} FPS · Smooth GIF
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">TARGET FPS & RESOLUTION</span>
              <span className="text-purple-400 font-bold">{fps} FPS OPTIMIZED</span>
            </div>

            {/* FPS 프리셋 덱 */}
            <div className="grid grid-cols-4 gap-1.5">
              {[
                { val: 12, label: '초경량', size: '~2.4MB' },
                { val: 15, label: '웹 표준', size: '~3.8MB' },
                { val: 24, label: '부드러움', size: '~5.6MB' },
                { val: 30, label: '고주사율 30fps', size: '~7.2MB' },
              ].map((item) => (
                <button
                  key={item.val}
                  onClick={() => setFps(item.val)}
                  className={`p-2 rounded-xl border flex flex-col items-center justify-center transition-all ${
                    fps === item.val
                      ? 'bg-purple-500/20 border-purple-400 text-purple-300 shadow-[0_0_12px_rgba(192,132,252,0.3)] scale-105'
                      : 'bg-black/60 border-white/10 text-white/60 hover:bg-white/10'
                  }`}
                >
                  <span className="font-mono text-[13px] font-bold">{item.val} FPS</span>
                  <span className="text-[9px] text-white/70 mt-0.5">{item.label}</span>
                  <span className="text-[8px] font-mono text-purple-300">{item.size}</span>
                </button>
              ))}
            </div>

            <div className="p-2 rounded-lg bg-black/60 border border-white/10 flex items-center justify-between text-[10px] font-mono">
              <span className="text-white/60">DOWNSCALE: 720p ➔ 480p BILINEAR</span>
              <span className="text-emerald-400">NO MOTION JITTER</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">BANDWIDTH BUDGET: OK</span>
            <span className="text-purple-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> ADAPTIVE FPS APPLIED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-purple-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            목표 용량에 맞춘 프레임레이트(15~30fps) 및 해상도 최적 스케일링 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-purple-500/20 text-purple-300 font-mono text-[10px] font-bold border border-purple-500/30">
            {fps} FPS LOCKED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] VideoToGifViewer3: WASM 렌더링 (WASM RENDER)
 */
export const VideoToGifViewer3: React.FC<ViewerProps> = () => {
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
          <Cpu className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            FFMPEG PALETTE GIF ENCODER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          FFmpeg Engine
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">GIF89a BYTE ENCODING</span>
              <span className="text-cyan-400 font-bold">PARALLEL THREADS: 8</span>
            </div>

            {/* 인코딩 프로그레스 및 바이트 버퍼 */}
            <div className="flex flex-col gap-2 bg-black/60 p-2.5 rounded-xl border border-white/10">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-white/70">ENCODER: FFMPEG GIF</span>
                <span className="text-cyan-300 font-bold">PROGRESS: 100%</span>
              </div>

              <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden relative">
                <motion.div
                  animate={{ width: ['0%', '100%'] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-full bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400 shadow-[0_0_10px_#22d3ee]"
                />
              </div>

              <div className="flex items-center justify-between text-[9px] font-mono text-white/50">
                <span>BUFFER: 4.8 MB COMPILED</span>
                <span className="text-emerald-400">NETSCAPE 2.0 LOOP TAG OK</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>SIMD: ACCELERATED</span>
              <span className="text-emerald-400">CLEAN PALETTE</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">RENDER LATENCY: 0.20s</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> GIF ENCODE COMPLETED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            FFmpeg 서버 엔진에서 최적 팔레트 기반 GIF 인코딩 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-300 font-mono text-[10px] font-bold border border-cyan-500/30">
            FFMPEG OK
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] VideoToGifViewer4: 원클릭 저장 (INSTANT EXPORT)
 */
export const VideoToGifViewer4: React.FC<ViewerProps> = () => {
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
            ANIMATED GIF READY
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
              <span className="text-[13px] font-bold text-white uppercase">
                ANIMATED_CLIP_HQ.GIF
              </span>
              <span className="text-[10px] font-mono text-emerald-400 mt-0.5">
                480p · 24 FPS · 256C PALETTE · 4.8 MB
              </span>
            </div>

            <div className="flex items-center gap-2 mt-1">
              <span className="px-2 py-0.5 rounded bg-white/10 text-white/80 font-mono text-[9px] border border-white/10">
                NOTION / SLACK READY
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[9px] border border-emerald-500/40">
                CLIPBOARD COPY OK
              </span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">EXPORT SPEED: 0.20s</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> ONE-CLICK DISK SAVE READY
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            완성된 움짤 기기 다운로드 및 클립보드 복사 준비 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold border border-emerald-500/30">
            DOWNLOAD READY
          </span>
        </div>
      </div>
    </div>
  );
};

