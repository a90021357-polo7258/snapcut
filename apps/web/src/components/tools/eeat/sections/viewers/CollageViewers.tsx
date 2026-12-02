// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/CollageViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR collage
// Injected by: Antigravity Multi-Portrait Polaroid Collage Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Grid2X2, 
  Layers, 
  Sparkles, 
  Sliders, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  ShieldCheck, 
  Maximize, 
  LayoutTemplate
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

// 단일 크리에이터의 감성 라이프스타일 4컷 에셋 (1인 여행/카페 룩북)
const PHOTO_1 = '/assets/showcase/portrait_female_creator.jpg'; // 메인 인물 포트레이트
const PHOTO_2 = '/assets/showcase/collage_travel_lake.jpg';     // 여행지 에메랄드 호수 풍경
const PHOTO_3 = '/assets/showcase/collage_cafe_coffee.jpg';     // 따뜻한 감성 카페 라떼
const PHOTO_4 = '/assets/showcase/collage_creator_pose.jpg';    // 크리에이터의 일상 스냅 컷

/**
 * [STEP 01] CollageLoadViewer
 * - 텍스트: 인메모리 다중 사진 픽셀 매트릭스 동시 로드
 * - 시각화: 주인공의 일상/여행 감성 4컷이 0.01초 만에 메모리 매트릭스로 로드되는 시각 증명
 */
export const CollageLoadViewer: React.FC = () => {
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
            MULTI-BUFFER LOADER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          4 ASSETS MOUNTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 감성 4컷 카드 그리드 로딩 애니메이션 */}
            <div className="grid grid-cols-2 gap-2 p-2">
              {[
                { img: PHOTO_1, name: 'PORTRAIT' },
                { img: PHOTO_2, name: 'TRAVEL' },
                { img: PHOTO_3, name: 'CAFE MOOD' },
                { img: PHOTO_4, name: 'MOMENT' },
              ].map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  className="relative w-[70px] h-[50px] rounded-lg overflow-hidden border border-amber-400/80 shadow-md bg-black"
                >
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-amber-500/10" />
                  <div className="absolute bottom-0.5 inset-x-0 text-center font-mono text-[6px] text-amber-300 bg-black/80">
                    {p.name}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-amber-400 text-amber-300 font-mono text-[8px] flex items-center gap-1">
              <Layers className="w-3 h-3 text-amber-400" />
              <span>LIFESTYLE MOODBOARD</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px]">
              No Permanent Storage TRANSFER
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">PHOTOS LOADED</span>
              <span className="font-black text-amber-400">4 ASSETS</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">MOODBOARD</span>
              <span className="font-black text-white">TRAVEL & LIFE</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">LOAD LATENCY</span>
              <span className="font-black text-emerald-400">0.01s BUFFER</span>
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
              감성 4컷 라이프스타일 룩북 픽셀 매트릭스 로드 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-amber-300 font-mono text-xs font-semibold">
            <Zap className="w-3.5 h-3.5" />
            <span>ASSETS PARSED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] CollageGridLayoutViewer
 * - 텍스트: 25종 이상의 황금비율 분할 템플릿 선택
 * - 시각화: 2x2 균등 분할, 1+3 피처드 메인 분할, 3컷 트리오 템플릿 인터랙티브 전환
 */
