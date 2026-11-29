import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Maximize2,
  Tv,
  Monitor,
  Smartphone,
  Sparkles,
  Zap,
  ShieldCheck,
  CheckCircle2,
  Sliders,
  ArrowRight,
  TrendingDown,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';

interface VideoResizeShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

type ResolutionPreset = '2160p' | '1440p' | '1080p' | '720p' | '480p';

interface ResolutionInfo {
  preset: ResolutionPreset;
  label: string;
  sub: string;
  width: number;
  height: number;
  scalePercent: number; // 4K(3840) 기준 가로 비례 %
  sizeMB: number;
  bitrate: string;
  reduction: number; // %
}

const RESOLUTION_PRESETS: Record<ResolutionPreset, ResolutionInfo> = {
  '2160p': {
    preset: '2160p',
    label: '4K UHD',
    sub: '원본 2160p',
    width: 3840,
    height: 2160,
    scalePercent: 100,
    sizeMB: 124.5,
    bitrate: '45 Mbps',
    reduction: 0,
  },
  '1440p': {
    preset: '1440p',
    label: '2K QHD',
    sub: '고화질 모니터',
    width: 2560,
    height: 1440,
    scalePercent: 66.67,
    sizeMB: 56.2,
    bitrate: '16 Mbps',
    reduction: 55,
  },
  '1080p': {
    preset: '1080p',
    label: '1080p FHD',
    sub: '유튜브/웹 표준',
    width: 1920,
    height: 1080,
    scalePercent: 50.0,
    sizeMB: 24.8,
    bitrate: '8 Mbps',
    reduction: 80,
  },
  '720p': {
    preset: '720p',
    label: '720p HD',
    sub: '모바일/메신저',
    width: 1280,
    height: 720,
    scalePercent: 33.33,
    sizeMB: 11.2,
    bitrate: '4 Mbps',
    reduction: 91,
  },
  '480p': {
    preset: '480p',
    label: '480p SD',
    sub: '초경량 아카이브',
    width: 854,
    height: 480,
    scalePercent: 22.24,
    sizeMB: 4.8,
    bitrate: '1.5 Mbps',
    reduction: 96,
  },
};

