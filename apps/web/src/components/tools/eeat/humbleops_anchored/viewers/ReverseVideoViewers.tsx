// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/ReverseVideoViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR reverse-video
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Rewind, 
  Film, 
  Music, 
  Repeat, 
  CheckCircle2, 
  Download, 
  Sparkles, 
  Layers,
  Zap,
  RotateCcw
} from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] ReverseVideoViewer0: GOP 역방향 디코딩 (GOP INDEX)
 */
export const ReverseVideoViewer0: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutVideoMotionBackground mode="mount" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Rewind className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            REVERSE GOP BUFFER INDEXER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono text-[10px] font-black tracking-wide">
          Frames Indexed
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-sky-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">GOP CACHE MANAGEMENT</span>
              <span className="text-sky-400 font-bold">REVERSE ORDER LOADED</span>
            </div>

            {/* 역순 키프레임 캐시 덱 */}
            <div className="flex items-center justify-between gap-1 p-2 bg-black/60 rounded-xl border border-white/10">
              <div className="flex flex-col items-center gap-1">
                <span className="text-[8px] font-mono text-emerald-400 font-bold">TAIL ➔ HEAD</span>
                <div className="w-9 h-8 rounded-lg bg-sky-500/20 border border-sky-400 text-sky-300 font-mono text-[10px] font-black flex items-center justify-center">
                  F#120
                </div>
              </div>

              <motion.div
                animate={{ x: [10, -10, 10] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                className="flex items-center text-sky-400"
              >
                <Rewind className="w-4 h-4" />
              </motion.div>

              <div className="flex items-center gap-1">
                {['F#90', 'F#60', 'F#30'].map((f) => (
                  <div key={f} className="w-8 h-8 rounded-lg bg-black/60 border border-white/10 text-white/60 font-mono text-[9px] flex items-center justify-center">
                    {f}
                  </div>
                ))}
              </div>

              <motion.div
                animate={{ x: [10, -10, 10] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                className="flex items-center text-sky-400"
              >
                <Rewind className="w-4 h-4" />
              </motion.div>

              <div className="flex flex-col items-center gap-1">
                <span className="text-[8px] font-mono text-white/40">HEAD</span>
                <div className="w-9 h-8 rounded-lg bg-rose-500/20 border border-rose-400 text-rose-300 font-mono text-[10px] font-black flex items-center justify-center">
                  F#001
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>BUFFER STATUS: READY</span>
              <span className="text-emerald-400">NO FRAME DROPS</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">CACHED FRAMES: 120 / 120</span>
            <span className="text-sky-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> REVERSE PIPELINE INITIALIZED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Rewind className="w-4 h-4 text-sky-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            GOP 키프레임 구조 역순 인덱싱 및 안정적 역방향 파이프라인 구축 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-sky-500/20 text-sky-300 font-mono text-[10px] font-bold border border-sky-500/30">
            INDEX READY
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] ReverseVideoViewer1: 프레임 시퀀스 반전 (REVERSE MAP)
 */
export const ReverseVideoViewer1: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutVideoMotionBackground mode="stream" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <RotateCcw className="w-3.5 h-3.5 text-amber-400 animate-spin" style={{ animationDuration: '5s' }} />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            1:1 SYMMETRIC FRAME INVERSION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          Fully Inverted
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">PTS INVERSION: T_end - T_current</span>
              <span className="text-amber-400 font-bold">1:1 MATCHED</span>
            </div>

            {/* 타임스탬프 반전 대조 뷰 */}
            <div className="flex flex-col gap-2 bg-black/60 p-2.5 rounded-xl border border-white/10">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-white/50">ORIGINAL TIMELINE: 00:00 ➔ 05:00</span>
                <span className="text-white/70">FORWARD (1x)</span>
              </div>
              <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full w-full bg-white/20" />
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono mt-1">
                <span className="text-amber-300 font-bold">REVERSED TIMELINE: 05:00 ➔ 00:00</span>
                <span className="text-amber-400 font-bold">REVERSE (-1x)</span>
              </div>
              <div className="h-2.5 w-full bg-amber-950/60 rounded-full overflow-hidden border border-amber-500/30">
                <motion.div
                  animate={{ x: ['100%', '-100%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="h-full w-20 bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_8px_#f59e0b]"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>FRAME COUNT: 300 / 300</span>
              <span className="text-emerald-400">CLEAN TIME INVERSION</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">TIME SYNC: ALIGNED</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> FRAME SEQUENCE REVERSED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <RotateCcw className="w-4 h-4 text-amber-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            영상의 마지막 프레임을 첫 프레임으로 대칭 역정렬 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold border border-amber-500/30">
            REVERSED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] ReverseVideoViewer2: 오디오 리버스 프로세싱 (AUDIO INVERT)
 */
export const ReverseVideoViewer2: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutVideoMotionBackground mode="stream" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Music className="w-3.5 h-3.5 text-purple-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PCM AUDIO BACKMASKING ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          Reverse Audio
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">24-BIT STEREO PCM REVERSE</span>
              <span className="text-purple-400 font-bold">BACKMASKING ACTIVE</span>
            </div>

            {/* 거울상 역방향 파형 그래픽 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex items-center justify-between overflow-hidden">
              {Array.from({ length: 28 }).map((_, idx) => {
                const height = Math.sin((idx / 28) * Math.PI) * 50 + 10;
                return (
                  <motion.div
                    key={idx}
                    animate={{
                      height: [`${height}px`, `${Math.max(6, height * 0.7)}px`, `${height}px`],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: (28 - idx) * 0.04,
                    }}
                    className="flex-1 mx-0.5 rounded-full bg-gradient-to-t from-purple-500 via-pink-400 to-indigo-300 shadow-[0_0_6px_rgba(192,132,252,0.4)]"
                  />
                );
              })}

              {/* 오른쪽에서 왼쪽으로 이동하는 재생 헤드 */}
              <motion.div
                animate={{ left: ['100%', '0%'] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
                className="absolute top-0 bottom-0 w-0.5 bg-rose-400 shadow-[0_0_10px_#fb7185]"
              />
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>SAMPLE RATE: 48.0 kHz</span>
              <span className="text-purple-300">MYSTICAL REVERSE FX</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">AV SYNC: LOCKED</span>
            <span className="text-purple-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> AUDIO TRACK FULLY INVERTED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Music className="w-4 h-4 text-purple-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            오디오 트랙의 PCM 파형 거꾸로 반전 및 신비로운 음향 효과 합성 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-purple-500/20 text-purple-300 font-mono text-[10px] font-bold border border-purple-500/30">
            AUDIO INVERTED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] ReverseVideoViewer3: 실시간 루프 모니터링 (PREVIEW)
 */
export const ReverseVideoViewer3: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutVideoMotionBackground mode="stream" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Repeat className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            BOOMERANG BOUNCE PREVIEW
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          Boomerang Loop
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SEAMLESS BOUNCE MONITOR</span>
              <span className="text-cyan-400 font-bold">FORWARD ⇄ REVERSE</span>
            </div>

            {/* 부메랑 핑퐁 왕복 애니메이션 인디케이터 */}
            <div className="relative h-16 bg-black/60 rounded-xl border border-white/10 p-3 flex items-center justify-between">
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-mono text-white/60">START</span>
                <span className="text-[11px] font-mono text-cyan-300 font-bold">00:00</span>
              </div>

              <div className="flex-1 mx-4 relative flex items-center">
                <div className="h-1.5 w-full bg-slate-800 rounded-full" />
                <motion.div
                  animate={{ left: ['0%', '100%', '0%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute w-4 h-4 rounded-full bg-cyan-400 border-2 border-white shadow-[0_0_12px_#22d3ee] flex items-center justify-center -ml-2"
                />
              </div>

              <div className="flex flex-col items-center">
                <span className="text-[10px] font-mono text-white/60">APEX</span>
                <span className="text-[11px] font-mono text-amber-300 font-bold">03:00</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>FPS: 60 REAL-TIME</span>
              <span className="text-emerald-400">CLEAN FRAME TRANSITION</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SEAMLESS LOOP: READY</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> SMOOTH BOOMERANG SYNC
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Repeat className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            정방향-역방향 무한 바운스 부메랑 모드 실시간 모니터링 완결
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-300 font-mono text-[10px] font-bold border border-cyan-500/30">
            SMOOTH PREVIEW
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] ReverseVideoViewer4: 초고속 로컬 익스포트 (EXPORT)
 */
export const ReverseVideoViewer4: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutVideoMotionBackground mode="export" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            REVERSE VIDEO EXPORTED
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          Instant Save
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 flex flex-col items-center justify-center gap-2 p-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.3)]">
              <Download className="w-6 h-6 animate-bounce" />
            </div>

            <div className="flex flex-col items-center text-center">
              <span className="text-[13px] font-bold text-white">
                REVERSED_4K_MASTER.MP4
              </span>
              <span className="text-[10px] font-mono text-emerald-400 mt-0.5">
                4K UHD · AUDIO BACKMASKED · HIGH-RES
              </span>
            </div>

            <div className="flex items-center gap-2 mt-1">
              <span className="px-2 py-0.5 rounded bg-white/10 text-white/80 font-mono text-[9px] border border-white/10">
                FAST RENDER
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[9px] border border-emerald-500/40">
                HTTPS · ~1H DELETE
              </span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">EXPORT LATENCY: 0.20s</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> HARDWARE ACCELERATED DIRECT SAVE
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            고화질 4K 역재생 비디오 출력 및 다운로드 준비 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold border border-emerald-500/30">
            READY
          </span>
        </div>
      </div>
    </div>
  );
};

