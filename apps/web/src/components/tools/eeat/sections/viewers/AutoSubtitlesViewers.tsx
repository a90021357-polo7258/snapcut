// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/AutoSubtitlesViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR auto-subtitles
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Cpu, 
  Mic, 
  AlignLeft, 
  FileText, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  Layers,
  Zap,
  Activity,
  Globe
} from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] AutoSubtitlesViewer0: WebGPU Whisper AI 음성 스캔 (SCAN)
 */
export const AutoSubtitlesViewer0: React.FC<ViewerProps> = () => {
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
          <Cpu className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SERVER WHISPER STT ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          VAD VOICE DETECTED (99.4%)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE: PODCAST_EP01.MP4</span>
              <span className="text-amber-400 font-bold">SAMPLE: 16,000 Hz MONO</span>
            </div>

            {/* 음성 활동 감지(VAD) 스펙트로그램 가시화 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[9px] font-mono text-white/50">
                <span className="flex items-center gap-1 text-amber-300">
                  <Mic className="w-3 h-3 text-amber-400" /> VOICE ACTIVITY SEGMENTATION
                </span>
                <span className="text-emerald-400 font-bold">14 ACTIVE SEGMENTS</span>
              </div>

              {/* 주파수 바 */}
              <div className="h-8 bg-slate-950 rounded border border-white/5 flex items-center justify-between px-2 gap-0.5">
                {[8, 14, 22, 28, 20, 10, 5, 8, 24, 30, 26, 18, 9, 4, 12, 22, 29, 25, 16, 7, 15, 27, 31, 23, 11, 6, 18, 26].map(
                  (val, idx) => (
                    <div
                      key={idx}
                      className="w-1.5 bg-gradient-to-t from-amber-500 to-amber-300 rounded-full animate-pulse"
                      style={{
                        height: `${(val / 32) * 100}%`,
                        animationDelay: `${idx * 0.05}s`,
                      }}
                    />
                  )
                )}
              </div>

              <div className="flex items-center justify-between text-[8px] font-mono text-white/40">
                <span>SILENCE THRESHOLD: -42 dBFS</span>
                <span>LANGUAGE PROB: KO (99.8%)</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>MODEL: WHISPER (SERVER)</span>
              <span className="text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">AUDIO TOKENS: 4,820 SAMPLES</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> AUDIO DECODED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            SERVER STT MODEL INITIALIZED: READY FOR TRANSCRIPTION
          </span>
        </div>
        <span className="font-mono text-[10px] text-amber-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 02] AutoSubtitlesViewer1: 실시간 텍스트 토큰 전사 (TRANSCRIBE)
 */
export const AutoSubtitlesViewer1: React.FC<ViewerProps> = () => {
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
          <Globe className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            NEURAL STT TRANSCRIBER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          ACCURACY: 99.2% (CER &lt; 1%)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">AUTODETECT: KOREAN (한국어)</span>
              <span className="text-cyan-400 font-bold">STREAMING TOKENS</span>
            </div>

            {/* 실시간 텍스트 전사 스트림 카드 */}
            <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2.5">
              <div className="text-[11px] font-sans text-white/90 leading-relaxed font-medium bg-slate-800/80 p-2 rounded-lg border border-white/5">
                <span className="text-cyan-300">"안녕하세요,</span> 오늘 소개해드릴 기능은{' '}
                <span className="bg-cyan-500/20 text-cyan-200 px-1 rounded font-bold">
                  SNAP CUT 서버 AI
                </span>
                를 활용한 초고속 자동 자막 추출 기술입니다."
              </div>

              <div className="flex items-center justify-between text-[8px] font-mono text-white/50 pt-0.5">
                <span className="text-cyan-300">INFERENCE LATENCY: 142ms</span>
                <span className="text-emerald-400">BEAM SEARCH: 5 BEAMS</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>HALLUCINATION FILTER: APPLIED</span>
              <span className="text-cyan-400 font-bold">WORD SEGMENTS: 12 TOKENS</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">TEXT SYNTHESIS: 100% COMPLETE</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> PHONEMES ALIGNED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            AUDIO-TO-TEXT TOKENS SYNCHRONIZED
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 03] AutoSubtitlesViewer2: 단어 단위 타임코드 정렬 (TIMECODE)
 */
export const AutoSubtitlesViewer2: React.FC<ViewerProps> = () => {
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
          <Clock className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            WORD-LEVEL TIMECODE ALIGNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          PRECISION: FRAME-SYNCED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">CROSS-ATTENTION MATRICES</span>
              <span className="text-emerald-400 font-bold">TIMECODE OFFSETS</span>
            </div>

            {/* 타임코드 인덱스 리스트 */}
            <div className="space-y-1 bg-black/60 rounded-xl border border-white/10 p-2">
              <div className="flex items-center justify-between bg-slate-800/80 px-2 py-1 rounded text-[9px] font-mono">
                <span className="text-amber-400 font-bold">[00:00.24 ➔ 00:01.12]</span>
                <span className="text-white">"안녕하세요,"</span>
                <span className="text-emerald-300 text-[8px]">0.88s</span>
              </div>
              <div className="flex items-center justify-between bg-slate-800/80 px-2 py-1 rounded text-[9px] font-mono">
                <span className="text-amber-400 font-bold">[00:01.15 ➔ 00:02.40]</span>
                <span className="text-white">"오늘 소개해드릴 기능은"</span>
                <span className="text-emerald-300 text-[8px]">1.25s</span>
              </div>
              <div className="flex items-center justify-between bg-emerald-950/40 border border-emerald-500/30 px-2 py-1 rounded text-[9px] font-mono">
                <span className="text-emerald-300 font-bold">[00:02.45 ➔ 00:04.10]</span>
                <span className="text-emerald-200 font-bold">"SNAP CUT 서버 AI를 활용한"</span>
                <span className="text-emerald-400 text-[8px]">1.65s (ACTIVE)</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>OVERLAP COLLISION: CHECKED</span>
              <span className="text-emerald-400 font-bold">TIMECODE SYNCED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">TIMESTAMP SYNCHRONIZATION</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> CUES STABILIZED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            TIMECODE CUES ALIGNED WITH VIDEO PTS TIMELINE
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 04] AutoSubtitlesViewer3: 실시간 SRT/VTT 덤프 동기화 (STREAM)
 */
export const AutoSubtitlesViewer3: React.FC<ViewerProps> = () => {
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
          <FileText className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SUBTITLE STREAM FORMATTER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          SRT / VTT DUAL GENERATION
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-2.5 flex flex-col justify-between">
            {/* 좌: 비디오 자막 오버레이 / 우: SRT 코드 덤프 */}
            <div className="grid grid-cols-2 gap-2 h-28">
              {/* 비디오 뷰포트 오버레이 */}
              <div className="rounded-lg bg-slate-950 border border-white/10 p-2 flex flex-col justify-between relative overflow-hidden">
                <span className="text-[8px] font-mono text-white/50">LIVE PLAYER VIEW</span>
                <div className="my-auto text-center">
                  <span className="px-2 py-0.5 rounded bg-black/80 text-yellow-300 font-sans text-[10px] font-bold border border-yellow-400/40 shadow-lg">
                    AI 음성 인식 자동 자막
                  </span>
                </div>
                <span className="text-[7px] font-mono text-cyan-300">POSITION: BOTTOM-CENTER</span>
              </div>

              {/* SRT 텍스트 코드 덤프 */}
              <div className="rounded-lg bg-slate-950/90 border border-cyan-500/30 p-2 font-mono text-[7px] text-white/70 overflow-hidden space-y-0.5">
                <p className="text-cyan-400">1</p>
                <p className="text-white/40">00:00:00,240 --&gt; 00:00:01,120</p>
                <p className="text-white">안녕하세요,</p>
                <p className="text-cyan-400 pt-1">2</p>
                <p className="text-white/40">00:00:01,150 --&gt; 00:00:02,400</p>
                <p className="text-white">오늘 소개해드릴 기능은...</p>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50 pt-1">
              <span>FORMAT: UTF-8 BOM-FREE</span>
              <span className="text-cyan-400 font-bold">STANDARDS COMPLIANT</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SUBTITLE PAYLOAD SYNCHRONIZED</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> READY FOR EXPORT
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            SRT/VTT SUBTITLE STREAMS COMPILED FOR INSTANT DOWNLOAD
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 05] AutoSubtitlesViewer4: SRT/VTT 파일 저장 (EXPORT)
 */
export const AutoSubtitlesViewer4: React.FC<ViewerProps> = () => {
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
            AI SUBTITLE GENERATION COMPLETE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          READY FOR DOWNLOAD
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">TARGET: PODCAST_EP01_SUBTITLES</span>
              <span className="text-emerald-400 font-bold">100% COMPLETE</span>
            </div>

            {/* 다운로드 카드 및 세부 스펙 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2.5 flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-mono font-bold text-white">SRT / VTT SUBTITLES</span>
                </div>
                <p className="text-[10px] font-mono text-emerald-300">
                  ACCURACY: 99.2% • 14 CUES • TIME-LOCKED
                </p>
                <p className="text-[9px] font-mono text-white/50">
                  FILE SIZE: 4.2 KB • UTF-8 PLAIN TEXT
                </p>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 text-black font-mono font-black text-[10px] flex items-center gap-1 shadow-md hover:scale-105 transition-transform cursor-pointer">
                  <Download className="w-3 h-3 text-black" />
                  <span>SAVE .SRT</span>
                </div>
                <div className="px-3 py-1 rounded-lg bg-slate-800 border border-white/20 text-white font-mono font-bold text-[9px] text-center hover:bg-slate-700 transition-colors cursor-pointer">
                  SAVE .VTT
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>HARDWARE ACCELERATION: ACTIVE</span>
              <span className="text-emerald-400 font-bold">YOUTUBE / PREMIERE READY</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SUBTITLE PAYLOAD VALIDATED</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> AUTO-DELETE ~1H
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-xs font-mono font-medium text-white/90">
            AUTO SUBTITLE GENERATION COMPLETE: DIRECT DOWNLOAD
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

