// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/HtmlToImageViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR html-to-image
// Injected by: Antigravity High-DPI DOM-to-Pixel Rasterization Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, 
  Layers, 
  FileCode, 
  Cpu, 
  Download, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles, 
  Zap, 
  Maximize2,
  Palette,
  FileImage,
  Copy
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

/**
 * [STEP 01] HtmlDomParseViewer
 * - 텍스트: HTML 마크업 및 인라인 CSS 스타일 트리 구축
 * - 시각화: 좌측 HTML/Tailwind 코드 블록 ↔ 우측 계산된 DOM 스타일 트리 구조
 */
export const HtmlDomParseViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="alpha" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            DOM TREE & COMPUTED CSS PARSER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          142 COMPUTED RULES
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: HTML 코드 ↔ DOM 노드 구조 파싱 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="grid grid-cols-2 gap-2.5 h-full">
            {/* 좌측: 원시 HTML/CSS 소스 마크업 */}
            <div className="h-full p-2.5 rounded-xl bg-slate-950/90 border border-white/10 font-mono text-[8px] flex flex-col justify-between overflow-hidden">
              <div className="flex items-center justify-between text-slate-400 border-b border-white/10 pb-1 mb-1">
                <span className="flex items-center gap-1 text-indigo-300 font-bold">
                  <Code2 className="w-3 h-3" />
                  <span>source.html</span>
                </span>
                <span className="text-[7px] text-slate-500">UTF-8</span>
              </div>
              <div className="space-y-1 text-slate-300 leading-relaxed overflow-hidden">
                <div className="text-indigo-400">&lt;div class=&quot;saas-card&quot;&gt;</div>
                <div className="pl-2 text-emerald-300">&lt;h2&gt;Weekly Revenue&lt;/h2&gt;</div>
                <div className="pl-2 text-amber-300">&lt;span class=&quot;badge&quot;&gt;+24.8%&lt;/span&gt;</div>
                <div className="pl-2 text-cyan-300">&lt;div class=&quot;chart-bar&quot;&gt;&lt;/div&gt;</div>
                <div className="text-indigo-400">&lt;/div&gt;</div>
              </div>
              <div className="pt-1 border-t border-white/10 text-[7px] text-slate-400">
                CSS-in-JS + Tailwind Cloned
              </div>
            </div>

            {/* 우측: 파싱된 DOM 스타일 트리 */}
            <div className="h-full p-2.5 rounded-xl bg-slate-900/90 border border-indigo-500/20 font-mono text-[8px] flex flex-col justify-between">
              <div className="flex items-center justify-between text-slate-400 border-b border-white/10 pb-1 mb-1">
                <span className="flex items-center gap-1 text-emerald-400 font-bold">
                  <Layers className="w-3 h-3" />
                  <span>Computed Nodes</span>
                </span>
                <span className="text-[7px] text-indigo-300">VALIDATED</span>
              </div>
              <div className="space-y-1.5 text-slate-300">
                <div className="p-1 rounded bg-black/40 border border-white/5 flex items-center justify-between">
                  <span className="text-indigo-300">display:</span>
                  <span className="text-white font-bold">flex · column</span>
                </div>
                <div className="p-1 rounded bg-black/40 border border-white/5 flex items-center justify-between">
                  <span className="text-indigo-300">border-radius:</span>
                  <span className="text-white font-bold">16px (1rem)</span>
                </div>
                <div className="p-1 rounded bg-black/40 border border-white/5 flex items-center justify-between">
                  <span className="text-indigo-300">background:</span>
                  <span className="text-white font-bold">linear-gradient</span>
                </div>
                <div className="p-1 rounded bg-black/40 border border-white/5 flex items-center justify-between">
                  <span className="text-indigo-300">box-shadow:</span>
                  <span className="text-emerald-400 font-bold">0 20px 25px</span>
                </div>
              </div>
              <div className="pt-1 border-t border-white/10 text-[7px] text-emerald-400">
                Clean Render Pipeline
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">DOM RECONSTRUCTION</span>
          <span className="font-mono text-xs font-bold text-white">HIGH VISUAL PARITY</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">CSS ENGINE</span>
          <span className="font-mono text-xs font-bold text-indigo-400">FLEX & GRID 2.0</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">PARSE SPEED</span>
          <span className="font-mono text-xs font-bold text-emerald-400">0.008 SEC</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] HtmlAssetInlineViewer
 * - 텍스트: 웹폰트 및 외부 이미지의 Base64 데이터 변환
 * - 시각화: WOFF2 폰트 및 로고 이미지들이 실시간 data: URI로 인라인 패킹되는 뷰
 */
