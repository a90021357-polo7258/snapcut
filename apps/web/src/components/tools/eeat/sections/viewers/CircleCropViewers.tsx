// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/CircleCropViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR circle-crop
// Injected by: Antigravity Subpixel Circular Mask & Profile Ring Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Circle, 
  Layers, 
  ZoomIn, 
  Sparkles, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  ShieldCheck, 
  Sliders, 
  UserCheck, 
  Palette
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const PORTRAIT_RAW = '/assets/showcase/portrait_female_creator.jpg';

/**
 * [STEP 01] CircleCropMeasureViewer
 * - 텍스트: 가로세로 비율 자동 정사각 측정. 사진의 가로세로 중 짧은 변을 지름으로 삼아 원이 사진 밖으로 삐져나가지 않는 최대 영역 계산
 * - 시각화: 원본 직사각형 사진에서 최대 정원형 바운딩 서클 영역을 측정하는 레이저 스캐너
 */
export const CircleCropMeasureViewer: React.FC = () => {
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
            SQUARE BOUNDS MEASURER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          MAX INSCRIBED CIRCLE 900PX
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 세로형 직사각형 원본 사진 */}
            <div className="relative w-[96px] h-[128px] rounded overflow-hidden shadow-xl border border-white/20">
              <img 
                src={PORTRAIT_RAW} 
                alt="Portrait Raw" 
                className="w-full h-full object-cover"
              />

              {/* 최대 내접원 가이드라인 */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90px] h-[90px] rounded-full border-2 border-dashed border-amber-400 bg-amber-400/15 flex items-center justify-center">
                <span className="font-mono text-[6px] font-bold text-amber-300 bg-black/80 px-1 py-0.5 rounded">
                  DIAMETER: 900px
                </span>
              </div>

              {/* 스캔 레이저 */}
              <motion.div 
                className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_8px_#f59e0b]"
                animate={{ top: ['5%', '95%', '5%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-amber-400 text-amber-300 font-mono text-[8px] flex items-center gap-1">
              <Circle className="w-3 h-3 text-amber-400" />
              <span>MAX INSCRIBED CIRCLE</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px]">
              SUBJECT DETECTED
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">SHORT AXIS</span>
              <span className="font-black text-amber-400">900 px WIDTH</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">DIAMETER</span>
              <span className="font-black text-white">900 × 900 px</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">OVERFLOW</span>
              <span className="font-black text-emerald-400">0px SAFE</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              사진 잘림 방지 최대 정원형 바운딩 박스 산출 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-amber-300 font-mono text-xs font-semibold">
            <Zap className="w-3.5 h-3.5" />
            <span>BOUNDS MEASURED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] CircleCropZoomFrameViewer
 * - 텍스트: 확대·위치 맞춤. 슬라이더로 확대하고 미리보기를 끌어 이동해 얼굴이나 로고가 원 중앙에 오도록 구도 조정
 * - 시각화: 1.0x ~ 2.0x 줌 슬라이더 및 안면 중심점 락온 크로스헤어 인터랙션
 */
export const CircleCropZoomFrameViewer: React.FC = () => {
  const [zoom, setZoom] = useState<number>(1.3);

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
            ZOOM & FACE ALIGNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono text-[10px] font-black tracking-wide">
          SCALE: {zoom.toFixed(1)}X (FACE CENTERED)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[360px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          {/* 줌 조절 인터랙티브 슬라이더 */}
          <div className="flex items-center justify-between gap-3 px-2 z-30 bg-black/50 p-1 rounded-lg border border-white/10">
            <span className="font-mono text-[9px] text-sky-300 font-bold flex items-center gap-1">
              <ZoomIn className="w-3 h-3 text-sky-400" />
              <span>확대 비율:</span>
            </span>
            <input 
              type="range" 
              min={1.0} 
              max={2.0} 
              step={0.1}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="flex-1 h-1.5 bg-sky-950 rounded-lg appearance-none cursor-pointer accent-sky-400"
            />
            <span className="font-mono text-[10px] font-extrabold text-sky-400 w-10 text-right">
              {zoom.toFixed(1)}x
            </span>
          </div>

          {/* 중앙 원형 뷰포트 프리뷰 */}
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 원형 마스크 프레임 */}
            <div className="relative w-[105px] h-[105px] rounded-full overflow-hidden border-2 border-sky-400 shadow-2xl bg-black">
              <motion.div 
                className="w-full h-full flex items-center justify-center"
                animate={{ scale: zoom }}
                transition={{ duration: 0.15 }}
              >
                <img 
                  src={PORTRAIT_RAW} 
                  alt="Portrait Zoomed" 
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* 얼굴 중심점 락온 십자선 */}
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <div className="w-5 h-5 rounded-full border border-sky-400/80" />
                <div className="absolute inset-x-2 h-[1px] bg-sky-400/40" />
                <div className="absolute inset-y-2 w-[1px] bg-sky-400/40" />
              </div>
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-sky-400 text-sky-300 font-mono text-[8px] flex items-center gap-1">
              <UserCheck className="w-3 h-3 text-sky-400" />
              <span>FACE ANCHOR LOCKED</span>
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full flex items-center justify-between px-2 pt-1 font-mono text-[8px] text-slate-400">
            <span>ZOOM LEVEL: {zoom.toFixed(1)}x</span>
            <span className="text-sky-400 font-bold">SUBPIXEL PANNING</span>
            <span className="text-emerald-400 font-bold">CENTER ACCURACY: 99.8%</span>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-sky-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              {zoom.toFixed(1)}x 확대 및 얼굴 중심점 정렬 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-sky-300 font-mono text-xs font-semibold">
            <Sliders className="w-3.5 h-3.5" />
            <span>REALTIME ZOOM</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] CircleCropMaskViewer
 * - 텍스트: 안티앨리어싱 원형 알파 마스크
 * - 시각화: 원 경계에 서브픽셀 안티앨리어싱을 적용해 계단 없이 매끈한 원형 마스킹 및 바깥 투명 체커보드 합성
 */
