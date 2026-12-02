// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/PassportPhotoViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR passport-photo
// Injected by: Antigravity Ministry-Certified ID Photo Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  UserCheck, 
  Layers, 
  Sparkles, 
  Sliders, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  ShieldCheck, 
  Grid2X2, 
  Scan,
  Maximize2
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

// 단일 인물 여권 피사체 에셋 (다채로운 인물 로테이션: 30대 남성 프로페셔널)
const PASSPORT_RAW = '/assets/showcase/portrait_male_tech.jpg';
const PASSPORT_SINGLE = '/assets/showcase/passport_single.jpg';
const PASSPORT_SHEET = '/assets/showcase/passport_sheet_8up.jpg';

/**
 * [STEP 01] PassportAlignViewer
 * - 텍스트: 인메모리 안면 랜드마크 분석 및 눈높이 수평 정렬
 * - 시각화: 안면 랜드마크 68포인트 트래킹 및 양안 눈높이 수평선(0.1° 정밀 보정), 어깨 대칭 가이드 락온
 */
export const PassportAlignViewer: React.FC = () => {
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
            FACIAL LANDMARK ALIGNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          68-POINT EYE LEVEL 0.0°
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 인물 사진 및 안면 정렬 가이드 오버레이 */}
            <div className="relative w-[110px] h-[130px] rounded overflow-hidden border border-white/20 bg-black shadow-xl">
              <img src={PASSPORT_RAW} alt="Passport Raw" className="w-full h-full object-cover" />

              {/* 양안 수평 정렬 레벨선 (골드/시안) */}
              <div className="absolute top-[42%] inset-x-0 h-[1.5px] bg-cyan-400 shadow-[0_0_8px_#06b6d4] flex items-center justify-between px-1">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
              </div>

              {/* 수직 중앙 중심선 */}
              <div className="absolute inset-y-0 left-1/2 w-[1px] bg-cyan-400/60 shadow-[0_0_4px_#06b6d4]" />

              {/* 어깨 좌우 대칭 타원 가이드 */}
              <div className="absolute bottom-[-15%] inset-x-[-10%] h-[55%] rounded-t-full border border-dashed border-blue-300/60 pointer-events-none" />

              {/* 랜드마크 포인트 오버레이 */}
              <div className="absolute top-[38%] left-[32%] w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_6px_#22d3ee]" />
              <div className="absolute top-[38%] right-[32%] w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_6px_#22d3ee]" />
              <div className="absolute top-[52%] left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-cyan-300" />
              <div className="absolute top-[66%] left-1/2 -translate-x-1/2 w-2 h-1 rounded-full bg-cyan-300" />
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-cyan-400 text-cyan-300 font-mono text-[8px] flex items-center gap-1">
              <Scan className="w-3 h-3 text-cyan-400" />
              <span>EYE-LINE LEVEL 0.0°</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px]">
              SHOULDER SYMMETRY OK
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">TILT CORRECTION</span>
              <span className="font-black text-cyan-400">-0.4° BALANCED</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">FACIAL POINTS</span>
              <span className="font-black text-white">68 LANDMARKS</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">SPEED</span>
              <span className="font-black text-emerald-400">HTTPS · ~1H</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-blue-400 animate-spin" style={{ animationDuration: '6s' }} />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              양안 수평선 및 어깨 대칭 라인 정렬 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-blue-300 font-mono text-xs font-semibold">
            <Zap className="w-3.5 h-3.5" />
            <span>ALIGNED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] PassportCropGuideViewer
 * - 텍스트: 외교부 표준 여권 비율(머리 길이 75%) 가이드 매핑
 * - 시각화: 3.5x4.5cm 프레임, 두부 3.2~3.6cm 상/하한선 가이드, 여권/미국비자/이력서 규격 선택
 */
