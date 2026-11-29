// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/ChartMakerViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR chart-maker
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  LineChart, 
  PieChart, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Palette, 
  Maximize2,
  Zap,
  TrendingUp,
  Image as ImageIcon
} from 'lucide-react';
import { SnapCutArchiveMotionBackground } from './SnapCutArchiveMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] ChartMakerViewer0: CSV 시계열 데이터 인메모리 로드 (DATA PARSE)
 */
export const ChartMakerViewer0: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#06080d] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutArchiveMotionBackground mode="spreadsheet" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <TrendingUp className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            CSV SERIES PARSER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          12 MONTHS (3 SERIES)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE: ANNUAL_FINANCIALS_2026.CSV</span>
              <span className="text-emerald-400 font-bold">12 PERIODS LOADED</span>
            </div>

            {/* 시계열 데이터 프리뷰 */}
            <div className="bg-black/60 rounded-lg p-2 border border-white/10 font-mono text-[9px] space-y-1 text-white/70 overflow-hidden">
              <div className="text-emerald-400 font-bold border-b border-white/10 pb-1 flex justify-between">
                <span>[HEADER] month, revenue, expenses, net_profit</span>
                <span className="text-white/40">NUMERIC PARSED</span>
              </div>
              <div className="flex justify-between text-white/80">
                <span>Jan-26</span>
                <span>$22,400</span>
                <span>$14,200</span>
                <span className="text-emerald-400 font-bold">+$8,200</span>
              </div>
              <div className="flex justify-between text-white/80">
                <span>Feb-26</span>
                <span>$28,600</span>
                <span>$16,100</span>
                <span className="text-emerald-400 font-bold">+$12,500</span>
              </div>
              <div className="flex justify-between text-white/80">
                <span>Mar-26</span>
                <span>$34,200</span>
                <span>$18,400</span>
                <span className="text-emerald-400 font-bold">+$15,800</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>SERIES DIMENSIONS: 12 × 4</span>
              <span className="text-emerald-400 font-bold">READY TO VISUALIZE</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">PARSER: SERVER READY</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> SERIES INGESTED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <BarChart3 className="w-3.5 h-3.5 text-emerald-400" />
          <span>AXIS DETECTED:</span>
          <span className="text-emerald-400 font-bold">X: Month · Y: Amount ($)</span>
        </div>
        <div className="text-[11px] font-mono text-emerald-400 font-bold">
          READY FOR CHART
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] ChartMakerViewer1: 4대 차트 유형 선택 (CHART TYPE)
 */
