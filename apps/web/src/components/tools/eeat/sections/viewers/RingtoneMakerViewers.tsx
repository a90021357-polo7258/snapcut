// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/RingtoneMakerViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR ringtone-maker
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Bell, 
  Smartphone, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Volume2,
  Clock,
  Scissors,
  Repeat,
  Play
} from 'lucide-react';
import { SnapCutAudioMotionBackground } from './SnapCutAudioMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] RingtoneMakerViewer0: 원곡 음원 인메모리 고속 로드 (IN-MEMORY LOAD)
 */
export const RingtoneMakerViewer0: React.FC<ViewerProps> = () => {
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
          <Bell className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            RINGTONE SOURCE LOADER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          SOURCE: 03:45.00 (FULL SONG)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE: POP_HIT_SONG.MP3</span>
              <span className="text-purple-400 font-bold">AUDIO STREAM READY</span>
            </div>

            {/* 음원 프로파일 */}
            <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2 font-mono text-[9px]">
              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
                <span className="text-white/60">ORIGINAL DURATION:</span>
                <span className="text-purple-300 font-bold">03:45.20 (225 SECONDS)</span>
              </div>
              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
                <span className="text-white/60">SAMPLE RATE & CHANNELS:</span>
                <span className="text-cyan-300 font-bold">44.1 kHz / 2-CH STEREO</span>
              </div>
              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
                <span className="text-white/60">DETECTED CHORUS HIGHLIGHT:</span>
                <span className="text-emerald-300 font-bold">01:05.00 ~ 01:35.00 (HIGH ENERGY)</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>IPHONE LIMIT: MAX 40 SECONDS</span>
              <span className="text-purple-400 font-bold">READY TO SELECT HIGHLIGHT</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SECURE PIPELINE: HTTPS · AUTO-DELETE ~1H</span>
            <span className="text-purple-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> BUFFER MOUNTED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            FULL SONG LOADED: READY FOR 30s CHORUS SELECTION
          </span>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white/10 text-white/70">
          STEP 1/5
        </span>
      </div>
    </div>
  );
};

/**
 * [STEP 02] RingtoneMakerViewer1: 30초 후렴구 사비 구간 정밀 선택 (30s HIGHLIGHT RANGE)
 */
export const RingtoneMakerViewer1: React.FC<ViewerProps> = () => {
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
          <Clock className="w-3.5 h-3.5 text-purple-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            30s CHORUS HIGHLIGHT LOCK
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          SELECTED: 01:05.00 ~ 01:35.00 (30.0s)
        </div>
      </div>

      {/* 중앙 타임라인 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">RINGTONE TIMELINE SELECTOR</span>
            <span className="text-purple-400 font-bold">SMART 40s SNAP</span>
          </div>

          {/* 파형 타임라인 및 30초 선택 박스 */}
          <div className="space-y-2 bg-slate-950/90 rounded-xl border border-white/10 p-2.5">
            <div className="flex justify-between text-[8px] font-mono text-white/50">
              <span>00:00 (INTRO)</span>
              <span className="text-purple-300 font-bold">01:05 (CHORUS START)</span>
              <span className="text-purple-300 font-bold">01:35 (END)</span>
              <span>03:45 (OUTRO)</span>
            </div>

            {/* 타임라인 바 */}
            <div className="relative w-full h-12 bg-slate-900 rounded-lg overflow-hidden flex items-center px-1">
              {/* 배경 48-Bar 파형 */}
              <div className="w-full flex items-center justify-between gap-0.5 h-full opacity-40">
                {Array.from({ length: 48 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-white rounded-full"
                    style={{ height: `${Math.sin(i * 0.3) * 16 + 18}px` }}
                  />
                ))}
              </div>

              {/* 하이라이트 선택 윈도우 (30초) */}
              <div
                className="absolute inset-y-0 bg-purple-600/40 border-2 border-purple-400 rounded-lg flex items-center justify-between px-1 shadow-[0_0_15px_rgba(168,85,247,0.5)]"
                style={{ left: '28%', width: '40%' }}
              >
                <div className="w-1.5 h-6 bg-purple-300 rounded-full" />
                <span className="font-mono text-[9px] font-black text-white bg-black/70 px-1.5 py-0.5 rounded">
                  30.0s HIGHLIGHT
                </span>
                <div className="w-1.5 h-6 bg-purple-300 rounded-full" />
              </div>
            </div>

            <div className="flex items-center justify-between text-[9px] font-mono text-white/60">
              <span className="flex items-center gap-1 text-emerald-400">
                <Repeat className="w-3 h-3" /> INFINITE LOOP AUDITION
              </span>
              <span className="text-purple-300 font-bold">IPHONE COMPLIANT (&lt;40s)</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">PRECISION: 0.01s ACCURACY</span>
            <span className="text-purple-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> RANGE LOCKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            30s HIGHLIGHT LOCKED: APPLYING FADE SMOOTHING
          </span>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white/10 text-white/70">
          STEP 2/5
        </span>
      </div>
    </div>
  );
};

