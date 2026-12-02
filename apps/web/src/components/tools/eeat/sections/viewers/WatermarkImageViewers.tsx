// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/WatermarkImageViewers.tsx]
// ⚠️ FROZEN LAYOUT BLOCK: VISUAL DEMO FOR watermark-image
// Injected by: Antigravity 9-Anchor Subpixel Image Logo Watermark Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Stamp, 
  Grid, 
  Sliders, 
  Eye, 
  Download, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles, 
  Layers, 
  Maximize2,
  Lock
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const SAMPLE_ARCH_IMG = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80';

/**
 * [STEP 01] WatermarkImageMountViewer
 * - 텍스트: 투명 PNG 로고 및 브랜드 서명 마운트.
 * - 시각화: 원본 건축 사진 위에 투명 알파 채널 브랜드 로고(AURA STUDIO)가 얹어지는 시각 증명
 */
export const WatermarkImageMountViewer: React.FC = () => {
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
            ALPHA LOGO MOUNT ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          TRANSPARENT PNG LAYER
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 원본 사진 위 로고 레이어 마운트 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900">
            <img src={SAMPLE_ARCH_IMG} alt="Architecture" className="w-full h-full object-cover" />

            {/* 마운트된 투명 로고 인장 (중앙 플로팅 연출) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <div className="px-4 py-3 rounded-2xl bg-black/60 backdrop-blur-md border border-amber-400/40 shadow-2xl flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-400/60 flex items-center justify-center text-amber-300">
                  <Stamp className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-mono text-xs font-black tracking-wider text-white">
                    AURA STUDIO
                  </div>
                  <div className="font-mono text-[7px] text-amber-300/90 tracking-widest uppercase">
                    ORIGINAL ARCHITECTURE PHOTOGRAPHY
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 좌하단 레이어 정보 배지 */}
            <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/75 font-mono text-[7px] text-slate-300 border border-white/10">
              Layer 2: 32-bit RGBA Alpha Mask
            </div>
          </div>

          <div className="mt-2 px-2 py-1 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">Supported Logo Assets:</span>
            <span className="text-amber-300 font-bold">W3C SVG, Alpha PNG, WebP Vector</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">LOGO FORMAT</span>
          <span className="font-mono text-xs font-bold text-white">TRANSPARENT PNG/SVG</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">ALPHA PRECISION</span>
          <span className="font-mono text-xs font-bold text-amber-400">8-BIT PER CHANNEL</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">LOAD SPEED</span>
          <span className="font-mono text-xs font-bold text-emerald-400">5 POSITIONS</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] WatermarkImageAnchorViewer
 * - 텍스트: 단일 배치 또는 전면 반복 타일링 선택.
 * - 시각화: 3x3 9개 앵커 중 우하단(Bottom-Right) 락온 & 타일링 모드 비교
 */
export const WatermarkImageAnchorViewer: React.FC = () => {
  const [selectedAnchor, setSelectedAnchor] = useState<number>(8); // 8: Bottom-Right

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
            9-POINT ANCHOR GRID
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          BOTTOM-RIGHT LOCKED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 9개 앵커 핀 & 우하단 로고 배치 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900">
            <img src={SAMPLE_ARCH_IMG} alt="Architecture" className="w-full h-full object-cover" />

            {/* 3x3 앵커 포인트 매트릭스 그리드 오버레이 */}
            <div className="absolute inset-4 grid grid-cols-3 grid-rows-3 gap-2 pointer-events-none">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((pos) => (
                <div
                  key={pos}
                  className={`flex items-center justify-center ${
                    pos === selectedAnchor ? 'ring-2 ring-blue-400 rounded-lg bg-blue-500/30' : ''
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      pos === selectedAnchor ? 'bg-blue-400 scale-125' : 'bg-white/40'
                    }`}
                  />
                </div>
              ))}
            </div>

            {/* 선택된 우하단 위치에 날인된 워터마크 로고 */}
            <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md border border-amber-400/50 shadow-lg flex items-center gap-1.5">
              <Stamp className="w-3.5 h-3.5 text-amber-300" />
              <span className="font-mono text-[8px] font-bold text-white tracking-wider">
                © AURA STUDIO
              </span>
            </div>
          </div>

          {/* 앵커 프리셋 버튼 바 */}
          <div className="mt-2 px-2 py-1 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-300">Anchor Mode:</span>
            <div className="flex items-center gap-1.5">
              <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-bold">
                Single (Bottom-Right)
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-400 hover:text-white">
                45° Diagonal Tile
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">ANCHOR POINTS</span>
          <span className="font-mono text-xs font-bold text-white">9 PRESET MATRICES</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">MARGIN PADDING</span>
          <span className="font-mono text-xs font-bold text-blue-400">24PX SAFE ZONE</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">TILE REPEAT</span>
          <span className="font-mono text-xs font-bold text-emerald-400">TILED / ISOLATED</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] WatermarkImageOpacityViewer
 * - 텍스트: 1% 단위 미세 투명도 및 각도 조절.
 * - 시각화: 알파 투명도 35% 미세 조정 & 정밀 회전 각도 튜닝 슬라이더 뷰
 */
