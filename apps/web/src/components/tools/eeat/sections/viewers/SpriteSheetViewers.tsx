// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/SpriteSheetViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR sprite-sheet
// Injected by: Antigravity Texture Atlas & 2D Game Sprite Pack Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Gamepad2, 
  Layers, 
  FileCode, 
  Play, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  ShieldCheck, 
  Sliders, 
  Maximize, 
  Box
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const SPRITE_STRIP = '/assets/showcase/cyber_runner_strip.png';

/**
 * [STEP 01] SpriteIndexViewer
 * - 텍스트: 다중 이미지 프레임 일괄 로드 및 규격 측정
 * - 시각화: 개별 러너 액션 12 프레임을 메모리에 로드하고 폭, 높이, 바운딩 박스를 계측하는 스캐너
 */
export const SpriteIndexViewer: React.FC = () => {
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
            FRAME INDEX MATRIX
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          12 FRAMES INDEXED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 스프라이트 스트립 인덱싱 뷰 */}
            <div className="relative w-[220px] h-[80px] rounded-lg overflow-hidden border border-amber-400/80 bg-black/70 p-1 flex items-center justify-center">
              <img 
                src={SPRITE_STRIP} 
                alt="Sprite Strip Index" 
                className="w-full h-full object-contain filter contrast-125"
              />

              {/* 프레임 바운딩 박스 오버레이 */}
              <div className="absolute inset-0 grid grid-cols-6 pointer-events-none">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="border-r border-dashed border-amber-400/60 flex items-start justify-center pt-1">
                    <span className="font-mono text-[6px] text-amber-300 bg-black/80 px-1 rounded">
                      F{i + 1}
                    </span>
                  </div>
                ))}
              </div>

              {/* 스캔 라인 */}
              <motion.div 
                className="absolute inset-y-0 w-0.5 bg-gradient-to-b from-transparent via-amber-400 to-transparent shadow-[0_0_8px_#f59e0b]"
                animate={{ left: ['2%', '98%', '2%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-amber-400 text-amber-300 font-mono text-[8px] flex items-center gap-1">
              <Box className="w-3 h-3 text-amber-400" />
              <span>BOUNDING BOX DETECTION</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px]">
              ALPHA BOUNDS: EXACT
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">FRAME COUNT</span>
              <span className="font-black text-amber-400">12 FRAMES</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">CELL SIZE</span>
              <span className="font-black text-white">128 × 128 px</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">INDEX SPEED</span>
              <span className="font-black text-emerald-400">0.01s PARSED</span>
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
              12 프레임 개별 규격 및 투명 알파 바운딩 측정 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-amber-300 font-mono text-xs font-semibold">
            <Zap className="w-3.5 h-3.5" />
            <span>INDEXED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] SpritePackViewer
 * - 텍스트: 2D MaxRects 빈 패킹(Bin Packing) 최적 배치
 * - 시각화: 테트리스처럼 빈 공간 없이 가장 콤팩트한 4×3 텍스처 아틀라스 그리드 최적 압축 배치
 */
export const SpritePackViewer: React.FC = () => {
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
            MAXRECTS 2D BIN PACKER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          98.4% PACKING EFFICIENCY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 4x3 아틀라스 패킹 박스 */}
            <div className="relative w-[180px] h-[110px] rounded-lg overflow-hidden border-2 border-cyan-400/80 bg-black/75 p-1">
              <div className="w-full h-full grid grid-cols-4 grid-rows-3 gap-0.5">
                {Array.from({ length: 12 }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: i * 0.04, duration: 0.25 }}
                    className="border border-cyan-400/60 bg-cyan-500/10 rounded flex items-center justify-center"
                  >
                    <span className="font-mono text-[6px] text-cyan-200 font-bold">
                      #{i + 1}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* 여백 제로 태그 */}
              <div className="absolute bottom-1 right-1 px-1 py-0.2 rounded bg-black/85 text-[6px] font-mono text-emerald-300 font-bold border border-emerald-400/40">
                WASTE GAP: 0px
              </div>
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-cyan-400 text-cyan-300 font-mono text-[8px] flex items-center gap-1">
              <Gamepad2 className="w-3 h-3 text-cyan-400" />
              <span>OPTIMAL 4×3 BIN PACKING</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px]">
              ASSEMBLED
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">ATLAS GRID</span>
              <span className="font-black text-cyan-400">4 × 3 MATRIX</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">POWER OF 2</span>
              <span className="font-black text-white">512 × 512 POT</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">ATLAS MEMORY</span>
              <span className="font-black text-emerald-400">-72% SAVED</span>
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
              MaxRects 2D 빈 패킹 알고리즘 최적 압축 배치 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-cyan-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>ALGORITHM VERIFIED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] SpriteMapViewer
 * - 텍스트: CSS Background Position 및 JSON 아틀라스 생성
 * - 시각화: 각 스프라이트의 X, Y, W, H 좌표 데이터 실시간 추출 및 JSON 아틀라스 뷰어
 */
