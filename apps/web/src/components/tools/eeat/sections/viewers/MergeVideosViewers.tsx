// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/MergeVideosViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR merge-videos
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Layers, 
  ArrowRightLeft, 
  Film, 
  Shuffle, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  GripVertical,
  Plus,
  Play,
  Zap
} from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] MergeVideosViewer0: 다중 클립 시퀀스 마운트 (MOUNT)
 */
export const MergeVideosViewer0: React.FC<ViewerProps> = () => {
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
          <Layers className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            MULTI-CLIP TIMELINE MOUNTER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          3 CLIPS LOADED (19:27 TOTAL)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SEQUENCE: 3 VIDEO STREAMS</span>
              <span className="text-amber-400 font-bold">ALL 1080p @ 60FPS</span>
            </div>

            {/* 마운트된 클립 리스트 타임라인 */}
            <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2">
              <div className="flex items-center justify-between bg-slate-800/80 px-2 py-1.5 rounded-lg border border-white/5 text-[10px] font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded bg-amber-500/30 text-amber-300 flex items-center justify-center font-bold text-[8px]">
                    1
                  </span>
                  <span className="text-white font-medium">Intro_Clip.mp4</span>
                </div>
                <span className="text-amber-300 font-bold">04:12</span>
              </div>

              <div className="flex items-center justify-between bg-slate-800/80 px-2 py-1.5 rounded-lg border border-white/5 text-[10px] font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded bg-amber-500/30 text-amber-300 flex items-center justify-center font-bold text-[8px]">
                    2
                  </span>
                  <span className="text-white font-medium">Main_Scene.mp4</span>
                </div>
                <span className="text-amber-300 font-bold">12:30</span>
              </div>

              <div className="flex items-center justify-between bg-slate-800/80 px-2 py-1.5 rounded-lg border border-white/5 text-[10px] font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded bg-amber-500/30 text-amber-300 flex items-center justify-center font-bold text-[8px]">
                    3
                  </span>
                  <span className="text-white font-medium">Outro_Credits.mp4</span>
                </div>
                <span className="text-amber-300 font-bold">02:45</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>CODEC MATCH: H.264 / AAC</span>
              <span className="text-emerald-400 font-bold">MATCHED RESOLUTION</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">CONCAT DEMUXER READY</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> TRACKS MOUNTED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            3 CLIPS SERIALIZED: READY FOR ORDERING & TRANSITIONS
          </span>
        </div>
        <span className="font-mono text-[10px] text-amber-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 02] MergeVideosViewer1: 타임라인 클립 순서 재배열 (ORDER)
 */
export const MergeVideosViewer1: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutVideoMotionBackground mode="keyframe" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Shuffle className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SEQUENCE REORDER ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          DRAG & DROP REORDERING
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">ARRANGEMENT: PLAYLIST TIMELINE</span>
              <span className="text-cyan-400 font-bold">SWAP REORDER ACTIVE</span>
            </div>

            {/* 드래그 재배열 시각화 카드 */}
            <div className="grid grid-cols-3 gap-2 bg-black/60 rounded-xl border border-white/10 p-2.5">
              <div className="rounded-lg bg-slate-800/90 border border-cyan-400/50 p-2 flex flex-col items-center justify-between text-center relative group">
                <span className="absolute -top-1.5 -left-1.5 w-4 h-4 rounded-full bg-cyan-500 text-black font-mono font-black text-[9px] flex items-center justify-center">
                  1
                </span>
                <Film className="w-4 h-4 text-cyan-300 mb-1" />
                <span className="text-[9px] font-mono font-bold text-white truncate w-full">Intro_Clip</span>
                <span className="text-[8px] font-mono text-cyan-300">04:12</span>
              </div>

              <div className="rounded-lg bg-cyan-950/40 border-2 border-cyan-400 p-2 flex flex-col items-center justify-between text-center relative shadow-lg shadow-cyan-500/20">
                <span className="absolute -top-1.5 -left-1.5 w-4 h-4 rounded-full bg-cyan-500 text-black font-mono font-black text-[9px] flex items-center justify-center">
                  2
                </span>
                <GripVertical className="w-4 h-4 text-cyan-400 animate-bounce mb-1" />
                <span className="text-[9px] font-mono font-bold text-cyan-200 truncate w-full">Main_Scene</span>
                <span className="text-[8px] font-mono text-white/80">12:30 (DRAGGING)</span>
              </div>

              <div className="rounded-lg bg-slate-800/90 border border-white/10 p-2 flex flex-col items-center justify-between text-center relative">
                <span className="absolute -top-1.5 -left-1.5 w-4 h-4 rounded-full bg-white/20 text-white font-mono font-black text-[9px] flex items-center justify-center">
                  3
                </span>
                <Film className="w-4 h-4 text-white/60 mb-1" />
                <span className="text-[9px] font-mono font-bold text-white truncate w-full">Outro_Credits</span>
                <span className="text-[8px] font-mono text-white/60">02:45</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>SWAP TARGET: SLOT 2 &lt;-&gt; 3</span>
              <span className="text-cyan-400 font-bold">INDEX AUTO-UPDATE</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">PLAYLIST: INTRO ➔ SCENE ➔ OUTRO</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> ORDER LOCKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            SEQUENCE ORDER PERSISTED: PRESERVING NATIVE TIMECODES
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 03] MergeVideosViewer2: 트랜지션 효과 선택 (TRANSITION)
 */