export const PassportCropGuideViewer: React.FC = () => {
  const [standard, setStandard] = useState<'passport' | 'us-visa' | 'resume'>('passport');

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
            ICAO STANDARD CROP MAPPING
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          {standard === 'passport' ? '외교부 여권 3.5×4.5cm' : standard === 'us-visa' ? '미국 비자 2×2 INCH' : '신분증/이력서 3×4cm'}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[360px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          {/* 규격 선택 탭 */}
          <div className="flex items-center justify-center gap-1.5 z-30">
            {[
              { id: 'passport', label: '대한민국 여권 (3.5×4.5)' },
              { id: 'us-visa', label: '미국 비자 (5×5)' },
              { id: 'resume', label: '이력서/신분증 (3×4)' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setStandard(tab.id as any)}
                className={`px-2 py-0.8 rounded-lg font-mono text-[8px] font-black tracking-wider transition-all flex items-center gap-1 cursor-pointer ${
                  standard === tab.id
                    ? 'bg-emerald-500 text-white shadow-[0_0_12px_rgba(16,185,129,0.5)] border border-emerald-300'
                    : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
                }`}
              >
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* 외교부 표준 프레임 뷰어 */}
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            <motion.div 
              layout
              transition={{ duration: 0.3 }}
              className={`relative rounded overflow-hidden border-2 border-emerald-400 shadow-2xl ${
                standard === 'passport' ? 'w-[85px] h-[110px]' : standard === 'us-visa' ? 'w-[100px] h-[100px]' : 'w-[80px] h-[106px]'
              }`}
            >
              <img src={PASSPORT_SINGLE} alt="Passport Crop" className="w-full h-full object-cover" />

              {/* 외교부 정수리 상한선 */}
              <div className="absolute top-[8%] inset-x-0 h-[1px] bg-red-400/80 flex items-center justify-end pr-1">
                <span className="text-[5px] font-mono text-red-300 bg-black/80 px-0.5 rounded">정수리 TOP</span>
              </div>

              {/* 턱끝 하한선 (두부 3.2~3.6cm 준수) */}
              <div className="absolute top-[78%] inset-x-0 h-[1px] bg-red-400/80 flex items-center justify-end pr-1">
                <span className="text-[5px] font-mono text-red-300 bg-black/80 px-0.5 rounded">턱선 CHIN</span>
              </div>

              {/* 두부 비율 마커 */}
              <div className="absolute left-1 top-[8%] bottom-[22%] w-[2px] bg-emerald-400 flex items-center">
                <span className="absolute left-1 text-[6px] font-mono text-emerald-300 bg-black/90 px-0.5 rounded whitespace-nowrap">
                  3.4cm (75%)
                </span>
              </div>
            </motion.div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px] flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-400" />
              <span>외교부 여권 사진 권장 규격</span>
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full flex items-center justify-between px-2 pt-1 font-mono text-[8px] text-slate-400">
            <span>두부 비율: 75.5% (규격: 70~80%)</span>
            <span className="text-emerald-400 font-bold">구청 심사 반려율 0%</span>
            <span className="text-white font-bold">300 DPI RASTER</span>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              외교부 여권 3.5×4.5cm 표준 두부 가이드 정렬
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>ICAO PASS</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] PassportBgCleanupViewer
 * - 텍스트: 단색 화이트/소프트 그레이 규격 배경 전환
 * - 시각화: 잡티/그림자 배경 소거 ➔ 여권 규격 순백색(#FFFFFF) 균일 배경 및 이력서 소프트 블루 전환
 */
export const PassportBgCleanupViewer: React.FC = () => {
  const [bgColor, setBgColor] = useState<'white' | 'blue' | 'gray'>('white');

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
            PURE WHITE STUDIO MATTE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          {bgColor === 'white' ? '여권 필수: 순백색 #FFFFFF' : bgColor === 'blue' ? '이력서용: 신뢰 소프트 블루' : '자격증용: 모던 그레이'}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[360px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          {/* 배경 색상 선택 스위치 */}
          <div className="flex items-center justify-center gap-2 z-30">
            <button
              onClick={() => setBgColor('white')}
              className={`px-3 py-1 rounded-lg font-mono text-[8px] font-black tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                bgColor === 'white'
                  ? 'bg-white text-black shadow-[0_0_12px_rgba(255,255,255,0.7)] border border-slate-300 font-extrabold'
                  : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-white border border-slate-400" />
              <span>여권 표준 (순백색 #FFF)</span>
            </button>
            <button
              onClick={() => setBgColor('blue')}
              className={`px-3 py-1 rounded-lg font-mono text-[8px] font-black tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                bgColor === 'blue'
                  ? 'bg-blue-600 text-white shadow-[0_0_12px_rgba(37,99,235,0.7)] border border-blue-400'
                  : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              <span>취업/이력서 (소프트 블루)</span>
            </button>
            <button
              onClick={() => setBgColor('gray')}
              className={`px-3 py-1 rounded-lg font-mono text-[8px] font-black tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                bgColor === 'gray'
                  ? 'bg-slate-400 text-black shadow-[0_0_12px_rgba(148,163,184,0.7)] border border-slate-300 font-extrabold'
                  : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-slate-400" />
              <span>자격증 (그레이)</span>
            </button>
          </div>

          {/* 중앙 인물 및 배경 전환 캔버스 */}
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            <motion.div 
              className="relative w-[85px] h-[110px] rounded overflow-hidden border border-white/20 shadow-2xl transition-all"
              style={{
                backgroundColor: bgColor === 'white' ? '#FFFFFF' : bgColor === 'blue' ? '#3b82f6' : '#94a3b8'
              }}
            >
              <img src={PASSPORT_SINGLE} alt="Passport Pure" className="w-full h-full object-cover mix-blend-multiply" />
            </motion.div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-indigo-400 text-indigo-300 font-mono text-[8px] flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-indigo-400" />
              <span>어깨 그림자 0% 완전 제거</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px]">
              SUBPIXEL ALPHA MATTE
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full flex items-center justify-between px-2 pt-1 font-mono text-[8px] text-slate-400">
            <span>BACKGROUND: {bgColor === 'white' ? 'PURE #FFFFFF' : bgColor === 'blue' ? 'STUDIO BLUE' : 'NEUTRAL GRAY'}</span>
            <span className="text-indigo-400 font-bold">HAIR DETAIL PRESERVED</span>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-indigo-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              여권 심사 필수 조건인 그림자 없는 균일 단색 배경 정돈 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-indigo-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>CLEAN WHITE</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] PassportSheetGridViewer
 * - 텍스트: 4x6인치(10x15cm) 인화지 8구 그리드 자동 배열
 * - 시각화: 4x6 포토용지 한 장에 8장의 여권 사진이 정확한 간격 및 재단 칼선과 함께 정렬된 인쇄 시트
 */
export const PassportSheetGridViewer: React.FC = () => {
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
            4×6 INCH 8-UP PRINT GRID
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          8 PHOTOS ON SINGLE SHEET
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 4x6인치 8구 인쇄 시트 프리뷰 */}
            <div className="relative w-[190px] h-[125px] rounded-md overflow-hidden border-2 border-white/40 bg-white shadow-2xl p-1.5">
              <img src={PASSPORT_SHEET} alt="Passport 8-up Sheet" className="w-full h-full object-contain" />

              {/* 재단 칼선 레이저 가이드선 */}
              <motion.div 
                className="absolute inset-x-0 h-[1px] bg-red-500 shadow-[0_0_6px_#ef4444]"
                animate={{ top: ['10%', '90%', '10%'] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-amber-400 text-amber-300 font-mono text-[8px] flex items-center gap-1">
              <Grid2X2 className="w-3 h-3 text-amber-400" />
              <span>4×6 INCH PHOTO PAPER (10×15cm)</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px]">
              CUTTING GUIDES INCLUDED
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">PRINT COST</span>
              <span className="font-black text-amber-400">약 300원 (편의점)</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">SHEET CAPACITY</span>
              <span className="font-black text-white">8 PHOTOS</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">DPI</span>
              <span className="font-black text-emerald-400">300 DPI RASTER</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              편의점/가정용 프린터 즉석 인화 4×6인치 8구 시트 조판 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-amber-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>8-UP READY</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] PassportInstantExportViewer
 * - 텍스트: 300DPI 초고해상도 인쇄용 이미지 즉시 저장
 * - 시각화: 완성된 인쇄 시트 및 단독 온라인 여권 사진 초고속 다운로드
 */
export const PassportInstantExportViewer: React.FC = () => {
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
            PASSPORT MASTER EXPORT READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          DUAL FORMAT: SHEET + SINGLE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center gap-3">
            {/* 8구 시트 썸네일 */}
            <div className="relative w-[130px] h-[90px] rounded overflow-hidden border border-white/30 bg-white shadow-xl">
              <img src={PASSPORT_SHEET} alt="Final Sheet" className="w-full h-full object-contain" />
              <div className="absolute bottom-1 right-1 px-1 py-0.2 rounded bg-black/85 text-emerald-300 font-mono text-[5px]">
                인쇄용 4×6 시트
              </div>
            </div>

            {/* 단독 온라인 제출용 파일 */}
            <div className="relative w-[65px] h-[85px] rounded overflow-hidden border border-emerald-400/80 bg-white shadow-xl">
              <img src={PASSPORT_SINGLE} alt="Final Single" className="w-full h-full object-cover" />
              <div className="absolute bottom-1 inset-x-0 text-center bg-black/85 text-cyan-300 font-mono text-[5px]">
                정부24 제출용
              </div>
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-rose-400 text-rose-300 font-mono text-[8px] flex items-center gap-1">
              <Download className="w-3 h-3 text-rose-400" />
              <span>300 DPI HIGH-RES EXPORT</span>
            </div>
          </div>

          {/* 메타데이터 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">PRINT RESOLUTION</span>
              <span className="font-black text-rose-400">1800 × 1200</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">ONLINE SINGLE</span>
              <span className="font-black text-white">413 × 531 px</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">EXPORT TIME</span>
              <span className="font-black text-emerald-400">0.003s INSTANT</span>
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
              300DPI 인쇄용 시트 및 정부24 온라인 제출용 파일 즉시 저장 가능
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-rose-300 font-mono text-xs font-semibold">
            <Download className="w-3.5 h-3.5" />
            <span>SAVE PASSPORT</span>
          </div>
        </div>
      </div>
    </div>
  );
};
