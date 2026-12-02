// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/VideoColorViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR video-color
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Palette, 
  Sun, 
  Sliders, 
  Zap, 
  CheckCircle2, 
  Download, 
  Sparkles, 
  Layers,
  Contrast,
  Activity
} from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] VideoColorViewer0: 비디오 색역 스캔 (SCAN)
 */
export const VideoColorViewer0: React.FC<ViewerProps> = () => {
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
          <Palette className="w-3.5 h-3.5 text-sky-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            REC.709 GAMUT & HISTOGRAM ANALYZER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono text-[10px] font-black tracking-wide">
          Color Scanned
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-sky-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">COLOR SPACE: BT.709 (sRGB)</span>
              <span className="text-sky-400 font-bold">10-BIT LUMINANCE MAP</span>
            </div>

            {/* RGB 채널 히스토그램 시각화 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex items-end justify-between gap-1 overflow-hidden">
              {Array.from({ length: 24 }).map((_, idx) => {
                const rH = Math.sin((idx / 24) * Math.PI) * 45 + 10;
                const gH = Math.sin(((idx + 4) / 24) * Math.PI) * 40 + 8;
                const bH = Math.sin(((idx + 8) / 24) * Math.PI) * 50 + 12;
                return (
                  <div key={idx} className="flex-1 flex items-end justify-center gap-0.5 h-full">
                    <motion.div
                      animate={{ height: [`${rH}px`, `${rH * 0.8}px`, `${rH}px`] }}
                      transition={{ duration: 2, repeat: Infinity, delay: idx * 0.03 }}
                      className="w-1 bg-rose-500/70 rounded-t-xs"
                    />
                    <motion.div
                      animate={{ height: [`${gH}px`, `${gH * 0.85}px`, `${gH}px`] }}
                      transition={{ duration: 2, repeat: Infinity, delay: idx * 0.03 + 0.2 }}
                      className="w-1 bg-emerald-500/70 rounded-t-xs"
                    />
                    <motion.div
                      animate={{ height: [`${bH}px`, `${bH * 0.75}px`, `${bH}px`] }}
                      transition={{ duration: 2, repeat: Infinity, delay: idx * 0.03 + 0.4 }}
                      className="w-1 bg-sky-500/70 rounded-t-xs"
                    />
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>LUMA RANGE: 16-235 (LIMITED ➔ FULL)</span>
              <span className="text-emerald-400">DYNAMIC RANGE: OK</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">COLOR DEPTH: 10-BIT 4:2:0</span>
            <span className="text-sky-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> HISTOGRAM SCAN COMPLETED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-sky-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            원본 비디오 색역 및 RGB 히스토그램 분석 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-sky-500/20 text-sky-300 font-mono text-[10px] font-bold border border-sky-500/30">
            COLOR SCANNED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] VideoColorViewer1: 시네마틱 프리셋 매핑 (PRESET)
 */
export const VideoColorViewer1: React.FC<ViewerProps> = () => {
  const [preset, setPreset] = useState<'teal' | 'golden' | 'vivid' | 'mono'>('teal');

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
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            CINEMATIC 3D-LUT PRESET MAPPING
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          Hollywood 3D-LUT
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">COLOR GRADE STYLE</span>
              <span className="text-amber-400 font-bold uppercase">{preset} LOOK</span>
            </div>

            {/* 프리셋 버튼 덱 */}
            <div className="grid grid-cols-4 gap-1.5">
              {[
                { id: 'teal', label: '틸&오렌지', sub: 'Teal & Orange', color: 'from-cyan-500 to-amber-500' },
                { id: 'golden', label: '골든아워', sub: 'Golden Hour', color: 'from-amber-400 to-rose-500' },
                { id: 'vivid', label: '비비드 HDR', sub: 'Vivid Pop', color: 'from-emerald-400 to-indigo-500' },
                { id: 'mono', label: '모노 누아르', sub: 'Film Noir', color: 'from-slate-200 to-slate-800' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setPreset(item.id as any)}
                  className={`p-2 rounded-xl border flex flex-col items-center justify-between transition-all ${
                    preset === item.id
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.25)] scale-105'
                      : 'bg-black/60 border-white/10 text-white/60 hover:bg-white/10'
                  }`}
                >
                  <div className={`w-full h-4 rounded-md bg-gradient-to-r ${item.color} mb-1`} />
                  <span className="font-bold text-[10px] text-white">{item.label}</span>
                  <span className="font-mono text-[8px] text-white/50">{item.sub}</span>
                </button>
              ))}
            </div>

            <div className="p-2 rounded-lg bg-black/60 border border-white/10 flex items-center justify-between text-[10px] font-mono">
              <span className="text-white/60">LUT INTERPOLATION: TETRAHEDRAL</span>
              <span className="text-amber-300 font-bold">SMOOTH GRADIENT</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">COLOR PROFILE: 33x33x33 3D-LUT</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> ONE-CLICK CINEMATIC LOOK
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            할리우드 시네마틱 틸&오렌지, 골든아워 3D-LUT 원클릭 매핑 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold border border-amber-500/30">
            {preset.toUpperCase()} LOCKED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] VideoColorViewer2: 4대 정밀 파라미터 튜닝 (PARAMS)
 */
export const VideoColorViewer2: React.FC<ViewerProps> = () => {
  const [brightness, setBrightness] = useState<number>(10);
  const [contrast, setContrast] = useState<number>(15);
  const [saturation, setSaturation] = useState<number>(20);
  const [gamma, setGamma] = useState<number>(5);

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
          <Sliders className="w-3.5 h-3.5 text-purple-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            4-AXIS PRECISION COLOR TUNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          4-Axis Tuning
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-2.5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">LIVE COLOR PARAMETERS</span>
              <span className="text-purple-400 font-bold">HARDWARE SYNCED</span>
            </div>

            {/* 4대 정밀 슬라이더 덱 */}
            <div className="grid grid-cols-2 gap-2 bg-black/60 p-2 rounded-xl border border-white/10">
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-[9px] font-mono text-white/60">
                  <span className="flex items-center gap-1"><Sun className="w-3 h-3 text-amber-400" /> 밝기 (Brightness)</span>
                  <span className="text-amber-300">+{brightness}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-400 rounded-full" style={{ width: `${50 + brightness}%` }} />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-[9px] font-mono text-white/60">
                  <span className="flex items-center gap-1"><Contrast className="w-3 h-3 text-cyan-400" /> 대비 (Contrast)</span>
                  <span className="text-cyan-300">+{contrast}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-400 rounded-full" style={{ width: `${50 + contrast}%` }} />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-[9px] font-mono text-white/60">
                  <span className="flex items-center gap-1"><Palette className="w-3 h-3 text-rose-400" /> 채도 (Saturation)</span>
                  <span className="text-rose-300">+{saturation}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-rose-400 rounded-full" style={{ width: `${50 + saturation}%` }} />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-[9px] font-mono text-white/60">
                  <span className="flex items-center gap-1"><Activity className="w-3 h-3 text-emerald-400" /> 감마 (Gamma)</span>
                  <span className="text-emerald-300">+{gamma}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${50 + gamma}%` }} />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>LIVE PREVIEW</span>
              <span className="text-emerald-400">NO HIGHLIGHT CLIPPING</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">DYNAMIC RANGE: PRESERVED</span>
            <span className="text-purple-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> 4-AXIS TUNING CALIBRATED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-purple-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            밝기·대비·채도·감마 4대 파라미터 하이라이트 클리핑 없는 미세 조정 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-purple-500/20 text-purple-300 font-mono text-[10px] font-bold border border-purple-500/30">
            CALIBRATED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] VideoColorViewer3: GPU 하드웨어 가속 렌더링 (RENDER)
 */
export const VideoColorViewer3: React.FC<ViewerProps> = () => {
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
            COLOR FILTER & SERVER PIPELINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          Color Engine
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SERVER COLOR PIPELINE</span>
              <span className="text-cyan-400 font-bold">FFMPEG LUT FILTER</span>
            </div>

            {/* 셰이더 렌더링 파이프라인 시각화 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2.5 flex items-center justify-between">
              <div className="flex flex-col items-center">
                <span className="text-[9px] font-mono text-white/50">RAW YUV</span>
                <span className="text-[11px] font-mono text-white font-bold">10-BIT RGBA</span>
              </div>

              <motion.div
                animate={{ x: [0, 8, 0] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                className="flex items-center gap-1 text-cyan-400 font-mono text-[10px] font-bold"
              >
                <span>COLOR MATRIX</span>
                <Zap className="w-3.5 h-3.5" />
              </motion.div>

              <div className="flex flex-col items-center">
                <span className="text-[9px] font-mono text-white/50">OUTPUT BUFFER</span>
                <span className="text-[11px] font-mono text-cyan-300 font-bold">COLOR GRADED</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>FILTER PASS: ACTIVE</span>
              <span className="text-emerald-400">HARDWARE ACCELERATED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">STREAM SYNC: READY</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> COLOR PREVIEW READY
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            색감 필터 프리뷰 확인 및 서버 고화질 인코딩 준비 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-300 font-mono text-[10px] font-bold border border-cyan-500/30">
            COLOR READY
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] VideoColorViewer4: 보정본 비디오 저장 (EXPORT)
 */
export const VideoColorViewer4: React.FC<ViewerProps> = () => {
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
            COLOR GRADE MASTER EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          Direct Save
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
              <span className="text-[13px] font-bold text-white">
                COLOR_GRADED_CINEMATIC.MP4
              </span>
              <span className="text-[10px] font-mono text-emerald-400 mt-0.5">
                4K UHD · TEAL & ORANGE 3D-LUT · Rec.709
              </span>
            </div>

            <div className="flex items-center gap-2 mt-1">
              <span className="px-2 py-0.5 rounded bg-white/10 text-white/80 font-mono text-[9px] border border-white/10">
                10-BIT COLOR
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[9px] border border-emerald-500/40">
                ORIGINAL AUDIO
              </span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">EXPORT SPEED: 0.12s</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> CINEMATIC MASTER EXPORT READY
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            할리우드 영화 감성 색감이 살아난 고화질 비디오 즉각 다운로드 완결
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