export const ChartMakerViewer1: React.FC<ViewerProps> = () => {
  const [chartType, setChartType] = useState<'bar' | 'line' | 'area' | 'donut'>('bar');

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#06080d] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutArchiveMotionBackground mode="spreadsheet" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <BarChart3 className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            CHART TYPE ARCHETYPES
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide uppercase">
          {chartType} CHART ENGINE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-2.5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SELECT VISUAL ARCHETYPE</span>
              <span className="text-emerald-400 font-bold uppercase">{chartType} MODE</span>
            </div>

            {/* 4대 차트 유형 선택 버튼 그리드 */}
            <div className="grid grid-cols-4 gap-1.5">
              <button
                onClick={() => setChartType('bar')}
                className={`p-1.5 rounded-lg border text-center flex flex-col items-center justify-center gap-1 transition-all ${
                  chartType === 'bar'
                    ? 'border-emerald-500 bg-emerald-500/20 text-emerald-300'
                    : 'border-white/10 bg-black/40 text-white/60 hover:border-white/20'
                }`}
              >
                <div className="h-4 flex items-end gap-[1px]">
                  <span className="w-1 h-2 bg-emerald-400 rounded-sm" />
                  <span className="w-1 h-4 bg-emerald-400 rounded-sm" />
                  <span className="w-1 h-3 bg-emerald-400 rounded-sm" />
                </div>
                <span className="font-mono text-[8px] font-bold">BAR</span>
              </button>

              <button
                onClick={() => setChartType('line')}
                className={`p-1.5 rounded-lg border text-center flex flex-col items-center justify-center gap-1 transition-all ${
                  chartType === 'line'
                    ? 'border-emerald-500 bg-emerald-500/20 text-emerald-300'
                    : 'border-white/10 bg-black/40 text-white/60 hover:border-white/20'
                }`}
              >
                <div className="h-4 w-6 flex items-center justify-center">
                  <svg className="w-full h-full" viewBox="0 0 24 16">
                    <path d="M 2 12 L 8 4 L 14 9 L 22 2" fill="none" stroke="#10b981" strokeWidth="2" />
                  </svg>
                </div>
                <span className="font-mono text-[8px] font-bold">LINE</span>
              </button>

              <button
                onClick={() => setChartType('area')}
                className={`p-1.5 rounded-lg border text-center flex flex-col items-center justify-center gap-1 transition-all ${
                  chartType === 'area'
                    ? 'border-emerald-500 bg-emerald-500/20 text-emerald-300'
                    : 'border-white/10 bg-black/40 text-white/60 hover:border-white/20'
                }`}
              >
                <div className="h-4 w-6 flex items-center justify-center">
                  <svg className="w-full h-full" viewBox="0 0 24 16">
                    <path d="M 2 14 L 8 6 L 14 10 L 22 4 L 22 14 Z" fill="rgba(16,185,129,0.4)" stroke="#10b981" strokeWidth="1.5" />
                  </svg>
                </div>
                <span className="font-mono text-[8px] font-bold">AREA</span>
              </button>

              <button
                onClick={() => setChartType('donut')}
                className={`p-1.5 rounded-lg border text-center flex flex-col items-center justify-center gap-1 transition-all ${
                  chartType === 'donut'
                    ? 'border-emerald-500 bg-emerald-500/20 text-emerald-300'
                    : 'border-white/10 bg-black/40 text-white/60 hover:border-white/20'
                }`}
              >
                <div className="h-4 w-4 rounded-full border-2 border-emerald-400 border-t-amber-400 flex items-center justify-center" />
                <span className="font-mono text-[8px] font-bold">DONUT</span>
              </button>
            </div>

            {/* 미니 렌더 미리보기 */}
            <div className="h-10 w-full bg-black/60 rounded border border-white/10 flex items-end justify-between px-3 pb-1 gap-1">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="flex-1 bg-emerald-400 rounded-t-sm"
                  style={{ height: `${20 + Math.sin(i * 0.5) * 40 + i * 2}%` }}
                />
              ))}
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">GEOMETRY: VECTOR 2D</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> TYPE SELECTED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <Palette className="w-3.5 h-3.5 text-emerald-400" />
          <span>SMOOTH INTERPOLATION:</span>
          <span className="text-emerald-400 font-bold">BEZIER CURVE</span>
        </div>
        <div className="text-[11px] font-mono text-emerald-400 font-bold">
          VECTOR ENGINE
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] ChartMakerViewer2: 60fps GPU 가속 Canvas2D 벡터 차트 렌더링 (CANVAS RENDER)
 */