export function VideoResizeShowcaseStage({ spec }: VideoResizeShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedPreset, setSelectedPreset] = useState<ResolutionPreset>('1080p');
  const autoSweepTriggeredRef = useRef(false);

  const current = RESOLUTION_PRESETS[selectedPreset];

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 4K ➔ 1080p 스케일 다운 시연
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    // 1단계: 4K 원본 상태
    setSelectedPreset('2160p');

    // 2단계: 0.4초 후 1080p FHD 표준으로 스케일 다운 락온
    const timer = setTimeout(() => {
      setSelectedPreset('1080p');
    }, 450);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !autoSweepTriggeredRef.current) {
            triggerAutoSweep();
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [triggerAutoSweep]);

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-slate-50/95 dark:bg-slate-900/95 p-4 sm:p-6 md:p-8 space-y-6 select-none overflow-hidden"
    >
      {/* ── 1. Top Telemetry & Precision Hub ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-3.5 h-3.5 rounded-full bg-cyan-500 animate-pulse shadow-[0_0_12px_rgba(6,182,212,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">
                4K ➔ FHD / HD 스마트 비디오 해상도 리사이즈
              </span>
              <span className="px-2 py-0.5 rounded-md bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800/60 font-mono text-[10px] font-bold">
                LANCZOS3 SCALE
              </span>
            </div>
            </div>
        </div>

        {/* 5대 해상도 프리셋 버튼군 */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {(Object.keys(RESOLUTION_PRESETS) as ResolutionPreset[]).map((pKey) => {
            const p = RESOLUTION_PRESETS[pKey];
            const active = selectedPreset === pKey;
            return (
              <button
                key={pKey}
                type="button"
                onClick={() => setSelectedPreset(pKey)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs",
                  active
                    ? "bg-cyan-600 text-white shadow-md shadow-cyan-500/20 scale-102"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                )}
              >
                {pKey === '2160p' && <Tv className="w-3.5 h-3.5" />}
                {pKey === '1440p' && <Monitor className="w-3.5 h-3.5" />}
                {pKey === '1080p' && <Maximize2 className="w-3.5 h-3.5" />}
                {pKey === '720p' && <Smartphone className="w-3.5 h-3.5" />}
                {pKey === '480p' && <Sliders className="w-3.5 h-3.5" />}
                <span>{p.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── 2. Cinematic Scaler Viewport with Scale Frame Box ── */}
      <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden bg-slate-950 border border-slate-200/80 dark:border-white/10 shadow-xl group aspect-video sm:h-[380px] md:h-[440px] flex items-center justify-center">
        {/* Full 4K Background Video Frame */}
        <img
          src={SAMPLE_VIDEOS.city}
          alt="Original 4K City Video Frame"
          className="w-full h-full object-cover filter brightness-95"
        />

        {/* ── Scaled Target Resolution Viewfinder Box (Bottom Left Anchor) ── */}
        <div
          className="absolute bottom-0 left-0 border-2 border-cyan-400 bg-cyan-500/15 backdrop-blur-[1px] transition-all duration-500 shadow-[0_0_30px_rgba(6,182,212,0.35)] flex flex-col justify-between p-3 pointer-events-none"
          style={{
            width: `${current.scalePercent}%`,
            height: `${current.scalePercent}%`,
          }}
        >
          {/* Top Label Inside Box */}
          <div className="flex items-center justify-between">
            <span className="px-2 py-0.5 rounded bg-cyan-600 text-white font-mono text-[10px] font-black tracking-wider shadow-sm">
              {current.label} ({current.width}×{current.height})
            </span>
            <span className="text-cyan-300 font-mono text-[9px] font-bold">
              {current.scalePercent.toFixed(0)}% 면적
            </span>
          </div>

          {/* Bottom Metric Inside Box */}
          <div className="flex items-center justify-between text-white font-mono text-[10px]">
            <span>{current.sizeMB} MB</span>
            <span className="text-emerald-400 font-bold">
              {current.reduction > 0 ? `-${current.reduction}% 용량 절감` : '원본 크기'}
            </span>
          </div>

          {/* Corner Brackets */}
          <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-cyan-300" />
        </div>

        {/* Top Left Global Resolution Badge */}
        <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
          <div className="px-3 py-1.5 rounded-lg bg-black/70 backdrop-blur-md border border-white/15 text-white flex items-center gap-2 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="font-mono text-xs font-black text-cyan-300">
              4K UHD 원본 (3840×2160)
            </span>
          </div>
          <div className="hidden sm:flex px-2.5 py-1.5 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-[11px] font-mono text-slate-300 font-bold">
            124.5 MB 원본 용량
          </div>
        </div>

        {/* Top Right Live Telemetry */}
        <div className="absolute top-4 right-4 z-20">
          <div className="px-3 py-1.5 rounded-lg bg-cyan-600/90 text-white border border-cyan-400 font-mono text-xs font-bold shadow-lg flex items-center gap-1.5">
            <TrendingDown className="w-3.5 h-3.5" />
            <span>
              {current.reduction > 0 ? `용량 -${current.reduction}% 절감` : '원본 해상도 유지'}
            </span>
          </div>
        </div>

        {/* Bottom HUD Info Bar */}
        <div className="absolute bottom-4 inset-x-4 z-20 flex items-center justify-between pointer-events-none">
          <div className="px-3 py-1.5 rounded-lg bg-black/65 backdrop-blur-md border border-white/15 text-white/90 text-xs font-mono">
            스케일 모드: <strong className="text-cyan-400">{current.label}</strong> (Lanczos3 광학 서브픽셀 보간)
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-black/65 backdrop-blur-md border border-white/15 text-white/90 text-xs font-mono">
            FFmpeg 서버 비디오 리스케일러
          </div>
        </div>
      </div>

      {/* ── 3. Resolution Comparison Table Pill ── */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs">
        {(Object.keys(RESOLUTION_PRESETS) as ResolutionPreset[]).map((pKey) => {
          const p = RESOLUTION_PRESETS[pKey];
          const active = selectedPreset === pKey;
          return (
            <div
              key={pKey}
              onClick={() => setSelectedPreset(pKey)}
              className={cn(
                "p-2.5 rounded-lg border text-center transition-all cursor-pointer space-y-0.5",
                active
                  ? "bg-cyan-50 dark:bg-cyan-950/60 border-cyan-300 dark:border-cyan-800 shadow-2xs"
                  : "bg-slate-50 dark:bg-slate-800/50 border-slate-200/60 dark:border-slate-700/60 hover:bg-slate-100"
              )}
            >
              <div className="text-xs font-black font-mono text-slate-800 dark:text-slate-200">
                {p.label}
              </div>
              <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                {p.width}×{p.height}
              </div>
              <div className={cn(
                "text-[10px] font-mono font-bold",
                active ? "text-cyan-700 dark:text-cyan-400" : "text-emerald-600 dark:text-emerald-400"
              )}>
                {p.sizeMB} MB {p.reduction > 0 && `(-${p.reduction}%)`}
              </div>
            </div>
          );
        })}
      </div>

      {/* ── 4. Telemetry Triple Metric Cards (SnapCut Signature 3-Deck) ── */}
      <div className="hidden grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <Maximize2 className="w-3.5 h-3.5 text-cyan-500" />
            <span>해상도 스케일 다운</span>
          </div>
          <div className="text-base font-black text-slate-900 dark:text-white font-mono">
            {current.width} × {current.height} <span className="text-xs text-slate-400 font-normal">px</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            4K UHD (3840×2160) ➔ {current.label} 다운스케일
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <Zap className="w-3.5 h-3.5 text-emerald-500" />
            <span>예상 용량 절감율</span>
          </div>
          <div className="text-base font-black text-emerald-600 dark:text-emerald-400 font-mono">
            {current.sizeMB} MB <span className="text-xs text-emerald-500 font-bold">(-{current.reduction}%)</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            원본 124.5 MB ➔ 초경량 고속 스트리밍 최적화
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
            <span>화질 보정 알고리즘</span>
          </div>
          <div className="text-base font-black text-slate-900 dark:text-white font-mono">
            Lanczos3 3-Lobe
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            에일리어싱 계단현상 0% 선명 디테일 보존
          </p>
        </div>
      </div>
    </div>
  );
}