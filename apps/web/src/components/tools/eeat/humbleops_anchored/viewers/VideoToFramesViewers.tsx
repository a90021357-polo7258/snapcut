// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/VideoToFramesViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR video-to-frames & presets
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileImage, 
  Film, 
  Activity, 
  Cpu, 
  CheckCircle2, 
  Download, 
  Sparkles, 
  Layers,
  Sliders,
  Archive,
  Image as ImageIcon,
  Grid
} from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] VideoToFramesViewer0: 비디오 마운트 (MOUNT)
 */
export const VideoToFramesViewer0: React.FC<ViewerProps> = () => {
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
          <Film className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            VIDEO FRAME CONTAINER SCANNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          HTTPS · 1H Delete
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE: 4K_CINEMATIC_RAW.mp4</span>
              <span className="text-blue-400 font-bold">TOTAL: 720 FRAMES</span>
            </div>

            {/* 비디오 프레임 컨테이너 뷰어 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2.5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[9px] font-mono text-white/50">
                <span>DURATION: 12.0s</span>
                <span className="text-amber-300 font-bold">3840x2160 (4K UHD)</span>
                <span>FPS: 60.00</span>
              </div>

              {/* 타임라인 I/P/B 맵 */}
              <div className="relative h-6 bg-slate-800 rounded-md overflow-hidden flex items-center px-1 gap-1">
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className={`flex-1 h-4 rounded-sm border flex items-center justify-center text-[6px] font-mono ${
                      i % 4 === 0
                        ? 'bg-blue-500/30 border-blue-400 text-blue-300 font-bold'
                        : 'bg-slate-700/60 border-white/10 text-white/40'
                    }`}
                  >
                    {i % 4 === 0 ? 'I' : 'P'}
                  </div>
                ))}
                <motion.div
                  animate={{ left: ['0%', '100%'] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                  className="absolute top-0 bottom-0 w-0.5 bg-blue-300 shadow-[0_0_8px_#60a5fa]"
                />
              </div>

              <div className="flex items-center justify-between text-[9px] font-mono text-blue-300">
                <span>INDEXED: 100% (720/720)</span>
                <span>SEEK MODE: FRAME-EXACT</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>COLOR SPACE: BT.709</span>
              <span className="text-emerald-400">RAM BUFFER 0.05s</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">FRAME MAPPING COMPLETE</span>
            <span className="text-blue-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> READY FOR EXTRACTION
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            PARSER: 720 FRAMES MOUNTED IN MEMORY
          </span>
        </div>
        <span className="font-mono text-[10px] text-blue-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 02] VideoToFramesViewer1: 추출 간격 지정 (INTERVAL)
 */
export const VideoToFramesViewer1: React.FC<ViewerProps> = () => {
  const [intervalMode, setIntervalMode] = useState<'1s' | '0.5s' | 'all'>('1s');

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
          <Sliders className="w-3.5 h-3.5 text-indigo-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            FRAME EXTRACTION INTERVAL SELECTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          {intervalMode === '1s' ? '12 Images' : intervalMode === '0.5s' ? '24 Images' : '720 Images'}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SAMPLING CONFIGURATION</span>
              <span className="text-indigo-400 font-bold">
                {intervalMode === '1s' ? 'EVERY 1.0s (1 FPS)' : intervalMode === '0.5s' ? 'EVERY 0.5s (2 FPS)' : 'EVERY FRAME (60 FPS)'}
              </span>
            </div>

            {/* 간격 프리셋 탭 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[9px] font-mono text-white/50">
                <span>EXTRACTION PRESET</span>
                <span className="text-amber-300 font-bold">EST. OUTPUT COUNT</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[
                  { key: '1s', label: '1초에 1장', count: '12 IMAGES', sub: 'HIGHLIGHTS' },
                  { key: '0.5s', label: '1초에 2장', count: '24 IMAGES', sub: 'MODERATE' },
                  { key: 'all', label: '모든 프레임', count: '720 IMAGES', sub: 'BURST 60FPS' },
                ].map((item) => (
                  <button
                    key={item.key}
                    onClick={() => setIntervalMode(item.key as any)}
                    className={`py-1.5 rounded-lg border text-center transition-all ${
                      intervalMode === item.key
                        ? 'bg-indigo-500/30 border-indigo-400 text-white font-bold shadow-[0_0_10px_rgba(99,102,241,0.3)]'
                        : 'bg-slate-800/60 border-white/10 text-white/60 hover:text-white'
                    }`}
                  >
                    <span className="block text-[10px] font-mono">{item.label}</span>
                    <span className="block text-[8px] font-mono text-indigo-300 font-bold">{item.count}</span>
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between text-[9px] font-mono text-indigo-300">
                <span>IN-OUT TRIM RANGE: 00:00 ➔ 00:12</span>
                <span>DEDUPED FRAME LIST</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>OUTPUT RESOLUTION: 3840x2160 (1:1 UNALTERED)</span>
              <span className="text-emerald-400">EST. ZIP: ~36 MB</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SELECTED: {intervalMode.toUpperCase()} INTERVAL</span>
            <span className="text-indigo-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> INTERVAL LOCKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-mono font-medium text-white/90">
            SAMPLING: {intervalMode === '1s' ? '12 FRAMES' : intervalMode === '0.5s' ? '24 FRAMES' : '720 FRAMES'} SELECTED
          </span>
        </div>
        <span className="font-mono text-[10px] text-indigo-400 font-bold">READY</span>
      </div>
    </div>
  );
};

/**
 * [STEP 03] VideoToFramesViewer2: 포맷 & 화질 선택 (FORMAT)
 */
export const VideoToFramesViewer2: React.FC<ViewerProps> = () => {
  const [format, setFormat] = useState<'png' | 'jpg'>('png');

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
          <ImageIcon className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            IMAGE FORMAT & QUALITY PIPELINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          {format.toUpperCase()} · 4K 1:1
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">TARGET IMAGE CODEC</span>
              <span className="text-blue-400 font-bold">{format === 'png' ? 'LOSSLESS 24-BIT PNG' : 'HIGH-QUALITY JPG (92%)'}</span>
            </div>

            {/* 포맷 토글 패널 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex items-center justify-between gap-2">
              <button
                onClick={() => setFormat('png')}
                className={`flex-1 h-full rounded-lg p-2 flex flex-col justify-between text-left transition-all ${
                  format === 'png'
                    ? 'bg-blue-950/40 border border-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.3)]'
                    : 'bg-slate-800/60 border border-white/10 opacity-70 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold text-white">PNG (무손실)</span>
                  <span className="text-[8px] font-mono text-emerald-400">PNG FORMAT</span>
                </div>
                <span className="text-[8px] font-mono text-white/50">투명 알파 채널 및 4K 픽셀 1:1 보존</span>
                <span className="text-[8px] font-mono text-blue-300">권장: 그래픽 / 정밀 분석</span>
              </button>

              <button
                onClick={() => setFormat('jpg')}
                className={`flex-1 h-full rounded-lg p-2 flex flex-col justify-between text-left transition-all ${
                  format === 'jpg'
                    ? 'bg-blue-950/40 border border-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.3)]'
                    : 'bg-slate-800/60 border border-white/10 opacity-70 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold text-white">JPG (초경량)</span>
                  <span className="text-[8px] font-mono text-amber-400">-70% DIET</span>
                </div>
                <span className="text-[8px] font-mono text-white/50">대량 프레임 고속 저장 및 압축</span>
                <span className="text-[8px] font-mono text-blue-300">권장: AI 데이터셋 / 앨범</span>
              </button>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>COLOR PROFILE: Display-P3 계승</span>
              <span className="text-emerald-400">SHARP FRAME CAPTURE</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SELECTED: .{format.toUpperCase()}</span>
            <span className="text-blue-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> ENCODER READY
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-blue-400" />
          <span className="text-xs font-mono font-medium text-white/90">
            PIXEL MATRIX: 3840x2160 고해상도 프레임 추출
          </span>
        </div>
        <span className="font-mono text-[10px] text-blue-400 font-bold">LOCKED</span>
      </div>
    </div>
  );
};

/**
 * [STEP 04] VideoToFramesViewer3: 병렬 프레임 추출 (EXTRACT)
 */
export const VideoToFramesViewer3: React.FC<ViewerProps> = () => {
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
          <Cpu className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SERVER PARALLEL FRAME EXTRACTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          24/24 Rendered
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">HARDWARE ACCELERATED EXTRACTION</span>
              <span className="text-cyan-400 font-bold">100% COMPLETE</span>
            </div>

            {/* 실시간 프레임 썸네일 스트립 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[8px] font-mono text-white/50">
                <span>FILE NAMING: frame_0001.png ➔ frame_0024.png</span>
                <span className="text-emerald-400">PIPELINE: FFMPEG</span>
              </div>

              {/* 프레임 썸네일 그리드 */}
              <div className="grid grid-cols-6 gap-1 py-1">
                {[1, 2, 3, 4, 5, 6].map((idx) => (
                  <div
                    key={idx}
                    className="h-8 rounded bg-slate-800/90 border border-cyan-500/40 flex flex-col items-center justify-center text-[7px] font-mono text-cyan-300 relative overflow-hidden"
                  >
                    <span>#00{idx * 4}</span>
                    <span className="text-[6px] text-white/40">4K</span>
                    <div className="absolute inset-x-0 bottom-0 h-0.5 bg-emerald-400" />
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between text-[9px] font-mono text-cyan-300">
                <span>SERVER PIPELINE: BATCH EXTRACT</span>
                <span>FULL SEQUENCE READY</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>PROGRESS: 24/24 FRAMES CAPTURED</span>
              <span className="text-emerald-400 font-bold">0.12s TIME ELAPSED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">ALL FRAMES PARALLEL ENCODED</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> BATCH BUFFER READY
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <Grid className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-mono font-medium text-white/90">
            BATCH RENDER: 24 HI-RES FRAMES CAPTURED
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">100%</span>
      </div>
    </div>
  );
};

/**
 * [STEP 05] VideoToFramesViewer4: ZIP 번들 저장 (EXPORT)
 */
export const VideoToFramesViewer4: React.FC<ViewerProps> = () => {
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
          <Archive className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ZIP BUNDLE PACKAGE READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          24 Images · ZIP
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">PACKAGE: 4K_CINEMATIC_RAW_frames.zip</span>
              <span className="text-emerald-400 font-bold">36.2 MB</span>
            </div>

            {/* 다운로드 프리뷰 카드 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex items-center justify-between gap-3">
              <div className="w-14 h-14 rounded-lg bg-emerald-950/40 border border-emerald-500/40 flex flex-col items-center justify-center text-emerald-400">
                <Archive className="w-6 h-6 animate-pulse" />
                <span className="text-[7px] font-mono font-bold mt-1">ZIP BUNDLE</span>
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-white font-bold">4K_CINEMATIC_RAW_frames.zip</span>
                  <span className="text-emerald-400 font-bold">24 IMAGES</span>
                </div>
                <div className="text-[9px] font-mono text-white/50">
                  RESOLUTION: 3840x2160 (4K PNG EXTRACT)
                </div>
                <div className="text-[9px] font-mono text-teal-300">
                  NAMING: frame_0001.png ~ frame_0024.png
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
            READY TO SAVE: 36.2 MB ZIP BUNDLE
          </span>
        </div>
        <button className="px-3 py-1 rounded bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-mono font-bold transition-colors shadow-lg shadow-emerald-500/20">
          DOWNLOAD ZIP
        </button>
      </div>
    </div>
  );
};

