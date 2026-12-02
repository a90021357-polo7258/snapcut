// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/AudioMetadataViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR audio-metadata
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Tags, 
  Disc, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Image as ImageIcon, 
  Edit3,
  Zap,
  Music2,
  FileCheck
} from 'lucide-react';
import { SnapCutAudioMotionBackground } from './SnapCutAudioMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] AudioMetadataViewer0: ID3v2.4 태그 프레임 & 앨범아트 헤더 분석 (HEADER PARSE)
 */
export const AudioMetadataViewer0: React.FC<ViewerProps> = () => {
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
          <Tags className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ID3V2.4 TAG HEADER DECODE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          ID3V2.4 & VORBIS
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE: ANTIGRAVITY_CHILL.MP3</span>
              <span className="text-amber-400 font-bold">320kbps CBR / 44.1kHz</span>
            </div>

            {/* 감지된 기존 태그 정보 카드 */}
            <div className="flex items-center gap-3 p-2 bg-black/60 rounded-lg border border-white/10">
              <div className="w-14 h-14 rounded-lg bg-amber-950/40 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Disc className="w-7 h-7 animate-spin text-amber-400" style={{ animationDuration: '6s' }} />
              </div>
              <div className="flex-1 font-mono text-[9px] space-y-0.5">
                <div className="text-white font-bold truncate">Midnight Drive (Original Mix)</div>
                <div className="text-amber-400">Solar Echo · 2026 Synthwave</div>
                <div className="text-white/40">Track 04/12 · Electronic</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>ATTACHED COVER: APIC (1400x1400)</span>
              <span className="text-amber-400 font-bold">12 TAG FRAMES FOUND</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">HEADER INTEGRITY: VERIFIED</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> READY FOR EDIT
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <Tags className="w-3.5 h-3.5 text-amber-400" />
          <span>FORMAT: ID3v2.4 UTF-8</span>
        </div>
        <div className="text-[11px] font-mono text-amber-400 font-bold">
          TAGS PARSED
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] AudioMetadataViewer1: 곡명, 아티스트, 앨범 태그 필드 편집 (TAG EDIT)
 */
export const AudioMetadataViewer1: React.FC<ViewerProps> = () => {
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
          <Edit3 className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            METADATA MATRIX EDITOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          6 FIELDS MODIFIED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">TAG SPEC: ID3v2.4 (TIT2, TPE1, TALB)</span>
              <span className="text-amber-400 font-bold">UTF-8 UNICODE</span>
            </div>

            {/* 메타데이터 편집 입력 매트릭스 */}
            <div className="grid grid-cols-2 gap-1.5 font-mono text-[9px]">
              <div className="p-1.5 rounded bg-black/60 border border-amber-500/30">
                <span className="text-white/40 block text-[8px]">TITLE (TIT2)</span>
                <span className="text-amber-300 font-bold">Quantum Horizon [Remaster]</span>
              </div>
              <div className="p-1.5 rounded bg-black/60 border border-amber-500/30">
                <span className="text-white/40 block text-[8px]">ARTIST (TPE1)</span>
                <span className="text-amber-300 font-bold">Solar Echo & Antigravity</span>
              </div>
              <div className="p-1.5 rounded bg-black/60 border border-white/10">
                <span className="text-white/40 block text-[8px]">ALBUM (TALB)</span>
                <span className="text-white/80">Neon Odyssey Vol. 2</span>
              </div>
              <div className="p-1.5 rounded bg-black/60 border border-white/10">
                <span className="text-white/40 block text-[8px]">GENRE / YEAR</span>
                <span className="text-white/80">Synthwave · 2026</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>TRACK: 04 / 12 · DISC: 1 / 1</span>
              <span className="text-amber-400 font-bold">TAG HASH GENERATED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">ENCODING: ID3V2.4 STRICT</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> FIELDS BUFFERED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <span>TAG STANDARD:</span>
          <span className="text-amber-400 font-bold">ID3v2.4 / Vorbis Comment</span>
        </div>
        <div className="text-[11px] font-mono text-amber-400 font-bold">
          READY FOR ARTWORK
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] AudioMetadataViewer2: 3000x3000px 고화질 LP 앨범 커버 교체 및 추출 (COVER ART)
 */
