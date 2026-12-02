// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/WatermarkVideoViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR watermark-video & presets
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Stamp, 
  Film, 
  Sparkles, 
  Activity, 
  Cpu, 
  CheckCircle2, 
  Download, 
  Layers,
  Sliders,
  ShieldCheck,
  Grid3X3,
  Image as ImageIcon
} from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] WatermarkVideoViewer0: 로고/텍스트 레이어 로드 (LAYER LOAD)
 */
export const WatermarkVideoViewer0: React.FC<ViewerProps> = () => {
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
          <Stamp className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            WATERMARK LAYER LOADER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          RGBA Alpha 32-Bit
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">WATERMARK ASSET: BRAND_LOGO.PNG</span>
              <span className="text-rose-400 font-bold">TRANSPARENT PNG</span>
            </div>

            {/* 투명 체커보드 로고 로더 뷰포트 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex items-center justify-center gap-4">
              {/* 투명 배경 체커보드 */}
              <div 
                className="w-20 h-16 rounded border border-rose-500/40 flex items-center justify-center relative overflow-hidden"
                style={{
                  backgroundImage: 'radial-gradient(#ffffff20 1px, transparent 1px)',
                  backgroundSize: '8px 8px'
                }}
              >
                <div className="px-2 py-1 rounded bg-rose-500 text-white font-mono text-[9px] font-extrabold shadow-lg">
                  BRAND©
                </div>
                <span className="absolute bottom-1 text-[6px] font-mono text-rose-300">
                  ALPHA CHANNEL
                </span>
              </div>

              <div className="flex-1 space-y-1 text-left font-mono">
                <div className="text-[10px] text-white font-bold">32-BIT RGBA COLOR</div>
                <div className="text-[8px] text-white/50">CLEAN VECTOR / PNG SCALING</div>
                <div className="text-[8px] text-emerald-400">CLEAN ANTI-ALIASED EDGES</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>CLEAN TRANSPARENT EDGES</span>
              <span className="text-emerald-400">VIDEO STREAM LOADED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">LAYER: WATERMARK 01</span>
            <span className="text-rose-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> ASSET MOUNTED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-rose-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            LOADER: TRANSPARENT LOGO READY FOR OVERLAY
          </span>
        </div>
        <span className="font-mono text-[10px] text-rose-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 02] WatermarkVideoViewer1: 9개 앵커 위치 스냅 (POSITION)
 */
export const WatermarkVideoViewer1: React.FC<ViewerProps> = () => {
  const [anchor, setAnchor] = useState<number>(2); // 0~8 (default: 2 = Top-Right)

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
          <Grid3X3 className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            9-ANCHOR SMART SNAP MATRIX
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          Anchor #{anchor + 1} Selected
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SMART POSITION SNAP</span>
              <span className="text-rose-400 font-bold">
                {anchor === 0 ? 'TOP-LEFT' : anchor === 1 ? 'TOP-CENTER' : anchor === 2 ? 'TOP-RIGHT' :
                 anchor === 3 ? 'MID-LEFT' : anchor === 4 ? 'CENTER' : anchor === 5 ? 'MID-RIGHT' :
                 anchor === 6 ? 'BOT-LEFT' : anchor === 7 ? 'BOT-CENTER' : 'BOT-RIGHT'}
              </span>
            </div>

            {/* 3x3 앵커 매트릭스 그리드 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex items-center justify-center">
              <div className="w-48 h-16 grid grid-cols-3 gap-1 bg-slate-800/80 p-1 rounded-lg border border-white/10">
                {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <button
                    key={i}
                    onClick={() => setAnchor(i)}
                    className={`rounded flex items-center justify-center text-[8px] font-mono transition-all ${
                      anchor === i
                        ? 'bg-rose-500 text-white font-extrabold shadow-[0_0_8px_#f43f5e]'
                        : 'bg-black/50 text-white/40 hover:text-white hover:bg-slate-700'
                    }`}
                  >
                    {i === 2 ? 'LOGO' : i + 1}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>MARGIN OFFSET: X:24px / Y:24px</span>
              <span className="text-emerald-400">SAFE AREA LOCKED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">POSITION SNAPPED</span>
            <span className="text-rose-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> ANCHOR FIXED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <Grid3X3 className="w-4 h-4 text-rose-400" />
          <span className="text-xs font-mono font-medium text-white/90">
            SNAP MATRIX: FIXED TO TOP-RIGHT SAFE MARGIN
          </span>
        </div>
        <span className="font-mono text-[10px] text-rose-400 font-bold">SNAPPED</span>
      </div>
    </div>
  );
};

/**
 * [STEP 03] WatermarkVideoViewer2: 투명도 & 크기 정밀 제어 (OPACITY)
 */
export const WatermarkVideoViewer2: React.FC<ViewerProps> = () => {
  const [opacity, setOpacity] = useState<number>(35);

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
          <Sliders className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ALPHA BLENDING & SCALE SLIDER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          {opacity}% Opacity · Scale 1.0x
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">ALPHA COMPOSITING CONTROL</span>
              <span className="text-rose-400 font-bold">{opacity}% SUBTLE BLEND</span>
            </div>

            {/* 투명도 조절 패널 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[9px] font-mono text-white/50">
                <span>OPACITY PRESETS</span>
                <span className="text-rose-300 font-bold">CURRENT: {opacity}%</span>
              </div>

              {/* 투명도 프리셋 3종 */}
              <div className="grid grid-cols-3 gap-2">
                {[20, 35, 75].map((op) => (
                  <button
                    key={op}
                    onClick={() => setOpacity(op)}
                    className={`py-1.5 rounded-lg border text-center transition-all ${
                      opacity === op
                        ? 'bg-rose-500/30 border-rose-400 text-white font-bold shadow-[0_0_10px_rgba(244,63,94,0.3)]'
                        : 'bg-slate-800/60 border-white/10 text-white/60 hover:text-white'
                    }`}
                  >
                    <span className="block text-[10px] font-mono">{op}%</span>
                    <span className="block text-[7px] font-mono text-rose-300">
                      {op === 20 ? 'GHOST' : op === 35 ? 'BALANCED' : 'HIGH DEF'}
                    </span>
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between text-[9px] font-mono text-rose-300">
                <span>DROP SHADOW: 2px SOFT BLUR</span>
                <span>ANTI-PIRACY EMBEDDED</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>NON-INTRUSIVE POSITION</span>
              <span className="text-emerald-400">BALANCED VISIBILITY</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">OPACITY: {opacity}%</span>
            <span className="text-rose-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> BLEND BALANCED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-rose-400" />
          <span className="text-xs font-mono font-medium text-white/90">
            BLENDING: {opacity}% SEMI-TRANSPARENT BRAND OVERLAY
          </span>
        </div>
        <span className="font-mono text-[10px] text-rose-400 font-bold">{opacity}%</span>
      </div>
    </div>
  );
};

/**
 * [STEP 04] WatermarkVideoViewer3: 실시간 비디오 컴포지팅 (PREVIEW)
 */
export const WatermarkVideoViewer3: React.FC<ViewerProps> = () => {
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
            LIVE OVERLAY COMPOSITOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          FFmpeg Overlay
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">LIVE PLAYBACK WITH WATERMARK</span>
              <span className="text-emerald-400 font-bold">OVERLAY VERIFIED</span>
            </div>

            {/* 재생 중 워터마크 고정 프리뷰 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex items-center justify-between relative overflow-hidden">
              <div className="w-full h-full rounded bg-slate-800/80 flex items-center justify-center relative">
                <span className="text-[10px] font-mono text-white/50">4K CINEMATIC PLAYBACK STREAM</span>
                
                {/* 우상단에 각인된 워터마크 로고 */}
                <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-rose-500/80 text-white font-mono text-[8px] font-bold shadow-md border border-white/20 animate-pulse">
                  BRAND©
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>SCRUB TRACKING: SYNCED</span>
              <span className="text-emerald-400">HARDWARE LOCKED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">COMPOSITE PIPELINE: ACTIVE</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> TIMELINE SYNCHRONIZED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-mono font-medium text-white/90">
            COMPOSITING: FRAME OVERLAY FUSION
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">100%</span>
      </div>
    </div>
  );
};

/**
 * [STEP 05] WatermarkVideoViewer4: 하드웨어 가속 버닝 패킹 (EXPORT)
 */
export const WatermarkVideoViewer4: React.FC<ViewerProps> = () => {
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
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            BURNED-IN WATERMARK EXPORT READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          BRANDED MP4
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">EXPORT: CINEMATIC_watermarked.mp4</span>
              <span className="text-emerald-400 font-bold">OVERLAY BURNED-IN</span>
            </div>

            {/* 다운로드 프리뷰 카드 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex items-center justify-between gap-3">
              <div className="w-14 h-14 rounded-lg bg-emerald-950/40 border border-emerald-500/40 flex flex-col items-center justify-center text-emerald-400">
                <Stamp className="w-6 h-6 animate-pulse" />
                <span className="text-[7px] font-mono font-bold mt-1">PROTECTED</span>
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-white font-bold">CINEMATIC_watermarked.mp4</span>
                  <span className="text-emerald-400 font-bold">24.5 MB</span>
                </div>
                <div className="text-[9px] font-mono text-white/50">
                  PIXEL LEVEL BURN-IN (CANNOT BE REMOVED)
                </div>
                <div className="text-[9px] font-mono text-teal-300">
                  COPYRIGHT SECURED: BRAND© TOP-RIGHT
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>AUTO-DELETE (~1H)</span>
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
            READY TO SAVE: 24.5 MB PROTECTED MP4
          </span>
        </div>
        <button className="px-3 py-1 rounded bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-mono font-bold transition-colors shadow-lg shadow-emerald-500/20">
          DOWNLOAD
        </button>
      </div>
    </div>
  );
};

