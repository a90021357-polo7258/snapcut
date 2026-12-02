// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/ConvertAudioViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR convert-audio
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  Activity, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Layers,
  Sliders,
  Disc,
  ArrowRight
} from 'lucide-react';
import { SnapCutAudioMotionBackground } from './SnapCutAudioMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] ConvertAudioViewer0: 24-bit 비압축 오디오 디코딩 및 메모리 언팩 (PCM UNPACK)
 */
export const ConvertAudioViewer0: React.FC<ViewerProps> = () => {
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
          <Zap className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            96kHz / 24-bit PCM DECODER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          SOURCE: FLAC RAW (64.2 MB)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">AUDIO STREAM UNPACK</span>
              <span className="text-cyan-400 font-bold">32-bit FLOAT BUFFER</span>
            </div>

            {/* 비압축 오디오 언팩 메트릭 */}
            <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2 font-mono text-[9px]">
              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
                <span className="text-white/60">SAMPLE RATE & RESOLUTION:</span>
                <span className="text-cyan-300 font-bold">96,000 Hz / 24-bit STUDIO</span>
              </div>
              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
                <span className="text-white/60">DYNAMIC RANGE HEADROOM:</span>
                <span className="text-emerald-300 font-bold">144.0 dB (FULL DYNAMIC)</span>
              </div>
              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
                <span className="text-white/60">DECODING SPEED:</span>
                <span className="text-amber-300 font-bold">FAST STREAM PARSE</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>HTTPS · AUTO-DELETE ~1H</span>
              <span className="text-cyan-400 font-bold">READY TO VERIFY SPECTRUM</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">INTEGRITY: STREAM VERIFIED</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> UNPACK COMPLETE
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            24-BIT PCM DECODED: CHECKING 20kHz FREQUENCY SPECTRUM
          </span>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white/10 text-white/70">
          STEP 1/5
        </span>
      </div>
    </div>
  );
};

/**
 * [STEP 02] ConvertAudioViewer1: 20Hz~20kHz 정밀 주파수 분석 (FFT SPECTRUM)
 */
export const ConvertAudioViewer1: React.FC<ViewerProps> = () => {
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
          <Activity className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            1024-PT FFT SPECTROGRAM
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          20kHz FULL-RANGE (NO CUTOFF)
        </div>
      </div>

      {/* 중앙 스펙트럼 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">AUDIBLE SPECTRUM VERIFICATION</span>
            <span className="text-emerald-400 font-bold">THD+N: 0.001%</span>
          </div>

          {/* 20Hz ~ 20kHz 주파수 응답 바 */}
          <div className="space-y-1.5 bg-slate-900/90 rounded-xl border border-white/10 p-2.5">
            <div className="flex justify-between text-[8px] font-mono text-white/50">
              <span>SUB-BASS (20Hz)</span>
              <span>MIDS (1kHz)</span>
              <span>PRESENCE (8kHz)</span>
              <span>AIR BAND (20kHz)</span>
            </div>

            <div className="h-12 bg-black/60 rounded-lg p-2 border border-white/5 flex items-end justify-between gap-1">
              {Array.from({ length: 32 }).map((_, i) => {
                const height = Math.sin(i * 0.3) * 12 + Math.cos(i * 0.6) * 10 + 22;
                return (
                  <div
                    key={i}
                    className="flex-1 rounded-t-sm bg-gradient-to-t from-emerald-950 to-emerald-400"
                    style={{ height: `${height}px` }}
                  />
                );
              })}
            </div>

            <div className="flex items-center justify-between text-[9px] font-mono text-emerald-400">
              <span>16kHz+ HARMONICS: PRESERVED</span>
              <span className="font-bold">CLEAN FILTER PASS</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">FREQ RANGE: 20Hz - 22,050Hz</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> FULL SPECTRUM PASS
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            FFT SPECTRUM VERIFIED: READY FOR HI-FI CODEC TRANSCODING
          </span>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white/10 text-white/70">
          STEP 2/5
        </span>
      </div>
    </div>
  );
};

/**
 * [STEP 03] ConvertAudioViewer2: 스마트 오디오 트랜스코딩 코덱 선택 (HI-FI CODEC)
 */