export const CollageGridLayoutViewer: React.FC = () => {
  const [layout, setLayout] = useState<'2x2' | 'featured' | 'trio'>('2x2');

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
            COLLAGE TEMPLATE MATRIX
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono text-[10px] font-black tracking-wide">
          {layout.toUpperCase()} TEMPLATE ACTIVE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[360px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          {/* 레이아웃 템플릿 선택 탭 */}
          <div className="flex items-center justify-center gap-2 z-30">
            {[
              { id: '2x2', label: '2×2 균등 4컷' },
              { id: 'featured', label: '1+3 메인 강조' },
              { id: 'trio', label: '3컷 파노라마' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setLayout(tab.id as any)}
                className={`px-2.5 py-1 rounded-lg font-mono text-[9px] font-black tracking-wider transition-all flex items-center gap-1 cursor-pointer ${
                  layout === tab.id
                    ? 'bg-sky-500 text-white shadow-[0_0_12px_rgba(14,165,233,0.5)] border border-sky-300'
                    : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
                }`}
              >
                <LayoutTemplate className="w-3 h-3" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* 중앙 동적 콜라주 캔버스 */}
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            <motion.div 
              layout
              transition={{ duration: 0.3 }}
              className="relative w-[130px] h-[115px] rounded-lg overflow-hidden border border-white/20 p-1.5 bg-black shadow-2xl"
            >
              {layout === '2x2' && (
                <div className="w-full h-full grid grid-cols-2 grid-rows-2 gap-1">
                  <img src={PHOTO_1} alt="P1" className="w-full h-full object-cover rounded" />
                  <img src={PHOTO_2} alt="P2" className="w-full h-full object-cover rounded" />
                  <img src={PHOTO_3} alt="P3" className="w-full h-full object-cover rounded" />
                  <img src={PHOTO_4} alt="P4" className="w-full h-full object-cover rounded" />
                </div>
              )}

              {layout === 'featured' && (
                <div className="w-full h-full flex gap-1">
                  <div className="flex-1 h-full">
                    <img src={PHOTO_1} alt="Main" className="w-full h-full object-cover rounded" />
                  </div>
                  <div className="w-[45px] h-full flex flex-col gap-1">
                    <img src={PHOTO_2} alt="Sub1" className="flex-1 w-full object-cover rounded" />
                    <img src={PHOTO_3} alt="Sub2" className="flex-1 w-full object-cover rounded" />
                  </div>
                </div>
              )}

              {layout === 'trio' && (
                <div className="w-full h-full grid grid-cols-3 gap-1">
                  <img src={PHOTO_1} alt="Trio1" className="w-full h-full object-cover rounded" />
                  <img src={PHOTO_2} alt="Trio2" className="w-full h-full object-cover rounded" />
                  <img src={PHOTO_3} alt="Trio3" className="w-full h-full object-cover rounded" />
                </div>
              )}
            </motion.div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-sky-400 text-sky-300 font-mono text-[8px] flex items-center gap-1">
              <Grid2X2 className="w-3 h-3 text-sky-400" />
              <span>DYNAMIC GRID MESH</span>
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full flex items-center justify-between px-2 pt-1 font-mono text-[8px] text-slate-400">
            <span>LAYOUT: {layout.toUpperCase()}</span>
            <span className="text-sky-400 font-bold">25+ PRESETS EMBEDDED</span>
            <span className="text-emerald-400 font-bold">ASPECT LOCK: 1:1</span>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-sky-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              {layout.toUpperCase()} 황금비율 콜라주 템플릿 실시간 장착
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
 * [STEP 03] CollageStylingViewer
 * - 텍스트: 간격(Spacing)·패딩·라운드 모서리(Border-Radius) 튜닝
 * - 시각화: 간격(Spacing 4~20px) 및 코너 라운드(0~24px) 슬라이더 실시간 조절
 */
export const CollageStylingViewer: React.FC = () => {
  const [spacing, setSpacing] = useState<number>(6);
  const [radius, setRadius] = useState<number>(10);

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
            GAP & RADIUS TUNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          GAP: {spacing}PX | RADIUS: {radius}PX
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[360px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          {/* 슬라이더 컨트롤러 */}
          <div className="grid grid-cols-2 gap-2 z-30 bg-black/50 p-1.5 rounded-lg border border-white/10">
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[8px] text-purple-300">간격:</span>
              <input 
                type="range" 
                min={2} 
                max={16} 
                value={spacing}
                onChange={(e) => setSpacing(Number(e.target.value))}
                className="flex-1 h-1.5 bg-purple-950 rounded appearance-none cursor-pointer accent-purple-400"
              />
              <span className="font-mono text-[9px] text-purple-300 font-bold w-6">{spacing}px</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[8px] text-purple-300">곡률:</span>
              <input 
                type="range" 
                min={0} 
                max={20} 
                value={radius}
                onChange={(e) => setRadius(Number(e.target.value))}
                className="flex-1 h-1.5 bg-purple-950 rounded appearance-none cursor-pointer accent-purple-400"
              />
              <span className="font-mono text-[9px] text-purple-300 font-bold w-6">{radius}px</span>
            </div>
          </div>

          {/* 중앙 콜라주 캔버스 프리뷰 */}
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            <div 
              className="relative w-[130px] h-[115px] rounded-xl overflow-hidden border border-white/20 bg-white p-2 shadow-2xl flex items-center justify-center"
            >
              <div 
                className="w-full h-full grid grid-cols-2 grid-rows-2"
                style={{ gap: `${spacing}px` }}
              >
                <img 
                  src={PHOTO_1} 
                  alt="P1" 
                  className="w-full h-full object-cover transition-all"
                  style={{ borderRadius: `${radius}px` }}
                />
                <img 
                  src={PHOTO_2} 
                  alt="P2" 
                  className="w-full h-full object-cover transition-all"
                  style={{ borderRadius: `${radius}px` }}
                />
                <img 
                  src={PHOTO_3} 
                  alt="P3" 
                  className="w-full h-full object-cover transition-all"
                  style={{ borderRadius: `${radius}px` }}
                />
                <img 
                  src={PHOTO_4} 
                  alt="P4" 
                  className="w-full h-full object-cover transition-all"
                  style={{ borderRadius: `${radius}px` }}
                />
              </div>
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-purple-400 text-purple-300 font-mono text-[8px] flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-purple-400" />
              <span>POLAROID MATTE STYLE</span>
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full flex items-center justify-between px-2 pt-1 font-mono text-[8px] text-slate-400">
            <span>WHITE BOARD PADDING: 8px</span>
            <span className="text-purple-400 font-bold">SMOOTH CORNERS</span>
            <span className="text-emerald-400 font-bold">SUBPIXEL ACCURACY</span>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-purple-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              {spacing}px 간격 및 {radius}px 둥근 모서리 폴라로이드 스타일링 완성
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-purple-300 font-mono text-xs font-semibold">
            <Sliders className="w-3.5 h-3.5" />
            <span>REALTIME TUNED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] CollageCompileViewer
 * - 텍스트: GPU 가속 2D 캔버스 서브픽셀 무손실 래스터 빌드
 * - 시각화: 4개의 독립 픽셀 매트릭스가 단일 고화질 캔버스로 결합 컴파일되는 과정 계측
 */
export const CollageCompileViewer: React.FC = () => {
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
            2D CANVAS COMPILER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          4K MATRIX COMPILATION
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 컴파일 합성 뷰파인더 */}
            <div className="relative w-[130px] h-[115px] rounded-xl overflow-hidden border border-emerald-400/80 bg-white p-2 shadow-2xl">
              <div className="w-full h-full grid grid-cols-2 grid-rows-2 gap-1.5">
                <img src={PHOTO_1} alt="P1" className="w-full h-full object-cover rounded-md" />
                <img src={PHOTO_2} alt="P2" className="w-full h-full object-cover rounded-md" />
                <img src={PHOTO_3} alt="P3" className="w-full h-full object-cover rounded-md" />
                <img src={PHOTO_4} alt="P4" className="w-full h-full object-cover rounded-md" />
              </div>

              {/* 레이저 스캔선 */}
              <motion.div 
                className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_8px_#10b981]"
                animate={{ top: ['5%', '95%', '5%'] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px] flex items-center gap-1">
              <Zap className="w-3 h-3 text-emerald-400" />
              <span>RASTER ASSEMBLY</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-white/20 text-slate-300 font-mono text-[8px]">
              0 RE-COMPRESSION LOSS
            </div>
          </div>

          {/* 컴파일 진행 바 */}
          <div className="w-full flex flex-col gap-1 pt-1">
            <div className="flex items-center justify-between font-mono text-[9px]">
              <span className="text-slate-400">RASTER ENGINE SPEED</span>
              <span className="font-bold text-emerald-400">0.018s COMPILED</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-400"
                animate={{ width: ['25%', '100%'] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              />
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
              단일 4K 고화질 통합 캔버스 합성 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>SERVER VERIFIED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] CollageInstantExportViewer
 * - 텍스트: 완성된 고화질 콜라주 작품 파일 즉시 저장
 * - 시각화: 감성 폴라로이드 4컷 콜라주 최종 완성본 프리뷰 및 원클릭 사출
 */
export const CollageInstantExportViewer: React.FC = () => {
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
            COLLAGE MASTER READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          2048×2048 INSTA 1:1 HD
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 최종 완성된 감성 4컷 콜라주 액자 */}
            <div className="relative w-[130px] h-[115px] rounded-xl overflow-hidden border border-white/20 bg-white p-2 shadow-[0_12px_28px_rgba(0,0,0,0.6)]">
              <div className="w-full h-full grid grid-cols-2 grid-rows-2 gap-1.5">
                <img src={PHOTO_1} alt="Final P1" className="w-full h-full object-cover rounded-md" />
                <img src={PHOTO_2} alt="Final P2" className="w-full h-full object-cover rounded-md" />
                <img src={PHOTO_3} alt="Final P3" className="w-full h-full object-cover rounded-md" />
                <img src={PHOTO_4} alt="Final P4" className="w-full h-full object-cover rounded-md" />
              </div>

              {/* 우하단 배지 */}
              <div className="absolute bottom-1 right-1 px-1.5 py-0.2 rounded bg-black/85 text-emerald-400 font-mono text-[6px] font-extrabold border border-emerald-400/60 flex items-center gap-0.5">
                <CheckCircle2 className="w-2 h-2" />
                <span>4-CUT HD</span>
              </div>
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-rose-400 text-rose-300 font-mono text-[8px] flex items-center gap-1">
              <Download className="w-3 h-3 text-rose-400" />
              <span>INSTANT DOWNLOAD</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px]">
              No Permanent Storage UPLOAD
            </div>
          </div>

          {/* 메타데이터 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">RESOLUTION</span>
              <span className="font-black text-rose-400">2048 × 2048</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">COLOR DEPTH</span>
              <span className="font-black text-white">sRGB 32-bit</span>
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
              완성된 감성 4컷 라이프스타일 콜라주 작품 즉시 저장 가능
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-rose-300 font-mono text-xs font-semibold">
            <Download className="w-3.5 h-3.5" />
            <span>SAVE COLLAGE</span>
          </div>
        </div>
      </div>
    </div>
  );
};
