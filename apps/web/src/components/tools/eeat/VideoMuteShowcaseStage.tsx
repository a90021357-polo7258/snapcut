import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Volume2,
  VolumeX,
  ShieldCheck,
  ShieldAlert,
  Zap,
  Sparkles,
  Music,
  Lock,
  CheckCircle2,
  FileVideo,
  Scissors,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';

interface VideoMuteShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

export function VideoMuteShowcaseStage({ spec }: VideoMuteShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const autoSweepTriggeredRef = useRef(false);

  // [Option A] 하이브리드 모션: 진입 시 사운드 파형 작동 ➔ 1.0초 후 음소거 락온 시연
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    // 1단계: 사운드 켜짐 상태
    setIsMuted(false);

    // 2단계: 0.5초 후 사운드 트랙 100% 분리 소거 락온
    const timer = setTimeout(() => {
      setIsMuted(true);
    }, 500);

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
          <div className="w-3.5 h-3.5 rounded-full bg-rose-500 animate-pulse shadow-[0_0_12px_rgba(244,63,94,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">
                비디오 오디오 트랙 완전 분리 제거
              </span>
              <span className="px-2 py-0.5 rounded-md bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800/60 font-mono text-[10px] font-bold">
                AUDIO DEMUX
              </span>
            </div>
            </div>
        </div>

        {/* 음소거 토글 버튼 */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsMuted((prev) => !prev)}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-2 shadow-sm",
              isMuted
                ? "bg-rose-600 text-white shadow-rose-500/25 scale-102"
                : "bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300"
            )}
          >
            {isMuted ? (
              <>
                <VolumeX className="w-4 h-4 text-white" />
                <span>음소거 락온 (소리 제거됨)</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4 text-emerald-500 animate-bounce" />
                <span>원본 사운드 활성화</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* ── 2. Viewport with Waveform HUD ── */}
      <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden bg-slate-950 border border-slate-200/80 dark:border-white/10 shadow-xl group aspect-video sm:h-[380px] md:h-[440px] flex items-center justify-center">
        {/* Background Video Frame */}
        <img
          src={SAMPLE_VIDEOS.campfire}
          alt="Campfire Video Frame"
          className="w-full h-full object-cover filter brightness-90"
        />

        {/* Cinematic Vignette */}
        <div className="absolute inset-0 bg-radial from-transparent via-black/20 to-black/75 pointer-events-none" />

        {/* Central Audio Waveform Visualizer Bar */}
        <div className="absolute z-20 flex flex-col items-center gap-3">
          <div className="flex items-center gap-1.5 px-4 py-3 rounded-2xl bg-black/70 backdrop-blur-md border border-white/15 shadow-2xl">
            {[...Array(24)].map((_, i) => {
              // 다양한 높이의 사운드 웨이브 바
              const heights = [20, 36, 14, 48, 28, 60, 42, 18, 52, 32, 22, 64, 40, 26, 56, 16, 44, 30, 68, 38, 24, 48, 18, 30];
              const h = heights[i % heights.length];
              return (
                <motion.div
                  key={i}
                  animate={{
                    height: isMuted ? 3 : h,
                    opacity: isMuted ? 0.25 : 0.9,
                    backgroundColor: isMuted ? '#94a3b8' : '#f43f5e',
                  }}
                  transition={{
                    duration: 0.35,
                    delay: i * 0.015,
                  }}
                  className="w-1.5 rounded-full shadow-xs"
                />
              );
            })}
          </div>

          {/* Status Label Below Waveform */}
          <div className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white font-mono text-xs flex items-center gap-1.5 shadow-md">
            {isMuted ? (
              <>
                <VolumeX className="w-3.5 h-3.5 text-rose-400" />
                <span className="text-rose-300 font-bold">오디오 스트림 완전 소거됨 (0 dB)</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                <span className="text-emerald-300 font-bold">AAC 오디오 트랙 재생 중 (82 dB)</span>
              </>
            )}
          </div>
        </div>

        {/* Top Left HUD */}
        <div className="absolute top-4 left-4 z-20 flex items-center gap-2 pointer-events-none">
          <div className="px-3 py-1.5 rounded-lg bg-black/70 backdrop-blur-md border border-white/15 text-white flex items-center gap-2 shadow-lg">
            <span className={cn("w-2 h-2 rounded-full", isMuted ? "bg-rose-500" : "bg-emerald-500 animate-ping")} />
            <span className="font-mono text-xs font-black text-white">
              {isMuted ? "MUTED VIDEO (소리 없음)" : "AUDIO TRACK ON"}
            </span>
          </div>
        </div>

        {/* Top Right Privacy Shield Badge */}
        <div className="absolute top-4 right-4 z-20 pointer-events-none">
          <div className="px-3 py-1.5 rounded-lg bg-rose-600/90 text-white border border-rose-400 font-mono text-xs font-bold shadow-lg flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>HTTPS 전송 · 약 1시간 후 삭제</span>
          </div>
        </div>

        {/* Bottom HUD Info Bar */}
        <div className="absolute bottom-4 inset-x-4 z-20 flex items-center justify-between pointer-events-none">
          <div className="px-3 py-1.5 rounded-lg bg-black/65 backdrop-blur-md border border-white/15 text-white/90 text-xs font-mono">
            결과물: <strong className="text-rose-400">{isMuted ? '순수 영상 비트스트림 (.mp4)' : '오디오 포함 영상 (.mp4)'}</strong>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-black/65 backdrop-blur-md border border-white/15 text-white/90 text-xs font-mono">
            FFmpeg 서버 오디오 스트림 제거 (Demux)
          </div>
        </div>
      </div>

      {/* ── 3. Quick Action Bar ── */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs">
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
          <VolumeX className="w-3.5 h-3.5 text-rose-500" />
          <span>소음 및 주변 음성 원클릭 소거:</span>
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsMuted(true)}
            className="px-3 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800/60 text-xs font-mono font-bold text-rose-700 dark:text-rose-300 hover:bg-rose-100 cursor-pointer flex items-center gap-1"
          >
            <VolumeX className="w-3.5 h-3.5" />
            <span>소리 완전 제거 (음소거 락온)</span>
          </button>
          <button
            type="button"
            onClick={() => setIsMuted(false)}
            className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-mono font-medium text-slate-700 dark:text-slate-300 cursor-pointer flex items-center gap-1"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>소리 복원</span>
          </button>
        </div>
      </div>

      {/* ── 4. Telemetry Triple Metric Cards (SnapCut Signature 3-Deck) ── */}
      <div className="hidden grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <VolumeX className="w-3.5 h-3.5 text-rose-500" />
            <span>오디오 스트림 상태</span>
          </div>
          <div className="text-base font-black text-slate-900 dark:text-white font-mono">
            {isMuted ? '트랙 완전 분리' : 'AAC 192kbps'} <span className="text-xs text-slate-400 font-normal">({isMuted ? '0 dB' : '82 dB'})</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            주변 잡음과 오디오 트랙을 깔끔하게 제거
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <Zap className="w-3.5 h-3.5 text-emerald-500" />
            <span>용량 절감 & 속도</span>
          </div>
          <div className="text-base font-black text-emerald-600 dark:text-emerald-400 font-mono">
            -8.7% 경량화 <span className="text-xs text-emerald-500 font-bold">(0.05s)</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            오디오 데이터 삭제로 파일 용량 순수 감소
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
            <span>영상 비트스트림</span>
          </div>
          <div className="text-base font-black text-slate-900 dark:text-white font-mono">
            화질 손실 0%
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            비디오 재인코딩 없는 고속 디먹싱 추출
          </p>
        </div>
      </div>
    </div>
  );
}