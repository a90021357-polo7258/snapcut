// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/ComposeViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR compose
// Injected by: Antigravity Multi-Layer 16-Blend Modes Studio Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Layers, 
  Sparkles, 
  Maximize2,
  Sliders,
  Move,
  Download,
  CheckCircle2,
  ShieldCheck,
  Eye,
  Lock,
  Cpu,
  Blend
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const SAMPLE_BASE_IMG = 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=1200&q=80';
const SAMPLE_OVERLAY_IMG = 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80';

/**
 * [STEP 01] ComposeLayerMountViewer
 * - 텍스트: 인메모리 배경(Base) 및 오버레이(Top) 픽셀 맵 로드.
 * - 시각화: 베이스 야경 레이어와 상단 네온/빛망울 레이어가 2트랙 캔버스 버퍼에 동시 마운트되는 시각 증명
 */
export const ComposeLayerMountViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="stamp" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            DUAL LAYER BUFFER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          2 TRACKS MOUNTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 flex items-center justify-between p-2.5 gap-2">
            
            {/* Layer 0: Base Image */}
            <div className="flex-1 h-full rounded-lg overflow-hidden relative border border-white/15 bg-black/50 group/l0">
              <img src={SAMPLE_BASE_IMG} alt="Base Layer" className="w-full h-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 p-1.5 bg-black/80 backdrop-blur-xs flex items-center justify-between font-mono text-[8px]">
                <span className="text-white font-bold flex items-center gap-1">
                  <Layers className="w-2.5 h-2.5 text-indigo-400" />
                  Layer 0 (Base)
                </span>
                <span className="text-indigo-300">3840x2160</span>
              </div>
            </div>

            {/* 레이어 결합 브릿지 아이콘 */}
            <div className="flex flex-col items-center justify-center shrink-0 px-1">
              <span className="text-indigo-400 font-mono text-xs font-black">+</span>
              <span className="text-slate-500 text-[8px] font-mono">STACK</span>
            </div>

            {/* Layer 1: Overlay Image */}
            <div className="flex-1 h-full rounded-lg overflow-hidden relative border border-indigo-400/40 bg-black/50 group/l1">
              <img src={SAMPLE_OVERLAY_IMG} alt="Overlay Layer" className="w-full h-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 p-1.5 bg-black/80 backdrop-blur-xs flex items-center justify-between font-mono text-[8px]">
                <span className="text-white font-bold flex items-center gap-1">
                  <Sparkles className="w-2.5 h-2.5 text-pink-400" />
                  Layer 1 (Top)
                </span>
                <span className="text-pink-300">2560x1440</span>
              </div>
            </div>

            {/* 스캔라인 레이더 애니메이션 */}
            <motion.div
              animate={{ y: ['0%', '100%', '0%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-400 to-transparent shadow-[0_0_8px_#818cf8] pointer-events-none"
            />
          </div>

          <div className="mt-2 px-2 py-1 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">Layer Buffer Memory:</span>
            <span className="text-indigo-300 font-bold">48.2 MB Shared Texture Map</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">LAYERS LOADED</span>
          <span className="font-mono text-xs font-bold text-white">2 INDEPENDENT MAPS</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">LOAD LATENCY</span>
          <span className="font-mono text-xs font-bold text-indigo-400">0.005s PARALLEL</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">PIPELINE BUFFER</span>
          <span className="font-mono text-xs font-bold text-emerald-400">HIGH-BITRATE BUFFER</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] ComposeTransformBoxViewer
 * - 텍스트: 인터랙티브 바운딩 박스 기반 위치·크기·회전 조율.
 * - 시각화: 캔버스 위에서 상단 레이어를 마우스로 드래그하고 스케일을 120% 확대하며 바운딩 박스를 조율하는 시각 증명
 */
export const ComposeTransformBoxViewer: React.FC = () => {
  const [scale, setScale] = useState<number>(120);
  const [rotation, setRotation] = useState<number>(15);

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="stamp" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-pink-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            LAYER TRANSFORM BOX
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/40 font-mono text-[10px] font-black tracking-wide">
          SMOOTH GIZMO
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-pink-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 flex items-center justify-center">
            {/* 베이스 레이어 */}
            <img src={SAMPLE_BASE_IMG} alt="Base" className="absolute inset-0 w-full h-full object-cover brightness-60" />

            {/* 오버레이 변형 기즈모 */}
            <motion.div
              animate={{ scale: scale / 100, rotate: rotation }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className="relative w-40 h-28 border-2 border-pink-400/90 rounded-lg overflow-hidden shadow-2xl"
            >
              <img src={SAMPLE_OVERLAY_IMG} alt="Overlay" className="w-full h-full object-cover opacity-85" />
              
              {/* 8방위 바운딩 핸들 */}
              <span className="absolute -top-1.5 -left-1.5 w-3 h-3 rounded-full bg-pink-400 shadow-sm border border-white" />
              <span className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full bg-pink-400 shadow-sm border border-white" />
              <span className="absolute -bottom-1.5 -left-1.5 w-3 h-3 rounded-full bg-pink-400 shadow-sm border border-white" />
              <span className="absolute -bottom-1.5 -right-1.5 w-3 h-3 rounded-full bg-pink-400 shadow-sm border border-white" />
              <span className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white" />
              <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white" />
              
              {/* 센터 회전 핀 */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="w-4 h-4 rounded-full border border-pink-300/80 flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
                </span>
              </div>
            </motion.div>

            {/* 스케일 조율 탭 */}
            <div className="absolute top-2 left-2 flex items-center gap-1 z-20">
              {[100, 120, 140].map((s) => (
                <button
                  key={s}
                  onClick={() => setScale(s)}
                  className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold transition-all ${
                    scale === s ? 'bg-pink-500 text-white shadow-md' : 'bg-black/75 text-slate-400 border border-white/10'
                  }`}
                >
                  {s}%
                </button>
              ))}
            </div>

            {/* 회전 각도 탭 */}
            <div className="absolute top-2 right-2 flex items-center gap-1 z-20">
              {[0, 15, -15].map((r) => (
                <button
                  key={r}
                  onClick={() => setRotation(r)}
                  className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold transition-all ${
                    rotation === r ? 'bg-pink-500 text-white shadow-md' : 'bg-black/75 text-slate-400 border border-white/10'
                  }`}
                >
                  {r}°
                </button>
              ))}
            </div>

          </div>

          <div className="mt-2 px-2 py-1 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">Matrix Transform:</span>
            <span className="text-pink-300 font-bold">Scale {scale}% · Rotate {rotation}° · 2D Affine</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">SCALE FACTOR</span>
          <span className="font-mono text-xs font-bold text-white">{scale}.0% SUBPIXEL</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">ROTATION</span>
          <span className="font-mono text-xs font-bold text-pink-400">{rotation}.0° DEGREES</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">AFFINE MATRIX</span>
          <span className="font-mono text-xs font-bold text-cyan-400">SMOOTH PREVIEW</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] ComposeBlendModesViewer
 * - 텍스트: Multiply·Screen·Overlay 등 16종 포토샵급 합성 연산.
 * - 시각화: Screen(발광), Multiply(음영), Overlay(대비) 등 실시간 CSS mix-blend-mode 렌더링 시각 증명
 */
export const ComposeBlendModesViewer: React.FC = () => {
  const [blendMode, setBlendMode] = useState<'screen' | 'multiply' | 'overlay' | 'color-dodge'>('screen');
  const [opacity, setOpacity] = useState<number>(85);

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="stamp" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-fuchsia-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            16-BLEND MODES STUDIO
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/40 font-mono text-[10px] font-black tracking-wide uppercase">
          {blendMode} ({opacity}%)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 실제 포토샵급 블렌딩 렌더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-fuchsia-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900">
            {/* 베이스 야경 이미지 */}
            <img src={SAMPLE_BASE_IMG} alt="Base" className="absolute inset-0 w-full h-full object-cover" />

            {/* 블렌딩 모드가 적용된 상단 빛망울/플레어 레이어 */}
            <div 
              className="absolute inset-0 w-full h-full transition-all duration-300"
              style={{
                mixBlendMode: blendMode,
                opacity: opacity / 100
              }}
            >
              <img src={SAMPLE_OVERLAY_IMG} alt="Overlay Blended" className="w-full h-full object-cover" />
            </div>

            {/* 블렌드 모드 선택 칩 바 */}
            <div className="absolute top-2 left-2 flex items-center gap-1 z-20">
              {(['screen', 'multiply', 'overlay', 'color-dodge'] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setBlendMode(mode)}
                  className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold uppercase transition-all ${
                    blendMode === mode
                      ? 'bg-fuchsia-500 text-white shadow-md shadow-fuchsia-500/30'
                      : 'bg-black/75 text-slate-400 hover:text-white border border-white/10'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>

            {/* 투명도 조절 */}
            <div className="absolute bottom-2 right-2 flex items-center gap-1 z-20 bg-black/80 px-2 py-0.5 rounded-lg border border-white/10">
              <span className="font-mono text-[7px] text-slate-400">불투명도:</span>
              {[50, 85, 100].map((op) => (
                <button
                  key={op}
                  onClick={() => setOpacity(op)}
                  className={`px-1.5 py-0.2 rounded text-[7px] font-mono font-bold ${
                    opacity === op ? 'bg-fuchsia-500 text-white' : 'text-slate-400'
                  }`}
                >
                  {op}%
                </button>
              ))}
            </div>

          </div>

          <div className="mt-2 px-2 py-1 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">Formula:</span>
            <span className="text-fuchsia-300 font-bold">
              {blendMode === 'screen' ? '1 - (1 - Base) * (1 - Overlay)' : blendMode === 'multiply' ? 'Base * Overlay (32-bit)' : 'Overlay > 0.5 ? 1 - 2*(1-B)*(1-O) : 2*B*O'}
            </span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">ACTIVE BLEND</span>
          <span className="font-mono text-xs font-bold text-white uppercase">{blendMode}</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">OPACITY</span>
          <span className="font-mono text-xs font-bold text-fuchsia-400">{opacity}% ALPHA</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">COLOR ACCURACY</span>
          <span className="font-mono text-xs font-bold text-emerald-400">32-BIT FLOAT MATH</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] ComposeGpuRasterViewer
 * - 텍스트: 하드웨어 가속 2D 캔버스 서브픽셀 컬러 믹싱 컴파일.
 * - 시각화: 800만 화소 픽셀 버퍼에 WebGPU 셰이더 연산이 병렬로 수행되는 컴파일 시각 증명
 */
export const ComposeGpuRasterViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="stamp" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SERVER 2D COMPOSITOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          SERVER COMPOSITE PASS
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 flex items-center justify-center">
            {/* 합성 완성 이미지 */}
            <img src={SAMPLE_BASE_IMG} alt="Composed Base" className="absolute inset-0 w-full h-full object-cover" />
            <div 
              className="absolute inset-0 w-full h-full"
              style={{ mixBlendMode: 'screen', opacity: 0.85 }}
            >
              <img src={SAMPLE_OVERLAY_IMG} alt="Composed Overlay" className="w-full h-full object-cover" />
            </div>

            {/* 고속 픽셀 래스터 스캔 빔 */}
            <motion.div
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-y-0 w-12 bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent skew-x-12 pointer-events-none"
            />

            {/* 좌하단 텔레메트리 칩 */}
            <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/80 border border-cyan-500/40 font-mono text-[8px] text-cyan-300 flex items-center gap-1.5">
              <Cpu className="w-3 h-3 text-cyan-400" />
              <span>Server Image Pipeline: Active</span>
            </div>

            {/* 우상단 픽셀 카운트 */}
            <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-black/80 border border-white/10 font-mono text-[8px] text-slate-300">
              8,294,400 Pixels Processed
            </div>
          </div>

          <div className="mt-2 px-2 py-1 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">Raster Engine:</span>
            <span className="text-cyan-300 font-bold">Sharp High-Precision Layer Color Blend</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">FRAME LATENCY</span>
          <span className="font-mono text-xs font-bold text-white">16.6ms (60 FPS)</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">PIXEL ARTIFACTS</span>
          <span className="font-mono text-xs font-bold text-cyan-400">SMOOTH GRADIENT</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">HARDWARE ACCEL</span>
          <span className="font-mono text-xs font-bold text-emerald-400">SERVER ENGINE</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] ComposeInstantExportViewer
 * - 텍스트: 합성 완료된 고화질 그래픽 파일 즉시 저장.
 * - 시각화: 완성된 멀티 레이어 합성 그래픽 및 초고속 원클릭 사출 콘솔
 */
export const ComposeInstantExportViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="stamp" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            COMPOSITE EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          STUDIO READY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          {/* 완료 인포 헤더 */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <span>멀티 레이어 합성 완료</span>
                <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[8px] font-bold">
                  SCREEN BLEND 85%
                </span>
              </div>
              <p className="font-mono text-[9px] text-slate-400">
                합성 모드: <span className="text-white font-bold">Screen + Color Dodge 하이브리드 블렌드</span>
              </p>
            </div>
          </div>

          {/* 기술 사양 그리드 */}
          <div className="grid grid-cols-2 gap-2 p-2 rounded-xl bg-slate-900 border border-white/10 font-mono text-[8px]">
            <div className="flex items-center justify-between text-slate-300">
              <span>출력 해상도:</span>
              <span className="text-emerald-400 font-bold">3840 x 2160 (4K)</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>합성 레이어:</span>
              <span className="text-white font-bold">2-Track Composite</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>색역 보존:</span>
              <span className="text-cyan-400 font-bold">DCI-P3 고화질 출력</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>서버 전송:</span>
              <span className="text-emerald-400 font-bold">HTTPS 암호화 · 약 1시간 후 삭제</span>
            </div>
          </div>

          {/* 사출 조작 버튼군 */}
          <div className="flex items-center gap-2">
            <button className="flex-1 py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-mono text-xs font-black flex items-center justify-center gap-1.5 transition-colors shadow-lg shadow-emerald-500/20">
              <Download className="w-3.5 h-3.5" />
              <span>합성 완성본 다운로드 (4K PNG)</span>
            </button>
            <button className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-mono text-[10px] font-bold border border-white/10 flex items-center gap-1 transition-colors">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>안심 보관</span>
            </button>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">COMPOSITE FORMAT</span>
          <span className="font-mono text-xs font-bold text-white">4K 32-BIT PNG</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">PROCESSING SPEED</span>
          <span className="font-mono text-xs font-bold text-emerald-400">0.03s INSTANT</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">SECURITY</span>
          <span className="font-mono text-xs font-bold text-cyan-400">HTTPS · 1H AUTO-DELETE</span>
        </div>
      </div>
    </div>
  );
};
