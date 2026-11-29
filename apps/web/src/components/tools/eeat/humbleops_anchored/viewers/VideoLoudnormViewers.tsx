// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/VideoLoudnormViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR video-loudnorm
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Volume2, 
  VolumeX, 
  Sliders, 
  Activity, 
  CheckCircle2, 
  Download, 
  Zap, 
  Sparkles,
  Layers,
  Radio
} from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] VideoLoudnormViewer0: EBU R128 음압 스캔 (SCAN)
 */
export const VideoLoudnormViewer0: React.FC<ViewerProps> = () => {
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
          <Activity className="w-3.5 h-3.5 text-sky-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            EBU R128 INTEGRATED LOUDNESS SCAN
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          -24.2 LUFS (TOO QUIET)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-sky-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">INTEGRATED LOUDNESS: -24.2 LUFS</span>
              <span className="text-rose-400 font-bold">TRUE PEAK: -4.1 dBFS</span>
            </div>

            {/* LUFS 미터기 바 시각화 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[8px] font-mono text-white/50 border-b border-white/10 pb-1">
                <span>-36 LUFS</span>
                <span>-24 LUFS (RAW)</span>
                <span className="text-amber-400">-14 LUFS (TARGET)</span>
                <span>-6 LUFS</span>
              </div>

              {/* 현재 음압 레벨 바 */}
              <div className="flex flex-col gap-1.5">
                <div className="h-3 w-full bg-slate-800 rounded-sm overflow-hidden relative">
                  <div className="h-full bg-gradient-to-r from-emerald-500 via-amber-500 to-rose-500 rounded-sm" style={{ width: '45%' }} />
                  {/* 타겟 -14 LUFS 기준선 */}
                  <div className="absolute top-0 bottom-0 left-[68%] w-0.5 bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                </div>
              </div>

              <div className="flex items-center justify-between text-[9px] font-mono">
                <span className="text-white/50">LRA (LOUDNESS RANGE): 8.4 LU</span>
                <span className="text-amber-300 font-bold">BOOST NEEDED: +10.2 dB</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>SCAN ENGINE: BS.1770-4</span>
              <span className="text-emerald-400">LOUDNESS AUDITED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SOURCE AUDIO: STEREO 48kHz</span>
            <span className="text-sky-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> EBU R128 METRICS ACQUIRED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-sky-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            국제 표준 EBU R128 음압 스캔 및 LUFS 통합 음량 정밀 측정 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-sky-500/20 text-sky-300 font-mono text-[10px] font-bold border border-sky-500/30">
            AUDIO SCANNED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] VideoLoudnormViewer1: 타겟 플랫폼 규격 매핑 (STANDARDS)
 */
export const VideoLoudnormViewer1: React.FC<ViewerProps> = () => {
  const [platform, setPlatform] = useState<'youtube' | 'netflix' | 'tiktok' | 'broadcast'>('youtube');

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
          <Radio className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            BROADCAST & WEB LOUDNESS TARGETS
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          {platform === 'youtube' ? '-14 LUFS (YT)' : platform === 'netflix' ? '-27 LUFS (FILM)' : '-14 LUFS (SNS)'}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">TARGET LOUDNESS PRESET</span>
              <span className="text-amber-400 font-bold uppercase">{platform} STANDARD</span>
            </div>

            {/* 플랫폼 선택 덱 */}
            <div className="grid grid-cols-4 gap-1.5">
              {[
                { id: 'youtube', label: '유튜브', lufs: '-14 LUFS', tp: '-1.0 dB' },
                { id: 'tiktok', label: '틱톡/릴스', lufs: '-14 LUFS', tp: '-1.0 dB' },
                { id: 'netflix', label: '넷플릭스', lufs: '-27 LUFS', tp: '-2.0 dB' },
                { id: 'broadcast', label: '방송 송출', lufs: '-24 LUFS', tp: '-1.5 dB' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setPlatform(item.id as any)}
                  className={`p-2 rounded-xl border flex flex-col items-center justify-between transition-all ${
                    platform === item.id
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.25)] scale-105'
                      : 'bg-black/60 border-white/10 text-white/60 hover:bg-white/10'
                  }`}
                >
                  <span className="font-bold text-[11px] text-white">{item.label}</span>
                  <span className="font-mono text-[9px] text-amber-400 font-black mt-1">{item.lufs}</span>
                  <span className="text-[8px] font-mono text-white/40 mt-0.5">TP {item.tp}</span>
                </button>
              ))}
            </div>

            <div className="p-2 rounded-lg bg-black/60 border border-white/10 flex items-center justify-between text-[10px] font-mono">
              <span className="text-white/60">COMPRESSION CURVE: SOFT-KNEE</span>
              <span className="text-amber-300 font-bold">READY TO NORMALIZE</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">TARGET STANDARD: ITU-R BS.1770</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> PLATFORM PRESET LOCKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Radio className="w-4 h-4 text-amber-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            유튜브(-14 LUFS), 넷플릭스(-27 LUFS), 틱톡/릴스 맞춤 규격 매핑 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold border border-amber-500/30">
            {platform.toUpperCase()} OK
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] VideoLoudnormViewer2: 투패스(2-Pass) 음량 평준화 (LOUDNORM)
 */
