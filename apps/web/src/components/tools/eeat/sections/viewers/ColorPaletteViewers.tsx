// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/ColorPaletteViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR color-palette
// Injected by: Antigravity K-Means Dominant Color Palette Extractor Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Palette, 
  Layers, 
  Sparkles, 
  Sliders, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  ShieldCheck, 
  Copy, 
  Pipette,
  Check,
  FileCode,
  Layout
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const PALETTE_IMG = '/assets/showcase/color_palette_before.jpg';

const SAMPLE_PALETTE = [
  { hex: '#264653', rgb: '38, 70, 83', pct: '28%', pantone: '19-4526 TCX', name: 'Persian Green' },
  { hex: '#2A9D8F', rgb: '42, 157, 143', pct: '22%', pantone: '16-5421 TCX', name: 'Mountain Meadow' },
  { hex: '#E76F51', rgb: '231, 111, 81', pct: '18%', pantone: '17-1456 TCX', name: 'Burnt Sienna' },
  { hex: '#F4A261', rgb: '244, 162, 97', pct: '14%', pantone: '15-1247 TCX', name: 'Sandy Brown' },
  { hex: '#E9C46A', rgb: '233, 196, 106', pct: '10%', pantone: '14-0848 TCX', name: 'Saffron Yellow' },
  { hex: '#1D3557', rgb: '29, 53, 87', pct: '8%', pantone: '19-4024 TCX', name: 'Prussian Blue' },
];

/**
 * [STEP 01] PalettePixelScanViewer
 * - 텍스트: 이미지 픽셀 컬러 공간 인메모리 RGB 샘플링
 * - 시각화: 원본 사진의 50,000 픽셀 RGB 3D 컬러 큐브 매핑
 */
export const PalettePixelScanViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            RGB PIXEL SAMPLER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          SAMPLES: 50,000 PX
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 픽셀 샘플링 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[390px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/15 bg-slate-900 flex items-center justify-center">
            <img 
              src={PALETTE_IMG} 
              alt="Palette Target" 
              className="w-full h-full object-cover"
            />
            {/* 컬러 스캔 도트 매트릭스 오버레이 */}
            <div className="absolute inset-0 bg-[radial-gradient(#f43f5e30_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

            <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/80 text-rose-300 font-mono text-[8px] font-bold">
              COLOR SPACE: sRGB / DISPLAY P3
            </div>
          </div>

          <div className="mt-1.5 flex items-center justify-between font-mono text-[8px] text-slate-400">
            <span>DOWNSAMPLED FOR HIGH-SPEED CLUSTERING</span>
            <span className="text-rose-400 font-bold">SAMPLING TIME: 0.005s</span>
          </div>

        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-rose-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              이미지 픽셀 컬러 공간 RGB 샘플링 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-rose-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>SAMPLED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] PaletteKMeansClusterViewer
 * - 텍스트: K-Means 클러스터링 기반 지배적 대표 색상 군집화
 * - 시각화: 픽셀 군집화 알고리즘이 6~8대 중심점(Centroid)을 수렴시키는 모션
 */
