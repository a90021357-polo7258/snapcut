// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/ImagePadViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR image-pad
// Injected by: Antigravity Canvas Padder & Aspect Expander Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Maximize2, 
  Layers, 
  Sparkles, 
  Sliders, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  ShieldCheck, 
  Palette, 
  Instagram, 
  Ratio,
  Crop
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const PORTRAIT_RAW = '/assets/showcase/portrait_male_casual.jpg';

/**
 * [STEP 01] PadRatioAnalyzeViewer
 * - 텍스트: 인메모리 원본 비트맵 종횡비(Aspect Ratio) 자동 분석
 * - 시각화: 현재 사진의 가로세로 치수와 인스타 1:1 업로드 시 잘려나가는 결핍 영역을 붉은 그리드로 레이저 스캔
 */
export const PadRatioAnalyzeViewer: React.FC = () => {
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
            RAW ASPECT SCANNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          ORIGINAL 3:4 PORTRAIT DETECTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 가상 1:1 정사각 캔버스 영역 */}
            <div className="relative w-[135px] h-[135px] border border-amber-400/50 bg-black/50 flex items-center justify-center">
              {/* 좌우 결핍 영역 (붉은색 빗금 해칭) */}
              <div className="absolute inset-y-0 left-0 w-[18px] bg-red-500/25 border-r border-red-500/50 flex items-center justify-center">
                <span className="font-mono text-[7px] text-red-300 -rotate-90">DEFICIT</span>
              </div>
              <div className="absolute inset-y-0 right-0 w-[18px] bg-red-500/25 border-l border-red-500/50 flex items-center justify-center">
                <span className="font-mono text-[7px] text-red-300 rotate-90">DEFICIT</span>
              </div>

              {/* 중앙 원본 세로 사진 */}
              <div className="relative w-[99px] h-[135px] overflow-hidden shadow-xl">
                <img 
                  src={PORTRAIT_RAW} 
                  alt="Portrait Raw" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-1 inset-x-1 py-0.5 rounded bg-black/80 border border-white/20 text-center font-mono text-[7px] text-white">
                  3:4 (900×1200)
                </div>
              </div>

              {/* 레이저 스캔 라인 */}
              <motion.div 
                className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_8px_#f59e0b]"
                animate={{ top: ['5%', '95%', '5%'] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-amber-400 text-amber-300 font-mono text-[8px] flex items-center gap-1">
              <Ratio className="w-3 h-3 text-amber-400" />
              <span>ASPECT MISMATCH</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-red-400 text-red-300 font-mono text-[8px]">
              CROPPING RISK: -25% DATA LOSS
            </div>
          </div>

          {/* 스펙 분석 그리드 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">RAW DIMENSIONS</span>
              <span className="font-black text-amber-400">900 × 1200 px</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">TARGET INSTA</span>
              <span className="font-black text-white">1200 × 1200 (1:1)</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">PAD REQUIRED</span>
              <span className="font-black text-emerald-400">+150px L/R</span>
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
              원본 픽셀 최대한 보존 가상 확장 버퍼링 대기
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-amber-300 font-mono text-xs font-semibold">
            <Zap className="w-3.5 h-3.5" />
            <span>IMAGE PARSED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] PadTargetFrameViewer
 * - 텍스트: 인스타 1:1, 스토리 9:16, 유튜브 16:9 타깃 프레임 지정
 * - 시각화: 인터랙티브 3대 규격 탭 (1:1 / 9:16 / 16:9) 선택에 따라 캔버스 바운더리가 실시간으로 유연하게 반응
 */
export const PadTargetFrameViewer: React.FC = () => {
  const [frameMode, setFrameMode] = useState<'1:1' | '9:16' | '16:9'>('1:1');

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
            TARGET ASPECT FRAME
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono text-[10px] font-black tracking-wide">
          SNS MULTI-PRESET ACTIVE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[360px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          {/* 타깃 비율 선택 탭 (인터랙티브 클릭 지원) */}
          <div className="flex items-center justify-center gap-2 z-30">
            {[
              { id: '1:1', label: '인스타 피드 (1:1)', icon: Instagram },
              { id: '9:16', label: '스토리/릴스 (9:16)', icon: Maximize2 },
              { id: '16:9', label: '유튜브 가로 (16:9)', icon: Ratio },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setFrameMode(tab.id as any)}
                className={`px-2.5 py-1 rounded-lg font-mono text-[9px] font-black tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                  frameMode === tab.id
                    ? 'bg-sky-500 text-white shadow-[0_0_12px_rgba(14,165,233,0.5)] border border-sky-300'
                    : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
                }`}
              >
                <tab.icon className="w-3 h-3" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* 중앙 캔버스 프레임 시뮬레이터 */}
          <div className="relative w-full h-[120px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 동적 프레임 컨테이너 */}
            <motion.div 
              layout
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              className={`relative border-2 border-sky-400 bg-sky-950/30 overflow-hidden flex items-center justify-center shadow-2xl ${
                frameMode === '1:1' ? 'w-[110px] h-[110px]' :
                frameMode === '9:16' ? 'w-[68px] h-[118px]' :
                'w-[180px] h-[100px]'
              }`}
            >
              {/* 블러 패딩 배경 */}
              <img 
                src={PORTRAIT_RAW} 
                alt="Blur Bg" 
                className="absolute inset-0 w-full h-full object-cover filter blur-md scale-125 opacity-70"
              />

              {/* 중앙 원본 세로 사진 (잘림 0%) */}
              <div className="relative z-10 w-[60px] h-[80px] rounded overflow-hidden shadow-2xl border border-white/30">
                <img 
                  src={PORTRAIT_RAW} 
                  alt="Original" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* 프레임 규격 배지 */}
              <div className="absolute top-1 right-1 z-20 px-1.5 py-0.5 rounded bg-black/85 text-sky-300 font-mono text-[7px] font-bold border border-sky-400/60">
                {frameMode}
              </div>
            </motion.div>

            {/* 좌상단 앵커 태그 */}
            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-sky-400 text-sky-300 font-mono text-[8px] flex items-center gap-1">
              <Crop className="w-3 h-3 text-sky-400" />
              <span>DYNAMIC CANVAS RESHAPING</span>
            </div>
          </div>

          {/* 프레임 메트릭 */}
          <div className="w-full flex items-center justify-between px-2 pt-1 font-mono text-[8px] text-slate-400">
            <span>ANCHOR: CENTER (중앙 고정 정렬)</span>
            <span className="text-sky-400 font-bold">SMART BLEED: 0px (원문 보호)</span>
            <span className="text-emerald-400 font-bold">NO IMAGE CROP</span>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-sky-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              {frameMode} 타깃 프레임 실시간 마운트 완료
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
 * [STEP 03] PadBgStyleViewer
 * - 텍스트: 단색 컬러 패딩 또는 원본 감성 블러(Blur) 배경 채우기
 * - 시각화: 4가지 배경 스타일(감성 블러, 퓨어 화이트, 매트 블랙, 웜 오트밀)을 클릭하여 여백 채움 스타일 실시간 비교
 */
export const PadBgStyleViewer: React.FC = () => {
  const [bgStyle, setBgStyle] = useState<'blur' | 'white' | 'black' | 'oatmeal'>('blur');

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
            PADDING BACKGROUND ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          BOKEH BLUR & SOLID PALETTE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[360px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          {/* 스타일 선택 스위처 */}
          <div className="flex items-center justify-center gap-1.5 z-30">
            {[
              { id: 'blur', label: '감성 블러 보케' },
              { id: 'white', label: '퓨어 화이트' },
              { id: 'black', label: '매트 블랙' },
              { id: 'oatmeal', label: '웜 오트밀' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setBgStyle(tab.id as any)}
                className={`px-2 py-1 rounded-lg font-mono text-[9px] font-black tracking-wider transition-all flex items-center gap-1 cursor-pointer ${
                  bgStyle === tab.id
                    ? 'bg-purple-500 text-white shadow-[0_0_12px_rgba(168,85,247,0.5)] border border-purple-300'
                    : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
                }`}
              >
                <Palette className="w-2.5 h-2.5" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* 중앙 1:1 패딩 렌더러 스테이지 */}
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            <div className="relative w-[125px] h-[125px] border border-white/20 overflow-hidden shadow-2xl flex items-center justify-center">
              
              {/* 여백 배경 레이어 */}
              {bgStyle === 'blur' && (
                <img 
                  src={PORTRAIT_RAW} 
                  alt="Blur Background" 
                  className="absolute inset-0 w-full h-full object-cover filter blur-lg scale-150 brightness-90"
                />
              )}
              {bgStyle === 'white' && (
                <div className="absolute inset-0 bg-white" />
              )}
              {bgStyle === 'black' && (
                <div className="absolute inset-0 bg-[#0d0f14]" />
              )}
              {bgStyle === 'oatmeal' && (
                <div className="absolute inset-0 bg-[#e8e2d7]" />
              )}

              {/* 중앙 원본 사진 (입체 드롭 섀도 적용) */}
              <div className="relative z-10 w-[78px] h-[104px] rounded-md overflow-hidden shadow-[0_10px_25px_rgba(0,0,0,0.5)] border border-white/30">
                <img 
                  src={PORTRAIT_RAW} 
                  alt="Portrait Main" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* 스타일 인디케이터 배지 */}
              <div className="absolute bottom-1.5 left-1.5 z-20 px-1.5 py-0.5 rounded bg-black/85 text-purple-300 font-mono text-[7px] font-bold border border-purple-400/50">
                STYLE: {bgStyle.toUpperCase()}
              </div>
            </div>

            {/* 좌상단 기술 배지 */}
            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-purple-400 text-purple-300 font-mono text-[8px] flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-purple-400" />
              <span>SEAMLESS BORDER BLENDING</span>
            </div>
          </div>

          {/* 스펙 카피 */}
          <div className="w-full flex items-center justify-between px-2 pt-1 font-mono text-[8px] text-slate-400">
            <span>GAUSSIAN BLUR: 24px DILATE</span>
            <span className="text-purple-400 font-bold">SOFT FEATHER: 1.5px</span>
            <span className="text-emerald-400 font-bold">VIGNETTE: 12% SHADOW</span>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-purple-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              {bgStyle === 'blur' ? '감성 보케 블러 자동 생성 합성' : `${bgStyle.toUpperCase()} 단색 여백 캔버스 확장`}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-purple-300 font-mono text-xs font-semibold">
            <Zap className="w-3.5 h-3.5" />
            <span>SMOOTH PREVIEW</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] PadCanvasBuildViewer
 * - 텍스트: GPU 가속 2D 캔버스 서브픽셀 무손실 래스터 어셈블리
 * - 시각화: 2D Canvas 가속 렌더 파이프라인에서 블러 배경과 원본 비트맵 픽셀이 1개 파일로 조립되는 과정 계측
 */
export const PadCanvasBuildViewer: React.FC = () => {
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
            SERVER 2D COMPOSITOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          SUBPIXEL RASTER ASSEMBLY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 빌드 어셈블리 3D 분해 뷰 */}
            <div className="relative w-[130px] h-[130px] border border-emerald-400/40 flex items-center justify-center">
              {/* 레이어 1: 블러 배경 베이스 */}
              <div className="absolute inset-0 overflow-hidden opacity-60">
                <img 
                  src={PORTRAIT_RAW} 
                  alt="Blur Layer" 
                  className="w-full h-full object-cover filter blur-md scale-125"
                />
                <div className="absolute top-1 left-1 px-1 py-0.5 rounded bg-black/80 text-[6px] font-mono text-emerald-300">
                  L1: BOKEH EXTENSION
                </div>
              </div>

              {/* 레이어 2: 원본 피사체 래스터 */}
              <motion.div 
                className="relative z-10 w-[84px] h-[112px] rounded overflow-hidden shadow-2xl border-2 border-emerald-400"
                animate={{ scale: [0.96, 1.02, 0.96] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <img 
                  src={PORTRAIT_RAW} 
                  alt="Subject Layer" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-1 inset-x-1 py-0.5 rounded bg-black/80 text-center font-mono text-[6px] text-white">
                  L2: ORIGINAL CANVAS
                </div>
              </motion.div>

              {/* 컴파일 스캔 그리드 */}
              <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:12px_12px] opacity-30" />
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px] flex items-center gap-1">
              <Zap className="w-3 h-3 text-emerald-400" />
              <span>COMPILATION IN PROGRESS</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-white/20 text-slate-300 font-mono text-[8px]">
              0 RE-ENCODING ARTIFACTS
            </div>
          </div>

          {/* 파이프라인 진행 상태 게이지 */}
          <div className="w-full flex flex-col gap-1 pt-1">
            <div className="flex items-center justify-between font-mono text-[9px]">
              <span className="text-slate-400">RASTER ENGINE SPEED</span>
              <span className="font-bold text-emerald-400">SMOOTH CANVAS BUFFER</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-400"
                animate={{ width: ['20%', '100%'] }}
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
              단일 32-bit RGBA 고화질 캔버스 합성
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>SERVER ENGINE VERIFIED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] PadInstantExportViewer
 * - 텍스트: 잘림 없이 온전한 고화질 확장 이미지 즉시 저장
 * - 시각화: 완성된 1:1 인스타그램 규격 패딩 사진 최종 프리뷰 및 Instant 저장 액션
 */
export const PadInstantExportViewer: React.FC = () => {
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
            MASTER EXPORT READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          1200×1200 INSTA 1:1 MASTER
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          {/* 최종 완성본 정사각 캔버스 */}
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            <div className="relative w-[130px] h-[130px] rounded-lg overflow-hidden border border-white/20 shadow-2xl flex items-center justify-center">
              {/* 감성 블러 패딩 배경 */}
              <img 
                src={PORTRAIT_RAW} 
                alt="Finished Blur Background" 
                className="absolute inset-0 w-full h-full object-cover filter blur-md scale-125 brightness-90"
              />

              {/* 중앙 원본 세로 사진 (단 1픽셀도 잘리지 않음) */}
              <div className="relative z-10 w-[82px] h-[110px] rounded overflow-hidden shadow-[0_8px_20px_rgba(0,0,0,0.6)] border border-white/40">
                <img 
                  src={PORTRAIT_RAW} 
                  alt="Finished Subject" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* 우하단 인스타 1:1 인증 배지 */}
              <div className="absolute bottom-1 right-1 z-20 px-1.5 py-0.5 rounded bg-black/85 text-emerald-400 font-mono text-[7px] font-extrabold border border-emerald-400/60 flex items-center gap-1">
                <CheckCircle2 className="w-2.5 h-2.5 text-emerald-400" />
                <span>1:1 FEED READY</span>
              </div>
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-rose-400 text-rose-300 font-mono text-[8px] flex items-center gap-1">
              <Download className="w-3 h-3 text-rose-400" />
              <span>HIGH-RES EXPORT</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px]">
              No Permanent Storage TRANSFER
            </div>
          </div>

          {/* 메타데이터 통계 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">RESOLUTION</span>
              <span className="font-black text-rose-400">1200 × 1200</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">COLOR DEPTH</span>
              <span className="font-black text-white">32-bit sRGB</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">EXPORT SPEED</span>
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
              피사체 잘림 0% 고화질 패딩 이미지 즉시 저장 가능
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-rose-300 font-mono text-xs font-semibold">
            <Download className="w-3.5 h-3.5" />
            <span>CLICK TO DOWNLOAD</span>
          </div>
        </div>
      </div>
    </div>
  );
};
