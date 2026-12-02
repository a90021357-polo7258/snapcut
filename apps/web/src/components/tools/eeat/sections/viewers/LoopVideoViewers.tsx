// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/LoopVideoViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR loop-video
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Repeat, 
  Film, 
  Volume2, 
  Clock, 
  CheckCircle2, 
  Download, 
  Sparkles, 
  Layers,
  Zap,
  Sliders,
  Play
} from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] LoopVideoViewer0: 비디오 마운트 & 루프 모드 (ENGINE)
 */
export const LoopVideoViewer0: React.FC<ViewerProps> = () => {
  const [mode, setMode] = useState<'simple' | 'pingpong' | 'crossfade'>('pingpong');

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
          <Repeat className="w-3.5 h-3.5 text-sky-400 animate-spin" style={{ animationDuration: '6s' }} />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            3-ALGORITHM LOOP ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono text-[10px] font-black tracking-wide">
          3 Loop Modes
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-sky-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">ALGORITHM SELECTOR</span>
              <span className="text-sky-400 font-bold uppercase">{mode} ACTIVE</span>
            </div>

            {/* 3대 루프 모드 탭 */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'simple', label: '단순 반복', sub: 'Simple Loop', desc: '0s 컷팅 루프' },
                { id: 'pingpong', label: '부메랑 핑퐁', sub: 'Ping-Pong', desc: '앞뒤 왕복 루프' },
                { id: 'crossfade', label: '디졸브 융합', sub: 'Crossfade', desc: '부드러운 오버랩' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setMode(item.id as any)}
                  className={`p-2 rounded-xl border flex flex-col items-center justify-center transition-all ${
                    mode === item.id
                      ? 'bg-sky-500/20 border-sky-400 text-sky-300 shadow-[0_0_15px_rgba(56,189,248,0.25)] scale-105'
                      : 'bg-black/60 border-white/10 text-white/60 hover:bg-white/10'
                  }`}
                >
                  <span className="font-bold text-[11px] text-white">{item.label}</span>
                  <span className="font-mono text-[9px] text-sky-400 mt-0.5">{item.sub}</span>
                  <span className="text-[8px] text-white/40 mt-1">{item.desc}</span>
                </button>
              ))}
            </div>

            <div className="p-2 rounded-lg bg-black/60 border border-white/10 flex items-center justify-between text-[10px] font-mono">
              <span className="text-white/60">SEAMLESS DETECTION</span>
              <span className="text-emerald-400 font-bold">PTS SEAMLESS READY</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">ALGORITHMS: 3 ENGINES</span>
            <span className="text-sky-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> ENGINE SELECTION LOCKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Repeat className="w-4 h-4 text-sky-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            단순 반복, 앞뒤 핑퐁, 크로스페이드 디졸브 3대 루프 알고리즘 탑재
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-sky-500/20 text-sky-300 font-mono text-[10px] font-bold border border-sky-500/30">
            {mode.toUpperCase()}
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] LoopVideoViewer1: 반복 횟수 및 재생 시간 설정 (DURATION)
 */
