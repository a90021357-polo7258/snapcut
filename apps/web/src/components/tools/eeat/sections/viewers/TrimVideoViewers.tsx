// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/TrimVideoViewers.tsx]
// ⚠️ FROZEN LAYOUT BLOCK: VISUAL DEMO FOR trim-video
// Standardized to match tool=strip-metadata modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Film, 
  Scissors, 
  Activity, 
  Zap, 
  Download, 
  CheckCircle2, 
  Sparkles,
  Layers
} from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] TrimVideoViewer0: GOP 키프레임 인덱서
 */
export const TrimVideoViewer0: React.FC<ViewerProps> = () => {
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
          <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            GOP I-FRAME INDEXER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono text-[10px] font-black tracking-wide">
          49 KEYFRAMES DETECTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-sky-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900">
            <img 
              src="/assets/video_studio/video_master_mount.jpg" 
              alt="Video Source" 
              className="w-full h-full object-cover" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />

            {/* 레이더 스캐닝 오버레이 */}
            <motion.div
              animate={{ y: ['-100%', '100%'] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-sky-400 to-transparent shadow-[0_0_12px_#38bdf8]"
            />

            {/* 키프레임 구간 예시 태그 칩 */}
            <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5">
              <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-black/80 border border-sky-500/40 text-[10px] font-mono text-sky-300 backdrop-blur-sm">
                <Film className="w-3 h-3 text-sky-400" />
                <span>예시: 키프레임 단위 빠른 구간 복사</span>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-black/80 border border-sky-500/40 text-[10px] font-mono text-sky-300 backdrop-blur-sm">
                <Scissors className="w-3 h-3 text-emerald-400" />
                <span>예시: 시작·종료 시점 FFmpeg 컷 지원</span>
              </div>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">FFMPEG SERVER SEEK</span>
            <span className="text-sky-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> STREAM COPY READY
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Film className="w-4 h-4 text-sky-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            키프레임 기준 빠른 구간 복사(스트림 카피) 준비
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-sky-500/20 text-sky-300 font-mono text-[10px] font-bold border border-sky-500/30">
            KEYFRAME CUT
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] TrimVideoViewer1: 밀리초 정밀 스크러버 & 듀얼 In/Out
 */
export const TrimVideoViewer1: React.FC<ViewerProps> = () => {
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
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            MILLISECOND SCRUBBER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          IN 02.40s / OUT 09.80s
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md space-y-2.5">
          {/* 비디오 프리뷰 */}
          <div className="relative rounded-xl overflow-hidden aspect-[21/9] bg-black flex items-center justify-center border border-white/10">
            <video 
              src="/assets/video_studio/trim_demo_self.mp4"
              poster="/assets/video_studio/video_master_scrubber.jpg"
              autoPlay 
              loop 
              muted 
              playsInline
              className="w-full h-full object-cover"
            />
            <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/70 backdrop-blur text-[10px] font-mono text-emerald-400">
              IN: 00:02.400
            </div>
            <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-black/70 backdrop-blur text-[10px] font-mono text-rose-400">
              OUT: 00:09.800
            </div>
          </div>

          {/* 슬라이더 트랙 */}
          <div className="relative h-9 bg-slate-950 rounded-xl border border-slate-800 overflow-hidden flex items-center px-1">
            <div className="absolute inset-0 opacity-20 flex">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="flex-1 border-r border-slate-700 h-full bg-slate-800" />
              ))}
            </div>
            <div className="absolute h-full left-[10%] right-[60%] bg-indigo-500/30 border-y-2 border-indigo-500 z-10" />
            <div className="absolute top-0 bottom-0 left-[10%] w-2.5 bg-indigo-500 rounded-l z-20" />
            <div className="absolute top-0 bottom-0 left-[40%] w-2.5 bg-indigo-500 rounded-r z-20" />
            <div className="absolute top-0 bottom-0 left-[25%] w-0.5 bg-rose-500 z-30 shadow">
              <div className="w-2 h-2 bg-rose-500 rounded-full -ml-0.5 -top-1 absolute" />
            </div>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Scissors className="w-4 h-4 text-indigo-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            시작(startS)·종료(endS) 시간 입력으로 원하는 구간 선택
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-indigo-500/20 text-indigo-300 font-mono text-[10px] font-bold border border-indigo-500/30">
            IN / OUT TIME
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] TrimVideoViewer2: 오디오 싱크 파형
 */