export const SpriteMapViewer: React.FC = () => {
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
            ATLAS COORDINATE MAPPER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          JSON & CSS SPRITE SYNTH
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 p-2.5 flex items-center justify-between gap-3">
            {/* 좌측 스프라이트 프리뷰 */}
            <div className="w-[100px] h-[100px] rounded border border-purple-400/80 bg-black/60 p-1 flex items-center justify-center relative">
              <img src={SPRITE_STRIP} alt="Sprite" className="w-full h-full object-contain" />
              <div className="absolute inset-2 border border-dashed border-purple-400" />
            </div>

            {/* 우측 실시간 JSON 좌표 창 */}
            <div className="flex-1 h-full rounded bg-[#0a0d14] border border-purple-500/30 p-2 flex flex-col justify-between font-mono text-[6px] text-slate-300">
              <div className="text-purple-300 font-bold">// atlas.json</div>
              <div className="space-y-0.5 text-slate-400">
                <div>{'"run_01": {'}</div>
                <div className="pl-2 text-cyan-300">"x": 0, "y": 0, "w": 128, "h": 128</div>
                <div>{'},'}</div>
                <div>{'"run_02": {'}</div>
                <div className="pl-2 text-cyan-300">"x": 128, "y": 0, "w": 128, "h": 128</div>
                <div>{'}'}</div>
              </div>
              <div className="text-emerald-400 font-bold">✓ CSS POSITION READY</div>
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-purple-400 text-purple-300 font-mono text-[8px] flex items-center gap-1">
              <FileCode className="w-3 h-3 text-purple-400" />
              <span>COORDINATE GENERATION</span>
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">FORMATS</span>
              <span className="font-black text-purple-400">JSON + CSS</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">ENGINE COMPAT</span>
              <span className="font-black text-white">PHASER / PIXI</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">PARSE TIME</span>
              <span className="font-black text-emerald-400">0.001s INSTANT</span>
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
              게임 엔진 및 CSS 연동용 X,Y,W,H 아틀라스 데이터 매핑 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-purple-300 font-mono text-xs font-semibold">
            <Zap className="w-3.5 h-3.5" />
            <span>UV MAPPED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] SpriteSynthViewer
 * - 텍스트: WebGL 가속 고해상도 아틀라스 텍스처 렌더링 & 12 FPS 실시간 러너 위젯
 * - 시각화: 패킹된 스프라이트 시트 기반 12 FPS 실시간 러너 캐릭터 애니메이션 동작 검증
 */