export const PaletteKMeansClusterViewer: React.FC = () => {
  const [kCount, setKCount] = useState<number>(6);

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
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            K-MEANS CLUSTERING
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          CLUSTERS: K={kCount}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: K-Means 군집 수렴 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[400px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          {/* K 카운트 선택기 */}
          <div className="flex items-center justify-between bg-black/60 px-3 py-1 rounded-lg border border-white/10">
            <span className="font-mono text-[9px] text-amber-300 font-bold">추출 색상 수 (K):</span>
            <div className="flex items-center gap-1.5">
              {[4, 5, 6, 8].map((k) => (
                <button
                  key={k}
                  onClick={() => setKCount(k)}
                  className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold transition-all ${
                    kCount === k ? 'bg-amber-400 text-black shadow-md' : 'bg-white/10 text-slate-300'
                  }`}
                >
                  {k} Colors
                </button>
              ))}
            </div>
          </div>

          {/* 중앙 수렴된 6대 컬러 팔레트 블록 */}
          <div className="grid grid-cols-6 gap-1.5 flex-1 my-2">
            {SAMPLE_PALETTE.slice(0, kCount).map((c, i) => (
              <div 
                key={i} 
                className="relative rounded-xl overflow-hidden flex flex-col items-center justify-end p-1 shadow-lg transition-transform hover:scale-105"
                style={{ backgroundColor: c.hex }}
              >
                <div className="w-full p-1 rounded-md bg-black/75 backdrop-blur-sm text-center">
                  <div className="font-mono text-[8px] font-black text-white">{c.hex}</div>
                  <div className="font-mono text-[7px] text-amber-300 font-bold">{c.pct}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-[8px] font-mono text-slate-400">
            <span>CONVERGENCE: 12 ITERATIONS (ERROR &lt; 0.01)</span>
            <span className="text-amber-400 font-bold">DOMINANT WEIGHT SORTED</span>
          </div>

        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              K-Means 클러스터링 기반 대표 지배 색상 군집화 수렴
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-amber-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>CONVERGED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] PalettePantoneHarmonizeViewer
 * - 텍스트: 팬톤(Pantone) 매칭 및 명도/채도 하모니 분석
 * - 시각화: 팬톤 컬러 코드 1:1 매칭 및 보색/유사색 하모니 분석
 */
export const PalettePantoneHarmonizeViewer: React.FC = () => {
  const [selectedColor, setSelectedColor] = useState<number>(0);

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
          <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PANTONE & HARMONY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono text-[10px] font-black tracking-wide">
          MATCH: 98.4%
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 팬톤 매칭 카드 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[400px] h-[215px] rounded-2xl overflow-hidden border border-sky-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          {/* 상단 컬러 선택 칩 */}
          <div className="flex items-center justify-between gap-1.5 bg-black/60 p-1.5 rounded-xl border border-white/10">
            {SAMPLE_PALETTE.map((c, i) => (
              <button
                key={i}
                onClick={() => setSelectedColor(i)}
                className={`flex-1 h-7 rounded-lg transition-all ${
                  selectedColor === i ? 'ring-2 ring-white scale-105' : 'opacity-70 hover:opacity-100'
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>

          {/* 중앙 선택된 팬톤 카드 */}
          <div className="flex items-center gap-3 my-1 p-2.5 rounded-xl bg-slate-900 border border-white/15">
            {/* 팬톤 칩 */}
            <div 
              className="w-20 h-20 rounded-lg shadow-xl border border-white/20 flex flex-col justify-end p-1.5"
              style={{ backgroundColor: SAMPLE_PALETTE[selectedColor].hex }}
            >
              <div className="bg-white text-black p-1 rounded font-mono text-[7px] font-black text-center">
                PANTONE
              </div>
            </div>

            {/* 세부 명세 */}
            <div className="flex-1 flex flex-col gap-0.5 text-left font-mono">
              <span className="text-[11px] font-black text-white">{SAMPLE_PALETTE[selectedColor].name}</span>
              <span className="text-[9px] text-sky-300 font-bold">{SAMPLE_PALETTE[selectedColor].pantone}</span>
              <div className="mt-1 flex items-center gap-2 text-[8px] text-slate-300">
                <span>HEX: <b className="text-white">{SAMPLE_PALETTE[selectedColor].hex}</b></span>
                <span>RGB: <b className="text-white">{SAMPLE_PALETTE[selectedColor].rgb}</b></span>
              </div>
              <div className="mt-1 px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[7px] w-fit">
                HARMONY: ANALOGOUS & COMPLEMENTARY
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[8px] font-mono text-slate-400">
            <span>DELTA-E &lt; 1.2 COLOR DIFFERENCE</span>
            <span className="text-sky-400 font-bold">MATCH ACCURACY VERIFIED</span>
          </div>

        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-sky-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              팬톤(Pantone) 컬러 코드 매칭 및 컬러 하모니 분석 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-sky-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>MATCHED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] PaletteCardAssemblyViewer
 * - 텍스트: 디자인 무드보드 및 CSS/Tailwind 팔레트 조판
 * - 시각화: 사진 + 6색 컬러 슬라이스 + 복사 가능한 CSS 변수 스니펫 조판
 */
export const PaletteCardAssemblyViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            MOODBOARD BUILDER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/40 font-mono text-[10px] font-black tracking-wide">
          FORMAT: CSS / TAILWIND
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 무드보드 조판 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[400px] h-[215px] rounded-2xl overflow-hidden border border-teal-500/30 bg-black/85 shadow-2xl p-3 flex gap-3 backdrop-blur-md">
          
          {/* 좌측 사진 썸네일 */}
          <div className="w-1/2 h-full rounded-xl overflow-hidden border border-white/15 relative">
            <img 
              src={PALETTE_IMG} 
              alt="Moodboard Thumb" 
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/80 text-[7px] font-mono text-white">
              SOURCE ART
            </div>
          </div>

          {/* 우측 컬러 슬라이스 바 & CSS 코드 */}
          <div className="w-1/2 h-full flex flex-col justify-between">
            {/* 컬러 스트립 */}
            <div className="h-14 rounded-lg overflow-hidden flex border border-white/10 shadow-lg">
              {SAMPLE_PALETTE.map((c, i) => (
                <div key={i} className="flex-1 h-full" style={{ backgroundColor: c.hex }} />
              ))}
            </div>

            {/* CSS 변수 스니펫 박스 */}
            <div className="flex-1 mt-2 p-2 rounded-lg bg-slate-950 border border-white/10 font-mono text-[7px] text-teal-300 flex flex-col justify-around">
              <div>:root &#123;</div>
              <div className="pl-2 text-slate-300">--color-primary: #264653;</div>
              <div className="pl-2 text-slate-300">--color-secondary: #2A9D8F;</div>
              <div className="pl-2 text-amber-300">--color-accent: #E76F51;</div>
              <div>&#125;</div>
            </div>
          </div>

        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-teal-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              디자인 무드보드 카드 및 CSS 디자인 토큰 자동 조판 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-teal-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>COMPILED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] PaletteInstantExportViewer
 * - 텍스트: 무드보드 이미지 캡처 및 ASE/JSON 코드 즉시 저장
 * - 시각화: 팔레트 이미지 PNG 저장 및 Adobe ASE/CSS 변수 복사
 */
export const PaletteInstantExportViewer: React.FC = () => {
  const [copied, setCopied] = useState<boolean>(false);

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
            PALETTE EXPORTER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          RESOLUTION: 3840x2160
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 사출 액션 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[390px] p-3 rounded-2xl bg-black/85 border border-emerald-500/30 shadow-2xl backdrop-blur-md flex flex-col items-center">
          
          {/* 팔레트 무드보드 카드 프리뷰 */}
          <div className="w-full p-2.5 rounded-xl bg-slate-900 border border-white/15 flex flex-col gap-2">
            <div className="h-10 rounded-lg overflow-hidden flex shadow-lg">
              {SAMPLE_PALETTE.map((c, i) => (
                <div key={i} className="flex-1 h-full flex items-end justify-center pb-1" style={{ backgroundColor: c.hex }}>
                  <span className="font-mono text-[6px] font-black text-white bg-black/60 px-1 rounded">{c.hex}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between text-[8px] font-mono text-slate-400">
              <span>COLOR PALETTE SWATCH (6 COLORS)</span>
              <span className="text-emerald-400 font-bold">EXPORT READY</span>
            </div>
          </div>

          {/* 다운로드 버튼 2종 */}
          <div className="w-full mt-3 grid grid-cols-2 gap-2">
            <button
              onClick={() => setCopied(true)}
              className="py-2 px-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-mono text-[10px] font-bold shadow-lg hover:from-emerald-400 hover:to-teal-500 transition-all flex items-center justify-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>무드보드 PNG 저장</span>
            </button>
            <button 
              onClick={() => setCopied(true)}
              className="py-2 px-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-slate-200 font-mono text-[10px] font-semibold transition-all flex items-center justify-center gap-1.5"
            >
              <Copy className="w-3.5 h-3.5 text-emerald-400" />
              <span>{copied ? '복사 완료!' : 'CSS 토큰 복사'}</span>
            </button>
          </div>

        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              디자인 팔레트 무드보드 및 색상 코드 사출 준비 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>EXPORT READY</span>
          </div>
        </div>
      </div>
    </div>
  );
};
