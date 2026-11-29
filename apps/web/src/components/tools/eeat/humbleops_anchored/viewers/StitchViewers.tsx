// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/StitchViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR stitch
// Injected by: Antigravity Panorama & Strip Stitcher Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Split, 
  Layers, 
  Sparkles, 
  Sliders, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  ShieldCheck, 
  MoveHorizontal, 
  MoveVertical, 
  Maximize2
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

// 파노라마 풍경 3분할 및 결합 에셋
const CUT_1 = '/assets/showcase/panorama_part1.jpg';
const CUT_2 = '/assets/showcase/panorama_part2.jpg';
const CUT_3 = '/assets/showcase/panorama_part3.jpg';
const PANO_FULL = '/assets/showcase/panorama_full.jpg';

/**
 * [STEP 01] StitchOrderViewer
 * - 텍스트: 인메모리 다중 사진 로드 및 드래그 앤 드롭 순서 정돈
 * - 시각화: 3개 컷이 나열되고 1 ➔ 2 ➔ 3 순서 인덱스가 정렬되는 시각 증명
 */
export const StitchOrderViewer: React.FC = () => {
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
            IMAGE SEQUENCE PARSER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          3 SHOTS ORDERED [01 ➔ 02 ➔ 03]
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 3컷 나열 시퀀스 */}
            <div className="flex items-center gap-2 p-2">
              {[
                { img: CUT_1, label: 'SHOT 01' },
                { img: CUT_2, label: 'SHOT 02' },
                { img: CUT_3, label: 'SHOT 03' },
              ].map((c, i) => (
                <motion.div
                  key={i}
                  initial={{ y: 15, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1, duration: 0.35 }}
                  className="relative w-[75px] h-[95px] rounded-lg overflow-hidden border border-amber-400/80 shadow-lg bg-black"
                >
                  <img src={c.img} alt={c.label} className="w-full h-full object-cover" />
                  <div className="absolute top-1 left-1 px-1 py-0.2 rounded bg-black/85 text-[7px] font-mono text-amber-300 font-bold border border-amber-400/40">
                    #{i + 1}
                  </div>
                  <div className="absolute bottom-0 inset-x-0 py-0.5 bg-black/80 text-center font-mono text-[6px] text-white">
                    {c.label}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-amber-400 text-amber-300 font-mono text-[8px] flex items-center gap-1">
              <Layers className="w-3 h-3 text-amber-400" />
              <span>SEQUENCE INDEXING</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px]">
              No Permanent Storage
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">TOTAL SHOTS</span>
              <span className="font-black text-amber-400">3 FRAMES</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">REORDERING</span>
              <span className="font-black text-white">DRAG & DROP</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">INDEX SPEED</span>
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
              이어붙일 3개 컷 순서 인덱싱 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-amber-300 font-mono text-xs font-semibold">
            <Zap className="w-3.5 h-3.5" />
            <span>PARSED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] StitchDirectionViewer
 * - 텍스트: 수직(Vertical) 스크롤 또는 수평(Horizontal) 파노라마 선택
 * - 시각화: 수평 가로 연결 vs 수직 세로 연결 방향 모드 인터랙티브 전환
 */
export const StitchDirectionViewer: React.FC = () => {
  const [direction, setDirection] = useState<'horizontal' | 'vertical'>('horizontal');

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
            STITCH DIRECTION MODE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          {direction.toUpperCase()} STITCHING
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[360px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          {/* 방향 선택 인터랙티브 탭 */}
          <div className="flex items-center justify-center gap-2 z-30">
            <button
              onClick={() => setDirection('horizontal')}
              className={`px-3 py-1 rounded-lg font-mono text-[9px] font-black tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                direction === 'horizontal'
                  ? 'bg-cyan-500 text-white shadow-[0_0_12px_rgba(6,182,212,0.5)] border border-cyan-300'
                  : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
              }`}
            >
              <MoveHorizontal className="w-3.5 h-3.5" />
              <span>수평 파노라마 (Horizontal)</span>
            </button>
            <button
              onClick={() => setDirection('vertical')}
              className={`px-3 py-1 rounded-lg font-mono text-[9px] font-black tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                direction === 'vertical'
                  ? 'bg-cyan-500 text-white shadow-[0_0_12px_rgba(6,182,212,0.5)] border border-cyan-300'
                  : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
              }`}
            >
              <MoveVertical className="w-3.5 h-3.5" />
              <span>수직 롱스트립 (Vertical)</span>
            </button>
          </div>

          {/* 중앙 방향 캔버스 시뮬레이터 */}
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center p-2">
            <motion.div 
              layout
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className={`relative rounded-lg overflow-hidden border border-cyan-400/80 bg-black shadow-2xl p-1 flex ${
                direction === 'horizontal' ? 'flex-row gap-1 w-[220px] h-[85px]' : 'flex-col gap-1 w-[85px] h-[115px]'
              }`}
            >
              <img src={CUT_1} alt="C1" className="flex-1 w-full h-full object-cover rounded-sm" />
              <img src={CUT_2} alt="C2" className="flex-1 w-full h-full object-cover rounded-sm" />
              <img src={CUT_3} alt="C3" className="flex-1 w-full h-full object-cover rounded-sm" />
            </motion.div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-cyan-400 text-cyan-300 font-mono text-[8px] flex items-center gap-1">
              <Split className="w-3 h-3 text-cyan-400" />
              <span>ALIGNMENT VECTOR</span>
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full flex items-center justify-between px-2 pt-1 font-mono text-[8px] text-slate-400">
            <span>DIRECTION: {direction.toUpperCase()}</span>
            <span className="text-cyan-400 font-bold">SMART ANCHORING</span>
            <span className="text-emerald-400 font-bold">SEAMLESS MERGE</span>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              {direction === 'horizontal' ? '수평 와이드 파노라마' : '수직 롱스크롤 웹툰'} 스티칭 모드 설정 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-cyan-300 font-mono text-xs font-semibold">
            <Sliders className="w-3.5 h-3.5" />
            <span>SMOOTH INTERACTIVE</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] StitchAlignViewer
 * - 텍스트: 너비/높이 정합. 사진별 크기 불일치 자동 리사이즈 및 패딩 정렬
 * - 시각화: 크기가 제각각인 사진들의 높이를 스마트 스케일링으로 일치시켜 단차 없는 일직선 접합면 생성
 */
export const StitchAlignViewer: React.FC = () => {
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
            DIMENSION EQUALIZER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          HEIGHT UNIFIED: 1080PX (0 GAP)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 정렬된 3컷 연결 파노라마 */}
            <div className="relative w-[230px] h-[85px] rounded-lg overflow-hidden border-2 border-purple-400/80 bg-black flex shadow-2xl">
              <div className="flex-1 h-full border-r border-purple-400/60 relative">
                <img src={CUT_1} alt="Shot 1" className="w-full h-full object-cover" />
                <span className="absolute bottom-0.5 left-0.5 text-[5px] font-mono text-purple-200 bg-black/80 px-1 rounded">
                  H: 1080px
                </span>
              </div>
              <div className="flex-1 h-full border-r border-purple-400/60 relative">
                <img src={CUT_2} alt="Shot 2" className="w-full h-full object-cover" />
                <span className="absolute bottom-0.5 left-0.5 text-[5px] font-mono text-purple-200 bg-black/80 px-1 rounded">
                  H: 1080px
                </span>
              </div>
              <div className="flex-1 h-full relative">
                <img src={CUT_3} alt="Shot 3" className="w-full h-full object-cover" />
                <span className="absolute bottom-0.5 left-0.5 text-[5px] font-mono text-purple-200 bg-black/80 px-1 rounded">
                  H: 1080px
                </span>
              </div>

              {/* 상하 수평 레벨선 */}
              <div className="absolute inset-x-0 top-0 h-[1px] bg-emerald-400 shadow-[0_0_6px_#10b981]" />
              <div className="absolute inset-x-0 bottom-0 h-[1px] bg-emerald-400 shadow-[0_0_6px_#10b981]" />
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-purple-400 text-purple-300 font-mono text-[8px] flex items-center gap-1">
              <Maximize2 className="w-3 h-3 text-purple-400" />
              <span>SEAMLESS HEIGHT EQUALIZING</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px]">
              0px STEP DISCONTINUITY
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">TARGET HEIGHT</span>
              <span className="font-black text-purple-400">1080 px FIXED</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">INTERPOLATION</span>
              <span className="font-black text-white">LANCZOS-3</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">SEAM GAP</span>
              <span className="font-black text-emerald-400">0px EXACT</span>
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
              단차 없는 균일 해상도 스마트 정합 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-purple-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>ALIGNED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] StitchCompileViewer
 * - 텍스트: GPU 가속 2D 캔버스 서브픽셀 무손실 스티칭 어셈블리
 * - 시각화: 3개 컷이 단 하나의 울트라 와이드 파노라마 캔버스로 결합 컴파일되는 과정 계측
 */