export const ConvertAudioViewer2: React.FC<ViewerProps> = () => {
  const [codec, setCodec] = useState<'mp3' | 'aac' | 'wav' | 'flac' | 'ogg'>('mp3');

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
          <Disc className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            HI-FI CODEC ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          TARGET: {codec.toUpperCase()} (320 kbps CBR)
        </div>
      </div>

      {/* 중앙 코덱 선택 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">LAME v3.100 & FDK-AAC</span>
            <span className="text-rose-400 font-bold">PSYCHOACOUSTIC MODEL</span>
          </div>

          {/* 코덱 선택 그리드 */}
          <div className="grid grid-cols-3 gap-2 bg-slate-900/90 rounded-xl border border-white/10 p-2.5">
            {[
              { id: 'mp3', label: 'MP3 (320k)', desc: '호환성 최고 표준', badge: 'UNIVERSAL' },
              { id: 'aac', label: 'AAC (256k)', desc: '애플 기기 최적화', badge: 'APPLE M4A' },
              { id: 'wav', label: 'WAV (24-bit)', desc: '무압축 스튜디오 마스터', badge: 'LOSSLESS' },
              { id: 'flac', label: 'FLAC', desc: '무손실 압축 보관용', badge: 'ARCHIVE' },
              { id: 'ogg', label: 'OGG VORBIS', desc: '웹 & 게임 엔진용', badge: 'WEB-SAFE' },
            ].map((c) => {
              const isSelected = codec === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => setCodec(c.id as any)}
                  className={`p-2 rounded-lg border text-left transition-all ${
                    isSelected
                      ? 'bg-rose-600/30 border-rose-400 text-white shadow-[0_0_10px_rgba(244,63,94,0.4)]'
                      : 'bg-black/40 border-white/5 text-white/60 hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[9px] font-bold">
                    <span>{c.label}</span>
                    <span className="text-[7px] px-1 py-0.5 rounded bg-white/10 text-white/50">{c.badge}</span>
                  </div>
                  <span className="font-mono text-[8px] text-white/40 block mt-0.5">{c.desc}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">EST. SIZE REDUCTION: -89%</span>
            <span className="text-rose-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> CODEC CONFIGURED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-rose-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            TARGET CODEC {codec.toUpperCase()} SELECTED: APPLYING LOUDNORM
          </span>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white/10 text-white/70">
          STEP 3/5
        </span>
      </div>
    </div>
  );
};

/**
 * [STEP 04] ConvertAudioViewer3: EBU R128 음압 평준화 및 피크 보호 (LOUDNORM)
 */
export const ConvertAudioViewer3: React.FC<ViewerProps> = () => {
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
          <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            EBU R128 LOUDNORM LIMITER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          TARGET: -14.0 LUFS / -0.1 dBTP
        </div>
      </div>

      {/* 중앙 라우드놈 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">ITU-R BS.1770 NORMALIZATION</span>
            <span className="text-blue-400 font-bold">DIGITAL HEADROOM</span>
          </div>

          {/* 라우드니스 & 트루피크 메트릭 */}
          <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2.5 font-mono text-[9px]">
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">TARGET INTEGRATED LOUDNESS:</span>
              <span className="text-blue-300 font-bold">-14.0 LUFS (STREAMING OPTIMAL)</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">TRUE PEAK LIMITER CEILING:</span>
              <span className="text-emerald-300 font-bold">-0.1 dBTP (HEADROOM)</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">32-bit FLOAT PROCESSING:</span>
              <span className="text-cyan-300 font-bold">NO DISTORTION ARTIFACTS</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">HEADROOM: +0.1 dB SAFE</span>
            <span className="text-blue-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> LOUDNORM LOCKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            LOUDNORM APPLIED: READY FOR ID3 PRESERVED EXPORT
          </span>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white/10 text-white/70">
          STEP 4/5
        </span>
      </div>
    </div>
  );
};

/**
 * [STEP 05] ConvertAudioViewer4: ID3v2 메타데이터 보존 초고속 저장 (DIRECT EXPORT)
 */
export const ConvertAudioViewer4: React.FC<ViewerProps> = () => {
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
            HI-FI CONVERT MASTER EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          STATUS: 100% COMPLETE
        </div>
      </div>

      {/* 중앙 최종 렌더 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">EXPORT SPECIFICATION</span>
            <span className="text-amber-400 font-bold">RENDER COMPLETE</span>
          </div>

          {/* 최종 결과 메트릭 */}
          <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2.5 font-mono text-[9px]">
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">OUTPUT FORMAT:</span>
              <span className="text-amber-300 font-bold">320kbps MP3 (LAME v3.100 CBR)</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">FILE SIZE REDUCTION:</span>
              <span className="text-emerald-400 font-bold">64.2 MB ➔ 7.1 MB (-89.0% SLIM)</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">ID3v2.4 METADATA:</span>
              <span className="text-cyan-300 font-bold">ALBUM ART & TAGS PRESERVED</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">RENDER PASS SPEED:</span>
              <span className="text-white font-bold">HTTPS · AUTO-DELETE ~1H</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">STUDIO MASTER GRADE</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> READY TO DOWNLOAD
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            HI-FI AUDIO CONVERTED: HTTPS ENCRYPTED · AUTO-DELETE ~1H
          </span>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white/10 text-white/70">
          STEP 5/5
        </span>
      </div>
    </div>
  );
};

