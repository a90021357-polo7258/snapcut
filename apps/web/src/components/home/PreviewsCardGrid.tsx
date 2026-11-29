import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ScrubbingTextFill } from "../tools/eeat/motion/ScrubbingTextFill";
import {
  Archive,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Crosshair,
  FileText,
  Film,
  Image as ImageIcon,
  Music,
  Play,
  Repeat,
  RotateCw,
  Scissors,
  ShieldCheck,
  Sparkles,
  Video,
  Volume2,
  VolumeX,
  Wand2,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/contexts/i18n-context";
import { isKoreanLocale } from "@/lib/community/community-i18n";

// ── Route & Inline Tool Navigation Helpers ───────────────────────────

export function parseToolRoute(route: string): { toolId: string; modality: string } {
  const clean = route.replace(/^\//, "");
  const parts = clean.split("/");
  if (parts.length >= 2) {
    return { modality: parts[0], toolId: parts[1] };
  }
  return { modality: "image", toolId: parts[0] || "remove-background" };
}

export function createToolClickHandler(
  route: string,
  onSelectTool?: (toolId: string, modality: string) => void
) {
  if (!onSelectTool) return undefined;
  return (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const { toolId, modality } = parseToolRoute(route);
    onSelectTool(toolId, modality);
  };
}

// ── 1. Before / After Interactive Slider Card ─────────────────────────

interface BeforeAfterCardProps {
  title: string;
  category: string;
  route: string;
  beforeImg: string;
  afterImg: string;
  badge?: string;
  beforeBadge?: string;
  hasCheckerboard?: boolean;
  beforeFilter?: string;
  afterFilter?: string;
  afterOverlay?: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

function InteractiveBeforeAfterCard({
  title,
  category,
  route,
  beforeImg,
  afterImg,
  badge = "AI Enhance",
  beforeBadge = "Before",
  hasCheckerboard = false,
  beforeFilter,
  afterFilter,
  afterOverlay,
  onClick,
}: BeforeAfterCardProps) {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  const [sliderPos, setSliderPos] = useState(50);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateSlider = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPos(percent);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    updateSlider(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches[0]) {
      updateSlider(e.touches[0].clientX);
    }
  };

  return (
    <Link
      to={route}
      onClick={onClick}
      className="group flex flex-col bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:-translate-y-0.5 hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/20 hover:shadow-[0_6px_20px_-4px_rgba(255,66,0,0.12)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] select-none cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setSliderPos(50);
      }}
    >
      {/* Visual Canvas Area */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        className={cn(
          "relative w-full h-44 overflow-hidden",
          hasCheckerboard ? "bg-[#f1f5f9]" : "bg-slate-100"
        )}
        style={
          hasCheckerboard
            ? {
                backgroundImage:
                  "repeating-conic-gradient(#cbd5e1 0% 25%, #ffffff 0% 50%)",
                backgroundSize: "16px 16px",
              }
            : undefined
        }
      >
        {/* After (Full background layer underneath) */}
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <img
            src={afterImg}
            alt={`${title} After`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
            style={afterFilter ? { filter: afterFilter } : undefined}
          />
          {afterOverlay && (
            <div className="absolute inset-0 pointer-events-none">
              {afterOverlay}
            </div>
          )}
        </div>

        {/* Before (Clipped on top by clip-path: 100% pixel-aligned) */}
        <div
          className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          <img
            src={beforeImg}
            alt={`${title} Before`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
            style={beforeFilter ? { filter: beforeFilter } : undefined}
          />
        </div>

        {/* Divider Line (화이트 글로우 분할선, x축 정중앙 일치) */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.45)] pointer-events-none -translate-x-1/2 z-20"
          style={{ left: `${sliderPos}%` }}
        />

        {/* Center Handle (두 번째 첨부 이미지 형태 1:1 일치: 흰색 원형 서클 + Chevron 화살표, 정중앙 완벽 정렬) */}
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 pointer-events-none z-30 transition-transform duration-150 group-hover:scale-110"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white shadow-[0_4px_14px_rgba(0,0,0,0.22)] border-2 border-white ring-1 ring-black/10 flex items-center justify-center">
            <div className="flex items-center -space-x-0.5 pointer-events-none select-none">
              <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5] text-zinc-800" />
              <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5] text-[#FF4200]" />
            </div>
          </div>
        </div>

        {/* Floating Badges */}
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 pointer-events-none">
          <span className="px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-[10px] font-mono font-bold text-white uppercase tracking-wider shadow-xs">
            {beforeBadge}
          </span>
        </div>
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 pointer-events-none">
          <span className="px-2 py-0.5 rounded-md bg-emerald-600/90 backdrop-blur-md text-[10px] font-mono font-bold text-white uppercase tracking-wider shadow-xs">
            {badge}
          </span>
        </div>

        {/* Hover Hint */}
        <div
          className={cn(
            "absolute bottom-2 inset-x-0 flex justify-center transition-opacity duration-200 pointer-events-none",
            isHovered ? "opacity-100" : "opacity-0"
          )}
        >
          <span className="px-2.5 py-0.5 rounded-full bg-slate-900/80 backdrop-blur-sm text-[10px] text-white font-medium shadow-xs">
            {isKo ? "좌우로 드래그하여 비교" : "Drag left or right to compare"}
          </span>
        </div>
      </div>

      {/* Footer Info Area */}
      <div className="p-3.5 flex items-center justify-between bg-white border-t border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-slate-100 text-slate-700 group-hover:bg-orange-50 group-hover:text-[#FF4200] flex items-center justify-center transition-colors duration-200">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs font-bold text-slate-800 group-hover:text-[#FF4200] transition-colors">
            {title}
          </span>
        </div>
        <div className="w-5 h-5 rounded-full bg-slate-100 text-slate-400 group-hover:bg-[#FF4200] group-hover:text-white flex items-center justify-center transition-colors duration-200">
          <CheckCircle2 className="w-3.5 h-3.5" />
        </div>
      </div>
    </Link>
  );
}

// ── 2. Interactive Video Player & Processor Card ──────────────────────

// ── 2. Interactive Video Player & Processor Card ──────────────────────

function VideoTrimVisual({ isPlaying }: { isPlaying: boolean }) {
  return (
    <div className="absolute inset-0 flex flex-col justify-center px-3.5 pointer-events-none z-10">
      {/* Top Floating Badge */}
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white/30 backdrop-blur-md border border-white/25 shadow-2xs">
          <Scissors
            className={cn(
              "w-3 h-3 text-amber-600 transition-all duration-300",
              isPlaying ? "rotate-[-45deg] scale-125 text-amber-500" : ""
            )}
          />
          <span className="text-[10px] font-mono font-bold text-slate-800 tracking-tight">
            {isPlaying ? "CUTTING: 00:16.8 / 16.3s" : "TRIM: 00:08.2 ➔ 00:24.5"}
          </span>
        </div>
        <div
          className={cn(
            "px-1.5 py-0.5 rounded-md border text-[9px] font-mono font-bold transition-all duration-300",
            isPlaying
              ? "bg-amber-500 text-white border-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.5)] animate-pulse"
              : "bg-amber-500/20 backdrop-blur-md border-amber-400/30 text-amber-900"
          )}
        >
          {isPlaying ? "PROCESSING" : "16.3s CUT"}
        </div>
      </div>

      {/* Filmstrip Timeline */}
      <div className="relative h-9 w-full rounded-lg bg-white/25 backdrop-blur-md border border-white/20 overflow-hidden flex items-center p-0.5 shadow-2xs">
        {/* Film Perforations */}
        <div className="absolute top-0.5 inset-x-0 flex justify-between px-2.5 opacity-40 pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <span key={i} className="w-1 h-0.5 bg-slate-600/50 rounded-xs" />
          ))}
        </div>
        <div className="absolute bottom-0.5 inset-x-0 flex justify-between px-2.5 opacity-40 pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <span key={i} className="w-1 h-0.5 bg-slate-600/50 rounded-xs" />
          ))}
        </div>

        {/* Dimmed Left Uncut Zone */}
        <div className="h-6 w-[22%] bg-black/20 rounded-l border-r border-amber-500/30 flex items-center justify-center">
          <span className="text-[8px] font-mono text-slate-400 font-medium line-through">00:00</span>
        </div>

        {/* Active Selection Zone */}
        <div
          className={cn(
            "relative h-6 flex-1 border-y flex items-center justify-between px-0.5 transition-all duration-300",
            isPlaying
              ? "bg-amber-400/50 border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.4)]"
              : "bg-amber-400/30 border-amber-500/60"
          )}
        >
          <div className="w-2 h-6 -ml-0.5 rounded-l bg-amber-500 flex flex-col items-center justify-center shadow-xs">
            <div className="w-0.5 h-3 bg-white rounded-full" />
          </div>
          <span className="text-[9px] font-mono font-black text-amber-950 tracking-wider">
            {isPlaying ? "▶ CUTTING LIVE" : "SELECTED REGION"}
          </span>
          <div className="w-2 h-6 -mr-0.5 rounded-r bg-amber-500 flex flex-col items-center justify-center shadow-xs">
            <div className="w-0.5 h-3 bg-white rounded-full" />
          </div>
        </div>

        {/* Sweeping Needle Playhead (Functional Sweeping Motion) */}
        <div
          className={cn(
            "absolute top-0 bottom-0 w-0.5 bg-rose-500 z-20 pointer-events-none transition-all ease-linear shadow-[0_0_8px_#f43f5e]",
            isPlaying ? "left-[74%] duration-1000" : "left-[22%] duration-300"
          )}
        >
          <div className="w-2 h-2 -translate-x-[3px] -translate-y-0.5 bg-rose-500 rotate-45 shadow-sm" />
          <div className="absolute bottom-0 w-2 h-2 -translate-x-[3px] translate-y-0.5 bg-rose-500 rotate-45 shadow-sm" />
        </div>

        {/* Dimmed Right Uncut Zone */}
        <div className="h-6 w-[26%] bg-black/20 rounded-r border-l border-amber-500/30 flex items-center justify-center">
          <span className="text-[8px] font-mono text-slate-400 font-medium line-through">00:42</span>
        </div>
      </div>
    </div>
  );
}

function VideoConvertVisual({ isPlaying }: { isPlaying: boolean }) {
  return (
    <div className="absolute inset-0 flex flex-col justify-center px-3.5 pointer-events-none z-10">
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white/30 backdrop-blur-md border border-white/25 shadow-2xs">
          <Sparkles className={cn("w-3 h-3 text-cyan-600 transition-transform duration-300", isPlaying ? "scale-125 text-cyan-400 rotate-12" : "")} />
          <span className="text-[10px] font-mono font-bold text-slate-800 tracking-tight">
            {isPlaying ? "TRANSCODING · HIGH QUALITY" : "4K UHD TRANSCODE"}
          </span>
        </div>
        <div className={cn(
          "px-1.5 py-0.5 rounded-md border text-[9px] font-mono font-bold transition-all duration-300",
          isPlaying ? "bg-cyan-500 text-white border-cyan-400 shadow-[0_0_10px_#06b6d4] animate-pulse" : "bg-cyan-500/20 backdrop-blur-md border-cyan-400/30 text-cyan-900"
        )}>
          {isPlaying ? "ENCODING 88%" : "FFMPEG"}
        </div>
      </div>

      <div className="relative h-9 w-full rounded-lg bg-white/25 backdrop-blur-md border border-white/20 flex flex-col justify-center px-2.5 gap-1 shadow-2xs overflow-hidden">
        {/* Codec Flow Nodes */}
        <div className="flex items-center justify-between z-10">
          <div className="flex items-center gap-1 bg-white/50 px-1.5 py-0.5 rounded border border-white/40">
            <span className="text-[9px] font-mono font-black text-slate-800">MKV/MOV</span>
            <span className="text-[7px] font-mono text-slate-500">RAW</span>
          </div>

          {/* Flying Stream Particles */}
          <div className="flex items-center gap-1">
            <span className={cn("w-1.5 h-1.5 rounded-full transition-all duration-300", isPlaying ? "bg-cyan-500 shadow-[0_0_8px_#06b6d4] scale-125 animate-ping" : "bg-slate-300")} />
            <ArrowRight className={cn("w-3 h-3 text-cyan-600 transition-transform duration-500", isPlaying ? "translate-x-1 scale-125" : "")} />
            <span className={cn("w-1.5 h-1.5 rounded-full transition-all duration-300 delay-150", isPlaying ? "bg-emerald-500 shadow-[0_0_8px_#10b981] scale-125 animate-ping" : "bg-slate-300")} />
          </div>

          <div className={cn(
            "flex items-center gap-1 px-1.5 py-0.5 rounded border transition-all duration-300",
            isPlaying ? "bg-emerald-500 text-white border-emerald-400 shadow-[0_0_10px_#10b981]" : "bg-white/50 text-emerald-800 border-white/40"
          )}>
            <span className="text-[9px] font-mono font-black">MP4 / WebM</span>
            <span className="text-[7px] font-mono opacity-80">{isPlaying ? "✓ DONE" : "H.265"}</span>
          </div>
        </div>

        {/* Real-time Transcoding Progress Bar */}
        <div className="relative w-full h-1 bg-black/15 rounded-full overflow-hidden">
          <div
            className={cn(
              "h-full rounded-full transition-all duration-1000 ease-out",
              isPlaying
                ? "w-full bg-gradient-to-r from-cyan-400 via-sky-400 to-emerald-400 shadow-[0_0_8px_#10b981]"
                : "w-[15%] bg-cyan-500"
            )}
          />
        </div>
      </div>
    </div>
  );
}

