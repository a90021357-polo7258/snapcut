import React, { useState } from "react";
import { Check, Copy, FileText, Grid, Layers, Lock, ShieldCheck, Sliders, Sparkles, Type } from "lucide-react";

interface WatermarkTextShowcaseStageProps {
  onStartProcess?: () => void;
}

export function WatermarkTextShowcaseStage({ onStartProcess }: WatermarkTextShowcaseStageProps) {
  const [text, setText] = useState("CONFIDENTIAL · SNAP CUT © 2026");
  const [layoutMode, setLayoutMode] = useState<"tiled" | "center">("tiled");
  const [opacity, setOpacity] = useState(35);
  const [fontSize, setFontSize] = useState(22);
  const [color, setColor] = useState("#FFFFFF");

  const PRESETS = [
    { label: "대외비 보안", text: "CONFIDENTIAL · TOP SECRET" },
    { label: "샘플 전용", text: "SAMPLE ONLY · NOT FOR SALE" },
    { label: "저작권 각인", text: "COPYRIGHT © 2026 SNAP CUT" },
    { label: "불법도용 방지", text: "DO NOT DUPLICATE · WATERMARK" },
  ];

  return (
    <div className="w-full bg-slate-950 rounded-2xl border border-slate-800/80 text-white overflow-hidden shadow-2xl">
      {/* 1. Header Toolbar */}
      <div className="p-4 sm:p-5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4 bg-slate-900/60">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-white shadow-lg shadow-amber-500/20">
            <Type className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
                TEXT WATERMARK SUITE · 1:1 REAL-TIME VISUAL PROOF
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                -45° DIAGONAL TILED
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-100">
              대각선 사선 기울임 & 전면 타일 반복 패턴 불법 복제 방지 각인
            </h3>
          </div>
        </div>

        {/* Layout Switcher */}
        <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setLayoutMode("tiled")}
            className={`px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              layoutMode === "tiled" ? "bg-[#FF4200] text-white shadow-sm" : "text-slate-400 hover:text-white"
            }`}
          >
            <Grid className="w-3.5 h-3.5" />
            <span>전면 사선 타일 반복</span>
          </button>
          <button
            type="button"
            onClick={() => setLayoutMode("center")}
            className={`px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              layoutMode === "center" ? "bg-[#FF4200] text-white shadow-sm" : "text-slate-400 hover:text-white"
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>단일 중앙 날인</span>
          </button>
        </div>
      </div>

      {/* 2. Main Studio Stage */}
      <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Live Viewport (8 Cols) */}
        <div className="lg:col-span-8 space-y-3">
          <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl group select-none">
            {/* Base Protected Document/Artwork Canvas */}
            <img
              src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1400&q=80"
              alt="Protected High-Value Document Master"
              className="w-full h-full object-cover brightness-75 contrast-110"
            />

            {/* Live Tiled Text Watermark Grid (-45° Pattern) */}
            {layoutMode === "tiled" ? (
              <div
                className="absolute inset-[-50%] pointer-events-none flex flex-wrap content-center justify-center gap-14 sm:gap-20 transition-all duration-300"
                style={{
                  transform: "rotate(-32deg)",
                  opacity: opacity / 100,
                  color: color,
                }}
              >
                {Array.from({ length: 48 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="font-extrabold tracking-widest uppercase font-mono select-none drop-shadow-md flex items-center gap-4 whitespace-nowrap"
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    <span>{text}</span>
                    <span className="opacity-40">·</span>
                  </div>
                ))}
              </div>
            ) : (
              /* Single Center Watermark */
              <div
                className="absolute inset-0 pointer-events-none flex items-center justify-center p-6 text-center transition-all duration-300"
                style={{
                  opacity: opacity / 100,
                  color: color,
                }}
              >
                <div
                  className="px-6 py-4 rounded-2xl border-2 border-dashed border-white/60 bg-black/40 backdrop-blur-sm font-extrabold font-mono tracking-wider drop-shadow-2xl"
                  style={{ fontSize: `${fontSize * 1.6}px` }}
                >
                  {text}
                </div>
              </div>
            )}

            {/* Live Inspection Badge */}
            <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-700/80 text-[10px] font-mono text-slate-300 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              <span>ANTI-PIRACY SHIELD · ACTIVE</span>
            </div>
          </div>
        </div>

        {/* Right Controls (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-4">
            <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-orange-400" />
              워터마크 텍스트 & 스타일
            </span>

            {/* Quick Presets */}
            <div>
              <span className="text-[11px] text-slate-400 block mb-1.5">추천 프리셋 문구</span>
              <div className="grid grid-cols-2 gap-1.5">
                {PRESETS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => setText(p.text)}
                    className="p-2 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-[10px] font-semibold text-slate-300 text-left transition-colors truncate"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Text Input */}
            <div>
              <label htmlFor="stage-watermark-text" className="text-[11px] text-slate-400 block mb-1">
                각인할 문구 (Custom Text)
              </label>
              <input
                id="stage-watermark-text"
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white font-mono focus:border-orange-500 outline-none"
              />
            </div>

            {/* Opacity Slider */}
            <div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">투명도 (Opacity)</span>
                <span className="font-mono font-bold text-orange-400">{opacity}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={90}
                value={opacity}
                onChange={(e) => setOpacity(Number(e.target.value))}
                className="w-full mt-1 accent-[#FF4200]"
              />
            </div>

            {/* Font Size Slider */}
            <div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">글꼴 크기 (Font Size)</span>
                <span className="font-mono font-bold text-amber-400">{fontSize}px</span>
              </div>
              <input
                type="range"
                min={14}
                max={36}
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="w-full mt-1 accent-amber-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 3. Bottom Telemetry Bar */}
      <div className="px-5 py-3 bg-slate-900/90 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-slate-400">
        <div className="flex items-center gap-2 text-emerald-400">
          <ShieldCheck className="w-4 h-4" />
          <span>HTTPS 암호화 전송 · 약 1시간 후 자동 삭제</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-slate-500">·</span>
          <span>TrueType/OpenType 안티에일리어싱 벡터 렌더링</span>
          <span className="text-slate-500">·</span>
          <span className="text-orange-400 font-bold">무단 스크린샷 방어</span>
        </div>
      </div>
    </div>
  );
}
