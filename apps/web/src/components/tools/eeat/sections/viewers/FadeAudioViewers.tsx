// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/FadeAudioViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR fade-audio
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown, 
  Sliders, 
  Volume2, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  Activity, 
  Layers,
  Zap,
  Clock
} from 'lucide-react';
import { SnapCutAudioMotionBackground } from './SnapCutAudioMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] FadeAudioViewer0: 오디오 엔벨로프 과도현상 스캔 (SCAN)
 */
export const FadeAudioViewer0: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutAudioMotionBackground mode="decode" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Activity className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ENVELOPE TRANSIENT SCANNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          ABRUPT CUT DETECTED (0ms FADE)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE: BGM_TRACK.MP3</span>
              <span className="text-amber-400 font-bold">START/END TRANSIENTS</span>
            </div>

            {/* 급격한 컷 파형 가시화 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex items-center justify-between gap-0.5 overflow-hidden">
              {/* 시작 급격한 컷 경고 */}
              <div className="absolute left-1 top-1 bottom-1 w-8 bg-rose-500/10 border border-rose-500/40 rounded flex flex-col items-center justify-center z-10">
                <span className="text-[7px] font-mono text-rose-300 font-bold">POP!</span>
                <span className="text-[6px] font-mono text-white/40">NO FADE</span>
              </div>

              {/* 48-Bar 파형 */}
              {Array.from({ length: 48 }).map((_, idx) => {
                const heightPercent = 20 + Math.sin(idx * 0.35) * 35 + Math.cos(idx * 0.7) * 20;
                return (
                  <div
                    key={idx}
                    className="flex-1 bg-gradient-to-t from-amber-500 to-amber-300 rounded-full"
                    style={{
                      height: `${Math.max(12, Math.min(100, heightPercent))}%`,
                    }}
                  />
                );
              })}

              {/* 끝 급격한 컷 경고 */}
              <div className="absolute right-1 top-1 bottom-1 w-8 bg-rose-500/10 border border-rose-500/40 rounded flex flex-col items-center justify-center z-10">
                <span className="text-[7px] font-mono text-rose-300 font-bold">CLICK!</span>
                <span className="text-[6px] font-mono text-white/40">NO FADE</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span className="text-rose-400">갑작스러운 시작/종료 노이즈</span>
              <span className="text-emerald-400">BEZIER ENVELOPE NEEDED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">TRANSIENT MAP BUILT</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> FADE SLOTS READY
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            TRANSIENTS IDENTIFIED: READY FOR CURVE ENVELOPE MAPPING
          </span>
        </div>
        <span className="font-mono text-[10px] text-amber-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 02] FadeAudioViewer1: 페이드인 / 아웃 시간 슬라이더 (TIMERS)
 */