export const StitchCompileViewer: React.FC = () => {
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
            PANORAMA 2D COMPILER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          ULTRA-WIDE 4200×1080 ASSEMBLED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 와이드 파노라마 단일 일체형 캔버스 */}
            <div className="relative w-[230px] h-[85px] rounded-lg overflow-hidden border-2 border-emerald-400 flex shadow-2xl">
              <div className="flex-1 h-full"><img src={CUT_1} alt="Shot 1" className="w-full h-full object-cover" /></div>
              <div className="flex-1 h-full"><img src={CUT_2} alt="Shot 2" className="w-full h-full object-cover" /></div>
              <div className="flex-1 h-full"><img src={CUT_3} alt="Shot 3" className="w-full h-full object-cover" /></div>

              {/* 스티칭 접합선 블렌딩 스캔 레이저 */}
              <motion.div 
                className="absolute inset-y-0 w-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_10px_#10b981]"
                animate={{ left: ['0%', '100%'] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
              />
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px] flex items-center gap-1">
              <Zap className="w-3 h-3 text-emerald-400" />
              <span>SUBPIXEL STITCH RASTER</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-white/20 text-slate-300 font-mono text-[8px]">
              QUICKLY COMPILED
            </div>
          </div>

          {/* 파이프라인 진행 바 */}
          <div className="w-full flex flex-col gap-1 pt-1">
            <div className="flex items-center justify-between font-mono text-[9px]">
              <span className="text-slate-400">STITCH RASTER STATUS</span>
              <span className="font-bold text-emerald-400">MERGED</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-400"
                animate={{ width: ['30%', '100%'] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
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
              단일 고화질 와이드 파노라마 파일 결속 완료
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
 * [STEP 05] StitchInstantExportViewer
 * - 텍스트: 단일 파일로 이어진 고화질 완성 이미지 즉시 저장
 * - 시각화: 완성된 초와이드 파노라마 이미지 최종 프리뷰 및 원클릭 사출
 */
export const StitchInstantExportViewer: React.FC = () => {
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
            PANORAMA EXPORT READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          4200×1080 ULTRA-WIDE MASTER
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 최종 완성된 파노라마 이미지 */}
            <div className="relative w-[230px] h-[85px] rounded-lg overflow-hidden border border-white/20 shadow-2xl">
              <img src={PANO_FULL} alt="Final Panorama" className="w-full h-full object-cover" />

              <div className="absolute bottom-1 right-1 px-1.5 py-0.2 rounded bg-black/85 text-emerald-400 font-mono text-[6px] font-extrabold border border-emerald-400/50 flex items-center gap-0.5">
                <CheckCircle2 className="w-2 h-2" />
                <span>PANORAMA HD</span>
              </div>
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-rose-400 text-rose-300 font-mono text-[8px] flex items-center gap-1">
              <Download className="w-3 h-3 text-rose-400" />
              <span>HIGH-RES PANORAMA EXPORT</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px]">
              No Permanent Storage UPLOAD
            </div>
          </div>

          {/* 메타데이터 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">DIMENSIONS</span>
              <span className="font-black text-rose-400">4200 × 1080</span>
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
              단일 초와이드 파노라마 고화질 완성 이미지 즉시 저장 가능
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-rose-300 font-mono text-xs font-semibold">
            <Download className="w-3.5 h-3.5" />
            <span>SAVE PANORAMA</span>
          </div>
        </div>
      </div>
    </div>
  );
};
