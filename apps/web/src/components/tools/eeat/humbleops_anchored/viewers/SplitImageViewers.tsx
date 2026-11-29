// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/SplitImageViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR split (Image Splitter)
// Injected by: Antigravity Instagram Grid & Tile Slicer Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Grid3X3, 
  Layers, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  ShieldCheck, 
  Archive, 
  Scissors, 
  Eye, 
  Maximize, 
  Sliders
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const WIDE_IMG = '/assets/showcase/portrait_wide_before.jpg';

/**
 * [STEP 01] SplitResolutionParseViewer
 * - 텍스트: 인메모리 원본 비트맵 픽셀 치수 정밀 산출
 * - 시각화: 와이드 고화질 이미지를 0.005초 만에 메모리 마운트하고 가로/세로 픽셀 치수와 타일당 해상도 계산
 */
export const SplitResolutionParseViewer: React.FC = () => {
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
            DIMENSION PARSER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          1920×1080 BITMAP PARSED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 와이드 원본 사진 */}
            <div className="relative w-[240px] h-[110px] rounded overflow-hidden border border-emerald-400/60 shadow-xl">
              <img 
                src={WIDE_IMG} 
                alt="Wide Raw" 
                className="w-full h-full object-cover"
              />

              {/* 픽셀 측정 가이드라인 */}
              <div className="absolute inset-0 border border-dashed border-emerald-400/40 pointer-events-none" />
              
              {/* 스캐닝 레이저 라인 */}
              <motion.div 
                className="absolute inset-y-0 w-0.5 bg-gradient-to-b from-transparent via-emerald-400 to-transparent shadow-[0_0_8px_#10b981]"
                animate={{ left: ['2%', '98%', '2%'] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* 가로세로 치수 오버레이 */}
              <div className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-black/85 text-[7px] font-mono text-emerald-300 border border-emerald-400/50">
                WIDTH: 1920 PX
              </div>
              <div className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-black/85 text-[7px] font-mono text-emerald-300 border border-emerald-400/50">
                HEIGHT: 1080 PX
              </div>
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px] flex items-center gap-1">
              <Maximize className="w-3 h-3 text-emerald-400" />
              <span>RAW PIXEL PARSER</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-white/20 text-slate-300 font-mono text-[8px]">
              0px PIXEL COMPRESSION LOSS
            </div>
          </div>

          {/* 파싱 통계 그리드 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">TOTAL PIXELS</span>
              <span className="font-black text-emerald-400">2,073,600 px</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">SUB-TILE (3×3)</span>
              <span className="font-black text-white">640 × 360 px</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">PARSE SPEED</span>
              <span className="font-black text-cyan-400">0.005s CACHED</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400 animate-spin" style={{ animationDuration: '6s' }} />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              비트맵 해상도 파싱 완료 & 타일 분할 준비
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-300 font-mono text-xs font-semibold">
            <Zap className="w-3.5 h-3.5" />
            <span>PARSED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] SplitModeConfigViewer
 * - 텍스트: 그리드(N x M) 분할 또는 픽셀 단위 슬라이스 모드 지정
 * - 시각화: 3x3 인스타 피드, 3x1 파노라마 스와이프, 2x2 쿼드 타일 분할 모드 인터랙티브 전환
 */
export const SplitModeConfigViewer: React.FC = () => {
  const [splitMode, setSplitMode] = useState<'3x3' | '3x1' | '2x2'>('3x3');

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
            SPLIT GRID MATRIX
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          {splitMode.toUpperCase()} TILE PRESET
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[360px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          {/* 모드 선택 인터랙티브 탭 */}
          <div className="flex items-center justify-center gap-2 z-30">
            {[
              { id: '3x3', label: '3×3 인스타 바둑판 (9장)', icon: Grid3X3 },
              { id: '3x1', label: '3×1 파노라마 (3장)', icon: Maximize },
              { id: '2x2', label: '2×2 쿼드 (4장)', icon: Layers },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setSplitMode(tab.id as any)}
                className={`px-2.5 py-1 rounded-lg font-mono text-[9px] font-black tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                  splitMode === tab.id
                    ? 'bg-cyan-500 text-white shadow-[0_0_12px_rgba(6,182,212,0.5)] border border-cyan-300'
                    : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
                }`}
              >
                <tab.icon className="w-3 h-3" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* 중앙 분할 그리드 시뮬레이터 */}
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            <div className="relative w-[210px] h-[105px] rounded overflow-hidden border border-cyan-400/60 shadow-xl">
              <img 
                src={WIDE_IMG} 
                alt="Split Source" 
                className="w-full h-full object-cover"
              />

              {/* 동적 분할 격자 오버레이 */}
              {splitMode === '3x3' && (
                <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-0.5 bg-black/40">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <div key={i} className="border border-cyan-400/60 bg-cyan-400/10 flex items-center justify-center">
                      <span className="font-mono text-[8px] font-extrabold text-cyan-200 bg-black/75 px-1 rounded">
                        #{i + 1}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {splitMode === '3x1' && (
                <div className="absolute inset-0 grid grid-cols-3 grid-rows-1 gap-0.5 bg-black/40">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="border border-cyan-400/60 bg-cyan-400/10 flex items-center justify-center">
                      <span className="font-mono text-[9px] font-extrabold text-cyan-200 bg-black/75 px-1.5 rounded">
                        PANEL 0{i + 1}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {splitMode === '2x2' && (
                <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-0.5 bg-black/40">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="border border-cyan-400/60 bg-cyan-400/10 flex items-center justify-center">
                      <span className="font-mono text-[9px] font-extrabold text-cyan-200 bg-black/75 px-1.5 rounded">
                        QUAD 0{i + 1}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-cyan-400 text-cyan-300 font-mono text-[8px] flex items-center gap-1">
              <Scissors className="w-3 h-3 text-cyan-400" />
              <span>DYNAMIC SLICE MAPPING</span>
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full flex items-center justify-between px-2 pt-1 font-mono text-[8px] text-slate-400">
            <span>GRID: {splitMode}</span>
            <span className="text-cyan-400 font-bold">TOTAL TILES: {splitMode === '3x3' ? '9 PIECES' : splitMode === '3x1' ? '3 PIECES' : '4 PIECES'}</span>
            <span className="text-emerald-400 font-bold">AUTO-ALIGN: EXACT</span>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              {splitMode} 분할 모드 실시간 격자 락온 완료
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
 * [STEP 03] SplitLiveGridViewer
 * - 텍스트: 절단선 오버레이 및 타일별 순서 번호 프리뷰
 * - 시각화: 9개 타일마다 인스타 피드 역순 업로드 순서(인스타는 마지막부터 올려야 올바르게 보임: #09부터 #01까지) 가이드 번호 오버레이
 */
export const SplitLiveGridViewer: React.FC = () => {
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
            LIVE CUTTING OVERLAY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          FEED UPLOAD ORDER INDEXED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 3x3 절단선 오버레이 캔버스 */}
            <div className="relative w-[210px] h-[110px] rounded overflow-hidden border border-amber-400 shadow-xl">
              <img 
                src={WIDE_IMG} 
                alt="Live Grid Source" 
                className="w-full h-full object-cover"
              />

              {/* 3x3 절단선 및 인스타그램 업로드 역순 가이드 */}
              <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-[1px] bg-black/30">
                {/* 
                  인스타그램 9타일 업로드 순서:
                  피드에서 1 2 3 이 상단에 보이려면, 
                  업로드 순서는 9번(우하단) -> 8번 -> 7번 -> ... -> 1번(좌상단) 순서여야 함!
                */}
                {[
                  { tile: 1, uploadOrder: 9 },
                  { tile: 2, uploadOrder: 8 },
                  { tile: 3, uploadOrder: 7 },
                  { tile: 4, uploadOrder: 6 },
                  { tile: 5, uploadOrder: 5 },
                  { tile: 6, uploadOrder: 4 },
                  { tile: 7, uploadOrder: 3 },
                  { tile: 8, uploadOrder: 2 },
                  { tile: 9, uploadOrder: 1 },
                ].map(item => (
                  <div key={item.tile} className="relative border border-amber-400/80 bg-amber-400/10 flex flex-col items-center justify-between p-1">
                    <span className="font-mono text-[7px] text-white/90 bg-black/75 px-1 rounded font-bold">
                      TILE {item.tile}
                    </span>
                    <span className="font-mono text-[7px] font-extrabold text-amber-300 bg-amber-950/90 border border-amber-400/50 px-1 rounded">
                      UPLOAD #{item.uploadOrder}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-amber-400 text-amber-300 font-mono text-[8px] flex items-center gap-1">
              <Eye className="w-3 h-3 text-amber-400" />
              <span>PRECISION GUIDE OVERLAY</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-amber-400 text-amber-300 font-mono text-[8px]">
              0.5px SUBPIXEL CUT LINE
            </div>
          </div>

          {/* 가이드 설명 */}
          <div className="w-full flex items-center justify-between px-2 pt-1 font-mono text-[8px] text-slate-400">
            <span>SEAMLESS GRID ALIGNMENT</span>
            <span className="text-amber-400 font-bold">SMART UPLOAD NUMBERING</span>
            <span className="text-emerald-400 font-bold">SAFE MARGIN 0px</span>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              인스타그램 피드용 역순 업로드 가이드 넘버링 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-amber-300 font-mono text-xs font-semibold">
            <Zap className="w-3.5 h-3.5" />
            <span>LIVE GRID READY</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] SplitTurboSliceViewer
 * - 텍스트: Canvas Web Worker 기반 타일 조각 초고속 병렬 추출
 * - 시각화: 9개 타일이 3D 공간에서 분리되어 떠오르는 시네마틱 카드 슬라이싱 애니메이션 효과
 */
export const SplitTurboSliceViewer: React.FC = () => {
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
            TURBO WEB WORKER SLICER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          PARALLEL CROPPING
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          {/* 3D 슬라이싱 카드 분해 스테이지 */}
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            <div className="relative w-[210px] h-[110px] grid grid-cols-3 grid-rows-3 gap-1.5 p-1">
              {Array.from({ length: 9 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="relative rounded overflow-hidden border border-purple-400/80 shadow-lg bg-black/60 flex items-center justify-center"
                  animate={{
                    y: [0, (i % 2 === 0 ? -4 : 4), 0],
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    delay: i * 0.08,
                    ease: 'easeInOut',
                  }}
                >
                  <img 
                    src={WIDE_IMG} 
                    alt={`Tile ${i + 1}`} 
                    className="w-full h-full object-cover filter contrast-105"
                    style={{
                      transform: `scale(3) translate(${-(i % 3 - 1) * 33.3}%, ${-(Math.floor(i / 3) - 1) * 33.3}%)`,
                    }}
                  />
                  <div className="absolute inset-0 bg-purple-500/15" />
                  <div className="absolute top-0.5 right-0.5 px-1 py-0.2 rounded bg-black/80 font-mono text-[6px] text-purple-300 font-bold">
                    #{i + 1}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-purple-400 text-purple-300 font-mono text-[8px] flex items-center gap-1">
              <Zap className="w-3 h-3 text-purple-400" />
              <span>9-CORE PARALLEL SLICING</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px]">
              BATCH EXTRACTION READY
            </div>
          </div>

          {/* 작업 진행 바 */}
          <div className="w-full flex flex-col gap-1 pt-1">
            <div className="flex items-center justify-between font-mono text-[9px]">
              <span className="text-slate-400">9 TILES CROPPED</span>
              <span className="font-bold text-purple-400">100% COMPLETE</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-purple-500 to-indigo-400"
                animate={{ width: ['30%', '100%'] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              />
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
              9개 타일 고화질 서브픽셀 분할 추출 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-purple-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>TURBO FAST PASSED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] SplitZipPackageViewer
 * - 텍스트: 모든 분할 조각이 순서대로 담긴 단일 ZIP 아카이브 저장
 * - 시각화: 9개 분할 타일 썸네일과 "instagram_grid_9tiles.zip" 패키징 다운로드 완료
 */
export const SplitZipPackageViewer: React.FC = () => {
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
            ZIP ARCHIVE READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          9 TILES PACKED IN INSTANT ZIP
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          {/* ZIP 아카이브 팩키징 프리뷰 */}
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 p-2.5 flex items-center justify-between gap-3">
            {/* 9타일 바둑판 썸네일 그리드 */}
            <div className="w-[110px] h-[110px] rounded border border-emerald-400/50 overflow-hidden grid grid-cols-3 grid-rows-3 gap-[1px] bg-black shadow-xl">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="relative overflow-hidden bg-slate-900">
                  <img 
                    src={WIDE_IMG} 
                    alt={`Tile preview ${i + 1}`} 
                    className="w-full h-full object-cover"
                    style={{
                      transform: `scale(3) translate(${-(i % 3 - 1) * 33.3}%, ${-(Math.floor(i / 3) - 1) * 33.3}%)`,
                    }}
                  />
                  <div className="absolute bottom-0 right-0 px-0.5 bg-black/90 font-mono text-[5px] text-emerald-300">
                    {i + 1}
                  </div>
                </div>
              ))}
            </div>

            {/* ZIP 파일 인포 카드 */}
            <div className="flex-1 flex flex-col justify-center gap-1.5 p-2 rounded-lg bg-black/70 border border-emerald-500/30">
              <div className="flex items-center gap-1.5 text-emerald-400">
                <Archive className="w-4 h-4 text-emerald-400" />
                <span className="font-mono text-[10px] font-black">instagram_grid_9tiles.zip</span>
              </div>
              <div className="font-mono text-[8px] text-slate-300 flex flex-col gap-0.5">
                <span>• 9 PNG FILES (300 DPI)</span>
                <span>• NUMBERED: 01_tile.png ~ 09_tile.png</span>
                <span>• TOTAL ARCHIVE: 4.8 MB</span>
              </div>
              <div className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[8px] font-bold border border-emerald-500/50 text-center">
                TILE EXPORT PACKAGING READY
              </div>
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px] flex items-center gap-1">
              <Download className="w-3 h-3 text-emerald-400" />
              <span>INSTANT ZIP PACKAGE</span>
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">TOTAL FILES</span>
              <span className="font-black text-emerald-400">9 TILES IN ZIP</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">COMPRESSION</span>
              <span className="font-black text-white">DEFLATE (0 LOSS)</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">DOWNLOAD</span>
              <span className="font-black text-cyan-400">0.001s INSTANT</span>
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
              단일 ZIP 압축 패키지 즉시 다운로드 가능
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-300 font-mono text-xs font-semibold">
            <Download className="w-3.5 h-3.5" />
            <span>DOWNLOAD ZIP NOW</span>
          </div>
        </div>
      </div>
    </div>
  );
};
