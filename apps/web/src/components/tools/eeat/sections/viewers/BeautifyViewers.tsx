// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/BeautifyViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR beautify
// Injected by: Antigravity 3D macOS Window & Gradient Mesh Beautifier Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Layers, 
  Palette, 
  SunMedium, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  ShieldCheck, 
  Sliders, 
  Maximize, 
  Monitor
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

/**
 * [STEP 01] BeautifyCanvasSetupViewer
 * - 텍스트: 캡처 이미지 로드 및 최적 여백 패딩 계산
 * - 시각화: 스크린샷 원본의 가로세로 치수 측정 및 황금비율 패딩 여백 자동 계산
 */
export const BeautifyCanvasSetupViewer: React.FC = () => {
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
            CANVAS SETUP & PADDING
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          GOLDEN RATIO 48PX BLEED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 캔버스 패딩 박스 */}
            <div className="relative w-[210px] h-[115px] border-2 border-dashed border-indigo-400/80 bg-indigo-500/5 rounded-xl flex items-center justify-center p-3">
              
              {/* 여백 인디케이터 라인 */}
              <div className="absolute inset-x-2 top-1 flex justify-between text-[6px] font-mono text-indigo-300">
                <span>PAD: 48px</span>
                <span>PAD: 48px</span>
              </div>

              {/* 중앙 스크린샷 카드 */}
              <div className="relative w-full h-full rounded-lg bg-[#1e222d] border border-white/20 shadow-xl overflow-hidden p-2 flex flex-col justify-between">
                {/* 미니 윈도우 헤더 */}
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <div className="ml-1 px-1 py-0.2 rounded bg-black/40 text-[5px] font-mono text-slate-400">
                    terminal.app
                  </div>
                </div>

                {/* 코드/대시보드 모의 텍스처 */}
                <div className="flex-1 mt-1 space-y-1 font-mono text-[6px] text-slate-300">
                  <div className="w-3/4 h-1 rounded bg-indigo-400/30" />
                  <div className="w-1/2 h-1 rounded bg-white/20" />
                  <div className="w-5/6 h-1 rounded bg-emerald-400/30" />
                </div>
              </div>

              {/* 스캐닝 레이저 */}
              <motion.div 
                className="absolute inset-0 border border-indigo-400 rounded-xl"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-indigo-400 text-indigo-300 font-mono text-[8px] flex items-center gap-1">
              <Maximize className="w-3 h-3 text-indigo-400" />
              <span>PADDING RATIO CALC</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px]">
              COMPUTED
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">SCREENSHOT</span>
              <span className="font-black text-indigo-400">1280 × 800 px</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">BLEED PADDING</span>
              <span className="font-black text-white">+48px UNIFORM</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">RATIO SPEC</span>
              <span className="font-black text-emerald-400">16:10 GOLDEN</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-indigo-400 animate-spin" style={{ animationDuration: '6s' }} />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              황금비율 패딩 마진 연산 및 레이아웃 마운트 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-indigo-300 font-mono text-xs font-semibold">
            <Zap className="w-3.5 h-3.5" />
            <span>LAYOUT READY</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] BeautifyGradientMeshViewer
 * - 텍스트: 트렌디한 메시 그라데이션 및 글래스 배경 렌더
 * - 시각화: 4가지 감성 배경(선셋 퍼플, 사이버 네온, 오로라 에메랄드, 미니멀 다크) 인터랙티브 선택기
 */