export const MergeVideosViewer2: React.FC<ViewerProps> = () => {
  const [transitionType, setTransitionType] = useState<'cut' | 'dissolve' | 'fade'>('dissolve');

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutVideoMotionBackground mode="scrubber" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <ArrowRightLeft className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            CROSS-CLIP TRANSITION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          {transitionType.toUpperCase()} (0.5s OVERLAP)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">INTERSECTIONS: 2 JUNCTIONS</span>
              <span className="text-emerald-400 font-bold">X-FADE COMPOSITOR</span>
            </div>

            {/* 트랜지션 선택기 UI */}
            <div className="space-y-2 bg-black/60 rounded-xl border border-white/10 p-2.5">
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => setTransitionType('cut')}
                  className={`p-1.5 rounded-lg border font-mono text-[9px] font-bold text-center transition-all ${
                    transitionType === 'cut'
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                      : 'border-white/10 bg-slate-800/60 text-white/60 hover:border-white/20'
                  }`}
                >
                  HARD CUT (0s)
                </button>
                <button
                  type="button"
                  onClick={() => setTransitionType('dissolve')}
                  className={`p-1.5 rounded-lg border font-mono text-[9px] font-bold text-center transition-all ${
                    transitionType === 'dissolve'
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                      : 'border-white/10 bg-slate-800/60 text-white/60 hover:border-white/20'
                  }`}
                >
                  DISSOLVE (0.5s)
                </button>
                <button
                  type="button"
                  onClick={() => setTransitionType('fade')}
                  className={`p-1.5 rounded-lg border font-mono text-[9px] font-bold text-center transition-all ${
                    transitionType === 'fade'
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                      : 'border-white/10 bg-slate-800/60 text-white/60 hover:border-white/20'
                  }`}
                >
                  FADE TO BLACK
                </button>
              </div>

              {/* 트랜지션 타임라인 그래픽 */}
              <div className="relative h-7 bg-slate-900 rounded-lg border border-white/10 flex items-center px-2">
                <div className="w-5/12 h-3 rounded bg-blue-500/60 flex items-center justify-center text-[7px] font-mono text-white font-bold">
                  CLIP 1
                </div>
                <div className="w-2/12 h-4 rounded bg-emerald-500 text-black flex items-center justify-center text-[7px] font-mono font-black animate-pulse">
                  0.5s
                </div>
                <div className="w-5/12 h-3 rounded bg-amber-500/60 flex items-center justify-center text-[7px] font-mono text-white font-bold">
                  CLIP 2
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>AUDIO CROSSFADE: -3dB EQUAL POWER</span>
              <span className="text-emerald-400 font-bold">GLITCH-FREE</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SMOOTH BLEND: 30 FRAMES</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> TRANSITION APPLIED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            CINEMATIC DISSOLVE PREVIEW GENERATED
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 04] MergeVideosViewer3: 스트림 복사 무재인코딩 병합 (MERGE)
 */
