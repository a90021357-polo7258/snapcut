// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/ReplaceColorViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR replace-color
// Injected by: Antigravity Image Precision Engine
// ============================================================================
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Pipette, 
  Layers, 
  Sparkles, 
  Sliders, 
  Download, 
  ShieldCheck, 
  CheckCircle2,
  Activity,
  Zap,
  Crosshair,
  RefreshCw,
  SunMedium
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

/**
 * [STEP 01] ReplaceColorEyedropperViewer
 * - 텍스트: 타겟 픽셀 샘플링 및 색공간 정규화 / 안티에일리어싱 평균 샘플링 / CIELAB 색차 모델 전개
 * - 시각화: 원클릭 스포이드 3x3 샘플링 십자선 및 RGB/HSL/CIELAB 좌표 락온
 */
export const ReplaceColorEyedropperViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            3X3 PIXEL COLOR PICKER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/40 font-mono text-[10px] font-black tracking-wide">
          CIELAB LOCK-ON: #E11D48 ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/70 shadow-2xl">
          {/* 기저 사진 (빨간색 스포츠카 / 드레스) */}
          <img 
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80" 
            alt="Source Car" 
            className="w-full h-full object-cover opacity-60"
          />

          {/* 중앙 스포이드 샘플링 십자선 */}
          <motion.div 
            animate={{ scale: [0.95, 1.05, 0.95] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full border-2 border-orange-500 bg-black/75 shadow-[0_0_24px_rgba(249,115,22,0.6)] flex items-center justify-center"
          >
            <Crosshair className="w-8 h-8 text-orange-400 animate-spin-slow" />
            <div className="absolute inset-2 rounded-full border border-orange-400/30" />
            <span className="absolute -bottom-6 px-2 py-0.5 rounded bg-black/90 border border-orange-400/50 text-orange-400 font-mono text-[8.5px] font-black">
              3x3 AVG SAMPLE
            </span>
          </motion.div>

          {/* 우측 상단 추출 색상 정보 카드 */}
          <div className="absolute top-2 right-2 p-2 rounded-lg bg-black/85 border border-white/10 space-y-1 font-mono text-[9px]">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#E11D48] border border-white/40 shadow-sm" />
              <span className="text-white font-bold">TARGET: RED</span>
            </div>
            <div className="text-zinc-400 text-[8px]">
              RGB: 225, 29, 72<br />
              HSL: 347°, 77%, 50%<br />
              CIELAB: L*48 a*69 b*28
            </div>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Pipette className="w-3.5 h-3.5 text-orange-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            1-CLICK TARGET PIXEL SAMPLING
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-orange-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          CIELAB ACCURATE
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] ReplaceColorDeltaEMaskViewer
 * - 텍스트: 델타-E(ΔE) 허용 오차 기반 유사 색역 분리 / 무단계 허용 오차 슬라이더 / 실시간 마스크 미리보기
 * - 시각화: 빛과 그림자 주름까지 감싸는 흑백 실루엣 마스크 및 오차범위 슬라이더
 */
export const ReplaceColorDeltaEMaskViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            DELTA-E SPECTRUM MASK
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          TOLERANCE: ±22% ΔE ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-emerald-500/30 bg-black/75 shadow-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-mono">
            <span className="text-zinc-300 font-bold flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-emerald-400" />
              LUMINANCE & SHADOW CONTOUR MASK
            </span>
            <span className="text-emerald-400 font-bold">REALTIME MASK</span>
          </div>

          {/* 중앙 흑백 마스크 분리 시연 */}
          <div className="relative h-24 rounded-lg overflow-hidden border border-white/10 bg-black/90 flex items-center justify-between p-3">
            <div className="flex flex-col gap-1 z-10 font-mono text-[9px]">
              <span className="text-white font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded bg-white border" />
                선택 영역: 순백색 (치환 대상)
              </span>
              <span className="text-zinc-400 flex items-center gap-1">
                <span className="w-2 h-2 rounded bg-black border border-white/20" />
                보존 영역: 딥 블랙 (배경·유리 격리)
              </span>
              <span className="text-emerald-400 font-extrabold mt-1">
                그림자 및 반사광 음영 정밀 포착
              </span>
            </div>

            <div className="w-20 h-16 rounded border border-emerald-500/40 bg-black flex items-center justify-center">
              <span className="text-[10px] font-mono text-emerald-300 font-bold text-center leading-tight">
                MASK<br />ACTIVE
              </span>
            </div>
          </div>

          {/* 하단 허용오차 슬라이더 인디케이터 */}
          <div className="flex items-center justify-between text-[10px] font-mono bg-white/5 p-1.5 rounded text-zinc-300">
            <span>TOLERANCE RANGE</span>
            <span className="text-emerald-400 font-bold">CLEAN EDGE MASK</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Sliders className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            DELTA-E SHADOW-PRESERVED MASKING
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          SEAMLESS BOUNDS
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] ReplaceColorRecolorViewer
 * - 텍스트: 목표 HSL 색조·채도·명도 실시간 치환 / 원래 명암비 보존 / 휘도 보존 색조 회전
 * - 시각화: Red ➔ Cyan/Blue 실시간 색조 스펙트럼 회전 및 주름 명암 질감 보존
 */