export const BeautifyGradientMeshViewer: React.FC = () => {
  const [theme, setTheme] = useState<'sunset' | 'cyber' | 'aurora' | 'slate'>('sunset');

  const themeGradients = {
    sunset: 'bg-gradient-to-tr from-rose-500 via-purple-600 to-amber-400',
    cyber: 'bg-gradient-to-tr from-cyan-500 via-blue-600 to-fuchsia-500',
    aurora: 'bg-gradient-to-tr from-emerald-400 via-teal-600 to-cyan-500',
    slate: 'bg-gradient-to-tr from-slate-800 via-zinc-900 to-slate-950',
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
          <span className="w-2 h-2 rounded-full bg-fuchsia-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            GRADIENT MESH ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/40 font-mono text-[10px] font-black tracking-wide">
          THEME: {theme.toUpperCase()} (PREVIEW)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[360px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          {/* 테마 스위처 탭 */}
          <div className="flex items-center justify-center gap-1.5 z-30">
            {[
              { id: 'sunset', label: '선셋 퍼플' },
              { id: 'cyber', label: '사이버 네온' },
              { id: 'aurora', label: '오로라' },
              { id: 'slate', label: '미니멀' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setTheme(tab.id as any)}
                className={`px-2 py-1 rounded-lg font-mono text-[9px] font-black tracking-wider transition-all flex items-center gap-1 cursor-pointer ${
                  theme === tab.id
                    ? 'bg-fuchsia-500 text-white shadow-[0_0_12px_rgba(217,70,239,0.5)] border border-fuchsia-300'
                    : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
                }`}
              >
                <Palette className="w-2.5 h-2.5" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* 중앙 그라데이션 합성 캔버스 */}
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 그라데이션 캔버스 */}
            <motion.div 
              layout
              className={`relative w-[210px] h-[115px] rounded-xl overflow-hidden p-3 shadow-2xl flex items-center justify-center ${themeGradients[theme]}`}
            >
              {/* 스크린샷 창 */}
              <div className="w-full h-full rounded-lg bg-[#121620]/90 backdrop-blur-md border border-white/20 p-2 flex flex-col justify-between shadow-2xl">
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span className="text-[5px] font-mono text-white/70 ml-1">preview.ts</span>
                </div>
                <div className="space-y-1 font-mono text-[5px] text-white/80">
                  <span className="text-cyan-300">const</span> render = await engine.<span className="text-amber-300">beautify</span>();
                </div>
              </div>
            </motion.div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-fuchsia-400 text-fuchsia-300 font-mono text-[8px] flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-fuchsia-400" />
              <span>MESH COMPOSITOR</span>
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full flex items-center justify-between px-2 pt-1 font-mono text-[8px] text-slate-400">
            <span>FILTER: DUAL BILINEAR</span>
            <span className="text-fuchsia-400 font-bold">GLASS BLUR: 16px</span>
            <span className="text-emerald-400 font-bold">COLOR HARMONY: BALANCED</span>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-fuchsia-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              {theme.toUpperCase()} 트렌디 메시 그라데이션 합성 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-fuchsia-300 font-mono text-xs font-semibold">
            <Sliders className="w-3.5 h-3.5" />
            <span>SMOOTH INTERACTIVE</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] BeautifySoftShadowViewer
 * - 텍스트: 부드러운 다중 레이어 소프트 섀도우 투영
 * - 시각화: 스크린샷이 캔버스 위에 붕 떠 있는 듯한 3D 입체 틸트 및 다중 섀도우 시뮬레이션
 */
export const BeautifySoftShadowViewer: React.FC = () => {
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
            3D MULTI-LAYER SHADOW
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          ELEVATION +24PX DEPTH
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 배경 그라데이션 베이스 */}
            <div className="relative w-[210px] h-[115px] rounded-xl overflow-hidden p-3 bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center">
              
              {/* 3D 부유 스크린샷 카드 */}
              <motion.div 
                className="w-full h-full rounded-lg bg-[#0e121b] border border-white/30 p-2 flex flex-col justify-between"
                animate={{
                  y: [-3, 3, -3],
                  rotateX: [4, -4, 4],
                  rotateY: [-4, 4, -4],
                  boxShadow: [
                    '0 12px 24px -6px rgba(0,0,0,0.6)',
                    '0 28px 48px -10px rgba(0,0,0,0.85)',
                    '0 12px 24px -6px rgba(0,0,0,0.6)',
                  ]
                }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span className="text-[5px] font-mono text-cyan-300 ml-1">app.snapcut.io</span>
                </div>
                <div className="flex-1 mt-1 flex items-center justify-center font-mono text-[8px] font-bold text-white">
                  3D FLOATING SHADOW
                </div>
              </motion.div>
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-cyan-400 text-cyan-300 font-mono text-[8px] flex items-center gap-1">
              <SunMedium className="w-3 h-3 text-cyan-400" />
              <span>SOFT SHADOW DIFFUSION</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px]">
              SHADOW BUFFER READY
            </div>
          </div>

          {/* 스펙 그리드 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">PRIMARY SHADOW</span>
              <span className="font-black text-cyan-400">Y: 24px / B: 48px</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">AMBIENT SHADOW</span>
              <span className="font-black text-white">Y: 8px / B: 16px</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">OPACITY</span>
              <span className="font-black text-emerald-400">35% REALISTIC</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              다중 레이어 입체 소프트 섀도우 렌더링 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-cyan-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>3D TILT DEPTH</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] BeautifyWindowFrameViewer
 * - 텍스트: 맥OS 윈도우 타이틀바 및 둥근 모서리 연출
 * - 시각화: 맥OS 빨강·노랑·초록 3색 신호등 버튼 및 프리미엄 글래스 타이틀바 데코레이션
 */
export const BeautifyWindowFrameViewer: React.FC = () => {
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
            MACOS WINDOW DECO
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          TRIPLE TRAFFIC LIGHTS
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            <div className="relative w-[210px] h-[115px] rounded-xl overflow-hidden p-2.5 bg-gradient-to-tr from-teal-500 via-indigo-600 to-purple-600 flex items-center justify-center">
              
              {/* 맥OS 윈도우 프레임 */}
              <div className="w-full h-full rounded-xl bg-[#141822] border border-white/20 shadow-2xl overflow-hidden flex flex-col">
                {/* 타이틀바 */}
                <div className="h-5 bg-black/40 border-b border-white/10 px-2 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#FF5F56] border border-[#E0443E]" />
                    <span className="w-2 h-2 rounded-full bg-[#FFBD2E] border border-[#DEA123]" />
                    <span className="w-2 h-2 rounded-full bg-[#27C93F] border border-[#1AAB29]" />
                  </div>
                  <div className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[6px] font-mono text-slate-300">
                    🔒 snapcut-editor.app
                  </div>
                  <div className="w-6" />
                </div>

                {/* 윈도우 본문 */}
                <div className="flex-1 p-2 flex flex-col justify-between font-mono text-[6px] text-slate-300">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-emerald-400 font-bold">STATUS: OK</span>
                      <span className="text-slate-400">PORT: 1351</span>
                    </div>
                    <div className="w-4/5 h-1 rounded bg-white/20" />
                  </div>
                  <div className="text-[5px] text-slate-400">
                    BORDER-RADIUS: 16px ANTIALIASED
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px] flex items-center gap-1">
              <Monitor className="w-3 h-3 text-emerald-400" />
              <span>MACOS CHROME FINISH</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-white/20 text-slate-300 font-mono text-[8px]">
              FAST RENDER
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">TITLEBAR</span>
              <span className="font-black text-emerald-400">macOS 3-DOTS</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">CORNER RADIUS</span>
              <span className="font-black text-white">16 px SMOOTH</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">URL BAR</span>
              <span className="font-black text-cyan-400">ACTIVE</span>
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
              맥OS 감성 신호등 타이틀바 및 둥근 프레임 결합 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>DECO FINISHED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] BeautifyViralExportViewer
 * - 텍스트: SNS 카드 규격 최적화 초고화질 이미지 저장
 * - 시각화: 완성된 바이럴 SNS용 미화 스크린샷 렌더링 & 초고속 PNG 다운로드
 */
export const BeautifyViralExportViewer: React.FC = () => {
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
            VIRAL SNS EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          2400×1350 TWITTER/LINKEDIN
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 최종 바이럴 카드 */}
            <div className="relative w-[210px] h-[115px] rounded-xl overflow-hidden p-2.5 bg-gradient-to-tr from-purple-600 via-pink-500 to-amber-400 shadow-2xl flex items-center justify-center">
              <div className="w-full h-full rounded-lg bg-[#0e121a] border border-white/30 shadow-[0_16px_32px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col">
                <div className="h-4 bg-black/50 border-b border-white/10 px-1.5 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span className="text-[5px] font-mono text-white/80 ml-1">viral_post.png</span>
                </div>
                <div className="flex-1 p-1.5 flex items-center justify-center font-mono text-[7px] font-extrabold text-white">
                  🔥 VIRAL READY SCREENSHOT
                </div>
              </div>

              {/* 바이럴 규격 태그 */}
              <div className="absolute bottom-1 right-1 px-1 py-0.2 rounded bg-black/85 text-[6px] font-mono text-emerald-300 font-bold border border-emerald-400/50">
                SNS 16:9 4K
              </div>
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-rose-400 text-rose-300 font-mono text-[8px] flex items-center gap-1">
              <Download className="w-3 h-3 text-rose-400" />
              <span>HIGH-RES SOCIAL CARD</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px]">
              FAST EXPORT
            </div>
          </div>

          {/* 메타데이터 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">DIMENSIONS</span>
              <span className="font-black text-rose-400">2400 × 1350</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">FORMAT</span>
              <span className="font-black text-white">PNG (300 DPI)</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">CLIENT SPEED</span>
              <span className="font-black text-emerald-400">0.03s INSTANT</span>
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
              압축 뭉개짐 없는 선명한 바이럴 PNG 즉시 저장 가능
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-rose-300 font-mono text-xs font-semibold">
            <Download className="w-3.5 h-3.5" />
            <span>SAVE CARD NOW</span>
          </div>
        </div>
      </div>
    </div>
  );
};
