import React, { useState } from "react";
import { Check, Copy, Layers, Move, RefreshCw, Sliders, Sparkles } from "lucide-react";

interface ComposeShowcaseStageProps {
  onStartProcess?: () => void;
}

// 100% 백엔드(compose.ts) & 작업창(compose-settings.tsx) 실제 지원 10대 블렌드 모드와 1:1 일치
type BlendMode =
  | "over"
  | "multiply"
  | "screen"
  | "overlay"
  | "darken"
  | "lighten"
  | "hard-light"
  | "soft-light"
  | "difference"
  | "exclusion";

type BaseScene = "city" | "portrait" | "galaxy";
type OverlayTexture = "flare" | "bokeh" | "grunge";
type ViewMode = "composed" | "split";

export function ComposeShowcaseStage({ onStartProcess }: ComposeShowcaseStageProps) {
  // 실제 백엔드 Sharp composite 파라미터 (x, y, opacity, blendMode)
  const [blendMode, setBlendMode] = useState<BlendMode>("screen");
  const [opacity, setOpacity] = useState(85);
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);

  const [baseScene, setBaseScene] = useState<BaseScene>("city");
  const [overlayTexture, setOverlayTexture] = useState<OverlayTexture>("flare");
  const [viewMode, setViewMode] = useState<ViewMode>("composed");
  const [copied, setCopied] = useState(false);

  // Base Layers
  const BASE_IMAGES: Record<BaseScene, { name: string; url: string }> = {
    city: {
      name: "도심 야경 (Base)",
      url: "https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=1600&auto=format&fit=crop",
    },
    portrait: {
      name: "스튜디오 인물 (Base)",
      url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1600&auto=format&fit=crop",
    },
    galaxy: {
      name: "은하수 풍경 (Base)",
      url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600&auto=format&fit=crop",
    },
  };

  // Overlay Textures
  const OVERLAY_IMAGES: Record<OverlayTexture, { name: string; url: string }> = {
    flare: {
      name: "골든 렌즈 플레어",
      url: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1600&auto=format&fit=crop",
    },
    bokeh: {
      name: "매직 스파클 보케",
      url: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1600&auto=format&fit=crop",
    },
    grunge: {
      name: "필름 그레인 질감",
      url: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=1600&auto=format&fit=crop",
    },
  };

  // 10대 실제 백엔드 블렌드 모드 목록
  const ACTUAL_BLEND_MODES: { id: BlendMode; label: string; desc: string }[] = [
    { id: "over", label: "Normal (덮어쓰기)", desc: "기본 알파 블렌딩" },
    { id: "multiply", label: "Multiply (곱하기)", desc: "음영 및 어두운 톤 합성" },
    { id: "screen", label: "Screen (스크린)", desc: "빛 및 밝은 광원 합성" },
    { id: "overlay", label: "Overlay (오버레이)", desc: "대비 및 채도 강화" },
    { id: "darken", label: "Darken (어둡게)", desc: "더 어두운 픽셀만 채택" },
    { id: "lighten", label: "Lighten (밝게)", desc: "더 밝은 픽셀만 채택" },
    { id: "hard-light", label: "Hard Light (하드)", desc: "강한 광원 대비 효과" },
    { id: "soft-light", label: "Soft Light (소프트)", desc: "은은한 부드러운 조명" },
    { id: "difference", label: "Difference (차이)", desc: "픽셀 반전 색상 대비" },
    { id: "exclusion", label: "Exclusion (제외)", desc: "부드러운 색상 반전" },
  ];

  const getCssBlendMode = (mode: BlendMode): string => {
    if (mode === "over") return "normal";
    return mode;
  };

  const handleCopyParams = () => {
    const jsonSettings = JSON.stringify(
      {
        blendMode,
        opacity,
        x,
        y,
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
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-purple-500/20">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-purple-400 uppercase tracking-wider">
                LAYER COMPOSE SUITE · 1:1 REAL ENGINE PARITY
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                SHARP COMPOSITE
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-100">
              백엔드 Sharp 10대 블렌딩 모드 기반 레이어 합성
            </h3>
          </div>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setViewMode("composed")}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
              viewMode === "composed" ? "bg-purple-600 text-white shadow-sm" : "text-slate-400 hover:text-white"
            }`}
          >
            최종 합성 뷰
          </button>
          <button
            type="button"
            onClick={() => setViewMode("split")}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
              viewMode === "split" ? "bg-purple-600 text-white shadow-sm" : "text-slate-400 hover:text-white"
            }`}
          >
            3분할 레이어 분리
          </button>
        </div>
      </div>

      {/* 2. Interactive Canvas Stage */}
      {viewMode === "composed" ? (
        <div className="relative w-full aspect-[16/9] min-h-[380px] sm:min-h-[440px] bg-slate-950 flex items-center justify-center overflow-hidden select-none">
          {/* Base Layer Image */}
          <img
            src={BASE_IMAGES[baseScene].url}
            alt="Base Layer"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Overlay Texture Layer with exact mix-blend-mode & opacity */}
          <img
            src={OVERLAY_IMAGES[overlayTexture].url}
            alt="Overlay Layer"
            className="absolute inset-0 w-full h-full object-cover transition-all duration-200 pointer-events-none"
            style={{
              mixBlendMode: getCssBlendMode(blendMode) as any,
              opacity: opacity / 100,
              transform: `translate(${x}px, ${y}px)`,
            }}
          />

          {/* Top Status HUD */}
          <div className="absolute top-4 left-4 flex items-center gap-2.5 bg-slate-900/90 backdrop-blur-md px-3.5 py-2 rounded-xl border border-slate-700/60 text-xs font-mono shadow-lg">
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
            <span className="text-purple-300 font-bold uppercase">{blendMode}</span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-300">OPACITY: {opacity}%</span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-300">X: {x}px, Y: {y}px</span>
          </div>

          {/* Bottom Floating Info */}
          <div className="absolute bottom-3 right-4 flex items-center gap-2 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700/60 text-[11px] font-mono text-slate-300">
            <span>베이스: {BASE_IMAGES[baseScene].name}</span>
            <span className="text-slate-500">+</span>
            <span>오버레이: {OVERLAY_IMAGES[overlayTexture].name}</span>
          </div>
        </div>
      ) : (
        /* 3-Way Split Mode */
        <div className="w-full aspect-[16/9] min-h-[380px] sm:min-h-[440px] bg-slate-950 grid grid-cols-3 gap-1 p-2 border-b border-slate-800">
          {/* Layer 1: Base */}
          <div className="relative rounded-xl overflow-hidden border border-slate-800 flex flex-col">
            <img src={BASE_IMAGES[baseScene].url} alt="Base" className="w-full h-full object-cover" />
            <div className="absolute bottom-2 left-2 right-2 bg-slate-900/90 backdrop-blur-md px-2 py-1 rounded-lg border border-slate-700 text-center">
              <span className="text-[10px] font-mono font-bold text-slate-300 uppercase">1. 베이스 원본 (Base)</span>
            </div>
          </div>

          {/* Layer 2: Overlay Texture */}
          <div className="relative rounded-xl overflow-hidden border border-slate-800 flex flex-col">
            <img src={OVERLAY_IMAGES[overlayTexture].url} alt="Overlay" className="w-full h-full object-cover" />
            <div className="absolute bottom-2 left-2 right-2 bg-slate-900/90 backdrop-blur-md px-2 py-1 rounded-lg border border-slate-700 text-center">
              <span className="text-[10px] font-mono font-bold text-purple-300 uppercase">2. 오버레이 소스 (Top)</span>
            </div>
          </div>

          {/* Layer 3: Composed Output */}
          <div className="relative rounded-xl overflow-hidden border border-purple-500/50 flex flex-col shadow-lg shadow-purple-500/10">
            <img src={BASE_IMAGES[baseScene].url} alt="Base" className="w-full h-full object-cover" />
            <img
              src={OVERLAY_IMAGES[overlayTexture].url}
              alt="Overlay"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              style={{
                mixBlendMode: getCssBlendMode(blendMode) as any,
                opacity: opacity / 100,
                transform: `translate(${x}px, ${y}px)`,
              }}
            />
            <div className="absolute bottom-2 left-2 right-2 bg-purple-950/90 backdrop-blur-md px-2 py-1 rounded-lg border border-purple-500/50 text-center">
              <span className="text-[10px] font-mono font-bold text-purple-200 uppercase">
                3. 합성 결과 ({blendMode.toUpperCase()})
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 3. Interactive Control Panel - 100% Real Backend Parity */}
      <div className="p-4 sm:p-6 bg-slate-900/90 border-t border-slate-800 space-y-5">
        {/* Row 1: Layer Source Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-mono text-slate-400 block mb-1.5">
              🖼️ 베이스 이미지 (BASE IMAGE)
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(Object.keys(BASE_IMAGES) as BaseScene[]).map((sceneKey) => (
                <button
                  key={sceneKey}
                  type="button"
                  onClick={() => setBaseScene(sceneKey)}
                  className={`px-3 py-2 rounded-xl text-xs font-medium text-center truncate transition-all ${
                    baseScene === sceneKey
                      ? "bg-purple-600/20 text-purple-300 border border-purple-500/50 font-bold"
                      : "bg-slate-800 text-slate-400 border border-transparent hover:text-white"
                  }`}
                >
                  {BASE_IMAGES[sceneKey].name.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-mono text-slate-400 block mb-1.5">
              ✨ 오버레이 이미지 (OVERLAY IMAGE)
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(Object.keys(OVERLAY_IMAGES) as OverlayTexture[]).map((texKey) => (
                <button
                  key={texKey}
                  type="button"
                  onClick={() => setOverlayTexture(texKey)}
                  className={`px-3 py-2 rounded-xl text-xs font-medium text-center truncate transition-all ${
                    overlayTexture === texKey
                      ? "bg-purple-600/20 text-purple-300 border border-purple-500/50 font-bold"
                      : "bg-slate-800 text-slate-400 border border-transparent hover:text-white"
                  }`}
                >
                  {OVERLAY_IMAGES[texKey].name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Row 2: Actual 10 Blend Modes & Opacity/Offsets */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* 10 Blend Modes */}
          <div className="md:col-span-2 space-y-2">
            <span className="text-xs font-mono text-slate-400 flex items-center justify-between">
              <span>🔀 백엔드 10대 블렌딩 모드 (BLEND MODES)</span>
              <span className="text-purple-400 font-bold uppercase">{blendMode}</span>
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {ACTUAL_BLEND_MODES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setBlendMode(item.id)}
                  className={`p-2 rounded-xl text-left border transition-all ${
                    blendMode === item.id
                      ? "bg-purple-600 text-white border-purple-400 shadow-md shadow-purple-600/20"
                      : "bg-slate-800/80 border-slate-700/60 text-slate-300 hover:border-slate-600"
                  }`}
                >
                  <div className="text-xs font-bold font-mono capitalize">{item.id}</div>
                  <div className={`text-[10px] truncate ${blendMode === item.id ? "text-purple-200" : "text-slate-400"}`}>
                    {item.label.split(" ")[0]}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Opacity & X, Y Positions */}
          <div className="space-y-3">
            <div>
              <div className="flex justify-between items-center text-xs font-mono text-slate-400 mb-1">
                <span>불투명도 (OPACITY)</span>
                <span className="text-purple-400 font-bold">{opacity}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={opacity}
                onChange={(e) => setOpacity(Number(e.target.value))}
                className="w-full accent-purple-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] font-mono text-slate-400 block mb-1">X 오프셋</label>
                <input
                  type="number"
                  value={x}
                  onChange={(e) => setX(Number(e.target.value))}
                  className="w-full px-2 py-1 bg-slate-950 border border-slate-700 rounded text-xs font-mono text-white"
                />
              </div>
              <div>
                <label className="text-[11px] font-mono text-slate-400 block mb-1">Y 오프셋</label>
                <input
                  type="number"
                  value={y}
                  onChange={(e) => setY(Number(e.target.value))}
                  className="w-full px-2 py-1 bg-slate-950 border border-slate-700 rounded text-xs font-mono text-white"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Row 3: Action Buttons */}
        <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleCopyParams}
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-300 flex items-center gap-1.5 transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-400" />}
            <span>{copied ? "JSON 파라미터 복사됨!" : "실제 설정값(JSON) 복사"}</span>
          </button>

          <button
            type="button"
            onClick={onStartProcess}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-purple-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Sparkles className="w-4 h-4" />
            <span>내 이미지에 다중 레이어 블렌딩 시작하기</span>
          </button>
        </div>
      </div>
    </div>
  );
}
