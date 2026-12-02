// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/CompareViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR compare
// Injected by: Antigravity Interactive Subpixel Image Comparator Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Split, 
  Layers, 
  ZoomIn, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  ShieldCheck, 
  Sliders, 
  Maximize2,
  Copy,
  Sparkles,
  Eye
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const BEFORE_IMG = '/assets/showcase/before_model.jpg';
const AFTER_IMG = '/assets/showcase/after_model.jpg';

/**
 * [STEP 01] CompareDualLoadViewer
 * - 텍스트: 인메모리 원본(A) 및 비교본(B) 픽셀 매트릭스 적재
 * - 시각화: 듀얼 채널(Channel A / Channel B) 인메모리 버퍼 로딩 애니메이션
 */
export const CompareDualLoadViewer: React.FC = () => {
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
            DUAL CHANNEL BUFFER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          PREVIEW READY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 듀얼 채널 A/B 적재 비교 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[210px] grid grid-cols-2 gap-3 p-2 rounded-2xl bg-black/70 border border-white/15 shadow-2xl backdrop-blur-md">
          {/* 채널 A (원본) */}
          <div className="relative rounded-xl overflow-hidden border border-white/10 bg-slate-900 flex flex-col">
            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded-md bg-black/80 border border-white/20 text-[9px] font-mono font-bold text-slate-300">
              BUFFER A (ORIGINAL)
            </div>
            <div className="relative flex-1 overflow-hidden">
              <img 
                src={BEFORE_IMG} 
                alt="Channel A Original" 
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-cyan-500/10 pointer-events-none" />
            </div>
            <div className="p-1.5 bg-black/90 border-t border-white/10 flex items-center justify-between font-mono text-[8px] text-slate-400">
              <span>RAW BITMAP</span>
              <span className="text-cyan-400">204 KB</span>
            </div>
          </div>

          {/* 채널 B (보정본) */}
          <div className="relative rounded-xl overflow-hidden border border-cyan-500/30 bg-slate-900 flex flex-col">
            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded-md bg-cyan-950/80 border border-cyan-400/40 text-[9px] font-mono font-bold text-cyan-300">
              BUFFER B (ENHANCED)
            </div>
            <div className="relative flex-1 overflow-hidden">
              <img 
                src={AFTER_IMG} 
                alt="Channel B Enhanced" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-cyan-400/15 pointer-events-none" />
            </div>
            <div className="p-1.5 bg-black/90 border-t border-white/10 flex items-center justify-between font-mono text-[8px] text-slate-400">
              <span>RETROFIT MATRIX</span>
              <span className="text-cyan-400 font-bold">224 KB</span>
            </div>
          </div>

          {/* 중앙 동기화 링크 뱃지 */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 px-2 py-1 rounded-full bg-cyan-500 text-black font-mono text-[8px] font-black shadow-lg flex items-center gap-1">
            <Zap className="w-3 h-3 fill-black" />
            <span>SYNC 1:1</span>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              듀얼 채널 비트맵 픽셀 매트릭스 로드 완료 (A/B 동기화)
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-cyan-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>BUFFER LOCKED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] CompareCurtainSliderViewer
 * - 텍스트: 중앙 0px 쉐브론 서클 핸들 인터랙티브 커튼 분할
 * - 시각화: 드래그/움직일 수 있는 슬라이더 커튼 (Before 저채도 vs After 고해상도)
 */
export const CompareCurtainSliderViewer: React.FC = () => {
  const [sliderPos, setSliderPos] = useState<number>(50);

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
            SPLIT CURTAIN COMPARATOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          SLIDER: {sliderPos}%
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 인터랙티브 분할 슬라이더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[400px] h-[215px] rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-black">
          {/* 전체 배경: After (보정본) */}
          <img 
            src={AFTER_IMG} 
            alt="After High Detail" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-emerald-500/80 backdrop-blur-md text-white font-mono text-[9px] font-bold z-10">
            AFTER
          </div>

          {/* 클립 레이어: Before (보정 전) */}
          <div 
            className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-white shadow-[0_0_15px_rgba(255,255,255,0.7)]"
            style={{ width: `${sliderPos}%` }}
          >
            <div className="relative w-[400px] h-[215px]">
              <img 
                src={BEFORE_IMG} 
                alt="Before Original" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 px-2 py-0.5 rounded-md bg-black/80 backdrop-blur-md text-slate-300 font-mono text-[9px] font-bold z-10">
                BEFORE
              </div>
            </div>
          </div>

          {/* 중앙 쉐브론 서클 핸들 */}
          <div 
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white text-black shadow-[0_0_12px_rgba(0,0,0,0.6)] flex items-center justify-center z-20 pointer-events-none"
            style={{ left: `${sliderPos}%` }}
          >
            <Split className="w-4 h-4 text-black rotate-90" />
          </div>

          {/* 투명 조작 인풋 슬라이더 */}
          <input 
            type="range"
            min={5}
            max={95}
            value={sliderPos}
            onChange={(e) => setSliderPos(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
          />
        </div>

        {/* 안내 힌트 문구 */}
        <div className="mt-2 text-slate-400 font-mono text-[9px] flex items-center gap-1.5">
          <Sliders className="w-3 h-3 text-emerald-400" />
          <span>마우스 커서를 좌우로 드래그하여 전후 차이를 실시간 대조하세요</span>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              중앙 0px 쉐브론 서클 핸들 기반 1:1 오차 없는 실시간 커튼 분할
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
 * [STEP 03] ComparePixelDiffViewer
 * - 텍스트: RGBA 델타 차이값 계산 및 픽셀 히트맵 하이라이트
 * - 시각화: 변경된 픽셀(피부톤, 잔머리, 디테일)을 발광 네온 히트맵으로 오버레이
 */
export const ComparePixelDiffViewer: React.FC = () => {
  const [sensitivity, setSensitivity] = useState<number>(6);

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
            RGBA DELTA ANALYZER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          DIFF ACCURACY: 99.9%
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 히트맵 디프 분석 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[380px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black shadow-2xl p-2.5 flex flex-col justify-between">
          
          {/* 상단 컨트롤 바 */}
          <div className="flex items-center justify-between bg-black/60 px-3 py-1.5 rounded-lg border border-white/10 z-20">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[9px] text-rose-300 font-bold">감도 임계값:</span>
              <input 
                type="range"
                min={1}
                max={10}
                value={sensitivity}
                onChange={(e) => setSensitivity(Number(e.target.value))}
                className="w-24 h-1.5 bg-rose-950 rounded appearance-none cursor-pointer accent-rose-400"
              />
              <span className="font-mono text-[9px] text-white font-bold">{sensitivity}x</span>
            </div>
            <div className="px-2 py-0.5 rounded bg-rose-500/30 border border-rose-400/50 text-rose-300 font-mono text-[9px] font-bold">
              ΔE: {(sensitivity * 0.42).toFixed(2)}
            </div>
          </div>

          {/* 중앙 히트맵 디프 캔버스 */}
          <div className="relative w-full h-[140px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            <img 
              src={AFTER_IMG} 
              alt="Model Base" 
              className="w-full h-full object-cover filter grayscale contrast-125 opacity-40"
            />
            {/* 네온 마젠타 히트맵 오버레이 */}
            <div 
              className="absolute inset-0 bg-gradient-to-tr from-rose-600/30 via-purple-600/40 to-transparent mix-blend-color-dodge pointer-events-none"
              style={{ opacity: 0.5 + sensitivity * 0.05 }}
            />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div 
                className="w-24 h-24 rounded-full border-2 border-rose-400/80 shadow-[0_0_20px_rgba(244,63,94,0.6)] animate-pulse"
                style={{ transform: `scale(${0.9 + sensitivity * 0.03})` }}
              />
            </div>
            <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/85 border border-rose-400/30 text-rose-300 font-mono text-[8px] font-bold">
              MODIFIED PIXELS: 14.8% DETECTED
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
              수학적 RGBA 델타 차이값 산출 및 변경 픽셀 히트맵 감지 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-rose-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>DIFF MAP</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] CompareSyncZoomViewer
 * - 텍스트: 최대 800% 픽셀 레벨 동기화 확대 및 시점 동기 팬
 * - 시각화: 800% 확대경 듀얼 뷰포트 (저해상도 블러 vs 고해상도 크리스털 픽셀 그리드)
 */
export const CompareSyncZoomViewer: React.FC = () => {
  const [zoomLevel, setZoomLevel] = useState<number>(400);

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
            SYNC ZOOM VIEWFINDER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          MAGNIFY: {zoomLevel}%
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 동기화 확대 듀얼 뷰 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/80 shadow-2xl p-2.5 flex flex-col justify-between">
          
          {/* 줌 레벨 스위처 */}
          <div className="flex items-center justify-between px-2 py-1 bg-black/60 rounded-lg border border-white/10">
            <span className="font-mono text-[9px] text-amber-300 font-bold">동기 확대 배율:</span>
            <div className="flex items-center gap-1.5">
              {[100, 200, 400, 800].map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setZoomLevel(lvl)}
                  className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold transition-all ${
                    zoomLevel === lvl 
                      ? 'bg-amber-400 text-black shadow-md' 
                      : 'bg-white/10 text-slate-300 hover:bg-white/20'
                  }`}
                >
                  {lvl}%
                </button>
              ))}
            </div>
          </div>

          {/* 듀얼 확대 캔버스 */}
          <div className="grid grid-cols-2 gap-2 flex-1 mt-2">
            {/* 좌: Before 줌 */}
            <div className="relative rounded-lg overflow-hidden border border-white/15 bg-slate-950 flex flex-col items-center justify-center">
              <div className="absolute top-1 left-1.5 z-10 px-1.5 py-0.2 rounded bg-black/80 text-[8px] font-mono text-slate-400">
                BEFORE (BLURRED)
              </div>
              <div 
                className="w-full h-full flex items-center justify-center overflow-hidden"
              >
                <img 
                  src={BEFORE_IMG} 
                  alt="Zoom Before" 
                  className="w-[180%] h-[180%] object-cover filter blur-[1px]"
                  style={{ transform: `scale(${zoomLevel / 200})` }}
                />
              </div>
              {/* 서브픽셀 그리드 오버레이 */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none" />
            </div>

            {/* 우: After 줌 */}
            <div className="relative rounded-lg overflow-hidden border border-amber-400/40 bg-slate-950 flex flex-col items-center justify-center">
              <div className="absolute top-1 left-1.5 z-10 px-1.5 py-0.2 rounded bg-amber-950/80 text-[8px] font-mono text-amber-300 font-bold">
                AFTER (SUBPIXEL SHARP)
              </div>
              <div 
                className="w-full h-full flex items-center justify-center overflow-hidden"
              >
                <img 
                  src={AFTER_IMG} 
                  alt="Zoom After" 
                  className="w-[180%] h-[180%] object-cover filter contrast-110"
                  style={{ transform: `scale(${zoomLevel / 200})` }}
                />
              </div>
              {/* 서브픽셀 그리드 오버레이 */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#fbbf2415_1px,transparent_1px),linear-gradient(to_bottom,#fbbf2415_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none" />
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
              최대 800% 동기화 확대 가동 (1픽셀 단위 미세 디테일 1:1 대조)
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-amber-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>SYNC LOCKED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] CompareInstantExportViewer
 * - 텍스트: Before/After 대조 스플릿 샷 단일 이미지 캡처 저장
 * - 시각화: 완성된 비포애프터 콤보 카드 사출 및 다운로드 액션
 */
export const CompareInstantExportViewer: React.FC = () => {
  const [downloaded, setDownloaded] = useState<boolean>(false);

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
            SPLIT-SHOT EXPORTER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono text-[10px] font-black tracking-wide">
          RESOLUTION: 3840x2160
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 스플릿 샷 완성본 내보내기 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[390px] p-3 rounded-2xl bg-black/80 border border-sky-500/30 shadow-2xl backdrop-blur-md flex flex-col items-center">
          
          {/* 비교 스플릿 완성본 썸네일 */}
          <div className="relative w-full h-[140px] rounded-xl overflow-hidden border border-white/20 shadow-lg flex">
            {/* 좌: Before */}
            <div className="relative w-1/2 h-full overflow-hidden border-r border-white">
              <img 
                src={BEFORE_IMG} 
                alt="Export Left" 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/80 text-white font-mono text-[8px] font-bold">
                BEFORE
              </div>
            </div>
            {/* 우: After */}
            <div className="relative w-1/2 h-full overflow-hidden">
              <img 
                src={AFTER_IMG} 
                alt="Export Right" 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-sky-500 text-black font-mono text-[8px] font-black">
                AFTER
              </div>
            </div>
          </div>

          {/* 사출 액션 컨트롤 버튼 */}
          <div className="w-full mt-3 flex items-center gap-2">
            <button
              onClick={() => setDownloaded(true)}
              className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-mono text-[11px] font-bold shadow-lg hover:from-sky-400 hover:to-blue-500 transition-all flex items-center justify-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{downloaded ? '비교샷 다운로드 완료' : '대조 스플릿 샷 PNG 저장'}</span>
            </button>
            <button 
              className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-slate-200 font-mono text-[11px] font-semibold transition-all flex items-center gap-1"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>복사</span>
            </button>
          </div>

        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-sky-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              Before/After 대조 스플릿 샷 4K 단일 이미지 사출 준비 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-sky-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>EXPORT READY</span>
          </div>
        </div>
      </div>
    </div>
  );
};