export const AudioMetadataViewer2: React.FC<ViewerProps> = () => {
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
          <ImageIcon className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            3000X3000 HI-RES COVER INJECT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          APIC FRAME INJECTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">ALBUM ART: APIC (ATTACHED PICTURE)</span>
              <span className="text-amber-400 font-bold">3000 x 3000 PX JPEG</span>
            </div>

            {/* 앨범 커버 교체 시각화 비교 */}
            <div className="flex items-center justify-center gap-3">
              <div className="w-20 h-20 rounded-xl overflow-hidden border border-amber-500/50 relative shadow-[0_0_15px_rgba(245,158,11,0.3)]">
                <div className="w-full h-full bg-gradient-to-tr from-amber-600 via-rose-500 to-indigo-600 flex items-center justify-center">
                  <Disc className="w-10 h-10 text-white/90 animate-spin" style={{ animationDuration: '10s' }} />
                </div>
                <div className="absolute bottom-1 right-1 px-1 rounded bg-black/80 font-mono text-[7px] text-amber-300 font-bold">
                  3000px
                </div>
              </div>

              <div className="font-mono text-[9px] space-y-1">
                <div className="text-white font-bold">FRONT_COVER_VINYL.JPG</div>
                <div className="text-white/50">Size: 1.4 MB · 300 DPI</div>
                <div className="text-emerald-400 flex items-center gap-1 font-bold">
                  <CheckCircle2 className="w-3 h-3" /> EMBEDDED WITHOUT RESIZE
                </div>
                <div className="text-amber-400/80 text-[8px]">Apple Music & Spotify Standard</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>COLOR PROFILE: DISPLAY P3</span>
              <span className="text-amber-400 font-bold">READY TO MUX</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">IMAGE COMPRESSION: DIRECT PASS</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> ARTWORK SECURED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <ImageIcon className="w-3.5 h-3.5 text-amber-400" />
          <span>COVER DIMENSIONS:</span>
          <span className="text-amber-400 font-bold">3000 x 3000 PX</span>
        </div>
        <div className="text-[11px] font-mono text-amber-400 font-bold">
          EMBEDDED APIC
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] AudioMetadataViewer3: 재인코딩 0% 무손실 0.02초 헤더 Muxing 엔진 (ZERO RE-ENCODE)
 */
export const AudioMetadataViewer3: React.FC<ViewerProps> = () => {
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
          <Zap className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            DIRECT MUXING ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          AUDIO DATA UNTOUCHED (100%)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">OPERATION: DIRECT HEADER INJECTION</span>
              <span className="text-emerald-400 font-bold">0.02s SPEED</span>
            </div>

            {/* 헤더 치환 다이어그램 */}
            <div className="space-y-1.5 font-mono text-[9px]">
              <div className="p-2 rounded-lg bg-black/60 border border-amber-500/40 flex items-center justify-between">
                <span className="text-amber-300 font-bold">NEW ID3v2.4 HEADER & COVER</span>
                <span className="text-white/50">1.42 MB INJECTED</span>
              </div>
              <div className="p-2 rounded-lg bg-emerald-950/30 border border-emerald-500/40 flex items-center justify-between">
                <span className="text-emerald-300 font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  AUDIO BITSTREAM (PCM / MP3)
                </span>
                <span className="text-emerald-400 font-bold">DIRECT STREAM COPY</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>AUDIO QUALITY LOSS: 0.00%</span>
              <span className="text-emerald-400 font-bold">ORIGINAL AUDIO STREAM</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">MUX TIME: 18 MILLISECONDS</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> COMPLETE
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>RE-ENCODE PENALTY:</span>
          <span className="text-emerald-400 font-bold">0.00% (DIRECT MUX)</span>
        </div>
        <div className="text-[11px] font-mono text-emerald-400 font-bold">
          FASTEST WRITE
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] AudioMetadataViewer4: ID3v2.4 마스터 음원 파일 즉시 저장 (EXPORT)
 */
export const AudioMetadataViewer4: React.FC<ViewerProps> = () => {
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
          <Download className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            MASTER AUDIO EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          TAGGED MP3 (14.2 MB)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SAVED FILE: QUANTUM_HORIZON_REMASTER.MP3</span>
              <span className="text-amber-400 font-bold">ID3v2.4 TAGGED</span>
            </div>

            {/* 최종 태그 파일 정보 카드 */}
            <div className="p-2.5 rounded-lg bg-black/60 border border-amber-500/30 flex items-center gap-3">
              <div className="w-14 h-14 rounded-lg bg-gradient-to-tr from-amber-600 via-rose-500 to-indigo-600 border border-white/10 flex items-center justify-center text-white">
                <Music2 className="w-7 h-7" />
              </div>
              <div className="flex-1 font-mono text-[9px] space-y-1">
                <div className="text-white font-bold">Quantum Horizon [Remaster]</div>
                <div className="text-amber-400">Solar Echo & Antigravity · Neon Odyssey Vol. 2</div>
                <div className="text-emerald-400 flex items-center gap-1 font-bold">
                  <CheckCircle2 className="w-3 h-3" /> 3000px COVER & FULL ID3 METADATA
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>UNIVERSAL METADATA SUPPORT</span>
              <span className="text-amber-400 font-bold">ITUNES / SPOTIFY READY</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">HASH CHECK: PASS</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> READY TO DOWNLOAD
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <Download className="w-3.5 h-3.5 text-amber-400" />
          <span>FORMAT:</span>
          <span className="text-amber-400 font-bold">MP3 (ID3v2.4 EMBEDDED)</span>
        </div>
        <div className="text-[11px] font-mono text-amber-400 font-bold flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          <span>INSTANT EXPORT</span>
        </div>
      </div>
    </div>
  );
};

