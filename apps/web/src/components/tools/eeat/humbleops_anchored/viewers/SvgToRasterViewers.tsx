// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/SvgToRasterViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR svg-to-raster
// Injected by: Antigravity Infinite-Resolution Vector-to-8K Rasterizer Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Code, 
  Scaling, 
  Cpu, 
  Download, 
  CheckCircle2, 
  Layers, 
  Sparkles, 
  Maximize2, 
  FileCheck2,
  Sliders
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

export interface SvgRasterViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] SvgRasterXmlParseViewer
 * - 텍스트: 인메모리 SVG DOM 구조 및 뷰박스(viewBox) 해석.
 * - 시각화: <svg viewBox="0 0 512 512"> 기하학적 벡터 패스 트리 파싱 및 CSS 스타일 상속 분석 레이더
 */
export const SvgRasterXmlParseViewer: React.FC<SvgRasterViewerProps> = ({ toolId }) => {
  const isJpg = toolId === 'svg-to-jpg';
  const isPng = toolId === 'svg-to-png';

  const hudBadge = isJpg
    ? 'WHITE BACKDROP MOUNT'
    : isPng
    ? '32-BIT ALPHA PRESERVED'
    : '{hudBadge}';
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
            VECTOR DOM PARSER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          {hudBadge}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/90 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-mono text-cyan-300">
              <span className="flex items-center gap-1.5">
                <Code className="w-3.5 h-3.5" /> SVG XML SPECIFICATION
              </span>
              <span className="text-white/40">VIEWBOX: 0 0 512 512</span>
            </div>

            {/* XML 패스 트리 인스펙터 */}
            <div className="p-2.5 rounded-xl bg-black/80 border border-white/10 font-mono text-[9px] text-white/70 space-y-1 leading-relaxed">
              <div className="text-cyan-400 font-bold">&lt;svg xmlns=&quot;http://www.w3.org/2000/svg&quot; viewBox=&quot;0 0 512 512&quot;&gt;</div>
              <div className="pl-3 text-indigo-300">&lt;defs&gt;&lt;linearGradient id=&quot;grad1&quot; ...&gt;&lt;/defs&gt;</div>
              <div className="pl-3 text-emerald-400">&lt;path d=&quot;M256 32 C132.3 32 32 132.3 32 256...&quot; fill=&quot;url(#grad1)&quot; /&gt;</div>
              <div className="pl-3 text-amber-300">&lt;circle cx=&quot;256&quot; cy=&quot;256&quot; r=&quot;128&quot; stroke=&quot;#22d3ee&quot; stroke-width=&quot;8&quot; /&gt;</div>
              <div className="text-cyan-400 font-bold">&lt;/svg&gt;</div>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">INLINE STYLES:</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> CSS CLASSES &amp; GRADIENTS INHERITED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Code className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-semibold text-white/90">
            SVG DOM 구조 및 뷰박스(viewBox) 해석 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-300 font-mono text-[10px] font-bold border border-cyan-500/30">
            PARSED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] SvgRasterScaleViewer
 * - 텍스트: 1X부터 16X(최대 8K)까지 초고해상도 렌더링 배율 설정.
 * - 시각화: 1X (512px) ➔ 4X (2048px 4K) ➔ 16X (8192px 8K) 배율 스케일링 슬라이더 콘솔
 */
export const SvgRasterScaleViewer: React.FC<SvgRasterViewerProps> = ({ toolId }) => {
  const [scale, setScale] = useState<number>(4);
  const isJpg = toolId === 'svg-to-jpg';
  const isPng = toolId === 'svg-to-png';

  const outputLabel = isJpg
    ? `OUTPUT: ${scale >= 8 ? '8K STUDIO' : scale >= 4 ? '4K STUDIO' : 'HD JPEG'} (Q=98)`
    : isPng
    ? `OUTPUT: ${scale === 16 ? '8K ULTRA' : scale >= 4 ? '4K UHD' : 'RETINA HD'} (32-BIT ALPHA)`
    : `OUTPUT: ${scale === 16 ? '8K ULTRA' : scale >= 4 ? '4K UHD' : 'RETINA HD'}`;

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
            SCALE FACTOR MULTIPLIER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          {scale}X SCALE · {512 * scale} × {512 * scale} PX
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/90 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-white/50">
              <span className="text-indigo-400 font-bold">RASTER DENSITY MULTIPLIER</span>
              <span>{outputLabel}</span>
            </div>

            {/* 배율 프리셋 칩 */}
            <div className="grid grid-cols-5 gap-1.5 font-mono text-[10px]">
              {[1, 2, 4, 8, 16].map((s) => (
                <button
                  key={s}
                  onClick={() => setScale(s)}
                  className={`py-2 rounded-xl flex flex-col items-center justify-center gap-0.5 font-bold transition-all ${
                    scale === s
                      ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30 border border-indigo-400'
                      : 'bg-white/[0.04] text-white/60 border border-white/10 hover:bg-white/[0.08]'
                  }`}
                >
                  <span className="text-xs">{s}X</span>
                  <span className="text-[7px] opacity-75">{512 * s}px</span>
                </button>
              ))}
            </div>

            {/* 픽셀 밀도 계측표 */}
            <div className="p-2.5 rounded-xl bg-black/80 border border-white/10 space-y-1 font-mono text-[9px]">
              <div className="flex items-center justify-between text-white/60">
                <span>Total Megapixels:</span>
                <span className="text-emerald-400 font-bold">{((512 * scale * 512 * scale) / 1000000).toFixed(1)} MP</span>
              </div>
              <div className="flex items-center justify-between text-white/60">
                <span>Print Dimensions @ 300 DPI:</span>
                <span className="text-indigo-300 font-bold">{(((512 * scale) / 300) * 2.54).toFixed(1)} × {(((512 * scale) / 300) * 2.54).toFixed(1)} cm</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">VECTOR INFINITY:</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> SMOOTH ANTI-ALIASED EDGES
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Scaling className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-semibold text-white/90">
            1X부터 최대 16X (8K) 초고해상도 렌더링 배율 설정 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-indigo-500/20 text-indigo-300 font-mono text-[10px] font-bold border border-indigo-500/30">
            {scale}X SET
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] SvgRasterGpuBakeViewer
 * - 텍스트: 2D 캔버스 엔진 기반 서브픽셀 래스터라이즈 가동.
 * - 시각화: WebGL/Canvas2D 60fps 하드웨어 가속 서브픽셀 안티앨리어싱 래스터 베이크 뷰파인더
 */
export const SvgRasterGpuBakeViewer: React.FC<SvgRasterViewerProps> = ({ toolId }) => {
  const isJpg = toolId === 'svg-to-jpg';
  const isPng = toolId === 'svg-to-png';

  const hudBadge = isJpg
    ? 'WHITE MATTE SHARP BAKE'
    : isPng
    ? '32-BIT ALPHA RASTER BAKE'
    : '{hudBadge}';

  const alphaLabel = isJpg
    ? 'PURE WHITE BACKDROP (#FFFFFF) BAKED'
    : isPng
    ? '{alphaLabel}'
    : '{alphaLabel}';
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
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SERVER RASTER MATRIX
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          {hudBadge}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/90 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 flex items-center justify-center">
            {/* 체커보드 투명도 배경 */}
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:12px_12px]" />

            {/* 벡터 아이콘 렌더링 예시 */}
            <div className="relative z-10 flex flex-col items-center justify-center">
              <Sparkles className="w-14 h-14 text-cyan-400 drop-shadow-[0_0_16px_rgba(34,211,238,0.6)]" />
              <span className="text-[10px] font-mono font-bold text-white mt-1">Subpixel Smooth 4K Raster</span>
            </div>

            <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/80 border border-white/20 text-[8px] font-mono text-emerald-400">
              Antialiasing: 8x MSAA
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">ALPHA CHANNEL:</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <Layers className="w-3 h-3" /> {alphaLabel}
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-semibold text-white/90">
            2D 캔버스 엔진 기반 서브픽셀 래스터라이즈 가동 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold border border-amber-500/30">
            RASTERIZED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] SvgRasterEncodeViewer
 * - 텍스트: 최신 모던 웹 포맷 바이너리 압축 (PNG, WebP, AVIF).
 * - 시각화: 무손실 32-bit PNG 및 sRGB / Display P3 색공간 인코딩 매트릭스
 */
