// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/BorderImageViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR border (Frame Composer)
// Injected by: Antigravity Gallery Frame & Border Composer Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Square, 
  Layers, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  ShieldCheck, 
  Palette, 
  Sparkles, 
  Sliders, 
  Maximize, 
  SunMedium
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const ART_RAW = '/assets/showcase/before_model.jpg';

/**
 * [STEP 01] BorderCanvasExpandViewer
 * - 텍스트: 원본 비율 유지 캔버스 확장
 * - 시각화: 테두리 두께와 안쪽 여백의 합만큼 캔버스를 먼저 넓혀 원본 픽셀이 단 1개도 잘려 나가지 않게 안전 영역 계산
 */
export const BorderCanvasExpandViewer: React.FC = () => {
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
            CANVAS EXPANSION CALCULATOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          SAFE FRAME BOUNDS ACTIVE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 가상 확장 프레임 캔버스 */}
            <div className="relative w-[135px] h-[135px] border-2 border-dashed border-amber-400/80 bg-amber-500/5 flex items-center justify-center">
              
              {/* 테두리 안전 여백 가이드 */}
              <div className="absolute inset-0 flex items-center justify-between px-1 text-[7px] font-mono text-amber-400/80">
                <span>+24px</span>
                <span>+24px</span>
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-between py-1 text-[7px] font-mono text-amber-400/80">
                <span>+24px</span>
                <span>+24px</span>
              </div>

              {/* 중앙 원본 사진 (단 1픽셀도 잘리지 않는 Safe Zone) */}
              <div className="relative z-10 w-[87px] h-[87px] rounded overflow-hidden shadow-xl border border-white/40">
                <img 
                  src={ART_RAW} 
                  alt="Original Art" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 border border-emerald-400/80 pointer-events-none" />
                <div className="absolute bottom-1 inset-x-1 py-0.5 rounded bg-black/85 text-center font-mono text-[6px] text-emerald-300">
                  SAFE SUBJECT ZONE
                </div>
              </div>

              {/* 스캐닝 레이저 */}
              <motion.div 
                className="absolute inset-0 border border-amber-400"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-amber-400 text-amber-300 font-mono text-[8px] flex items-center gap-1">
              <Maximize className="w-3 h-3 text-amber-400" />
              <span>NON-DESTRUCTIVE EXPANSION</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px]">
              0% SUBJECT CROPPING
            </div>
          </div>

          {/* 스펙 그리드 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">ORIGINAL SIZE</span>
              <span className="font-black text-amber-400">1000 × 1000 px</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">FRAME PADDING</span>
              <span className="font-black text-white">+24px / +48px</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">EXPANDED SIZE</span>
              <span className="font-black text-emerald-400">1048 × 1048 px</span>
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
              피사체 침범 없는 외곽 전용 캔버스 확장 버퍼링 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-amber-300 font-mono text-xs font-semibold">
            <Zap className="w-3.5 h-3.5" />
            <span>CANVAS EXPANDED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] BorderStrokeColorViewer
 * - 텍스트: HEX 컬러 정밀 테두리 채움
 * - 시각화: 미술관 화이트 매트, 갤러리 블랙, 웜 오트밀, 브러시드 골드 프레임 테두리 색상 및 두께 인터랙티브 선택
 */
export const BorderStrokeColorViewer: React.FC = () => {
  const [frameColor, setFrameColor] = useState<'white' | 'black' | 'oatmeal' | 'gold'>('white');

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
            FRAME COLOR PALETTE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono text-[10px] font-black tracking-wide">
          HEX ACCURATE STROKE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[360px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          {/* 프레임 색상 선택 스위처 */}
          <div className="flex items-center justify-center gap-1.5 z-30">
            {[
              { id: 'white', label: '화이트 매트', hex: '#FFFFFF' },
              { id: 'black', label: '갤러리 블랙', hex: '#111827' },
              { id: 'oatmeal', label: '웜 오트밀', hex: '#F3EFE6' },
              { id: 'gold', label: '브러시드 골드', hex: '#D4AF37' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setFrameColor(tab.id as any)}
                className={`px-2 py-1 rounded-lg font-mono text-[9px] font-black tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                  frameColor === tab.id
                    ? 'bg-sky-500 text-white shadow-[0_0_12px_rgba(14,165,233,0.5)] border border-sky-300'
                    : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
                }`}
              >
                <span 
                  className="w-2.5 h-2.5 rounded-full border border-white/30"
                  style={{ backgroundColor: tab.hex }}
                />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* 중앙 1:1 액자 프레임 시뮬레이터 */}
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 액자 프레임 박스 */}
            <motion.div 
              layout
              transition={{ duration: 0.3 }}
              className="relative p-3 rounded shadow-2xl flex items-center justify-center"
              style={{
                backgroundColor: 
                  frameColor === 'white' ? '#FFFFFF' :
                  frameColor === 'black' ? '#111827' :
                  frameColor === 'oatmeal' ? '#F3EFE6' :
                  '#D4AF37',
                boxShadow: '0 12px 30px -5px rgba(0,0,0,0.6)',
              }}
            >
              {/* 안쪽 사진 */}
              <div className="w-[85px] h-[85px] rounded-sm overflow-hidden shadow-inner border border-black/15">
                <img 
                  src={ART_RAW} 
                  alt="Art Framing" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* 프레임 배지 */}
              <div className="absolute bottom-1 right-1 px-1 py-0.2 rounded bg-black/85 text-[6px] font-mono text-white">
                {frameColor.toUpperCase()}
              </div>
            </motion.div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-sky-400 text-sky-300 font-mono text-[8px] flex items-center gap-1">
              <Palette className="w-3 h-3 text-sky-400" />
              <span>MUSEUM MATTE BOARD STROKE</span>
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full flex items-center justify-between px-2 pt-1 font-mono text-[8px] text-slate-400">
            <span>STROKE WIDTH: 24px SOLID</span>
            <span className="text-sky-400 font-bold">INNER SHADOW: 0.5px BEVEL</span>
            <span className="text-emerald-400 font-bold">COLOR: {frameColor.toUpperCase()}</span>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-sky-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              {frameColor.toUpperCase()} 프레임 테두리 실시간 렌더링 적용
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-sky-300 font-mono text-xs font-semibold">
            <Sliders className="w-3.5 h-3.5" />
            <span>SMOOTH INTERACTIVE</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] BorderRoundRadiusViewer
 * - 텍스트: 안티앨리어싱 둥근 모서리
 * - 시각화: 0px(샤프 직각) ➔ 16px(모던 라운드) ➔ 32px(감성 필로우) 곡률 슬라이더 실시간 조절
 */
export const BorderRoundRadiusViewer: React.FC = () => {
  const [radius, setRadius] = useState<number>(20);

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
            CORNER RADIUS ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          SUBPIXEL ANTIALIASING: {radius}PX
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[360px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          {/* 곡률 조절 인터랙티브 슬라이더 컨트롤러 */}
          <div className="flex items-center justify-between gap-3 px-2 z-30 bg-black/50 p-1.5 rounded-lg border border-white/10">
            <span className="font-mono text-[9px] text-purple-300 font-bold flex items-center gap-1">
              <Square className="w-3 h-3 text-purple-400" />
              <span>모서리 곡률:</span>
            </span>
            <input 
              type="range" 
              min={0} 
              max={40} 
              value={radius}
              onChange={(e) => setRadius(Number(e.target.value))}
              className="flex-1 h-1.5 bg-purple-950 rounded-lg appearance-none cursor-pointer accent-purple-400"
            />
            <span className="font-mono text-[10px] font-extrabold text-purple-400 w-10 text-right">
              {radius}px
            </span>
          </div>

          {/* 중앙 둥근 모서리 프레임 프리뷰 */}
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            <div 
              className="relative p-2.5 bg-white shadow-2xl flex items-center justify-center transition-all duration-150"
              style={{
                borderRadius: `${radius}px`,
                boxShadow: '0 12px 30px rgba(0,0,0,0.7)',
              }}
            >
              <div 
                className="w-[85px] h-[85px] overflow-hidden transition-all duration-150 border border-black/10"
                style={{
                  borderRadius: `${Math.max(0, radius - 8)}px`,
                }}
              >
                <img 
                  src={ART_RAW} 
                  alt="Radius Preview" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* 4방위 곡률 락온 인디케이터 */}
              <div className="absolute top-1 left-1 w-2 h-2 border-t-2 border-l-2 border-purple-500" />
              <div className="absolute top-1 right-1 w-2 h-2 border-t-2 border-r-2 border-purple-500" />
              <div className="absolute bottom-1 left-1 w-2 h-2 border-b-2 border-l-2 border-purple-500" />
              <div className="absolute bottom-1 right-1 w-2 h-2 border-b-2 border-r-2 border-purple-500" />
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-purple-400 text-purple-300 font-mono text-[8px] flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-purple-400" />
              <span>SUBPIXEL CORNER CURVATURE</span>
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full flex items-center justify-between px-2 pt-1 font-mono text-[8px] text-slate-400">
            <span>BEZIER SMOOTHING: ON</span>
            <span className="text-purple-400 font-bold">RADIUS: {radius}px</span>
            <span className="text-emerald-400 font-bold">ALIASED JAGGIES: 0%</span>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-purple-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              {radius}px 안티앨리어싱 매끈한 둥근 모서리 완성
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-purple-300 font-mono text-xs font-semibold">
            <Sliders className="w-3.5 h-3.5" />
            <span>REALTIME SLIDER</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] BorderDropShadowViewer
 * - 텍스트: 가우시안 블러 드롭 섀도
 * - 시각화: 액자 주변으로 가우시안 3D 입체 그림자가 부드럽게 번지며 떠오르는 Depth & Floating 시뮬레이션
 */
export const BorderDropShadowViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            3D GAUSSIAN SHADOW
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          ELEVATION DEPTH: 16PX
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 3D 부유(Floating) 액자 프레임 */}
            <motion.div 
              className="relative p-2.5 bg-white rounded-lg"
              animate={{ 
                y: [-3, 3, -3],
                boxShadow: [
                  '0 10px 20px rgba(0,0,0,0.5)',
                  '0 24px 38px rgba(0,0,0,0.7)',
                  '0 10px 20px rgba(0,0,0,0.5)'
                ]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="w-[85px] h-[85px] rounded overflow-hidden">
                <img 
                  src={ART_RAW} 
                  alt="3D Floating Art" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* 3D 뎁스 인디케이터 배지 */}
              <div className="absolute bottom-1 right-1 px-1 py-0.2 rounded bg-black/85 text-[6px] font-mono text-indigo-300 font-bold">
                ELEVATION: +16PX
              </div>
            </motion.div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-indigo-400 text-indigo-300 font-mono text-[8px] flex items-center gap-1">
              <SunMedium className="w-3 h-3 text-indigo-400" />
              <span>GAUSSIAN 3D DROP SHADOW</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-white/20 text-slate-300 font-mono text-[8px]">
              BLUR RADIUS: 24px
            </div>
          </div>

          {/* 스펙 정보 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">OFFSET Y</span>
              <span className="font-black text-indigo-400">12 px DOWN</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">BLUR DIFFUSE</span>
              <span className="font-black text-white">24 px SOFT</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">OPACITY</span>
              <span className="font-black text-emerald-400">18% NATURAL</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-indigo-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              배경과 분리되는 시네마틱 입체 갤러리 깊이감 완성
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-indigo-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>DEPTH CERTIFIED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] BorderInstantExportViewer
 * - 텍스트: 투명 배경 프레임 PNG 저장
 * - 시각화: 완성된 감성 갤러리 액자 최종 렌더링 & 무손실 투명 PNG 사출 인디케이터
 */
export const BorderInstantExportViewer: React.FC = () => {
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
            GALLERY FRAME EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          MASTERPIECE READY (300 DPI)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          {/* 액자 완성본 렌더링 */}
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            <div 
              className="relative p-3 bg-white rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.7)] flex items-center justify-center"
            >
              <div className="w-[90px] h-[90px] rounded-lg overflow-hidden shadow-inner border border-black/10">
                <img 
                  src={ART_RAW} 
                  alt="Final Framed Masterpiece" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* 우하단 인증 실링 */}
              <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/85 text-emerald-400 font-mono text-[6px] font-extrabold border border-emerald-400/50 flex items-center gap-0.5">
                <CheckCircle2 className="w-2.5 h-2.5 text-emerald-400" />
                <span>300 DPI MATTE</span>
              </div>
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-rose-400 text-rose-300 font-mono text-[8px] flex items-center gap-1">
              <Download className="w-3 h-3 text-rose-400" />
              <span>HIGH-RES FRAME EXPORT</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px]">
              No Permanent Storage TRANSFER
            </div>
          </div>

          {/* 메타데이터 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">FINAL SPEC</span>
              <span className="font-black text-rose-400">1048 × 1048 px</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">FORMAT</span>
              <span className="font-black text-white">PNG / WebP</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">EXPORT TIME</span>
              <span className="font-black text-emerald-400">0.002s INSTANT</span>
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
              미술관 규격 고화질 액자 프레임 이미지 즉시 저장 가능
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-rose-300 font-mono text-xs font-semibold">
            <Download className="w-3.5 h-3.5" />
            <span>CLICK TO SAVE</span>
          </div>
        </div>
      </div>
    </div>
  );
};
