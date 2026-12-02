// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/SmartCropViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR smart-crop
// Injected by: Antigravity Image Precision Engine
// ============================================================================
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Crop, 
  Target, 
  Sparkles, 
  Grid, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  UserCheck, 
  Scan, 
  Layers,
  Scissors
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const PORTRAIT_PHOTO = 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80';

/**
 * [STEP 01] SmartCropMountViewer
 * - 텍스트: 인메모리 고해상도 이미지 디코딩 및 마운트 / 초고해상도 8K 이미지 완벽 지원
 * - 시각화: 16:9 와이드 원본 사진 브라우저 인메모리 버퍼 로드 (원본 미보관 실드)
 */
export const SmartCropMountViewer: React.FC = () => {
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
            RAW CANVAS BUFFER MOUNT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          WIDE 16:9 MOUNTED ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950">
            {/* 와이드 인물 원본 사진 */}
            <img 
              src={PORTRAIT_PHOTO} 
              alt="Wide Original" 
              className="w-full h-full object-cover filter contrast-105"
            />
            {/* 와이드 원본 마킹 룰러 */}
            <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 border border-amber-500/40 font-mono text-[9px] text-amber-300 font-bold">
              ORIGINAL: 3840 x 2160 (16:9)
            </div>
            <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 border border-white/20 font-mono text-[8px] text-zinc-300">
              BUFFER: 36.8 MB (HTTPS · 1H DELETE)
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-300 bg-white/5 p-2 rounded">
            <span className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              대형 RAW/8K 이미지 고화질 로드
            </span>
            <span className="text-amber-400 font-bold">0.02s DECODE</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Scan className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            IMAGE FRAME DECODER
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-amber-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          READY FOR SALIENCE SCAN
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] SmartCropAttentionViewer
 * - 텍스트: 시각적 주목도(Salience) 및 인물 얼굴 인식 / 인물 중심 스마트 헤드룸 확보
 * - 시각화: 인물 얼굴 99.8% 락온 바운딩 박스 및 헤드룸 황금 여백 계산
 */
export const SmartCropAttentionViewer: React.FC = () => {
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
            SALIENCE & FACE ATTENTION AI
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          CONFIDENCE 99.8% ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950">
            <img 
              src={PORTRAIT_PHOTO} 
              alt="Subject Detection" 
              className="w-full h-full object-cover filter contrast-105"
            />
            {/* AI 피사체 락온 십자선 및 바운딩 박스 */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div 
                className="w-24 h-24 border-2 border-rose-400 rounded-lg shadow-[0_0_15px_#fb7185] relative flex flex-col justify-between p-1"
                animate={{ scale: [0.98, 1.02, 0.98] }}
                transition={{ duration: 2.2, repeat: Infinity }}
              >
                {/* 4방위 코너 브래킷 */}
                <div className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t-2 border-l-2 border-white" />
                <div className="absolute -top-1 -right-1 w-2.5 h-2.5 border-t-2 border-r-2 border-white" />
                <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 border-b-2 border-l-2 border-white" />
                <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b-2 border-r-2 border-white" />

                <div className="flex items-center justify-between text-[7px] font-mono text-rose-300 bg-black/70 px-1 rounded">
                  <span>AI FACE</span>
                  <span>LOCKED</span>
                </div>
                <div className="text-[7px] font-mono text-amber-300 bg-black/70 px-1 rounded text-center">
                  HEADROOM +18%
                </div>
              </motion.div>
            </div>

            <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-rose-950/80 border border-rose-500/40 font-mono text-[8px] text-rose-300 font-bold">
              ATTENTION ENTROPY: 0.892
            </div>
            <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 border border-white/20 font-mono text-[8px] text-zinc-300">
              SMART HEADROOM COMPUTED
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-300 bg-white/5 p-2 rounded">
            <span className="flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-rose-400" />
              인물 이마/턱 잘림 효과적 예방
            </span>
            <span className="text-rose-400 font-bold">GOLDEN RATIO LOCK</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Target className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            MULTI-SUBJECT BALANCED
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-rose-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          SUBJECT CENTERED
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] SmartCropCompositionViewer
 * - 텍스트: 1:1, 4:5, 9:16 타겟 비율 맞춤형 프레이밍 / 3분할 법칙(Rule of Thirds) 적용
 * - 시각화: SNS 프리셋(1:1 / 4:5 / 9:16) 3분할 가이드 그리드 및 피사체 중심 정렬
 */
export const SmartCropCompositionViewer: React.FC = () => {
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
            RULE OF THIRDS COMPOSITION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          4:5 INSTA PORTRAIT ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 배경 원본 어둡게 마스킹 */}
            <img 
              src={PORTRAIT_PHOTO} 
              alt="Framing Preview" 
              className="w-full h-full object-cover filter contrast-105 opacity-40"
            />
            
            {/* 4:5 스마트 크롭 프레임 (주인공 중심 하이라이트) */}
            <div className="absolute w-[110px] h-[115px] rounded-md border-2 border-amber-400 bg-transparent shadow-[0_0_20px_rgba(245,158,11,0.3)] overflow-hidden">
              <img 
                src={PORTRAIT_PHOTO} 
                alt="Subject Highlight" 
                className="w-[340px] h-[125px] max-w-none object-cover filter contrast-115 -ml-[115px] -mt-[5px]"
              />
              {/* 3x3 룰 오브 서즈 가이드 라인 */}
              <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 pointer-events-none">
                <div className="border-r border-b border-amber-400/40" />
                <div className="border-r border-b border-amber-400/40" />
                <div className="border-b border-amber-400/40" />
                <div className="border-r border-b border-amber-400/40" />
                <div className="border-r border-b border-amber-400/40" />
                <div className="border-b border-amber-400/40" />
                <div className="border-r border-amber-400/40" />
                <div className="border-r border-amber-400/40" />
                <div />
              </div>
              {/* 교차점 골든 포커스 링 */}
              <div className="absolute top-1/3 left-1/3 -ml-1 -mt-1 w-2 h-2 rounded-full border border-amber-300 bg-amber-400/60" />
            </div>

            {/* SNS 프리셋 뱃지 */}
            <div className="absolute bottom-1 inset-x-2 flex items-center justify-center gap-1.5 font-mono text-[8px]">
              <span className="px-1.5 py-0.5 rounded bg-black/80 text-zinc-400 border border-white/10">1:1 FEED</span>
              <span className="px-1.5 py-0.5 rounded bg-amber-500/30 text-amber-300 border border-amber-500/50 font-bold">4:5 PORTRAIT (ACTIVE)</span>
              <span className="px-1.5 py-0.5 rounded bg-black/80 text-zinc-400 border border-white/10">9:16 REELS</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-300 bg-white/5 p-2 rounded">
            <span className="flex items-center gap-1.5">
              <Grid className="w-3.5 h-3.5 text-amber-400" />
              3분할 법칙 교차점 피사체 자동 정렬
            </span>
            <span className="text-amber-400 font-bold">SNS READY</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            GOLDEN RATIO PRESETS
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-amber-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          FRAME ALIGNED
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] SmartCropSubpixelCutViewer
 * - 텍스트: WebGPU 셰이더 기반 서브픽셀 정밀 절단 / 테두리 계단 현상 없이 매끄러운 크롭
 * - 시각화: 32비트 GPU 레이저 서브픽셀 절단 및 가장자리 안티앨리어싱
 */
