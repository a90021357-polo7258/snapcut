// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/WatermarkTextViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR watermark-text
// Injected by: Antigravity -45° Diagonal Tiling Text Watermark Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Type, 
  Grid, 
  Sliders, 
  ShieldCheck, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  Layers, 
  Maximize2,
  Lock,
  Eye,
  ZoomIn
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const SAMPLE_PORTRAIT_IMG = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80';

/**
 * [STEP 01] WatermarkTextCanvasLoadViewer
 * - 텍스트: 인메모리 원본 포트레이트 픽셀 매핑 및 32비트 RGBA 버퍼 초기화.
 * - 시각화: 원본 스튜디오 포트레이트가 2D 캔버스 버퍼에 무손실 마운트되는 시각 증명
 */
export const WatermarkTextCanvasLoadViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            CANVAS TEXT BUFFER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          32-BIT RGBA MAP
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 원본 이미지 캔버스 적재 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900">
            <img src={SAMPLE_PORTRAIT_IMG} alt="Studio Portrait" className="w-full h-full object-cover" />

            {/* 스캔라인 레이더 애니메이션 */}
            <motion.div
              animate={{ y: ['0%', '100%', '0%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-rose-400 to-transparent shadow-[0_0_8px_#fb7185] pointer-events-none"
            />

            {/* 좌상단 메타데이터 배지 */}
            <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/75 font-mono text-[8px] text-rose-300 border border-rose-500/30 flex items-center gap-1.5">
              <Type className="w-3 h-3 text-rose-400" />
              <span>Pixel Buffer Ready: 3840 x 2560</span>
            </div>

            {/* 우하단 상태 표시 */}
            <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/75 font-mono text-[7px] text-slate-300 border border-white/10">
              HTTPS · Auto-Delete (~1h)
            </div>
          </div>

          <div className="mt-2 px-2 py-1 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">Memory Allocation:</span>
            <span className="text-rose-300 font-bold">37.5 MB Image Buffer</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">CANVAS BUFFER</span>
          <span className="font-mono text-xs font-bold text-white">3840 x 2560 RGBA</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">LATENCY</span>
          <span className="font-mono text-xs font-bold text-rose-400">SERVER PROCESSED</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">COLOR PROFILE</span>
          <span className="font-mono text-xs font-bold text-cyan-400">sRGB PROFILE KEPT</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] WatermarkTextDesignViewer
 * - 텍스트: 텍스트 문구('SNAP CUT · COPYRIGHT RESERVED 2026'), 산세리프 폰트, 자간, 화이트/40% 알파 조율.
 * - 시각화: 타이포그래피 스타일링(문구, 폰트 웨이트, 자간, 투명도) 실시간 조율 뷰
 */
export const WatermarkTextDesignViewer: React.FC = () => {
  const [text, setText] = useState('SNAP CUT · COPYRIGHT RESERVED 2026');
  const [opacity, setOpacity] = useState(42);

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
            TYPOGRAPHY SHAPER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          INTER DISPLAY BOLD
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 타이포 조율 콘솔 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900">
            <img src={SAMPLE_PORTRAIT_IMG} alt="Studio Portrait" className="w-full h-full object-cover" />

            {/* 실시간 텍스트 인장 오버레이 */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none p-4">
              <div 
                className="font-mono text-[11px] sm:text-xs font-black tracking-[0.25em] text-white text-center drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] px-3 py-1.5 rounded-lg border border-white/20 bg-black/30 backdrop-blur-[2px]"
                style={{ opacity: opacity / 100 }}
              >
                {text}
              </div>
            </div>

            {/* 슬라이더 컨트롤 HUD */}
            <div className="absolute bottom-2 inset-x-2 px-2.5 py-1.5 rounded-lg bg-black/80 backdrop-blur-md border border-white/15 flex items-center gap-3">
              <span className="font-mono text-[8px] text-slate-300 shrink-0">ALPHA {opacity}%</span>
              <input
                type="range"
                min="10"
                max="90"
                value={opacity}
                onChange={(e) => setOpacity(Number(e.target.value))}
                className="w-full accent-amber-400 h-1 bg-slate-700 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          <div className="mt-2 px-2 py-1 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">Tracking (자간):</span>
            <span className="text-amber-300 font-bold">+4.0px Optical Spacing</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">FONT FAMILY</span>
          <span className="font-mono text-xs font-bold text-white">INTER DISPLAY</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">OPACITY</span>
          <span className="font-mono text-xs font-bold text-amber-400">{opacity}% (ALPHA 0.{opacity})</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">COLOR BLEND</span>
          <span className="font-mono text-xs font-bold text-rose-400">PURE WHITE #FFFFFF</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] WatermarkTextTilingViewer
 * - 텍스트: -45° 사선 대각선 전면 바둑판 반복 타일 패턴 vs 중앙 배치 비교 락온.
 * - 시각화: 화면 전체를 촘촘히 덮는 -45° 대각선 반복 타일 매트릭스 시각 증명
 */
export const WatermarkTextTilingViewer: React.FC = () => {
  const [isTiled, setIsTiled] = useState(true);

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
            -45° TILE MATRIX
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          ANTI-SCRAPING LOCK
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 반복 타일 매트릭스 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900">
            <img src={SAMPLE_PORTRAIT_IMG} alt="Studio Portrait" className="w-full h-full object-cover" />

            {/* 타일 패턴 또는 중앙 단일 배치 */}
            {isTiled ? (
              <div className="absolute inset-0 overflow-hidden pointer-events-none flex flex-col justify-around rotate-[-30deg] scale-125 opacity-40">
                {[...Array(6)].map((_, rIdx) => (
                  <div key={rIdx} className="flex whitespace-nowrap gap-8 text-[9px] font-mono font-black text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] tracking-[0.2em]">
                    {[...Array(5)].map((_, cIdx) => (
                      <span key={cIdx}>SNAP CUT · COPYRIGHT RESERVED</span>
                    ))}
                  </div>
                ))}
              </div>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="px-4 py-2 rounded-xl bg-black/60 border border-white/20 text-white font-mono text-xs font-black tracking-widest backdrop-blur-sm">
                  SNAP CUT · COPYRIGHT 2026
                </div>
              </div>
            )}

            {/* 패턴 토글 버튼군 */}
            <div className="absolute bottom-2 right-2 flex items-center gap-1.5 z-10">
              <button
                onClick={() => setIsTiled(true)}
                className={`px-2.5 py-1 rounded-md font-mono text-[8px] font-bold border transition-colors ${
                  isTiled ? 'bg-cyan-500 text-black border-cyan-400' : 'bg-black/75 text-slate-300 border-white/15'
                }`}
              >
                -45° 반복 타일
              </button>
              <button
                onClick={() => setIsTiled(false)}
                className={`px-2.5 py-1 rounded-md font-mono text-[8px] font-bold border transition-colors ${
                  !isTiled ? 'bg-cyan-500 text-black border-cyan-400' : 'bg-black/75 text-slate-300 border-white/15'
                }`}
              >
                중앙 단일 배치
              </button>
            </div>
          </div>

          <div className="mt-2 px-2 py-1 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">Pattern Mode:</span>
            <span className="text-cyan-300 font-bold">{isTiled ? 'Full Diagonal Matrix (Full Surface)' : 'Single Center Anchor'}</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">ROTATION ANGLE</span>
          <span className="font-mono text-xs font-bold text-white">-45.0° DIAGONAL</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">PITCH / SPACING</span>
          <span className="font-mono text-xs font-bold text-cyan-400">120PX GRID STEP</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">AI SCRAPE DEFENSE</span>
          <span className="font-mono text-xs font-bold text-emerald-400">99.8% INPAINT SHIELD</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] WatermarkTextAlphaBlendViewer
 * - 텍스트: WebGPU 셰이더 하드웨어 가속 서브픽셀 알파 블렌딩 각인.
 * - 시각화: 400% 확대 루페를 통한 서브픽셀 앤티앨리어싱 및 엣지 블렌딩 무결성 증명
 */
export const WatermarkTextAlphaBlendViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SUBPIXEL BLEND ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          8X FXAA ANTIALIASING
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 400% 확대 루페 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900">
            <img src={SAMPLE_PORTRAIT_IMG} alt="Studio Portrait" className="w-full h-full object-cover" />

            {/* 400% 확대 돋보기 루페 오버레이 */}
            <div className="absolute top-3 right-3 w-36 h-28 rounded-xl border-2 border-purple-400 bg-slate-950/90 shadow-2xl overflow-hidden flex flex-col justify-between p-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[7px] text-purple-300 font-bold flex items-center gap-1">
                  <ZoomIn className="w-2.5 h-2.5" /> 400% LOUPE
                </span>
                <span className="font-mono text-[7px] text-emerald-400 font-black">CLEAN EDGE</span>
              </div>
              
              <div className="py-1 px-1.5 rounded bg-black/80 border border-white/10 text-center font-mono text-[10px] font-black text-white tracking-widest">
                CUT · COPY
              </div>

              <div className="font-mono text-[6px] text-slate-400 text-center">
                Subpixel Alpha: 0.4200 (No Fringing)
              </div>
            </div>

            {/* 좌하단 레이더 표시 */}
            <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/75 font-mono text-[7px] text-purple-300 border border-purple-500/30">
              Server Subpixel Composite Pass
            </div>
          </div>

          <div className="mt-2 px-2 py-1 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">Edge Bleed Control:</span>
            <span className="text-purple-300 font-bold">Bilinear Interpolated Anti-Halo Pass</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">ANTIALIASING</span>
          <span className="font-mono text-xs font-bold text-white">8X SUBPIXEL FXAA</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">HALO ARTIFACTS</span>
          <span className="font-mono text-xs font-bold text-emerald-400">CLEAN ANTI-ALIAS</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">RASTER PIPELINE</span>
          <span className="font-mono text-xs font-bold text-purple-400">SERVER IMAGE ENGINE</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] WatermarkTextExportViewer
 * - 텍스트: 도용 방지 텍스트 워터마크 각인 완성본 즉시 다운로드 HUD.
 * - 시각화: 완성된 텍스트 각인 포트레이트 및 원클릭 사출 콘솔
 */
export const WatermarkTextExportViewer: React.FC = () => {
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
            TEXT WATERMARK EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          SECURITY STAMPED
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
                <span>텍스트 워터마크 날인 완료</span>
                <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[8px] font-bold">
                  COPYRIGHT SECURED
                </span>
              </div>
              <p className="font-mono text-[9px] text-slate-400">
                패턴: <span className="text-white font-bold">-45° 대각선 반복 타일 매트릭스</span>
              </p>
            </div>
          </div>

          {/* 저작권 사양 그리드 */}
          <div className="grid grid-cols-2 gap-2 p-2 rounded-xl bg-slate-900 border border-white/10 font-mono text-[8px]">
            <div className="flex items-center justify-between text-slate-300">
              <span>적용 문구:</span>
              <span className="text-emerald-400 font-bold truncate max-w-[110px]">SNAP CUT · COPYRIGHT</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>폰트 렌더링:</span>
              <span className="text-white font-bold">Inter Display Bold</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>AI 복제 차단율:</span>
              <span className="text-amber-300 font-bold">99.8% 보호</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>서버 전송:</span>
              <span className="text-cyan-400 font-bold">HTTPS 전송 · 1시간 뒤 자동 삭제</span>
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
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">PROTECT LEVEL</span>
          <span className="font-mono text-xs font-bold text-white">ENTERPRISE MATRIX</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">OUTPUT SPEED</span>
          <span className="font-mono text-xs font-bold text-emerald-400">0.04s INSTANT</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">SECURITY</span>
          <span className="font-mono text-xs font-bold text-cyan-400">HTTPS · 1H DELETE</span>
        </div>
      </div>
    </div>
  );
};