export const TrimVideoViewer2: React.FC<ViewerProps> = () => {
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
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            AUDIO SYNC WAVEFORM
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          AAC 48kHz STEREO LOCK
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-zinc-300">
            <span>PCM 48-BAR AUDIO SPECTRUM</span>
            <span className="text-emerald-400 font-bold">HEADROOM: -1.2 dBFS</span>
          </div>

          {/* 48-Bar PCM 오디오 파형 */}
          <div className="h-20 bg-slate-950 rounded-xl border border-slate-800 p-2.5 flex items-center gap-1">
            {[20, 35, 60, 80, 45, 90, 75, 40, 25, 55, 95, 70, 30, 45, 85, 100, 65, 40, 30, 50, 80, 60, 35, 20, 45, 75, 90, 55, 30, 60, 85, 40].map((val, idx) => {
              const isCutZone = idx >= 6 && idx <= 24;
              return (
                <div 
                  key={idx} 
                  className={`flex-1 rounded-full transition-all ${
                    isCutZone ? 'bg-indigo-400' : 'bg-slate-700'
                  }`}
                  style={{ height: `${val}%` }}
                />
              );
            })}
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/5 text-zinc-300">
            <span>AUDIO TRACK SYNC:</span>
            <span className="text-emerald-400 font-bold">ORIGINAL AUDIO PRESERVED</span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            선택한 영상 구간과 오디오 트랙을 함께 잘라내어 저장
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold border border-emerald-500/30">
            AV SYNC
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] TrimVideoViewer3: 스트림 카피 모드
 */
export const TrimVideoViewer3: React.FC<ViewerProps> = () => {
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
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            STREAM COPY PASSTHROUGH
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          FAST COPY / PRECISE MODE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-3.5 flex flex-col justify-between backdrop-blur-md space-y-3">
          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <span className="text-[10px] text-zinc-400 block">PRECISE CUT (재인코딩)</span>
              <span className="text-xs font-bold text-rose-400">정확한 시점 기준 절단</span>
              <span className="text-[9px] text-zinc-500 block">precise 옵션 선택 시</span>
            </div>
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-1">
              <span className="text-[10px] text-amber-400 block">FAST CUT (스트림 복사)</span>
              <span className="text-xs font-bold text-emerald-300">재인코딩 없이 구간 추출</span>
              <span className="text-[9px] text-emerald-400/80 block">기본 모드 (-c copy)</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/5 text-zinc-300">
            <span>SERVER FFMPEG POLICY:</span>
            <span className="text-amber-400 font-bold">HTTPS · AUTO DELETE (~1H)</span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-amber-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            빠른 스트림 복사 또는 정밀 재인코딩 중 상황에 맞게 선택
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold border border-amber-500/30">
            2 CUT MODES
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] TrimVideoViewer4: 최종 사출
 */
export const TrimVideoViewer4: React.FC<ViewerProps> = () => {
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
          <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            DIRECT BIT EXPORTER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono text-[10px] font-black tracking-wide">
          ORIGINAL FORMAT READY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] rounded-2xl overflow-hidden border border-sky-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md text-center space-y-3">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-sky-500/10 text-sky-400 flex items-center justify-center border border-sky-500/20">
            <Film className="w-7 h-7" />
          </div>
          <div>
            <h5 className="text-sm font-bold text-white font-mono">trimmed_video_clip.mp4</h5>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              예시: 00:07.40 • 원본 확장자 유지 • 다운로드 준비
            </p>
          </div>
          <div className="flex justify-center pt-1">
            <button className="flex items-center justify-center gap-2 py-2 px-5 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-bold transition-all shadow-lg font-mono">
              <Download className="w-3.5 h-3.5" /> DOWNLOAD TRIMMED MP4
            </button>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Download className="w-4 h-4 text-sky-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            원본 확장자를 유지한 채 잘라낸 영상 클립 다운로드
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-sky-500/20 text-sky-300 font-mono text-[10px] font-bold border border-sky-500/30">
            DIRECT EXPORT
          </span>
        </div>
      </div>
    </div>
  );
};
