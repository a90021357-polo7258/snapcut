// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/EraseObjectViewers.tsx]
// ⚠️ FROZEN LAYOUT BLOCK: VISUAL DEMO FOR erase-object
// Injected by: Antigravity LaMa Inpainting AI Engine
// ============================================================================
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Eraser, 
  Sparkles, 
  Layers, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  Paintbrush, 
  Eye, 
  Crosshair,
  ShieldCheck
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const OBJECT_BEFORE = '/assets/showcase/erase_object_before.jpg';
const OBJECT_AFTER = '/assets/showcase/erase_object_after.jpg';

/**
 * [STEP 01] EraseBrushMaskingViewer
 * - 텍스트: 지우고 싶은 대상 브러시 터치 드로잉 / 반지름 1px~100px 미세 브러시 조절 / 압력 감응형 가변 브러시
 * - 시각화: 브러시(5~100px) 또는 올가미(Lasso)로 제거 대상 영역을 지정하는 마스킹 예시
 */
export const EraseBrushMaskingViewer: React.FC = () => {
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
            VARIABLE BRUSH MASK ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-[#FF4200]/20 text-[#FF4200] border border-[#FF4200]/40 font-mono text-[10px] font-black tracking-wide">
          RADIUS 32px · PRESSURE 0.85 ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950">
            {/* 해변 방해물 포함 원본 사진 */}
            <img 
              src={OBJECT_BEFORE} 
              alt="Obstacle Original" 
              className="w-full h-full object-cover filter contrast-105"
            />

            {/* 삼각뿔 객체 위 붉은색 브러시 마스크 애니메이션 */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div 
                className="w-16 h-20 bg-rose-500/50 rounded-full blur-[2px] border-2 border-rose-400 relative flex items-center justify-center shadow-[0_0_20px_#f43f5e]"
                animate={{ opacity: [0.6, 0.9, 0.6] }}
                transition={{ duration: 1.6, repeat: Infinity }}
              >
                <div className="absolute -top-3 -right-3 px-1.5 py-0.5 rounded bg-black/90 border border-rose-500 font-mono text-[7px] text-rose-300 font-bold whitespace-nowrap">
                  TARGET CONE MASKED
                </div>
              </motion.div>
            </div>

            {/* 브러시 십자선 커서 HUD */}
            <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/80 border border-white/20 font-mono text-[8px] text-zinc-300 flex items-center gap-1">
              <Paintbrush className="w-2.5 h-2.5 text-[#FF4200]" />
              <span>BRUSH 5~100px · LASSO</span>
            </div>
            <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-rose-950/80 border border-rose-500/40 font-mono text-[8px] text-rose-300 font-bold">
              MASK ACTIVE
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-300 bg-white/5 p-2 rounded">
            <span className="flex items-center gap-1.5">
              <Eraser className="w-3.5 h-3.5 text-[#FF4200]" />
              반지름 1px~100px 미세 브러시 조절 & 지우개 모드
            </span>
            <span className="text-[#FF4200] font-bold">BRUSH / LASSO</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Paintbrush className="w-3.5 h-3.5 text-[#FF4200]" />
          <span className="font-mono text-[11px] font-bold text-white">
            SELECTION MASK ESTABLISHED
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-[#FF4200] font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          READY FOR LAMA ANALYSIS
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] EraseContextAnalysisViewer
 * - 텍스트: 배경 텍스처 및 구조 라인 분석 / 기하학적 에지 연속성 추론 / 조명 및 색조 일관성 측정
 * - 시각화: 지평선·모래결 기하학적 연속성 라인 추론 및 5600K 자연광 일관성 분석 HUD
 */
export const EraseContextAnalysisViewer: React.FC = () => {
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
            LAMA CONTEXT & EDGE RECEPTIVE MAP
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          LAMA AI INPAINTING
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950">
            <img 
              src={OBJECT_BEFORE} 
              alt="Context Analysis" 
              className="w-full h-full object-cover filter contrast-105"
            />

            {/* 연속 기하학 구조선 (지평선 & 파도 라인 추론 SVG) */}
            <svg className="w-full h-full absolute inset-0 pointer-events-none" viewBox="0 0 340 125">
              {/* 바다 수평선 연장선 */}
              <line x1="0" y1="48" x2="340" y2="48" stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="4 2" />
              {/* 모래사장 결 기하학 에지 */}
              <motion.path 
                d="M0,85 Q160,75 340,90" 
                fill="none" 
                stroke="#38bdf8" 
                strokeWidth="1.5" 
                strokeDasharray="3 3"
                animate={{ strokeDashoffset: [0, -20] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              />
              {/* 보이드 분석 렉트 */}
              <rect x="135" y="45" width="60" height="55" fill="none" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="3 2" />
            </svg>

            <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/40 font-mono text-[8px] text-cyan-300 font-bold">
              GEOMETRIC EDGE INFERENCE
            </div>
            <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 border border-white/20 font-mono text-[8px] text-zinc-300">
              LIGHTING: 5600K AMBIENT
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-300 bg-white/5 p-2 rounded">
            <span className="flex items-center gap-1.5">
              <Crosshair className="w-3.5 h-3.5 text-cyan-400" />
              지평선·바닥 결 끊김 없는 기하학 분석
            </span>
            <span className="text-cyan-400 font-bold">512px RECEPTIVE</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            CONTEXT VECTOR HARMONIZED
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-cyan-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          READY FOR NEURAL SYNTHESIS
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] EraseNeuralInpaintViewer
 * - 텍스트: 서버 LaMa AI 인페인팅을 통한 마스크 영역 주변 배경 복원
 * - 시각화: LaMa 신경망이 모래알 픽셀과 파도 질감을 실시간 생성하며 붉은 마스크를 지워내는 과정
 */
export const EraseNeuralInpaintViewer: React.FC = () => {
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
            REALTIME NEURAL INPAINT SYNTHESIS
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          CONTEXT FILL (SAMPLE)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950">
            {/* 인페인팅 완성본 배경 */}
            <img 
              src={OBJECT_AFTER} 
              alt="Inpainted Texture" 
              className="w-full h-full object-cover filter contrast-105"
            />

            {/* 신경망 생성 펄스 스캔 이펙트 */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <motion.div 
                className="w-20 h-24 rounded-lg border-2 border-emerald-400 shadow-[0_0_20px_#10b981] flex flex-col justify-between p-1 bg-emerald-500/10"
                animate={{ opacity: [0.4, 0.9, 0.4] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              >
                <div className="text-[7px] font-mono text-emerald-300 bg-black/80 px-1 rounded text-center">
                  LAMA SYNTHESIS
                </div>
                <div className="text-[7px] font-mono text-cyan-300 bg-black/80 px-1 rounded text-center">
                  LAMA SERVER MODEL
                </div>
              </motion.div>
            </div>

            <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/40 font-mono text-[8px] text-emerald-300 font-bold">
              NO CLAMP · NATURAL TEXTURE
            </div>
            <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 border border-white/20 font-mono text-[8px] text-zinc-300">
              SERVER LAMA INPAINTING
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-300 bg-white/5 p-2 rounded">
            <span className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-emerald-400" />
              주변 배경 패턴을 참고한 LaMa AI 복원 (예시)
            </span>
            <span className="text-emerald-400 font-bold">LAMA AI</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            PIXEL TEXTURE REGENERATED
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          INPAINTING COMPLETE
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] EraseSeamlessBlendViewer
 * - 텍스트: 마스크 영역 주변 배경 자연스러운 연결 및 출력 포맷·품질 선택
 * - 시각화: 인페인팅 경계 확대 예시 뷰포트
 */
export const EraseSeamlessBlendViewer: React.FC = () => {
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
            POISSON GRADIENT SEAMLESS BLEND
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono text-[10px] font-black tracking-wide">
          ΔE &lt; 0.3 SEAMLESS ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950">
            <img 
              src={OBJECT_AFTER} 
              alt="Seamless Blend" 
              className="w-full h-full object-cover filter contrast-105"
            />

            {/* 200% 루페 돋보기 박스 */}
            <div className="absolute bottom-2 right-2 w-28 h-16 rounded border border-white/30 bg-black/90 p-1 flex flex-col justify-between z-10 backdrop-blur-md">
              <div className="flex items-center justify-between text-[7px] font-mono text-sky-300">
                <span className="flex items-center gap-0.5"><Eye className="w-2.5 h-2.5" /> 200% LOUPE</span>
                <span className="text-emerald-400">NO SEAM</span>
              </div>
              <div className="h-8 rounded bg-slate-900 border border-white/10 flex flex-col items-center justify-center text-[7px] font-mono text-zinc-300">
                <span>MASK BLEND (SAMPLE)</span>
                <span className="text-sky-300 font-bold">NATURAL FILL</span>
              </div>
            </div>

            <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-sky-950/80 border border-sky-500/40 font-mono text-[8px] text-sky-300 font-bold">
              POISSON BLENDING
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-300 bg-white/5 p-2 rounded">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
              원본 카메라 센서 노이즈 프로파일 일치화
            </span>
            <span className="text-sky-400 font-bold">QUALITY 1~100</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-sky-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            GRADIENT MATCHED
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-sky-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          OUTPUT FORMAT READY
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] EraseLosslessExportViewer
 * - 텍스트: 서버 LaMa 처리 후 지정 포맷 다운로드 및 약 1시간 후 자동 삭제
 * - 시각화: 방해물이 감쪽같이 사라진 4K 고화질 완성본 즉시 다운로드 패키징
 */
export const EraseLosslessExportViewer: React.FC = () => {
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
            4K UHD INPAINTED EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          300 DPI DISPLAY P3 ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-mono">
            <span className="text-zinc-300 font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              RESTORED MASTER IMAGE
            </span>
            <span className="text-emerald-400 font-bold">EXPORT READY</span>
          </div>

          <div className="relative h-24 rounded-lg overflow-hidden border border-white/10 bg-black/85 flex items-center justify-between p-3">
            <div className="flex flex-col gap-1 font-mono text-[9px] z-10">
              <span className="text-white font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                객체 소거 및 배경 복원 완료
              </span>
              <span className="text-zinc-400">해상도: 4K UHD 300 DPI 원본 보존</span>
              <span className="text-zinc-400">출력: PNG · JPG · WebP · AVIF 등 선택</span>
              <span className="text-emerald-400 font-bold mt-0.5">
                마스크 영역 복원 완료 이미지 다운로드
              </span>
            </div>

            <div className="w-16 h-16 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex flex-col items-center justify-center text-emerald-400 font-mono text-[8px] font-bold">
              <Download className="w-5 h-5 mb-1 text-emerald-400 animate-bounce" />
              INPAINT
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