export const WatermarkImageOpacityViewer: React.FC = () => {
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
            OPACITY & ROTATION TUNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          OPACITY 35% · 0.0°
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 투명도 35% 슬라이더 & 미세 블렌딩 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900">
            <img src={SAMPLE_ARCH_IMG} alt="Architecture" className="w-full h-full object-cover" />

            {/* 35% 반투명 로고 각인 (우하단) */}
            <div
              className="absolute bottom-3 right-3 px-3 py-1.5 rounded-xl bg-black/40 backdrop-blur-sm border border-white/30 shadow-lg flex items-center gap-2"
              style={{ opacity: 0.85 }}
            >
              <Stamp className="w-4 h-4 text-amber-300" />
              <span className="font-mono text-[9px] font-black text-white/90 tracking-wider">
                © AURA ARCHITECTURE
              </span>
            </div>
          </div>

          {/* 슬라이더 제어판 HUD */}
          <div className="mt-2 p-2 rounded-xl bg-slate-950 border border-white/10 font-mono text-[8px] space-y-1">
            <div className="flex items-center justify-between text-slate-300">
              <span className="flex items-center gap-1 text-cyan-300">
                <Sliders className="w-3 h-3" />
                <span>투명도 (Opacity): 35%</span>
              </span>
              <span className="text-white font-bold">회전 각도 (Rotation): 0.0°</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <div className="h-full bg-cyan-400 w-[35%]" />
            </div>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">ALPHA GRANULARITY</span>
          <span className="font-mono text-xs font-bold text-white">1% STEP RESOLUTION</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">GAMMA CORRECTION</span>
          <span className="font-mono text-xs font-bold text-cyan-400">sRGB LINEAR BLEND</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">SCALE SLIDER</span>
          <span className="font-mono text-xs font-bold text-emerald-400">0.2X ~ 2.0X SCALABLE</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] WatermarkImagePreviewViewer
 * - 텍스트: 원본 화질 1:1 무지연 캔버스 모니터링.
 * - 시각화: 위치·투명도·크기 비율 적용 예시 뷰파인더
 */
export const WatermarkImagePreviewViewer: React.FC = () => {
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
            OPACITY & SCALE CONTROL
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          1:1 SUBPIXEL ACCURACY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 고화질 1:1 프리뷰 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 flex items-center justify-center">
            <img src={SAMPLE_ARCH_IMG} alt="Architecture" className="w-full h-full object-cover" />

            {/* 고해상도 워터마크 로고 인장 */}
            <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-xl bg-black/70 backdrop-blur-md border border-amber-400/60 shadow-xl flex items-center gap-2">
              <Stamp className="w-4 h-4 text-amber-300" />
              <div className="font-mono text-[9px] font-black text-white">
                © AURA STUDIO
              </div>
            </div>

            {/* 배치 옵션 배지 */}
            <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-black/80 border border-emerald-400/40 font-mono text-[7px] text-emerald-400 flex items-center gap-1 font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>OPACITY · SCALE</span>
            </div>
          </div>

          <div className="mt-2 px-2 py-1 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">Canvas Rendering Mode:</span>
            <span className="text-emerald-400 font-bold">Hardware Accelerated Canvas2D</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">FRAME RATE</span>
          <span className="font-mono text-xs font-bold text-white">5 POSITIONS</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">INTERACTION LAG</span>
          <span className="font-mono text-xs font-bold text-emerald-400">SHARP ENGINE</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">SUBPIXEL ALIGN</span>
          <span className="font-mono text-xs font-bold text-cyan-400">CRISP & HALO-FREE</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] WatermarkImageExportViewer
 * - 텍스트: 색상 프로파일 보존 초고속 다운로드.
 * - 시각화: 300DPI 인쇄 규격 패킹 & 저작권 각인 완료 초고속 다운로드 HUD
 */
export const WatermarkImageExportViewer: React.FC = () => {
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
            COPYRIGHT STAMPED EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          SHARP COMPOSITE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 원클릭 사출 HUD */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          {/* 완료 인포 헤더 */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <span>이미지 로고 워터마크 날인 완료</span>
                <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[8px] font-bold">
                  COPYRIGHT SECURED
                </span>
              </div>
              <p className="font-mono text-[9px] text-slate-400">
                배치 옵션: <span className="text-white font-bold">5가지 위치 · 투명도 · 크기 비율</span>
              </p>
            </div>
          </div>

          {/* 저작권 보증 사양 그리드 */}
          <div className="grid grid-cols-2 gap-2 p-2 rounded-xl bg-slate-900 border border-white/10 font-mono text-[8px]">
            <div className="flex items-center justify-between text-slate-300">
              <span>인쇄 해상도:</span>
              <span className="text-emerald-400 font-bold">300 DPI Commercial</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>합성 방식:</span>
              <span className="text-white font-bold">Subpixel Alpha Blend</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>도용 방지 효력:</span>
              <span className="text-amber-300 font-bold">출처 및 저작자 명시</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>서버 전송:</span>
              <span className="text-cyan-400 font-bold">HTTPS 서버 처리 · 약 1시간 후 삭제</span>
            </div>
          </div>

          {/* 사출 조작 버튼군 */}
          <div className="flex items-center gap-2">
            <button className="flex-1 py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-mono text-xs font-black flex items-center justify-center gap-1.5 transition-colors shadow-lg shadow-emerald-500/20">
              <Download className="w-3.5 h-3.5" />
              <span>워터마크 각인 사진 다운로드</span>
            </button>
            <button className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-mono text-[10px] font-bold border border-white/10 flex items-center gap-1 transition-colors">
              <Lock className="w-3.5 h-3.5 text-cyan-400" />
              <span>보증서 발급</span>
            </button>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">PRINT QUALITY</span>
          <span className="font-mono text-xs font-bold text-white">300 DPI RASTER</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">COLOR PROFILE</span>
          <span className="font-mono text-xs font-bold text-emerald-400">ICC PROFILE PRESERVED</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">SECURITY</span>
          <span className="font-mono text-xs font-bold text-cyan-400">HTTPS · 1H DELETE</span>
        </div>
      </div>
    </div>
  );
};