export const ChartMakerViewer2: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#06080d] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutArchiveMotionBackground mode="spreadsheet" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Maximize2 className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            60FPS CANVAS2D RENDERER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          PEAK DETECTED (MAY $48.2k)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-2.5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">LIVE CANVAS GRAPH: 12 BARS</span>
              <span className="text-emerald-400 font-bold">2X RETINA PREVIEW</span>
            </div>

            {/* 정밀 벡터 바 차트 시각화 (피크 핀 포함) */}
            <div className="relative h-24 w-full bg-black/70 rounded-lg p-2 border border-white/10 flex items-end justify-between gap-1">
              {/* Y축 그리드 가이드라인 */}
              <div className="absolute inset-x-2 top-4 border-b border-white/10 border-dashed" />
              <div className="absolute inset-x-2 top-12 border-b border-white/10 border-dashed" />

              {Array.from({ length: 12 }).map((_, i) => {
                const isPeak = i === 4;
                const h = 25 + Math.sin(i * 0.6) * 35 + (isPeak ? 35 : 0);
                return (
                  <div key={i} className="flex-1 flex flex-col items-center justify-end h-full relative">
                    {isPeak && (
                      <div className="absolute -top-3 px-1 rounded bg-amber-400 text-black font-mono text-[7px] font-bold shadow-xs">
                        $48.2k
                      </div>
                    )}
                    <div
                      className={`w-full rounded-t-sm transition-all duration-300 ${
                        isPeak
                          ? 'bg-gradient-to-t from-emerald-500 to-amber-300 shadow-[0_0_8px_rgba(245,158,11,0.6)]'
                          : 'bg-emerald-400/80 hover:bg-emerald-300'
                      }`}
                      style={{ height: `${Math.min(95, h)}%` }}
                    />
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>HIGHEST PERFORMING: MONTH 05</span>
              <span className="text-emerald-400 font-bold">+28.4% SURGE</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SMOOTH RENDERING</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> RENDERED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
          <span>TOOLTIP TRACKING:</span>
          <span className="text-emerald-400 font-bold">SUB-PIXEL ACCURATE</span>
        </div>
        <div className="text-[11px] font-mono text-emerald-400 font-bold">
          SHARP VECTOR
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] ChartMakerViewer3: 3대 메트릭 요약 칩 & 테마 커스텀 (THEME & METRICS)
 */
export const ChartMakerViewer3: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#06080d] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutArchiveMotionBackground mode="spreadsheet" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Palette className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            METRICS & THEME DECK
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          SWISS DARK THEME
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-2.5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">3-KEY STATISTICAL CHIPS</span>
              <span className="text-emerald-400 font-bold">AUTOMATIC AGGREGATE</span>
            </div>

            {/* 3대 메트릭 요약 칩 */}
            <div className="grid grid-cols-3 gap-1.5 font-mono text-[9px]">
              <div className="p-2 rounded-lg bg-black/60 border border-emerald-500/30 flex flex-col gap-0.5">
                <span className="text-white/40 text-[8px]">TOTAL REVENUE</span>
                <span className="text-emerald-300 font-bold text-[12px]">$342,000</span>
                <span className="text-emerald-400 text-[7px]">+14.2% YoY</span>
              </div>
              <div className="p-2 rounded-lg bg-black/60 border border-white/10 flex flex-col gap-0.5">
                <span className="text-white/40 text-[8px]">MONTHLY AVG</span>
                <span className="text-white font-bold text-[12px]">$28,500</span>
                <span className="text-white/50 text-[7px]">σ = $6,200</span>
              </div>
              <div className="p-2 rounded-lg bg-black/60 border border-amber-500/30 flex flex-col gap-0.5">
                <span className="text-amber-400 text-[8px]">ALL-TIME PEAK</span>
                <span className="text-amber-300 font-bold text-[12px]">$48,200</span>
                <span className="text-amber-400 text-[7px]">MAY 2026</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>COLOR PALETTE: SWISS EMERALD</span>
              <span className="text-emerald-400 font-bold">HIGH CONTRAST</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">STYLE ENGINE: WCAG AAA</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> STATS BOUND
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>ASPECT RATIO:</span>
          <span className="text-emerald-400 font-bold">16:9 PRESENTATION READY</span>
        </div>
        <div className="text-[11px] font-mono text-emerald-400 font-bold">
          300 DPI
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] ChartMakerViewer4: 300 DPI 무손실 PNG & 벡터 SVG 사출 (GRAPHIC EXPORT)
 */
export const ChartMakerViewer4: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#06080d] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutArchiveMotionBackground mode="spreadsheet" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Download className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            CHART ASSET EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          4K PNG (1.8 MB) & SVG
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SAVED ASSET: 2026_FINANCIAL_CHART.PNG</span>
              <span className="text-emerald-400 font-bold">HIGH-RES 300 DPI</span>
            </div>

            {/* 완성된 차트 카드 */}
            <div className="p-2.5 rounded-lg bg-black/60 border border-emerald-500/30 flex items-center gap-3">
              <div className="w-14 h-14 rounded-lg bg-emerald-950/40 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <BarChart3 className="w-7 h-7" />
              </div>
              <div className="flex-1 font-mono text-[9px] space-y-1">
                <div className="text-white font-bold">2026_FINANCIAL_CHART.PNG</div>
                <div className="text-white/50">Resolution: 3840 × 2160 · 300 DPI · 16:9</div>
                <div className="text-emerald-400 flex items-center gap-1 font-bold">
                  <CheckCircle2 className="w-3 h-3" /> W3C VECTOR SVG INCLUDED
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>POWERPOINT / KEYNOTE COMPATIBLE</span>
              <span className="text-emerald-400 font-bold">READY TO DOWNLOAD</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">RENDER TIME: 0.03 SECONDS</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> READY TO DOWNLOAD
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <Download className="w-3.5 h-3.5 text-emerald-400" />
          <span>FORMAT:</span>
          <span className="text-emerald-400 font-bold">4K PNG & VECTOR SVG</span>
        </div>
        <div className="text-[11px] font-mono text-emerald-400 font-bold flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          <span>INSTANT EXPORT</span>
        </div>
      </div>
    </div>
  );
};