export const SpriteSynthViewer: React.FC = () => {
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
            12 FPS RUNNER SIMULATOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          SPRITE ATLAS RUNNER LIVE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 실시간 12 FPS 러너 애니메이션 박스 */}
            <div className="relative w-[130px] h-[110px] rounded-xl overflow-hidden border-2 border-emerald-400 bg-black flex flex-col items-center justify-center shadow-2xl">
              {/* 바닥 러닝 트랙 */}
              <div className="absolute bottom-3 inset-x-2 h-1 bg-gradient-to-r from-emerald-500/20 via-emerald-400 to-emerald-500/20" />

              {/* 뜀박질 애니메이션 스프라이트 */}
              <motion.div 
                className="relative w-16 h-16 flex items-center justify-center"
                animate={{
                  y: [-2, 2, -2],
                  scaleY: [0.95, 1.05, 0.95],
                }}
                transition={{
                  duration: 0.35,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <img 
                  src={SPRITE_STRIP} 
                  alt="Live Runner" 
                  className="w-full h-full object-contain filter drop-shadow-[0_4px_8px_rgba(16,185,129,0.5)]"
                />
              </motion.div>

              <div className="absolute top-1.5 right-1.5 px-1.5 py-0.2 rounded bg-black/85 text-[6px] font-mono text-emerald-300 border border-emerald-400/50 flex items-center gap-1">
                <Play className="w-2 h-2 text-emerald-400" />
                <span>12 FPS LOOP</span>
              </div>
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px] flex items-center gap-1">
              <Zap className="w-3 h-3 text-emerald-400" />
              <span>ATLAS TEXTURE VERIFIED</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-white/20 text-slate-300 font-mono text-[8px]">
              0 FRAME JITTER
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">PLAYBACK SPEED</span>
              <span className="font-black text-emerald-400">12 FPS NATIVE</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">RENDER ENGINE</span>
              <span className="font-black text-white">Canvas 2D</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">JITTER ERROR</span>
              <span className="font-black text-cyan-400">0.00% EXACT</span>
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
              통합 아틀라스 기반 실시간 12 FPS 스프라이트 애니메이션 검증 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>SMOOTH PREVIEW</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] SpriteExportViewer
 * - 텍스트: 통합 이미지 시트와 좌표 데이터 동시 다운로드
 * - 시각화: 완성된 텍스처 아틀라스 PNG와 atlas.json 동시 패키지 다운로드 완료
 */
export const SpriteExportViewer: React.FC = () => {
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
            GAME ASSET PACKAGE READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          PNG ATLAS + JSON MAP
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 p-2.5 flex items-center justify-between gap-3">
            {/* 아틀라스 썸네일 */}
            <div className="w-[100px] h-[100px] rounded border border-rose-400/80 bg-black/75 p-1 flex items-center justify-center">
              <img src={SPRITE_STRIP} alt="Atlas Output" className="w-full h-full object-contain" />
            </div>

            {/* 패키지 인포 카드 */}
            <div className="flex-1 flex flex-col justify-center gap-1.5 p-2 rounded-lg bg-black/70 border border-rose-500/30 font-mono text-[8px]">
              <div className="flex items-center gap-1.5 text-rose-400 font-bold">
                <Gamepad2 className="w-3.5 h-3.5" />
                <span>sprite_atlas.zip</span>
              </div>
              <div className="text-slate-300 flex flex-col gap-0.5 text-[7px]">
                <span>• atlas.png (32-bit RGBA)</span>
                <span>• sprites.json (Hash Map)</span>
                <span>• sprite_sheet.css</span>
              </div>
              <div className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/50 text-center text-[7px]">
                PRODUCTION ASSET READY
              </div>
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-rose-400 text-rose-300 font-mono text-[8px] flex items-center gap-1">
              <Download className="w-3 h-3 text-rose-400" />
              <span>DUAL EXPORT READY</span>
            </div>
          </div>

          {/* 메타데이터 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">TEXTURE MAP</span>
              <span className="font-black text-rose-400">512 × 512 POT</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">FRAME TOTAL</span>
              <span className="font-black text-white">12 FRAMES</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">EXPORT SPEED</span>
              <span className="font-black text-emerald-400">0.01s INSTANT</span>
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
              스프라이트 시트 이미지 및 JSON 좌표 데이터 즉시 동시 다운로드
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-rose-300 font-mono text-xs font-semibold">
            <Download className="w-3.5 h-3.5" />
            <span>DOWNLOAD BUNDLE</span>
          </div>
        </div>
      </div>
    </div>
  );
};