function VideoCompressVisual({ isPlaying }: { isPlaying: boolean }) {
  return (
    <div className="absolute inset-0 flex flex-col justify-center px-3.5 pointer-events-none z-10">
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white/30 backdrop-blur-md border border-white/25 shadow-2xs">
          <Zap className={cn("w-3 h-3 text-emerald-600 transition-all duration-300", isPlaying ? "scale-125 text-emerald-500 animate-bounce" : "")} />
          <span className="text-[10px] font-mono font-bold text-slate-800 tracking-tight">
            {isPlaying ? "CRF 23 SMART COMPACT" : "SMART SHRINK"}
          </span>
        </div>
        <div className={cn(
          "px-1.5 py-0.5 rounded-md border text-[9px] font-mono font-bold transition-all duration-300",
          isPlaying ? "bg-emerald-500 text-white border-emerald-400 shadow-[0_0_10px_#10b981] animate-pulse" : "bg-emerald-500/20 backdrop-blur-md border-emerald-400/30 text-emerald-900"
        )}>
          {isPlaying ? "-68% 127MB SAVED!" : "-68% SAVED"}
        </div>
      </div>

      <div className="relative h-9 w-full rounded-lg bg-white/25 backdrop-blur-md border border-white/20 flex flex-col justify-center px-3 gap-1 shadow-2xs">
        <div className="flex items-center justify-between text-[8.5px] font-mono font-bold">
          <span className={cn("transition-all duration-300", isPlaying ? "line-through text-slate-400" : "text-slate-700")}>
            185 MB RAW
          </span>
          <span className="text-emerald-800 font-black flex items-center gap-1">
            {isPlaying && <span className="text-[7.5px] text-emerald-600 animate-pulse font-normal">SHRUNK ➔</span>}
            58 MB (-68%)
          </span>
        </div>

        {/* Piston Compression Bar */}
        <div className="relative w-full h-2 rounded-full bg-black/20 overflow-hidden flex items-center">
          <div
            className={cn(
              "h-full rounded-full transition-all duration-700 ease-out flex items-center justify-end pr-1",
              isPlaying
                ? "w-[32%] bg-gradient-to-r from-emerald-500 to-teal-400 shadow-[0_0_10px_#10b981]"
                : "w-[92%] bg-gradient-to-r from-amber-500 to-rose-500"
            )}
          >
            <div className="w-1 h-1 rounded-full bg-white animate-ping" />
          </div>
          {/* Piston indicator */}
          {isPlaying && (
            <div className="absolute right-2 text-[7.5px] font-mono font-black text-emerald-800 animate-pulse">
              ◀ PISTON
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function VideoGifVisual({ isPlaying }: { isPlaying: boolean }) {
  return (
    <div className="absolute inset-0 flex flex-col justify-center px-3.5 pointer-events-none z-10">
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white/30 backdrop-blur-md border border-white/25 shadow-2xs">
          <Film className={cn("w-3 h-3 text-fuchsia-600 transition-transform duration-300", isPlaying ? "scale-125 rotate-12" : "")} />
          <span className="text-[10px] font-mono font-bold text-slate-800 tracking-tight">
            {isPlaying ? "LIVE MOTION LOOP" : "GIF & WebP LOOP"}
          </span>
        </div>
        <div className={cn(
          "px-1.5 py-0.5 rounded-md border text-[9px] font-mono font-bold transition-all duration-300",
          isPlaying ? "bg-fuchsia-500 text-white border-fuchsia-400 shadow-[0_0_10px_#d946ef] animate-pulse" : "bg-fuchsia-500/20 backdrop-blur-md border-fuchsia-400/30 text-fuchsia-900"
        )}>
          {isPlaying ? "LOOPING" : "SMOOTH"}
        </div>
      </div>

      <div className="relative h-9 w-full rounded-lg bg-white/25 backdrop-blur-md border border-white/20 flex items-center justify-between px-2.5 shadow-2xs">
        {/* Frame Chasing Sequence Cells */}
        {[1, 2, 3, 4].map((frameIdx) => (
          <div
            key={frameIdx}
            className={cn(
              "w-6 h-5 rounded border flex items-center justify-center text-[8px] font-mono font-bold transition-all duration-200",
              isPlaying
                ? frameIdx % 2 === 0
                  ? "bg-fuchsia-500 text-white border-fuchsia-400 scale-105 shadow-[0_0_8px_#d946ef]"
                  : "bg-white/60 text-fuchsia-900 border-white/40"
                : "bg-white/40 border-white/30 text-slate-700 font-semibold"
            )}
          >
            #{frameIdx < 10 ? `0${frameIdx}` : frameIdx}
          </div>
        ))}

        <div className={cn(
          "flex items-center gap-1 px-1.5 py-0.5 rounded border transition-all duration-300",
          isPlaying ? "bg-fuchsia-600 text-white border-fuchsia-400 shadow-sm" : "bg-white/40 border-white/30"
        )}>
          <Repeat
            className={cn(
              "w-2.5 h-2.5 text-current transition-transform duration-700",
              isPlaying ? "animate-spin" : ""
            )}
          />
          <span className="text-[8px] font-mono font-bold">LOOP</span>
        </div>
      </div>
    </div>
  );
}

function VideoAudioExtractVisual({ isPlaying }: { isPlaying: boolean }) {
  const bars = [40, 75, 55, 90, 60, 85, 45, 95, 70, 80, 50, 65, 88, 52, 98, 42];
  return (
    <div className="absolute inset-0 flex flex-col justify-center px-3.5 pointer-events-none z-10">
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white/30 backdrop-blur-md border border-white/25 shadow-2xs">
          <Music className={cn("w-3 h-3 text-violet-600 transition-transform duration-300", isPlaying ? "scale-125 text-violet-500" : "")} />
          <span className="text-[10px] font-mono font-bold text-slate-800 tracking-tight">
            {isPlaying ? "AUDIO ISOLATION ACTIVE" : "AUDIO SEPARATION"}
          </span>
        </div>
        <div className={cn(
          "px-1.5 py-0.5 rounded-md border text-[9px] font-mono font-bold transition-all duration-300",
          isPlaying ? "bg-violet-500 text-white border-violet-400 shadow-[0_0_10px_#8b5cf6] animate-pulse" : "bg-violet-500/20 backdrop-blur-md border-violet-400/30 text-violet-900"
        )}>
          {isPlaying ? "48kHz 24b" : "MP3 320k"}
        </div>
      </div>

      <div className="relative h-9 w-full rounded-lg bg-white/25 backdrop-blur-md border border-white/20 flex items-center justify-between px-3 shadow-2xs">
        {/* Dynamic Frequency VU Spectrum */}
        <div className="flex items-end gap-0.5 h-6">
          {bars.map((h, i) => {
            const dynamicHeight = isPlaying ? Math.min(100, (h * (i % 2 === 0 ? 1.3 : 0.8) + (i * 7)) % 100) : h * 0.35;
            return (
              <div
                key={i}
                className={cn(
                  "w-1 rounded-full transition-all duration-200",
                  isPlaying
                    ? "bg-gradient-to-t from-violet-600 via-fuchsia-500 to-rose-400 shadow-[0_0_6px_rgba(139,92,246,0.5)]"
                    : "bg-slate-400/60"
                )}
                style={{
                  height: `${dynamicHeight}%`,
                  transitionDelay: isPlaying ? `${(i % 4) * 40}ms` : "0ms",
                }}
              />
            );
          })}
        </div>

        <div className="flex flex-col items-end">
          <span className={cn("text-[8.5px] font-mono font-bold transition-colors", isPlaying ? "text-violet-900" : "text-slate-600")}>
            {isPlaying ? "EXTRACTED MP3" : "48kHz 24-bit"}
          </span>
          <span className="text-[7.5px] font-mono text-slate-500">AUDIO SEPARATION</span>
        </div>
      </div>
    </div>
  );
}

function VideoMuteVisual({ isPlaying }: { isPlaying: boolean }) {
  return (
    <div className="absolute inset-0 flex flex-col justify-center px-3.5 pointer-events-none z-10">
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white/30 backdrop-blur-md border border-white/25 shadow-2xs">
          <VolumeX className={cn("w-3 h-3 text-rose-600 transition-transform duration-300", isPlaying ? "scale-125 text-rose-500" : "")} />
          <span className="text-[10px] font-mono font-bold text-slate-800 tracking-tight">
            {isPlaying ? "AUDIO COMPLETELY STRIPPED" : "AUDIO TRACK MUTED"}
          </span>
        </div>
        <div className={cn(
          "px-1.5 py-0.5 rounded-md border text-[9px] font-mono font-bold transition-all duration-300",
          isPlaying ? "bg-rose-500 text-white border-rose-400 shadow-[0_0_10px_#f43f5e] animate-pulse" : "bg-rose-500/20 backdrop-blur-md border-rose-400/30 text-rose-900"
        )}>
          {isPlaying ? "MUTED ✓" : "0 dB FLAT"}
        </div>
      </div>

      <div className="relative h-9 w-full rounded-lg bg-white/25 backdrop-blur-md border border-white/20 flex items-center justify-between px-3 shadow-2xs">
        <div className="flex items-center gap-2 flex-1 mr-2">
          <div className={cn(
            "w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300",
            isPlaying ? "bg-rose-500 text-white shadow-[0_0_8px_#f43f5e] scale-110" : "bg-rose-500/20 border border-rose-400/30 text-rose-600"
          )}>
            <VolumeX className="w-3 h-3" />
          </div>

          {/* Soundwave flatline kill transition */}
          <div className="relative flex-1 h-5 flex items-center overflow-hidden">
            {/* Waveform before hover */}
            <div className={cn(
              "absolute inset-0 flex items-center gap-0.5 transition-opacity duration-300",
              isPlaying ? "opacity-0" : "opacity-80"
            )}>
              {[40, 70, 30, 85, 50, 95, 60, 40].map((h, i) => (
                <div key={i} className="flex-1 bg-rose-400 rounded-full" style={{ height: `${h * 0.2}px` }} />
              ))}
            </div>

            {/* Flatline line on hover (0.0 dB complete silence) */}
            <div className={cn(
              "w-full h-0.5 bg-rose-500 shadow-[0_0_8px_#f43f5e] rounded-full transition-all duration-500",
              isPlaying ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
            )} />
          </div>
        </div>

        <span className="text-[8.5px] font-mono font-black text-rose-950">
          {isPlaying ? "0.0 dB SILENCE" : "STRIPPED (0.0 MB)"}
        </span>
      </div>
    </div>
  );
}

function VideoRotateVisual({ isPlaying }: { isPlaying: boolean }) {
  return (
    <div className="absolute inset-0 flex flex-col justify-center px-3.5 pointer-events-none z-10">
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white/30 backdrop-blur-md border border-white/25 shadow-2xs">
          <RotateCw
            className={cn(
              "w-3 h-3 text-amber-600 transition-transform duration-700",
              isPlaying ? "rotate-180 scale-125 text-amber-500" : ""
            )}
          />
          <span className="text-[10px] font-mono font-bold text-slate-800 tracking-tight">
            {isPlaying ? "REORIENTING: 16:9 ➔ 9:16 SHORTS" : "ROTATE 90° CW"}
          </span>
        </div>
        <div className={cn(
          "px-1.5 py-0.5 rounded-md border text-[9px] font-mono font-bold transition-all duration-300",
          isPlaying ? "bg-amber-500 text-white border-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.5)] animate-pulse" : "bg-amber-500/20 backdrop-blur-md border-amber-400/30 text-amber-900"
        )}>
          {isPlaying ? "FLIPPED 90°" : "16:9 ➔ 9:16"}
        </div>
      </div>

      <div className="relative h-9 w-full rounded-lg bg-white/25 backdrop-blur-md border border-white/20 flex items-center justify-between px-3 shadow-2xs overflow-hidden">
        {/* Dynamic Aspect Ratio 3D Rotating Morphing Frame */}
        <div className="flex items-center gap-3">
          <div className="relative w-8 h-8 flex items-center justify-center">
            {/* The rotating frame */}
            <div
              className={cn(
                "rounded border-2 flex items-center justify-center transition-all duration-700 ease-out shadow-xs",
                isPlaying
                  ? "w-4 h-7 rotate-90 border-amber-500 bg-amber-400/40 shadow-[0_0_12px_rgba(245,158,11,0.5)]"
                  : "w-7 h-4 rotate-0 border-white/60 bg-white/40"
              )}
            >
              <span className="text-[6.5px] font-mono font-black text-slate-800">
                {isPlaying ? "9:16" : "16:9"}
              </span>
            </div>
          </div>

          <div className="flex flex-col">
            <span className={cn("text-[9px] font-mono font-black transition-colors", isPlaying ? "text-amber-900" : "text-slate-800")}>
              {isPlaying ? "SHORTS & REELS READY" : "LANDSCAPE TO PORTRAIT"}
            </span>
            <span className="text-[7.5px] font-mono text-slate-500">MATRIX TRANSPOSE</span>
          </div>
        </div>

        <div className={cn(
          "px-1.5 py-0.5 rounded text-[8px] font-mono font-bold transition-all duration-300",
          isPlaying ? "bg-amber-400 text-amber-950 shadow-xs" : "bg-black/10 text-slate-600"
        )}>
          {isPlaying ? "+90° CW" : "0°"}
        </div>
      </div>
    </div>
  );
}

function VideoStabilizeVisual({ isPlaying }: { isPlaying: boolean }) {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  return (
    <div className="absolute inset-0 flex flex-col justify-center px-3.5 pointer-events-none z-10">
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white/30 backdrop-blur-md border border-white/25 shadow-2xs">
          <Crosshair
            className={cn(
              "w-3 h-3 text-sky-600 transition-all duration-500",
              isPlaying ? "scale-125 text-sky-400 rotate-45" : "animate-bounce"
            )}
          />
          <span className="text-[10px] font-mono font-bold text-slate-800 tracking-tight">
            {isPlaying ? (isKo ? "EIS 짐벌 락온: 0.00° 수평 보정" : "EIS Gimbal Lock: 0.00° Horizon Level") : "EIS GYRO STABILIZE"}
          </span>
        </div>
        <div className={cn(
          "px-1.5 py-0.5 rounded-md border text-[9px] font-mono font-bold transition-all duration-300",
          isPlaying ? "bg-sky-500 text-white border-sky-400 shadow-[0_0_10px_#0284c7] animate-pulse" : "bg-sky-500/20 backdrop-blur-md border-sky-400/30 text-sky-900"
        )}>
          {isPlaying ? "LOCKED ✓" : "SMOOTH PREVIEW"}
        </div>
      </div>

      <div className="relative h-9 w-full rounded-lg bg-white/25 backdrop-blur-md border border-white/20 flex items-center justify-between px-3 shadow-2xs overflow-hidden">
        {/* Horizon Level Reticle: Shaking vs Locked */}
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "relative w-6 h-6 border flex items-center justify-center rounded transition-all duration-500",
              isPlaying
                ? "border-sky-400 bg-sky-400/30 shadow-[0_0_12px_#38bdf8] rotate-0 scale-100"
                : "border-rose-400/60 bg-rose-400/10 rotate-[-12deg] translate-x-0.5 translate-y-0.5"
            )}
          >
            {/* Center target crosshair */}
            <div className={cn("w-1.5 h-1.5 rounded-full transition-all duration-300", isPlaying ? "bg-sky-400 scale-125" : "bg-rose-500")} />
            {/* Horizon line */}
            <div className={cn("absolute inset-x-0.5 h-px transition-all duration-300", isPlaying ? "bg-sky-400" : "bg-rose-400")} />
          </div>

          <div className="flex flex-col">
            <span className={cn("text-[9px] font-mono font-black transition-colors", isPlaying ? "text-sky-950 font-bold" : "text-slate-700")}>
              {isPlaying ? "0.00° LEVEL HORIZON" : "SHAKY HANDHELD JITTER"}
            </span>
            <span className="text-[7.5px] font-mono text-slate-500">6-AXIS GYROSCOPE SYNCHRONIZED</span>
          </div>
        </div>

        <div className={cn(
          "px-1.5 py-0.5 rounded text-[8px] font-mono font-bold transition-all duration-300",
          isPlaying ? "bg-sky-500 text-white shadow-xs" : "bg-black/10 text-slate-600"
        )}>
          {isPlaying ? "STEADY" : "UNSTABLE"}
        </div>
      </div>
    </div>
  );
}

export interface VideoCanvasViewProps {
  title?: string;
  thumbnail: string;
  duration?: string;
  badge?: string;
  type?: "trim" | "convert" | "compress" | "gif" | "extract-audio" | "mute" | "rotate" | "stabilize";
  className?: string;
  isInteractiveStage?: boolean;
  isPlaying?: boolean;
}

export function VideoCanvasView({
  title = "Video Timeline",
  thumbnail,
  duration = "0:42",
  badge = "Video 4K",
  type,
  className,
  isInteractiveStage = false,
  isPlaying: controlledIsPlaying,
}: VideoCanvasViewProps) {
  const [internalIsPlaying, setInternalIsPlaying] = useState(false);
  const isPlaying = controlledIsPlaying !== undefined ? controlledIsPlaying : internalIsPlaying;
  const [imgSrc, setImgSrc] = useState(thumbnail);

  useEffect(() => {
    setImgSrc(thumbnail);
  }, [thumbnail]);

  return (
    <div
      onClick={isInteractiveStage ? () => setInternalIsPlaying((p) => !p) : undefined}
      className={cn(
        "relative w-full bg-slate-900 overflow-hidden select-none",
        isInteractiveStage ? "cursor-pointer group/canvas" : "",
        className || "h-44"
      )}
    >
      <img
        src={imgSrc}
        alt={title}
        loading="eager"
        decoding="async"
        onError={() => {
          setImgSrc("https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2400&q=95");
        }}
        className={cn(
          "w-full h-full object-cover transition-transform duration-700 ease-out",
          isPlaying ? "scale-108 filter brightness-90" : "scale-100"
        )}
      />

      {/* Video Badge */}
      <div className="absolute top-2.5 sm:top-4 right-2.5 sm:right-4 z-20">
        <span className="px-2.5 py-1 rounded-md sm:rounded-lg bg-rose-600/90 backdrop-blur-md text-[10px] sm:text-xs font-mono font-bold text-white uppercase tracking-wider shadow-sm">
          {badge}
        </span>
      </div>

      {/* Default Central Play Pulse Indicator (Shown only when type is undefined) */}
      {!type && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className={cn(
              "w-11 h-11 sm:w-16 sm:h-16 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-rose-600 shadow-md transition-all duration-300",
              isPlaying ? "scale-115 bg-rose-600 text-white shadow-rose-500/50" : "scale-100"
            )}
          >
            <Play className="w-5 h-5 sm:w-7 sm:h-7 ml-0.5 fill-current" />
          </div>
        </div>
      )}

      {/* Function Specific Visual Overlay */}
      {type === "trim" && <VideoTrimVisual isPlaying={isPlaying} />}
      {type === "convert" && <VideoConvertVisual isPlaying={isPlaying} />}
      {type === "compress" && <VideoCompressVisual isPlaying={isPlaying} />}
      {type === "gif" && <VideoGifVisual isPlaying={isPlaying} />}
      {type === "extract-audio" && <VideoAudioExtractVisual isPlaying={isPlaying} />}
      {type === "mute" && <VideoMuteVisual isPlaying={isPlaying} />}
      {type === "rotate" && <VideoRotateVisual isPlaying={isPlaying} />}
      {type === "stabilize" && <VideoStabilizeVisual isPlaying={isPlaying} />}

      {/* Bottom Left Mini Play Button (Lightweight Simple Glass) */}
      {type && (
        <div className="absolute bottom-2.5 sm:bottom-4 left-2.5 sm:left-4 z-20">
          <div
            className={cn(
              "w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-white/35 backdrop-blur-md border border-white/25 flex items-center justify-center text-rose-600 shadow-2xs transition-all duration-300",
              isPlaying
                ? "scale-110 bg-rose-600 text-white border-rose-500 shadow-rose-500/50"
                : "scale-100 group-hover:border-rose-300"
            )}
          >
            <Play className="w-3.5 h-3.5 sm:w-5 sm:h-5 ml-0.5 fill-current text-white drop-shadow-xs" />
          </div>
        </div>
      )}

      {/* Timeline Progress Bar */}
      <div className="absolute bottom-0 inset-x-0 h-1 sm:h-1.5 bg-white/20 backdrop-blur-xs z-20">
        <div
          className={cn(
            "h-full bg-rose-500 transition-all duration-1000 ease-out",
            isPlaying ? "w-full" : "w-0"
          )}
        />
      </div>

      {/* Timestamp (Lightweight Simple Glass) */}
      <div className="absolute bottom-2.5 sm:bottom-4 right-2.5 sm:right-4 px-2 py-0.5 sm:py-1 rounded-md bg-white/35 backdrop-blur-md border border-white/25 text-[9px] sm:text-xs font-mono font-semibold text-slate-800 shadow-2xs z-20">
        {isPlaying ? "0:18" : duration}
      </div>
    </div>
  );
}

function InteractiveVideoCard({
  title,
  route,
  thumbnail,
  duration = "0:42",
  badge = "Video 4K",
  type,
  onClick,
}: {
  title: string;
  route: string;
  thumbnail: string;
  duration?: string;
  badge?: string;
  type?: "trim" | "convert" | "compress" | "gif" | "extract-audio" | "mute" | "rotate" | "stabilize";
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      to={route}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group flex flex-col bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:-translate-y-0.5 hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/20 hover:shadow-[0_6px_20px_-4px_rgba(255,66,0,0.12)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] select-none cursor-pointer"
    >
      <VideoCanvasView
        title={title}
        thumbnail={thumbnail}
        duration={duration}
        badge={badge}
        type={type}
        isPlaying={isHovered}
        className="h-44"
      />

      <div className="p-3.5 flex items-center justify-between bg-white border-t border-slate-100">
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "w-6 h-6 rounded-md flex items-center justify-center transition-colors duration-200",
              isHovered ? "bg-rose-500 text-white" : "bg-rose-50 text-rose-600"
            )}
          >
            <Video className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs font-bold text-slate-800 group-hover:text-rose-600 transition-colors">
            {title}
          </span>
        </div>
        <div
          className={cn(
            "w-5 h-5 rounded-full flex items-center justify-center transition-colors duration-200",
            isHovered ? "bg-rose-600 text-white" : "bg-slate-100 text-slate-400"
          )}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
        </div>
      </div>
    </Link>
  );
}

// ── 3. Interactive Audio Waveform Card ────────────────────────────────

function AudioConverterVisual({ isHovered }: { isHovered: boolean }) {
  return (
    <div className="w-full h-full flex flex-col justify-between py-2 px-1">
      {/* 3-Step Codec Flow */}
      <div className="flex items-center justify-between gap-1.5 mt-2">
        <div className="flex-1 flex flex-col items-center py-2 px-1.5 rounded-xl bg-white border border-indigo-200/90 shadow-xs">
          <span className="text-[11px] font-mono font-black text-indigo-700">FLAC</span>
          <span className="text-[8px] font-mono text-indigo-500/80">24b · 96k</span>
        </div>

        <div className="flex flex-col items-center gap-0.5 px-1">
          <div className="flex items-center gap-1">
            <span className={cn("w-1.5 h-1.5 rounded-full transition-all duration-300", isHovered ? "bg-indigo-600 shadow-[0_0_8px_rgba(99,102,241,0.5)] scale-125" : "bg-indigo-300")} />
            <span className={cn("w-1.5 h-1.5 rounded-full transition-all duration-300 delay-100", isHovered ? "bg-indigo-600 shadow-[0_0_8px_rgba(99,102,241,0.5)] scale-125" : "bg-indigo-300")} />
            <span className={cn("w-1.5 h-1.5 rounded-full transition-all duration-300 delay-200", isHovered ? "bg-indigo-600 shadow-[0_0_8px_rgba(99,102,241,0.5)] scale-125" : "bg-indigo-300")} />
          </div>
          <span className="text-[7px] font-mono font-bold text-indigo-600 tracking-widest uppercase mt-0.5">WEB</span>
        </div>

        <div className="flex-1 flex flex-col items-center py-2 px-1.5 rounded-xl bg-white border border-emerald-200/90 shadow-xs">
          <span className="text-[11px] font-mono font-black text-emerald-700">MP3</span>
          <span className="text-[8px] font-mono text-emerald-600/80">320k (-75%)</span>
        </div>
      </div>

      <div className="w-full mt-2">
        <div className="flex justify-between items-center text-[8px] font-mono text-slate-500 mb-1">
          <span>Bitrate Conversion</span>
          <span className="text-indigo-600 font-bold">{isHovered ? "100% COMPLETE" : "READY"}</span>
        </div>
        <div className="w-full h-1.5 bg-slate-200/80 rounded-full overflow-hidden border border-slate-200">
          <div
            className={cn(
              "h-full bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500 transition-all duration-700 ease-out",
              isHovered ? "w-full" : "w-1/3"
            )}
          />
        </div>
      </div>

      <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-slate-500">
        <Zap className={cn("w-3 h-3", isHovered ? "text-indigo-600 animate-bounce" : "text-slate-400")} />
        <span>Audio Transcode Engine</span>
      </div>
    </div>
  );
}

// 대화면 쇼케이스 전용 Audio Converter Stage Visual (홈 비주얼 100% 승계 스케일업)
function AudioConverterStageVisual({ isHovered }: { isHovered: boolean }) {
  return (
    <div className="w-full h-full flex flex-col justify-between py-6 px-4 sm:px-8 max-w-2xl mx-auto select-none">
      {/* 3-Step Codec Flow (Large Scale) */}
      <div className="flex items-center justify-between gap-3 sm:gap-6 mt-4">
        {/* Source FLAC */}
        <div className="flex-1 flex flex-col items-center py-4 px-3 sm:px-5 rounded-2xl bg-white border border-indigo-200/90 shadow-sm transition-transform duration-300 hover:scale-102">
          <span className="text-sm sm:text-base font-mono font-black text-indigo-700 tracking-wider">FLAC</span>
          <span className="text-[11px] sm:text-xs font-mono text-indigo-500/90 font-semibold mt-0.5">24-bit · 96kHz</span>
          <span className="mt-1 px-2 py-0.5 rounded bg-indigo-50 text-[10px] font-mono text-indigo-600 font-bold border border-indigo-100">
            64.2 MB RAW
          </span>
        </div>

        {/* Data Stream Beam */}
        <div className="flex flex-col items-center gap-1.5 px-2">
          <div className="flex items-center gap-1.5">
            <span className={cn("w-2.5 h-2.5 rounded-full transition-all duration-300", isHovered ? "bg-indigo-600 shadow-[0_0_12px_rgba(99,102,241,0.8)] scale-125" : "bg-indigo-300")} />
            <span className={cn("w-2.5 h-2.5 rounded-full transition-all duration-300 delay-100", isHovered ? "bg-indigo-600 shadow-[0_0_12px_rgba(99,102,241,0.8)] scale-125" : "bg-indigo-300")} />
            <span className={cn("w-2.5 h-2.5 rounded-full transition-all duration-300 delay-200", isHovered ? "bg-indigo-600 shadow-[0_0_12px_rgba(99,102,241,0.8)] scale-125" : "bg-indigo-300")} />
          </div>
          <span className="text-[9px] sm:text-[10px] font-mono font-black text-indigo-600 tracking-widest uppercase">
            WEB PIPELINE
          </span>
        </div>

        {/* Target MP3 */}
        <div className="flex-1 flex flex-col items-center py-4 px-3 sm:px-5 rounded-2xl bg-white border border-emerald-200/90 shadow-sm transition-transform duration-300 hover:scale-102">
          <span className="text-sm sm:text-base font-mono font-black text-emerald-700 tracking-wider">MP3</span>
          <span className="text-[11px] sm:text-xs font-mono text-emerald-600/90 font-semibold mt-0.5">320kbps · CBR</span>
          <span className="mt-1 px-2 py-0.5 rounded bg-emerald-50 text-[10px] font-mono text-emerald-600 font-bold border border-emerald-100">
            7.1 MB (-89%)
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full my-6 bg-white/70 p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
        <div className="flex justify-between items-center text-xs font-mono text-slate-600 mb-2 font-semibold">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            <span>Bitrate Transcoding Engine</span>
          </div>
          <span className="text-indigo-600 font-bold font-mono">
            {isHovered ? "100% TRANSCODING COMPLETE" : "STANDBY · READY"}
          </span>
        </div>
        <div className="w-full h-3 bg-slate-200/80 rounded-full overflow-hidden border border-slate-200 relative">
          <div
            className={cn(
              "h-full bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500 transition-all duration-700 ease-out rounded-full relative",
              isHovered ? "w-full shadow-[0_0_12px_rgba(16,185,129,0.5)]" : "w-1/3"
            )}
          >
            <div className="absolute inset-0 bg-white/20 animate-[shimmer_1.5s_infinite]" />
          </div>
        </div>
      </div>

      {/* Sub Info */}
      <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-600 pb-2">
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200/80 shadow-2xs">
          <Zap className={cn("w-3.5 h-3.5", isHovered ? "text-indigo-600 animate-bounce" : "text-slate-400")} />
          <span className="font-bold">Audio Transcode Engine</span>
        </div>
        <div className="px-3 py-1 rounded-full bg-white border border-slate-200/80 shadow-2xs font-bold text-emerald-600">
          ✓ Discrete 2ch Stereo
        </div>
        <div className="px-3 py-1 rounded-full bg-white border border-slate-200/80 shadow-2xs font-bold text-slate-500">
          ID3v2 Tags Preserved
        </div>
      </div>
    </div>
  );
}