export const ReplaceColorRecolorViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            HUE ROTATION & RECOLOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          TEXTURE & LUMINANCE: PRESERVED ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-rose-500/30 bg-black/75 shadow-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-mono">
            <span className="text-zinc-300 font-bold flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5 text-rose-400" />
              HSL CHROMA RECOLORING
            </span>
            <span className="text-rose-400 font-bold">RED ➔ CYAN BLUE</span>
          </div>

          {/* 치환 전/후 컬러 칩 대조 */}
          <div className="grid grid-cols-2 gap-3 my-1">
            <div className="p-2.5 rounded-lg border border-rose-500/30 bg-rose-500/10 flex flex-col justify-between">
              <span className="font-mono text-[9px] text-rose-400 font-bold">ORIGINAL CHROMA</span>
              <div className="my-1.5 h-8 rounded bg-[#E11D48] flex items-center justify-center font-mono text-[9px] text-white font-black shadow-md">
                RED (#E11D48)
              </div>
              <span className="font-mono text-[8px] text-zinc-400">광택 하이라이트 원본</span>
            </div>

            <div className="p-2.5 rounded-lg border border-blue-500/40 bg-blue-500/10 flex flex-col justify-between">
              <span className="font-mono text-[9px] text-blue-400 font-bold">RECOLORED TARGET</span>
              <div className="my-1.5 h-8 rounded bg-[#0284C7] flex items-center justify-center font-mono text-[9px] text-white font-black shadow-md">
                CYAN (#0284C7)
              </div>
              <span className="font-mono text-[8px] text-blue-300">명암비/그림자 최대한 보존</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 bg-white/5 p-1.5 rounded">
            <span>SURFACE LEATHER / PAINT FINISH</span>
            <span className="text-white font-bold">NATURAL RENDERING</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <SunMedium className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            LUMINANCE-PRESERVED HUE ROTATION
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-rose-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          SHADOW KEPT
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] ReplaceColorEdgeBlendViewer
 * - 텍스트: 경계선 앤티에일리어싱 및 디프린지 정돈 / 컬러 블리드 역방향 억제 / 부드러운 페더링 커브
 * - 시각화: 경계선 픽셀 디프린지 스무딩 및 배경 번짐 없는 깔끔한 엣지 마감
 */
export const ReplaceColorEdgeBlendViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            DE-FRINGE & EDGE SMOOTHING
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          COLOR BLEED: 0.00% ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-blue-500/30 bg-black/75 shadow-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-mono">
            <span className="text-zinc-300 font-bold">SUBPIXEL EDGE INTERPOLATION</span>
            <span className="text-blue-400 font-bold">FEATHER: 0.8px</span>
          </div>

          {/* 경계선 디프린지 비교 */}
          <div className="grid grid-cols-2 gap-3 my-1">
            <div className="p-2.5 rounded-lg border border-white/10 bg-black/80 flex flex-col justify-between">
              <span className="font-mono text-[9px] text-zinc-400">일반 색상 교체</span>
              <div className="my-1.5 p-1.5 rounded bg-black/90 border border-rose-500/40 text-center">
                <span className="font-mono text-[10px] text-rose-400 font-bold">
                  붉은 잔여 테두리 번짐
                </span>
              </div>
              <span className="font-mono text-[8px] text-zinc-500">지저분한 후광 아티팩트</span>
            </div>

            <div className="p-2.5 rounded-lg border border-blue-500/40 bg-blue-500/10 flex flex-col justify-between">
              <span className="font-mono text-[9px] text-blue-400 font-bold">스냅컷 디프린지</span>
              <div className="my-1.5 p-1.5 rounded bg-black/90 border border-blue-400/40 text-center">
                <span className="font-mono text-[10px] text-blue-300 font-bold">
                  매끄러운 서브픽셀 마감
                </span>
              </div>
              <span className="font-mono text-[8px] text-blue-400">자연스러운 알파 융합</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 bg-white/5 p-1.5 rounded">
            <span>REVERSE BLEED SUPPRESSION</span>
            <span className="text-emerald-400 font-bold">SEAMLESS MATCH</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            ANTI-ALIASED FEATHERING CURVE
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-blue-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          NO COLOR BLEED
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] ReplaceColorExportViewer
 * - 텍스트: 원본 해상도 유지 고화질 이미지 즉시 다운로드 / 브라우저 우선 무손실 저장
 * - 시각화: 색상 치환 완료 고해상도 이미지 및 원클릭 사출 준비
 */
export const ReplaceColorExportViewer: React.FC = () => {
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
            RECOLOR EXPORT READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          HTTPS · AUTO-DELETE ~1H ✓
        </div>
      </div>

      {/* 중앙 원클릭 사출 카드 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] rounded-xl overflow-hidden border border-emerald-500/40 bg-black/85 shadow-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                <Pipette className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white font-mono">RECOLORED_IMAGE.PNG</p>
                <p className="text-[10px] text-zinc-400 font-mono">3840 × 2160 · 4K HIGH-RES</p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-[9px] font-extrabold border border-emerald-500/40">
              NO WATERMARK
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
            <div className="p-2 rounded bg-white/5 border border-white/5 text-zinc-300">
              <span className="text-zinc-400 block text-[9px]">TARGET SWAP</span>
              <span className="font-bold text-emerald-400">RED ➔ CYAN BLUE</span>
            </div>
            <div className="p-2 rounded bg-white/5 border border-white/5 text-zinc-300">
              <span className="text-zinc-400 block text-[9px]">PROCESSING TIME</span>
              <span className="font-bold text-white">0.04s INSTANT</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Download className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            1-CLICK HIGH-RES WEB DOWNLOAD
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          ORIGINAL RES KEPT
        </div>
      </div>
    </div>
  );
};