export const MergeVideosViewer3: React.FC<ViewerProps> = () => {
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
          <Zap className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            STREAM-COPY CONCAT DEMUXER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          100x ULTRA-FAST PASS-THROUGH
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">PIPELINE: FFMPEG CONCAT FILTER</span>
              <span className="text-cyan-400 font-bold">PTS SYNC: 0.00ms JITTER</span>
            </div>

            {/* 스트림 병합 처리 프로그레스 */}
            <div className="space-y-2 bg-black/60 rounded-xl border border-white/10 p-2.5">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-white/80">RE-ENCODING STATUS:</span>
                <span className="text-emerald-400 font-bold">DIRECT STREAM COPY</span>
              </div>

              {/* 진행률 바 */}
              <div className="relative w-full h-3 bg-slate-800 rounded-full overflow-hidden border border-white/10">
                <div className="h-full bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400 w-full animate-pulse" />
              </div>

              <div className="grid grid-cols-2 gap-2 text-[9px] font-mono pt-1">
                <div className="flex items-center justify-between bg-slate-800/80 px-2 py-1 rounded">
                  <span className="text-white/60">AUDIO PTS:</span>
                  <span className="text-cyan-300 font-bold">ALIGNED</span>
                </div>
                <div className="flex items-center justify-between bg-slate-800/80 px-2 py-1 rounded">
                  <span className="text-white/60">KEYFRAME SINK:</span>
                  <span className="text-emerald-300 font-bold">ALIGNED I-FRAME</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>BUFFER DRIFT: No Permanent Storage</span>
              <span className="text-cyan-400 font-bold">PASS-THROUGH SECURED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">TOTAL DURATION: 19m 27s</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> STREAM MERGED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            CONCAT MERGE COMPLETE: PACKING OUTPUT CONTAINER
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 05] MergeVideosViewer4: 단일 통합 비디오 저장 (EXPORT)
 */
export const MergeVideosViewer4: React.FC<ViewerProps> = () => {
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
          <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            MERGED MASTER VIDEO READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          19:27 • SINGLE FILE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">OUTPUT: MERGED_MASTER_1080P.MP4</span>
              <span className="text-emerald-400 font-bold">EXPORT READY</span>
            </div>

            {/* 다운로드 카드 및 세부 스펙 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2.5 flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <Film className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-mono font-bold text-white">3 CLIPS UNIFIED MASTER</span>
                </div>
                <p className="text-[10px] font-mono text-emerald-300">
                  DURATION: 19:27 • 1080p • SEAMLESS
                </p>
                <p className="text-[9px] font-mono text-white/50">
                  FILE SIZE: 342.8 MB • ORIGINAL BITRATE
                </p>
              </div>

              <div className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-black font-mono font-black text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-500/20 hover:scale-105 transition-transform cursor-pointer">
                <Download className="w-3.5 h-3.5 text-black" />
                <span>SAVE MP4</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>HARDWARE ACCELERATION: ACTIVE</span>
              <span className="text-emerald-400 font-bold">MINIMAL QUALITY LOSS</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">ENCODER: PASS-THROUGH CONCAT</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> PTS CONTINUOUS
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-xs font-mono font-medium text-white/90">
            VIDEO MERGE COMPLETED: DIRECT DOWNLOAD READY
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