export const VideoLoudnormViewer2: React.FC<ViewerProps> = () => {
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
          <Sliders className="w-3.5 h-3.5 text-purple-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            2-PASS DYNAMIC RANGE NORMALIZER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          2-Pass Linear Gain
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">2-PASS DYNAMIC GAIN COMPRESSION</span>
              <span className="text-purple-400 font-bold">TARGET: -14.0 LUFS</span>
            </div>

            {/* 평준화 전후 파형 시각화 */}
            <div className="flex flex-col gap-2 bg-black/60 p-2.5 rounded-xl border border-white/10">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-white/50">BEFORE: 불규칙한 음량 (-24.2 LUFS)</span>
                <span className="text-rose-400">UNEVEN</span>
              </div>
              <div className="h-3 w-full bg-slate-800 rounded flex items-center px-1">
                <div className="h-1.5 w-[40%] bg-white/40 rounded-xs" />
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono mt-1">
                <span className="text-emerald-400 font-bold">AFTER: EBU R128 균일 음압 (-14.0 LUFS)</span>
                <span className="text-emerald-400 font-bold">NORMALIZED</span>
              </div>
              <div className="h-4 w-full bg-emerald-950/60 border border-emerald-500/40 rounded flex items-center px-1">
                <div className="h-2 w-[72%] bg-gradient-to-r from-emerald-500 to-teal-300 rounded-xs shadow-[0_0_8px_#10b981]" />
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>TRUE PEAK LIMITER: -1.5 dBFS</span>
              <span className="text-emerald-400">PEAK LIMITED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">LINEAR GAIN: +10.2 dB APPLIED</span>
            <span className="text-purple-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> BROADCAST AUDIO NORMALIZATION
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-purple-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            2-Pass 지능형 다이내믹 레인지 압축 및 클리핑 없는 음압 평준화 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-purple-500/20 text-purple-300 font-mono text-[10px] font-bold border border-purple-500/30">
            -14.0 LUFS OK
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] VideoLoudnormViewer3: 비디오 스트림 패키징 (MUX)
 */
export const VideoLoudnormViewer3: React.FC<ViewerProps> = () => {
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
            VIDEO COPY AUDIO MUX ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          0% Re-encode Video
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">TRACK REPLACEMENT PIPELINE</span>
              <span className="text-cyan-400 font-bold">STREAM COPY PASS-THROUGH</span>
            </div>

            {/* 비디오 무손실 카피 & 오디오 스왑 시각화 */}
            <div className="flex flex-col gap-2 bg-black/60 p-2.5 rounded-xl border border-white/10">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-white/70">VIDEO TRACK: H.264 4K</span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[9px] font-mono font-bold">
                  PASS-THROUGH (0% RE-ENCODE)
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-white/70">AUDIO TRACK: AAC 48kHz</span>
                <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[9px] font-mono font-bold">
                  NORMALIZED MUX
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>MUXING: STREAM COPY</span>
              <span className="text-emerald-400">AV SYNC: PRESERVED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">PIXEL LOSS: 0.00%</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> VIDEO BITSTREAM UNTOUCHED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            비디오 화질 손실 0% 무재인코딩 스트림 복사 및 정돈된 오디오 무결점 결속 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-300 font-mono text-[10px] font-bold border border-cyan-500/30">
            MUX LOCKED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] VideoLoudnormViewer4: 정돈된 비디오 저장 (EXPORT)
 */
export const VideoLoudnormViewer4: React.FC<ViewerProps> = () => {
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
            COMPLIANT MASTER VIDEO READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          Direct Save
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
                LOUDNORM_MASTER_YOUTUBE.MP4
              </span>
              <span className="text-[10px] font-mono text-emerald-400 mt-0.5">
                -14.0 LUFS · TRUE PEAK -1.5dB · EBU R128
              </span>
            </div>

            <div className="flex items-center gap-2 mt-1">
              <span className="px-2 py-0.5 rounded bg-white/10 text-white/80 font-mono text-[9px] border border-white/10">
                BALANCED LOUDNESS
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[9px] border border-emerald-500/40">
                BROADCAST READY
              </span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">EXPORT SPEED: 0.08s</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> BROADCAST STANDARD AUDIO LEVEL
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            귀가 편안한 방송 규격 음압의 고화질 비디오 즉각 다운로드 완결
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

