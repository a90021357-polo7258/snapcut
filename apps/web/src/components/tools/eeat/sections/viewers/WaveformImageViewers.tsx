// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/WaveformImageViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR waveform-image
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Activity, 
  BarChart3, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Layers, 
  Palette,
  Maximize2,
  Zap,
  Image as ImageIcon
} from 'lucide-react';
import { SnapCutAudioMotionBackground } from './SnapCutAudioMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] WaveformImageViewer0: 48kHz PCM 첨두치(Peak) & RMS 데이터 추출 (PEAK EXTRACTION)
 */
export const WaveformImageViewer0: React.FC<ViewerProps> = () => {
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
          <Activity className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PCM PEAK & RMS EXTRACTION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          2,048 SAMPLE BINS
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">AUDIO DECODER: RAW PCM</span>
              <span className="text-rose-400 font-bold">48kHz / FLOAT32</span>
            </div>

            {/* 정밀 피크 추출 캔버스 시각화 */}
            <div className="relative h-20 w-full bg-black/70 rounded-lg p-2 border border-white/10 flex items-center justify-between gap-[2px]">
              {Array.from({ length: 48 }).map((_, i) => {
                const height = 20 + Math.sin(i * 0.4) * 35 + Math.cos(i * 0.9) * 25;
                return (
                  <div key={i} className="flex-1 flex flex-col items-center justify-center gap-[1px] h-full">
                    <div
                      className="w-full bg-rose-400/90 rounded-t-sm"
                      style={{ height: `${Math.max(5, Math.min(50, height * 0.5))}%` }}
                    />
                    <div
                      className="w-full bg-rose-500/60 rounded-b-sm"
                      style={{ height: `${Math.max(5, Math.min(50, height * 0.5))}%` }}
                    />
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>PEAK: -0.1 dBFS · RMS: -14.2 LUFS</span>
              <span className="text-rose-400 font-bold">FLOATING-POINT PRECISION</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SPECTRAL ENGINE: PCM DATA</span>
            <span className="text-rose-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> SAMPLES ACQUIRED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <Layers className="w-3.5 h-3.5 text-rose-400" />
          <span>RESOLUTION:</span>
          <span className="text-rose-400 font-bold">2,048 DENSITY BINS</span>
        </div>
        <div className="text-[11px] font-mono text-rose-400 font-bold">
          PEAK ANALYZED
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] WaveformImageViewer1: 4대 파형 렌더링 스타일 선택 (STYLE ENGINE)
 */
export const WaveformImageViewer1: React.FC<ViewerProps> = () => {
  const [styleMode, setStyleMode] = useState<'classic' | 'mirror' | 'neon' | 'radial'>('mirror');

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
          <BarChart3 className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            WAVEFORM VISUALIZER STYLE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          DUAL MIRROR (SYMMETRIC)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">STYLE PRESET:</span>
              <span className="text-rose-400 font-bold uppercase">{styleMode} RENDERER</span>
            </div>

            {/* 4대 스타일 선택 그리드 */}
            <div className="grid grid-cols-4 gap-1.5">
              <button
                onClick={() => setStyleMode('classic')}
                className={`p-1.5 rounded-lg border text-center flex flex-col items-center justify-center gap-1 transition-all ${
                  styleMode === 'classic'
                    ? 'border-rose-500 bg-rose-500/20 text-rose-300'
                    : 'border-white/10 bg-black/40 text-white/60 hover:border-white/20'
                }`}
              >
                <div className="h-4 flex items-end gap-[1px]">
                  <span className="w-1 h-2 bg-rose-400 rounded-sm" />
                  <span className="w-1 h-4 bg-rose-400 rounded-sm" />
                  <span className="w-1 h-3 bg-rose-400 rounded-sm" />
                </div>
                <span className="font-mono text-[8px] font-bold">CLASSIC</span>
              </button>

              <button
                onClick={() => setStyleMode('mirror')}
                className={`p-1.5 rounded-lg border text-center flex flex-col items-center justify-center gap-1 transition-all ${
                  styleMode === 'mirror'
                    ? 'border-rose-500 bg-rose-500/20 text-rose-300'
                    : 'border-white/10 bg-black/40 text-white/60 hover:border-white/20'
                }`}
              >
                <div className="h-4 flex items-center gap-[1px]">
                  <span className="w-1 h-3 bg-rose-400 rounded-full" />
                  <span className="w-1 h-4 bg-rose-400 rounded-full" />
                  <span className="w-1 h-2 bg-rose-400 rounded-full" />
                </div>
                <span className="font-mono text-[8px] font-bold">MIRROR</span>
              </button>

              <button
                onClick={() => setStyleMode('neon')}
                className={`p-1.5 rounded-lg border text-center flex flex-col items-center justify-center gap-1 transition-all ${
                  styleMode === 'neon'
                    ? 'border-rose-500 bg-rose-500/20 text-rose-300'
                    : 'border-white/10 bg-black/40 text-white/60 hover:border-white/20'
                }`}
              >
                <div className="h-4 w-6 flex items-center justify-center">
                  <svg className="w-full h-full" viewBox="0 0 24 16">
                    <path d="M 0 8 Q 6 0, 12 8 T 24 8" fill="none" stroke="#fb7185" strokeWidth="2" />
                  </svg>
                </div>
                <span className="font-mono text-[8px] font-bold">CURVE</span>
              </button>

              <button
                onClick={() => setStyleMode('radial')}
                className={`p-1.5 rounded-lg border text-center flex flex-col items-center justify-center gap-1 transition-all ${
                  styleMode === 'radial'
                    ? 'border-rose-500 bg-rose-500/20 text-rose-300'
                    : 'border-white/10 bg-black/40 text-white/60 hover:border-white/20'
                }`}
              >
                <div className="h-4 w-4 rounded-full border border-rose-400 border-dashed flex items-center justify-center text-[7px] text-rose-400">
                  ◎
                </div>
                <span className="font-mono text-[8px] font-bold">RADIAL</span>
              </button>
            </div>

            {/* 선택된 스타일 렌더 미리보기 */}
            <div className="h-10 w-full bg-black/70 rounded-md border border-white/10 flex items-center justify-center px-3">
              <div className="flex items-center justify-between gap-[2px] w-full">
                {Array.from({ length: 36 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-gradient-to-t from-rose-500 to-amber-300 rounded-full"
                    style={{ height: `${15 + Math.sin(i * 0.5) * 15 + Math.cos(i * 0.3) * 10}px` }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">GEOMETRY: VECTOR BEZIER</span>
            <span className="text-rose-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> STYLE LOCKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <Palette className="w-3.5 h-3.5 text-rose-400" />
          <span>BAR WIDTH: 4px · SPACING: 2px</span>
        </div>
        <div className="text-[11px] font-mono text-rose-400 font-bold">
          CORNER RADIUS: 999px
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] WaveformImageViewer2: 4K 해상도 캔버스 커스텀 & 그라데이션 (CANVAS CUSTOM)
 */
export const WaveformImageViewer2: React.FC<ViewerProps> = () => {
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
          <Maximize2 className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            CANVAS & PALETTE MATRIX
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          4K ULTRA-HD (3840 x 1080)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">RENDER TARGET: 3840 x 1080</span>
              <span className="text-rose-400 font-bold">CYBER NEON GRADIENT</span>
            </div>

            {/* 3대 컬러 테마 팔레트 선택 */}
            <div className="grid grid-cols-3 gap-2">
              <div className="p-2 rounded-lg bg-black/60 border border-rose-500/60 font-mono text-[9px] flex flex-col gap-1">
                <span className="text-rose-300 font-bold">CYBER NEON</span>
                <div className="h-3 w-full rounded bg-gradient-to-r from-rose-500 via-purple-500 to-cyan-400" />
                <span className="text-white/40 text-[8px]">Rose ➔ Cyan</span>
              </div>

              <div className="p-2 rounded-lg bg-black/60 border border-white/10 font-mono text-[9px] flex flex-col gap-1">
                <span className="text-amber-300 font-bold">SUNSET VIBE</span>
                <div className="h-3 w-full rounded bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500" />
                <span className="text-white/40 text-[8px]">Amber ➔ Rose</span>
              </div>

              <div className="p-2 rounded-lg bg-black/60 border border-white/10 font-mono text-[9px] flex flex-col gap-1">
                <span className="text-slate-300 font-bold">MONOCHROME</span>
                <div className="h-3 w-full rounded bg-gradient-to-r from-white via-slate-400 to-slate-700" />
                <span className="text-white/40 text-[8px]">Swiss Clean</span>
              </div>
            </div>

            {/* 캔버스 DPI & 비율 요약 */}
            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>ASPECT: 32:9 ULTRA-WIDE</span>
              <span className="text-rose-400 font-bold">300 DPI PRINT QUALITY</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">COLOR SPACE: sRGB IEC61966-2.1</span>
            <span className="text-rose-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> CANVAS BOUND
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <span>CANVAS DIMENSIONS:</span>
          <span className="text-rose-400 font-bold">3840 x 1080 PX</span>
        </div>
        <div className="text-[11px] font-mono text-rose-400 font-bold">
          4K READY
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] WaveformImageViewer3: 32-bit 투명 알파 체커보드 배경 렌더링 (ALPHA CHANNEL)
 */
export const WaveformImageViewer3: React.FC<ViewerProps> = () => {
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
          <Sparkles className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            32-BIT ALPHA CHECKERBOARD
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          RGBA TRANSPARENCY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">ALPHA ENGINE: TRANSPARENT BG</span>
              <span className="text-rose-400 font-bold">DIRECT OVERLAY COMPATIBLE</span>
            </div>

            {/* 알파 체커보드 프리뷰 캔버스 */}
            <div 
              className="relative h-24 w-full rounded-lg border border-white/20 overflow-hidden flex items-center justify-center p-2"
              style={{
                backgroundImage: `
                  linear-gradient(45deg, #1e293b 25%, transparent 25%), 
                  linear-gradient(-45deg, #1e293b 25%, transparent 25%), 
                  linear-gradient(45deg, transparent 75%, #1e293b 75%), 
                  linear-gradient(-45deg, transparent 75%, #1e293b 75%)
                `,
                backgroundSize: '16px 16px',
                backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0px',
                backgroundColor: '#0f172a'
              }}
            >
              <div className="w-full flex items-center justify-between gap-[2px]">
                {Array.from({ length: 44 }).map((_, i) => {
                  const h = 20 + Math.sin(i * 0.4) * 35;
                  return (
                    <div
                      key={i}
                      className="flex-1 bg-gradient-to-t from-rose-500 to-amber-300 rounded-full shadow-[0_0_8px_rgba(244,63,94,0.6)]"
                      style={{ height: `${h}px` }}
                    />
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>YOUTUBE / PODCAST OVERLAY</span>
              <span className="text-rose-400 font-bold">NO CROPPING REQUIRED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">COMPOSITING: PRE-MULTIPLIED ALPHA</span>
            <span className="text-rose-400 font-bold flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> VERIFIED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <ImageIcon className="w-3.5 h-3.5 text-rose-400" />
          <span>TRANSPARENCY:</span>
          <span className="text-rose-400 font-bold">CLEAR ALPHA PNG</span>
        </div>
        <div className="text-[11px] font-mono text-rose-400 font-bold">
          PNG / SVG READY
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] WaveformImageViewer4: 고해상도 무손실 PNG / SVG 파형 그래픽 즉시 저장 (EXPORT)
 */
export const WaveformImageViewer4: React.FC<ViewerProps> = () => {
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
          <Download className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            GRAPHIC ASSET EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          4K PNG (3.2 MB) & SVG
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">EXPORT ASSET: WAVEFORM_4K_DUAL.PNG</span>
              <span className="text-rose-400 font-bold">LOSSLESS COMPRESSION</span>
            </div>

            {/* 완성된 파형 카드 */}
            <div className="p-2.5 rounded-lg bg-black/60 border border-rose-500/30 flex items-center gap-3">
              <div className="w-14 h-14 rounded-lg bg-slate-800 border border-white/10 flex items-center justify-center text-rose-400">
                <ImageIcon className="w-7 h-7" />
              </div>
              <div className="flex-1 font-mono text-[9px] space-y-1">
                <div className="text-white font-bold">WAVEFORM_4K_DUAL.PNG</div>
                <div className="text-white/50">3840 x 1080 · 300 DPI · 32-bit RGBA</div>
                <div className="text-emerald-400 flex items-center gap-1 font-bold">
                  <CheckCircle2 className="w-3 h-3" /> VECTOR SVG INCLUDED
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>PRO PHOTO & VIDEO SUITE COMPLIANT</span>
              <span className="text-rose-400 font-bold">READY TO DOWNLOAD</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">RENDER TIME: 0.04 SECONDS</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> EXPORT VERIFIED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <Download className="w-3.5 h-3.5 text-rose-400" />
          <span>FORMAT:</span>
          <span className="text-rose-400 font-bold">4K PNG & VECTOR SVG</span>
        </div>
        <div className="text-[11px] font-mono text-rose-400 font-bold flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          <span>INSTANT SAVE</span>
        </div>
      </div>
    </div>
  );
};