export const LoopVideoViewer1: React.FC<ViewerProps> = () => {
  const [loops, setLoops] = useState<number>(4);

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
          <Clock className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            DURATION & LOOP MULTIPLIER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          {loops}x Loop · {(loops * 3.75).toFixed(1)}s Total
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">REELS/SHORTS AUTO EXTENSION</span>
              <span className="text-amber-400 font-bold">{loops} REPETITIONS</span>
            </div>

            {/* 반복 횟수 선택 버튼 */}
            <div className="flex items-center justify-between gap-1.5">
              {[2, 3, 4, 5, 8, 10].map((l) => (
                <button
                  key={l}
                  onClick={() => setLoops(l)}
                  className={`flex-1 py-2 rounded-lg font-mono font-bold text-[11px] border transition-all ${
                    loops === l
                      ? 'bg-amber-500 text-black border-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.4)] scale-105'
                      : 'bg-black/60 text-white/70 border-white/10 hover:bg-white/10'
                  }`}
                >
                  {l}x
                </button>
              ))}
            </div>

            {/* 확장된 타임라인 스트립 */}
            <div className="p-2 rounded-lg bg-black/60 border border-white/10 flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-[9px] font-mono text-white/50">
                <span>00:00 (START)</span>
                <span>ORIGINAL: 3.75s</span>
                <span className="text-amber-300 font-bold">TOTAL: {(loops * 3.75).toFixed(1)}s</span>
              </div>
              <div className="flex items-center gap-1">
                {Array.from({ length: loops }).map((_, idx) => (
                  <div
                    key={idx}
                    className="flex-1 h-3 rounded-xs bg-amber-400/80 border border-amber-300/40 flex items-center justify-center text-[7px] font-mono text-black font-black"
                  >
                    {idx + 1}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SNS COMPLIANCE: 15s / 30s READY</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> LOOP DURATION CONFIGURED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-amber-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            짧은 3초 영상을 릴스/쇼츠 기준 15초·30초 길이로 맞춤 자동 연장 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold border border-amber-500/30">
            {(loops * 3.75).toFixed(1)}s DURATION
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] LoopVideoViewer2: 오디오 페이드 & 음소거 조절 (AUDIO)
 */
export const LoopVideoViewer2: React.FC<ViewerProps> = () => {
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
          <Volume2 className="w-3.5 h-3.5 text-purple-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ZERO-CROSSING AUDIO SMOOTHER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          No-Pop Audio
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">CROSSFADE OVERLAP: 0.15s</span>
              <span className="text-purple-400 font-bold">ZERO CROSSING ALIGNED</span>
            </div>

            {/* 크로스페이드 접합부 시각화 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex flex-col justify-center">
              <div className="flex items-center justify-between text-[9px] font-mono text-purple-300 pb-1">
                <span>TAIL (FADE-OUT 0.15s)</span>
                <span className="text-emerald-400 font-bold">POP NOISE: REDUCED</span>
                <span>HEAD (FADE-IN 0.15s)</span>
              </div>

              {/* S-커브 페이드 곡선 오버랩 */}
              <div className="h-8 w-full relative flex items-center">
                <svg className="w-full h-full" viewBox="0 0 200 40" fill="none">
                  {/* 페이드 아웃 곡선 */}
                  <path d="M 0 5 C 70 5, 90 35, 100 35" stroke="#f43f5e" strokeWidth="2.5" />
                  {/* 페이드 인 곡선 */}
                  <path d="M 100 35 C 110 35, 130 5, 200 5" stroke="#10b981" strokeWidth="2.5" />
                  {/* 접합 지점 펄스 핀 */}
                  <circle cx="100" cy="35" r="4" fill="#a855f7" className="animate-pulse" />
                </svg>
              </div>

              <div className="flex items-center justify-between text-[8px] font-mono text-white/40 pt-1">
                <span>LOOP SEAM</span>
                <span className="text-purple-300">SEAMLESS GLUE POINT</span>
                <span>CONTINUOUS</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>AUDIO CLICK REDUCTION: ON</span>
              <span className="text-emerald-400">SMOOTH HEAD-TO-TAIL</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">ZERO CROSSING: 0.000V</span>
            <span className="text-purple-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> AUDIO POP REDUCED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Volume2 className="w-4 h-4 text-purple-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            소리 튐(Pop Noise)을 줄이는 제로 크로싱 오디오 크로스페이드 적용
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-purple-500/20 text-purple-300 font-mono text-[10px] font-bold border border-purple-500/30">
            NO-POP OK
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] LoopVideoViewer3: 실시간 이음새 무지연 프리뷰 (PREVIEW)
 */
export const LoopVideoViewer3: React.FC<ViewerProps> = () => {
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
          <Play className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SEAMLESS LOOP MONITOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          Seamless Loop
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SEAM TIMING GAP</span>
              <span className="text-cyan-400 font-bold">SEAMLESS LOOP</span>
            </div>

            {/* 원형 무한 순환 궤적 시각화 */}
            <div className="relative h-20 flex items-center justify-center">
              <div className="w-24 h-24 rounded-full border-2 border-dashed border-cyan-500/40 flex items-center justify-center relative">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 flex items-start justify-center"
                >
                  <div className="w-3 h-3 rounded-full bg-cyan-400 border border-white shadow-[0_0_10px_#22d3ee] -mt-1.5" />
                </motion.div>

                <div className="flex flex-col items-center">
                  <Repeat className="w-6 h-6 text-cyan-400 animate-pulse" />
                  <span className="text-[9px] font-mono text-cyan-300 font-black mt-0.5">INFINITE</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>PLAYBACK: SMOOTH LOOP</span>
              <span className="text-emerald-400">NO VISUAL GLITCH</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">STUTTER RATE: 0.00%</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> SMOOTH SEAMLESS LOOP
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Play className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            반복 지점 심리스 연결 및 부드러운 실시간 프리뷰 확인 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-300 font-mono text-[10px] font-bold border border-cyan-500/30">
            LOOP VERIFIED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] LoopVideoViewer4: 무재인코딩 고속 스트림 패킹 (EXPORT)
 */
export const LoopVideoViewer4: React.FC<ViewerProps> = () => {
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
            LOOP VIDEO CONCAT COMPLETED
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          Fast Export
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
                SEAMLESS_LOOP_MASTER.MP4
              </span>
              <span className="text-[10px] font-mono text-emerald-400 mt-0.5">
                4x REPEATED · STREAM COPY
              </span>
            </div>

            <div className="flex items-center gap-2 mt-1">
              <span className="px-2 py-0.5 rounded bg-white/10 text-white/80 font-mono text-[9px] border border-white/10">
                STREAM CONCAT
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[9px] border border-emerald-500/40">
                NO RE-ENCODING
              </span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">CONCAT SPEED: 0.50s</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> FAST PACKING COMPLETE
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            비트스트림 복사(Stream Copy)로 화질 손실을 줄인 MP4 저장
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold border border-emerald-500/30">
            DOWNLOAD READY
          </span>
        </div>
      </div>
    </div>
  );
};

