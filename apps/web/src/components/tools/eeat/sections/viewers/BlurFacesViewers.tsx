// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/BlurFacesViewers.tsx]
// ⚠️ FROZEN LAYOUT BLOCK: VISUAL DEMO FOR blur-faces
// Injected by: Antigravity FaceMesh Vision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  UserX, 
  Sliders, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  EyeOff, 
  Lock, 
  MapPinOff,
  Crosshair,
  UserCheck
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const MEETING_PHOTO = '/assets/showcase/team_meeting.jpg';

/**
 * [STEP 01] BlurFacesDetectViewer
 * - 텍스트: 서버 얼굴 자동 감지 및 블러 강도(5~80)·감지 민감도(10~90%) 조절
 * - 시각화: 사진 속 다중 얼굴 자동 감지 예시 뷰포트
 */
export const BlurFacesDetectViewer: React.FC = () => {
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
            MEDIAPIPE MULTI-FACE AI DETECT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          AUTO FACE DETECT (예시)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950">
            {/* 팀 미팅 원본 사진 */}
            <img 
              src={MEETING_PHOTO} 
              alt="Team Meeting" 
              className="w-full h-full object-cover filter contrast-105"
            />

            {/* 얼굴 1 탐지 락온 브래킷 (좌측 인물) */}
            <motion.div 
              className="absolute top-4 left-10 w-12 h-14 border border-cyan-400 rounded bg-cyan-500/10 flex flex-col justify-between p-0.5"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <span className="font-mono text-[6px] text-cyan-300 bg-black/80 px-0.5 rounded">FACE #1 (예시)</span>
            </motion.div>

            {/* 얼굴 2 탐지 락온 브래킷 (중앙 인물) */}
            <motion.div 
              className="absolute top-6 left-28 w-14 h-16 border border-cyan-400 rounded bg-cyan-500/10 flex flex-col justify-between p-0.5"
              animate={{ opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            >
              <span className="font-mono text-[6px] text-cyan-300 bg-black/80 px-0.5 rounded">FACE #2 (예시)</span>
            </motion.div>

            {/* 얼굴 3 탐지 락온 브래킷 (우측 인물) */}
            <motion.div 
              className="absolute top-5 right-12 w-12 h-14 border border-cyan-400 rounded bg-cyan-500/10 flex flex-col justify-between p-0.5"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 1.6, repeat: Infinity }}
            >
              <span className="font-mono text-[6px] text-cyan-300 bg-black/80 px-0.5 rounded">FACE #3 (예시)</span>
            </motion.div>

            <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/80 border border-white/20 font-mono text-[8px] text-zinc-300">
              68-POINT LANDMARKS
            </div>
            <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/40 font-mono text-[8px] text-cyan-300 font-bold">
              SENSITIVITY 10~90%
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-300 bg-white/5 p-2 rounded">
            <span className="flex items-center gap-1.5">
              <Crosshair className="w-3.5 h-3.5 text-cyan-400" />
              측면 얼굴 및 차량 번호판 전수 자동 탐지
            </span>
            <span className="text-cyan-400 font-bold">ALL LOCKED</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            SERVER FACE DETECTION
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-cyan-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          BOUNDING BOXES READY
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] BlurFacesSelectionViewer
 * - 텍스트: 나만 빼고 주변 인물만 원클릭 마스킹 / 개별 박스 원클릭 온/오프 토글 / 똑똑한 선택적 블러
 * - 시각화: 주인공 얼굴(초록색 보존) vs 주변 동료/행인 얼굴(붉은색 블러 대상) 선택적 토글 HUD
 */
