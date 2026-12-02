// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/RotateViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR rotate
// Injected by: Antigravity Gyro Orientation & Horizon Leveller Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  RotateCw, 
  RotateCcw, 
  FlipHorizontal, 
  FlipVertical, 
  Compass, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  ShieldCheck, 
  Sliders, 
  Eye, 
  Maximize2
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const WIDE_RAW = '/assets/showcase/portrait_wide_before.jpg';

/**
 * [STEP 01] RotateExifDetectViewer
 * - 텍스트: 스마트폰 세로/가로 센서 인식. 사진에 기록된 자이로스코프 센서 메타데이터(Orientation Flag)를 읽어 사진이 실제로 누워있는지 0.01초 만에 감지
 * - 시각화: 스마트폰 EXIF 자이로 센서 스캐너 및 수평 각도 이탈 오리엔테이션 플래그 레이저 탐지
 */
export const RotateExifDetectViewer: React.FC = () => {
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
            EXIF ORIENTATION SCANNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          TAG 0x0112 [FLAG #6: 90° CW TILT]
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 누워있는 원본 사진 시뮬레이션 */}
            <div className="relative w-[110px] h-[110px] border border-amber-400/50 bg-black/50 flex items-center justify-center">
              <div className="relative w-[75px] h-[105px] overflow-hidden rounded shadow-xl rotate-12 border border-amber-400/80">
                <img 
                  src={WIDE_RAW} 
                  alt="Tilted Raw" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-amber-500/10" />
              </div>

              {/* 자이로스코프 방위 다이얼 */}
              <div className="absolute inset-0 border-2 border-dashed border-amber-400/40 rounded-full animate-spin" style={{ animationDuration: '20s' }} />

              {/* 기울기 각도 레이블 */}
              <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/85 text-[7px] font-mono text-amber-300 border border-amber-400/60">
                SENSOR: +12.4° TILT
              </div>
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-amber-400 text-amber-300 font-mono text-[8px] flex items-center gap-1">
              <Compass className="w-3 h-3 text-amber-400" />
              <span>GYRO SENSOR SCAN</span>
            </div>

            <div className="absolute bottom-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-red-400 text-red-300 font-mono text-[8px]">
              HORIZON UNSTABLE
            </div>
          </div>

          {/* 스펙 그리드 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">DETECTED ANGLE</span>
              <span className="font-black text-amber-400">+12.4° ROT</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">EXIF METADATA</span>
              <span className="font-black text-white">ROTATE 90 CW</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">SCAN SPEED</span>
              <span className="font-black text-emerald-400">0.01s INSTANT</span>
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
              스마트폰 센서 메타데이터 자동 인식 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-amber-300 font-mono text-xs font-semibold">
            <Zap className="w-3.5 h-3.5" />
            <span>EXIF DETECTED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] RotateTransformFlipViewer
 * - 텍스트: 90도 회전 & 좌우/상하 반전. 원클릭 버튼으로 시계/반시계 90도, 180도 회전 및 좌우/상하 반전 적용
 * - 시각화: 90° 시계/반시계 회전, 좌우 거울 대칭, 상하 반전 인터랙티브 조작기
 */
export const RotateTransformFlipViewer: React.FC = () => {
  const [rotation, setRotation] = useState<number>(0);
  const [flipH, setFlipH] = useState<boolean>(false);
  const [flipV, setFlipV] = useState<boolean>(false);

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
            90° & FLIP TRANSFORM
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          ROT: {rotation}° | H-FLIP: {flipH ? 'ON' : 'OFF'}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[360px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          {/* 회전/반전 액션 버튼 바 */}
          <div className="flex items-center justify-center gap-1.5 z-30">
            <button
              onClick={() => setRotation(r => (r - 90 + 360) % 360)}
              className="px-2 py-1 rounded-lg bg-white/5 border border-white/15 text-white hover:bg-cyan-500/20 hover:border-cyan-400 font-mono text-[9px] flex items-center gap-1 cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3 h-3 text-cyan-400" />
              <span>-90°</span>
            </button>
            <button
              onClick={() => setRotation(r => (r + 90) % 360)}
              className="px-2 py-1 rounded-lg bg-white/5 border border-white/15 text-white hover:bg-cyan-500/20 hover:border-cyan-400 font-mono text-[9px] flex items-center gap-1 cursor-pointer transition-colors"
            >
              <RotateCw className="w-3 h-3 text-cyan-400" />
              <span>+90°</span>
            </button>
            <button
              onClick={() => setFlipH(v => !v)}
              className={`px-2 py-1 rounded-lg border font-mono text-[9px] flex items-center gap-1 cursor-pointer transition-colors ${
                flipH ? 'bg-cyan-500 text-white border-cyan-300' : 'bg-white/5 border-white/15 text-white hover:bg-white/10'
              }`}
            >
              <FlipHorizontal className="w-3 h-3" />
              <span>좌우대칭</span>
            </button>
            <button
              onClick={() => setFlipV(v => !v)}
              className={`px-2 py-1 rounded-lg border font-mono text-[9px] flex items-center gap-1 cursor-pointer transition-colors ${
                flipV ? 'bg-cyan-500 text-white border-cyan-300' : 'bg-white/5 border-white/15 text-white hover:bg-white/10'
              }`}
            >
              <FlipVertical className="w-3 h-3" />
              <span>상하대칭</span>
            </button>
          </div>

          {/* 중앙 동적 캔버스 */}
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            <motion.div 
              layout
              animate={{
                rotate: rotation,
                scaleX: flipH ? -1 : 1,
                scaleY: flipV ? -1 : 1,
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="relative w-[130px] h-[85px] rounded overflow-hidden shadow-2xl border-2 border-cyan-400/80"
            >
              <img 
                src={WIDE_RAW} 
                alt="Transform Target" 
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* 변환 인디케이터 배지 */}
            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-cyan-400 text-cyan-300 font-mono text-[8px] flex items-center gap-1">
              <RotateCw className="w-3 h-3 text-cyan-400" />
              <span>AFFINE TRANSFORM PREVIEW</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-white/20 text-slate-300 font-mono text-[8px]">
              {rotation}° ROTATED
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full flex items-center justify-between px-2 pt-1 font-mono text-[8px] text-slate-400">
            <span>ROTATION MATRIX: {rotation}°</span>
            <span className="text-cyan-400 font-bold">EXACT MATRIX TRANSPOSE</span>
            <span className="text-emerald-400 font-bold">RE-ENCODING: 0%</span>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              {rotation}° 회전 및 거울 반전 즉각 변환 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-cyan-300 font-mono text-xs font-semibold">
            <Sliders className="w-3.5 h-3.5" />
            <span>SMOOTH PREVIEW</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] RotateHorizonDialViewer
 * - 텍스트: 미세 수평 기울기 보정 (0.1° 다이얼). 바다 수평선 및 건물 기울기 교정
 * - 시각화: -10° ~ +10° 미세 각도 회전 슬라이더 + 수평선 황금 분할 레이저 그리드 오버레이
 */
export const RotateHorizonDialViewer: React.FC = () => {
  const [angle, setAngle] = useState<number>(3.5);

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
            0.1° HORIZON LEVELLER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          DIAL ANGLE: {angle > 0 ? `+${angle.toFixed(1)}` : angle.toFixed(1)}°
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[360px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          {/* 미세 각도 조절 슬라이더 */}
          <div className="flex items-center justify-between gap-3 px-2 z-30 bg-black/50 p-1 rounded-lg border border-white/10">
            <span className="font-mono text-[9px] text-purple-300 font-bold flex items-center gap-1">
              <Compass className="w-3 h-3 text-purple-400" />
              <span>미세 수평 다이얼:</span>
            </span>
            <input 
              type="range" 
              min={-10} 
              max={10} 
              step={0.1}
              value={angle}
              onChange={(e) => setAngle(Number(e.target.value))}
              className="flex-1 h-1.5 bg-purple-950 rounded-lg appearance-none cursor-pointer accent-purple-400"
            />
            <span className="font-mono text-[10px] font-extrabold text-purple-400 w-12 text-right">
              {angle > 0 ? `+${angle.toFixed(1)}` : angle.toFixed(1)}°
            </span>
          </div>

          {/* 수평선 교정 캔버스 스테이지 */}
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 회전되는 사진 컨테이너 */}
            <div className="relative w-[180px] h-[95px] overflow-hidden rounded shadow-2xl border border-white/20">
              <motion.div 
                className="w-full h-full scale-125"
                animate={{ rotate: angle }}
                transition={{ duration: 0.1 }}
              >
                <img 
                  src={WIDE_RAW} 
                  alt="Horizon Alignment" 
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* 고정 수평선 가이드 (에메랄드 레이저 라인) */}
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-emerald-400 shadow-[0_0_8px_#10b981]" />
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1px] bg-emerald-400/50" />
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-purple-400 text-purple-300 font-mono text-[8px] flex items-center gap-1">
              <Eye className="w-3 h-3 text-purple-400" />
              <span>LASER HORIZON LEVEL</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px]">
              0.1° SUBPIXEL STEP
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full flex items-center justify-between px-2 pt-1 font-mono text-[8px] text-slate-400">
            <span>AUTO-CROP BLEED: 4px</span>
            <span className="text-purple-400 font-bold">BI-CUBIC INTERPOLATION</span>
            <span className="text-emerald-400 font-bold">HORIZONTAL: ALIGNED</span>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-purple-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              {angle.toFixed(1)}° 미세 수평각 일직선 교정 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-purple-300 font-mono text-xs font-semibold">
            <Sliders className="w-3.5 h-3.5" />
            <span>REALTIME LEVELLER</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] RotatePreview60fpsViewer
 * - 텍스트: 실시간 고해상도 무지연 프리뷰. 60fps 무지연 캔버스 모니터링
 * - 시각화: 회전 및 수평 교정이 끝난 사진의 60fps 렌더링 무결성 및 구도 안정감 A/B 비교
 */
export const RotatePreview60fpsViewer: React.FC = () => {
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
            SMOOTH ALIGN MONITOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          SMOOTH PREVIEW ACTIVE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 바른 정렬 완료 캔버스 */}
            <div className="relative w-[210px] h-[105px] rounded overflow-hidden shadow-2xl border-2 border-emerald-400">
              <img 
                src={WIDE_RAW} 
                alt="Aligned Master" 
                className="w-full h-full object-cover"
              />

              {/* 황금분할 3x3 가이드라인 */}
              <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 pointer-events-none opacity-40">
                <div className="border-r border-b border-emerald-400/50" />
                <div className="border-r border-b border-emerald-400/50" />
                <div className="border-b border-emerald-400/50" />
                <div className="border-r border-b border-emerald-400/50" />
                <div className="border-r border-b border-emerald-400/50" />
                <div className="border-b border-emerald-400/50" />
                <div className="border-r border-emerald-400/50" />
                <div className="border-r border-emerald-400/50" />
                <div />
              </div>

              <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/85 text-emerald-300 font-mono text-[7px] font-bold border border-emerald-400/50">
                BALANCED GRID
              </div>
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px] flex items-center gap-1">
              <Maximize2 className="w-3 h-3 text-emerald-400" />
              <span>ALIGNED BALANCE</span>
            </div>

            <div className="absolute bottom-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-white/20 text-slate-300 font-mono text-[8px]">
              PREVIEW: SMOOTH
            </div>
          </div>

          {/* 텔레메트리 게이지 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">PREVIEW MODE</span>
              <span className="font-black text-emerald-400">SMOOTH LIVE</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">MEMORY SPIKE</span>
              <span className="font-black text-white">0 MB (FLAT)</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">STABILITY</span>
              <span className="font-black text-cyan-400">OPTIMAL</span>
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
              수평·수직 정렬 및 부드러운 실시간 프리뷰 확인 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>RENDER VALIDATED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] RotateLosslessExportViewer
 * - 텍스트: 무손실 고속 로컬 저장. 재압축 화질 열화 0% 초고속 다운로드
 * - 시각화: 완성된 바른 정렬 고해상도 이미지 및 원클릭 사출
 */
export const RotateLosslessExportViewer: React.FC = () => {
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
            HIGH-RES EXPORT READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          1920×1080 HIGH-RES MASTER
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 최종 출력본 */}
            <div className="relative w-[210px] h-[105px] rounded overflow-hidden shadow-2xl border border-white/20">
              <img 
                src={WIDE_RAW} 
                alt="High-Res Export" 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/85 text-emerald-400 font-mono text-[7px] font-bold border border-emerald-400/50 flex items-center gap-1">
                <CheckCircle2 className="w-2.5 h-2.5" />
                <span>EXIF UPDATED</span>
              </div>
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-rose-400 text-rose-300 font-mono text-[8px] flex items-center gap-1">
              <Download className="w-3 h-3 text-rose-400" />
              <span>HIGH-RES EXPORT</span>
            </div>

            <div className="absolute bottom-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px]">
              No Permanent Storage UPLOAD
            </div>
          </div>

          {/* 메타데이터 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">RESOLUTION</span>
              <span className="font-black text-rose-400">1920 × 1080</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">COLOR DEPTH</span>
              <span className="font-black text-white">sRGB 32-bit</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">EXPORT TIME</span>
              <span className="font-black text-emerald-400">0.05s INSTANT</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-rose-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              수평 정렬된 원본 화질 그대로 즉시 저장 가능
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-rose-300 font-mono text-xs font-semibold">
            <Download className="w-3.5 h-3.5" />
            <span>SAVE IMAGE NOW</span>
          </div>
        </div>
      </div>
    </div>
  );
};