export const SmartCropSubpixelCutViewer: React.FC = () => {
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
            SERVER SMART CROP ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          PRECISION CROP ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 정밀 절단된 4:5 피사체 영역 */}
            <div className="relative w-[115px] h-[115px] rounded-lg overflow-hidden border-2 border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
              <img 
                src={PORTRAIT_PHOTO} 
                alt="Subpixel Cut" 
                className="w-[340px] h-[125px] max-w-none object-cover filter contrast-110 -ml-[115px] -mt-[5px]"
              />
              {/* 레이저 절단 애니메이션 라인 */}
              <motion.div 
                className="absolute inset-0 border-2 border-emerald-300"
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </div>

            {/* 절단 사출 텔레메트리 */}
            <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 border border-emerald-500/40 font-mono text-[8px] text-emerald-300">
              CROP RECT: 1080 x 1350
            </div>
            <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 border border-white/20 font-mono text-[8px] text-zinc-300">
              ANTI-ALIASING: 32-BIT RGBA
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-300 bg-white/5 p-2 rounded">
            <span className="flex items-center gap-1.5">
              <Scissors className="w-3.5 h-3.5 text-emerald-400" />
              테두리 계단 현상 없는 서브픽셀 커팅
            </span>
            <span className="text-emerald-400 font-bold">SHARP EDGE</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            FAST CROP PIPELINE
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          SUBPIXEL PRECISION
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] SmartCropExportViewer
 * - 텍스트: 구도가 완벽히 정돈된 이미지 원클릭 다운로드 / 워터마크 없는 100% 원본 해상도
 * - 시각화: SNS 업로드에 최적화된 완성본 다운로드 패키징
 */
export const SmartCropExportViewer: React.FC = () => {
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
            SNS OPTIMIZED CROP EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          1080 x 1350 READY ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-mono">
            <span className="text-zinc-300 font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              SMART CROP MASTER PIECE
            </span>
            <span className="text-amber-400 font-bold">1:1 GOLDEN</span>
          </div>

          <div className="relative h-24 rounded-lg overflow-hidden border border-white/10 bg-black/85 flex items-center justify-between p-3">
            <div className="flex flex-col gap-1 font-mono text-[9px] z-10">
              <span className="text-white font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                황금 비율 구도 재단 완료
              </span>
              <span className="text-zinc-400">타겟 규격: 1080 x 1350 (4:5 인스타그램 피드)</span>
              <span className="text-zinc-400">DPI: 300 DPI 원본 밀도 유지</span>
              <span className="text-amber-400 font-bold mt-0.5">
                피사체 중심도: 자동 중앙 정렬
              </span>
            </div>

            <div className="w-16 h-16 rounded-lg bg-amber-500/10 border border-amber-500/30 flex flex-col items-center justify-center text-amber-400 font-mono text-[8px] font-bold">
              <Download className="w-5 h-5 mb-1 text-amber-400 animate-bounce" />
              CROP
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 bg-white/5 p-1.5 rounded">
            <span>NO WATERMARK · FREE TO START</span>
            <span className="text-emerald-400 font-bold">SAVED</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Download className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            DIRECT WEB DOWNLOAD
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-amber-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          READY FOR UPLOAD
        </div>
      </div>
    </div>
  );
};