export const BlurFacesSelectionViewer: React.FC = () => {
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
            SELECTIVE SMART TOGGLE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          ME: PRESERVED ✓ OTHERS: BLURRED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950">
            <img 
              src={MEETING_PHOTO} 
              alt="Selective Selection" 
              className="w-full h-full object-cover filter contrast-105"
            />

            {/* 타인 얼굴 1 (블러 적용 대상 - 레드 박스) */}
            <div className="absolute top-4 left-10 w-12 h-14 border-2 border-rose-500 bg-rose-500/20 rounded flex flex-col justify-between p-0.5">
              <span className="font-mono text-[6px] text-rose-300 bg-black/90 px-0.5 rounded font-bold">BLUR TARGET</span>
            </div>

            {/* 내 얼굴 (선명하게 보존 - 에메랄드 박스) */}
            <div className="absolute top-6 left-28 w-14 h-16 border-2 border-emerald-400 bg-emerald-500/20 rounded shadow-[0_0_12px_#10b981] flex flex-col justify-between p-0.5">
              <span className="font-mono text-[6px] text-emerald-300 bg-black/90 px-0.5 rounded font-bold flex items-center gap-0.5">
                <UserCheck className="w-2 h-2" /> ME (UNBLURRED)
              </span>
            </div>

            {/* 타인 얼굴 2 (블러 적용 대상 - 레드 박스) */}
            <div className="absolute top-5 right-12 w-12 h-14 border-2 border-rose-500 bg-rose-500/20 rounded flex flex-col justify-between p-0.5">
              <span className="font-mono text-[6px] text-rose-300 bg-black/90 px-0.5 rounded font-bold">BLUR TARGET</span>
            </div>

            <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/80 border border-white/20 font-mono text-[8px] text-zinc-300">
              1-CLICK TOGGLE ON/OFF
            </div>
            <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-black/85 border border-emerald-500/40 font-mono text-[8px] text-emerald-300 font-bold">
              EXCLUSIVE MASK
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-300 bg-white/5 p-2 rounded">
            <span className="flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
              내 얼굴은 선명하게 지키고 타인만 가리는 원클릭 제어
            </span>
            <span className="text-emerald-400 font-bold">SELECTIVE</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Sliders className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            CUSTOM TARGETING CONFIGURED
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          MASK ISOLATED
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] BlurFacesStyleViewer
 * - 텍스트: 부드러운 가우시안 블러 or 레트로 픽셀 모자이크 / 3단 스타일 / 블러 반경 미세 조절
 * - 시각화: 16px 픽셀 모자이크 vs 가우시안 블러 vs 블랙 바 3대 스타일 실시간 비교
 */
export const BlurFacesStyleViewer: React.FC = () => {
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
            3-TIER PRIVACY STYLE ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          RADIUS 24px · GAUSSIAN / PIXEL ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            <img 
              src={MEETING_PHOTO} 
              alt="Mosaic Style" 
              className="w-full h-full object-cover filter contrast-105"
            />

            {/* 타인 얼굴 1: 레트로 16px 픽셀 모자이크 적용 */}
            <div 
              className="absolute top-4 left-10 w-12 h-14 rounded overflow-hidden border border-amber-400 shadow-lg"
              style={{
                backgroundImage: 'linear-gradient(45deg, #374151 25%, transparent 25%), linear-gradient(-45deg, #374151 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #374151 75%), linear-gradient(-45deg, transparent 75%, #374151 75%)',
                backgroundSize: '8px 8px',
                backgroundColor: '#1f2937'
              }}
            >
              <div className="absolute bottom-0 inset-x-0 bg-black/80 font-mono text-[6px] text-amber-300 text-center">PIXEL 16px</div>
            </div>

            {/* 타인 얼굴 2: 가우시안 소프트 블러 적용 */}
            <div className="absolute top-5 right-12 w-12 h-14 rounded overflow-hidden border border-sky-400 shadow-lg backdrop-blur-md bg-white/10 flex flex-col justify-end">
              <div className="bg-black/80 font-mono text-[6px] text-sky-300 text-center">GAUSSIAN</div>
            </div>

            {/* 스타일 프리셋 선택 뱃지 바 */}
            <div className="absolute bottom-1 inset-x-2 flex items-center justify-center gap-1 font-mono text-[8px]">
              <span className="px-1.5 py-0.5 rounded bg-amber-500/30 text-amber-300 border border-amber-500/50 font-bold">PIXELATE (ACTIVE)</span>
              <span className="px-1.5 py-0.5 rounded bg-black/80 text-zinc-400 border border-white/10">GAUSSIAN BLUR</span>
              <span className="px-1.5 py-0.5 rounded bg-black/80 text-zinc-400 border border-white/10">BLACK BAR</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-300 bg-white/5 p-2 rounded">
            <span className="flex items-center gap-1.5">
              <EyeOff className="w-3.5 h-3.5 text-amber-400" />
              자연스러운 가우시안 블러 or 식별 불가 픽셀 모자이크
            </span>
            <span className="text-amber-400 font-bold">RADIUS 5~80</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <EyeOff className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            CUSTOM SHIELD STYLE ACTIVE
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-amber-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          OBFUSCATION COMPLETE
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] BlurFacesPreviewViewer
 * - 텍스트: 서버 얼굴 자동 감지 및 블러 강도(5~80)·감지 민감도(10~90%) 설정
 * - 시각화: 얼굴 영역 블러 강도 조절 예시 뷰포트
 */