export const CircleCropMaskViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            CIRCULAR ALPHA MASK
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          SUBPIXEL ANTIALIASING: 0 JAGGIES
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 투명 체커보드 배경 */}
            <div 
              className="relative w-[130px] h-[130px] rounded-xl overflow-hidden border border-white/15 flex items-center justify-center shadow-2xl"
              style={{
                backgroundImage: 'repeating-conic-gradient(#1e293b 0% 25%, #0f172a 0% 50%)',
                backgroundSize: '16px 16px',
              }}
            >
              {/* 원형 마스킹된 아바타 */}
              <div className="relative w-[100px] h-[100px] rounded-full overflow-hidden shadow-2xl border-2 border-purple-400">
                <img 
                  src={PORTRAIT_RAW} 
                  alt="Masked Portrait" 
                  className="w-full h-full object-cover scale-125"
                />
              </div>

              {/* 투명 알파 인디케이터 태그 */}
              <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/85 text-[7px] font-mono text-purple-300 font-bold border border-purple-400/50">
                ALPHA 0 (TRANSPARENT)
              </div>
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-purple-400 text-purple-300 font-mono text-[8px] flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-purple-400" />
              <span>BEZIER ARC ANTIALIAS</span>
            </div>

            <div className="absolute bottom-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px]">
              0.85px SOFT FEATHER
            </div>
          </div>

          {/* 스펙 정보 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">MASK TYPE</span>
              <span className="font-black text-purple-400">CIRCLE ALPHA</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">CHANNELS</span>
              <span className="font-black text-white">RGBA 32-bit</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">EDGE STAIRS</span>
              <span className="font-black text-emerald-400">SMOOTH ANTI-ALIAS</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-purple-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              서브픽셀 안티앨리어싱 투명 원형 마스크 합성 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-purple-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>CLEAN ALPHA PASS</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] CircleCropRingViewer
 * - 텍스트: 원형 링 테두리 정밀 합성
 * - 시각화: 인스타 스토리 그라데이션, 프로페셔널 화이트, 네온 사이언, 럭셔리 골드 4종 링 테두리 인터랙티브 선택기
 */
export const CircleCropRingViewer: React.FC = () => {
  const [ringStyle, setRingStyle] = useState<'insta' | 'white' | 'neon' | 'gold'>('insta');

  const ringStyles = {
    insta: 'border-transparent bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 p-[3px]',
    white: 'border-2 border-white p-[2px]',
    neon: 'border-2 border-cyan-400 shadow-[0_0_12px_#22d3ee] p-[2px]',
    gold: 'border-2 border-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.6)] p-[2px]',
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
          <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PROFILE RING COMPOSER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          STYLE: {ringStyle.toUpperCase()} RING
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[360px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          {/* 링 스타일 스위처 */}
          <div className="flex items-center justify-center gap-1.5 z-30">
            {[
              { id: 'insta', label: '인스타 스토리' },
              { id: 'white', label: '프로 화이트' },
              { id: 'neon', label: '네온 사이언' },
              { id: 'gold', label: '럭셔리 골드' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setRingStyle(tab.id as any)}
                className={`px-2 py-1 rounded-lg font-mono text-[9px] font-black tracking-wider transition-all flex items-center gap-1 cursor-pointer ${
                  ringStyle === tab.id
                    ? 'bg-rose-500 text-white shadow-[0_0_12px_rgba(244,63,94,0.5)] border border-rose-300'
                    : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
                }`}
              >
                <Palette className="w-2.5 h-2.5" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* 중앙 링 아바타 렌더러 */}
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 링 컨테이너 */}
            <motion.div 
              layout
              className={`relative rounded-full flex items-center justify-center shadow-2xl ${ringStyles[ringStyle]}`}
            >
              <div className="w-[88px] h-[88px] rounded-full overflow-hidden bg-black border border-black/40">
                <img 
                  src={PORTRAIT_RAW} 
                  alt="Avatar Ring" 
                  className="w-full h-full object-cover scale-125"
                />
              </div>

              {/* 링 배지 */}
              <div className="absolute -bottom-1 px-1.5 py-0.2 rounded-full bg-black/90 text-[6px] font-mono text-white border border-white/20">
                {ringStyle.toUpperCase()}
              </div>
            </motion.div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-rose-400 text-rose-300 font-mono text-[8px] flex items-center gap-1">
              <Circle className="w-3 h-3 text-rose-400" />
              <span>PRECISION RING BORDER</span>
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full flex items-center justify-between px-2 pt-1 font-mono text-[8px] text-slate-400">
            <span>RING THICKNESS: 3px</span>
            <span className="text-rose-400 font-bold">FEATHER: 0.5px BEVEL</span>
            <span className="text-emerald-400 font-bold">AVATAR READY</span>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-rose-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              {ringStyle.toUpperCase()} 프로필 링 테두리 정밀 합성 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-rose-300 font-mono text-xs font-semibold">
            <Sliders className="w-3.5 h-3.5" />
            <span>SMOOTH INTERACTIVE</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] CircleCropExportViewer
 * - 텍스트: 프로필 이미지 저장. 지름 지정 정사각 원형 저장
 * - 시각화: 완성된 원형 프로필 아바타 최종 렌더링 & 무손실 투명 PNG 사출
 */
export const CircleCropExportViewer: React.FC = () => {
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
            PROFILE AVATAR READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          512×512 HD CIRCLE PNG
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 최종 투명 아바타 */}
            <div 
              className="relative w-[120px] h-[120px] rounded-2xl overflow-hidden flex items-center justify-center border border-white/15 shadow-2xl"
              style={{
                backgroundImage: 'repeating-conic-gradient(#1e293b 0% 25%, #0f172a 0% 50%)',
                backgroundSize: '16px 16px',
              }}
            >
              <div className="w-[96px] h-[96px] rounded-full overflow-hidden shadow-2xl border-2 border-emerald-400">
                <img 
                  src={PORTRAIT_RAW} 
                  alt="Finished Avatar" 
                  className="w-full h-full object-cover scale-125"
                />
              </div>

              <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/85 text-emerald-400 font-mono text-[7px] font-bold border border-emerald-400/50 flex items-center gap-0.5">
                <CheckCircle2 className="w-2.5 h-2.5" />
                <span>512px HD</span>
              </div>
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px] flex items-center gap-1">
              <Download className="w-3 h-3 text-emerald-400" />
              <span>INSTANT AVATAR EXPORT</span>
            </div>

            <div className="absolute bottom-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px]">
              No Permanent Storage UPLOAD
            </div>
          </div>

          {/* 메타데이터 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">DIAMETER</span>
              <span className="font-black text-emerald-400">512 × 512 px</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">FORMAT</span>
              <span className="font-black text-white">PNG (ALPHA)</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">EXPORT SPEED</span>
              <span className="font-black text-cyan-400">0.002s INSTANT</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              SNS·메신저 규격 투명 원형 아바타 즉시 저장 가능
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-300 font-mono text-xs font-semibold">
            <Download className="w-3.5 h-3.5" />
            <span>DOWNLOAD AVATAR</span>
          </div>
        </div>
      </div>
    </div>
  );
};