/**
 * [STEP 03] RingtoneMakerViewer2: 시작/끝단 자연스러운 페이드인/아웃 (FADE SMOOTHING)
 */
export const RingtoneMakerViewer2: React.FC<ViewerProps> = () => {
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
          <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            VOLUME FADE SMOOTHER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          IN: 1.5s / OUT: 2.0s
        </div>
      </div>

      {/* 중앙 페이드 커브 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">ANTI-STARTLE VOLUME ENVELOPE</span>
            <span className="text-purple-400 font-bold">CLICK-FREE ZERO CROSSING</span>
          </div>

          {/* 페이드 곡선 다이어그램 */}
          <div className="space-y-2 bg-slate-900/90 rounded-xl border border-white/10 p-2.5 font-mono text-[9px]">
            <div className="flex justify-between items-center text-white/70">
              <span>STARTLE-FREE FADE PROFILE:</span>
              <span className="text-emerald-400 font-bold">PUBLIC SAFE</span>
            </div>

            <div className="relative w-full h-[54px] bg-slate-950 rounded-lg border border-white/5 flex items-center justify-center overflow-hidden">
              <svg className="w-full h-full" viewBox="0 0 300 50" preserveAspectRatio="none">
                {/* 1.5s 페이드인 */}
                <path d="M 0,45 Q 30,45 50,10 L 50,45 Z" fill="rgba(168, 85, 247, 0.2)" />
                <path d="M 0,45 Q 30,45 50,10" stroke="#a855f7" strokeWidth="2" fill="none" />
                {/* 본문 볼륨 */}
                <line x1="50" y1="10" x2="240" y2="10" stroke="#a855f7" strokeWidth="2" />
                {/* 2.0s 페이드아웃 */}
                <path d="M 240,10 Q 260,45 300,45 L 240,45 Z" fill="rgba(168, 85, 247, 0.2)" />
                <path d="M 240,10 Q 260,45 300,45" stroke="#a855f7" strokeWidth="2" fill="none" />
              </svg>
              <div className="absolute inset-x-2 flex justify-between text-[7px] text-white/50 font-mono">
                <span>1.5s FADE-IN</span>
                <span>MAX 0.0 dB</span>
                <span>2.0s FADE-OUT</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-white/60 pt-1 border-t border-white/5">
              <span>START CLICK ARTIFACTS:</span>
              <span className="text-emerald-300 font-bold">0% TOTALLY REMOVED</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">GENTLE RISE: NO SUDDEN BLAST</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> FADES APPLIED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            FADE SMOOTHING APPLIED: SELECT TARGET SMARTPHONE MODEL
          </span>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white/10 text-white/70">
          STEP 3/5
        </span>
      </div>
    </div>
  );
};

/**
 * [STEP 04] RingtoneMakerViewer3: 기기별 전용 포맷 인코딩 (DEVICE PRESET ENCODING)
 */