export const SvgRasterEncodeViewer: React.FC<SvgRasterViewerProps> = ({ toolId }) => {
  const isJpg = toolId === 'svg-to-jpg';
  const isPng = toolId === 'svg-to-png';

  const hudTitle = isJpg
    ? 'JPEG COMPRESSION ENGINE'
    : '{hudTitle}';

  const hudBadge = isJpg
    ? 'Q=98% STUDIO MATTE'
    : '{hudBadge}';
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
            {hudTitle}
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          {hudBadge}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/90 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-white/50">
              <span className="text-emerald-400 font-bold">BINARY STREAM PACKAGING</span>
              <span>COLOR PROFILE: P3 FIXED</span>
            </div>

            {/* 인코딩 스펙 카드 */}
            <div className="grid grid-cols-2 gap-2 text-center font-mono text-[10px]">
              <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white/70">
                <div className="font-bold text-cyan-300 mb-1">PNG-32 (RGBA)</div>
                <div className="text-[9px] text-white/50">Deflate Level 9</div>
                <div className="text-[8px] text-emerald-400 mt-1 font-bold">High-Res PNG</div>
              </div>
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                <div className="font-bold text-emerald-400 mb-1">WebP Lossless</div>
                <div className="text-[9px] text-white/60">Cross-Browser Alpha</div>
                <div className="text-[8px] text-cyan-300 mt-1 font-bold">-45% Extra Weight</div>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">GAMUT CONVERSION:</span>
            <span className="text-emerald-400 font-extrabold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> CLEAN EDGE RENDER
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-semibold text-white/90">
            최신 모던 웹 포맷 고화질 인코딩 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold border border-emerald-500/30">
            ENCODED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] SvgRasterInstantExportViewer
 * - 텍스트: 변환 완료된 고화질 래스터 이미지 즉각 다운로드.
 * - 시각화: 4K/8K 초고화질 무손실 래스터 파일 원클릭 즉시 다운로드 완료 카드
 */
