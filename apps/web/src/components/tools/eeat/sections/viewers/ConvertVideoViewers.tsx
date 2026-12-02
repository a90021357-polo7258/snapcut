// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/ConvertVideoViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR convert-video & format presets
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileVideo, 
  ArrowRight, 
  Zap, 
  CheckCircle2, 
  Download, 
  Sparkles, 
  Layers,
  Cpu,
  Globe,
  Film
} from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface ViewerProps {
  toolId?: string;
}

// 헬퍼: toolId에서 입력/출력 포맷 파싱
function parseFormats(toolId?: string) {
  if (!toolId) return { inFmt: 'MKV', outFmt: 'MOV' };
  const parts = toolId.split('-to-');
  if (parts.length === 2) {
    return { inFmt: parts[0].toUpperCase(), outFmt: parts[1].toUpperCase() };
  }
  return { inFmt: 'RAW', outFmt: 'MP4' };
}

/**
 * [STEP 01] ConvertVideoViewer0: 포맷 감지 / 헤더 파싱 (CODEC PARSE)
 */
export const ConvertVideoViewer0: React.FC<ViewerProps> = ({ toolId }) => {
  const { inFmt, outFmt } = parseFormats(toolId);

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
          <FileVideo className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            {inFmt} CONTAINER & CODEC PARSER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono text-[10px] font-black tracking-wide">
          코덱 분석 완료
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-sky-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">INPUT: {inFmt} MEDIA STREAM</span>
              <span className="text-sky-400 font-bold">TARGET: {outFmt}</span>
            </div>

            {/* 헤더 파싱 트랙 분석 카드 */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-black/60 border border-white/10">
                <div className="flex items-center gap-2">
                  <Film className="w-3.5 h-3.5 text-sky-400" />
                  <span className="text-[11px] font-mono text-white font-bold">VIDEO TRACK 01</span>
                </div>
                <span className="text-[10px] font-mono text-sky-300">
                  H.264 / HEVC · 3840×2160 · 59.94 FPS
                </span>
              </div>

              <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-black/60 border border-white/10">
                <div className="flex items-center gap-2">
                  <Cpu className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-[11px] font-mono text-white font-bold">AUDIO TRACK 02</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-300">
                  AAC / PCM · 48 kHz Stereo · 320 kbps
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>HTTPS · AUTO-DELETE (~1H)</span>
              <span className="text-emerald-400">DEMUX PIPELINE READY</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SOURCE PARSED: {inFmt} CONTAINER</span>
            <span className="text-sky-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> HEADER METADATA ACQUIRED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <FileVideo className="w-4 h-4 text-sky-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            {inFmt} 비디오 코덱 및 오디오 스트림 컨테이너 및 코덱 분석 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-sky-500/20 text-sky-300 font-mono text-[10px] font-bold border border-sky-500/30">
            CODEC DETECTED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] ConvertVideoViewer1: 스트림 분리 / 디코딩 (STREAM DEMUX)
 */
export const ConvertVideoViewer1: React.FC<ViewerProps> = ({ toolId }) => {
  const { inFmt, outFmt } = parseFormats(toolId);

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
          <Layers className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            WEBCODECS STREAM DEMUXER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          Stream Demux
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">ELEMENTARY STREAM DEMUX</span>
              <span className="text-amber-400 font-bold">DIRECT UNPACK</span>
            </div>

            {/* 디먹싱 파이프라인 시각화 */}
            <div className="flex items-center justify-between gap-2 p-2 bg-black/60 rounded-xl border border-white/10">
              <div className="w-20 p-2 rounded-lg bg-slate-800 border border-white/15 flex flex-col items-center">
                <span className="text-[12px] font-mono font-black text-amber-300">{inFmt}</span>
                <span className="text-[8px] font-mono text-white/50">CONTAINER</span>
              </div>

              <motion.div
                animate={{ x: [0, 6, 0] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                className="flex items-center text-amber-400"
              >
                <ArrowRight className="w-4 h-4" />
              </motion.div>

              <div className="flex-1 flex flex-col gap-1">
                <div className="px-2 py-1 rounded bg-sky-950/60 border border-sky-500/40 flex items-center justify-between text-[9px] font-mono text-sky-200">
                  <span>VIDEO NAL UNITS</span>
                  <span className="font-bold">H.264 BITSTREAM</span>
                </div>
                <div className="px-2 py-1 rounded bg-emerald-950/60 border border-emerald-500/40 flex items-center justify-between text-[9px] font-mono text-emerald-200">
                  <span>AUDIO ADTS SAMPLES</span>
                  <span className="font-bold">48kHz AAC</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>UNPACKED FRAMES: 1,840</span>
              <span className="text-emerald-400">TIMESTAMPS PRESERVED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">DEMUX LATENCY: 0.05s</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> DIRECT STREAM ISOLATION
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-amber-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            손실 없이 비디오 프레임과 오디오 샘플 정밀 분리 및 메모리 언팩 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold border border-amber-500/30">
            DEMUX OK
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] ConvertVideoViewer2: 무손실 리먹싱 / 인코딩 (FAST REMUX)
 */
export const ConvertVideoViewer2: React.FC<ViewerProps> = ({ toolId }) => {
  const { inFmt, outFmt } = parseFormats(toolId);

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
          <Zap className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            DIRECT REMUXING ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          Direct Copy · Fast
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">DIRECT STREAM COPY: {inFmt} ➔ {outFmt}</span>
              <span className="text-emerald-400 font-bold">FAST REMUX MODE</span>
            </div>

            {/* 고속 리먹싱 파이프라인 */}
            <div className="p-2.5 rounded-xl bg-black/60 border border-emerald-500/30 flex flex-col gap-2">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-white/80">RE-ENCODING TIME: 0.00s</span>
                <span className="text-emerald-400 font-bold">DIRECT BITSTREAM PASS</span>
              </div>

              {/* 고속 펄스 바 */}
              <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden relative">
                <motion.div
                  animate={{ left: ['-100%', '100%'] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_12px_#34d399]"
                />
              </div>

              <div className="flex items-center justify-between text-[9px] font-mono text-white/50">
                <span>PIXEL DEGRADATION: 0.00%</span>
                <span className="text-emerald-300">AV SYNC DRIFT: 0.00ms</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>TARGET ENCAPSULATION: {outFmt}</span>
              <span className="text-emerald-400">HARDWARE ACCELERATED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">THROUGHPUT: 1.4 GB/s</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> REMUX COMPLETE
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            스트림 복사 기반 {outFmt} 고속 리먹싱 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold border border-emerald-500/30">
            REMUX PASS
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] ConvertVideoViewer3: 호환성 패킹 / Fast-Start (COMPATIBILITY)
 */
export const ConvertVideoViewer3: React.FC<ViewerProps> = ({ toolId }) => {
  const { outFmt } = parseFormats(toolId);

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
          <Globe className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            FAST-START {outFmt} CONTAINER PACKAGING
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          Universal Pack
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">WEB FAST-START MOOV ATOM</span>
              <span className="text-cyan-400 font-bold">FAST START READY</span>
            </div>

            {/* 컨테이너 헤더 재배치 구조도 */}
            <div className="flex flex-col gap-1.5 bg-black/60 p-2.5 rounded-xl border border-white/10">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-cyan-300 font-bold">MOOV ATOM ➔ FILE FRONT (0x0000)</span>
                <span className="text-emerald-400">STREAMING OK</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-16 h-4 rounded bg-cyan-500/30 border border-cyan-400 flex items-center justify-center text-[8px] font-mono text-cyan-200 font-bold">
                  moov
                </div>
                <div className="flex-1 h-4 rounded bg-slate-800 border border-white/10 flex items-center justify-center text-[8px] font-mono text-white/50">
                  mdat (3840×2160 video packets)
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>SAFARI, CHROME, QUICKTIME, VLC</span>
              <span className="text-emerald-400">STANDARD COMPLIANT</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">STREAM BUFFER: FAST START</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> WIDELY COMPATIBLE PLAYBACK
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            모바일·웹 표준 Fast-Start 헤더 패킹으로 다양한 기기에서 폭넓은 재생 지원
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-300 font-mono text-[10px] font-bold border border-cyan-500/30">
            WIDELY COMPATIBLE
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] ConvertVideoViewer4: 원클릭 다운로드 (INSTANT EXPORT)
 */
export const ConvertVideoViewer4: React.FC<ViewerProps> = ({ toolId }) => {
  const { outFmt } = parseFormats(toolId);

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
            CONVERSION COMPLETED
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          Direct Export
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
              <span className="text-[13px] font-bold text-white uppercase">
                CONVERTED_MASTER.{outFmt.toLowerCase()}
              </span>
              <span className="text-[10px] font-mono text-emerald-400 mt-0.5">
                {outFmt} CONTAINER · HIGH QUALITY · 4K
              </span>
            </div>

            <div className="flex items-center gap-2 mt-1">
              <span className="px-2 py-0.5 rounded bg-white/10 text-white/80 font-mono text-[9px] border border-white/10">
                READY TO SAVE
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[9px] border border-emerald-500/40">
                DIRECT STREAM COPY
              </span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">EXPORT SPEED: 0.10s</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> SECURE HTTPS DOWNLOAD READY
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            변환 완료된 고화질 {outFmt} 비디오 파일 즉각 다운로드 완결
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