export const RingtoneMakerViewer3: React.FC<ViewerProps> = () => {
  const [device, setDevice] = useState<'iphone' | 'galaxy'>('iphone');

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
          <Smartphone className="w-3.5 h-3.5 text-purple-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            DEVICE PRESET ENCODER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          TARGET: {device === 'iphone' ? 'IPHONE M4R (AAC 256k)' : 'GALAXY MP3 (320k)'}
        </div>
      </div>

      {/* 중앙 폰 기종 선택 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">SELECT SMARTPHONE OS</span>
            <span className="text-purple-400 font-bold">NATIVE SPEC</span>
          </div>

          {/* 듀얼 폰 프리셋 카드 */}
          <div className="grid grid-cols-2 gap-2 bg-slate-900/90 rounded-xl border border-white/10 p-2.5">
            {/* 아이폰 프리셋 */}
            <button
              onClick={() => setDevice('iphone')}
              className={`p-3 rounded-xl border text-left transition-all ${
                device === 'iphone'
                  ? 'bg-purple-600/30 border-purple-400 text-white shadow-[0_0_12px_rgba(168,85,247,0.5)]'
                  : 'bg-black/40 border-white/5 text-white/60 hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[10px] font-bold mb-1">
                <span>APPLE IPHONE</span>
                <span className="text-[8px] px-1.5 py-0.5 rounded bg-purple-500/30 text-purple-300">.M4R</span>
              </div>
              <span className="font-mono text-[8px] text-white/50 block">
                FDK-AAC 256kbps / iOS 정식 규격 / 아이튠즈 변환 불필요
              </span>
            </button>

            {/* 갤럭시 안드로이드 프리셋 */}
            <button
              onClick={() => setDevice('galaxy')}
              className={`p-3 rounded-xl border text-left transition-all ${
                device === 'galaxy'
                  ? 'bg-purple-600/30 border-purple-400 text-white shadow-[0_0_12px_rgba(168,85,247,0.5)]'
                  : 'bg-black/40 border-white/5 text-white/60 hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[10px] font-bold mb-1">
                <span>SAMSUNG GALAXY</span>
                <span className="text-[8px] px-1.5 py-0.5 rounded bg-cyan-500/30 text-cyan-300">.MP3</span>
              </div>
              <span className="font-mono text-[8px] text-white/50 block">
                LAME 320kbps / 안드로이드 표준 / 알림음·벨소리 즉시 적용
              </span>
            </button>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SPEAKERPHONE OPTIMIZED</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> PRESET READY
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            DEVICE SPEC LOCKED: READY FOR RINGTONE EXPORT
          </span>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white/10 text-white/70">
          STEP 4/5
        </span>
      </div>
    </div>
  );
};

/**
 * [STEP 05] RingtoneMakerViewer4: 벨소리 파일 즉시 저장 (CUSTOM RINGTONE EXPORT)
 */
export const RingtoneMakerViewer4: React.FC<ViewerProps> = () => {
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
          <Download className="w-3.5 h-3.5 text-purple-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            RINGTONE MASTER EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          STATUS: 100% COMPLETE
        </div>
      </div>

      {/* 중앙 최종 렌더 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">EXPORT SPECIFICATION</span>
            <span className="text-purple-400 font-bold">RENDER COMPLETE</span>
          </div>

          {/* 최종 결과 메트릭 */}
          <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2.5 font-mono text-[9px]">
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">OUTPUT RINGTONE FILE:</span>
              <span className="text-purple-300 font-bold">POP_HIT_CHORUS.M4R (OR .MP3)</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">DURATION & FADE:</span>
              <span className="text-emerald-400 font-bold">30.0s (1.5s IN / 2.0s OUT)</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">AUDIO QUALITY:</span>
              <span className="text-cyan-300 font-bold">AAC 256kbps / MP3 320kbps</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">FILE SIZE:</span>
              <span className="text-amber-300 font-bold">1.2 MB (ULTRA LIGHTWEIGHT)</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SETTING READY: NO ITUNES REQUIRED</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> READY TO DOWNLOAD
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            CUSTOM RINGTONE SAVED: SET DIRECTLY ON YOUR SMARTPHONE
          </span>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white/10 text-white/70">
          STEP 5/5
        </span>
      </div>
    </div>
  );
};