export const HtmlAssetInlineViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="alpha" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            EXTERNAL ASSET INLINE PACKER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          SELF-CONTAINED BLOB
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 웹폰트 & 이미지 Base64 번들링 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="space-y-2">
            {/* 1. 웹폰트 인라인화 */}
            <div className="p-2 rounded-xl bg-slate-900/90 border border-cyan-500/30 flex items-center justify-between font-mono text-[8px]">
              <div className="flex items-center gap-2">
                <span className="px-1.5 py-0.5 rounded bg-cyan-500/30 text-cyan-300 font-bold">FONT</span>
                <span className="text-white font-bold">Inter-SemiBold.woff2</span>
              </div>
              <span className="text-cyan-400 font-bold">data:font/woff2;base64,d09GMgABAAAA...</span>
            </div>

            {/* 2. 아이콘 SVG 인라인화 */}
            <div className="p-2 rounded-xl bg-slate-900/90 border border-white/10 flex items-center justify-between font-mono text-[8px]">
              <div className="flex items-center gap-2">
                <span className="px-1.5 py-0.5 rounded bg-indigo-500/30 text-indigo-300 font-bold">SVG</span>
                <span className="text-white font-bold">badge-check-icon.svg</span>
              </div>
              <span className="text-slate-400 font-bold">data:image/svg+xml;utf8,&lt;svg...</span>
            </div>

            {/* 3. 비트맵 그래픽 인라인화 */}
            <div className="p-2 rounded-xl bg-slate-900/90 border border-white/10 flex items-center justify-between font-mono text-[8px]">
              <div className="flex items-center gap-2">
                <span className="px-1.5 py-0.5 rounded bg-emerald-500/30 text-emerald-300 font-bold">PNG</span>
                <span className="text-white font-bold">avatar-preview.png</span>
              </div>
              <span className="text-emerald-400 font-bold">data:image/png;base64,iVBORw0KG...</span>
            </div>
          </div>

          {/* 에셋 독립성 상태 바 */}
          <div className="p-2 rounded-xl bg-slate-950 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-300 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>인라인 리소스 정리 · 렌더링 오류 최소화</span>
            </span>
            <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-black">
              ASSETS INLINED
            </span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">CORS ERROR</span>
          <span className="font-mono text-xs font-bold text-emerald-400">0% IMMUNE</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">FONT EMBED</span>
          <span className="font-mono text-xs font-bold text-cyan-400">WOFF2 EMBEDDED</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">BLOB ENCAPSULATION</span>
          <span className="font-mono text-xs font-bold text-white">COMPLETE</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] HtmlSvgForeignObjectViewer
 * - 텍스트: ForeignObject를 활용한 가상 벡터 스냅샷
 * - 시각화: <foreignObject> 태그 내부에 완벽히 격리된 브라우저 렌더링 샌드박스
 */
export const HtmlSvgForeignObjectViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="alpha" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SVG FOREIGNOBJECT CONTAINER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          HEADLESS RENDER
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 가상 벡터 스냅샷 캔버스 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          {/* 가상 SVG 래퍼 레이아웃 */}
          <div className="relative flex-1 rounded-xl border border-dashed border-blue-500/40 bg-slate-950/70 p-3 flex flex-col items-center justify-center overflow-hidden">
            <div className="absolute top-1.5 left-2 font-mono text-[7px] text-blue-400/80">
              &lt;svg xmlns=&quot;http://www.w3.org/2000/svg&quot; width=&quot;800&quot; height=&quot;450&quot;&gt;
            </div>
            <div className="absolute bottom-1.5 right-2 font-mono text-[7px] text-blue-400/80">
              &lt;/foreignObject&gt;&lt;/svg&gt;
            </div>

            {/* 실제 렌더링된 미려한 SaaS 카드 UI */}
            <div className="w-64 p-3 rounded-xl bg-gradient-to-br from-indigo-900/90 to-slate-900/90 border border-indigo-500/40 shadow-xl backdrop-blur-md space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] text-slate-300 font-bold">Weekly Performance</span>
                <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[8px] font-bold">
                  +38.4%
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-black text-white tracking-tight">$48,250</span>
                <span className="font-mono text-[8px] text-slate-400">vs Prev Week</span>
              </div>
              {/* 미니 바 차트 */}
              <div className="flex items-end gap-1.5 h-6 pt-1">
                <div className="flex-1 bg-indigo-500/40 rounded-t h-3" />
                <div className="flex-1 bg-indigo-500/50 rounded-t h-4" />
                <div className="flex-1 bg-indigo-500/60 rounded-t h-3.5" />
                <div className="flex-1 bg-indigo-500/80 rounded-t h-5" />
                <div className="flex-1 bg-cyan-400 rounded-t h-6" />
              </div>
            </div>
          </div>

          {/* 하단 벡터 컨테이너 상태 */}
          <div className="mt-2 px-2 py-1 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-300">XMLSerializer Vector Snapshot:</span>
            <span className="text-blue-400 font-bold">Clean XML Strict Validated</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">CONTAINER</span>
          <span className="font-mono text-xs font-bold text-white">W3C FOREIGNOBJECT</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">LAYOUT ENGINE</span>
          <span className="font-mono text-xs font-bold text-blue-400">NATIVE CHROMIUM</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">SCALE ARTIFACT</span>
          <span className="font-mono text-xs font-bold text-emerald-400">SHARP PNG</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] HtmlRasterizeRetinaViewer
 * - 텍스트: Canvas 2D 컨텍스트 고해상도 픽셀 드로잉
 * - 시각화: 2x 레티나 픽셀 래스터라이징 & 레이저 스캔라인 스위핑 렌더링
 */
export const HtmlRasterizeRetinaViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="alpha" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            2X RETINA CANVAS RASTERIZER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          300 DPI EQUIVALENT
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 스캔라인 레이저 래스터화 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          {/* 래스터 뷰포트 캔버스 */}
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/15 bg-slate-900 flex items-center justify-center">
            {/* 고해상도 렌더링된 SaaS 카드 */}
            <div className="w-64 p-3 rounded-xl bg-gradient-to-br from-indigo-900/90 to-slate-900/90 border border-indigo-500/40 shadow-xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] text-slate-300 font-bold">Weekly Performance</span>
                <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[8px] font-bold">
                  +38.4%
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-black text-white tracking-tight">$48,250</span>
                <span className="font-mono text-[8px] text-slate-400">vs Prev Week</span>
              </div>
              <div className="flex items-end gap-1.5 h-6 pt-1">
                <div className="flex-1 bg-indigo-500/40 rounded-t h-3" />
                <div className="flex-1 bg-indigo-500/50 rounded-t h-4" />
                <div className="flex-1 bg-indigo-500/60 rounded-t h-3.5" />
                <div className="flex-1 bg-indigo-500/80 rounded-t h-5" />
                <div className="flex-1 bg-cyan-400 rounded-t h-6" />
              </div>
            </div>

            {/* 수직 래스터 스캔라인 레이저 (애니메이션) */}
            <motion.div
              animate={{ top: ['0%', '100%', '0%'] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_12px_#34d399]"
            />

            {/* 우측 상단 해상도 배지 */}
            <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-black/80 border border-emerald-400/40 font-mono text-[8px] text-emerald-400 font-bold">
              2X PIXEL BUFFER
            </div>
          </div>

          {/* 래스터라이징 사양 바 */}
          <div className="mt-2 px-2.5 py-1.5 rounded-xl bg-slate-950 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-300">Canvas 2D context.drawImage():</span>
            <span className="text-emerald-400 font-bold">1920×1080 · Subpixel Anti-aliasing</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">PIXEL DENSITY</span>
          <span className="font-mono text-xs font-bold text-white">2.0X RETINA (4K)</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">TEXT CRISPNESS</span>
          <span className="font-mono text-xs font-bold text-emerald-400">SUBPIXEL OVAL</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">RENDER LATENCY</span>
          <span className="font-mono text-xs font-bold text-white">0.016 SEC</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] HtmlInstantExportViewer
 * - 텍스트: PNG, JPG, WebP 및 SVG 다중 포맷 출력
 * - 시각화: 완성된 고화질 웹 캡처 이미지 사출 & 4K PNG / WebP / SVG 다운로드 옵션
 */
export const HtmlInstantExportViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="alpha" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            RASTER EXPORT READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          LOSSLESS ALPHA PNG
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 원클릭 다운로드 & 포맷 옵션 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          {/* 완료 인포 헤더 */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <span>HTML ➔ 2X 레티나 픽셀 변환 완료</span>
                <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[8px] font-bold">
                  HIGH-RES
                </span>
              </div>
              <p className="font-mono text-[9px] text-slate-400">
                해상도: <span className="text-white font-bold">1920×1080 (2X)</span> · 크기: <span className="text-emerald-400 font-bold">284 KB</span>
              </p>
            </div>
          </div>

          {/* 포맷 선택 탭 (PNG, WebP, SVG, JPG) */}
          <div className="grid grid-cols-4 gap-1.5 p-1.5 rounded-xl bg-slate-900 border border-white/10 font-mono text-[9px]">
            <div className="p-1 rounded-lg bg-emerald-500 text-black font-black text-center shadow">
              PNG (추천)
            </div>
            <div className="p-1 rounded-lg bg-slate-800 text-slate-300 text-center hover:bg-slate-700">
              WebP
            </div>
            <div className="p-1 rounded-lg bg-slate-800 text-slate-300 text-center hover:bg-slate-700">
              SVG
            </div>
            <div className="p-1 rounded-lg bg-slate-800 text-slate-300 text-center hover:bg-slate-700">
              JPG
            </div>
          </div>

          {/* 사출 조작 버튼군 */}
          <div className="flex items-center gap-2">
            <button className="flex-1 py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-mono text-xs font-black flex items-center justify-center gap-1.5 transition-colors shadow-lg shadow-emerald-500/20">
              <Download className="w-3.5 h-3.5" />
              <span>초고화질 PNG 다운로드</span>
            </button>
            <button className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-mono text-[10px] font-bold border border-white/10 flex items-center gap-1 transition-colors">
              <Copy className="w-3.5 h-3.5 text-cyan-400" />
              <span>클립보드 복사</span>
            </button>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">OUTPUT RESOLUTION</span>
          <span className="font-mono text-xs font-bold text-white">1920 × 1080 (2X)</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">COLOR PROFILE</span>
          <span className="font-mono text-xs font-bold text-emerald-400">sRGB / 32-BIT ALPHA</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">WATERMARK</span>
          <span className="font-mono text-xs font-bold text-cyan-400">0% FREE & CLEAN</span>
        </div>
      </div>
    </div>
  );
};
