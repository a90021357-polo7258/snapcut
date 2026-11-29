import React, { useState } from "react";
import { Check, Copy, ExternalLink, Globe, Laptop, Layers, ShieldCheck, Smartphone, Sparkles, Terminal } from "lucide-react";
import { copyToClipboard } from "@/lib/utils";

interface FaviconShowcaseStageProps {
  onStartProcess?: () => void;
}

export function FaviconShowcaseStage({ onStartProcess }: FaviconShowcaseStageProps) {
  // Interactive simulator states
  const [bgMode, setBgMode] = useState<"transparent" | "color">("transparent");
  const [cornerMode, setCornerMode] = useState<"square" | "squircle" | "circle">("squircle");
  const [activePreset, setActivePreset] = useState<"chrome" | "mobile" | "deck">("chrome");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (code: string, key: string) => {
    const ok = await copyToClipboard(code);
    if (ok) {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1500);
    }
  };

  const htmlSnippet = `<link rel="icon" type="image/x-icon" href="/favicon.ico">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">`;

  const getBorderRadius = () => {
    if (cornerMode === "square") return "0px";
    if (cornerMode === "circle") return "50%";
    return "22%"; // Squircle
  };

  return (
    <div className="w-full bg-slate-950 rounded-2xl border border-slate-800/80 text-white overflow-hidden shadow-2xl">
      {/* 1. Header Toolbar */}
      <div className="p-4 sm:p-5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4 bg-slate-900/60">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FF5500] to-[#E03A00] flex items-center justify-center text-white shadow-lg shadow-orange-500/20">
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-orange-400 uppercase tracking-wider">
                FAVICON SUITE · 1:1 REAL-TIME VISUAL PROOF
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                6-SIZE AUTO BUNDLE
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-100">
              단 1장의 고해상도 로고 ➔ 크롬 탭·모바일 앱 6대 규격 실시간 시뮬레이션
            </h3>
          </div>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center bg-slate-900 border border-slate-800 p-1 rounded-xl gap-1">
          <button
            type="button"
            onClick={() => setActivePreset("chrome")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activePreset === "chrome"
                ? "bg-[#FF4200] text-white shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Laptop className="w-3.5 h-3.5" />
            <span>데스크탑 크롬 탭</span>
          </button>
          <button
            type="button"
            onClick={() => setActivePreset("mobile")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activePreset === "mobile"
                ? "bg-[#FF4200] text-white shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>아이폰/안드로이드 홈</span>
          </button>
          <button
            type="button"
            onClick={() => setActivePreset("deck")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activePreset === "deck"
                ? "bg-[#FF4200] text-white shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>6대 규격 매트릭스</span>
          </button>
        </div>
      </div>

      {/* 2. Main Interactive Studio Workspace */}
      <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column (5 Cols): Master Logo & Quick Customizer */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-300">원본 512×512 마스터 로고</span>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Vector Master
              </span>
            </div>

            {/* Master Logo Box with Checkerboard */}
            <div className="relative aspect-square w-full rounded-xl overflow-hidden border border-slate-700/80 flex items-center justify-center group">
              {/* Transparency Checkerboard */}
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage: `
                    linear-gradient(45deg, #1e293b 25%, transparent 25%),
                    linear-gradient(-45deg, #1e293b 25%, transparent 25%),
                    linear-gradient(45deg, transparent 75%, #1e293b 75%),
                    linear-gradient(-45deg, transparent 75%, #1e293b 75%)
                  `,
                  backgroundSize: "16px 16px",
                  backgroundPosition: "0 0, 0 8px, 8px -8px, -8px 0px",
                }}
              />

              {/* Safety Guide Rings */}
              <div className="absolute inset-4 rounded-full border border-dashed border-orange-500/30 pointer-events-none" />
              <div className="absolute inset-8 rounded-lg border border-slate-600/30 pointer-events-none" />

              {/* Centered Graphic Logo */}
              <div
                className="relative z-10 w-28 h-28 flex items-center justify-center transition-all duration-300 shadow-2xl"
                style={{
                  backgroundColor: bgMode === "color" ? "#0F172A" : "transparent",
                  borderRadius: getBorderRadius(),
                }}
              >
                {/* SVG Brand Icon */}
                <svg
                  viewBox="0 0 100 100"
                  className="w-20 h-20 drop-shadow-md"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="50" cy="50" r="46" fill="url(#grad1)" />
                  <path
                    d="M32 30L68 50L32 70V30Z"
                    fill="#FFFFFF"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <circle cx="68" cy="32" r="7" fill="#10B981" />
                  <defs>
                    <linearGradient id="grad1" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#FF5500" />
                      <stop offset="1" stopColor="#E03A00" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              <div className="absolute bottom-2 right-2 text-[10px] font-mono text-slate-400 bg-slate-950/80 px-2 py-0.5 rounded border border-slate-800">
                512 × 512 PX
              </div>
            </div>

            {/* Quick Interactive Controls */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">배경 스타일</span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => setBgMode("transparent")}
                    className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-colors ${
                      bgMode === "transparent"
                        ? "bg-[#FF4200] text-white"
                        : "bg-slate-800 text-slate-400 hover:text-white"
                    }`}
                  >
                    투명 배경
                  </button>
                  <button
                    type="button"
                    onClick={() => setBgMode("color")}
                    className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-colors ${
                      bgMode === "color"
                        ? "bg-[#FF4200] text-white"
                        : "bg-slate-800 text-slate-400 hover:text-white"
                    }`}
                  >
                    다크 솔리드
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">모서리 마스크</span>
                <div className="flex gap-1">
                  {(["square", "squircle", "circle"] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setCornerMode(mode)}
                      className={`px-2 py-1 rounded text-[10px] font-mono capitalize transition-colors ${
                        cornerMode === mode
                          ? "bg-slate-700 text-white font-bold border border-slate-600"
                          : "bg-slate-800/80 text-slate-400 hover:text-white"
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

        {/* Right Column (8 Cols): Dynamic Live Mockup Stage */}
        <div className="lg:col-span-8 space-y-4">
          {/* Preset A: Chrome Desktop Browser Tab Live Simulator */}
          {activePreset === "chrome" && (
            <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                  <Laptop className="w-3.5 h-3.5 text-orange-400" />
                  실제 데스크탑 브라우저 상단 탭 렌더링 시뮬레이션
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  16px · 32px Retina Native
                </span>
              </div>

              {/* Realistic Chrome Window Header */}
              <div className="rounded-xl overflow-hidden border border-slate-700/80 bg-slate-950 shadow-2xl">
                {/* Tab Bar Strip */}
                <div className="bg-slate-900 px-3 pt-2.5 flex items-center gap-2 border-b border-slate-800">
                  <div className="flex items-center gap-1.5 pr-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  </div>

                  {/* Active Active Tab */}
                  <div className="bg-slate-950 px-3 py-1.5 rounded-t-lg border-t border-x border-slate-700/90 flex items-center gap-2 shadow-sm">
                    {/* Live 16px Scaled Favicon */}
                    <div
                      className="w-4 h-4 rounded-sm flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: bgMode === "color" ? "#0F172A" : "transparent",
                        borderRadius: getBorderRadius(),
                      }}
                    >
                      <svg viewBox="0 0 100 100" className="w-3.5 h-3.5" fill="none">
                        <circle cx="50" cy="50" r="46" fill="#FF4200" />
                        <path d="M32 30L68 50L32 70V30Z" fill="#FFFFFF" />
                      </svg>
                    </div>
                    <span className="text-xs font-bold text-slate-200 truncate max-w-[140px]">
                      SNAP CUT · 공식 웹사이트
                    </span>
                    <span className="text-slate-500 text-xs ml-1 hover:text-white cursor-pointer">×</span>
                  </div>

                  {/* Second Tab (Inactive) */}
                  <div className="px-3 py-1.5 flex items-center gap-2 opacity-50">
                    <div className="w-4 h-4 rounded-full bg-blue-500/40" />
                    <span className="text-xs text-slate-400">Google Search</span>
                  </div>
                  <span className="text-slate-600 text-sm ml-1">+</span>
                </div>

                {/* URL Omnibox Bar */}
                <div className="p-2.5 bg-slate-950 flex items-center gap-2 border-b border-slate-800/80">
                  <div className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 flex items-center gap-2 text-xs font-mono">
                    <span className="text-emerald-400 text-[11px]">🔒</span>
                    <span className="text-slate-400">https://</span>
                    <span className="text-slate-100 font-bold">snapcut.ai</span>
                    <span className="text-slate-500">/favicon.ico</span>
                    <span className="ms-auto text-[10px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                      HTTP 200 OK
                    </span>
                  </div>
                </div>

                {/* Simulated Webpage Body */}
                <div className="p-6 bg-slate-950/90 text-center space-y-2 min-h-[140px] flex flex-col items-center justify-center">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold">
                    <Sparkles className="w-3.5 h-3.5" />
                    브라우저 16×16px 픽셀 뭉개짐 0% 무결성 유지
                  </div>
                  <p className="text-xs text-slate-400 max-w-md">
                    고해상도 원본 벡터를 브라우저 렌더러에 맞춰 픽셀 단위로 정밀 정렬하여 초소형 탭에서도 로고 형상이 또렷하게 식별됩니다.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Preset B: Mobile iPhone / Android Home Screen Mockup */}
          {activePreset === "mobile" && (
            <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-orange-400" />
                  스마트폰(iOS/Android) 홈 화면 앱 아이콘 실물 시뮬레이션
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  180px · 192px PWA WebApp
                </span>
              </div>

              {/* Mobile Phone Screen Simulation */}
              <div className="p-6 rounded-2xl bg-gradient-to-b from-slate-900 via-slate-950 to-black border border-slate-800 shadow-2xl flex flex-col items-center justify-center gap-6">
                <div className="text-[10px] font-mono text-slate-500">
                  9:41 AM · Friday, October 10
                </div>

                {/* App Grid Row */}
                <div className="flex items-center justify-center gap-6">
                  {/* Generated SnapCut App Icon */}
                  <div className="flex flex-col items-center gap-1.5 group cursor-pointer">
                    <div
                      className="w-16 h-16 shadow-xl border border-white/10 flex items-center justify-center transition-transform group-hover:scale-105"
                      style={{
                        backgroundColor: bgMode === "color" ? "#0F172A" : "#FF4200",
                        borderRadius: cornerMode === "square" ? "0px" : cornerMode === "circle" ? "50%" : "16px",
                      }}
                    >
                      <svg viewBox="0 0 100 100" className="w-10 h-10" fill="none">
                        <path d="M32 30L68 50L32 70V30Z" fill="#FFFFFF" />
                        <circle cx="68" cy="32" r="8" fill="#10B981" />
                      </svg>
                    </div>
                    <span className="text-[11px] font-semibold text-slate-200">SNAP CUT</span>
                  </div>

                  {/* Dummy iOS App 1 */}
                  <div className="flex flex-col items-center gap-1.5 opacity-40">
                    <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center text-slate-400 text-xs font-mono">
                      Safari
                    </div>
                    <span className="text-[11px] text-slate-500">Safari</span>
                  </div>

                  {/* Dummy iOS App 2 */}
                  <div className="flex flex-col items-center gap-1.5 opacity-40">
                    <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center text-slate-400 text-xs font-mono">
                      Photos
                    </div>
                    <span className="text-[11px] text-slate-500">Photos</span>
                  </div>
                </div>

                <div className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-400">
                  iOS apple-touch-icon.png (180×180) + Android android-chrome-192x192.png
                </div>
              </div>
            </div>
          )}

          {/* Preset C: 6-Size Export Matrix Deck */}
          {activePreset === "deck" && (
            <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-orange-400" />
                  ZIP 패키지 포함 6대 해상도 규격 실시간 매트릭스
                </span>
                <span className="text-[10px] font-mono text-emerald-400">
                  All 6 Sizes Included
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { name: "favicon-16x16.png", size: "16×16 px", desc: "크롬 일반 탭", boxSize: 20 },
                  { name: "favicon-32x32.png", size: "32×32 px", desc: "레티나 탭/북마크", boxSize: 28 },
                  { name: "favicon-48x48.png", size: "48×48 px", desc: "작업표시줄 바로가기", boxSize: 36 },
                  { name: "apple-touch-icon.png", size: "180×180 px", desc: "아이폰 홈 화면", boxSize: 44 },
                  { name: "android-192x192.png", size: "192×192 px", desc: "안드로이드 PWA", boxSize: 48 },
                  { name: "android-512x512.png", size: "512×512 px", desc: "PWA 스플래시 화면", boxSize: 56 },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-between gap-2 text-center"
                  >
                    <div
                      className="rounded flex items-center justify-center transition-transform hover:scale-110"
                      style={{
                        width: item.boxSize,
                        height: item.boxSize,
                        backgroundColor: bgMode === "color" ? "#0F172A" : "#FF4200",
                        borderRadius: getBorderRadius(),
                      }}
                    >
                      <svg viewBox="0 0 100 100" className="w-3/4 h-3/4" fill="none">
                        <path d="M32 30L68 50L32 70V30Z" fill="#FFFFFF" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-200">{item.size}</div>
                      <div className="text-[10px] font-mono text-slate-400 truncate max-w-[120px]">
                        {item.name}
                      </div>
                      <div className="text-[9px] text-orange-400/90">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. Real-Time Embed Code Block */}
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-orange-400" />
                웹사이트 &lt;head&gt; 복사용 표준 HTML 연동 코드
              </span>
              <button
                type="button"
                onClick={() => handleCopy(htmlSnippet, "html")}
                className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold flex items-center gap-1 text-slate-200 transition-colors"
              >
                {copiedKey === "html" ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">복사 완료!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>코드 복사</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-3 rounded-lg bg-black/60 border border-slate-800 text-[10px] font-mono text-slate-300 overflow-x-auto leading-relaxed">
              {htmlSnippet}
            </pre>
          </div>
        </div>
      </div>

      {/* 4. Bottom Quality Invariant Telemetry Bar */}
      <div className="px-5 py-3 bg-slate-900/90 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-slate-400">
        <div className="flex items-center gap-2 text-emerald-400">
          <ShieldCheck className="w-4 h-4" />
          <span>HTTPS 암호화 전송 · 약 1시간 후 자동 삭제</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-slate-500">·</span>
          <span>멀티사이즈 favicon.ico 내장</span>
          <span className="text-slate-500">·</span>
          <span className="text-orange-400 font-bold">site.webmanifest 자동 번들링</span>
        </div>
      </div>
    </div>
  );
}
