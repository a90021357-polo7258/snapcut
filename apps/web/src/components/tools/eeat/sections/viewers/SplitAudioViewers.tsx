// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/SplitAudioViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR split-audio
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Scissors, 
  Activity, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  Play,
  RotateCcw,
  Zap,
  VolumeX,
  FileArchive
} from 'lucide-react';
import { SnapCutAudioMotionBackground } from './SnapCutAudioMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] SplitAudioViewer0: 장편 오디오 인메모리 버퍼 로드 (BUFFER MOUNT)
 */
export const SplitAudioViewer0: React.FC<ViewerProps> = () => {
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
          <Scissors className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            AUDIO BUFFER MOUNT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          LONG-FORM AUDIO (18:40.00)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE FILE: PODCAST_EP24.WAV</span>
              <span className="text-cyan-400 font-bold">48kHz / 24-bit PCM</span>
            </div>

            {/* 전체 파형 캔버스 */}
            <div className="relative h-20 w-full bg-black/60 rounded-lg p-2 border border-white/10 flex items-center justify-between gap-[2px]">
              {Array.from({ length: 48 }).map((_, i) => {
                const height = 15 + Math.sin(i * 0.3) * 20 + Math.cos(i * 0.7) * 35;
                return (
                  <div
                    key={i}
                    className="flex-1 bg-cyan-400/80 rounded-full transition-all duration-300"
                    style={{ height: `${Math.max(10, Math.min(100, height))}%` }}
                  />
                );
              })}
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>SIZE: 198.4 MB</span>
              <span className="text-cyan-400 font-bold">READY FOR MULTI-SPLIT</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">BUFFER STATUS: READY</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> AUDIO STREAM MOUNTED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <Clock className="w-3.5 h-3.5 text-cyan-400" />
          <span>START: 00:00.00</span>
          <span className="text-white/30">|</span>
          <span>END: 18:40.00</span>
        </div>
        <div className="text-[11px] font-mono text-cyan-400 font-bold flex items-center gap-1.5">
          <Zap className="w-3 h-3 text-cyan-400" />
          <span>STREAM READY</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] SplitAudioViewer1: 분할 모드 및 슬라이스 파라미터 구성 (SPLIT CONFIG)
 */
export const SplitAudioViewer1: React.FC<ViewerProps> = () => {
  const [splitMode, setSplitMode] = useState<'duration' | 'silence' | 'markers'>('duration');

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
          <Scissors className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SPLIT MODE SELECTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          EQUAL 05:00 CHUNKS (4 PARTS)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SPLIT ALGORITHM:</span>
              <span className="text-cyan-400 font-bold">BITSTREAM SLICE</span>
            </div>

            {/* 분할 모드 3-Button 선택 덱 */}
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setSplitMode('duration')}
                className={`p-2 rounded-lg border text-left flex flex-col gap-1 transition-all ${
                  splitMode === 'duration'
                    ? 'border-cyan-500 bg-cyan-500/20 text-cyan-300'
                    : 'border-white/10 bg-black/40 text-white/60 hover:border-white/20'
                }`}
              >
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold">
                  <Clock className="w-3 h-3 text-cyan-400" />
                  <span>EQUAL TIME</span>
                </div>
                <span className="font-mono text-[8px] text-white/50">Every 5m 00s</span>
              </button>

              <button
                onClick={() => setSplitMode('silence')}
                className={`p-2 rounded-lg border text-left flex flex-col gap-1 transition-all ${
                  splitMode === 'silence'
                    ? 'border-cyan-500 bg-cyan-500/20 text-cyan-300'
                    : 'border-white/10 bg-black/40 text-white/60 hover:border-white/20'
                }`}
              >
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold">
                  <VolumeX className="w-3 h-3 text-emerald-400" />
                  <span>SILENCE</span>
                </div>
                <span className="font-mono text-[8px] text-white/50">-40dB &gt; 1.5s</span>
              </button>

              <button
                onClick={() => setSplitMode('markers')}
                className={`p-2 rounded-lg border text-left flex flex-col gap-1 transition-all ${
                  splitMode === 'markers'
                    ? 'border-cyan-500 bg-cyan-500/20 text-cyan-300'
                    : 'border-white/10 bg-black/40 text-white/60 hover:border-white/20'
                }`}
              >
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold">
                  <Scissors className="w-3 h-3 text-amber-400" />
                  <span>MANUAL</span>
                </div>
                <span className="font-mono text-[8px] text-white/50">Custom Markers</span>
              </button>
            </div>

            {/* 마커 분할 미리보기 바 */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[9px] font-mono text-white/60">
                <span>ESTIMATED PARTS: 4 TRACKS</span>
                <span className="text-cyan-400 font-bold">NO RE-ENCODING</span>
              </div>
              <div className="h-4 w-full bg-black/60 rounded-md border border-white/10 flex overflow-hidden">
                <div className="w-[27%] bg-cyan-500/60 border-r border-white/40 flex items-center justify-center text-[8px] font-mono text-white">01</div>
                <div className="w-[27%] bg-cyan-500/50 border-r border-white/40 flex items-center justify-center text-[8px] font-mono text-white">02</div>
                <div className="w-[27%] bg-cyan-500/60 border-r border-white/40 flex items-center justify-center text-[8px] font-mono text-white">03</div>
                <div className="w-[19%] bg-cyan-500/40 flex items-center justify-center text-[8px] font-mono text-white">04</div>
              </div>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">CONFIG LOCKED: EQUAL 5-MIN</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> READY TO SPLIT
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <span>SEGMENT INTERVAL:</span>
          <span className="text-cyan-400 font-bold">300.00 SEC</span>
        </div>
        <div className="text-[11px] font-mono text-cyan-400 font-bold">
          TOTAL 4 FILES
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] SplitAudioViewer2: 무손실 비트스트림 고속 슬라이스 (BITSTREAM SLICING)
 */
