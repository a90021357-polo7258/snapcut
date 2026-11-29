// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/BurnSubtitlesViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR burn-subtitles
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Type, 
  Palette, 
  Flame, 
  Film, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  Smartphone, 
  Layers,
  Zap,
  Sliders
} from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] BurnSubtitlesViewer0: 영상 & 자막 트랙 마운트 (MOUNT)
 */
export const BurnSubtitlesViewer0: React.FC<ViewerProps> = () => {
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
          <Layers className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            VIDEO & SUBTITLE TRACK BINDER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          INPUTS MOUNTED (1080p 60FPS)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">BINDING: VIDEO + ASS/SRT</span>
              <span className="text-amber-400 font-bold">READY FOR PIXEL INK</span>
            </div>

            {/* 마운트된 비디오 + 자막 카드 */}
            <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2">
              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5 text-[10px] font-mono">
                <div className="flex items-center gap-2">
                  <Film className="w-4 h-4 text-amber-400" />
                  <div>
                    <p className="text-white font-medium">Shorts_Source.mp4</p>
                    <p className="text-[8px] text-white/40">1080x1920 (9:16 VERTICAL) • 60 FPS</p>
                  </div>
                </div>
                <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[8px] font-bold">
                  BASE VIDEO
                </span>
              </div>

              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-cyan-500/30 text-[10px] font-mono">
                <div className="flex items-center gap-2">
                  <Type className="w-4 h-4 text-cyan-400" />
                  <div>
                    <p className="text-cyan-200 font-medium">captions_master.srt</p>
                    <p className="text-[8px] text-cyan-300/60">UTF-8 • 48 CUES • TIMECODE MATCHED</p>
                  </div>
                </div>
                <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[8px] font-bold">
                  SUBTITLE TRACK
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>RENDER FILTER: LIBASS HARDBURN</span>
              <span className="text-emerald-400 font-bold">FONT STYLE ALIGNED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SUBTITLE RESOLVER INITIALIZED</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> TRACKS LOCKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            VIDEO & SUBTITLE STREAMS PAIRED: READY FOR STYLE PRESETS
          </span>
        </div>
        <span className="font-mono text-[10px] text-amber-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 02] BurnSubtitlesViewer1: 4대 타이포그래피 프리셋 선택 (STYLE)
 */
export const BurnSubtitlesViewer1: React.FC<ViewerProps> = () => {
  const [stylePreset, setStylePreset] = useState<'shorts' | 'minimal' | 'box' | 'neon'>('shorts');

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
          <Palette className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            TYPOGRAPHY PRESET SELECTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          {stylePreset.toUpperCase()} STYLE ACTIVE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">FONT: PRETENDARD BLACK (VECTOR)</span>
              <span className="text-cyan-400 font-bold">PRESET APPLIED</span>
            </div>

            {/* 4대 스타일 프리셋 버튼들 */}
            <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2">
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setStylePreset('shorts')}
                  className={`p-1.5 rounded-lg border font-mono text-[9px] font-bold text-center transition-all ${
                    stylePreset === 'shorts'
                      ? 'border-yellow-400 bg-yellow-500/20 text-yellow-300'
                      : 'border-white/10 bg-slate-800/60 text-white/60'
                  }`}
                >
                  🟡 숏폼 옐로우 (Black Stroke)
                </button>
                <button
                  type="button"
                  onClick={() => setStylePreset('minimal')}
                  className={`p-1.5 rounded-lg border font-mono text-[9px] font-bold text-center transition-all ${
                    stylePreset === 'minimal'
                      ? 'border-white bg-white/20 text-white'
                      : 'border-white/10 bg-slate-800/60 text-white/60'
                  }`}
                >
                  ⚪ 미니멀 화이트 (Clean Shadow)
                </button>
                <button
                  type="button"
                  onClick={() => setStylePreset('box')}
                  className={`p-1.5 rounded-lg border font-mono text-[9px] font-bold text-center transition-all ${
                    stylePreset === 'box'
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                      : 'border-white/10 bg-slate-800/60 text-white/60'
                  }`}
                >
                  ⬛ 시네마 블랙 박스 (Solid Box)
                </button>
                <button
                  type="button"
                  onClick={() => setStylePreset('neon')}
                  className={`p-1.5 rounded-lg border font-mono text-[9px] font-bold text-center transition-all ${
                    stylePreset === 'neon'
                      ? 'border-cyan-400 bg-cyan-500/20 text-cyan-300'
                      : 'border-white/10 bg-slate-800/60 text-white/60'
                  }`}
                >
                  💠 사이버 네온 (Cyan Glow)
                </button>
              </div>

              {/* 프리셋 미리보기 텍스트 */}
              <div className="h-8 rounded bg-slate-950 flex items-center justify-center border border-white/5">
                {stylePreset === 'shorts' && (
                  <span className="text-yellow-300 font-extrabold text-[12px] [text-shadow:_-1px_-1px_0_#000,_1px_-1px_0_#000,_-1px_1px_0_#000,_1px_1px_0_#000]">
                    "숏폼 영상 바이럴 자막 스타일"
                  </span>
                )}
                {stylePreset === 'minimal' && (
                  <span className="text-white font-semibold text-[11px] drop-shadow-md">
                    "미니멀하고 깔끔한 화이트 자막"
                  </span>
                )}
                {stylePreset === 'box' && (
                  <span className="px-2 py-0.5 bg-black/90 text-white font-medium text-[10px] rounded">
                    "가독성 극대화 블랙 박스 자막"
                  </span>
                )}
                {stylePreset === 'neon' && (
                  <span className="text-cyan-300 font-bold text-[11px] [text-shadow:0_0_8px_#06b6d4]">
                    "감각적인 사이버 네온 발광 자막"
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>STROKE THICKNESS: 2.5px</span>
              <span className="text-cyan-400 font-bold">MOBILE SAFE ZONE ALIGNED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">STYLE PRESET COMPILED</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> FONT INJECTED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            TYPOGRAPHY VECTOR GLYPHS COMPILED FOR PIXEL HARDBURN
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 03] BurnSubtitlesViewer2: 픽셀 레벨 영구 하드번 렌더링 (BURN)
 */
export const BurnSubtitlesViewer2: React.FC<ViewerProps> = () => {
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
          <Flame className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            LIBASS PIXEL HARDBURN ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          HARDCODED SUBTITLE BURN
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">OPERATION: PIXEL COMPOSITOR</span>
              <span className="text-rose-400 font-bold">SUB-PIXEL ANTI-ALIASING</span>
            </div>

            {/* 픽셀 확대 하드번 가시화 */}
            <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-white/80">PIXEL BURNING PROCESS:</span>
                <span className="text-rose-300 font-bold">GLYPH MATRIX FUSION</span>
              </div>

              {/* 하드번 시각화 바 */}
              <div className="relative h-10 bg-slate-950 rounded-lg border border-rose-500/30 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(#f43f5e15_1px,transparent_1px)] bg-[size:8px_8px]" />
                <span className="relative z-10 font-mono text-[10px] text-white font-bold flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-rose-400 animate-bounce" />
                  PIXEL INK PERMANENTLY BURNED INTO FRAME BUFFER
                </span>
              </div>

              <div className="flex items-center justify-between text-[8px] font-mono text-white/50">
                <span>TIKTOK/REELS FONT LOSS: 0%</span>
                <span>PLAYER INDEPENDENT</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>HARDWARE ENCODER: NVENC / QSV</span>
              <span className="text-rose-400 font-bold">FRAME RATE 60FPS</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">COMMAND: -vf "subtitles=captions.srt"</span>
            <span className="text-rose-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> PIXELS HARD-FUSED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-rose-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            SUBTITLES INKED INTO VIDEO PIXELS: BULLETPROOF ON ALL PLATFORMS
          </span>
        </div>
        <span className="font-mono text-[10px] text-rose-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 04] BurnSubtitlesViewer3: 실시간 숏폼 모바일 뷰어 검증 (PREVIEW)
 */
export const BurnSubtitlesViewer3: React.FC<ViewerProps> = () => {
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
          <Smartphone className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            MOBILE SHORT-FORM VALIDATOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          TIKTOK & REELS SAFE ZONE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-2.5 flex flex-col justify-between">
            {/* 숏폼 모바일 프레임 */}
            <div className="relative h-28 bg-slate-950 rounded-lg border border-white/10 flex items-center justify-center overflow-hidden">
              <div className="relative w-24 h-full bg-slate-900 border-x border-cyan-500/40 flex flex-col justify-between p-1.5 text-center">
                <span className="text-[7px] font-mono text-white/40">9:16 FEED</span>
                {/* 번인 자막 */}
                <div className="my-auto px-1 py-0.5 rounded bg-black/80 border border-yellow-400/60 shadow-lg">
                  <span className="text-yellow-300 font-extrabold text-[8px] block">
                    인기 급상승 숏폼
                  </span>
                  <span className="text-white font-bold text-[7px] block">
                    고정 각인 자막
                  </span>
                </div>
                <span className="text-[6px] font-mono text-emerald-400">SAFE ZONE OK</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50 pt-1">
              <span>SAFE MARGIN: 120px BOTTOM</span>
              <span className="text-cyan-400 font-bold">NO UI OVERLAP</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">FRAME INTEGRITY VERIFIED</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> VISUAL APPROVED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            SAFE ZONE INSPECTION COMPLETED: READY FOR MASTER PACKING
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 05] BurnSubtitlesViewer4: 영구 번인 비디오 저장 (EXPORT)
 */
export const BurnSubtitlesViewer4: React.FC<ViewerProps> = () => {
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
            BURNED MASTER VIDEO READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          PERMANENT HARDCODED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">TARGET: BURNED_SHORTS_1080P.MP4</span>
              <span className="text-emerald-400 font-bold">EXPORT READY</span>
            </div>

            {/* 다운로드 카드 및 세부 스펙 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2.5 flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <Film className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-mono font-bold text-white">HARD-BURNED MP4</span>
                </div>
                <p className="text-[10px] font-mono text-emerald-300">
                  RESOLUTION: 1080x1920 • 60 FPS • CRF 18
                </p>
                <p className="text-[9px] font-mono text-white/50">
                  FILE SIZE: 52.8 MB • FONT EMBEDDED
                </p>
              </div>

              <div className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-black font-mono font-black text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-500/20 hover:scale-105 transition-transform cursor-pointer">
                <Download className="w-3.5 h-3.5 text-black" />
                <span>SAVE MP4</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>HARDWARE ACCELERATION: ACTIVE</span>
              <span className="text-emerald-400 font-bold">TIKTOK / REELS READY</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">CONTAINER: MP4 / H.264 / AAC</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> HARD-BURNED COMPLETE
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-xs font-mono font-medium text-white/90">
            SUBTITLE BURN-IN FINISHED: DIRECT DOWNLOAD READY
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