export const SvgRasterInstantExportViewer: React.FC<SvgRasterViewerProps> = ({ toolId }) => {
  const isJpg = toolId === 'svg-to-jpg';
  const isPng = toolId === 'svg-to-png';

  const hudTitle = isJpg
    ? 'STUDIO WHITE JPG READY'
    : isPng
    ? 'TRANSPARENT PNG MASTER READY'
    : '{hudTitle}';

  const exportFilename = isJpg
    ? 'vector_studio_matte.jpg (4096×4096 · Q98 High Quality)'
    : isPng
    ? '{exportFilename}'
    : '{exportFilename}';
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
            {hudTitle}
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          4096 × 4096 PX · 4K UHD
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/90 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="text-center space-y-2">
            <div className="inline-flex p-2.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <Maximize2 className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white flex items-center justify-center gap-1.5">
                Hi-Res Raster Image Ready
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              </h4>
              <p className="text-[11px] font-mono text-emerald-300/80 mt-0.5">
                {exportFilename}
              </p>
            </div>
          </div>

          {/* 래스터 사양표 */}
          <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/10 flex items-center justify-between">
              <span className="text-white/50">PRINT DENSITY:</span>
              <span className="text-emerald-400 font-bold">300 DPI READY</span>
            </div>
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/10 flex items-center justify-between">
              <span className="text-white/50">WATERMARK:</span>
              <span className="text-emerald-400 font-bold">0% FREE</span>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">SERVER TRACE:</span>
            <span className="text-emerald-400 font-extrabold flex items-center gap-1">
              <FileCheck2 className="w-3 h-3" /> NO PERMANENT STORAGE
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Download className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-semibold text-white/90">
            변환 완료된 고화질 래스터 이미지 원클릭 즉시 다운로드 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold border border-emerald-500/30">
            DOWNLOAD
          </span>
        </div>
      </div>
    </div>
  );
};

// Aliases for bulletproof compatibility
export const SvgRasterExportViewer = SvgRasterInstantExportViewer;
export const SvgRasterParseViewer = SvgRasterXmlParseViewer;
export const SvgRasterBakeViewer = SvgRasterGpuBakeViewer;
