import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RotateCw,
  RotateCcw,
  FlipHorizontal,
  FlipVertical,
  Smartphone,
  Tv,
  Sparkles,
  Zap,
  ShieldCheck,
  CheckCircle2,
  RefreshCw,
  Compass,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';

interface VideoRotateShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

type TransformType = 'cw90' | '180' | 'ccw90' | 'hflip' | 'normal';

interface TransformPreset {
  type: TransformType;
  label: string;
  sub: string;
  angle: number;
  scaleX: number;
  scaleY: number;
  orientation: string;
}

const TRANSFORM_PRESETS: Record<TransformType, TransformPreset> = {
  normal: {
    type: 'normal',
    label: '0° 원본',
    sub: '기본 각도',
    angle: 0,
    scaleX: 1,
    scaleY: 1,
    orientation: '수평 16:9',
  },
  cw90: {
    type: 'cw90',
    label: '90° 시계방향',
    sub: '세로 숏폼 회전',
    angle: 90,
    scaleX: 1,
    scaleY: 1,
    orientation: '세로 9:16',
  },
  180: {
    type: '180',
    label: '180° 상하반전',
    sub: '상하 거꾸로 교정',
    angle: 180,
    scaleX: 1,
    scaleY: 1,
    orientation: '역방향 16:9',
  },
  ccw90: {
    type: 'ccw90',
    label: '270° 반시계',
    sub: '좌회전 교정',
    angle: 270,
    scaleX: 1,
    scaleY: 1,
    orientation: '세로 9:16',
  },
  hflip: {
    type: 'hflip',
    label: '좌우 반전 (거울)',
    sub: '셀카 거울모드',
    angle: 0,
    scaleX: -1,
    scaleY: 1,
    orientation: '미러 모드',
  },
};

