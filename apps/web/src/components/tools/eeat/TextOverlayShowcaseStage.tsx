import React, { useState } from "react";
import { Check, Copy, Layers, Move, Sparkles, Type, Sliders, Palette } from "lucide-react";

interface TextOverlayShowcaseStageProps {
  onStartProcess?: () => void;
}

type PositionType = "top" | "center" | "bottom";

export function TextOverlayShowcaseStage({ onStartProcess }: TextOverlayShowcaseStageProps) {
  // 100% 백엔드(text-overlay.ts) & 작업창(text-overlay-settings.tsx) 실제 지원 파라미터와 1:1 일치
  const [text, setText] = useState("© 2026 SNAP CUT MASTERPIECE");
  const [fontSize, setFontSize] = useState(48);
  const [color, setColor] = useState("#FFFFFF");
  const [position, setPosition] = useState<PositionType>("bottom");
  const [shadow, setShadow] = useState(true);
  const [backgroundBox, setBackgroundBox] = useState(true);
  const [backgroundColor, setBackgroundColor] = useState("#000000");

  const [backgroundScene, setBackgroundScene] = useState<"city" | "nature" | "fashion">("city");
  const [copied, setCopied] = useState(false);

  // Background scene URLs (High-res Unsplash CDN)
  const SCENE_IMAGES = {
    city: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?q=80&w=1600&auto=format&fit=crop",
    nature: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600&auto=format&fit=crop",
    fashion: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1600&auto=format&fit=crop",
  };

  const getPositionClasses = () => {
    switch (position) {
      case "top":
        return "top-10 left-1/2 -translate-x-1/2 text-center";
      case "center":
        return "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center";
      case "bottom":
      default:
        return "bottom-10 left-1/2 -translate-x-1/2 text-center";
    }
  };

  const handleCopyParams = () => {
    const jsonSettings = JSON.stringify(
      {
        text,
        fontSize,
        color,
        position,
        shadow,
        backgroundBox,
        backgroundColor,
      },
      null,
      2
    );
    navigator.clipboard.writeText(jsonSettings);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full bg-slate-950 rounded-2xl border border-slate-800/80 text-white overflow-hidden shadow-2xl">
      {/* 1. Top Header Toolbar */}
      <div className="p-4 sm:p-5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4 bg-slate-900/60">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-lg shadow-amber-500/20">
            <Type className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
                TEXT OVERLAY SUITE · 1:1 REAL ENGINE PARITY
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                SVG COMPOSITE ENGINE
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-100">
              백엔드 Sharp SVG 렌더러 기반 텍스트 자막 오버레이
            </h3>
          </div>
        </div>

        {/* 3-Way Position Switcher */}
        <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setPosition("top")}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
              position === "top" ? "bg-[#FF4200] text-white font-bold" : "text-slate-400 hover:text-white"
            }`}
          >
            상단 (Top)
          </button>
          <button
            type="button"
            onClick={() => setPosition("center")}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
              position === "center" ? "bg-[#FF4200] text-white font-bold" : "text-slate-400 hover:text-white"
            }`}
          >
            중앙 (Center)
          </button>
          <button
            type="button"
            onClick={() => setPosition("bottom")}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
              position === "bottom" ? "bg-[#FF4200] text-white font-bold" : "text-slate-400 hover:text-white"
            }`}
          >
            하단 (Bottom)
          </button>
        </div>
      </div>

      {/* 2. Interactive Canvas Stage */}
      <div className="relative w-full aspect-[16/9] min-h-[380px] sm:min-h-[440px] bg-slate-950 flex items-center justify-center overflow-hidden select-none">
        {/* Background photo */}
        <img
          src={SCENE_IMAGES[backgroundScene]}
          alt="Master Background Scene"
          className="absolute inset-0 w-full h-full object-cover transition-all duration-300"
        />

        {/* Full-width Background Box (if enabled) - Matches Backend SVG <rect> */}
        {backgroundBox && (
          <div
            className={`absolute left-0 right-0 w-full transition-all duration-200 pointer-events-none ${
              position === "top"
                ? "top-6"
                : position === "center"
                ? "top-1/2 -translate-y-1/2"
                : "bottom-6"
            }`}
            style={{
              height: `${fontSize * 1.8}px`,
              backgroundColor: backgroundColor,
              opacity: 0.7,
            }}
          />
        )}

        {/* Active Text Element (Matches Backend SVG <text>) */}
        <div
          className={`absolute ${getPositionClasses()} max-w-[90%] transition-all duration-200 pointer-events-auto`}
          style={{ zIndex: 20 }}
        >
          <div
            className="inline-block transition-all duration-200 font-sans select-text"
            style={{
              fontSize: `${fontSize}px`,
              color: color,
              fontWeight: 700,
              lineHeight: 1.2,
              textShadow: shadow
                ? "2px 2px 6px rgba(0, 0, 0, 0.75), 0 0 12px rgba(0, 0, 0, 0.5)"
                : "none",
            }}
          >
            {text}
          </div>
        </div>

        {/* Bottom Floating Status Pill */}
        <div className="absolute bottom-3 left-4 flex items-center gap-2 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700/60 text-xs font-mono">
          <span className="text-amber-400 font-bold">{position.toUpperCase()}</span>
          <span className="text-slate-500">|</span>
          <span className="text-slate-300">{fontSize}px</span>
          <span className="text-slate-500">|</span>
          <span className="text-slate-300">{color}</span>
          <span className="text-slate-500">|</span>
          <span className={shadow ? "text-emerald-400" : "text-slate-500"}>SHADOW: {shadow ? "ON" : "OFF"}</span>
          <span className="text-slate-500">|</span>
          <span className={backgroundBox ? "text-cyan-400" : "text-slate-500"}>
            BOX: {backgroundBox ? backgroundColor : "OFF"}
          </span>
        </div>

        {/* Scene Switcher */}
        <div className="absolute top-3 right-4 flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-md p-1 rounded-xl border border-slate-700/60 text-xs">
          <span className="text-[10px] text-slate-400 px-2 font-mono">배경 선택:</span>
          {(["city", "nature", "fashion"] as const).map((sc) => (
            <button
              key={sc}
              type="button"
              onClick={() => setBackgroundScene(sc)}
              className={`px-2.5 py-1 rounded-lg text-xs capitalize transition-all ${
                backgroundScene === sc ? "bg-amber-500 text-slate-950 font-bold" : "text-slate-300 hover:text-white"
              }`}
            >
              {sc === "city" ? "도심 야경" : sc === "nature" ? "자연 풍경" : "인물 모델"}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Interactive Control Panel - 100% Real Settings Parity */}
      <div className="p-4 sm:p-6 bg-slate-900/90 border-t border-slate-800 space-y-5">
        {/* Row 1: Direct Text Input */}
        <div>
          <label className="text-xs font-mono text-slate-400 flex items-center justify-between mb-1.5">
            <span>🔤 텍스트 내용 (TEXT)</span>
            <span className="text-amber-400 font-bold">{text.length} / 500 자</span>
          </label>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="사진 위에 올릴 자막 문구를 입력하세요..."
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white font-medium focus:outline-none focus:border-amber-500 transition-colors"
          />
        </div>

        {/* Row 2: Actual 6 Backend Parameters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* FontSize Slider */}
          <div>
            <div className="flex justify-between items-center text-xs font-mono text-slate-400 mb-1">
              <span>글자 크기 (FONT SIZE)</span>
              <span className="text-amber-400 font-bold">{fontSize}px</span>
            </div>
            <input
              type="range"
              min={12}
              max={120}
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
            />
          </div>

          {/* Text Color Picker */}
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-400 block">
              글자 색상 (TEXT COLOR)
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-10 h-9 rounded-lg border border-slate-700 bg-transparent cursor-pointer"
              />
              <span className="text-xs font-mono text-slate-300 uppercase">{color}</span>
              <div className="flex items-center gap-1">
                {["#FFFFFF", "#FFE600", "#FF4200", "#00E5FF", "#000000"].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    style={{ backgroundColor: c }}
                    className={`w-5 h-5 rounded-full border ${color === c ? "border-amber-400 scale-110" : "border-slate-700"}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Shadow & Background Box Toggles */}
          <div className="space-y-2">
            <span className="text-xs font-mono text-slate-400 block">
              효과 옵션 (EFFECTS)
            </span>
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={shadow}
                  onChange={(e) => setShadow(e.target.checked)}
                  className="rounded accent-amber-500"
                />
                <span>부드러운 그림자 (Drop Shadow)</span>
              </label>

              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={backgroundBox}
                  onChange={(e) => setBackgroundBox(e.target.checked)}
                  className="rounded accent-amber-500"
                />
                <span>반투명 배경 박스 (Background Box)</span>
              </label>
            </div>
          </div>
        </div>

        {/* Row 3: Background Box Color (conditional) & Action Buttons */}
        <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {backgroundBox && (
              <div className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
                <span className="text-xs font-mono text-slate-400">박스 색상:</span>
                <input
                  type="color"
                  value={backgroundColor}
                  onChange={(e) => setBackgroundColor(e.target.value)}
                  className="w-6 h-6 rounded border border-slate-700 bg-transparent cursor-pointer"
                />
                <span className="text-xs font-mono text-slate-300 uppercase">{backgroundColor}</span>
              </div>
            )}

            <button
              type="button"
              onClick={handleCopyParams}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-300 flex items-center gap-1.5 transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-400" />}
              <span>{copied ? "JSON 파라미터 복사됨!" : "실제 설정값(JSON) 복사"}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onStartProcess}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Sparkles className="w-4 h-4" />
            <span>내 이미지에 텍스트 오버레이 시작하기</span>
          </button>
        </div>
      </div>
    </div>
  );
}
