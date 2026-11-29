// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/RedEyeRemovalViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR red-eye-removal
// Injected by: Antigravity Pupil Retinal Desaturation Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Eye, 
  Crosshair, 
  Sparkles, 
  ShieldCheck, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  Sliders, 
  Layers
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const RED_EYE_BEFORE = '/assets/showcase/red_eye_before.jpg';
const RED_EYE_AFTER = '/assets/showcase/red_eye_after.jpg';

/**
 * [STEP 01] RedEyePupilDetectViewer
 * - 텍스트: 안면 랜드마크 스캔 및 안구 영역 좌표 락온
 * - 시각화: 16:9 야간 플래시 사진 속 좌우 동공(양안) 실시간 좌표 락온
 */
export const RedEyePupilDetectViewer: React.FC = () => {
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
            BINOCULAR PUPIL TRACKER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          2 PUPILS LOCKED (LEFT: 43.2%, RIGHT: 56.2%)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 적목 현상 사진 */}
            <img 
              src={RED_EYE_BEFORE} 
              alt="Red Eye Flash" 
              className="w-full h-full object-cover filter contrast-105"
            />

            {/* 좌안 타겟팅 락온 브래킷 */}
            <motion.div 
              className="absolute top-[38%] left-[41%] w-6 h-6 border-2 border-rose-400 rounded-full bg-rose-500/20 pointer-events-none -translate-x-1/2 -translate-y-1/2"
              animate={{ scale: [0.95, 1.15, 0.95], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 font-mono text-[6px] text-rose-300 bg-black/80 px-1 rounded whitespace-nowrap">
                LEFT PUPIL 99.8%
              </span>
            </motion.div>

            {/* 우안 타겟팅 락온 브래킷 */}
            <motion.div 
              className="absolute top-[38%] left-[58%] w-6 h-6 border-2 border-rose-400 rounded-full bg-rose-500/20 pointer-events-none -translate-x-1/2 -translate-y-1/2"
              animate={{ scale: [0.95, 1.15, 0.95], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 1.5, delay: 0.2, repeat: Infinity }}
            >
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 font-mono text-[6px] text-rose-300 bg-black/80 px-1 rounded whitespace-nowrap">
                RIGHT PUPIL 99.9%
              </span>
            </motion.div>

            <div className="absolute bottom-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-rose-400 text-rose-300 font-mono text-[8px] flex items-center gap-1">
              <Crosshair className="w-3 h-3 text-rose-400" />
              <span>FLASH RETINAL SPIKE DETECTED</span>
            </div>
          </div>

          {/* 동공 감지 메트릭 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">PUPIL RADIUS</span>
              <span className="font-black text-rose-400">14.2 PX MATCH</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">IRIS ANGLE</span>
              <span className="font-black text-cyan-400">FRONTAL LOCK</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">DETECT SPEED</span>
              <span className="font-black text-emerald-400">0.01s FINISHED</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-rose-400 animate-spin" style={{ animationDuration: '3s' }} />
          <span>신경망 비전 알고리즘이 얼굴과 양안 동공 좌표를 빠르게 자동 지정</span>
        </div>
        <div className="font-mono text-[10px] text-rose-400 font-bold">PUPIL LOCK ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] RedEyeChromaMaskViewer
 * - 텍스트: 망막 모세혈관 적색 반사율 픽셀 마스킹
 * - 시각화: 홍채 내부에서 비정상적으로 치솟은 Red Ratio > 1.8 픽셀만 정밀 분리
 */
export const RedEyeChromaMaskViewer: React.FC = () => {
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
            RETINAL CHROMINANCE RATIO FILTER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          RED SPIKE: 2.34x ISOLATED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 확대된 눈동자 뷰 */}
            <img 
              src={RED_EYE_BEFORE} 
              alt="Red Pupil Close-up" 
              className="w-full h-full object-cover filter contrast-120 scale-125"
            />

            {/* 적색 분리 마스크 히트맵 */}
            <div className="absolute top-[35%] left-[38%] w-8 h-8 rounded-full border-2 border-emerald-400 bg-red-600/60 shadow-[0_0_12px_#ef4444]" />
            <div className="absolute top-[35%] right-[38%] w-8 h-8 rounded-full border-2 border-emerald-400 bg-red-600/60 shadow-[0_0_12px_#ef4444]" />

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px] flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
              <span>EYELID SKIN TONE PROTECTED</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-white/20 text-slate-300 font-mono text-[8px]">
              THRESHOLD: R/(G+B) &gt; 1.8
            </div>
          </div>

          {/* 색역 분리 메트릭 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">RED SPIKE RATIO</span>
              <span className="font-black text-rose-400">2.34 : 1</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">SKIN PROTECTION</span>
              <span className="font-black text-emerald-400">SKIN PRESERVED</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">PROCESSING</span>
              <span className="font-black text-white">SMOOTH PREVIEW</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-emerald-400" />
          <span>눈꺼풀이나 눈 밑 애굣살의 붉은 기운은 보존하고 오직 망막 반사 붉은 동공만 격리</span>
        </div>
        <div className="font-mono text-[10px] text-emerald-400 font-bold">CHROMA MASK ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] RedEyeMelaninSynthViewer
 * - 텍스트: 자연스러운 멜라닌 블랙·다크브라운 톤 재합성
 * - 시각화: 붉은색 픽셀을 제거하고 자연스러운 딥 블랙 멜라닌 음영으로 합성하는 A/B 스플릿 비교
 */
export const RedEyeMelaninSynthViewer: React.FC = () => {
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
            NATURAL MELANIN TONE SYNTHESIZER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          DEEP BLACK RESTORED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 원본 붉은 눈 (베이스 레이어) */}
            <img 
              src={RED_EYE_BEFORE} 
              alt="Red Pupil Base" 
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* 복원된 자연 눈 (스플릿 와이프 레이어) */}
            <motion.div 
              className="absolute inset-y-0 right-0 overflow-hidden border-l-2 border-rose-400 shadow-[-5px_0_15px_rgba(244,63,94,0.4)]"
              animate={{ width: ['20%', '85%', '20%'] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img 
                src={RED_EYE_AFTER} 
                alt="Natural Melanin Pupil" 
                className="absolute inset-y-0 right-0 max-w-none h-full object-cover"
                style={{ width: '334px' }}
              />
              <div className="absolute left-2 top-2 px-1.5 py-0.5 rounded bg-black/80 font-mono text-[8px] text-rose-300">
                MELANIN SYNTH ON
              </div>
            </motion.div>

            <div className="absolute left-2 top-2 px-1.5 py-0.5 rounded bg-black/80 font-mono text-[8px] text-slate-400">
              FLASH RED
            </div>
          </div>

          {/* 멜라닌 합성 메트릭 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">PUPIL TONE</span>
              <span className="font-black text-rose-400">DEEP BLACK #111111</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">GRADIENT FEATHER</span>
              <span className="font-black text-emerald-400">1.2 PX SOFT EDGE</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">SYNTH SPEED</span>
              <span className="font-black text-white">0.015s COMPLETED</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Eye className="w-3.5 h-3.5 text-rose-400" />
          <span>단순 검은 붓질이 아닌 실제 눈동자의 깊이감과 그라데이션 음영을 그대로 재현</span>
        </div>
        <div className="font-mono text-[10px] text-rose-400 font-bold">SYNTHESIS ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] RedEyeCatchlightViewer
 * - 텍스트: 생기 있는 눈빛 반사광(Catchlight) 복원
 * - 시각화: 동공 속 하얀 반사점을 보존하여 생동감 넘치는 눈빛 완성
 */
export const RedEyeCatchlightViewer: React.FC = () => {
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
            GLOSS CATCHLIGHT PRESERVATION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          SPECULAR HIGHLIGHT: HELD
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 완성된 눈빛 이미지 */}
            <img 
              src={RED_EYE_AFTER} 
              alt="Catchlight Preserved" 
              className="w-full h-full object-cover filter contrast-110"
            />

            {/* 캐치라이트 펄스 애니메이션 */}
            <motion.div 
              className="absolute top-[37%] left-[42%] w-2 h-2 rounded-full bg-white shadow-[0_0_8px_#ffffff]"
              animate={{ scale: [1, 1.5, 1], opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <motion.div 
              className="absolute top-[37%] right-[42%] w-2 h-2 rounded-full bg-white shadow-[0_0_8px_#ffffff]"
              animate={{ scale: [1, 1.5, 1], opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 1.5, delay: 0.2, repeat: Infinity }}
            />

            <div className="absolute bottom-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-blue-400 text-blue-300 font-mono text-[8px] flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-blue-400" />
              <span>LIVING PUPIL: SPECULAR LOCK</span>
            </div>
          </div>

          {/* 캐치라이트 메트릭 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">LUMA HIGHLIGHT</span>
              <span className="font-black text-blue-400">&gt;240 INTENSITY</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">EYE VITALITY</span>
              <span className="font-black text-emerald-400">NATURAL CATCHLIGHT</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">SPEED</span>
              <span className="font-black text-white">0.005s PRESERVED</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          <span>반사광이 지워져 초점 없는 눈동자가 되는 문제를 자연스럽게 보완</span>
        </div>
        <div className="font-mono text-[10px] text-blue-400 font-bold">CATCHLIGHT ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] RedEyeInstantSaveViewer
 * - 텍스트: 무손실 4K 래스터라이즈 이미지 즉시 저장
 * - 시각화: 인물 피부와 눈빛 디테일을 100% 원본 유지한 채 원클릭 다운로드
 */
export const RedEyeInstantSaveViewer: React.FC = () => {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2000);
  };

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
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            RESTORED PORTRAIT EXPORT READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide flex items-center gap-1.5">
          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
          <span>NATURAL EYES READY</span>
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 최종 완성된 자연스러운 눈동자 사진 */}
            <img 
              src={RED_EYE_AFTER} 
              alt="Natural Eyes Final" 
              className="w-full h-full object-cover filter contrast-105"
            />

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400/50 flex items-center gap-1 text-[8px] font-mono text-emerald-300">
              <Sparkles className="w-2.5 h-2.5 text-amber-400" />
              <span>ORIGINAL RESOLUTION</span>
            </div>
          </div>

          {/* 다운로드 버튼 */}
          <div className="w-full pt-1 flex items-center justify-between gap-2">
            <div className="flex flex-col font-mono text-[9px]">
              <span className="text-slate-400">OUTPUT SPEC</span>
              <span className="font-bold text-white">4K HIGH-RES JPG/PNG</span>
            </div>
            <button
              onClick={handleDownload}
              className={`flex-1 py-1.5 px-3 rounded-lg font-mono text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-lg cursor-pointer ${
                downloaded
                  ? 'bg-emerald-500 text-white'
                  : 'bg-gradient-to-r from-amber-500 to-rose-500 text-black hover:brightness-110'
              }`}
            >
              {downloaded ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>DOWNLOAD SAVED!</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span>EXPORT RESTORED</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          <span>HTTPS 암호화 전송으로 보정되며, 처리 파일은 약 1시간 내 자동 삭제됩니다</span>
        </div>
        <div className="font-mono text-[10px] text-amber-400 font-bold">HTTPS · 1H DELETE</div>
      </div>
    </div>
  );
};
