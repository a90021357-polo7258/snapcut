// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/EnhanceFacesViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR enhance-faces
// Injected by: Antigravity Facial Landmark Retouch Engine (SS-Class Masterpiece)
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Layers, 
  Eye, 
  Smile, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  ShieldCheck, 
  Crosshair, 
  UserCheck,
  Check,
  Camera
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

// 메인 쇼케이스와 100% 동일한 정면 고해상도 인물 포트레이트 에셋
const PORTRAIT_MASTER = '/assets/showcase/face_retouch_portrait.jpg';

/**
 * [STEP 01] EnhanceFaceLandmarkViewer
 * - 텍스트: 안면 랜드마크 68포인트 3D 기하 정렬
 * - 시각화: 68점 안면 랜드마크 락온 및 눈·코·입 윤곽선 3D 메시 정밀 피팅
 */
export const EnhanceFaceLandmarkViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[420px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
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
            68-POINT FACIAL LANDMARK TRACKER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          LANDMARK ALIGNED: 68/68 PTS
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[72px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[380px] h-[255px] rounded-2xl overflow-hidden border border-white/15 bg-black/85 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[175px] rounded-xl overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 정면 포트레이트 얼굴 클로즈업 */}
            <img 
              src={PORTRAIT_MASTER} 
              alt="Face Landmark" 
              className="w-full h-full object-cover filter contrast-105"
              style={{ objectPosition: '50% 28%' }}
            />

            {/* 68점 안면 랜드마크 인터랙티브 3D 메시 오버레이 */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              {/* 안면 타원 락온 프레임 */}
              <motion.div 
                className="relative w-36 h-44 border border-cyan-400/60 rounded-[48%]"
                animate={{ scale: [0.99, 1.01, 0.99], opacity: [0.75, 1, 0.75] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                {/* 이마 윤곽 도트 */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 flex gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                </div>

                {/* 좌측 눈 락온 링 (정확한 눈 위치 핏) */}
                <div className="absolute top-[32%] left-[16%] w-7 h-4 border border-cyan-400 rounded-full bg-cyan-400/20 flex items-center justify-center shadow-[0_0_10px_rgba(34,211,238,0.4)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                </div>

                {/* 우측 눈 락온 링 */}
                <div className="absolute top-[32%] right-[16%] w-7 h-4 border border-cyan-400 rounded-full bg-cyan-400/20 flex items-center justify-center shadow-[0_0_10px_rgba(34,211,238,0.4)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                </div>

                {/* 코 브릿지 & 콧망울 락온 선 */}
                <div className="absolute top-[40%] left-1/2 -translate-x-1/2 w-4 h-7 border-b-2 border-x border-cyan-400/80 rounded-b flex items-end justify-center pb-0.5">
                  <span className="w-1 h-1 rounded-full bg-cyan-300" />
                </div>

                {/* 입술 윤곽선 락온 */}
                <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 w-12 h-5 border border-rose-400/90 rounded-full bg-rose-500/20 shadow-[0_0_10px_rgba(244,63,94,0.4)] flex items-center justify-around px-1">
                  <span className="w-1 h-1 rounded-full bg-rose-300" />
                  <span className="w-1 h-1 rounded-full bg-white" />
                  <span className="w-1 h-1 rounded-full bg-rose-300" />
                </div>

                {/* 턱선 3D 곡선 가이드 */}
                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-20 h-5 border-b-2 border-cyan-400/70 rounded-b-full" />
              </motion.div>
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-cyan-400/60 text-cyan-300 font-mono text-[8px] flex items-center gap-1 shadow-md">
              <Crosshair className="w-3 h-3 text-cyan-400" />
              <span>3D MESH POSE: YAW 0.0° PITCH -0.5° (FRONTAL)</span>
            </div>
          </div>

          {/* 랜드마크 정밀 메트릭 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded-lg bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">LANDMARKS</span>
              <span className="font-black text-cyan-400">68 POINTS 3D</span>
            </div>
            <div className="p-1.5 rounded-lg bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">EYE TRACK</span>
              <span className="font-black text-emerald-400">99.9% LOCKED</span>
            </div>
            <div className="p-1.5 rounded-lg bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">ALIGN SPEED</span>
              <span className="font-black text-white">0.015s COMPLETED</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-cyan-400" />
          <span>눈, 코, 입, 턱선 윤곽을 68개의 정밀 랜드마크로 파악하여 안면 각도 정밀 정렬</span>
        </div>
        <div className="font-mono text-[10px] text-cyan-400 font-bold">68 PTS ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] EnhanceFaceFreqSepViewer
 * - 텍스트: 주파수 분리(Frequency Separation) 피부 텍스처 추출
 * - 시각화: 저주파 피부톤(색상 균일화)과 고주파 모공 결(텍스처 보존) 듀얼 레이어 분리
 */
export const EnhanceFaceFreqSepViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[420px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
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
            FREQUENCY SEPARATION SKIN ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          PORE TEXTURE PRESERVED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[72px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[380px] h-[255px] rounded-2xl overflow-hidden border border-white/15 bg-black/85 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[175px] rounded-xl overflow-hidden border border-white/10 bg-slate-950 grid grid-cols-2 gap-1.5 p-1">
            {/* 좌측: 저주파 피부톤 레이어 (Smooth Tone) */}
            <div className="relative h-full rounded-lg overflow-hidden border border-emerald-500/40 flex items-center justify-center">
              <img 
                src={PORTRAIT_MASTER} 
                alt="Low Freq Tone" 
                className="w-full h-full object-cover filter blur-[2.5px] contrast-95 brightness-105"
                style={{ objectPosition: '50% 28%' }}
              />
              <div className="absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded bg-black/85 text-[8px] font-mono text-emerald-300 font-bold border border-emerald-500/30">
                LOW-FREQ: SMOOTH TONE
              </div>
            </div>

            {/* 우측: 고주파 모공/결 텍스처 레이어 (Real Pores) */}
            <div className="relative h-full rounded-lg overflow-hidden border border-cyan-500/40 flex items-center justify-center">
              <img 
                src={PORTRAIT_MASTER} 
                alt="High Freq Pores" 
                className="w-full h-full object-cover filter contrast-[200%] grayscale brightness-110"
                style={{ objectPosition: '50% 28%' }}
              />
              <div className="absolute bottom-1.5 right-1.5 px-2 py-0.5 rounded bg-black/85 text-[8px] font-mono text-cyan-300 font-bold border border-cyan-500/30">
                HIGH-FREQ: REAL PORES
              </div>
            </div>

            <div className="absolute top-2 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-black/90 border border-emerald-400 text-[8px] font-mono text-emerald-300 shadow-md">
              NATURAL SKIN TEXTURE
            </div>
          </div>

          {/* 주파수 메트릭 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded-lg bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">LOW-FREQ CUT</span>
              <span className="font-black text-emerald-400">4.5 PX GAUSSIAN</span>
            </div>
            <div className="p-1.5 rounded-lg bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">HIGH-PASS LOCK</span>
              <span className="font-black text-cyan-400">PORE DETAIL PRESERVED</span>
            </div>
            <div className="p-1.5 rounded-lg bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">SPEED</span>
              <span className="font-black text-white">SMOOTH PREVIEW</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-emerald-400" />
          <span>밀랍 인형 피부를 방지하고 피부 톤은 정돈하되 미세한 결은 온전히 보존</span>
        </div>
        <div className="font-mono text-[10px] text-emerald-400 font-bold">FREQ SEP ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] EnhanceFaceSpotInpaintViewer
 * - 텍스트: 스마트 스팟 인페인팅 및 잡티·주름 제거
 * - 시각화: 피부 결 트러블 및 다크서클 영역 선별 치유 전/후 비교
 */
export const EnhanceFaceSpotInpaintViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[420px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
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
            SMART BLEMISH SPOT INPAINTING
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          BLEMISHES PURGED: 12 SPOTS
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[72px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[380px] h-[255px] rounded-2xl overflow-hidden border border-white/15 bg-black/85 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[175px] rounded-xl overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 원본 잡티/다크서클 레이어 (동일 인물) */}
            <img 
              src={PORTRAIT_MASTER} 
              alt="Raw Blemish" 
              className="absolute inset-0 w-full h-full object-cover filter brightness-[0.88] contrast-[0.92] blur-[0.4px]"
              style={{ objectPosition: '50% 28%' }}
            />

            {/* 다크서클 및 잡티 락온 타겟 박스 (원본에 펄스 표시) */}
            <div className="absolute top-[38%] left-[26%] w-6 h-3 rounded-full border border-dashed border-amber-400 bg-amber-400/20 text-[6px] text-amber-200 font-mono flex items-center justify-center">
              SPOT #1
            </div>
            <div className="absolute top-[38%] right-[26%] w-6 h-3 rounded-full border border-dashed border-amber-400 bg-amber-400/20 text-[6px] text-amber-200 font-mono flex items-center justify-center">
              SPOT #2
            </div>

            {/* 치유된 인페인팅 레이어 (동일 인물 깨끗한 리터칭 스플릿 와이프) */}
            <motion.div 
              className="absolute inset-y-0 right-0 overflow-hidden border-l-2 border-rose-400 shadow-[-5px_0_15px_rgba(244,63,94,0.4)]"
              animate={{ width: ['20%', '82%', '20%'] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img 
                src={PORTRAIT_MASTER} 
                alt="Retouched Clean" 
                className="absolute inset-y-0 right-0 max-w-none h-full object-cover filter contrast-[1.14] brightness-[1.04] saturate-[1.06]"
                style={{ width: '356px', objectPosition: '50% 28%' }}
              />
              <div className="absolute left-2 top-2 px-2 py-0.5 rounded bg-black/85 font-mono text-[8px] text-rose-300 font-bold border border-rose-400/40">
                INPAINTED CLEAN
              </div>
            </motion.div>

            <div className="absolute left-2 top-2 px-2 py-0.5 rounded bg-black/85 font-mono text-[8px] text-slate-300 border border-white/20">
              RAW BLEMISH
            </div>
          </div>

          {/* 잡티 제거 메트릭 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded-lg bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">DARK CIRCLES</span>
              <span className="font-black text-rose-400">-85% RELIEVED</span>
            </div>
            <div className="p-1.5 rounded-lg bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">BEAUTY MARKS</span>
              <span className="font-black text-emerald-400">PRESERVED</span>
            </div>
            <div className="p-1.5 rounded-lg bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">INPAINT TIME</span>
              <span className="font-black text-white">0.02s COMPLETED</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-rose-400" />
          <span>매력 포인트를 지우지 않고 트러블과 눈 밑 다크서클만 선별적으로 지워 치유</span>
        </div>
        <div className="font-mono text-[10px] text-rose-400 font-bold">INPAINT ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] EnhanceFaceEyesLipViewer
 * - 텍스트: 눈동자 캐치라이트 및 입술 림라이트 강조
 * - 시각화: 눈망울에 반사광(Catchlight)을 더하고 입술 윤곽과 속눈썹을 선명히 샤프닝
 */
export const EnhanceFaceEyesLipViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[420px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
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
            EYES CATCHLIGHT & LIP GLOSS SHARPEN
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          PUPIL CONTRAST: +35%
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[72px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[380px] h-[255px] rounded-2xl overflow-hidden border border-white/15 bg-black/85 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[175px] rounded-xl overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 눈·입술 강조 인물 이미지 */}
            <img 
              src={PORTRAIT_MASTER} 
              alt="Eyes and Lip Sharpened" 
              className="w-full h-full object-cover filter contrast-[1.12] brightness-[1.04]"
              style={{ objectPosition: '50% 28%' }}
            />

            {/* 좌측 눈동자 캐치라이트 락온 펄스 (정확한 눈동자 위치: x 38%, y 33%) */}
            <motion.div 
              className="absolute top-[32%] left-[36%] w-4 h-4 rounded-full border border-blue-400 bg-blue-400/30 flex items-center justify-center shadow-[0_0_12px_#60a5fa]"
              animate={{ scale: [1, 1.35, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_#fff]" />
            </motion.div>

            {/* 우측 눈동자 캐치라이트 락온 펄스 (정확한 눈동자 위치: x 62%, y 33%) */}
            <motion.div 
              className="absolute top-[32%] right-[36%] w-4 h-4 rounded-full border border-blue-400 bg-blue-400/30 flex items-center justify-center shadow-[0_0_12px_#60a5fa]"
              animate={{ scale: [1, 1.35, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 1.8, delay: 0.2, repeat: Infinity }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_#fff]" />
            </motion.div>

            {/* 입술 림라이트 윤기 박스 (정확한 입술 위치: x 50%, y 52%) */}
            <motion.div
              className="absolute top-[50%] left-1/2 -translate-x-1/2 w-14 h-6 rounded-full border border-rose-400/70 bg-rose-500/20 shadow-[0_0_12px_rgba(244,63,94,0.4)] flex items-center justify-center"
              animate={{ opacity: [0.6, 0.9, 0.6] }}
              transition={{ duration: 2.2, repeat: Infinity }}
            >
              <span className="text-[7px] font-mono text-rose-200 font-bold tracking-tight">GLOSS +24%</span>
            </motion.div>

            <div className="absolute bottom-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-blue-400 text-blue-300 font-mono text-[8px] flex items-center gap-1 shadow-md">
              <Eye className="w-3 h-3 text-blue-400" />
              <span>CATCHLIGHT INJECTED</span>
            </div>
            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-rose-400 text-rose-300 font-mono text-[8px] flex items-center gap-1 shadow-md">
              <Smile className="w-3 h-3 text-rose-400" />
              <span>LIP HYDRATION +18%</span>
            </div>
          </div>

          {/* 이목구비 지표 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded-lg bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">EYELASH SHARP</span>
              <span className="font-black text-blue-400">+32% CRISP</span>
            </div>
            <div className="p-1.5 rounded-lg bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">LIP SATURATION</span>
              <span className="font-black text-rose-400">+18% HYDRATED</span>
            </div>
            <div className="p-1.5 rounded-lg bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">SPEED</span>
              <span className="font-black text-white">0.01s FINISHED</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Eye className="w-3.5 h-3.5 text-blue-400" />
          <span>전문 프로필 스튜디오에서 촬영한 듯 또렷한 눈빛과 입술 생기 윤기 부여</span>
        </div>
        <div className="font-mono text-[10px] text-blue-400 font-bold">EYES & LIP ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] EnhanceFacePortraitExportViewer
 * - 텍스트: 여권·이력서·프로필 규격 무손실 출력
 * - 시각화: 스튜디오 프로필급 100% 무손실 고화질 사진 로컬 즉시 다운로드
 */
export const EnhanceFacePortraitExportViewer: React.FC = () => {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2000);
  };

  return (
    <div
      className="w-full h-full min-h-[420px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="alpha" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            STUDIO PORTRAIT EXPORT READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide flex items-center gap-1.5">
          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
          <span>PORTRAIT HD READY</span>
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[72px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[380px] h-[255px] rounded-2xl overflow-hidden border border-white/15 bg-black/85 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[175px] rounded-xl overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 최종 완성본 정면 포트레이트 */}
            <img 
              src={PORTRAIT_MASTER} 
              alt="Portrait Master" 
              className="w-full h-full object-cover filter contrast-[1.12] brightness-[1.04]"
              style={{ objectPosition: '50% 28%' }}
            />

            {/* 여권/증명사진 규격 가이드라인 오버레이 */}
            <div className="absolute inset-0 border-2 border-emerald-400/40 pointer-events-none flex flex-col justify-between p-2">
              <div className="flex justify-between text-[7px] font-mono text-emerald-300 bg-black/60 px-1.5 py-0.5 rounded w-fit">
                ICAO 9303 PASSPORT SPEC
              </div>
              <div className="w-full border-t border-dashed border-emerald-400/50 flex justify-between px-1 text-[7px] font-mono text-emerald-400">
                <span>HEAD HEIGHT: 72%</span>
                <span>EYE LEVEL: COMPLIANT</span>
              </div>
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400/60 flex items-center gap-1 text-[8px] font-mono text-emerald-300 shadow-md">
              <UserCheck className="w-3 h-3 text-emerald-400" />
              <span>PASSPORT & RESUME SPEC READY</span>
            </div>
          </div>

          {/* 다운로드 버튼 및 스펙 */}
          <div className="w-full pt-1 flex items-center justify-between gap-2">
            <div className="flex flex-col font-mono text-[9px]">
              <span className="text-slate-400 text-[8px]">PROFILE SPEC</span>
              <span className="font-bold text-white">HIGH-RES JPG · 300 DPI · 1200x1600</span>
            </div>
            <button
              onClick={handleDownload}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold font-mono transition-all shadow-md ${
                downloaded
                  ? 'bg-emerald-500 text-white'
                  : 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white'
              }`}
            >
              {downloaded ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>SAVED!</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span>DOWNLOAD HD</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Camera className="w-3.5 h-3.5 text-amber-400" />
          <span>여권·이력서·소셜 프로필 규격에 맞춘 300 DPI 고화질 스튜디오 출력</span>
        </div>
        <div className="font-mono text-[10px] text-amber-400 font-bold">EXPORT READY ✓</div>
      </div>
    </div>
  );
};
