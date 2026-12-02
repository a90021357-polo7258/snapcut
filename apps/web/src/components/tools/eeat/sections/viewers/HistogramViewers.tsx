// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/HistogramViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR histogram
// Injected by: Antigravity 256-Bin RGBA & Luminance Waveform Histogram Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  Activity, 
  Sliders, 
  Download, 
  CheckCircle2, 
  ShieldCheck, 
  Zap, 
  AlertTriangle,
  Sun,
  Moon,
  Copy,
  Layers
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const SAMPLE_HISTO_IMG = 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80';

/**
 * [STEP 01] HistogramPixelScanViewer
 * - 텍스트: RGBA 32비트 픽셀 스트림 버퍼 추출
 * - 시각화: 4K 820만 픽셀 버퍼 마운트 & WebGPU 셰이더 스캔라인 스트리밍
 */
export const HistogramPixelScanViewer: React.FC = () => {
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
            32-BIT FLOAT PIXEL BUFFER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          8,294,400 PIXELS
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 픽셀 스캔라인 레이저 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10">
            <img src={SAMPLE_HISTO_IMG} alt="Scan" className="w-full h-full object-cover brightness-95" />
            
            {/* 스위핑 스캔라인 */}
            <motion.div
              animate={{ top: ['0%', '100%', '0%'] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-indigo-400 to-transparent shadow-[0_0_12px_#818cf8]"
            />

            {/* 픽셀 스트림 버퍼 오버레이 HUD */}
            <div className="absolute bottom-2 left-2 right-2 p-2 rounded-lg bg-black/80 backdrop-blur-md border border-white/10 font-mono text-[8px] flex items-center justify-between">
              <span className="text-slate-300">RGBA 4-Channel Interleaved:</span>
              <span className="text-indigo-300 font-bold">R: 8b · G: 8b · B: 8b · A: 8b</span>
            </div>
          </div>

          <div className="mt-2 px-2 py-1 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">Channel Sample Bus:</span>
            <span className="text-emerald-400 font-bold">Direct Pixel Buffer Analysis</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">PIXEL COUNT</span>
          <span className="font-mono text-xs font-bold text-white">3840 × 2160 (4K)</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">COLOR DEPTH</span>
          <span className="font-mono text-xs font-bold text-indigo-400">32-BIT TRUECOLOR</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">SCAN LATENCY</span>
          <span className="font-mono text-xs font-bold text-emerald-400">0.005 SEC</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] HistogramChannelBinViewer
 * - 텍스트: R·G·B 및 Luminance 256-Bin 카운팅
 * - 시각화: 256-Bin 4채널 멀티 컬러 곡선 그래프 (Red, Green, Blue, Luma)
 */
export const HistogramChannelBinViewer: React.FC = () => {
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
            256-BIN MULTI-CHANNEL CURVES
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          RGB + LUMA WAVEFORM
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 4색 히스토그램 웨이브폼 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          {/* 채널 범례 토글 바 */}
          <div className="flex items-center justify-between px-2 py-1 rounded-xl bg-slate-900 border border-white/10 font-mono text-[8px]">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 text-red-400 font-bold">
                <span className="w-2 h-2 rounded-full bg-red-500" /> R-Channel
              </span>
              <span className="flex items-center gap-1 text-emerald-400 font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-500" /> G-Channel
              </span>
              <span className="flex items-center gap-1 text-blue-400 font-bold">
                <span className="w-2 h-2 rounded-full bg-blue-500" /> B-Channel
              </span>
              <span className="flex items-center gap-1 text-white font-bold">
                <span className="w-2 h-2 rounded-full bg-white" /> Luma (Y)
              </span>
            </div>
            <span className="text-cyan-300 font-bold">0 ~ 255 BINS</span>
          </div>

          {/* 실시간 256-Bin 멀티커브 시각화 캔버스 (SVG 파형) */}
          <div className="relative flex-1 my-1.5 rounded-xl bg-slate-950 border border-white/10 overflow-hidden flex items-end px-2 pb-1">
            {/* 그리드 라인 */}
            <div className="absolute inset-0 grid grid-cols-4 grid-rows-3 border border-white/5 opacity-50 pointer-events-none" />

            {/* RGB + Luma 파형 시뮬레이션 SVG */}
            <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 256 100">
              {/* Luma 곡선 (반투명 화이트 채움) */}
              <path
                d="M 0,95 Q 40,90 70,60 T 130,25 T 190,55 T 256,98 L 256,100 L 0,100 Z"
                fill="rgba(255, 255, 255, 0.12)"
              />
              {/* Red 채널 곡선 */}
              <path
                d="M 0,98 Q 50,85 85,45 T 140,20 T 200,65 T 256,95"
                fill="none"
                stroke="#ef4444"
                strokeWidth="1.8"
                opacity="0.85"
              />
              {/* Green 채널 곡선 */}
              <path
                d="M 0,96 Q 45,88 80,55 T 135,30 T 195,60 T 256,97"
                fill="none"
                stroke="#10b981"
                strokeWidth="1.8"
                opacity="0.85"
              />
              {/* Blue 채널 곡선 */}
              <path
                d="M 0,92 Q 40,75 75,50 T 125,40 T 185,50 T 256,90"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="1.8"
                opacity="0.85"
              />
            </svg>

            {/* 하단 0, 64, 128, 192, 255 눈금 라벨 */}
            <div className="absolute bottom-0 inset-x-2 flex justify-between font-mono text-[7px] text-slate-500 pointer-events-none">
              <span>0 (Shadow)</span>
              <span>64</span>
              <span>128 (Mid)</span>
              <span>192</span>
              <span>255 (Highlight)</span>
            </div>
          </div>

          <div className="px-2 py-1 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">Sampling Rate:</span>
            <span className="text-cyan-400 font-bold">Full-Frame Pixel Sampling</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">BIN RESOLUTION</span>
          <span className="font-mono text-xs font-bold text-white">256 BINS / CHANNEL</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">CHANNELS</span>
          <span className="font-mono text-xs font-bold text-cyan-400">R · G · B · Y (4-CH)</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">REFRESH RATE</span>
          <span className="font-mono text-xs font-bold text-emerald-400">SMOOTH PREVIEW</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] HistogramClippingAlertViewer
 * - 텍스트: 암부 섀도우 및 명부 하이라이트 손실 감지
 * - 시각화: Bin 0 암부 언더익스포저(파란색) & Bin 255 명부 블로운(빨간색) 클리핑 경고 HUD
 */
export const HistogramClippingAlertViewer: React.FC = () => {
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
            SHADOW & HIGHLIGHT CLIPPING MONITOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          ZEBRA HIGHLIGHTS ACTIVE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 클리핑 오버레이 뷰 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10">
            <img src={SAMPLE_HISTO_IMG} alt="Clipping" className="w-full h-full object-cover" />

            {/* 암부 클리핑 시각화 (청색 틴트 영역) */}
            <div className="absolute bottom-2 left-3 px-2 py-1 rounded-lg bg-blue-900/90 border border-blue-400 text-blue-200 font-mono text-[8px] flex items-center gap-1 shadow-lg">
              <Moon className="w-3 h-3 text-blue-400" />
              <span>SHADOW CRUSH (Bin 0): 0.4%</span>
            </div>

            {/* 명부 클리핑 시각화 (적색 틴트 영역) */}
            <div className="absolute top-2 right-3 px-2 py-1 rounded-lg bg-red-900/90 border border-red-400 text-red-200 font-mono text-[8px] flex items-center gap-1 shadow-lg">
              <Sun className="w-3 h-3 text-red-400" />
              <span>HIGHLIGHT BLOWN (Bin 255): 1.2%</span>
            </div>
          </div>

          {/* 클리핑 진단 분석 덱 */}
          <div className="mt-2 p-1.5 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="flex items-center gap-1 text-slate-300">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
              <span>디테일 손실 위험 영역: <strong className="text-white">1.6% 미만 (안전 수준)</strong></span>
            </span>
            <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
              TONE RECOVERABLE
            </span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">BLACK CLIPPING</span>
          <span className="font-mono text-xs font-bold text-blue-400">0.4% CRUSHED</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">WHITE CLIPPING</span>
          <span className="font-mono text-xs font-bold text-red-400">1.2% BLOWN</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">ZEBRA PATTERN</span>
          <span className="font-mono text-xs font-bold text-emerald-400">NON-DESTRUCTIVE PREVIEW</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] HistogramDynamicRangeViewer
 * - 텍스트: 다이내믹 레인지(DR) 및 대비 지표 리포트
 * - 시각화: 13.8 EV Stop 다이내믹 레인지 측정 게이지 & Zone V 18% 그레이 밸런스 리포트
 */
export const HistogramDynamicRangeViewer: React.FC = () => {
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
            DYNAMIC RANGE & EXPOSURE METRICS
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          13.8 EV STOPS
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 다이내믹 레인지 게이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          {/* DR 게이지 바 */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between font-mono text-[9px] text-slate-300">
              <span className="text-white font-bold">Dynamic Range Capacity</span>
              <span className="text-emerald-400 font-bold">13.8 / 14.2 EV Max</span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-slate-900 border border-white/10 overflow-hidden p-0.5">
              <div className="h-full rounded-full bg-gradient-to-r from-blue-500 via-emerald-400 to-amber-400 w-[94%]" />
            </div>
            <div className="flex justify-between font-mono text-[7px] text-slate-400">
              <span>0 EV (Deep Shadow)</span>
              <span>Zone V (18% Mid)</span>
              <span>14+ EV (Highlight)</span>
            </div>
          </div>

          {/* 4분할 계측 수치 그리드 */}
          <div className="grid grid-cols-2 gap-2 my-1 font-mono text-[8px]">
            <div className="p-2 rounded-xl bg-slate-900/90 border border-white/10 flex justify-between items-center">
              <span className="text-slate-400">명암비 (Contrast):</span>
              <span className="text-white font-bold">1 : 2,480</span>
            </div>
            <div className="p-2 rounded-xl bg-slate-900/90 border border-white/10 flex justify-between items-center">
              <span className="text-slate-400">미드톤 밸런스:</span>
              <span className="text-emerald-400 font-bold">18.4% (Optimum)</span>
            </div>
            <div className="p-2 rounded-xl bg-slate-900/90 border border-white/10 flex justify-between items-center">
              <span className="text-slate-400">평균 휘도 (Luma):</span>
              <span className="text-white font-bold">114 / 255</span>
            </div>
            <div className="p-2 rounded-xl bg-slate-900/90 border border-white/10 flex justify-between items-center">
              <span className="text-slate-400">색역 커버리지:</span>
              <span className="text-cyan-400 font-bold">98.6% DCI-P3</span>
            </div>
          </div>

          <div className="px-2 py-1 rounded-lg bg-slate-950 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">Tone Compression Risk:</span>
            <span className="text-emerald-400 font-bold">Ultra-Low (Gradation Preserved)</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">EV LATITUDE</span>
          <span className="font-mono text-xs font-bold text-emerald-400">13.8 STOPS</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">MIDTONE ZERO</span>
          <span className="font-mono text-xs font-bold text-white">ZONE V LOCKED</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">COLOR GAMUT</span>
          <span className="font-mono text-xs font-bold text-cyan-400">DCI-P3 WIDE</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] HistogramInstantExportViewer
 * - 텍스트: 인터랙티브 SVG 차트 및 데이터 익스포트
 * - 시각화: 완성된 히스토그램 차트 카드, SVG 다운로드, JSON 데이터 사출 HUD
 */
export const HistogramInstantExportViewer: React.FC = () => {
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
            HISTOGRAM EXPORT HUB
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          VECTOR SVG & RAW JSON
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 다운로드 및 데이터 사출 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          {/* 완료 인포 헤더 */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <span>256-Bin 채널 히스토그램 분석 완료</span>
                <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[8px] font-bold">
                  PRO LEVEL
                </span>
              </div>
              <p className="font-mono text-[9px] text-slate-400">
                샘플링: <span className="text-white font-bold">원본 분석</span> · 클리핑 진단: <span className="text-emerald-400 font-bold">이상 없음</span>
              </p>
            </div>
          </div>

          {/* 사출 포맷 선택 그리드 */}
          <div className="grid grid-cols-3 gap-2 p-1.5 rounded-xl bg-slate-900 border border-white/10 font-mono text-[8px] text-center">
            <div className="p-1 rounded bg-black/40 border border-white/5">
              <span className="text-slate-400 block">W3C 벡터 차트</span>
              <span className="text-emerald-400 font-bold">SVG FORMAT</span>
            </div>
            <div className="p-1 rounded bg-black/40 border border-white/5">
              <span className="text-slate-400 block">256-Bin 원시 데이터</span>
              <span className="text-cyan-400 font-bold">JSON ARRAY</span>
            </div>
            <div className="p-1 rounded bg-black/40 border border-white/5">
              <span className="text-slate-400 block">초고해상도 래스터</span>
              <span className="text-indigo-400 font-bold">4K PNG CARD</span>
            </div>
          </div>

          {/* 사출 조작 버튼군 */}
          <div className="flex items-center gap-2">
            <button className="flex-1 py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-mono text-xs font-black flex items-center justify-center gap-1.5 transition-colors shadow-lg shadow-emerald-500/20">
              <Download className="w-3.5 h-3.5" />
              <span>SVG 벡터 차트 다운로드</span>
            </button>
            <button className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-mono text-[10px] font-bold border border-white/10 flex items-center gap-1 transition-colors">
              <Copy className="w-3.5 h-3.5 text-cyan-400" />
              <span>JSON 복사</span>
            </button>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">EXPORT FORMATS</span>
          <span className="font-mono text-xs font-bold text-white">SVG / JSON / PNG</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">VECTOR FIDELITY</span>
          <span className="font-mono text-xs font-bold text-emerald-400">VECTOR SCALABLE</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">HTTPS · 1H DELETE</span>
          <span className="font-mono text-xs font-bold text-cyan-400">SERVER COMPUTED</span>
        </div>
      </div>
    </div>
  );
};