export const SplitAudioViewer2: React.FC<ViewerProps> = () => {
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
          <Scissors className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            BITSTREAM SLICING IN PROGRESS
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          88% SLICED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">ACTIVE WORKER: BITSTREAM MUX</span>
              <span className="text-cyan-400 font-bold">120x REALTIME</span>
            </div>

            {/* 분할 진행 상태 4-트랙 매트릭스 */}
            <div className="space-y-1.5 font-mono text-[9px]">
              <div className="p-1.5 rounded-lg bg-black/60 border border-emerald-500/40 flex items-center justify-between">
                <span className="text-emerald-300 font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  PART 1: 00:00 - 05:00 (52.8 MB)
                </span>
                <span className="text-emerald-400 font-bold">DONE</span>
              </div>
              <div className="p-1.5 rounded-lg bg-black/60 border border-emerald-500/40 flex items-center justify-between">
                <span className="text-emerald-300 font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  PART 2: 05:00 - 10:00 (52.8 MB)
                </span>
                <span className="text-emerald-400 font-bold">DONE</span>
              </div>
              <div className="p-1.5 rounded-lg bg-black/60 border border-cyan-500/40 flex items-center justify-between">
                <span className="text-cyan-300 font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  PART 3: 10:00 - 15:00 (52.8 MB)
                </span>
                <span className="text-cyan-400 font-bold">SLICING 88%</span>
              </div>
              <div className="p-1.5 rounded-lg bg-black/60 border border-white/10 flex items-center justify-between text-white/40">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
                  PART 4: 15:00 - 18:40 (39.2 MB)
                </span>
                <span>QUEUED</span>
              </div>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">FRAME INTEGRITY: VERIFIED</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <Zap className="w-3 h-3 text-cyan-400" /> FAST SLICING
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <span>PROGRESS:</span>
          <span className="text-cyan-400 font-bold">3 / 4 TRACKS</span>
        </div>
        <div className="text-[11px] font-mono text-cyan-400 font-bold">
          SLICING
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] SplitAudioViewer3: 5ms 마이크로 페이드 스무딩 (SMOOTHING ENGINE)
 */
