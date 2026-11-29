// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/EmbedSubtitlesViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR embed-subtitles
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileCode, 
  Tag, 
  Film, 
  Tv, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  Layers,
  Zap,
  Globe,
  Sliders
} from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] EmbedSubtitlesViewer0: 비디오 및 자막 트랙 마운트 (MOUNT)
 */
export const EmbedSubtitlesViewer0: React.FC<ViewerProps> = () => {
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
            SOFT SUBTITLE BINDER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          2 SUBTITLE TRACKS LOADED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">TARGET CONTAINER: MP4 / MKV</span>
              <span className="text-amber-400 font-bold">SELECTABLE SOFT CC</span>
            </div>

            {/* 마운트된 트랙 목록 */}
            <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2">
              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1 rounded-lg border border-white/5 text-[10px] font-mono">
                <div className="flex items-center gap-2">
                  <Film className="w-3.5 h-3.5 text-amber-400" />
                  <span className="text-white font-medium">Source_Movie.mp4</span>
                </div>
                <span className="text-amber-300 text-[8px]">VIDEO + STEREO AUDIO</span>
              </div>

              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1 rounded-lg border border-cyan-500/30 text-[10px] font-mono">
                <div className="flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="text-cyan-200">korean_subtitles.srt</span>
                </div>
                <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[8px] font-bold">
                  TRACK 1 (KOR)
                </span>
              </div>

              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1 rounded-lg border border-teal-500/30 text-[10px] font-mono">
                <div className="flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-teal-400" />
                  <span className="text-teal-200">english_subtitles.vtt</span>
                </div>
                <span className="px-1.5 py-0.5 rounded bg-teal-500/20 text-teal-300 text-[8px] font-bold">
                  TRACK 2 (ENG)
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>ENCODING MODE: STREAM COPY</span>
              <span className="text-emerald-400 font-bold">NO RE-ENCODING ARTIFACTS</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">MULTIPLEXER READY</span>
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
            VIDEO STREAM & 2 SUBTITLE TRACKS BOUND: READY FOR TAGGING
          </span>
        </div>
        <span className="font-mono text-[10px] text-amber-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 02] EmbedSubtitlesViewer1: ISO-639-2 언어 태그 지정 (TAG)
 */
export const EmbedSubtitlesViewer1: React.FC<ViewerProps> = () => {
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
          <Tag className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ISO-639-2 LANGUAGE TAGGER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          METADATA INJECTION
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">METADATA FLAGS: DEFAULT & FORCED</span>
              <span className="text-cyan-400 font-bold">TAGGING CONFIG</span>
            </div>

            {/* 언어 태그 설정 리스트 */}
            <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2">
              <div className="flex items-center justify-between bg-slate-800/90 px-2.5 py-1.5 rounded-lg border border-cyan-400/40 text-[9px] font-mono">
                <div>
                  <span className="text-cyan-300 font-bold">TRACK 1: KOR (한국어)</span>
                  <span className="text-white/50 block">TITLE: Korean Standard • DEFAULT: YES</span>
                </div>
                <span className="px-1.5 py-0.5 rounded bg-cyan-500/30 text-cyan-200 text-[8px] font-bold">
                  PRIMARY CC
                </span>
              </div>

              <div className="flex items-center justify-between bg-slate-800/90 px-2.5 py-1.5 rounded-lg border border-white/10 text-[9px] font-mono">
                <div>
                  <span className="text-white/90 font-bold">TRACK 2: ENG (English)</span>
                  <span className="text-white/50 block">TITLE: English CC • DEFAULT: NO</span>
                </div>
                <span className="px-1.5 py-0.5 rounded bg-slate-700 text-white/70 text-[8px] font-bold">
                  OPTIONAL
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>DISPOSITION: default=1 / forced=0</span>
              <span className="text-cyan-400 font-bold">AUTO-SELECT IN TV PLAYERS</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">TAG MAP COMPILED</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> FLAGS LOCKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            METADATA TAGS ATTACHED TO SUBTITLE STREAMS
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 03] EmbedSubtitlesViewer2: 무재인코딩 비디오-자막 패스스루 MUX (STREAM COPY)
 */
export const EmbedSubtitlesViewer2: React.FC<ViewerProps> = () => {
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
          <Zap className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            STREAM-COPY MULTIPLEXER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          -c copy (STREAM COPY)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">PIPELINE: FFMPEG MP4 MUXER</span>
              <span className="text-emerald-400 font-bold">SPEED: 240x REALTIME</span>
            </div>

            {/* 패스스루 멀티플렉서 카드 */}
            <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2.5">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-white/80">VIDEO DEGRADATION:</span>
                <span className="text-emerald-300 font-bold">0.00% (BIT-FOR-BIT IDENTICAL)</span>
              </div>

              <div className="grid grid-cols-3 gap-1.5 text-[8px] font-mono pt-1">
                <div className="rounded bg-slate-800/90 p-1.5 border border-white/5 text-center">
                  <span className="text-white/40 block">VIDEO:</span>
                  <span className="text-emerald-300 font-bold">H.264 COPY</span>
                </div>
                <div className="rounded bg-slate-800/90 p-1.5 border border-white/5 text-center">
                  <span className="text-white/40 block">AUDIO:</span>
                  <span className="text-emerald-300 font-bold">AAC COPY</span>
                </div>
                <div className="rounded bg-slate-800/90 p-1.5 border border-cyan-500/30 text-center">
                  <span className="text-cyan-300 block">SUBTITLES:</span>
                  <span className="text-cyan-200 font-bold">MOV_TEXT (2)</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>CONTAINER ATOM: MOOV FASTSTART</span>
              <span className="text-emerald-400 font-bold">WEB PLAYABLE</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">MUX COMMAND: -map 0 -map 1 -map 2 -c copy</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> MUXING COMPLETED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            VIDEO STREAM PASSED THROUGH WITHOUT LOSS: SUBTITLES EMBEDDED
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 04] EmbedSubtitlesViewer3: 플레이어 CC 토글 시뮬레이션 (PREVIEW)
 */
export const EmbedSubtitlesViewer3: React.FC<ViewerProps> = () => {
  const [activeTrack, setActiveTrack] = useState<'off' | 'kor' | 'eng'>('kor');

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
          <Tv className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PLAYER CC TOGGLE SIMULATOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          ACTIVE: {activeTrack.toUpperCase()}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-2.5 flex flex-col justify-between">
            {/* 가상 플레이어 뷰포트 */}
            <div className="relative h-24 bg-slate-950 rounded-lg border border-white/10 flex flex-col justify-between p-2">
              <div className="flex items-center justify-between text-[8px] font-mono text-white/50">
                <span>VLC / QUICKTIME / TV PREVIEW</span>
                <span className="text-cyan-400">SOFT CC TOGGLE</span>
              </div>

              {/* 자막 렌더링 영역 */}
              <div className="text-center my-auto">
                {activeTrack === 'off' && (
                  <span className="text-[9px] font-mono text-white/30 italic">
                    [SUBTITLES DISABLED - RAW VIDEO PLAYING]
                  </span>
                )}
                {activeTrack === 'kor' && (
                  <span className="px-2 py-0.5 rounded bg-black/80 text-yellow-300 font-sans text-[10px] font-bold shadow-md">
                    "한국어 소프트 자막이 정상적으로 출력됩니다."
                  </span>
                )}
                {activeTrack === 'eng' && (
                  <span className="px-2 py-0.5 rounded bg-black/80 text-white font-sans text-[10px] font-semibold shadow-md">
                    "English subtitle track is properly rendered."
                  </span>
                )}
              </div>

              {/* 플레이어 CC 트랙 선택 버튼 */}
              <div className="flex items-center justify-end gap-1">
                {(['off', 'kor', 'eng'] as const).map((track) => (
                  <button
                    key={track}
                    type="button"
                    onClick={() => setActiveTrack(track)}
                    className={`px-1.5 py-0.5 rounded text-[7px] font-mono font-bold transition-all ${
                      activeTrack === track
                        ? 'bg-cyan-500 text-black'
                        : 'bg-slate-800 text-white/50 hover:bg-slate-700'
                    }`}
                  >
                    CC: {track.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50 pt-1">
              <span>SOFT-SUB TRACK: READY</span>
              <span className="text-cyan-400 font-bold">CLIENT RENDER VERIFIED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">COMPLIANCE: MPEG-4 PART 17</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> VERIFIED IN ALL PLAYERS
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            SOFT SUBTITLE TRACKS OPERATIONAL IN ALL HARDWARE PLAYERS
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 05] EmbedSubtitlesViewer4: 자막 내장 비디오 저장 (EXPORT)
 */
export const EmbedSubtitlesViewer4: React.FC<ViewerProps> = () => {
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
            MULTI-SUBTITLE MP4 READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          EXPORT READY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">TARGET: MOVIE_WITH_SOFT_CC.MP4</span>
              <span className="text-emerald-400 font-bold">PASS-THROUGH SAVED</span>
            </div>

            {/* 다운로드 카드 및 세부 스펙 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2.5 flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <Film className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-mono font-bold text-white">DUAL-SUBTITLE MP4</span>
                </div>
                <p className="text-[10px] font-mono text-emerald-300">
                  TRACKS: KOR (DEFAULT) + ENG (CC) • 1080p 60FPS
                </p>
                <p className="text-[9px] font-mono text-white/50">
                  FILE SIZE: 142.6 MB • ORIGINAL BITRATE UNTOUCHED
                </p>
              </div>

              <div className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-black font-mono font-black text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-500/20 hover:scale-105 transition-transform cursor-pointer">
                <Download className="w-3.5 h-3.5 text-black" />
                <span>SAVE MP4</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>HARDWARE ACCELERATION: ACTIVE</span>
              <span className="text-emerald-400 font-bold">YOUTUBE / VLC VERIFIED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">CONTAINER: MP4 / MOV_TEXT</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> EMBED COMPLETED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-xs font-mono font-medium text-white/90">
            SUBTITLE EMBEDDING COMPLETED: DIRECT DOWNLOAD READY
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