function AudioCutterVisual({ isHovered }: { isHovered: boolean }) {
  const waveform = [15, 25, 40, 30, 50, 70, 85, 95, 80, 65, 90, 75, 60, 85, 95, 70, 55, 80, 90, 60, 45, 75, 85, 65, 50, 40, 30, 20, 35, 25, 15, 10];

  return (
    <div className="w-full h-full flex flex-col justify-between py-1.5 px-1">
      <div className="flex items-center justify-between text-[8px] font-mono text-amber-700/80 border-b border-amber-200 pb-1">
        <span>00:10.00</span>
        <span className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 font-bold border border-amber-300 shadow-2xs">
          TRIM REGION · 34.2s
        </span>
        <span>00:50.00</span>
      </div>

      <div className="relative flex items-center h-16 w-full my-1">
        <div
          className={cn(
            "absolute inset-y-0 left-[22%] right-[22%] bg-amber-500/10 border-y-2 border-amber-400 rounded-xs transition-all duration-300",
            isHovered && "bg-amber-500/20 shadow-[0_0_12px_rgba(245,158,11,0.15)]"
          )}
        />

        <div className="absolute top-0 bottom-0 left-[22%] w-1.5 bg-amber-500 rounded-l shadow-xs flex items-center justify-center -translate-x-full">
          <div className="w-0.5 h-4 bg-white rounded-full" />
        </div>

        <div className="absolute top-0 bottom-0 right-[22%] w-1.5 bg-amber-500 rounded-r shadow-xs flex items-center justify-center translate-x-full">
          <div className="w-0.5 h-4 bg-white rounded-full" />
        </div>

        <div
          className={cn(
            "absolute top-0 bottom-0 w-0.5 bg-rose-500 shadow-xs transition-all duration-1000 ease-linear pointer-events-none",
            isHovered ? "left-[75%]" : "left-[25%]"
          )}
        >
          <div className="w-2 h-2 -translate-x-[3px] bg-rose-500 rotate-45" />
        </div>

        <div className="flex items-center gap-0.5 w-full h-full justify-between px-1">
          {waveform.map((h, i) => {
            const isInside = i >= 7 && i <= 24;
            return (
              <div
                key={i}
                className={cn(
                  "flex-1 rounded-full transition-all duration-300",
                  isInside
                    ? isHovered
                      ? "bg-amber-500 shadow-2xs scale-y-105"
                      : "bg-amber-400"
                    : "bg-slate-200"
                )}
                style={{ height: `${h}%` }}
              />
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between text-[8px] font-mono text-slate-500">
        <span className="flex items-center gap-1 text-amber-700 font-bold">
          <Scissors className="w-2.5 h-2.5" />
          <span>START: 00:14.25</span>
        </span>
        <span className="text-slate-400 font-medium">DAW Precision Cutter</span>
        <span className="text-amber-700 font-bold">END: 00:48.45</span>
      </div>
    </div>
  );
}

function AudioNormalizeVisual({ isHovered }: { isHovered: boolean }) {
  const leds = [1, 2, 3, 4, 5];
  return (
    <div className="w-full h-full flex flex-col justify-between py-1.5 px-1">
      <div className="flex items-center justify-between text-[8px] font-mono text-emerald-700 border-b border-emerald-200 pb-1">
        <span>EBU R128 · -14 LUFS</span>
        <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-800 font-bold border border-emerald-300 shadow-2xs">
          TRUE PEAK: -0.1 dBTP
        </span>
      </div>

      <div className="flex items-center justify-around gap-2 my-1">
        {/* Left: Before (-24 LUFS) */}
        <div className="flex-1 flex flex-col items-center bg-white p-1.5 rounded-lg border border-slate-200 shadow-2xs">
          <span className="text-[7px] font-mono text-slate-500 mb-1 font-bold">RAW (-24 LUFS)</span>
          <div className="flex gap-1 items-end h-8">
            {leds.map((_, i) => (
              <div key={i} className="w-1.5 h-full flex flex-col justify-end gap-0.5">
                <div className="w-full h-1.5 rounded-xs bg-slate-200" />
                <div className="w-full h-1.5 rounded-xs bg-emerald-500/60" />
              </div>
            ))}
          </div>
          <span className="text-[7px] font-mono text-slate-400 mt-1">LOW OUTPUT</span>
        </div>

        <div className="text-emerald-600 text-xs font-black">➔</div>

        {/* Right: After (-14 LUFS Normalized) */}
        <div className="flex-1 flex flex-col items-center bg-emerald-50/70 p-1.5 rounded-lg border border-emerald-200 shadow-2xs">
          <span className="text-[7px] font-mono text-emerald-800 font-bold mb-1">BOOST (-14 LUFS)</span>
          <div className="flex gap-1 items-end h-8">
            {leds.map((_, i) => {
              const activeCount = isHovered ? (i > 3 ? 5 : 6) : 4;
              return (
                <div key={i} className="w-1.5 h-full flex flex-col justify-end gap-0.5">
                  <div className={cn("w-full h-1 rounded-xs transition-colors", activeCount >= 6 ? "bg-rose-500 shadow-2xs" : "bg-slate-200")} />
                  <div className={cn("w-full h-1 rounded-xs transition-colors", activeCount >= 5 ? "bg-amber-400 shadow-2xs" : "bg-slate-200")} />
                  <div className={cn("w-full h-1 rounded-xs transition-colors", activeCount >= 4 ? "bg-emerald-500" : "bg-slate-200")} />
                  <div className={cn("w-full h-1 rounded-xs transition-colors", activeCount >= 3 ? "bg-emerald-500" : "bg-slate-200")} />
                  <div className={cn("w-full h-1 rounded-xs transition-colors", activeCount >= 2 ? "bg-emerald-600" : "bg-slate-200")} />
                  <div className={cn("w-full h-1 rounded-xs transition-colors", activeCount >= 1 ? "bg-emerald-700" : "bg-slate-200")} />
                </div>
              );
            })}
          </div>
          <span className="text-[7px] font-mono text-emerald-800 font-bold mt-1">
            {isHovered ? "+10.2 dB GAIN" : "NORMALIZED"}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[8px] font-mono text-slate-500">
        <span className="text-emerald-700 font-bold">BALANCED LEVEL</span>
        <span className="text-slate-400">Broadcast Limiter</span>
        <span className="text-amber-700 font-bold">Loudness Target</span>
      </div>
    </div>
  );
}

function AudioFadeVisual({ isHovered }: { isHovered: boolean }) {
  return (
    <div className="w-full h-full flex flex-col justify-between py-1.5 px-1">
      <div className="flex items-center justify-between text-[8px] font-mono text-sky-700 border-b border-sky-200 pb-1">
        <span className="text-sky-700 font-bold">FADE-IN · 2.5s</span>
        <span className="text-slate-400">ENVELOPE CURVE</span>
        <span className="text-sky-700 font-bold">FADE-OUT · 3.2s</span>
      </div>

      <div className="relative w-full h-16 my-1">
        <svg viewBox="0 0 200 60" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="fadeGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0284c7" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <path
            d="M 0 55 Q 35 55 50 15 L 150 15 Q 165 15 200 55 Z"
            fill="url(#fadeGradient)"
          />
          <path
            d="M 0 55 Q 35 55 50 15 L 150 15 Q 165 15 200 55"
            fill="none"
            stroke="#0284c7"
            strokeWidth="2.5"
            strokeLinecap="round"
            className={isHovered ? "filter drop-shadow-[0_2px_4px_rgba(2,132,199,0.3)]" : ""}
          />
          <circle cx="0" cy="55" r="3" fill="#0369a1" />
          <circle cx="50" cy="15" r="3.5" fill="#0284c7" />
          <circle cx="150" cy="15" r="3.5" fill="#0284c7" />
          <circle cx="200" cy="55" r="3" fill="#0369a1" />
          {isHovered && (
            <circle cx="100" cy="15" r="4.5" fill="#0284c7" className="animate-ping" />
          )}
        </svg>
        <div className="absolute top-1/2 left-0 right-0 h-px border-b border-dashed border-sky-200 pointer-events-none" />
      </div>

      <div className="flex items-center justify-between text-[8px] font-mono text-slate-500">
        <span className="text-sky-700 font-semibold">S-Curve In</span>
        <span className="text-slate-400">Smooth Zero-Crossing</span>
        <span className="text-sky-700 font-semibold">Exp Out</span>
      </div>
    </div>
  );
}

function playPreviewSynth(freq: number) {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    if (ctx.state === "suspended") {
      ctx.resume();
    }
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gainNode.gain.setValueAtTime(0.001, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.28);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.3);
    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 400);
  } catch {
    // AudioContext 보안 예외 방어
  }
}

function AudioGainVisual({ isHovered }: { isHovered: boolean }) {
  const [gainVal, setGainVal] = useState<number>(6.0);
  const gainPresets = [0.0, 3.0, 6.0, 9.0, 12.0, 15.0];

  const handleKnobClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const nextIdx = (gainPresets.indexOf(gainVal) + 1) % gainPresets.length;
    setGainVal(gainPresets[nextIdx]);
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.stopPropagation();
    setGainVal((prev) => {
      const step = e.deltaY < 0 ? 0.5 : -0.5;
      const next = Math.round((prev + step) * 10) / 10;
      return Math.min(18.0, Math.max(-12.0, next));
    });
  };

  const rotationDeg = ((gainVal - 3.0) / 15.0) * 90;
  const dashLength = Math.max(30, Math.min(230, Math.round(((gainVal + 12) / 30) * 210)));

  return (
    <div
      className="w-full h-full flex flex-col justify-between py-1.5 px-1"
      onWheel={handleWheel}
    >
      <div className="flex items-center justify-between text-[8px] font-mono text-purple-700/80 border-b border-purple-200 pb-1">
        <span>PRE-AMP GAIN</span>
        <span className="px-1.5 py-0.5 rounded bg-purple-50 text-purple-800 font-bold border border-purple-300 shadow-2xs">
          32-BIT FLOAT
        </span>
        <span className="text-[7px] text-purple-700 bg-purple-50 px-1 rounded border border-purple-200">
          CLICK/SCROLL
        </span>
      </div>

      <div className="relative flex items-center justify-center h-16 my-1">
        <button
          type="button"
          onClick={handleKnobClick}
          className="relative w-16 h-16 rounded-full flex items-center justify-center cursor-pointer group focus:outline-none"
          title="Click to cycle gain or scroll wheel to adjust"
        >
          <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full -rotate-90">
            <circle cx="50" cy="50" r="42" fill="none" stroke="#e2e8f0" strokeWidth="6" strokeDasharray="210 264" strokeLinecap="round" />
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="#a855f7"
              strokeWidth="6"
              strokeDasharray={`${dashLength} 264`}
              strokeLinecap="round"
              className="transition-all duration-300 ease-out filter drop-shadow-[0_2px_4px_rgba(168,85,247,0.3)]"
            />
          </svg>

          <div
            style={{ transform: `rotate(${rotationDeg}deg)` }}
            className="w-11 h-11 rounded-full bg-gradient-to-br from-white via-slate-50 to-slate-100 border border-slate-200 shadow-md flex flex-col items-center justify-center transition-transform duration-300 ease-out group-hover:border-purple-400 group-hover:shadow-[0_0_12px_rgba(168,85,247,0.25)]"
          >
            <div className="w-0.5 h-2 bg-purple-600 rounded-full mb-0.5 shadow-2xs" />
            <span className="text-[10px] font-mono font-black text-slate-900 leading-none mt-0.5">
              {gainVal > 0 ? `+${gainVal.toFixed(1)}` : gainVal.toFixed(1)}
            </span>
            <span className="text-[6px] font-mono text-purple-700 font-bold leading-none">dB</span>
          </div>
        </button>
      </div>

      <div className="flex items-center justify-between text-[8px] font-mono text-slate-500">
        <span className="text-purple-700 font-bold">-24 dB</span>
        <span className="text-slate-400">Precision Analog Dial</span>
        <span className="text-purple-700 font-bold">+18 dB MAX</span>
      </div>
    </div>
  );
}

function AudioSpeedVisual({ isHovered }: { isHovered: boolean }) {
  return (
    <div className="w-full h-full flex flex-col justify-between py-1.5 px-1">
      <div className="flex items-center justify-between text-[8px] font-mono text-lime-800/80 border-b border-lime-200 pb-1">
        <span>TIME-STRETCH</span>
        <span className="px-1.5 py-0.5 rounded bg-lime-50 text-lime-800 font-bold border border-lime-300 shadow-2xs">
          PITCH LOCKED
        </span>
        <span>BPM 120 ➔ 150</span>
      </div>

      <div className="relative flex items-center justify-between px-2 h-16 my-1">
        <div className={cn(
          "w-11 h-11 rounded-full border-2 border-lime-500/80 bg-white shadow-xs flex items-center justify-center transition-transform duration-1000",
          isHovered ? "rotate-360 border-lime-600 shadow-[0_0_10px_rgba(132,204,22,0.25)]" : ""
        )}>
          <div className="w-3.5 h-3.5 rounded-full border border-lime-500/50 flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-lime-600" />
          </div>
          <div className="absolute inset-x-1.5 h-0.5 bg-lime-500/40" />
          <div className="absolute inset-y-1.5 w-0.5 bg-lime-500/40" />
        </div>

        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center gap-1">
            {["0.75x", "1.0x", "1.25x", "1.5x"].map((spd, i) => (
              <span
                key={spd}
                className={cn(
                  "px-1 py-0.5 rounded text-[7px] font-mono transition-colors",
                  i === (isHovered ? 2 : 1)
                    ? "bg-lime-600 text-white font-black shadow-2xs"
                    : "bg-slate-100 text-slate-600 border border-slate-200"
                )}
              >
                {spd}
              </span>
            ))}
          </div>
          <span className="text-[7px] font-mono text-lime-800 font-bold">
            {isHovered ? "SPEED: 1.25x (+25%)" : "SPEED: 1.0x (NORMAL)"}
          </span>
        </div>

        <div className={cn(
          "w-11 h-11 rounded-full border-2 border-lime-500/80 bg-white shadow-xs flex items-center justify-center transition-transform duration-1000",
          isHovered ? "rotate-360 border-lime-600 shadow-[0_0_10px_rgba(132,204,22,0.25)]" : ""
        )}>
          <div className="w-3.5 h-3.5 rounded-full border border-lime-500/50 flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-lime-600" />
          </div>
          <div className="absolute inset-x-1.5 h-0.5 bg-lime-500/40" />
          <div className="absolute inset-y-1.5 w-0.5 bg-lime-500/40" />
        </div>
      </div>

      <div className="flex items-center justify-between text-[8px] font-mono text-slate-500">
        <span className="text-lime-800 font-bold">0.5x SLOW</span>
        <span className="text-slate-400">Formant Preservation</span>
        <span className="text-lime-800 font-bold">2.0x FAST</span>
      </div>
    </div>
  );
}

function AudioPitchVisual({ isHovered }: { isHovered: boolean }) {
  const [activeNote, setActiveNote] = useState<string | null>(null);
  const [activeFreq, setActiveFreq] = useState<number | null>(null);

  const keys = [
    { note: "C", freq: 261.63, isBlack: false },
    { note: "C#", freq: 277.18, isBlack: true },
    { note: "D", freq: 293.66, isBlack: false },
    { note: "D#", freq: 311.13, isBlack: true },
    { note: "E", freq: 329.63, isBlack: false },
    { note: "F", freq: 349.23, isBlack: false },
    { note: "F#", freq: 369.99, isBlack: true },
    { note: "G", freq: 392.00, isBlack: false },
  ];

  const handleKeyClick = (e: React.MouseEvent, note: string, freq: number) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveNote(note);
    setActiveFreq(freq);
    playPreviewSynth(freq);
    setTimeout(() => {
      setActiveNote((curr) => (curr === note ? null : curr));
    }, 280);
  };

  return (
    <div className="w-full h-full flex flex-col justify-between py-1.5 px-1">
      <div className="flex items-center justify-between text-[8px] font-mono text-pink-700/80 border-b border-pink-200 pb-1">
        <span>SEMITONE SHIFTER</span>
        <span className={cn(
          "px-1.5 py-0.5 rounded font-bold border transition-all duration-200",
          activeNote
            ? "bg-pink-500 text-white border-pink-400 shadow-[0_0_8px_#ec4899] animate-pulse"
            : isHovered
            ? "bg-pink-50 text-pink-800 border-pink-300"
            : "bg-slate-100 text-slate-700 border-slate-200"
        )}>
          {activeNote ? `♪ ${activeNote}4 (${Math.round(activeFreq || 0)}Hz)` : isHovered ? "♯ +2 SEMITONES" : "±0 NATURAL KEY"}
        </span>
        <span className="text-[7px] text-pink-700 bg-pink-50 px-1 rounded border border-pink-200">
          TAP TO PLAY
        </span>
      </div>

      <div className="relative flex items-center justify-center h-16 my-1">
        <div className="relative flex h-14 bg-white p-1 rounded-lg border border-slate-200 shadow-xs">
          {keys.map((k, idx) => {
            const isPlaying = activeNote === k.note;
            const isAutoHighlight = !activeNote && (isHovered ? k.note === "D" : k.note === "C");
            return (
              <button
                key={idx}
                type="button"
                onClick={(e) => handleKeyClick(e, k.note, k.freq)}
                className={cn(
                  "relative flex flex-col justify-end items-center px-1.5 pb-1 rounded-xs transition-all duration-150 border-r border-slate-200 cursor-pointer select-none active:scale-95",
                  k.isBlack
                    ? "bg-slate-800 text-white h-8 -mx-1 z-10 w-3 hover:bg-slate-700"
                    : "bg-slate-50 text-slate-800 h-full w-4.5 hover:bg-white",
                  isAutoHighlight && "bg-pink-500 text-white shadow-xs font-black z-20 scale-105",
                  isPlaying && "bg-gradient-to-t from-pink-600 to-rose-500 text-white shadow-md font-black z-30 translate-y-0.5 scale-95"
                )}
                title={`Play ${k.note} (${Math.round(k.freq)}Hz)`}
              >
                <span className="text-[6px] font-mono font-bold pointer-events-none">{k.note}</span>
              </button>
            );
          })}
        </div>

        {activeNote && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="w-16 h-16 rounded-full border-2 border-pink-400 shadow-[0_0_20px_#ec4899] animate-ping" />
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-[8px] font-mono text-slate-500">
        <span className="text-pink-700 font-bold">-12 SEMI</span>
        <span className="text-slate-400 text-[7px]">Click Keys for Synth Audio</span>
        <span className="text-pink-700 font-bold">+12 SEMI</span>
      </div>
    </div>
  );
}