export const SplitAudioViewer3: React.FC<ViewerProps> = () => {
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
          <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            MICRO-FADE & ANTI-CLICK ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          POP & CLICK: 0.00%
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">CROSSING: ZERO-CROSS DETECT</span>
              <span className="text-emerald-400 font-bold">5ms S-CURVE FADE</span>
            </div>

            {/* 페이드 커브 비교 그래픽 */}
            <div className="grid grid-cols-2 gap-2 my-1">
              <div className="p-2 rounded-lg bg-red-950/20 border border-red-500/30 font-mono text-[9px] flex flex-col justify-between h-20">
                <span className="text-red-400 font-bold">RAW CUT (ABRUPT)</span>
                <div className="h-6 w-full bg-black/50 rounded flex items-center px-2">
                  <div className="h-[2px] w-full bg-red-500/80 relative">
                    <span className="absolute right-0 -top-1 w-2 h-2 rounded-full bg-red-400 animate-ping" />
                  </div>
                </div>
                <span className="text-red-300/70 text-[8px]">Popping / Glitch Detected</span>
              </div>

              <div className="p-2 rounded-lg bg-emerald-950/20 border border-emerald-500/40 font-mono text-[9px] flex flex-col justify-between h-20">
                <span className="text-emerald-300 font-bold">ANTIGRAVITY SMOOTH</span>
                <div className="h-6 w-full bg-black/50 rounded flex items-center px-2">
                  <svg className="w-full h-full" viewBox="0 0 100 24">
                    <path
                      d="M 0 20 C 30 20, 40 4, 100 4"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
                <span className="text-emerald-400 text-[8px]">Click-Free Seamless Edge</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>BOUNDARIES: 4 CUT POINTS</span>
              <span className="text-emerald-400 font-bold">CLEAN TRANSITION</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">AUDIT: BROADCAST COMPLIANT</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> FADE ENGINE READY
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>FADE DURATION:</span>
          <span className="text-emerald-400 font-bold">5.00 MS</span>
        </div>
        <div className="text-[11px] font-mono text-emerald-400 font-bold">
          ARTIFACT FREE
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] SplitAudioViewer4: 개별 트랙 ZIP 패키징 일괄 내보내기 (PACKAGE EXPORT)
 */
export const SplitAudioViewer4: React.FC<ViewerProps> = () => {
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
          <FileArchive className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SPLIT PACKAGE READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          4 TRACKS (ZIP 197.6 MB)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">PACKAGE: PODCAST_EP24_SPLIT.ZIP</span>
              <span className="text-cyan-400 font-bold">ORIGINAL 24-bit PCM</span>
            </div>

            {/* 완성된 파일 리스트 */}
            <div className="space-y-1 font-mono text-[9px]">
              <div className="p-1 rounded bg-black/50 border border-white/10 flex items-center justify-between">
                <span className="text-white/80">01_PODCAST_EP24_PART1.WAV</span>
                <span className="text-cyan-400">05:00.00 · 52.8 MB</span>
              </div>
              <div className="p-1 rounded bg-black/50 border border-white/10 flex items-center justify-between">
                <span className="text-white/80">02_PODCAST_EP24_PART2.WAV</span>
                <span className="text-cyan-400">05:00.00 · 52.8 MB</span>
              </div>
              <div className="p-1 rounded bg-black/50 border border-white/10 flex items-center justify-between">
                <span className="text-white/80">03_PODCAST_EP24_PART3.WAV</span>
                <span className="text-cyan-400">05:00.00 · 52.8 MB</span>
              </div>
              <div className="p-1 rounded bg-black/50 border border-white/10 flex items-center justify-between">
                <span className="text-white/80">04_PODCAST_EP24_PART4.WAV</span>
                <span className="text-cyan-400">03:40.00 · 39.2 MB</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>DIRECT STREAM SPLIT</span>
              <span className="text-emerald-400 font-bold">QUALITY PRESERVED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">INTEGRITY: SHA-256 VERIFIED</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> READY TO DOWNLOAD
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <Download className="w-3.5 h-3.5 text-cyan-400" />
          <span>FORMAT:</span>
          <span className="text-cyan-400 font-bold">ZIP ARCHIVE (4 TRACKS)</span>
        </div>
        <div className="text-[11px] font-mono text-cyan-400 font-bold flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          <span>INSTANT EXPORT</span>
        </div>
      </div>
    </div>
  );
};