export const FadeAudioViewer1: React.FC<ViewerProps> = () => {
  const [fadeInSec, setFadeInSec] = useState(2.5);
  const [fadeOutSec, setFadeOutSec] = useState(3.5);

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutAudioMotionBackground mode="spectrum" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Sliders className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            FADE DURATION CONTROLLER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          IN: {fadeInSec}s • OUT: {fadeOutSec}s
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">ENVELOPE TIME SLICES</span>
              <span className="text-cyan-400 font-bold">TOTAL DURATION: 03m 45s</span>
            </div>

            {/* 페이드인/아웃 슬라이더 제어기 */}
            <div className="space-y-2 bg-black/60 rounded-xl border border-white/10 p-2.5 font-mono">
              {/* Fade In */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[9px]">
                  <span className="text-cyan-300 font-bold flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" /> FADE IN (시작 음량 증가):
                  </span>
                  <span className="text-white font-bold">{fadeInSec.toFixed(1)}s</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="10"
                  step="0.5"
                  value={fadeInSec}
                  onChange={(e) => setFadeInSec(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                />
              </div>

              {/* Fade Out */}
              <div className="space-y-1 pt-1">
                <div className="flex items-center justify-between text-[9px]">
                  <span className="text-amber-300 font-bold flex items-center gap-1">
                    <TrendingDown className="w-3 h-3" /> FADE OUT (종료 음량 감쇠):
                  </span>
                  <span className="text-white font-bold">{fadeOutSec.toFixed(1)}s</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="10"
                  step="0.5"
                  value={fadeOutSec}
                  onChange={(e) => setFadeOutSec(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>ANTI-CLICK FILTER: ON</span>
              <span className="text-cyan-400 font-bold">NATURAL DYNAMICS</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">DURATION BOUND</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> TIMECODES LOCKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            FADE BOUNDARIES DEFINED: {fadeInSec}s HEAD / {fadeOutSec}s TAIL
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 03] FadeAudioViewer2: S-Curve 베지어 곡선 엔벨로프 (BEZIER)
 */
export const FadeAudioViewer2: React.FC<ViewerProps> = () => {
  const [curveType, setCurveType] = useState<'linear' | 'scurve' | 'log'>('scurve');

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutAudioMotionBackground mode="codec" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <TrendingUp className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            BEZIER ENVELOPE CURVATURE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          {curveType === 'scurve' ? 'S-CURVE (NATURAL EASING)' : curveType === 'log' ? 'LOGARITHMIC (EXP)' : 'LINEAR (STRAIGHT)'}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">CURVATURE FORMULA: BEZIER</span>
              <span className="text-emerald-400 font-bold">SMOOTH ACCELERATION</span>
            </div>

            {/* 곡선 선택 버튼 및 대형 SVG 캔버스 */}
            <div className="space-y-1.5 bg-black/70 rounded-xl border border-white/10 p-2">
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: 'linear', label: 'Linear' },
                  { id: 'scurve', label: 'S-Curve (추천)' },
                  { id: 'log', label: 'Logarithmic' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurveType(item.id as any)}
                    className={`p-1 rounded border font-mono text-[8px] font-bold text-center transition-all ${
                      curveType === item.id
                        ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                        : 'border-white/10 bg-slate-800 text-white/50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* SVG 베지어 곡선 시각화 */}
              <div className="relative h-12 bg-slate-950 rounded-lg border border-white/5 flex items-center justify-center p-1 overflow-hidden">
                <svg className="w-full h-10 overflow-visible" viewBox="0 0 280 40">
                  <line x1="0" y1="36" x2="280" y2="36" stroke="#334155" strokeWidth="1" />
                  <line x1="0" y1="4" x2="280" y2="4" stroke="#334155" strokeWidth="1" strokeDasharray="2 2" />

                  {curveType === 'linear' && (
                    <path d="M 10,36 L 90,4 L 190,4 L 270,36" fill="none" stroke="#10b981" strokeWidth="2.5" />
                  )}
                  {curveType === 'scurve' && (
                    <path d="M 10,36 C 45,36 55,4 90,4 L 190,4 C 225,4 235,36 270,36" fill="none" stroke="#10b981" strokeWidth="2.5" />
                  )}
                  {curveType === 'log' && (
                    <path d="M 10,36 Q 40,4 90,4 L 190,4 Q 240,4 270,36" fill="none" stroke="#10b981" strokeWidth="2.5" />
                  )}
                </svg>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>SMOOTH RAMP AT 0.0s</span>
              <span className="text-emerald-400 font-bold">AUDITORY HARMONY</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">ENVELOPE COMPILED</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> CURVE APPLIED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            CINEMATIC S-CURVE BEZIER ENVELOPE APPLIED TO TRANSITIONS
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 04] FadeAudioViewer3: 실시간 페이드 궤적 추적 재생 (AUDITION)
 */
export const FadeAudioViewer3: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutAudioMotionBackground mode="loudnorm" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Clock className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            TRAJECTORY TRACKER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          SMOOTH VOLUME TRANSITION
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-2.5 flex flex-col justify-between">
            {/* 페이드 궤적 가시화 */}
            <div className="relative h-24 bg-slate-950 rounded-lg border border-cyan-500/30 p-2 flex flex-col justify-between overflow-hidden">
              <div className="flex items-center justify-between text-[8px] font-mono text-white/50">
                <span>FADE-IN IN PROGRESS (0% ➔ 100%)</span>
                <span className="text-cyan-300 font-bold">GAIN: 0.65x (+65%)</span>
              </div>

              {/* 볼륨 진폭 스무스 상승 바 */}
              <div className="h-8 flex items-center justify-between gap-1 px-1">
                {Array.from({ length: 32 }).map((_, i) => {
                  const multiplier = i < 12 ? (i / 12) : 1;
                  return (
                    <div
                      key={i}
                      className="flex-1 bg-gradient-to-t from-cyan-500 to-teal-300 rounded-full"
                      style={{
                        height: `${Math.max(10, (30 + Math.sin(i * 0.4) * 40) * multiplier)}%`,
                      }}
                    />
                  );
                })}
              </div>

              <div className="flex items-center justify-between text-[7px] font-mono text-white/40">
                <span>0.0s [SILENCE]</span>
                <span className="text-cyan-400">1.25s [MID-RAMP]</span>
                <span>2.5s [100% NOMINAL]</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50 pt-1">
              <span>LISTENER PERCEPTION: SILKY SMOOTH</span>
              <span className="text-cyan-400 font-bold">SMOOTH TRANSITION</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">AUDITION CONFIRMED</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> FADE VALIDATED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            FADE IN/OUT ENVELOPE AUDITION VERIFIED: READY FOR EXPORT
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 05] FadeAudioViewer4: 페이드 효과 완성 음원 다운로드 (EXPORT)
 */
export const FadeAudioViewer4: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutAudioMotionBackground mode="export" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            FADED AUDIO MASTER READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          S-CURVE INTEGRATED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">TARGET: FADED_MASTER_TRACK.MP3</span>
              <span className="text-emerald-400 font-bold">100% COMPLETE</span>
            </div>

            {/* 다운로드 카드 및 세부 스펙 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2.5 flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-mono font-bold text-white">S-CURVE FADED AUDIO</span>
                </div>
                <p className="text-[10px] font-mono text-emerald-300">
                  FADE IN: 2.5s • FADE OUT: 3.5s • 320kbps
                </p>
                <p className="text-[9px] font-mono text-white/50">
                  FILE SIZE: 8.2 MB • SMOOTH FADE
                </p>
              </div>

              <div className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-black font-mono font-black text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-500/20 hover:scale-105 transition-transform cursor-pointer">
                <Download className="w-3.5 h-3.5 text-black" />
                <span>SAVE AUDIO</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>HARDWARE ACCELERATION: ACTIVE</span>
              <span className="text-emerald-400 font-bold">PODCAST / BGM READY</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">CONTAINER: MP3 / CBR 320k</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> AUDIO PACKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-xs font-mono font-medium text-white/90">
            AUDIO FADE PROCESSING FINISHED: DIRECT DOWNLOAD READY
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

