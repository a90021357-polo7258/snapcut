// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/AspectPadViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR aspect-pad & presets
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Maximize2, 
  Film, 
  Palette, 
  Activity, 
  Cpu, 
  CheckCircle2, 
  Download, 
  Sparkles, 
  Layers,
  Smartphone,
  Square,
  Monitor
} from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] AspectPadViewer0: 비디오 비율 스캔 (SCAN)
 */
export const AspectPadViewer0: React.FC<ViewerProps> = () => {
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
          <Film className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ASPECT RATIO ANALYZER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          16:9 ➔ Widescreen
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE: LANDSCAPE_4K.MP4</span>
              <span className="text-amber-400 font-bold">16:9 (1920x1080)</span>
            </div>

            {/* 화면비 스캔 뷰파인더 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2.5 flex items-center justify-center">
              <div className="relative w-36 h-20 rounded bg-slate-800 border-2 border-amber-400/80 flex flex-col items-center justify-center">
                <span className="text-[10px] font-mono font-bold text-white">ORIGINAL VIDEO</span>
                <span className="text-[8px] font-mono text-amber-300">16:9 HORIZONTAL</span>
                <div className="absolute -top-2 left-2 px-1 rounded bg-amber-500 text-black text-[7px] font-mono font-bold">
                  RATIO: 1.77:1
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>NO CROP DISTORTION</span>
              <span className="text-emerald-400">PIXEL MATRIX 동결</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">RAW INPUT: 1920x1080</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> ASPECT PARSED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            RATIO SCAN: 16:9 LANDSCAPE READY FOR REFRAME
          </span>
        </div>
        <span className="font-mono text-[10px] text-amber-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 02] AspectPadViewer1: 타겟 비율 지정 (RATIO)
 */
export const AspectPadViewer1: React.FC<ViewerProps> = () => {
  const [targetRatio, setTargetRatio] = useState<'9:16' | '1:1' | '4:5'>('9:16');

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
          <Maximize2 className="w-3.5 h-3.5 text-orange-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            TARGET CANVAS RATIO SELECTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono text-[10px] font-black tracking-wide">
          {targetRatio} · Shorts / Reels
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-orange-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">TARGET CANVAS SELECTION</span>
              <span className="text-orange-400 font-bold">{targetRatio} RESOLUTION</span>
            </div>

            {/* 비율 선택 그리드 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex items-center justify-between gap-2">
              <button
                onClick={() => setTargetRatio('9:16')}
                className={`flex-1 h-full rounded-lg p-1.5 flex flex-col items-center justify-between text-center transition-all ${
                  targetRatio === '9:16'
                    ? 'bg-orange-500/30 border border-orange-400 text-white font-bold shadow-[0_0_10px_rgba(249,115,22,0.3)]'
                    : 'bg-slate-800/60 border border-white/10 text-white/60 hover:text-white'
                }`}
              >
                <Smartphone className="w-4 h-4 text-orange-400" />
                <span className="text-[10px] font-mono">9:16 세로</span>
                <span className="text-[7px] font-mono text-orange-300">쇼츠/릴스/틱톡</span>
              </button>

              <button
                onClick={() => setTargetRatio('1:1')}
                className={`flex-1 h-full rounded-lg p-1.5 flex flex-col items-center justify-between text-center transition-all ${
                  targetRatio === '1:1'
                    ? 'bg-orange-500/30 border border-orange-400 text-white font-bold shadow-[0_0_10px_rgba(249,115,22,0.3)]'
                    : 'bg-slate-800/60 border border-white/10 text-white/60 hover:text-white'
                }`}
              >
                <Square className="w-4 h-4 text-orange-400" />
                <span className="text-[10px] font-mono">1:1 정사각</span>
                <span className="text-[7px] font-mono text-orange-300">인스타 피드</span>
              </button>

              <button
                onClick={() => setTargetRatio('4:5')}
                className={`flex-1 h-full rounded-lg p-1.5 flex flex-col items-center justify-between text-center transition-all ${
                  targetRatio === '4:5'
                    ? 'bg-orange-500/30 border border-orange-400 text-white font-bold shadow-[0_0_10px_rgba(249,115,22,0.3)]'
                    : 'bg-slate-800/60 border border-white/10 text-white/60 hover:text-white'
                }`}
              >
                <Smartphone className="w-4 h-4 text-orange-400" />
                <span className="text-[10px] font-mono">4:5 버티컬</span>
                <span className="text-[7px] font-mono text-orange-300">페이스북/피드</span>
              </button>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>CANVAS ALIGNMENT: CENTER</span>
              <span className="text-emerald-400">SAFE MARGIN ALIGNED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">OUT SIZE: {targetRatio === '9:16' ? '1080x1920' : targetRatio === '1:1' ? '1080x1080' : '1080x1350'}</span>
            <span className="text-orange-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> CANVAS LOCKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-orange-400" />
          <span className="text-xs font-mono font-medium text-white/90">
            TARGET CANVAS: {targetRatio} SHORTS REFRAME
          </span>
        </div>
        <span className="font-mono text-[10px] text-orange-400 font-bold">{targetRatio}</span>
      </div>
    </div>
  );
};

/**
 * [STEP 03] AspectPadViewer2: 패딩 컬러 커스텀 (PADDING)
 */
export const AspectPadViewer2: React.FC<ViewerProps> = () => {
  const [padColor, setPadColor] = useState<'black' | 'white' | 'brand'>('black');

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
          <Palette className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PADDING COLOR PALETTE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          {padColor.toUpperCase()} BAR
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">LETTERBOX / PILLARBOX COLOR</span>
              <span className="text-amber-400 font-bold">{padColor === 'black' ? '#000000 (CINEMA)' : padColor === 'white' ? '#FFFFFF (CLEAN)' : '#FF4200 (BRAND)'}</span>
            </div>

            {/* 패딩 프리뷰 뷰포트 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex items-center justify-between gap-3">
              <div
                className={`w-16 h-full rounded border flex flex-col justify-between p-1 transition-colors ${
                  padColor === 'black'
                    ? 'bg-black border-white/20'
                    : padColor === 'white'
                    ? 'bg-white border-black/20 text-black'
                    : 'bg-[#FF4200] border-orange-400'
                }`}
              >
                <div className="h-2 rounded-sm bg-black/20" />
                <div className="h-6 rounded-sm bg-slate-800 border border-white/20 flex items-center justify-center text-[6px] font-mono text-white">
                  16:9 VIDEO
                </div>
                <div className="h-2 rounded-sm bg-black/20" />
              </div>

              {/* 컬러 프리셋 선택 */}
              <div className="flex-1 grid grid-cols-3 gap-1.5">
                {[
                  { key: 'black', label: 'CINEMATIC', hex: '#000000' },
                  { key: 'white', label: 'CLEAN WHITE', hex: '#FFFFFF' },
                  { key: 'brand', label: 'BRAND ORANGE', hex: '#FF4200' },
                ].map((item) => (
                  <button
                    key={item.key}
                    onClick={() => setPadColor(item.key as any)}
                    className={`py-2 rounded-lg border text-center transition-all ${
                      padColor === item.key
                        ? 'bg-amber-500/30 border-amber-400 text-white font-bold'
                        : 'bg-slate-800/60 border-white/10 text-white/60 hover:text-white'
                    }`}
                  >
                    <div
                      className="w-3 h-3 rounded-full mx-auto mb-1 border border-white/20"
                      style={{ backgroundColor: item.hex }}
                    />
                    <span className="block text-[8px] font-mono">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>CARD-NEWS CAPTION SPACE: READY</span>
              <span className="text-emerald-400">RGB COLOR ACCURATE</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">PADDING COLOR: {padColor.toUpperCase()}</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> COLOR LOCKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-mono font-medium text-white/90">
            PAD COLOR APPLIED: {padColor.toUpperCase()}
          </span>
        </div>
        <span className="font-mono text-[10px] text-amber-400 font-bold">READY</span>
      </div>
    </div>
  );
};

/**
 * [STEP 04] AspectPadViewer3: 하드웨어 패딩 렌더링 (RENDER)
 */
export const AspectPadViewer3: React.FC<ViewerProps> = () => {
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
            FFMPEG PADDING COMPOSITOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          SMOOTH · HIGH QUALITY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">WEBCODECS HARDWARE COMPOSITE</span>
              <span className="text-emerald-400 font-bold">1080x1920 (9:16)</span>
            </div>

            {/* 렌더링 게이지 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2.5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[9px] font-mono">
                <span className="text-white/60">AUDIO PASSTHROUGH: ORIGINAL TRACK</span>
                <span className="text-emerald-400 font-bold">SERVER ENGINE</span>
              </div>

              {/* 프로그레스 바 */}
              <div className="space-y-1.5">
                <div className="w-full h-2 rounded bg-slate-800 overflow-hidden relative">
                  <motion.div
                    animate={{ width: ['0%', '100%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 shadow-[0_0_8px_#34d399]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-[9px] font-mono text-emerald-300">
                <span>PAD FILTER: ACTIVE</span>
                <span>COLOR PROFILE: BT.709 PASSED</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>ORIGINAL SOUND: 320kbps AAC</span>
              <span className="text-emerald-400">NO AUDIO RE-ENCODE</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">CANVAS SYNCHRONIZED</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> PADDING COMPOSITED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-mono font-medium text-white/90">
            RENDER COMPLETE: 9:16 SHORTS CONTAINER READY
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">100%</span>
      </div>
    </div>
  );
};

/**
 * [STEP 05] AspectPadViewer4: 쇼츠 영상 저장 (EXPORT)
 */
export const AspectPadViewer4: React.FC<ViewerProps> = () => {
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
            SHORTS REFRAME VIDEO READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          9:16 1080x1920
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">EXPORT: LANDSCAPE_4K_shorts.mp4</span>
              <span className="text-emerald-400 font-bold">1080x1920 · 60 FPS</span>
            </div>

            {/* 다운로드 프리뷰 카드 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex items-center justify-between gap-3">
              <div className="w-14 h-14 rounded-lg bg-emerald-950/40 border border-emerald-500/40 flex flex-col items-center justify-center text-emerald-400">
                <Smartphone className="w-6 h-6 animate-pulse" />
                <span className="text-[7px] font-mono font-bold mt-1">9:16</span>
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-white font-bold">LANDSCAPE_4K_shorts.mp4</span>
                  <span className="text-emerald-400 font-bold">14.2 MB</span>
                </div>
                <div className="text-[9px] font-mono text-white/50">
                  REFRAME: 9:16 FULLSCREEN (NO CROP)
                </div>
                <div className="text-[9px] font-mono text-teal-300">
                  OPTIMIZED FOR YOUTUBE SHORTS & INSTA REELS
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
            READY TO SAVE: 14.2 MB SHORTS MP4
          </span>
        </div>
        <button className="px-3 py-1 rounded bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-mono font-bold transition-colors shadow-lg shadow-emerald-500/20">
          DOWNLOAD
        </button>
      </div>
    </div>
  );
};

