import React, { useState } from "react";
import { Check, Copy, Eye, Grid, Image as ImageIcon, Layers, Move, ShieldCheck, Sliders, Sparkles } from "lucide-react";

interface WatermarkImageShowcaseStageProps {
  onStartProcess?: () => void;
}

type AnchorPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "center-left"
  | "center"
  | "center-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export function WatermarkImageShowcaseStage({ onStartProcess }: WatermarkImageShowcaseStageProps) {
  const [position, setPosition] = useState<AnchorPosition>("bottom-right");
  const [opacity, setOpacity] = useState(70);
  const [scale, setScale] = useState(24);
  const [blendMode, setBlendMode] = useState<"normal" | "screen" | "overlay">("normal");

  const getPositionClasses = () => {
    switch (position) {
      case "top-left":
        return "top-4 left-4";
      case "top-center":
        return "top-4 left-1/2 -translate-x-1/2";
      case "top-right":
        return "top-4 right-4";
      case "center-left":
        return "top-1/2 left-4 -translate-y-1/2";
      case "center":
        return "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2";
      case "center-right":
        return "top-1/2 right-4 -translate-y-1/2";
      case "bottom-left":
        return "bottom-4 left-4";
      case "bottom-center":
        return "bottom-4 left-1/2 -translate-x-1/2";
      case "bottom-right":
      default:
        return "bottom-4 right-4";
    }
  };

  return (
    <div className="w-full bg-slate-950 rounded-2xl border border-slate-800/80 text-white overflow-hidden shadow-2xl">
      {/* 1. Top Header Toolbar */}
      <div className="p-4 sm:p-5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4 bg-slate-900/60">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
            <ImageIcon className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider">
                IMAGE WATERMARK SUITE · 1:1 REAL-TIME VISUAL PROOF
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                9-ANCHOR PRECISION
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-100">
              고화질 원본 사진 위 9개 앵커 포인트 저작권 로고 인장 정밀 날인
            </h3>
          </div>
        </div>

        {/* Quick Position Presets */}
        <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setPosition("bottom-right")}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
              position === "bottom-right" ? "bg-[#FF4200] text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            우측 하단 (표준)
          </button>
          <button
            type="button"
            onClick={() => setPosition("center")}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
              position === "center" ? "bg-[#FF4200] text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            중앙 보호
          </button>
          <button
            type="button"
            onClick={() => setPosition("top-left")}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
              position === "top-left" ? "bg-[#FF4200] text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            좌측 상단
          </button>
        </div>
      </div>

      {/* 2. Main Studio Canvas & Interactive Panel */}
      <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Interactive Viewport (8 Cols) */}
        <div className="lg:col-span-8 space-y-3">
          <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl group select-none">
            {/* Base Professional Landscape Photo */}
            <img
              src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=80"
              alt="High-Res Landscape Master"
              className="w-full h-full object-cover brightness-90 contrast-105 transition-transform duration-700 group-hover:scale-[1.02]"
            />

            {/* Subtle Vignette Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none" />

            {/* 9-Anchor Alignment Guide Grid (Subtle overlay) */}
            <div className="absolute inset-4 sm:inset-6 grid grid-cols-3 grid-rows-3 pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="border border-dashed border-white/40 flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
                </div>
              ))}
            </div>

            {/* Live Interactive Watermark Emblem Stamp */}
            <div
              className={`absolute transition-all duration-300 pointer-events-none flex items-center gap-2.5 p-2 rounded-xl backdrop-blur-md border border-white/30 shadow-2xl ${getPositionClasses()}`}
              style={{
                opacity: opacity / 100,
                transform: `scale(${scale / 24}) ${position === "center" ? "translate(-50%, -50%)" : position === "top-center" || position === "bottom-center" ? "translateX(-50%)" : position === "center-left" || position === "center-right" ? "translateY(-50%)" : ""}`,
                transformOrigin: position.includes("left") ? "left" : position.includes("right") ? "right" : "center",
                mixBlendMode: blendMode,
                backgroundColor: "rgba(15, 23, 42, 0.65)",
              }}
            >
              {/* Logo Emblem Icon */}
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF5500] to-[#E03A00] flex items-center justify-center text-white shrink-0 shadow-md">
                <svg viewBox="0 0 100 100" className="w-5 h-5 drop-shadow" fill="none">
                  <path d="M30 25L70 50L30 75V25Z" fill="#FFFFFF" />
                  <circle cx="70" cy="28" r="9" fill="#10B981" />
                </svg>
              </div>

              {/* Brand Copyright Typography */}
              <div className="text-left pr-1 leading-tight">
                <div className="text-xs font-extrabold text-white tracking-wider flex items-center gap-1.5">
                  <span>SNAP CUT</span>
                  <span className="text-[9px] font-mono font-bold text-orange-400 bg-orange-500/20 px-1 rounded">
                    OFFICIAL
                  </span>
                </div>
                <div className="text-[9px] font-mono text-slate-300">
                  © 2026 ALL RIGHTS RESERVED
                </div>
              </div>
            </div>

            {/* Resolution Telemetry Badge */}
            <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-700/80 text-[10px] font-mono text-slate-300 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>4K UHD MASTER (3840 × 2160)</span>
            </div>
          </div>
        </div>

        {/* Right Controls & Real-Time Matrix (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-4">
            <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-orange-400" />
              실시간 날인 파라미터 제어
            </span>

            {/* 1. 3x3 Position Grid Selector */}
            <div>
              <span className="text-[11px] text-slate-400 block mb-1.5">날인 위치 (9-Anchor Grid)</span>
              <div className="grid grid-cols-3 gap-1.5 p-1.5 bg-slate-950 rounded-xl border border-slate-800">
                {(
                  [
                    "top-left",
                    "top-center",
                    "top-right",
                    "center-left",
                    "center",
                    "center-right",
                    "bottom-left",
                    "bottom-center",
                    "bottom-right",
                  ] as AnchorPosition[]
                ).map((posKey) => (
                  <button
                    key={posKey}
                    type="button"
                    onClick={() => setPosition(posKey)}
                    className={`h-7 rounded-lg text-[10px] font-mono font-bold transition-all ${
                      position === posKey
                        ? "bg-[#FF4200] text-white shadow-md scale-105"
                        : "bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-white"
                    }`}
                  >
                    {posKey.replace("top-", "T-").replace("bottom-", "B-").replace("center-", "C-").toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Opacity Slider */}
            <div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">투명도 (Opacity)</span>
                <span className="font-mono font-bold text-orange-400">{opacity}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={100}
                value={opacity}
                onChange={(e) => setOpacity(Number(e.target.value))}
                className="w-full mt-1 accent-[#FF4200]"
              />
            </div>

            {/* 3. Scale Slider */}
            <div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">워터마크 크기 (Scale)</span>
                <span className="font-mono font-bold text-emerald-400">{scale}%</span>
              </div>
              <input
                type="range"
                min={12}
                max={48}
                value={scale}
                onChange={(e) => setScale(Number(e.target.value))}
                className="w-full mt-1 accent-emerald-500"
              />
            </div>

            {/* 4. Blend Mode */}
            <div>
              <span className="text-[11px] text-slate-400 block mb-1.5">합성 모드 (Blend Mode)</span>
              <div className="flex gap-1.5">
                {(["normal", "screen", "overlay"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setBlendMode(mode)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-mono font-bold capitalize transition-all ${
                      blendMode === mode
                        ? "bg-slate-700 text-white border border-slate-500"
                        : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Bottom Telemetry */}
      <div className="px-5 py-3 bg-slate-900/90 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-slate-400">
        <div className="flex items-center gap-2 text-emerald-400">
          <ShieldCheck className="w-4 h-4" />
          <span>HTTPS 서버 Sharp 합성 · 약 1시간 보관 후 자동 삭제</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-slate-500">·</span>
          <span>투명 배경 PNG 로고 · 5가지 위치 · 투명도·크기 조절 지원</span>
          <span className="text-slate-500">·</span>
          <span className="text-orange-400 font-bold">다중 파일 일괄 날인 지원</span>
        </div>
      </div>
    </div>
  );
}