function AudioChannelsVisual({ isHovered }: { isHovered: boolean }) {
  const leftWave = [30, 60, 90, 45, 80, 50, 70, 40, 85, 60, 35, 75];
  const rightWave = [50, 70, 40, 85, 60, 35, 75, 30, 60, 90, 45, 80];

  return (
    <div className="w-full h-full flex flex-col justify-between py-1.5 px-1">
      <div className="flex items-center justify-between text-[8px] font-mono text-sky-700/80 border-b border-sky-200 pb-1">
        <span className="text-sky-700 font-bold">LEFT CH (45°L)</span>
        <span className="px-1.5 py-0.5 rounded bg-sky-50 text-sky-800 font-bold border border-sky-300 shadow-2xs">
          {isHovered ? "3D SPATIAL STEREO" : "DUAL MONO MERGE"}
        </span>
        <span className="text-sky-700 font-bold">RIGHT CH (45°R)</span>
      </div>

      <div className="flex flex-col justify-around h-16 my-1 gap-1">
        <div className="flex items-center gap-1 h-6 bg-white px-2 rounded border border-slate-200 shadow-2xs">
          <span className="text-[7px] font-mono font-bold text-sky-600 w-3">L</span>
          <div className="flex items-center gap-1 flex-1 h-full">
            {leftWave.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-full bg-sky-500 transition-all duration-300"
                style={{ height: `${h * (isHovered ? 0.9 : 0.6)}%` }}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1 h-6 bg-white px-2 rounded border border-slate-200 shadow-2xs">
          <span className="text-[7px] font-mono font-bold text-blue-600 w-3">R</span>
          <div className="flex items-center gap-1 flex-1 h-full">
            {rightWave.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-full bg-blue-600 transition-all duration-300"
                style={{ height: `${h * (isHovered ? 0.9 : 0.6)}%` }}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[8px] font-mono text-slate-500">
        <span className="text-sky-700 font-semibold">Phase In-Sync</span>
        <span className="text-slate-400">Pan & Balance Studio</span>
        <span className="text-sky-700 font-semibold">Stereo Expand</span>
      </div>
    </div>
  );
}

function DefaultEqualizerVisual({ isHovered, bitrate }: { isHovered: boolean; bitrate: string }) {
  const bars = [18, 35, 55, 80, 45, 60, 95, 70, 40, 85, 60, 30, 75, 90, 50, 65, 40, 80, 60, 45, 30, 50, 40, 20];
  return (
    <>
      <div className="flex items-end gap-1 h-16 w-full justify-center px-4">
        {bars.map((height, idx) => {
          const dynamicHeight = isHovered
            ? Math.min(100, Math.max(15, (height * (idx % 2 === 0 ? 1.2 : 0.8) + (idx * 5)) % 95))
            : height * 0.55;

          return (
            <div
              key={idx}
              className={cn(
                "w-1 rounded-full transition-all duration-200",
                isHovered ? "bg-emerald-500 shadow-2xs" : "bg-slate-200"
              )}
              style={{
                height: `${dynamicHeight}%`,
                transitionDelay: isHovered ? `${idx * 15}ms` : "0ms",
              }}
            />
          );
        })}
      </div>
      <div className="mt-3 flex items-center gap-2 text-slate-600 text-xs font-mono">
        <Volume2 className={cn("w-3.5 h-3.5", isHovered ? "text-emerald-600 animate-pulse" : "text-slate-400")} />
        <span>{bitrate} Audio Engine</span>
      </div>
    </>
  );
}

export interface AudioCanvasViewProps {
  type?: "converter" | "cutter" | "normalize" | "fade" | "gain" | "speed" | "pitch" | "channels" | "default";
  badge?: string;
  bitrate?: string;
  isPlaying?: boolean;
  className?: string;
  isStage?: boolean;
  onClick?: () => void;
}

export function AudioCanvasView({
  type = "default",
  badge = "Audio Hi-Fi",
  bitrate = "320 kbps",
  isPlaying: controlledIsPlaying,
  className,
  isStage = false,
  onClick,
}: AudioCanvasViewProps) {
  const [internalIsHovered, setInternalIsHovered] = useState(false);
  const isHovered = controlledIsPlaying !== undefined ? controlledIsPlaying : internalIsHovered;

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setInternalIsHovered(true)}
      onMouseLeave={() => setInternalIsHovered(false)}
      className={cn(
        "relative w-full flex flex-col items-center justify-center select-none overflow-hidden transition-all duration-300",
        isStage ? "h-full min-h-[360px] sm:min-h-[460px] md:min-h-[520px] p-6 sm:p-10" : "h-44 p-5",
        type === "converter" && "bg-gradient-to-br from-indigo-50/70 via-white to-slate-50",
        type === "cutter" && "bg-gradient-to-br from-amber-50/70 via-white to-slate-50",
        type === "normalize" && "bg-gradient-to-br from-emerald-50/70 via-white to-slate-50",
        type === "fade" && "bg-gradient-to-br from-sky-50/70 via-white to-slate-50",
        type === "gain" && "bg-gradient-to-br from-purple-50/70 via-white to-slate-50",
        type === "speed" && "bg-gradient-to-br from-lime-50/70 via-white to-slate-50",
        type === "pitch" && "bg-gradient-to-br from-pink-50/70 via-white to-slate-50",
        type === "channels" && "bg-gradient-to-br from-blue-50/70 via-white to-slate-50",
        type === "default" && "bg-gradient-to-br from-slate-50 via-white to-emerald-50/40",
        className
      )}
    >
      {/* Audio Badge */}
      <div className={cn("absolute flex items-center gap-1.5 z-10", isStage ? "top-4 right-4 sm:top-6 sm:right-6" : "top-2.5 right-2.5")}>
        <span className={cn(
          "rounded-md backdrop-blur-md font-mono font-bold text-white uppercase tracking-wider shadow-2xs",
          isStage ? "px-3 py-1 text-xs" : "px-2 py-0.5 text-[10px]",
          type === "converter" && "bg-indigo-600",
          type === "cutter" && "bg-amber-600",
          type === "normalize" && "bg-emerald-600",
          type === "fade" && "bg-sky-600",
          type === "gain" && "bg-purple-600",
          type === "speed" && "bg-lime-600",
          type === "pitch" && "bg-pink-600",
          type === "channels" && "bg-blue-600",
          type === "default" && "bg-emerald-600"
        )}>
          {badge}
        </span>
      </div>

      {/* Body Visual Selector */}
      {type === "converter" && (isStage ? <AudioConverterStageVisual isHovered={isHovered} /> : <AudioConverterVisual isHovered={isHovered} />)}
      {type === "cutter" && <AudioCutterVisual isHovered={isHovered} />}
      {type === "normalize" && <AudioNormalizeVisual isHovered={isHovered} />}
      {type === "fade" && <AudioFadeVisual isHovered={isHovered} />}
      {type === "gain" && <AudioGainVisual isHovered={isHovered} />}
      {type === "speed" && <AudioSpeedVisual isHovered={isHovered} />}
      {type === "pitch" && <AudioPitchVisual isHovered={isHovered} />}
      {type === "channels" && <AudioChannelsVisual isHovered={isHovered} />}
      {type === "default" && <DefaultEqualizerVisual isHovered={isHovered} bitrate={bitrate} />}
    </div>
  );
}

function InteractiveAudioCard({
  title,
  route,
  bitrate = "320 kbps",
  badge = "Audio Hi-Fi",
  type = "default",
  onClick,
}: {
  title: string;
  route: string;
  bitrate?: string;
  badge?: string;
  type?: "converter" | "cutter" | "normalize" | "fade" | "gain" | "speed" | "pitch" | "channels" | "default";
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      to={route}
      onClick={onClick}
      className="group flex flex-col bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:-translate-y-0.5 hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/20 hover:shadow-[0_6px_20px_-4px_rgba(255,66,0,0.12)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] select-none cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <AudioCanvasView
        type={type}
        badge={badge}
        bitrate={bitrate}
        isPlaying={isHovered}
        isStage={false}
      />

      <div className="p-3.5 flex items-center justify-between bg-white border-t border-slate-100">
        <div className="flex items-center gap-2">
          <div className={cn(
            "w-6 h-6 rounded-md flex items-center justify-center",
            type === "converter" && "bg-indigo-50 text-indigo-600",
            type === "cutter" && "bg-amber-50 text-amber-600",
            type === "normalize" && "bg-emerald-50 text-emerald-600",
            type === "fade" && "bg-cyan-50 text-cyan-600",
            type === "gain" && "bg-purple-50 text-purple-600",
            type === "speed" && "bg-lime-50 text-lime-600",
            type === "pitch" && "bg-pink-50 text-pink-600",
            type === "channels" && "bg-sky-50 text-sky-600",
            type === "default" && "bg-emerald-50 text-emerald-600"
          )}>
            <Music className="w-3.5 h-3.5" />
          </div>
          <span className={cn(
            "text-xs font-bold text-slate-800 transition-colors",
            type === "converter" && "group-hover:text-indigo-600",
            type === "cutter" && "group-hover:text-amber-600",
            type === "normalize" && "group-hover:text-emerald-600",
            type === "fade" && "group-hover:text-cyan-600",
            type === "gain" && "group-hover:text-purple-600",
            type === "speed" && "group-hover:text-lime-600",
            type === "pitch" && "group-hover:text-pink-600",
            type === "channels" && "group-hover:text-sky-600",
            type === "default" && "group-hover:text-emerald-600"
          )}>
            {title}
          </span>
        </div>
        <div className={cn(
          "w-5 h-5 rounded-full bg-slate-100 text-slate-400 group-hover:text-white flex items-center justify-center transition-colors",
          type === "converter" && "group-hover:bg-indigo-600",
          type === "cutter" && "group-hover:bg-amber-600",
          type === "normalize" && "group-hover:bg-emerald-600",
          type === "fade" && "group-hover:bg-cyan-600",
          type === "gain" && "group-hover:bg-purple-600",
          type === "speed" && "group-hover:bg-lime-600",
          type === "pitch" && "group-hover:bg-pink-600",
          type === "channels" && "group-hover:bg-sky-600",
          type === "default" && "group-hover:bg-emerald-600"
        )}>
          <CheckCircle2 className="w-3.5 h-3.5" />
        </div>
      </div>
    </Link>
  );
}

export type PdfVisualType =
  | "sign"
  | "merge"
  | "split"
  | "compress"
  | "protect"
  | "unlock"
  | "word"
  | "numbering";

// 1. Sign PDF (전자서명 & 인감 직인)
function PdfSignVisual({ isHovered }: { isHovered: boolean }) {
  return (
    <div className="w-full h-full flex items-center justify-center p-2">
      <div className={cn(
        "relative w-44 h-34 bg-white rounded-lg border border-slate-200/90 shadow-[0_4px_12px_rgba(0,0,0,0.05)] p-3 flex flex-col justify-between transition-all duration-300",
        isHovered && "-translate-y-1 shadow-md border-blue-300"
      )}>
        <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-[8px] font-mono font-black text-slate-700 tracking-wider">OFFICIAL CONTRACT</span>
          </div>
          <span className="text-[7px] font-mono font-bold text-blue-600 bg-blue-50 px-1 py-0.5 rounded">
            DOCX-2026
          </span>
        </div>

        <div className="space-y-1.5 my-1">
          <div className="w-full h-1 bg-slate-100 rounded-full" />
          <div className="w-4/5 h-1 bg-slate-100 rounded-full" />
          <div className="w-2/3 h-1 bg-slate-100 rounded-full" />
        </div>

        <div className="flex items-end justify-between pt-1 border-t border-dashed border-slate-200">
          <div className="flex flex-col">
            <span className="text-[6px] font-mono text-slate-400">AUTHORIZED SIGNATURE</span>
            <svg
              className="w-20 h-5 text-blue-600 -my-0.5"
              viewBox="0 0 100 25"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path
                d="M 4,16 Q 16,3 28,15 T 52,10 Q 70,18 96,6"
                className={cn(
                  "transition-all duration-700 ease-out",
                  isHovered ? "stroke-dashoffset-0 opacity-100" : "opacity-75"
                )}
                strokeDasharray="120"
                strokeDashoffset={isHovered ? "0" : "20"}
              />
            </svg>
          </div>

          <div className={cn(
            "w-9 h-9 rounded-full border-2 border-red-500/90 bg-red-50/50 flex flex-col items-center justify-center text-red-600 transition-transform duration-300 rotate-[-8deg] shadow-xs",
            isHovered && "scale-110 rotate-[-12deg] bg-red-100/80 border-red-600"
          )}>
            <span className="text-[9px] font-black leading-none">印</span>
            <span className="text-[5px] font-mono font-bold tracking-tighter leading-none mt-0.5">SEAL</span>
          </div>
        </div>

        <div className="absolute -bottom-2 right-2 bg-emerald-600 text-white text-[7px] font-mono font-bold px-1.5 py-0.5 rounded-full shadow-xs flex items-center gap-0.5">
          <span>✓ SHA-256 VERIFIED</span>
        </div>
      </div>
    </div>
  );
}