export function VideoRotateShowcaseStage({ spec }: VideoRotateShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentTransform, setCurrentTransform] = useState<TransformType>('cw90');
  const autoSweepTriggeredRef = useRef(false);

  const t = TRANSFORM_PRESETS[currentTransform];

  // [Option A] 하이브리드 모션: 진입 시 삐딱한 270도 상태에서 1.0초 후 바른 90도/0도 정렬 시연
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    // 1단계: 거꾸로 뒤집힌 상태
    setCurrentTransform('180');

    // 2단계: 0.45초 후 시계방향 90도 정방향으로 바른 정렬 락온
    const timer = setTimeout(() => {
      setCurrentTransform('cw90');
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
          <div className="w-3.5 h-3.5 rounded-full bg-sky-500 animate-pulse shadow-[0_0_12px_rgba(14,165,233,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">
                스마트폰 세로 촬영 90° 회전 및 좌우 거울 반전
              </span>
              <span className="px-2 py-0.5 rounded-md bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800/60 font-mono text-[10px] font-bold">
                ROTATION METADATA
              </span>
            </div>
            </div>
        </div>

        {/* 5대 회전/반전 프리셋 탭 */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {(Object.keys(TRANSFORM_PRESETS) as TransformType[]).map((typeKey) => {
            const p = TRANSFORM_PRESETS[typeKey];
            const active = currentTransform === typeKey;
            return (
              <button
                key={typeKey}
                type="button"
                onClick={() => setCurrentTransform(typeKey)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs",
                  active
                    ? "bg-sky-600 text-white shadow-md shadow-sky-500/20 scale-102"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                )}
              >
                {typeKey === 'cw90' && <RotateCw className="w-3.5 h-3.5" />}
                {typeKey === 'ccw90' && <RotateCcw className="w-3.5 h-3.5" />}
                {typeKey === '180' && <RefreshCw className="w-3.5 h-3.5" />}
                {typeKey === 'hflip' && <FlipHorizontal className="w-3.5 h-3.5" />}
                {typeKey === 'normal' && <Compass className="w-3.5 h-3.5" />}
                <span>{p.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── 2. Cinematic Rotate Viewport ── */}
      <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden bg-slate-950 border border-slate-200/80 dark:border-white/10 shadow-xl group aspect-video sm:h-[380px] md:h-[440px] flex items-center justify-center">
        {/* Alignment Grid Overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-20 grid grid-cols-6 grid-rows-4">
          {[...Array(24)].map((_, i) => (
            <div key={i} className="border border-white/20" />
          ))}
        </div>

        {/* 360° Circular Compass HUD Ring */}
        <div className="absolute w-72 h-72 rounded-full border border-sky-500/20 pointer-events-none flex items-center justify-center">
          <div className="absolute -top-3 px-2 py-0.5 rounded bg-black/60 text-sky-400 font-mono text-[9px]">0°</div>
          <div className="absolute -right-4 px-2 py-0.5 rounded bg-black/60 text-sky-400 font-mono text-[9px]">90°</div>
          <div className="absolute -bottom-3 px-2 py-0.5 rounded bg-black/60 text-sky-400 font-mono text-[9px]">180°</div>
          <div className="absolute -left-6 px-2 py-0.5 rounded bg-black/60 text-sky-400 font-mono text-[9px]">270°</div>
        </div>

        {/* Dynamic Rotating Video Frame Container */}
        <motion.div
          animate={{
            rotate: t.angle,
            scaleX: t.scaleX,
            scaleY: t.scaleY,
          }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 24,
          }}
          className={cn(
            "relative rounded-xl overflow-hidden shadow-2xl transition-all duration-300",
            (t.angle === 90 || t.angle === 270)
              ? "w-[220px] sm:w-[260px] md:w-[300px] aspect-[9/16]"
              : "w-[85%] sm:w-[80%] aspect-video"
          )}
        >
          <img
            src={SAMPLE_VIDEOS.skater}
            alt="Rotating Skater Video"
            className="w-full h-full object-cover filter brightness-95"
          />

          {/* Border Glow Indicator */}
          <div className="absolute inset-0 border-2 border-sky-400/80 rounded-xl pointer-events-none shadow-[inset_0_0_20px_rgba(14,165,233,0.3)]" />
        </motion.div>

        {/* Top Left HUD */}
        <div className="absolute top-4 left-4 z-20 flex items-center gap-2 pointer-events-none">
          <div className="px-3 py-1.5 rounded-lg bg-black/70 backdrop-blur-md border border-white/15 text-white flex items-center gap-2 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
            <span className="font-mono text-xs font-black text-sky-300">
              회전 각도: {t.angle}°
            </span>
          </div>
          <div className="hidden sm:flex px-2.5 py-1.5 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-[11px] font-mono text-slate-300 font-bold">
            {t.orientation}
          </div>
        </div>

        {/* Top Right HUD */}
        <div className="absolute top-4 right-4 z-20 pointer-events-none">
          <div className="px-3 py-1.5 rounded-lg bg-sky-600/90 text-white border border-sky-400 font-mono text-xs font-bold shadow-lg flex items-center gap-1.5">
            <RotateCw className="w-3.5 h-3.5" />
            <span>메타데이터 방향 전환</span>
          </div>
        </div>

        {/* Bottom HUD Info Bar */}
        <div className="absolute bottom-4 inset-x-4 z-20 flex items-center justify-between pointer-events-none">
          <div className="px-3 py-1.5 rounded-lg bg-black/65 backdrop-blur-md border border-white/15 text-white/90 text-xs font-mono">
            상태: <strong className="text-sky-400">{t.label}</strong> ({t.sub})
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-black/65 backdrop-blur-md border border-white/15 text-white/90 text-xs font-mono">
            재인코딩 0% 비트스트림 회전
          </div>
        </div>
      </div>

      {/* ── 3. Quick Action Buttons ── */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs">
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
          <RotateCw className="w-3.5 h-3.5 text-sky-500" />
          <span>원클릭 90도 회전 컨트롤:</span>
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (currentTransform === 'cw90') setCurrentTransform('180');
              else if (currentTransform === '180') setCurrentTransform('ccw90');
              else if (currentTransform === 'ccw90') setCurrentTransform('normal');
              else setCurrentTransform('cw90');
            }}
            className="px-3 py-1.5 rounded-lg bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800/60 text-xs font-mono font-bold text-sky-700 dark:text-sky-300 hover:bg-sky-100 cursor-pointer flex items-center gap-1"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>시계방향 90°씩 회전</span>
          </button>
          <button
            type="button"
            onClick={() => setCurrentTransform(currentTransform === 'hflip' ? 'normal' : 'hflip')}
            className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-mono font-medium text-slate-700 dark:text-slate-300 cursor-pointer flex items-center gap-1"
          >
            <FlipHorizontal className="w-3.5 h-3.5" />
            <span>좌우 거울모드 토글</span>
          </button>
        </div>
      </div>

      {/* ── 4. Telemetry Triple Metric Cards (SnapCut Signature 3-Deck) ── */}
      <div className="hidden grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <RotateCw className="w-3.5 h-3.5 text-sky-500" />
            <span>각도 보정 상태</span>
          </div>
          <div className="text-base font-black text-slate-900 dark:text-white font-mono">
            {t.angle}° <span className="text-xs text-slate-400 font-normal">({t.orientation})</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            스마트폰 촬영 각도 오류를 수평 정방향으로 보정
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <Zap className="w-3.5 h-3.5 text-emerald-500" />
            <span>변환 방식 & 속도</span>
          </div>
          <div className="text-base font-black text-emerald-600 dark:text-emerald-400 font-mono">
            헤더 방향 보정
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            재인코딩 없는 EXIF 회전 플래그 고속 주입
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
            <span>화질 & 비트레이트</span>
          </div>
          <div className="text-base font-black text-slate-900 dark:text-white font-mono">
            원본 화질 유지
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            4K UHD 60fps 원본 비트레이트 1:1 보존
          </p>
        </div>
      </div>
    </div>
  );
}