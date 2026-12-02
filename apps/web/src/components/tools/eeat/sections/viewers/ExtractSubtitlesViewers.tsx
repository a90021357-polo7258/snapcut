// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/ExtractSubtitlesViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR extract-subtitles
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileSearch, 
  Terminal, 
  FileText, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  Layers,
  Zap,
  ListFilter,
  Eye
} from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] ExtractSubtitlesViewer0: 컨테이너 자막 스트림 프로빙 (PROBE)
 */
export const ExtractSubtitlesViewer0: React.FC<ViewerProps> = () => {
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
          <FileSearch className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            CONTAINER STREAM PROBER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          2 SUBTITLE STREAMS DETECTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE: FEATURE_FILM.MKV</span>
              <span className="text-amber-400 font-bold">FFPROBE PARSER</span>
            </div>

            {/* 스트림 매핑 리스트 */}
            <div className="space-y-1 bg-black/60 rounded-xl border border-white/10 p-2 font-mono text-[9px]">
              <div className="flex items-center justify-between text-white/50 px-2 py-0.5">
                <span>Stream #0:0 [Video]</span>
                <span>H.264 / 1080p 60fps</span>
              </div>
              <div className="flex items-center justify-between text-white/50 px-2 py-0.5">
                <span>Stream #0:1 [Audio]</span>
                <span>AAC 5.1 Surround</span>
              </div>
              <div className="flex items-center justify-between bg-amber-500/10 border border-amber-500/40 px-2 py-1 rounded text-amber-300 font-bold">
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                  Stream #0:2 [Subtitle]
                </span>
                <span>subrip (Korean - kor)</span>
              </div>
              <div className="flex items-center justify-between bg-slate-800/80 border border-white/10 px-2 py-1 rounded text-cyan-300 font-medium">
                <span>Stream #0:3 [Subtitle]</span>
                <span>subrip (English - eng)</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>STREAM SCANNED</span>
              <span className="text-emerald-400 font-bold">SUBTITLE STREAM ONLY</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">DEMUX TARGET IDENTIFIED</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> STREAMS READY
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            EMBEDDED SUBTITLE TRACKS DETECTED: READY FOR EXTRACTION
          </span>
        </div>
        <span className="font-mono text-[10px] text-amber-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 02] ExtractSubtitlesViewer1: 자막 스트림 단독 분리 (ISOLATE)
 */
export const ExtractSubtitlesViewer1: React.FC<ViewerProps> = () => {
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
          <ListFilter className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            STREAM DEMUX ISOLATOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          12 KB EXTRACTED (FROM 1.4 GB)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">OPERATION: STRIP STREAM #0:2</span>
              <span className="text-cyan-400 font-bold">SUBTITLE TRACK ONLY</span>
            </div>

            {/* 스트림 추출 다이어그램 */}
            <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2.5">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-white/80">ISOLATION EFFICIENCY:</span>
                <span className="text-emerald-300 font-bold">99.99% BANDWIDTH SAVED</span>
              </div>

              {/* 추출 흐름 시각화 */}
              <div className="grid grid-cols-2 gap-2 text-[9px] font-mono pt-1">
                <div className="rounded bg-slate-800/80 p-1.5 border border-white/5 opacity-60">
                  <span className="text-white/40 block">HEAVY VIDEO/AUDIO:</span>
                  <span className="text-white font-bold">1,400 MB (BYPASSED)</span>
                  <span className="text-[7px] text-white/40">NO DOWNLOAD</span>
                </div>
                <div className="rounded bg-cyan-950/60 p-1.5 border border-cyan-500/40 shadow-md">
                  <span className="text-cyan-400 block">EXTRACTED PAYLOAD:</span>
                  <span className="text-cyan-200 font-bold">12.4 KB (TEXT ONLY)</span>
                  <span className="text-[7px] text-emerald-400">0.02s EXTRACTION</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>COMMAND: -map 0:s:0 -c:s copy</span>
              <span className="text-cyan-400 font-bold">FAST STREAM EXTRACT</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SUBTITLE STREAM ISOLATED</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> DEMUXED CLEAN
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            SUBTITLE STREAM DISSECTED FROM CONTAINER WITHOUT VIDEO RE-ENCODING
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 03] ExtractSubtitlesViewer2: SRT / VTT / TXT 포맷 변환 (CONVERT)
 */
export const ExtractSubtitlesViewer2: React.FC<ViewerProps> = () => {
  const [format, setFormat] = useState<'srt' | 'vtt' | 'txt'>('srt');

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
          <FileText className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SUBTITLE FORMAT CONVERTER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          TARGET: .{format.toUpperCase()}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">ENCODING: UTF-8 (NO BOM)</span>
              <span className="text-emerald-400 font-bold">FORMAT SELECTOR</span>
            </div>

            {/* 포맷 변환 버튼들 */}
            <div className="space-y-2 bg-black/60 rounded-xl border border-white/10 p-2.5">
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => setFormat('srt')}
                  className={`p-1.5 rounded-lg border font-mono text-[9px] font-bold text-center transition-all ${
                    format === 'srt'
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                      : 'border-white/10 bg-slate-800/60 text-white/60 hover:border-white/20'
                  }`}
                >
                  .SRT (Standard)
                </button>
                <button
                  type="button"
                  onClick={() => setFormat('vtt')}
                  className={`p-1.5 rounded-lg border font-mono text-[9px] font-bold text-center transition-all ${
                    format === 'vtt'
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                      : 'border-white/10 bg-slate-800/60 text-white/60 hover:border-white/20'
                  }`}
                >
                  .VTT (HTML5 Web)
                </button>
                <button
                  type="button"
                  onClick={() => setFormat('txt')}
                  className={`p-1.5 rounded-lg border font-mono text-[9px] font-bold text-center transition-all ${
                    format === 'txt'
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                      : 'border-white/10 bg-slate-800/60 text-white/60 hover:border-white/20'
                  }`}
                >
                  .TXT (Script Only)
                </button>
              </div>

              <div className="bg-slate-950 p-2 rounded border border-white/5 font-mono text-[8px] text-white/70">
                {format === 'srt' && (
                  <p className="text-emerald-300">
                    1 ➔ 00:01:24,120 --&gt; 00:01:28,450 ➔ "표준 SRT 자막 파일 규격"
                  </p>
                )}
                {format === 'vtt' && (
                  <p className="text-cyan-300">
                    WEBVTT ➔ 00:01:24.120 --&gt; 00:01:28.450 ➔ "웹 표준 WebVTT 큐 규격"
                  </p>
                )}
                {format === 'txt' && (
                  <p className="text-amber-300">
                    "타임코드 없이 순수 대사 스크립트만 텍스트로 추출"
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>SPECIAL CHARACTERS: SANITIZED</span>
              <span className="text-emerald-400 font-bold">UTF-8 CLEAN</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SYNTAX PARSED</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> READY FOR PREVIEW
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            PAYLOAD TRANSFORMED TO DESIRED SUBTITLE SYNTAX
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 04] ExtractSubtitlesViewer3: 실시간 자막 대사 터미널 덤프 (TERMINAL DUMP)
 */
export const ExtractSubtitlesViewer3: React.FC<ViewerProps> = () => {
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
          <Terminal className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            LIVE TRANSCRIPT TERMINAL DUMP
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          48 CUES EXTRACTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-2.5 flex flex-col justify-between">
            {/* 터미널 코드 뷰 */}
            <div className="relative h-28 bg-slate-950 rounded-lg border border-cyan-500/20 p-2 font-mono text-[8px] text-white/80 overflow-hidden space-y-1">
              <div className="text-cyan-400 font-bold border-b border-white/10 pb-1 flex items-center justify-between">
                <span>[EXTRACT STREAM DUMP - KOREAN]</span>
                <span className="text-[7px] text-white/40">UTF-8</span>
              </div>
              <p className="text-white/50">#1 [00:00:02.100 --&gt; 00:00:04.250]</p>
              <p className="text-white font-medium">"모든 것이 새롭게 시작되는 바로 그 순간입니다."</p>
              <p className="text-white/50 pt-0.5">#2 [00:00:04.300 --&gt; 00:00:07.120]</p>
              <p className="text-white font-medium">"기술과 디자인이 완벽한 조화를 이루고 있습니다."</p>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50 pt-1">
              <span>INTEGRITY: NO CORRUPTED GLYPHS</span>
              <span className="text-cyan-400 font-bold">PARSED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">PAYLOAD VERIFIED</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> STREAM VALIDATED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            SUBTITLE TRANSCRIPT BUFFER COMPILED: READY FOR DIRECT FILE EXPORT
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 05] ExtractSubtitlesViewer4: 추출된 자막 파일 다운로드 (EXPORT)
 */
export const ExtractSubtitlesViewer4: React.FC<ViewerProps> = () => {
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
            SUBTITLE EXTRACTION COMPLETE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          READY FOR SAVE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">TARGET: EXTRACTED_SUBTITLES.SRT</span>
              <span className="text-emerald-400 font-bold">100% COMPLETE</span>
            </div>

            {/* 다운로드 카드 및 세부 스펙 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2.5 flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-mono font-bold text-white">STANDALONE SUBTITLES</span>
                </div>
                <p className="text-[10px] font-mono text-emerald-300">
                  48 CUES • UTF-8 PLAIN TEXT • READY
                </p>
                <p className="text-[9px] font-mono text-white/50">
                  FILE SIZE: 12.4 KB • TIMECODE PRESERVED
                </p>
              </div>

              <div className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-black font-mono font-black text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-500/20 hover:scale-105 transition-transform cursor-pointer">
                <Download className="w-3.5 h-3.5 text-black" />
                <span>SAVE .SRT</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>HARDWARE ACCELERATION: ACTIVE</span>
              <span className="text-emerald-400 font-bold">SUBTITLE ONLY EXPORT</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">EXTRACTION TIME: 0.04s</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> READY FOR INSTANT USE
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-xs font-mono font-medium text-white/90">
            SUBTITLE EXTRACTION COMPLETED: DIRECT DOWNLOAD READY
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

