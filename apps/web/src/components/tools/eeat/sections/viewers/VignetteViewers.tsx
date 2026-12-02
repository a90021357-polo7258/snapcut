// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/VignetteViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR vignette
// Injected by: Antigravity Image Precision Engine
// ============================================================================
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Crosshair, 
  Circle, 
  Sliders, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  Sun,
  Moon,
  Sparkles,
  Layers
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

/**
 * [STEP 01] VignetteCenterViewer
 * - 텍스트: 피사체 중심 좌표 지정 / 구도 중심 비대칭 지정 / 로컬 메모리 단독 처리
 * - 시각화: 피사체 위치에 맞추어 자유롭게 이동하는 비대칭 중심점 십자선 타겟팅
 */
export const VignetteCenterViewer: React.FC = () => {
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
            ASYMMETRIC CENTER ANCHOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/40 font-mono text-[10px] font-black tracking-wide">
          CENTER OFFSET: [X: 62%, Y: 45%] ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/70 shadow-2xl">
          {/* 기저 사진 (인물/피사체) */}
          <img 
            src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80" 
            alt="Source Portrait" 
            className="w-full h-full object-cover opacity-60"
          />

          {/* 비대칭 중심점 타겟 십자선 */}
          <motion.div 
            animate={{ scale: [0.95, 1.05, 0.95] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
            className="absolute top-[45%] left-[62%] -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border border-orange-400 bg-orange-500/10 shadow-[0_0_24px_rgba(249,115,22,0.6)] flex items-center justify-center"
          >
            <Crosshair className="w-6 h-6 text-orange-400 animate-spin-slow" />
            <div className="absolute -bottom-5 px-2 py-0.5 rounded bg-black/90 border border-orange-400/50 text-orange-400 font-mono text-[8px] font-black">
              CENTER [62%, 45%]
            </div>
          </motion.div>

          <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 border border-white/10 text-[8.5px] font-mono text-zinc-300">
            주제 강조: 비대칭 인물 얼굴 락온
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Crosshair className="w-3.5 h-3.5 text-orange-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            CUSTOM FOCUS CENTER POSITIONING
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-orange-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          ASYMMETRIC READY
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] VignetteShapeRadiusViewer
 * - 텍스트: 타원 원형 반경 정밀 설계 / 원형부터 가로 타원까지 / 안쪽 보호 영역 확보
 * - 시각화: 원형 및 타원형 비네팅 쉐이프 반경 와이어프레임 및 피사체 보호 안전 구역 뷰
 */
export const VignetteShapeRadiusViewer: React.FC = () => {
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
            ELLIPTICAL SHAPE & RADIUS
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          SAFE ZONE: 45% PRESERVED ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-emerald-500/30 bg-black/60 shadow-2xl flex items-center justify-center">
          {/* 기저 사진 */}
          <img 
            src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80" 
            alt="Source Shape" 
            className="w-full h-full object-cover opacity-50"
          />

          {/* 타원형 비네팅 쉐이프 외곽 가이드 */}
          <div className="absolute w-[300px] h-[170px] rounded-[50%] border-2 border-dashed border-emerald-400/50 bg-emerald-500/10 flex items-center justify-center">
            {/* 안쪽 보호 안전 구역 (전혀 어두워지지 않는 100% 원본 유지 구역) */}
            <div className="w-[180px] h-[100px] rounded-[50%] border border-emerald-400 bg-black/40 flex items-center justify-center">
              <span className="px-2 py-0.5 rounded bg-black/80 text-[8px] font-mono text-emerald-300 font-bold border border-emerald-500/30">
                INNER SAFE ZONE (UNTOUCHED)
              </span>
            </div>
          </div>

          <div className="absolute bottom-2 inset-x-4 flex justify-between text-[8px] font-mono text-zinc-400">
            <span>SHAPE: WIDE ELLIPSE</span>
            <span>ROUNDNESS: 0.65</span>
            <span>RADIUS: 65%</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Circle className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            VARIABLE ELLIPTIC RADIUS CONTROL
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          INNER DETAIL SECURED
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] VignetteFalloffCurveViewer
 * - 텍스트: 부드러움 기반 감쇠 곡선 보간 / 전환 폭 개별 조절 / 밴딩 없는 연속 계조
 * - 시각화: Softness 감쇠(Falloff) 곡선 및 동심원 띠 억제 디더링 그라디언트 뷰
 */
export const VignetteFalloffCurveViewer: React.FC = () => {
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
            FALLOFF CURVE & DITHERING
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          BANDING ARTIFACT: 0% ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-rose-500/30 bg-black/75 shadow-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-mono">
            <span className="text-zinc-300 font-bold">RADIAL FALLOFF SOFTNESS INTERPOLATION</span>
            <span className="text-rose-400 font-bold">SOFTNESS: 75%</span>
          </div>

          {/* 거친 동심원 띠 vs 부드러운 감쇠 곡선 비교 */}
          <div className="grid grid-cols-2 gap-3 my-1">
            <div className="p-2.5 rounded-lg border border-white/10 bg-black/80 flex flex-col justify-between">
              <span className="font-mono text-[9px] text-zinc-400">일반 비네팅</span>
              <div className="my-1.5 p-1.5 rounded bg-black/90 border border-rose-500/40 text-center">
                <span className="font-mono text-[10px] text-rose-400 font-bold">
                  동심원 줄무늬 밴딩
                </span>
              </div>
              <span className="font-mono text-[8px] text-zinc-500">인위적인 경계선 노출</span>
            </div>

            <div className="p-2.5 rounded-lg border border-rose-500/40 bg-rose-500/10 flex flex-col justify-between">
              <span className="font-mono text-[9px] text-rose-300 font-bold">스냅컷 소프트 감쇠</span>
              <div className="my-1.5 p-1.5 rounded bg-black/90 border border-rose-400/40 text-center">
                <span className="font-mono text-[10px] text-white font-bold">
                  자연스러운 시네마틱 감쇠
                </span>
              </div>
              <span className="font-mono text-[8px] text-rose-300">경계가 보이지 않는 전환</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 bg-white/5 p-1.5 rounded">
            <span>DITHERED GRADIENT SHIELD</span>
            <span className="text-white font-bold">SMOOTH PREVIEW</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            SEAMLESS RADIAL FALLOFF CURVE
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-rose-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          NO STEPPING LINES
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] VignetteTintBlendViewer
 * - 텍스트: 검정 흰색 컬러 비네트 합성 / 흰색 비네트로 하이키 연출 / 60fps 실시간 확인
 * - 시각화: 클래식 블랙 비네팅 vs 몽환적인 화이트 하이키 비네팅 듀얼 무드 전환 뷰포트
 */
export const VignetteTintBlendViewer: React.FC = () => {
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
            COLOR & TINT COMPOSITOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          DUAL MOOD: BLACK / WHITE ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-blue-500/30 bg-black/75 shadow-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-mono">
            <span className="text-zinc-300 font-bold">VIGNETTE COLOR TINT PRESETS</span>
            <span className="text-blue-400 font-bold">SOFT BLEND</span>
          </div>

          {/* 블랙 비네트 vs 화이트 비네트 듀얼 프리셋 카드 */}
          <div className="grid grid-cols-2 gap-3 my-1">
            <div className="p-2.5 rounded-lg border border-white/20 bg-black/80 flex flex-col justify-between">
              <div className="flex items-center gap-1.5 text-zinc-300 font-mono text-[9px] font-bold">
                <Moon className="w-3 h-3 text-zinc-400" />
                <span>클래식 블랙 비네팅</span>
              </div>
              <div className="my-1.5 h-7 rounded bg-gradient-to-r from-black via-zinc-800 to-black border border-white/10 flex items-center justify-center font-mono text-[8px] text-zinc-300 font-bold">
                피사체 집중 몰입감
              </div>
              <span className="font-mono text-[8px] text-zinc-400">영화·스냅 포트레이트</span>
            </div>

            <div className="p-2.5 rounded-lg border border-blue-400/40 bg-blue-500/10 flex flex-col justify-between">
              <div className="flex items-center gap-1.5 text-blue-300 font-mono text-[9px] font-bold">
                <Sun className="w-3 h-3 text-amber-300" />
                <span>화이트 하이키 비네팅</span>
              </div>
              <div className="my-1.5 h-7 rounded bg-gradient-to-r from-white via-zinc-100 to-white flex items-center justify-center font-mono text-[8px] text-black font-black shadow-md">
                밝고 몽환적인 연출
              </div>
              <span className="font-mono text-[8px] text-blue-300">웨딩·제품 뷰티 컷</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 bg-white/5 p-1.5 rounded">
            <span>STRENGTH: 65%</span>
            <span className="text-blue-400 font-bold">COLOR CUSTOMIZABLE</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Sliders className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            BLACK & WHITE HIGH-KEY COMPOSITOR
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-blue-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          MULTI-MOOD SUPPORT
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] VignetteExportViewer
 * - 텍스트: 원본 해상도 비네트 저장 / 워터마크 없는 원본 해상도 / 고화질 내보내기
 * - 시각화: 비네팅 효과가 완성된 고화질 이미지 및 원클릭 사출 준비
 */
export const VignetteExportViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            VIGNETTE EXPORT READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          ORIGINAL RESOLUTION ✓
        </div>
      </div>

      {/* 중앙 원클릭 사출 카드 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] rounded-xl overflow-hidden border border-amber-500/40 bg-black/85 shadow-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white font-mono">VIGNETTE_PHOTO.PNG</p>
                <p className="text-[10px] text-zinc-400 font-mono">3840 × 2160 · 4K CINEMATIC</p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-mono text-[9px] font-extrabold border border-amber-500/40">
              NO WATERMARK
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
            <div className="p-2 rounded bg-white/5 border border-white/5 text-zinc-300">
              <span className="text-zinc-400 block text-[9px]">FOCUS EFFECT</span>
              <span className="font-bold text-emerald-400">SUBJECT EMPHASIZED</span>
            </div>
            <div className="p-2 rounded bg-white/5 border border-white/5 text-zinc-300">
              <span className="text-zinc-400 block text-[9px]">EXPORT SPEED</span>
              <span className="font-bold text-white">0.05s INSTANT</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Download className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            1-CLICK HIGH-RES VIGNETTE EXPORT
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-amber-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          READY FOR SNS
        </div>
      </div>
    </div>
  );
};
