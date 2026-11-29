// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/BackgroundReplaceViewers.tsx]
// ⚠️ FROZEN LAYOUT BLOCK: VISUAL DEMO FOR background-replace
// Injected by: Antigravity Neural Backdrop & Lighting Engine
// ============================================================================
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Layers, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  Sun, 
  ShoppingBag, 
  Scissors,
  Camera
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const SNEAKER_BEFORE = '/assets/showcase/sneaker_product_before.jpg';
const SNEAKER_AFTER = '/assets/showcase/sneaker_product_after.png';

/**
 * [STEP 01] BgReplaceMattingViewer
 * - 텍스트: 신발 밑창, 제품 외곽선의 0.1px 미세 엣지 추출 / 32비트 알파 채널 / 그림자 영역 보존
 * - 시각화: 거리 벽돌 배경 위 스니커즈 밑창 및 외곽선 0.1px 서브픽셀 알파 매팅 레이저 스캔
 */
export const BgReplaceMattingViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-[#FF4200] animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            REMBG SUBJECT MATTING
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-[#FF4200]/20 text-[#FF4200] border border-[#FF4200]/40 font-mono text-[10px] font-black tracking-wide">
          EDGE FIDELITY 0.1px ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 거리 벽돌 배경 제품 원본 사진 */}
            <img 
              src={SNEAKER_BEFORE} 
              alt="Raw Product Shot" 
              className="w-full h-full object-cover filter contrast-105"
            />

            {/* 외곽선 0.1px 레이저 스캐닝 라인 */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <motion.div 
                className="w-56 h-24 border border-[#FF4200] rounded-xl shadow-[0_0_15px_#ff4200]"
                animate={{ opacity: [0.5, 0.9, 0.5] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              />
            </div>

            <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/85 border border-[#FF4200]/40 font-mono text-[8px] text-[#FF4200] font-bold">
              SOLE & LACE MATTING
            </div>
            <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/85 border border-white/20 font-mono text-[8px] text-zinc-300">
              CONTACT SHADOW SAVED
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-300 bg-white/5 p-2 rounded">
            <span className="flex items-center gap-1.5">
              <Scissors className="w-3.5 h-3.5 text-[#FF4200]" />
              서버 rembg 피사체 분리 및 경계 페더(0~20px)
            </span>
            <span className="text-[#FF4200] font-bold">32-BIT ALPHA</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-[#FF4200]" />
          <span className="font-mono text-[11px] font-bold text-white">
            PRODUCT MASK ISOLATED
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-[#FF4200] font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          READY FOR STUDIO SCENE
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] BgReplaceCompositingViewer
 * - 텍스트: 고급 대리석, 모던 카페, 자연광 백드롭 자동 적용 / 5600K 앰비언트 라이트 동기화
 * - 시각화: 럭셔리 화이트 대리석 스튜디오 백드롭 위 제품 합성 및 5600K 광원 그림자 일치화
 */
export const BgReplaceCompositingViewer: React.FC = () => {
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
            5600K STUDIO BACKDROP ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          SOLID · GRADIENT (0~360°)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 스튜디오 백드롭 합성 완료본 */}
            <img 
              src={SNEAKER_AFTER} 
              alt="Studio Backdrop Synthesized" 
              className="w-full h-full object-cover filter contrast-110"
            />

            {/* 씬 템플릿 선택 뱃지 바 */}
            <div className="absolute bottom-1 inset-x-2 flex items-center justify-center gap-1 font-mono text-[8px]">
              <span className="px-1.5 py-0.5 rounded bg-amber-500/30 text-amber-300 border border-amber-500/50 font-bold">MARBLE STUDIO (ACTIVE)</span>
              <span className="px-1.5 py-0.5 rounded bg-black/80 text-zinc-400 border border-white/10">WARM OAK</span>
              <span className="px-1.5 py-0.5 rounded bg-black/80 text-zinc-400 border border-white/10">SUNLIGHT TERRACE</span>
            </div>

            <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/85 border border-amber-500/40 font-mono text-[8px] text-amber-300 font-bold">
              LUXURY SCENE COMPOSITED
            </div>
            <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-black/85 border border-white/20 font-mono text-[8px] text-zinc-300">
              LIGHT: 5600K KEY+FILL
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-300 bg-white/5 p-2 rounded">
            <span className="flex items-center gap-1.5">
              <Sun className="w-3.5 h-3.5 text-amber-400" />
              피사체 붕 뜸 방지 접촉 그림자 및 심도 보케 일치화
            </span>
            <span className="text-amber-400 font-bold">DOF BOKEH</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Camera className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            SCENE BLENDING HARMONIZED
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-amber-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          READY TO SELL
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] BgReplaceExportViewer
 * - 텍스트: PNG·WebP 출력 선택 및 서버 처리 후 약 1시간 자동 삭제
 * - 시각화: 매출을 극대화하는 전문 카탈로그 샷 원클릭 초고속 사출 패키징
 */
export const BgReplaceExportViewer: React.FC = () => {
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
            E-COMMERCE CATALOG EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          SMARTSTORE 1:1 READY ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-mono">
            <span className="text-zinc-300 font-bold flex items-center gap-1.5">
              <ShoppingBag className="w-3.5 h-3.5 text-emerald-400" />
              STUDIO CATALOG SHOT
            </span>
            <span className="text-emerald-400 font-bold">PNG · WebP</span>
          </div>

          <div className="relative h-24 rounded-lg overflow-hidden border border-white/10 bg-black/85 flex items-center justify-between p-3">
            <div className="flex flex-col gap-1 font-mono text-[9px] z-10">
              <span className="text-white font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                프리미엄 스튜디오 씬 합성 완료
              </span>
              <span className="text-zinc-400">용도: 스마트스토어/쿠팡 썸네일 규격</span>
              <span className="text-zinc-400">옵션: 단색 HEX · 그라데이션 · 페더 0~20px</span>
              <span className="text-emerald-400 font-bold mt-0.5">
                대관료 0원 초고화질 카탈로그 즉각 다운로드
              </span>
            </div>

            <div className="w-16 h-16 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex flex-col items-center justify-center text-emerald-400 font-mono text-[8px] font-bold">
              <Download className="w-5 h-5 mb-1 text-emerald-400 animate-bounce" />
              CATALOG
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 bg-white/5 p-1.5 rounded">
            <span>HTTPS SERVER · AUTO DELETE (~1H)</span>
            <span className="text-emerald-400 font-bold">DOWNLOAD READY</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Download className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            HTTPS EXPORT READY
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          SAVED IN MEMORY
        </div>
      </div>
    </div>
  );
};