export const BlurFacesPreviewViewer: React.FC = () => {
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
            BLUR RADIUS & SENSITIVITY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          RADIUS 5~80 (예시)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950">
            <img 
              src={MEETING_PHOTO} 
              alt="Preview" 
              className="w-full h-full object-cover filter contrast-105"
            />

            {/* 타원형 자연스러운 블러 마스크 1 */}
            <div className="absolute top-4 left-10 w-12 h-14 rounded-full backdrop-blur-md bg-black/30 border border-white/20 shadow-md" />

            {/* 타원형 자연스러운 블러 마스크 2 */}
            <div className="absolute top-5 right-12 w-12 h-14 rounded-full backdrop-blur-md bg-black/30 border border-white/20 shadow-md" />

            {/* 선명한 내 얼굴 중앙 하이라이트 */}
            <div className="absolute top-6 left-28 w-14 h-16 rounded-full border border-emerald-400/80 shadow-[0_0_10px_#10b981]" />

            <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/40 font-mono text-[8px] text-cyan-300 font-bold">
              ELLIPTICAL FACE FITTING
            </div>
            <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 border border-white/20 font-mono text-[8px] text-zinc-300">
              FEATHER: 8px BLEND
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-300 bg-white/5 p-2 rounded">
            <span>A/B REALTIME LIVE COMPARISON</span>
            <span className="text-cyan-400 font-bold">BATCH SUPPORT</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            HARDWARE CANVAS ACCELERATED
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-cyan-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          SMOOTH BLEND VERIFIED
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] BlurFacesExportViewer
 * - 텍스트: 얼굴 블러 결과 다운로드 및 서버 약 1시간 후 자동 삭제
 * - 시각화: GPS 메타데이터 파기 및 안심 SNS 업로드 패키징 사출
 */
export const BlurFacesExportViewer: React.FC = () => {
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
            PRIVACY SAFE EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          FACE BLUR APPLIED ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-mono">
            <span className="text-zinc-300 font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              ANONYMIZED PHOTO PACKAGE
            </span>
            <span className="text-emerald-400 font-bold">1H AUTO DELETE</span>
          </div>

          <div className="relative h-24 rounded-lg overflow-hidden border border-white/10 bg-black/85 flex items-center justify-between p-3">
            <div className="flex flex-col gap-1 font-mono text-[9px] z-10">
              <span className="text-white font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                초상권 비식별화 및 위치정보 파기 완료
              </span>
              <span className="text-zinc-400">보안 등급: GDPR / PII 무결점 보호</span>
              <span className="text-zinc-400">얼굴 영역 블러 마스크 적용 완료</span>
              <span className="text-emerald-400 font-bold mt-0.5">
                인스타그램 / 블로그 안심 업로드 준비 완료
              </span>
            </div>

            <div className="w-16 h-16 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex flex-col items-center justify-center text-emerald-400 font-mono text-[8px] font-bold">
              <Download className="w-5 h-5 mb-1 text-emerald-400 animate-bounce" />
              SAFE
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 bg-white/5 p-1.5 rounded">
            <span className="flex items-center gap-1"><MapPinOff className="w-3 h-3 text-rose-400" /> AUTO-DELETE ~1H</span>
            <span className="text-emerald-400 font-bold">READY TO DOWNLOAD</span>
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