// 2. PDF 병합 & 정렬 (3중 페이퍼 스택 & 오렌지 바인더)
function PdfMergeVisual({ isHovered }: { isHovered: boolean }) {
  return (
    <div className="w-full h-full flex items-center justify-center p-2">
      <div className="relative w-44 h-34 flex items-center justify-center">
        <div className={cn(
          "absolute w-28 h-26 bg-amber-50 rounded-lg border border-amber-200/90 shadow-xs p-2 flex flex-col justify-between transition-all duration-300",
          isHovered ? "-translate-x-8 -rotate-10" : "-translate-x-4 -rotate-6"
        )}>
          <span className="text-[7px] font-mono font-bold text-amber-700">DOC A · 3p</span>
          <div className="space-y-1">
            <div className="w-full h-1 bg-amber-200/60 rounded" />
            <div className="w-3/4 h-1 bg-amber-200/60 rounded" />
          </div>
          <span className="text-[6px] font-mono text-amber-600/70">REPORT.PDF</span>
        </div>

        <div className={cn(
          "absolute w-28 h-26 bg-orange-50 rounded-lg border border-orange-200/90 shadow-xs p-2 flex flex-col justify-between transition-all duration-300",
          isHovered ? "translate-x-8 rotate-10" : "translate-x-4 rotate-6"
        )}>
          <span className="text-[7px] font-mono font-bold text-orange-700">DOC B · 5p</span>
          <div className="space-y-1">
            <div className="w-full h-1 bg-orange-200/60 rounded" />
            <div className="w-2/3 h-1 bg-orange-200/60 rounded" />
          </div>
          <span className="text-[6px] font-mono text-orange-600/70">FINANCE.PDF</span>
        </div>

        <div className={cn(
          "relative z-10 w-32 h-28 bg-white rounded-lg border border-slate-200 shadow-md p-2.5 flex flex-col justify-between transition-all duration-300",
          isHovered ? "scale-105 border-orange-400 shadow-orange-500/15" : "scale-100"
        )}>
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-t-md bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[7px] font-mono font-black shadow-xs tracking-wider">
            BINDER CLAMP
          </div>

          <div className="flex items-center justify-between mt-1 border-b border-slate-100 pb-1">
            <span className="text-[8px] font-bold text-slate-800">MERGED BUNDLE</span>
            <span className="text-[7px] font-mono font-bold text-orange-600 bg-orange-50 px-1 rounded">12 PAGES</span>
          </div>

          <div className="space-y-1">
            <div className="w-full h-1 bg-slate-100 rounded" />
            <div className="w-4/5 h-1 bg-slate-100 rounded" />
            <div className="w-3/5 h-1 bg-slate-100 rounded" />
          </div>

          <div className="flex items-center justify-between text-[7px] font-mono text-slate-500 bg-slate-50 p-1 rounded border border-slate-100">
            <span>A + B + C</span>
            <span className="font-bold text-orange-600">✓ 1 UNIFIED PDF</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 3. PDF 분할 & 페이지 추출 (절취선 & 가위)
function PdfSplitVisual({ isHovered }: { isHovered: boolean }) {
  const pages = [
    { num: "P.1", isExtracted: false },
    { num: "P.2", isExtracted: true },
    { num: "P.3", isExtracted: true },
    { num: "P.4", isExtracted: false },
  ];

  return (
    <div className="w-full h-full flex flex-col justify-between py-2 px-1">
      <div className="flex items-center justify-between text-[8px] font-mono text-sky-600 border-b border-sky-100 pb-1">
        <span className="font-bold">PAGE SPLITTER & EXTRACT</span>
        <span className="bg-sky-50 text-sky-700 font-bold px-1.5 py-0.5 rounded border border-sky-200/60">
          {isHovered ? "EXTRACTING: 2 PAGES" : "P.2 ~ P.3 SELECTED"}
        </span>
      </div>

      <div className="relative flex items-center justify-center gap-1.5 h-20 my-1">
        {pages.map((p, i) => (
          <div
            key={i}
            className={cn(
              "relative w-9 h-16 rounded border flex flex-col justify-between p-1 transition-all duration-300",
              p.isExtracted
                ? "bg-sky-50/80 border-sky-400 shadow-md scale-105 z-10"
                : "bg-white border-slate-200 opacity-40 scale-95",
              p.isExtracted && isHovered && "-translate-y-2 border-sky-500 bg-sky-100/80 shadow-sky-400/20"
            )}
          >
            <div className="flex items-center justify-between">
              <span className={cn("text-[7px] font-mono font-bold", p.isExtracted ? "text-sky-800" : "text-slate-400")}>
                {p.num}
              </span>
              {p.isExtracted && <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />}
            </div>
            <div className="space-y-0.5">
              <div className={cn("w-full h-0.5 rounded", p.isExtracted ? "bg-sky-200" : "bg-slate-200")} />
              <div className={cn("w-3/4 h-0.5 rounded", p.isExtracted ? "bg-sky-200" : "bg-slate-200")} />
            </div>
            <span className={cn("text-[5px] font-mono text-center block", p.isExtracted ? "text-sky-600 font-bold" : "text-slate-300")}>
              {p.isExtracted ? "KEEP" : "SKIP"}
            </span>
          </div>
        ))}

        <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center pointer-events-none">
          <div className="h-full border-l border-dashed border-sky-400/80" />
          <div className={cn(
            "absolute w-6 h-6 rounded-full bg-white border border-sky-300 shadow-xs flex items-center justify-center text-sky-600 transition-transform duration-300",
            isHovered && "rotate-45 scale-110"
          )}>
            <Scissors className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[7px] font-mono text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded">
        <span>SOURCE: 4 PGS</span>
        <span className="text-sky-600 font-bold">➔ NEW DOCUMENT (P.2-3)</span>
      </div>
    </div>
  );
}

// 4. PDF 용량 무손실 초압축 (슬림 프레스 & 다이어트 게이지)
function PdfCompressVisual({ isHovered }: { isHovered: boolean }) {
  return (
    <div className="w-full h-full flex flex-col justify-between py-2 px-1">
      <div className="flex items-center justify-between text-[8px] font-mono text-emerald-600 border-b border-emerald-100 pb-1">
        <span className="font-bold">SMART PDF COMPRESS</span>
        <span className="bg-emerald-50 text-emerald-700 font-bold px-1.5 py-0.5 rounded border border-emerald-200/60">
          -75% SHRINK
        </span>
      </div>

      <div className="relative flex items-center justify-between px-2 h-20 my-0.5">
        <div className="flex flex-col items-center gap-1">
          <div className="w-13 h-16 bg-slate-100 rounded-lg border-2 border-slate-300 shadow-xs p-1.5 flex flex-col justify-between">
            <span className="text-[6px] font-mono font-bold text-slate-500">ORIGINAL</span>
            <div className="space-y-1">
              <div className="w-full h-1 bg-slate-300 rounded" />
              <div className="w-full h-1 bg-slate-300 rounded" />
              <div className="w-3/4 h-1 bg-slate-300 rounded" />
            </div>
            <span className="text-[7px] font-mono font-black text-rose-500 bg-rose-50 px-1 py-0.5 rounded text-center">
              24.8 MB
            </span>
          </div>
        </div>

        <div className="flex flex-col items-center gap-1">
          <div className={cn(
            "w-8 h-8 rounded-full bg-emerald-50 border border-emerald-300 flex items-center justify-center text-emerald-600 shadow-xs transition-transform duration-300",
            isHovered ? "scale-115 bg-emerald-100" : "scale-100"
          )}>
            <span className="text-[9px] font-black">➔</span>
          </div>
          <span className="text-[7px] font-mono font-bold text-emerald-700">OPT-DPI</span>
        </div>

        <div className={cn(
          "w-13 h-16 bg-emerald-50/70 rounded-lg border-2 border-emerald-500 shadow-md p-1.5 flex flex-col justify-between transition-transform duration-300",
          isHovered && "scale-105 shadow-emerald-500/20"
        )}>
          <span className="text-[6px] font-mono font-bold text-emerald-700">OPTIMIZED</span>
          <div className="space-y-1">
            <div className="w-full h-1 bg-emerald-200 rounded" />
            <div className="w-4/5 h-1 bg-emerald-200 rounded" />
          </div>
          <span className="text-[7px] font-mono font-black text-emerald-700 bg-emerald-100 px-1 py-0.5 rounded text-center">
            6.2 MB
          </span>
        </div>
      </div>

      <div className="space-y-0.5">
        <div className="flex items-center justify-between text-[7px] font-mono text-slate-500">
          <span>Compress Ratio</span>
          <span className="text-emerald-600 font-bold">High (300 ➔ 150 DPI)</span>
        </div>
        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
          <div
            className={cn(
              "h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-700",
              isHovered ? "w-[75%]" : "w-[60%]"
            )}
          />
        </div>
      </div>
    </div>
  );
}

// 5. PDF 보안 암호화 (황동 메탈 자물쇠 & 마스킹)
function PdfProtectVisual({ isHovered }: { isHovered: boolean }) {
  return (
    <div className="w-full h-full flex items-center justify-center p-2">
      <div className={cn(
        "relative w-44 h-34 bg-white rounded-lg border border-amber-200/90 shadow-sm p-3 flex flex-col justify-between transition-all duration-300",
        isHovered && "-translate-y-1 border-amber-400 shadow-amber-500/15"
      )}>
        <div className="flex items-center justify-between border-b border-amber-100 pb-1">
          <span className="text-[8px] font-mono font-black text-amber-800">MIL-SPEC SECURITY</span>
          <span className="text-[7px] font-mono font-bold text-amber-700 bg-amber-50 px-1 py-0.5 rounded border border-amber-200">
            AES-256
          </span>
        </div>

        <div className="flex flex-col items-center justify-center my-0.5">
          <div className={cn(
            "w-10 h-10 rounded-full bg-gradient-to-br from-amber-100 to-amber-200 border border-amber-400/80 flex items-center justify-center text-amber-700 shadow-sm transition-transform duration-300",
            isHovered ? "scale-110 shadow-amber-500/30" : "scale-100"
          )}>
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
            </svg>
          </div>

          <div className="flex items-center gap-1 mt-1.5 px-3 py-0.5 bg-slate-900 rounded-full shadow-xs">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <span key={i} className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between text-[7px] font-mono text-slate-500 border-t border-slate-100 pt-1">
          <span>PRINT / COPY</span>
          <span className="text-amber-700 font-bold bg-amber-50 px-1 rounded">RESTRICTED</span>
        </div>
      </div>
    </div>
  );
}

// 6. PDF 암호 해제 & 보안 해제 (언락 자물쇠 & 텍스트 디블러)
function PdfUnlockVisual({ isHovered }: { isHovered: boolean }) {
  return (
    <div className="w-full h-full flex items-center justify-center p-2">
      <div className={cn(
        "relative w-44 h-34 bg-white rounded-lg border border-emerald-200/90 shadow-sm p-3 flex flex-col justify-between transition-all duration-300",
        isHovered && "-translate-y-1 border-emerald-400 shadow-emerald-500/15"
      )}>
        <div className="flex items-center justify-between border-b border-emerald-100 pb-1">
          <span className="text-[8px] font-mono font-black text-emerald-800">DECRYPT ENGINE</span>
          <span className="text-[7px] font-mono font-bold text-emerald-700 bg-emerald-50 px-1 py-0.5 rounded border border-emerald-200">
            UNLOCKED
          </span>
        </div>

        <div className="flex items-center gap-2 my-1">
          <div className={cn(
            "w-9 h-9 rounded-full bg-emerald-50 border border-emerald-400 flex items-center justify-center text-emerald-600 shadow-xs transition-transform duration-300 shrink-0",
            isHovered ? "rotate-[-10deg] scale-110" : "scale-100"
          )}>
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 17c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm6-9h-1V6c0-2.76-2.24-5-5-5-2.28 0-4.27 1.54-4.84 3.75-.14.54.18 1.08.72 1.23.53.14 1.08-.18 1.22-.72C9.44 3.86 10.63 3 12 3c1.66 0 3 1.34 3 3v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm0 12H6V10h12v10z"/>
            </svg>
          </div>

          <div className="flex-1 space-y-1 overflow-hidden">
            <div className={cn("w-full h-1 bg-slate-200 rounded transition-all duration-300", isHovered ? "blur-none" : "blur-xs")} />
            <div className={cn("w-4/5 h-1 bg-slate-800 rounded transition-all duration-300", isHovered ? "blur-none" : "blur-xs")} />
            <div className="w-3/4 h-1 bg-slate-400 rounded" />
          </div>
        </div>

        <div className="flex items-center justify-between text-[7px] font-mono text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
          <span>PERMISSIONS</span>
          <span className="font-bold">FULL ACCESS GRANTED</span>
        </div>
      </div>
    </div>
  );
}

// 7. PDF to Word 변환 (아크로뱃 레드 ➔ MS 워드 블루)
function PdfToWordVisual({ isHovered }: { isHovered: boolean }) {
  return (
    <div className="w-full h-full flex flex-col justify-between py-2 px-1">
      <div className="flex items-center justify-between text-[8px] font-mono text-blue-600 border-b border-blue-100 pb-1">
        <span className="font-bold">PDF ➔ DOCX CONVERTER</span>
        <span className="bg-blue-50 text-blue-700 font-bold px-1.5 py-0.5 rounded border border-blue-200/60">
          FORMAT PRESERVED
        </span>
      </div>

      <div className="relative flex items-center justify-between px-2 h-20 my-0.5">
        <div className="w-14 h-18 bg-rose-50 rounded-lg border-2 border-rose-400 shadow-xs p-1.5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[8px] font-mono font-black text-rose-600">PDF</span>
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
          </div>
          <div className="space-y-1">
            <div className="w-full h-0.5 bg-rose-200 rounded" />
            <div className="w-3/4 h-0.5 bg-rose-200 rounded" />
            <div className="w-4/5 h-0.5 bg-rose-200 rounded" />
          </div>
          <span className="text-[6px] font-mono text-rose-500 font-bold">STATIC DOC</span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <div className={cn(
            "w-8 h-8 rounded-full bg-blue-50 border border-blue-300 flex items-center justify-center text-blue-600 shadow-xs transition-transform duration-500",
            isHovered ? "rotate-180 bg-blue-100" : "rotate-0"
          )}>
            <span className="text-[10px] font-black">➔</span>
          </div>
          <span className="text-[6px] font-mono text-slate-400 font-bold">OCR ENGINE</span>
        </div>

        <div className={cn(
          "w-14 h-18 bg-blue-50 rounded-lg border-2 border-blue-500 shadow-md p-1.5 flex flex-col justify-between transition-transform duration-300",
          isHovered && "scale-105 shadow-blue-500/20"
        )}>
          <div className="flex items-center justify-between">
            <span className="text-[8px] font-mono font-black text-blue-700">DOCX</span>
            <span className="text-[6px] font-bold text-white bg-blue-600 px-1 rounded">W</span>
          </div>
          <div className="space-y-1">
            <div className="w-full h-0.5 bg-blue-300 rounded" />
            <div className="w-4/5 h-0.5 bg-blue-300 rounded" />
            <div className="w-2/3 h-0.5 bg-blue-300 rounded" />
          </div>
          <span className="text-[6px] font-mono text-blue-600 font-bold">EDITABLE</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[7px] font-mono text-slate-500 bg-slate-50 px-1.5 py-0.5 rounded">
        <span>Typography & Tables</span>
        <span className="text-blue-600 font-bold">Vector Layout</span>
      </div>
    </div>
  );
}

// 8. PDF 페이지 번호 일괄 삽입 (듀얼 스프레드 & 넘버링)
function PdfNumberingVisual({ isHovered }: { isHovered: boolean }) {
  return (
    <div className="w-full h-full flex flex-col justify-between py-2 px-1">
      <div className="flex items-center justify-between text-[8px] font-mono text-purple-600 border-b border-purple-100 pb-1">
        <span className="font-bold">PAGE NUMBERING</span>
        <span className="bg-purple-50 text-purple-700 font-bold px-1.5 py-0.5 rounded border border-purple-200/60">
          AUTO INDEX 1~N
        </span>
      </div>

      <div className="relative flex items-center justify-center gap-2 h-20 my-0.5">
        <div className={cn(
          "w-18 h-18 bg-white rounded-lg border border-slate-200/90 shadow-sm p-1.5 flex flex-col justify-between transition-all duration-300",
          isHovered && "-translate-y-1 border-purple-300 shadow-md"
        )}>
          <span className="text-[6px] font-mono text-slate-400">PAGE LEFT</span>
          <div className="space-y-1">
            <div className="w-full h-0.5 bg-slate-100 rounded" />
            <div className="w-4/5 h-0.5 bg-slate-100 rounded" />
            <div className="w-3/4 h-0.5 bg-slate-100 rounded" />
          </div>
          <div className="flex justify-center border-t border-purple-100 pt-0.5">
            <span className="text-[8px] font-mono font-black text-purple-700 bg-purple-100 px-1.5 py-0.2 rounded">
              - 01 -
            </span>
          </div>
        </div>

        <div className={cn(
          "w-18 h-18 bg-white rounded-lg border border-slate-200/90 shadow-sm p-1.5 flex flex-col justify-between transition-all duration-300",
          isHovered && "-translate-y-1 border-purple-300 shadow-md"
        )}>
          <span className="text-[6px] font-mono text-slate-400">PAGE RIGHT</span>
          <div className="space-y-1">
            <div className="w-full h-0.5 bg-slate-100 rounded" />
            <div className="w-4/5 h-0.5 bg-slate-100 rounded" />
            <div className="w-3/4 h-0.5 bg-slate-100 rounded" />
          </div>
          <div className="flex justify-center border-t border-purple-100 pt-0.5">
            <span className="text-[8px] font-mono font-black text-purple-700 bg-purple-100 px-1.5 py-0.2 rounded">
              - 02 -
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[7px] font-mono text-slate-500 bg-slate-50 px-1.5 py-0.5 rounded">
        <span>Position: Footer Center</span>
        <span className="text-purple-600 font-bold">Font: Helvetica 9pt</span>
      </div>
    </div>
  );
}

// ── 4. Interactive PDF Document Card (Light Mode Theme) ───────────────

function InteractivePdfCard({
  title,
  route,
  badge = "PDF",
  type = "sign",
  onClick,
}: {
  title: string;
  route: string;
  badge?: string;
  type?: PdfVisualType;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      to={route}
      onClick={onClick}
      className="group flex flex-col bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:-translate-y-0.5 hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/20 hover:shadow-[0_6px_20px_-4px_rgba(255,66,0,0.12)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] select-none cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative w-full h-44 bg-slate-50/90 flex items-center justify-center p-3 overflow-hidden">
        {/* PDF Badge */}
        <div className="absolute top-2.5 right-2.5 z-20">
          <span className={cn(
            "px-2 py-0.5 rounded-md text-[10px] font-mono font-bold text-white uppercase tracking-wider shadow-xs",
            type === "sign" && "bg-blue-600",
            type === "merge" && "bg-amber-600",
            type === "split" && "bg-sky-600",
            type === "compress" && "bg-emerald-600",
            type === "protect" && "bg-amber-600",
            type === "unlock" && "bg-emerald-600",
            type === "word" && "bg-blue-600",
            type === "numbering" && "bg-purple-600"
          )}>
            {badge}
          </span>
        </div>

        {/* Function-Specific Light Mode Visual */}
        {type === "sign" && <PdfSignVisual isHovered={isHovered} />}
        {type === "merge" && <PdfMergeVisual isHovered={isHovered} />}
        {type === "split" && <PdfSplitVisual isHovered={isHovered} />}
        {type === "compress" && <PdfCompressVisual isHovered={isHovered} />}
        {type === "protect" && <PdfProtectVisual isHovered={isHovered} />}
        {type === "unlock" && <PdfUnlockVisual isHovered={isHovered} />}
        {type === "word" && <PdfToWordVisual isHovered={isHovered} />}
        {type === "numbering" && <PdfNumberingVisual isHovered={isHovered} />}
      </div>

      <div className="p-3.5 flex items-center justify-between bg-white border-t border-slate-100">
        <div className="flex items-center gap-2">
          <div className={cn(
            "w-6 h-6 rounded-md flex items-center justify-center transition-colors",
            type === "sign" && "bg-blue-50 text-blue-600",
            type === "merge" && "bg-amber-50 text-amber-600",
            type === "split" && "bg-sky-50 text-sky-600",
            type === "compress" && "bg-emerald-50 text-emerald-600",
            type === "protect" && "bg-amber-50 text-amber-600",
            type === "unlock" && "bg-emerald-50 text-emerald-600",
            type === "word" && "bg-blue-50 text-blue-600",
            type === "numbering" && "bg-purple-50 text-purple-600"
          )}>
            <FileText className="w-3.5 h-3.5" />
          </div>
          <span className={cn(
            "text-xs font-bold text-slate-800 transition-colors",
            type === "sign" && "group-hover:text-blue-600",
            type === "merge" && "group-hover:text-amber-600",
            type === "split" && "group-hover:text-sky-600",
            type === "compress" && "group-hover:text-emerald-600",
            type === "protect" && "group-hover:text-amber-600",
            type === "unlock" && "group-hover:text-emerald-600",
            type === "word" && "group-hover:text-blue-600",
            type === "numbering" && "group-hover:text-purple-600"
          )}>
            {title}
          </span>
        </div>
        <div className={cn(
          "w-5 h-5 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center transition-colors",
          type === "sign" && "group-hover:bg-blue-600 group-hover:text-white",
          type === "merge" && "group-hover:bg-amber-600 group-hover:text-white",
          type === "split" && "group-hover:bg-sky-600 group-hover:text-white",
          type === "compress" && "group-hover:bg-emerald-600 group-hover:text-white",
          type === "protect" && "group-hover:bg-amber-600 group-hover:text-white",
          type === "unlock" && "group-hover:bg-emerald-600 group-hover:text-white",
          type === "word" && "group-hover:bg-blue-600 group-hover:text-white",
          type === "numbering" && "group-hover:bg-purple-600 group-hover:text-white"
        )}>
          <CheckCircle2 className="w-3.5 h-3.5" />
        </div>
      </div>
    </Link>
  );
}

export type ArchiveVisualType =
  | "create-zip"
  | "extract-zip"
  | "csv-excel"
  | "csv-json"
  | "json-xml"
  | "split-csv"
  | "merge-csv"
  | "yaml-json";

// 1. ZIP 무손실 압축 생성 (메탈릭 골드 지퍼 & 3파일 수렴)
function ArchiveCreateZipVisual({ isHovered }: { isHovered: boolean }) {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  return (
    <div className="w-full h-full flex flex-col justify-between py-2.5 px-2 relative z-10 select-none">
      {/* Top Meta Bar */}
      <div className="flex items-center justify-between text-[9px] font-mono border-b border-amber-200 pb-1.5">
        <span className="text-amber-800 font-semibold tracking-wide flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
          ZIP-64 ARCHIVE ENGINE
        </span>
        <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 font-bold border border-amber-300 text-[9px] shadow-2xs">
          -66% SHRINK
        </span>
      </div>

      {/* Main Flow: 3 Files Stack ➔ Zipper ➔ Large ZIP Box */}
      <div className="relative flex items-center justify-between px-1 h-22 my-auto">
        {/* Left Stack */}
        <div className="flex flex-col gap-1.5 shrink-0">
          <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-2 py-1 rounded-md shadow-2xs">
            <span className="px-1 py-0.2 rounded bg-rose-50 text-rose-700 text-[8px] font-mono font-bold border border-rose-200">PDF</span>
            <span className="text-[9px] font-mono text-slate-700 font-medium">doc.pdf</span>
            <span className="text-[8px] font-mono text-slate-400 ml-auto">22MB</span>
          </div>
          <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-2 py-1 rounded-md shadow-2xs">
            <span className="px-1 py-0.2 rounded bg-sky-50 text-sky-700 text-[8px] font-mono font-bold border border-sky-200">IMG</span>
            <span className="text-[9px] font-mono text-slate-700 font-medium">hero.png</span>
            <span className="text-[8px] font-mono text-slate-400 ml-auto">18MB</span>
          </div>
          <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-2 py-1 rounded-md shadow-2xs">
            <span className="px-1 py-0.2 rounded bg-emerald-50 text-emerald-700 text-[8px] font-mono font-bold border border-emerald-200">CSV</span>
            <span className="text-[9px] font-mono text-slate-700 font-medium">data.csv</span>
            <span className="text-[8px] font-mono text-slate-400 ml-auto">8MB</span>
          </div>
        </div>

        {/* Center Animated Zipper */}
        <div className="flex flex-col items-center justify-center mx-1">
          <div className="w-1.5 h-12 bg-amber-200 rounded-full relative flex items-center justify-center">
            <div
              className={cn(
                "w-5 h-6 bg-gradient-to-b from-amber-400 via-amber-500 to-amber-600 rounded-md border border-amber-200 shadow-xs flex items-center justify-center transition-all duration-500",
                isHovered ? "translate-y-3 scale-110" : "-translate-y-2"
              )}
            >
              <div className="w-1 h-2.5 bg-white rounded-full" />
            </div>
          </div>
          <span className="text-[7px] font-mono text-amber-700 font-bold mt-1 tracking-wider">COMPRESS</span>
        </div>

        {/* Right ZIP Output Box */}
        <div
          className={cn(
            "w-22 h-20 rounded-xl bg-gradient-to-b from-amber-50 via-white to-amber-100/70 border-2 border-amber-400 p-2 flex flex-col justify-between shadow-xs transition-all duration-300 shrink-0",
            isHovered && "scale-105 border-amber-500 shadow-sm"
          )}
        >
          <div className="flex items-center justify-between">
            <Archive className="w-4 h-4 text-amber-600" />
            <span className="text-[8px] font-mono font-black text-amber-900 bg-amber-300 px-1.5 py-0.5 rounded shadow-2xs">
              ZIP
            </span>
          </div>
          <div className="text-center font-mono">
            <div className="text-[9.5px] font-bold text-slate-900">bundle.zip</div>
            <div className="text-[10px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded px-1.5 py-0.5 mt-0.5 shadow-2xs">
              16.4 MB
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Status */}
      <div className="flex items-center justify-between text-[8.5px] font-mono text-slate-500 pt-1 border-t border-slate-100">
        <span>{isKo ? "원본 48.2 MB ➔" : "Original 48.2 MB ➔"}</span>
        <span className="text-amber-700 font-bold">{isKo ? "Deflate 표준 압축" : "Standard Deflate"}</span>
      </div>
    </div>
  );
}

// 2. ZIP 아카이브 안전 해제 & 탐색 (언팩 팝업 & 세이프티 실드)
function ArchiveExtractZipVisual({ isHovered }: { isHovered: boolean }) {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  return (
    <div className="w-full h-full flex flex-col justify-between py-2.5 px-2 relative z-10 select-none">
      <div className="flex items-center justify-between text-[9px] font-mono border-b border-emerald-200 pb-1.5">
        <span className="text-emerald-800 font-semibold tracking-wide flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          BOMB-PROOF ISOLATION
        </span>
        <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 font-bold border border-emerald-300 text-[9px] shadow-2xs">
          ZIP CHECK
        </span>
      </div>

      <div className="relative flex items-center justify-between px-1 h-22 my-auto">
        {/* Left ZIP Package */}
        <div className="w-20 h-20 rounded-xl bg-white border border-slate-200 p-2 flex flex-col justify-between shrink-0 shadow-2xs">
          <div className="flex items-center justify-between">
            <Archive className="w-4 h-4 text-emerald-600" />
            <span className="text-[8px] font-mono font-bold text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
              PKG
            </span>
          </div>
          <div className="text-center font-mono">
            <div className="text-[9.5px] font-bold text-slate-800 truncate">archive.tar</div>
            <div className="text-[7.5px] text-slate-400 mt-0.5">85 Files</div>
          </div>
        </div>

        {/* Center Scanner Bridge */}
        <div className="flex flex-col items-center justify-center mx-1">
          <div
            className={cn(
              "w-7 h-7 rounded-full bg-emerald-50 border border-emerald-400 flex items-center justify-center text-emerald-600 shadow-xs transition-all duration-300",
              isHovered ? "scale-115 rotate-12 bg-emerald-100" : ""
            )}
          >
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <span className="text-[7px] font-mono text-emerald-700 font-bold mt-1 tracking-wider">QUARANTINE</span>
        </div>

        {/* Right Unpacked Folder Structure */}
        <div
          className={cn(
            "w-26 h-20 rounded-xl bg-white border border-emerald-300 p-2 flex flex-col justify-between shadow-2xs transition-all duration-300 shrink-0",
            isHovered && "border-emerald-400 shadow-sm scale-102"
          )}
        >
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-[8.5px] font-mono text-emerald-800 font-bold">
              <span>📁</span> /assets/
            </div>
            <div className="flex items-center gap-1.5 text-[8px] font-mono text-slate-600 pl-2 border-l border-slate-200">
              <span className="text-emerald-600">📄</span> logo.svg
            </div>
            <div className="flex items-center gap-1.5 text-[8px] font-mono text-slate-600 pl-2 border-l border-slate-200">
              <span className="text-amber-600">⚙️</span> config.json
            </div>
          </div>
          <span className="text-[7px] font-mono text-emerald-700 font-bold text-right tracking-wider">
            UNPACKED ✓
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[8.5px] font-mono text-slate-500 pt-1 border-t border-slate-100">
        <span>{isKo ? "Zip-Bomb 효과적 예방" : "Zip-Bomb Protection"}</span>
        <span className="text-emerald-700 font-bold">{isKo ? "아카이브 구조 추출" : "Archive Content Extract"}</span>
      </div>
    </div>
  );
}

// 3. CSV ↔ Excel(XLSX) 양방향 변환 (3x3 스프레드시트 표 & 피벗)
function ArchiveCsvExcelVisual({ isHovered }: { isHovered: boolean }) {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  return (
    <div className="w-full h-full flex flex-col justify-between py-2.5 px-2 relative z-10 select-none">
      <div className="flex items-center justify-between text-[9px] font-mono border-b border-lime-200 pb-1.5">
        <span className="text-lime-800 font-semibold tracking-wide flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-lime-500 animate-pulse" />
          CSV ↔ EXCEL PIVOT
        </span>
        <span className="px-2 py-0.5 rounded-full bg-lime-50 text-lime-800 font-bold border border-lime-300 text-[9px] shadow-2xs">
          UTF-8 SYNC
        </span>
      </div>

      <div className="relative flex items-center justify-between px-1 h-22 my-auto">
        {/* Left: CSV Text Block */}
        <div className="w-20 h-20 rounded-xl bg-white border border-slate-200 p-2 flex flex-col justify-between shrink-0 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[8px] font-mono font-bold text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded">
              CSV
            </span>
            <span className="text-[7px] font-mono text-slate-400">UTF-8</span>
          </div>
          <div className="font-mono text-[8px] text-slate-600 space-y-0.5 leading-tight">
            <div className="text-slate-400">id,name,sales</div>
            <div className="text-lime-700 font-bold">{isKo ? "1,민수,420만" : "1,Minsoo,4.2M"}</div>
            <div className="text-lime-700 font-bold">{isKo ? "2,지은,890만" : "2,Jieun,8.9M"}</div>
          </div>
          <span className="text-[6.5px] font-mono text-slate-400">{isKo ? "한글 자소 정규화" : "NFC Normalization"}</span>
        </div>

        {/* Center Sync Indicator */}
        <div className="flex flex-col items-center justify-center mx-1">
          <div
            className={cn(
              "w-7 h-7 rounded-full bg-lime-50 border border-lime-400 flex items-center justify-center text-lime-700 shadow-xs transition-all duration-500",
              isHovered ? "rotate-180 scale-110" : ""
            )}
          >
            <span className="text-[11px] font-black">⇄</span>
          </div>
          <span className="text-[7px] font-mono text-lime-700 font-bold mt-1 tracking-wider">PIVOT</span>
        </div>

        {/* Right: Modern Styled Excel Sheet */}
        <div
          className={cn(
            "w-26 h-20 rounded-xl bg-white border-2 border-lime-400 p-2 flex flex-col justify-between shadow-2xs transition-all duration-300 shrink-0",
            isHovered && "scale-104 border-lime-500 shadow-sm"
          )}
        >
          <div className="flex items-center justify-between border-b border-lime-200 pb-0.5">
            <span className="text-[8px] font-mono font-bold text-lime-800">XLSX SHEET</span>
            <span className="text-[7px] font-mono font-bold bg-lime-500 text-white px-1.5 py-0.2 rounded">
              EXCEL
            </span>
          </div>
          <div className="grid grid-cols-3 gap-0.5 text-[7px] font-mono text-center">
            <div className="bg-lime-100 text-lime-900 font-bold py-0.5 rounded-2xs">ID</div>
            <div className="bg-lime-100 text-lime-900 font-bold py-0.5 rounded-2xs">NAME</div>
            <div className="bg-lime-100 text-lime-900 font-bold py-0.5 rounded-2xs">SALES</div>
            <div className="bg-slate-50 text-slate-700 py-0.5">1</div>
            <div className="bg-slate-50 text-slate-700 py-0.5">{isKo ? "민수" : "Minsoo"}</div>
            <div className="bg-slate-50 text-lime-700 font-bold py-0.5">{isKo ? "420만" : "4.2M"}</div>
          </div>
          <span className="text-[6.5px] font-mono text-lime-700 font-bold text-right">
            {isKo ? "서식 & 수식 보존" : "Styles & Formulas Kept"}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[8.5px] font-mono text-slate-500 pt-1 border-t border-slate-100">
        <span>{isKo ? "스프레드시트 셀 양방향" : "Bidirectional Cells"}</span>
        <span className="text-lime-700 font-bold">{isKo ? "다중 시트 XLSX 내보내기" : "Multi-Sheet XLSX Export"}</span>
      </div>
    </div>
  );
}

// 4. CSV ↔ JSON 데이터 상호 변환 (2D 표 ➔ JSON 브라켓)
function ArchiveCsvJsonVisual({ isHovered }: { isHovered: boolean }) {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  return (
    <div className="w-full h-full flex flex-col justify-between py-2.5 px-2 relative z-10 select-none">
      <div className="flex items-center justify-between text-[9px] font-mono border-b border-cyan-200 pb-1.5">
        <span className="text-cyan-800 font-semibold tracking-wide flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
          CSV ↔ JSON PARSER
        </span>
        <span className="px-2 py-0.5 rounded-full bg-cyan-50 text-cyan-800 font-bold border border-cyan-300 text-[9px] shadow-2xs">
          STREAMING
        </span>
      </div>

      <div className="relative flex items-center justify-between px-1 h-22 my-auto">
        {/* Left: 2D Grid Table */}
        <div className="w-20 h-20 rounded-xl bg-white border border-slate-200 p-2 flex flex-col justify-between shrink-0 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[8px] font-mono font-bold text-cyan-700 bg-cyan-50 px-1.5 py-0.5 rounded border border-cyan-200">
              CSV TABLE
            </span>
          </div>
          <div className="space-y-1 my-auto">
            <div className="flex gap-1">
              <span className="w-4 h-2 bg-cyan-200 rounded-2xs" />
              <span className="w-10 h-2 bg-cyan-200 rounded-2xs" />
            </div>
            <div className="flex gap-1">
              <span className="w-4 h-2 bg-slate-200 rounded-2xs" />
              <span className="w-10 h-2 bg-slate-200 rounded-2xs" />
            </div>
            <div className="flex gap-1">
              <span className="w-4 h-2 bg-slate-200 rounded-2xs" />
              <span className="w-10 h-2 bg-slate-200 rounded-2xs" />
            </div>
          </div>
          <span className="text-[7px] font-mono text-slate-400">FLAT 2D ROWS</span>
        </div>

        {/* Center Mapper */}
        <div className="flex flex-col items-center justify-center mx-1">
          <div
            className={cn(
              "w-7 h-7 rounded-full bg-cyan-50 border border-cyan-400 flex items-center justify-center text-cyan-600 shadow-xs transition-all duration-300",
              isHovered ? "scale-115 bg-cyan-100" : ""
            )}
          >
            <span className="text-[11px] font-bold">➔</span>
          </div>
          <span className="text-[7px] font-mono text-cyan-700 font-bold mt-1 tracking-wider">SERIALIZE</span>
        </div>

        {/* Right: Colored JSON Object */}
        <div
          className={cn(
            "w-26 h-20 rounded-xl bg-white border border-cyan-300 p-2 flex flex-col justify-between font-mono shadow-2xs transition-all duration-300 shrink-0",
            isHovered && "scale-104 border-cyan-400 shadow-sm"
          )}
        >
          <div className="text-[8px] text-slate-400">[</div>
          <div className="pl-2 text-[8px] text-cyan-600 font-bold">&#123;</div>
          <div className="pl-3 text-[8px] text-slate-700">
            "id": <span className="text-amber-600 font-bold">1</span>,
          </div>
          <div className="pl-3 text-[8px] text-slate-700 truncate">
            "name": <span className="text-emerald-600 font-bold">{isKo ? '"민수"' : '"Minsoo"'}</span>
          </div>
          <div className="pl-2 text-[8px] text-cyan-600 font-bold">&#125;</div>
          <div className="text-[8px] text-slate-400">]</div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[8.5px] font-mono text-slate-500 pt-1 border-t border-slate-100">
        <span>{isKo ? "중첩 오브젝트 계층 매핑" : "Nested Object Mapping"}</span>
        <span className="text-cyan-700 font-bold">{isKo ? "초당 100만 행 파싱" : "1M Rows/Sec Parsing"}</span>
      </div>
    </div>
  );
}

// 5. JSON ↔ XML 데이터 구조 변환 (중괄호 {} ➔ 꺾쇠 <>)
function ArchiveJsonXmlVisual({ isHovered }: { isHovered: boolean }) {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  return (
    <div className="w-full h-full flex flex-col justify-between py-2.5 px-2 relative z-10 select-none">
      <div className="flex items-center justify-between text-[9px] font-mono border-b border-purple-200 pb-1.5">
        <span className="text-purple-800 font-semibold tracking-wide flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
          JSON ↔ XML DOM TREE
        </span>
        <span className="px-2 py-0.5 rounded-full bg-purple-50 text-purple-800 font-bold border border-purple-300 text-[9px] shadow-2xs">
          NODE SYNC
        </span>
      </div>

      <div className="relative flex items-center justify-between px-1 h-22 my-auto">
        {/* Left: JSON Object */}
        <div className="w-22 h-20 rounded-xl bg-white border border-slate-200 p-2 flex flex-col justify-between font-mono shrink-0 shadow-2xs">
          <div className="text-purple-700 font-bold text-[8px] flex items-center justify-between">
            <span>JSON</span>
            <span className="text-[6.5px] text-purple-600 bg-purple-50 px-1 rounded border border-purple-200">&#123;&#125;</span>
          </div>
          <div className="space-y-0.5 text-slate-700 text-[8px] leading-tight">
            <div>&#123;</div>
            <div className="pl-1.5">"user": &#123;</div>
            <div className="pl-3 text-amber-600 font-bold">"age": 28</div>
            <div className="pl-1.5">&#125;</div>
            <div>&#125;</div>
          </div>
          <span className="text-[6.5px] text-purple-600 font-semibold">KEY-VALUE</span>
        </div>

        {/* Center Conversion */}
        <div className="flex flex-col items-center justify-center mx-1">
          <div
            className={cn(
              "w-7 h-7 rounded-full bg-purple-50 border border-purple-400 flex items-center justify-center text-purple-600 shadow-xs transition-all duration-500",
              isHovered ? "rotate-180 scale-110" : ""
            )}
          >
            <span className="text-[10px] font-bold">⇄</span>
          </div>
          <span className="text-[7px] font-mono text-purple-700 font-bold mt-1 tracking-wider">DOM</span>
        </div>

        {/* Right: XML Tag Tree */}
        <div
          className={cn(
            "w-24 h-20 rounded-xl bg-white border border-purple-300 p-2 flex flex-col justify-between font-mono shrink-0 shadow-2xs transition-all duration-300",
            isHovered && "scale-104 border-purple-400 shadow-sm"
          )}
        >
          <div className="text-purple-700 font-bold text-[8px] flex items-center justify-between">
            <span>XML</span>
            <span className="text-[6.5px] text-emerald-700 bg-emerald-50 px-1 rounded border border-emerald-200">&lt;&gt;</span>
          </div>
          <div className="space-y-0.5 text-slate-700 text-[8px] leading-tight">
            <div>&lt;<span className="text-purple-600 font-bold">user</span>&gt;</div>
            <div className="pl-1.5">&lt;<span className="text-emerald-600 font-bold">age</span>&gt;28&lt;/<span className="text-emerald-600 font-bold">age</span>&gt;</div>
            <div>&lt;/<span className="text-purple-600 font-bold">user</span>&gt;</div>
          </div>
          <span className="text-[6.5px] text-emerald-700 font-bold text-right tracking-wider">TAG NODES</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[8.5px] font-mono text-slate-500 pt-1 border-t border-slate-100">
        <span>{isKo ? "태그 속성 & CDATA 유지" : "Preserves Attrs & CDATA"}</span>
        <span className="text-purple-700 font-bold">{isKo ? "DOMParser 구조 매핑" : "DOMParser Mapping"}</span>
      </div>
    </div>
  );
}

// 6. 대용량 CSV 행(Row) 분할 (100k 거대 블록 ➔ 4청크 슬라이스)
function ArchiveSplitCsvVisual({ isHovered }: { isHovered: boolean }) {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  return (
    <div className="w-full h-full flex flex-col justify-between py-2.5 px-2 relative z-10 select-none">
      <div className="flex items-center justify-between text-[9px] font-mono border-b border-sky-200 pb-1.5">
        <span className="text-sky-800 font-semibold tracking-wide flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
          MASSIVE CSV SPLITTER
        </span>
        <span className="px-2 py-0.5 rounded-full bg-sky-50 text-sky-800 font-bold border border-sky-300 text-[9px] shadow-2xs">
          BY 25,000 ROWS
        </span>
      </div>

      <div className="relative flex items-center justify-between px-1 h-22 my-auto">
        {/* Left: Giant Heavy Block */}
        <div className="w-20 h-20 rounded-xl bg-amber-50/80 border-2 border-amber-300 p-2 flex flex-col justify-between items-center text-center shrink-0 shadow-2xs">
          <span className="text-[7px] font-mono text-slate-500">INPUT DATASET</span>
          <div className="w-12 h-7 rounded-md bg-white border border-amber-300 flex items-center justify-center shadow-2xs">
            <span className="text-[10px] font-mono font-black text-amber-700">100,000</span>
          </div>
          <span className="text-[7.5px] font-mono text-amber-800 font-bold">1 HEAVY CSV</span>
        </div>

        {/* Center Split Slicing Knife */}
        <div className="flex flex-col items-center justify-center mx-1">
          <div className="h-9 border-l-2 border-dashed border-sky-300" />
          <div
            className={cn(
              "w-7 h-7 rounded-full bg-sky-50 border border-sky-400 flex items-center justify-center text-sky-600 shadow-xs transition-all duration-300 -mt-1.5",
              isHovered ? "scale-120 rotate-45 bg-sky-100" : ""
            )}
          >
            <Scissors className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Right: 4 Split Chunks Grid */}
        <div className="grid grid-cols-2 gap-1 shrink-0">
          {["Part 1", "Part 2", "Part 3", "Part 4"].map((chunk, idx) => (
            <div
              key={chunk}
              className={cn(
                "w-11 h-9 rounded-lg bg-white border border-sky-300 p-1 flex flex-col justify-between shadow-2xs transition-all duration-300",
                isHovered && "scale-105 border-sky-400 shadow-xs"
              )}
              style={{ transitionDelay: `${idx * 40}ms` }}
            >
              <span className="text-[6.5px] font-mono text-slate-500 font-medium">{chunk}</span>
              <span className="text-[8px] font-mono font-black text-sky-700">25,000</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between text-[8.5px] font-mono text-slate-500 pt-1 border-t border-slate-100">
        <span>{isKo ? "스트림 분할 처리" : "Chunked Streaming"}</span>
        <span className="text-sky-700 font-bold">{isKo ? "균등 청크 슬라이스" : "Even Chunk Slicing"}</span>
      </div>
    </div>
  );
}

// 7. 대용량 CSV 일괄 병합 (멀티 파트 ➔ 단일 마스터 CSV)
function ArchiveMergeCsvVisual({ isHovered }: { isHovered: boolean }) {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  return (
    <div className="w-full h-full flex flex-col justify-between py-2.5 px-2 relative z-10 select-none">
      <div className="flex items-center justify-between text-[9px] font-mono border-b border-orange-200 pb-1.5">
        <span className="text-orange-800 font-semibold tracking-wide flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
          MULTI-CSV MERGE FUNNEL
        </span>
        <span className="px-2 py-0.5 rounded-full bg-orange-50 text-orange-800 font-bold border border-orange-300 text-[9px] shadow-2xs">
          DEDUPLICATE
        </span>
      </div>

      <div className="relative flex items-center justify-between px-1 h-22 my-auto">
        {/* Left: 3 Small Scattered Files */}
        <div className="flex flex-col gap-1 shrink-0">
          <div className="bg-white border border-orange-200 px-2 py-0.5 rounded text-[8px] font-mono text-orange-700 font-medium shadow-2xs">
            part_1.csv (15k)
          </div>
          <div className="bg-white border border-orange-200 px-2 py-0.5 rounded text-[8px] font-mono text-orange-700 font-medium shadow-2xs">
            part_2.csv (15k)
          </div>
          <div className="bg-white border border-orange-200 px-2 py-0.5 rounded text-[8px] font-mono text-orange-700 font-medium shadow-2xs">
            part_3.csv (15k)
          </div>
        </div>

        {/* Center Funnel Arrow */}
        <div className="flex flex-col items-center justify-center mx-1">
          <div
            className={cn(
              "w-7 h-7 rounded-full bg-orange-50 border border-orange-400 flex items-center justify-center text-orange-600 shadow-xs transition-all duration-500",
              isHovered ? "translate-x-1 scale-110" : ""
            )}
          >
            <span className="text-[11px] font-bold">➔</span>
          </div>
          <span className="text-[7px] font-mono text-orange-700 font-bold mt-1 tracking-wider">FUNNEL</span>
        </div>

        {/* Right: Master Output Box */}
        <div
          className={cn(
            "w-24 h-20 rounded-xl bg-gradient-to-b from-orange-50/70 via-white to-amber-50/70 border-2 border-orange-400 p-2 flex flex-col justify-between shadow-2xs transition-all duration-300 shrink-0",
            isHovered && "scale-104 border-orange-500 shadow-xs"
          )}
        >
          <span className="text-[8px] font-mono font-bold text-orange-800 bg-orange-100 px-1 rounded text-center">
            MASTER CSV
          </span>
          <div className="text-center font-mono">
            <div className="text-[10.5px] font-black text-slate-900">45,000 ROWS</div>
            <div className="text-[6.5px] text-emerald-700 font-bold mt-0.5">0 Duplicate Headers</div>
          </div>
          <span className="text-[6.5px] font-mono text-slate-500 text-center tracking-wider">SINGLE DATASET</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[8.5px] font-mono text-slate-500 pt-1 border-t border-slate-100">
        <span>{isKo ? "중복 헤더 자동 필터링" : "Auto-Filter Duplicate Headers"}</span>
        <span className="text-orange-700 font-bold">{isKo ? "원클릭 대용량 통합" : "1-Click Batch Merge"}</span>
      </div>
    </div>
  );
}

// 8. YAML ↔ JSON 상호 변환 (DevOps 스펙 보존)
function ArchiveYamlJsonVisual({ isHovered }: { isHovered: boolean }) {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  return (
    <div className="w-full h-full flex flex-col justify-between py-2.5 px-2 relative z-10 select-none">
      <div className="flex items-center justify-between text-[9px] font-mono border-b border-indigo-200 pb-1.5">
        <span className="text-indigo-800 font-semibold tracking-wide flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
          YAML ↔ JSON DEVOPS
        </span>
        <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-800 font-bold border border-indigo-300 text-[9px] shadow-2xs">
          K8S STRICT
        </span>
      </div>

      <div className="relative flex items-center justify-between px-1 h-22 my-auto">
        {/* Left: YAML */}
        <div className="w-22 h-20 rounded-xl bg-white border border-indigo-200 p-2 flex flex-col justify-between font-mono shrink-0 shadow-2xs">
          <div className="text-indigo-700 font-bold text-[8px]">YAML FORMAT</div>
          <div className="space-y-0.5 text-slate-600 text-[8px] leading-tight">
            <div className="text-indigo-600 font-semibold">server:</div>
            <div className="pl-2 text-slate-600">port: <span className="text-amber-600 font-bold">8080</span></div>
            <div className="pl-2 text-slate-600">env: <span className="text-emerald-600 font-bold">prod</span></div>
          </div>
          <span className="text-[6.5px] text-indigo-600 font-semibold">SPACE INDENT</span>
        </div>

        {/* Center Conversion */}
        <div className="flex flex-col items-center justify-center mx-1">
          <div
            className={cn(
              "w-7 h-7 rounded-full bg-indigo-50 border border-indigo-400 flex items-center justify-center text-indigo-600 shadow-xs transition-all duration-500",
              isHovered ? "rotate-180 scale-110" : ""
            )}
          >
            <span className="text-[10px] font-bold">⇄</span>
          </div>
          <span className="text-[7px] font-mono text-indigo-700 font-bold mt-1 tracking-wider">CONFIG</span>
        </div>

        {/* Right: JSON */}
        <div
          className={cn(
            "w-22 h-20 rounded-xl bg-white border border-indigo-300 p-2 flex flex-col justify-between font-mono shrink-0 shadow-2xs transition-all duration-300",
            isHovered && "scale-104 border-indigo-400 shadow-xs"
          )}
        >
          <div className="text-indigo-700 font-bold text-[8px]">JSON PAYLOAD</div>
          <div className="space-y-0.5 text-slate-600 text-[8px] leading-tight">
            <div>&#123; "server": &#123;</div>
            <div className="pl-2 text-slate-600">"port": <span className="text-amber-600 font-bold">8080</span></div>
            <div>&#125; &#125;</div>
          </div>
          <span className="text-[6.5px] text-amber-700 font-bold text-right tracking-wider">K8S / DOCKER</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[8.5px] font-mono text-slate-500 pt-1 border-t border-slate-100">
        <span>{isKo ? "주석 및 앵커 구조 보존" : "Preserves Comments & Anchors"}</span>
        <span className="text-indigo-700 font-bold">{isKo ? "구조 자동 파싱" : "Fast Format Parse"}</span>
      </div>
    </div>
  );
}

// ── 5. Interactive Archive & File System Card ─────────────────────────

function InteractiveArchiveCard({
  title,
  description,
  route,
  badge = "ZIP Archive",
  tag = "WEB",
  type = "create-zip",
  onClick,
}: {
  title: string;
  description?: string;
  route: string;
  badge?: string;
  tag?: string;
  type?: ArchiveVisualType;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  const [isHovered, setIsHovered] = useState(false);

  const THEME_STYLES: Record<
    ArchiveVisualType,
    {
      glowBg: string;
      cardBorder: string;
      badgeBg: string;
      iconBg: string;
      actionHoverBg: string;
    }
  > = {
    "create-zip": {
      glowBg: "from-amber-50/70 via-white to-slate-50",
      cardBorder: "hover:border-amber-400/90 hover:shadow-[0_12px_32px_-8px_rgba(245,158,11,0.15)]",
      badgeBg: "bg-amber-600 text-white border-amber-500/20",
      iconBg: "bg-amber-50 text-amber-600",
      actionHoverBg: "group-hover:bg-amber-500 group-hover:text-white",
    },
    "extract-zip": {
      glowBg: "from-emerald-50/70 via-white to-slate-50",
      cardBorder: "hover:border-emerald-400/90 hover:shadow-[0_12px_32px_-8px_rgba(16,185,129,0.15)]",
      badgeBg: "bg-emerald-600 text-white border-emerald-500/20",
      iconBg: "bg-emerald-50 text-emerald-600",
      actionHoverBg: "group-hover:bg-emerald-600 group-hover:text-white",
    },
    "csv-excel": {
      glowBg: "from-lime-50/70 via-white to-slate-50",
      cardBorder: "hover:border-lime-400/90 hover:shadow-[0_12px_32px_-8px_rgba(132,204,22,0.15)]",
      badgeBg: "bg-lime-600 text-white border-lime-500/20",
      iconBg: "bg-lime-50 text-lime-600",
      actionHoverBg: "group-hover:bg-lime-600 group-hover:text-white",
    },
    "csv-json": {
      glowBg: "from-cyan-50/70 via-white to-slate-50",
      cardBorder: "hover:border-cyan-400/90 hover:shadow-[0_12px_32px_-8px_rgba(6,182,212,0.15)]",
      badgeBg: "bg-cyan-600 text-white border-cyan-500/20",
      iconBg: "bg-cyan-50 text-cyan-600",
      actionHoverBg: "group-hover:bg-cyan-600 group-hover:text-white",
    },
    "json-xml": {
      glowBg: "from-purple-50/70 via-white to-slate-50",
      cardBorder: "hover:border-purple-400/90 hover:shadow-[0_12px_32px_-8px_rgba(168,85,247,0.15)]",
      badgeBg: "bg-purple-600 text-white border-purple-500/20",
      iconBg: "bg-purple-50 text-purple-600",
      actionHoverBg: "group-hover:bg-purple-600 group-hover:text-white",
    },
    "split-csv": {
      glowBg: "from-sky-50/70 via-white to-slate-50",
      cardBorder: "hover:border-sky-400/90 hover:shadow-[0_12px_32px_-8px_rgba(56,189,248,0.15)]",
      badgeBg: "bg-sky-600 text-white border-sky-500/20",
      iconBg: "bg-sky-50 text-sky-600",
      actionHoverBg: "group-hover:bg-sky-600 group-hover:text-white",
    },
    "merge-csv": {
      glowBg: "from-orange-50/70 via-white to-slate-50",
      cardBorder: "hover:border-orange-400/90 hover:shadow-[0_12px_32px_-8px_rgba(249,115,22,0.15)]",
      badgeBg: "bg-orange-600 text-white border-orange-500/20",
      iconBg: "bg-orange-50 text-orange-600",
      actionHoverBg: "group-hover:bg-orange-600 group-hover:text-white",
    },
    "yaml-json": {
      glowBg: "from-indigo-50/70 via-white to-slate-50",
      cardBorder: "hover:border-indigo-400/90 hover:shadow-[0_12px_32px_-8px_rgba(99,102,241,0.15)]",
      badgeBg: "bg-indigo-600 text-white border-indigo-500/20",
      iconBg: "bg-indigo-50 text-indigo-600",
      actionHoverBg: "group-hover:bg-indigo-600 group-hover:text-white",
    },
  };

  const currentTheme = THEME_STYLES[type || "create-zip"];

  return (
    <Link
      to={route}
      onClick={onClick}
      className="group flex flex-col bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:-translate-y-0.5 hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/20 hover:shadow-[0_6px_20px_-4px_rgba(255,66,0,0.12)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] select-none cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 썸네일 비주얼 윈도우 */}
      <div
        className={cn(
          "relative w-full h-44 bg-gradient-to-br flex flex-col items-center justify-center p-3 overflow-hidden transition-all duration-500",
          currentTheme.glowBg
        )}
      >
        {/* 미세 앰비언트 백그라운드 그리드 효과 */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(15,23,42,0.04)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none opacity-60" />

        {/* Floating Top Badge */}
        <div className="absolute top-2.5 right-2.5 z-20">
          <span
            className={cn(
              "px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs backdrop-blur-md border",
              currentTheme.badgeBg
            )}
          >
            {badge}
          </span>
        </div>

        {/* Function-Specific High-Contrast Visual */}
        {type === "create-zip" && <ArchiveCreateZipVisual isHovered={isHovered} />}
        {type === "extract-zip" && <ArchiveExtractZipVisual isHovered={isHovered} />}
        {type === "csv-excel" && <ArchiveCsvExcelVisual isHovered={isHovered} />}
        {type === "csv-json" && <ArchiveCsvJsonVisual isHovered={isHovered} />}
        {type === "json-xml" && <ArchiveJsonXmlVisual isHovered={isHovered} />}
        {type === "split-csv" && <ArchiveSplitCsvVisual isHovered={isHovered} />}
        {type === "merge-csv" && <ArchiveMergeCsvVisual isHovered={isHovered} />}
        {type === "yaml-json" && <ArchiveYamlJsonVisual isHovered={isHovered} />}
      </div>

      {/* 카드 하단 정보 영역: 2단 정보 구조 */}
      <div className="p-3.5 flex flex-col justify-between bg-white border-t border-slate-100/90 gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div
              className={cn(
                "w-6 h-6 rounded-md flex items-center justify-center transition-colors shrink-0",
                currentTheme.iconBg
              )}
            >
              <Archive className="w-3.5 h-3.5" />
            </div>
            <span className="text-[13px] sm:text-sm font-bold text-slate-800 group-hover:text-slate-950 transition-colors truncate">
              {title}
            </span>
          </div>

          {/* 우측 태그 */}
          {tag && (
            <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-mono font-semibold shrink-0">
              {tag}
            </span>
          )}
        </div>

        {/* 하단 서브 설명 및 원클릭 화살표 */}
        <div className="flex items-center justify-between text-xs text-slate-500 pt-0.5">
          <span className="truncate pr-2 text-[11px] leading-relaxed">
            {description || (isKo ? "설치 없는 웹 미디어 처리" : "No-Install Web Processing")}
          </span>
          <div
            className={cn(
              "w-5 h-5 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center transition-all duration-300 shrink-0 group-hover:translate-x-0.5",
              currentTheme.actionHoverBg
            )}
          >
            <ArrowRight className="w-3 h-3" />
          </div>
        </div>
      </div>
    </Link>
  );
}

// ── Sample Image & Video Assets ───────────────────────────────────────

const SAMPLE_IMG = {
  // 1. 골든 리트리버: 원본 공원 잔디 배경 ↔ 배경 투명 누끼 (단일 피사체 100% 일치)
  petBefore: "/assets/showcase/pet_fluffy_before.jpg",
  petAfter: "/assets/showcase/pet_fluffy_after.png",

  // 2. 여성 모델: 자연스러운 원본 피부 ↔ 고정밀 주근깨/HDR 질감 보정 (동일 인물 모델)
  beautyModelBefore: "/assets/showcase/before_model.jpg",
  beautyModelAfter: "/assets/showcase/after_model.jpg",

  // 3. 요세미티 자연 풍경 (단일 자연 사진): 720p SD 저해상도 흐림 ↔ 4K Ultra 선명화
  landscape:
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",

  // 4. 노란 꽃무리 (단일 자연 매크로 사진): RAW JPG 4.8MB ↔ AVIF 280KB 무손실 압축
  macroFlowers:
    "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=800&q=80",

  // 5. 3D 스니커즈 제품 (단일 사진): 원본 ↔ SNAP OTTER 공식 인증 워터마크 인장 날인
  sneaker: "/assets/showcase/sneaker_product_before.jpg",

  // 6. 카페 테라스 여성 모델 (단일 인물 사진): 16:9 와이드 ↔ 인스타그램 1:1 정방형 뷰파인더 가이드
  cafeModel: "/assets/showcase/hair_model_before.jpg",

  // 7. 별빛 밤하늘 / 자연 풍경 (단일 자연 사진): 고감도 ISO 노이즈 ↔ 실크 스무스 AI 디노이즈
  nightSky:
    "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80",

  // 8. 정장 남성 비즈니스 모델 (단일 인물 사진): 풀 프레임 ↔ 스마트 포커스 AI 얼굴 감지
  businessMan: "/assets/showcase/portrait_wide_before.jpg",
};

export const SAMPLE_VIDEOS = {
  // 1. 알프스 4K 설산 & 침엽수림 (구간 자르기) - 4K UHD 초고화질 (2400px)
  mountain:
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2400&q=95",
  // 2. 호수 위 나룻배 (드론 4K 시네마틱) - 4K UHD 초고화질 (2400px)
  drone:
    "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=2400&q=95",
  // 3. 네온 도시 거리 (타임랩스) - 4K UHD 초고화질 (2400px)
  city:
    "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=2400&q=95",
  // 4. 운무 산 정상 하이커 (슬로우 모션) - 4K UHD 초고화질 (2400px)
  hiker:
    "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=2400&q=95",
  // 5. 에메랄드 해변 석양 (오디오 음원 추출) - 4K UHD 초고화질 (2400px)
  ocean:
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2400&q=95",
  // 6. 고요한 밤하늘 캠핑 모닥불 불멍 (비디오 음소거 & 오디오 제거) - 4K UHD 초고화질 (2400px)
  campfire:
    "https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=2400&q=95",
  // 7. 도심 속 역동적인 스트리트 스케이트보더 숏폼 (비디오 화면 회전 90도) - 4K UHD 초고화질 (2400px)
  skater:
    "https://images.unsplash.com/photo-1520045892732-304bc3ac5d8e?auto=format&fit=crop&w=2400&q=95",
  // 8. 거대한 에메랄드 파도를 가르는 서퍼 액션캠 (비디오 흔들림 보정) - 4K UHD 초고화질 (2400px)
  surfer:
    "https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=2400&q=95",
};

// ── 6. Category-Specific Preview Deck Registry ────────────────────────

interface CategorySectionHeaderProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  subTitle: string;
  countBadge: string;
  badgeColor?: string;
  iconBg?: string;
  onExploreClick?: () => void;
  highlightWords?: string[];
}

function CategorySectionHeader({
  icon: Icon,
  title,
  subTitle,
  countBadge,
  onExploreClick,
  highlightWords = [],
}: CategorySectionHeaderProps) {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100 dark:border-white/5">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-2xs">
          <Icon className="w-5 h-5 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">{title}</h3>
            <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-slate-100 text-slate-600 border border-slate-200/70 tracking-wide">
              {countBadge}
            </span>
          </div>
          <ScrubbingTextFill
            text={subTitle}
            highlightWords={highlightWords}
            className="text-xs text-slate-500 dark:text-slate-400 mt-0.5"
          />
        </div>
      </div>

      {onExploreClick && (
        <button
          type="button"
          onClick={onExploreClick}
          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer self-start sm:self-auto group"
        >
          <span>{isKo ? "도구 전체 보기" : "View All Tools"}</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </button>
      )}
    </div>
  );
}

function CategorySectionBottomBar({
  onExploreClick,
  countBadge,
}: {
  onExploreClick?: () => void;
  countBadge?: string;
}) {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  if (!onExploreClick) return null;

  return (
    <div className="flex items-center justify-center pt-3 pb-1">
      <button
        type="button"
        onClick={onExploreClick}
        className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#1a1b1e] hover:bg-slate-50 dark:hover:bg-white/[0.06] hover:border-[#FF4200]/40 hover:text-[#FF4200] dark:hover:text-[#FF4200] text-xs font-bold text-slate-800 dark:text-slate-200 shadow-2xs hover:shadow-xs transition-all duration-150 cursor-pointer group active:scale-[0.99]"
      >
        <span>{isKo ? "도구 전체 보기" : "View All Tools"}</span>
        {countBadge && (
          <span className="text-[11px] font-mono font-medium text-slate-400 group-hover:text-[#FF4200] transition-colors">
            ({countBadge.replace("TOOLS", "").trim()}{isKo ? "개" : ""})
          </span>
        )}
        <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#FF4200] group-hover:translate-x-0.5 transition-all" />
      </button>
    </div>
  );
}

export function ImagePreviewCards({
  onSelectTool,
}: {
  onSelectTool?: (toolId: string, modality: string) => void;
} = {}) {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  return (
    <>
      {/* 1. 골든 리트리버: 원본 잔디 배경 ↔ 투명 체커보드 누끼 (단일 피사체 100% 일치) */}
      <InteractiveBeforeAfterCard
        title={isKo ? "AI 배경 제거 (누끼따기)" : "AI Background Remover"}
        category="image"
        route="/image/remove-background"
        beforeImg={SAMPLE_IMG.petBefore}
        afterImg={SAMPLE_IMG.petAfter}
        badge="AI"
        beforeBadge="RAW ORIGINAL"
        hasCheckerboard={true}
        onClick={createToolClickHandler("/image/remove-background", onSelectTool)}
      />

      {/* 2. 여성 모델: 자연스러운 피부 ↔ 고정밀 주근깨/HDR 질감 보정 (단일 인물 100% 일치) */}
      <InteractiveBeforeAfterCard
        title={isKo ? "색상 보정 & AI 리터칭" : "Color Adjust & AI Retouch"}
        category="image"
        route="/image/adjust-colors"
        beforeImg={SAMPLE_IMG.beautyModelBefore}
        afterImg={SAMPLE_IMG.beautyModelAfter}
        badge="HDR Tone"
        beforeBadge="NATURAL RAW"
        onClick={createToolClickHandler("/image/adjust-colors", onSelectTool)}
      />

      {/* 3. 요세미티 산과 강: 저해상도 흐림 ↔ 4K Ultra 선명화 (단일 자연 풍경 100% 일치) */}
      <InteractiveBeforeAfterCard
        title={isKo ? "초해상도 AI 업스케일 (4K)" : "Super-Res AI Upscale (4K)"}
        category="image"
        route="/image/upscale"
        beforeImg={SAMPLE_IMG.landscape}
        afterImg={SAMPLE_IMG.landscape}
        beforeFilter="blur(2px) contrast(92%)"
        afterFilter="contrast(110%) saturate(108%)"
        badge="4X Ultra"
        beforeBadge="720P SD"
        onClick={createToolClickHandler("/image/upscale", onSelectTool)}
      />

      {/* 4. 노란 꽃무리: RAW JPG 4.8MB ↔ AVIF 280KB (-94%) 무손실 압축 (단일 자연 매크로 100% 일치) */}
      <InteractiveBeforeAfterCard
        title={isKo ? "이미지 포맷 변환 (WebP/AVIF)" : "Image Format Converter (WebP/AVIF)"}
        category="image"
        route="/image/convert"
        beforeImg={SAMPLE_IMG.macroFlowers}
        afterImg={SAMPLE_IMG.macroFlowers}
        badge="AVIF · 280KB"
        beforeBadge="JPG · 4.8MB"
        onClick={createToolClickHandler("/image/convert", onSelectTool)}
      />

      {/* 5. 3D 스니커즈: 원본 ↔ SNAP OTTER 공식 인증 워터마크 날인 (단일 제품 100% 일치) */}
      <InteractiveBeforeAfterCard
        title={isKo ? "스마트 워터마크 브랜딩" : "Smart Watermark Branding"}
        category="image"
        route="/image/watermark-image"
        beforeImg={SAMPLE_IMG.sneaker}
        afterImg={SAMPLE_IMG.sneaker}
        badge="Brand Seal"
        beforeBadge="UNSEALED"
        onClick={createToolClickHandler("/image/watermark-image", onSelectTool)}
        afterOverlay={
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="px-3 py-1.5 rounded-xl bg-black/50 backdrop-blur-md border border-white/40 shadow-xl flex items-center gap-1.5 rotate-[-8deg]">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-[10px] font-mono font-black text-white tracking-widest uppercase">
                SNAP OTTER · SEAL
              </span>
            </div>
          </div>
        }
      />

      {/* 6. 카페 모델: 16:9 와이드 ↔ 1:1 인스타그램 정방형 뷰파인더 크롭 (단일 인물 100% 일치) */}
      <InteractiveBeforeAfterCard
        title={isKo ? "스마트 리사이즈 & 최적화" : "Smart Resize & Optimize"}
        category="image"
        route="/image/resize"
        beforeImg={SAMPLE_IMG.cafeModel}
        afterImg={SAMPLE_IMG.cafeModel}
        badge="Pixel Aligned"
        beforeBadge="16:9 WIDE"
        onClick={createToolClickHandler("/image/resize", onSelectTool)}
        afterOverlay={
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-32 h-32 border-2 border-dashed border-amber-400 rounded-lg shadow-[0_0_12px_rgba(251,191,36,0.3)] flex flex-col justify-between p-1 bg-amber-500/10">
              <span className="text-[7px] font-mono font-bold text-amber-300 bg-black/80 px-1 py-0.5 rounded self-start">
                1080 × 1080
              </span>
              <span className="text-[7px] font-mono font-bold text-amber-300 bg-black/80 px-1 py-0.5 rounded self-end">
                1:1 SQUARE
              </span>
            </div>
          </div>
        }
      />

      {/* 7. 별빛 밤하늘: 고감도 ISO 노이즈 ↔ 실크 스무스 AI 디노이즈 (단일 자연 사진 100% 일치) */}
      <InteractiveBeforeAfterCard
        title={isKo ? "AI 노이즈 제거 & 선명화" : "AI Noise Removal & Sharpen"}
        category="image"
        route="/image/noise-removal"
        beforeImg={SAMPLE_IMG.nightSky}
        afterImg={SAMPLE_IMG.nightSky}
        beforeFilter="contrast(135%) brightness(88%) sepia(15%)"
        afterFilter="contrast(106%) brightness(104%) saturate(110%)"
        badge="Denoise AI"
        beforeBadge="ISO 12800"
        onClick={createToolClickHandler("/image/noise-removal", onSelectTool)}
      />

      {/* 8. 비즈니스 남성: 풀 프레임 ↔ 스마트 포커스 AI 얼굴 감지 (단일 인물 100% 일치) */}
      <InteractiveBeforeAfterCard
        title={isKo ? "AI 스마트 인물/피사체 크롭" : "AI Smart Subject Crop"}
        category="image"
        route="/image/smart-crop"
        beforeImg={SAMPLE_IMG.businessMan}
        afterImg={SAMPLE_IMG.businessMan}
        badge="Smart Focus"
        beforeBadge="FULL FRAME"
        onClick={createToolClickHandler("/image/smart-crop", onSelectTool)}
        afterOverlay={
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-24 h-28 -translate-y-2 border-2 border-emerald-400 rounded-xl shadow-[0_0_12px_rgba(52,211,153,0.4)] flex flex-col justify-between p-1 bg-emerald-500/10">
              <div className="flex items-center justify-between">
                <span className="text-[7px] font-mono font-bold text-emerald-300 bg-black/80 px-1 rounded">
                  AI FACE
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              </div>
              <span className="text-[7px] font-mono font-bold text-white bg-emerald-950/80 px-1 rounded text-center">
                RULE OF THIRDS
              </span>
            </div>
          </div>
        }
      />
    </>
  );
}

export function PdfPreviewCards({
  onSelectTool,
}: {
  onSelectTool?: (toolId: string, modality: string) => void;
} = {}) {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  return (
    <>
      <InteractivePdfCard
        title={isKo ? "Sign PDF (전자서명 및 직인)" : "Sign PDF (Digital Signature & Seal)"}
        route="/pdf/sign-pdf"
        badge="Official Seal"
        type="sign"
        onClick={createToolClickHandler("/pdf/sign-pdf", onSelectTool)}
      />
      <InteractivePdfCard
        title={isKo ? "PDF 병합 & 페이지 순서 정렬" : "Merge PDF & Reorder Pages"}
        route="/pdf/merge-pdf"
        badge="Binder Stack"
        type="merge"
        onClick={createToolClickHandler("/pdf/merge-pdf", onSelectTool)}
      />
      <InteractivePdfCard
        title={isKo ? "PDF 분할 & 특정 페이지 추출" : "Split PDF & Extract Pages"}
        route="/pdf/split-pdf"
        badge="Page Excerpt"
        type="split"
        onClick={createToolClickHandler("/pdf/split-pdf", onSelectTool)}
      />
      <InteractivePdfCard
        title={isKo ? "PDF 용량 스마트 압축" : "Smart PDF Compress"}
        route="/pdf/compress-pdf"
        badge="-75% Shrink"
        type="compress"
        onClick={createToolClickHandler("/pdf/compress-pdf", onSelectTool)}
      />
      <InteractivePdfCard
        title={isKo ? "PDF 보안 암호화 (AES-256)" : "Protect PDF (AES-256 Encryption)"}
        route="/pdf/protect-pdf"
        badge="AES-256 Seal"
        type="protect"
        onClick={createToolClickHandler("/pdf/protect-pdf", onSelectTool)}
      />
      <InteractivePdfCard
        title={isKo ? "PDF 암호 해제 & 보안 해제" : "Unlock PDF & Remove Password"}
        route="/pdf/unlock-pdf"
        badge="Key Decrypt"
        type="unlock"
        onClick={createToolClickHandler("/pdf/unlock-pdf", onSelectTool)}
      />
      <InteractivePdfCard
        title={isKo ? "PDF to Word 문서 변환" : "PDF to Word Converter"}
        route="/pdf/pdf-to-word"
        badge="DOCX Vector"
        type="word"
        onClick={createToolClickHandler("/pdf/pdf-to-word", onSelectTool)}
      />
      <InteractivePdfCard
        title={isKo ? "PDF 페이지 번호 일괄 삽입" : "Batch Add PDF Page Numbers"}
        route="/pdf/pdf-page-numbers"
        badge="Auto Index"
        type="numbering"
        onClick={createToolClickHandler("/pdf/pdf-page-numbers", onSelectTool)}
      />
    </>
  );
}

export function VideoPreviewCards({
  onSelectTool,
}: {
  onSelectTool?: (toolId: string, modality: string) => void;
} = {}) {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  return (
    <>
      <InteractiveVideoCard
        title={isKo ? "Video Processor & Trim (구간 자르기)" : "Video Processor & Trim"}
        route="/video/trim-video"
        thumbnail={SAMPLE_VIDEOS.mountain}
        duration="0:42"
        badge="Trim Cut"
        type="trim"
        onClick={createToolClickHandler("/video/trim-video", onSelectTool)}
      />
      <InteractiveVideoCard
        title={isKo ? "4K 비디오 포맷 변환 (MP4/WebM)" : "4K Video Converter (MP4/WebM)"}
        route="/video/convert-video"
        thumbnail={SAMPLE_VIDEOS.drone}
        duration="1:15"
        badge="FFmpeg Engine"
        type="convert"
        onClick={createToolClickHandler("/video/convert-video", onSelectTool)}
      />
      <InteractiveVideoCard
        title={isKo ? "비디오 용량 고효율 압축" : "Smart Video Compression"}
        route="/video/compress-video"
        thumbnail={SAMPLE_VIDEOS.city}
        duration="2:04"
        badge="-65% Shrink"
        type="compress"
        onClick={createToolClickHandler("/video/compress-video", onSelectTool)}
      />
      <InteractiveVideoCard
        title={isKo ? "GIF 움짤 생성 & 고압축" : "GIF Maker & High Compression"}
        route="/video/video-to-gif"
        thumbnail={SAMPLE_VIDEOS.hiker}
        duration="0:15"
        badge="GIF 변환"
        type="gif"
        onClick={createToolClickHandler("/video/video-to-gif", onSelectTool)}
      />
      <InteractiveVideoCard
        title={isKo ? "오디오 음원 고음질 추출 (MP3)" : "Extract Audio Track (MP3)"}
        route="/video/extract-audio"
        thumbnail={SAMPLE_VIDEOS.ocean}
        duration="3:30"
        badge="Audio Extract"
        type="extract-audio"
        onClick={createToolClickHandler("/video/extract-audio", onSelectTool)}
      />
      <InteractiveVideoCard
        title={isKo ? "비디오 음소거 & 오디오 제거" : "Mute Video & Remove Audio"}
        route="/video/mute-video"
        thumbnail={SAMPLE_VIDEOS.campfire}
        duration="0:50"
        badge="Mute Track"
        type="mute"
        onClick={createToolClickHandler("/video/mute-video", onSelectTool)}
      />
      <InteractiveVideoCard
        title={isKo ? "비디오 화면 회전 & 90도 반전" : "Rotate Video 90° & Flip"}
        route="/video/rotate-video"
        thumbnail={SAMPLE_VIDEOS.skater}
        duration="1:20"
        badge="Rotate 90°"
        type="rotate"
        onClick={createToolClickHandler("/video/rotate-video", onSelectTool)}
      />
      <InteractiveVideoCard
        title={isKo ? "비디오 흔들림 보정 (Stabilize)" : "Video Stabilization (EIS)"}
        route="/video/stabilize-video"
        thumbnail={SAMPLE_VIDEOS.surfer}
        duration="0:35"
        badge="SteadyCam"
        type="stabilize"
        onClick={createToolClickHandler("/video/stabilize-video", onSelectTool)}
      />
    </>
  );
}

export function AudioPreviewCards({
  onSelectTool,
}: {
  onSelectTool?: (toolId: string, modality: string) => void;
} = {}) {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  return (
    <>
      <InteractiveAudioCard
        title="Audio Converter (FLAC/MP3/WAV)"
        route="/audio/convert-audio"
        bitrate="320 kbps"
        badge="Hi-Fi Codec"
        type="converter"
        onClick={createToolClickHandler("/audio/convert-audio", onSelectTool)}
      />
      <InteractiveAudioCard
        title={isKo ? "음원 구간 자르기 (Audio Cutter)" : "Audio Cutter (Millisecond Trim)"}
        route="/audio/trim-audio"
        bitrate="Millisecond"
        badge="Waveform Cut"
        type="cutter"
        onClick={createToolClickHandler("/audio/trim-audio", onSelectTool)}
      />
      <InteractiveAudioCard
        title={isKo ? "음량 증폭 및 노멀라이즈" : "Volume Boost & Normalize"}
        route="/audio/normalize-audio"
        bitrate="-14 LUFS (EBU R128)"
        badge="LUFS Target"
        type="normalize"
        onClick={createToolClickHandler("/audio/normalize-audio", onSelectTool)}
      />
      <InteractiveAudioCard
        title={isKo ? "페이드 인/아웃 사운드 효과" : "Audio Fade In / Fade Out"}
        route="/audio/fade-audio"
        bitrate="Bezier In/Out"
        badge="Curve Envelope"
        type="fade"
        onClick={createToolClickHandler("/audio/fade-audio", onSelectTool)}
      />
      <InteractiveAudioCard
        title={isKo ? "오디오 음원 볼륨 미세 조절" : "Fine Audio Volume Adjust"}
        route="/audio/volume-adjust"
        bitrate="+9.0 dB Gain"
        badge="Analog Drive"
        type="gain"
        onClick={createToolClickHandler("/audio/volume-adjust", onSelectTool)}
      />
      <InteractiveAudioCard
        title={isKo ? "오디오 재생 속도 조절 (0.5x~2x)" : "Audio Speed Control (0.5x-2x)"}
        route="/audio/audio-speed"
        bitrate="0.5x ~ 2.0x"
        badge="Time Stretch"
        type="speed"
        onClick={createToolClickHandler("/audio/audio-speed", onSelectTool)}
      />
      <InteractiveAudioCard
        title={isKo ? "오디오 피치 시프트 (음정 조절)" : "Audio Pitch Shift"}
        route="/audio/pitch-shift"
        bitrate="♯ +2 Semitones"
        badge="Formant Pitch"
        type="pitch"
        onClick={createToolClickHandler("/audio/pitch-shift", onSelectTool)}
      />
      <InteractiveAudioCard
        title={isKo ? "스테레오 / 모노 채널 변환" : "Stereo / Mono Channel Split"}
        route="/audio/audio-channels"
        bitrate="Dual L/R Stereo"
        badge="3D Spatial"
        type="channels"
        onClick={createToolClickHandler("/audio/audio-channels", onSelectTool)}
      />
    </>
  );
}

export function FilesPreviewCards({
  onSelectTool,
}: {
  onSelectTool?: (toolId: string, modality: string) => void;
} = {}) {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  return (
    <>
      <InteractiveArchiveCard
        title={isKo ? "ZIP 표준 압축 생성" : "Create ZIP Archive"}
        description={isKo ? "여러 파일을 하나의 ZIP 아카이브로 간편하게 압축" : "Pack multiple files into a single ZIP archive easily"}
        route="/files/create-zip"
        badge="ZIP-64 Engine"
        tag={isKo ? "용량 -66%" : "-66% Size"}
        type="create-zip"
        onClick={createToolClickHandler("/files/create-zip", onSelectTool)}
      />
      <InteractiveArchiveCard
        title={isKo ? "ZIP 아카이브 안전 해제 & 탐색" : "Safe ZIP Extract & Explorer"}
        description={isKo ? "ZIP 아카이브 내부 파일을 빠르게 확인하고 압축 해제" : "Inspect and extract files from ZIP archives cleanly"}
        route="/files/extract-zip"
        badge="Bomb-Proof"
        tag={isKo ? "HTTPS 보안" : "HTTPS Safe"}
        type="extract-zip"
        onClick={createToolClickHandler("/files/extract-zip", onSelectTool)}
      />
      <InteractiveArchiveCard
        title={isKo ? "CSV ↔ Excel(XLSX) 양방향 변환" : "CSV ↔ Excel(XLSX) Converter"}
        description={isKo ? "한글 깨짐 자동 복구 · 스프레드시트 수식 & 서식 보존" : "Auto-fix UTF-8 encoding · Preserves formulas & styles"}
        route="/files/csv-excel"
        badge="Excel Pivot"
        tag={isKo ? "UTF-8 자동" : "Auto UTF-8"}
        type="csv-excel"
        onClick={createToolClickHandler("/files/csv-excel", onSelectTool)}
      />
      <InteractiveArchiveCard
        title={isKo ? "CSV ↔ JSON 데이터 상호 변환" : "CSV ↔ JSON Bidirectional"}
        description={isKo ? "대용량 2D 테이블 즉시 직렬화 · API 규격 맞춤 변환" : "Instant 2D table serialization · API-ready schema"}
        route="/files/csv-json"
        badge="Schema Sync"
        tag={isKo ? "초고속 직렬화" : "Fast Serialize"}
        type="csv-json"
        onClick={createToolClickHandler("/files/csv-json", onSelectTool)}
      />
      <InteractiveArchiveCard
        title={isKo ? "JSON ↔ XML 데이터 구조 변환" : "JSON ↔ XML Structure Converter"}
        description={isKo ? "계층적 트리 구조 변환 · DOMParser 호환" : "Hierarchical tree swap · DOMParser ready"}
        route="/files/json-xml"
        badge="DOM Tree Sync"
        tag={isKo ? "구조 변환" : "Structured"}
        type="json-xml"
        onClick={createToolClickHandler("/files/json-xml", onSelectTool)}
      />
      <InteractiveArchiveCard
        title={isKo ? "대용량 CSV 행(Row) 분할" : "Massive CSV Row Splitter"}
        description={isKo ? "엑셀 안 열리는 10만 행 · 균등 청크 초고속 분할" : "Split 100K+ unopenable rows into even chunks"}
        route="/files/split-csv"
        badge="Chunk Slicer"
        tag={isKo ? "프리징 0%" : "0% Freeze"}
        type="split-csv"
        onClick={createToolClickHandler("/files/split-csv", onSelectTool)}
      />
      <InteractiveArchiveCard
        title={isKo ? "대용량 CSV 일괄 병합" : "Batch Merge Large CSVs"}
        description={isKo ? "흩어진 다중 CSV 통합 · 동일 헤더 자동 단일화" : "Unify multiple CSVs · Auto-dedupe matching headers"}
        route="/files/merge-csvs"
        badge="Funnel Dedupe"
        tag={isKo ? "중복 자동 제거" : "Auto Dedupe"}
        type="merge-csv"
        onClick={createToolClickHandler("/files/merge-csvs", onSelectTool)}
      />
      <InteractiveArchiveCard
        title={isKo ? "YAML ↔ JSON 상호 변환" : "YAML ↔ JSON Converter"}
        description={isKo ? "K8s · Docker 배포 구성 파일 즉시 검증 & 변환" : "Instant validate & convert K8s/Docker configs"}
        route="/files/yaml-json"
        badge="DevOps Strict"
        tag="K8s/Docker"
        type="yaml-json"
        onClick={createToolClickHandler("/files/yaml-json", onSelectTool)}
      />
    </>
  );
}

interface PreviewsCardGridProps {
  activeCategory: string;
  onSelectCategory?: (category: string) => void;
  onViewAllClick?: () => void;
  onSelectTool?: (toolId: string, modality: string) => void;
  onExploreCategory?: (category: string) => void;
}

export function PreviewsCardGrid({
  activeCategory,
  onSelectCategory,
  onViewAllClick,
  onSelectTool,
  onExploreCategory,
}: PreviewsCardGridProps) {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);

  // Normalize category key
  const categoryKey = ["all", "image", "pdf", "video", "audio", "files"].includes(activeCategory)
    ? activeCategory
    : "all";

  const handleCategoryExplore = (cat: string) => {
    if (onExploreCategory) {
      onExploreCategory(cat);
    } else if (onSelectCategory) {
      onSelectCategory(cat);
    }
  };

  const CATEGORY_NAMES: Record<string, string> = isKo
    ? {
        all: "254+ 전체 도구 종합 프리뷰 쇼케이스",
        image: "이미지 스튜디오 (AI 누끼 / 리터칭 / 4K 업스케일)",
        pdf: "보안 PDF 스위트 (전자서명 / 병합 / 암호화)",
        video: "울트라 비디오 랩 (트림 / 변환 / GIF)",
        audio: "하이 오디오 워크스페이스 (포맷 변환 / 파형 / 볼륨)",
        files: "파일 & 아카이브 시스템 (ZIP 압축 / 데이터 변환)",
      }
    : {
        all: "254+ All Tools Interactive Preview Showcase",
        image: "Image Studio (AI Cutout / Retouch / 4K Upscale)",
        pdf: "Secure PDF Suite (Sign / Merge / Encrypt)",
        video: "Ultra Video Lab (Trim / Convert / GIF)",
        audio: "Hi-Fi Audio Workspace (Convert / Waveform / Gain)",
        files: "Files & Archive System (ZIP Compress / Data Convert)",
      };

  // '전체 도구' 탭 선택 시: 5대 카테고리 섹션으로 구분지어 40개 전체 프리뷰 카드 순차 노출
  if (categoryKey === "all") {
    return (
      <div className="space-y-24 pt-4">
        {/* All Hub Subheader */}
        <div className="flex items-center justify-between pb-2 border-b border-slate-200/60 dark:border-white/5">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">
              {isKo
                ? "Live Interactive Showcase · 5대 카테고리 종합 비주얼 프리뷰"
                : "Live Interactive Showcase · 5-Category Visual Previews"}
            </span>
          </div>
          <span className="text-[11px] text-slate-400 font-mono hidden sm:inline">
            {isKo
              ? "각 카드의 슬라이더, 영상, 오디오 파형, 게이지 모션을 직접 체험하세요"
              : "Interact with each card's sliders, video, audio waveforms, and gauges"}
          </span>
        </div>

        {/* 1. Image Studio Section */}
        <motion.section
          id="showcase-image"
          initial={{ opacity: 0, y: 32, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6 will-change-[transform,opacity]"
        >
          <CategorySectionHeader
            icon={ImageIcon}
            title={isKo ? "Image (이미지 스튜디오)" : "Image Studio"}
            subTitle={
              isKo
                ? "AI 배경 누끼 제거, 정밀 색상 보정, 4K 업스케일 및 WebP/AVIF 변환"
                : "AI background removal, precision color grading, 4K upscaling & WebP/AVIF conversion"
            }
            highlightWords={
              isKo ? ["AI 배경 누끼", "4K 업스케일", "WebP/AVIF"] : ["AI background", "4K upscaling", "WebP/AVIF"]
            }
            countBadge="106 TOOLS"
            badgeColor="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
            iconBg="bg-blue-600"
            onExploreClick={() => handleCategoryExplore("image")}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
            <ImagePreviewCards onSelectTool={onSelectTool} />
          </div>
          <CategorySectionBottomBar
            countBadge="106 TOOLS"
            onExploreClick={() => handleCategoryExplore("image")}
          />
        </motion.section>

        {/* 2. Video & Motion Section */}
        <motion.section
          id="showcase-video"
          initial={{ opacity: 0, y: 32, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6 pt-12 border-t border-slate-200/70 dark:border-white/5 will-change-[transform,opacity]"
        >
          <CategorySectionHeader
            icon={Video}
            title={isKo ? "Video (울트라 비디오 랩)" : "Ultra Video Lab"}
            subTitle={
              isKo
                ? "정밀 컷편집(Trim), 4K 포맷 변환, 고화질 GIF 생성, 오디오 음원 추출"
                : "Precision Trim, 4K format conversion, smooth GIF creation & audio extraction"
            }
            highlightWords={
              isKo
                ? ["정밀 컷편집", "4K 포맷 변환", "고화질 GIF", "음원 추출"]
                : ["Precision Trim", "4K format", "Smooth GIF", "Audio Extract"]
            }
            countBadge="57 TOOLS"
            badgeColor="bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300"
            iconBg="bg-rose-600"
            onExploreClick={() => handleCategoryExplore("video")}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
            <VideoPreviewCards onSelectTool={onSelectTool} />
          </div>
          <CategorySectionBottomBar
            countBadge="57 TOOLS"
            onExploreClick={() => handleCategoryExplore("video")}
          />
        </motion.section>

        {/* 3. Audio & Sound Section */}
        <motion.section
          id="showcase-audio"
          initial={{ opacity: 0, y: 32, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6 pt-12 border-t border-slate-200/70 dark:border-white/5 will-change-[transform,opacity]"
        >
          <CategorySectionHeader
            icon={Music}
            title={isKo ? "Audio (하이 오디오 워크스페이스)" : "Hi-Fi Audio Workspace"}
            subTitle={
              isKo
                ? "Hi-Fi FLAC/MP3 코덱 변환, 밀리초 파형 자르기, 음량 노멀라이즈, 속도/피치 조절"
                : "Hi-Fi FLAC/MP3 codec conversion, millisecond waveform trim, LUFS normalize & pitch control"
            }
            highlightWords={
              isKo ? ["Hi-Fi", "밀리초 파형", "노멀라이즈"] : ["Hi-Fi", "millisecond waveform", "normalize"]
            }
            countBadge="27 TOOLS"
            badgeColor="bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300"
            iconBg="bg-purple-600"
            onExploreClick={() => handleCategoryExplore("audio")}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
            <AudioPreviewCards onSelectTool={onSelectTool} />
          </div>
          <CategorySectionBottomBar
            countBadge="27 TOOLS"
            onExploreClick={() => handleCategoryExplore("audio")}
          />
        </motion.section>

        {/* 4. Secure PDF Section */}
        <motion.section
          id="showcase-pdf"
          initial={{ opacity: 0, y: 32, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6 pt-12 border-t border-slate-200/70 dark:border-white/5 will-change-[transform,opacity]"
        >
          <CategorySectionHeader
            icon={FileText}
            title={isKo ? "PDF (보안 전자문서 스위트)" : "Secure PDF Suite"}
            subTitle={
              isKo
                ? "전자서명 날인, PDF 병합/분할, AES-256 보안 암호화, 오피스 문서 변환"
                : "Digital signatures, PDF merge/split, AES-256 encryption & Office document conversion"
            }
            highlightWords={
              isKo ? ["전자서명", "AES-256", "병합/분할"] : ["Digital signatures", "AES-256", "merge/split"]
            }
            countBadge="29 TOOLS"
            badgeColor="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
            iconBg="bg-emerald-600"
            onExploreClick={() => handleCategoryExplore("pdf")}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
            <PdfPreviewCards onSelectTool={onSelectTool} />
          </div>
          <CategorySectionBottomBar
            countBadge="29 TOOLS"
            onExploreClick={() => handleCategoryExplore("pdf")}
          />
        </motion.section>

        {/* 5. Files & Archive Section */}
        <motion.section
          id="showcase-files"
          initial={{ opacity: 0, y: 32, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6 pt-12 border-t border-slate-200/70 dark:border-white/5 will-change-[transform,opacity]"
        >
          <CategorySectionHeader
            icon={Archive}
            title={isKo ? "Files (파일 & 아카이브 시스템)" : "Files & Archive System"}
            subTitle={
              isKo
                ? "대용량 ZIP 표준 압축 생성/해제, CSV ↔ Excel/JSON 데이터 상호 변환"
                : "Large ZIP compression/extraction & bidirectional CSV ↔ Excel/JSON conversion"
            }
            highlightWords={
              isKo ? ["대용량 ZIP", "표준 압축", "상호 변환"] : ["large ZIP", "Archive", "bidirectional"]
            }
            countBadge="23 TOOLS"
            badgeColor="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
            iconBg="bg-amber-600"
            onExploreClick={() => handleCategoryExplore("files")}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
            <FilesPreviewCards onSelectTool={onSelectTool} />
          </div>
          <CategorySectionBottomBar
            countBadge="23 TOOLS"
            onExploreClick={() => handleCategoryExplore("files")}
          />
        </motion.section>
      </div>
    );
  }

  // 개별 카테고리 탭 선택 시: 해당 카테고리의 8개 프리뷰 카드 집중 노출
  return (
    <div className="space-y-6 pt-3">
      {/* Grid Subheader with Dynamic Active Category Title */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-200/60 dark:border-white/5">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">
            Live Interactive Previews · {CATEGORY_NAMES[categoryKey]}
          </span>
        </div>
        <button
          type="button"
          onClick={onViewAllClick}
          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer group"
        >
          <span>{isKo ? "도구 전체 보기" : "View All Tools"}</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      {/* AnimatePresence for Smooth Category Transitions */}
      <AnimatePresence mode="wait">
        <motion.div
          key={categoryKey}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8"
        >
          {categoryKey === "image" && <ImagePreviewCards onSelectTool={onSelectTool} />}
          {categoryKey === "pdf" && <PdfPreviewCards onSelectTool={onSelectTool} />}
          {categoryKey === "video" && <VideoPreviewCards onSelectTool={onSelectTool} />}
          {categoryKey === "audio" && <AudioPreviewCards onSelectTool={onSelectTool} />}
          {categoryKey === "files" && <FilesPreviewCards onSelectTool={onSelectTool} />}
        </motion.div>
      </AnimatePresence>

      {/* Bottom Explore Button in single category preview */}
      <CategorySectionBottomBar
        onExploreClick={onViewAllClick}
      />
    </div>
  );
}

