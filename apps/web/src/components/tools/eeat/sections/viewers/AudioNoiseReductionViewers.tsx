// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/AudioNoiseReductionViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR noise-reduction (Audio)
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Activity, 
  Download, 
  CheckCircle2, 
  ShieldCheck, 
  Volume2,
  VolumeX,
  Play,
  Sliders,
  Radio,
  Zap,
  Ear
} from 'lucide-react';
import { SnapCutAudioMotionBackground } from './SnapCutAudioMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] AudioNoiseReductionViewer0: 인메모리 FFT 주파수 스펙트로그램 렌더링 (FFT SPECTRUM ANALYZER)
 */
export const AudioNoiseReductionViewer0: React.FC<ViewerProps> = () => {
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
          <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            FFT SPECTRAL NOISE SCANNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          NOISE FLOOR: -42.8 dB (AC & FAN)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE: MIC_RECORDING.WAV</span>
              <span className="text-emerald-400 font-bold">20Hz ~ 20kHz HEATMAP</span>
            </div>

            {/* 스펙트럼 노이즈 분포 지표 */}
            <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2 font-mono text-[9px]">
              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
                <span className="text-white/60">60Hz MAINS HUM (ELECTRIC):</span>
                <span className="text-amber-300 font-bold">-38.2 dB (CONTINUOUS)</span>
              </div>
              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
                <span className="text-white/60">AC & FAN HISS (2kHz~8kHz):</span>
                <span className="text-rose-300 font-bold">-44.5 dB (BROADBAND)</span>
              </div>
              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
                <span className="text-white/60">SPEECH FUNDAMENTAL (F0):</span>
                <span className="text-emerald-300 font-bold">120Hz ~ 1.8kHz (PRESERVE)</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>SPECTRUM SCANNED</span>
              <span className="text-emerald-400 font-bold">READY TO CAPTURE NOISE PRINT</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SPECTROGRAM RESOLUTION: 2048 FFT BINS</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> NOISE IDENTIFIED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            FFT SPECTRUM ANALYZED: CAPTURING NOISE FINGERPRINT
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
 * [STEP 02] AudioNoiseReductionViewer1: 정적 구간 노이즈 프린트 자동 프로파일링 (NOISE PRINT PROFILING)
 */
export const AudioNoiseReductionViewer1: React.FC<ViewerProps> = () => {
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
          <Radio className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            NOISE PRINT PROFILER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          PROFILE: 0.5s SILENT WINDOW LEARNED
        </div>
      </div>

      {/* 중앙 노이즈 지문 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">CONTINUOUS AMBIENT NOISE PRINT</span>
            <span className="text-emerald-400 font-bold">PROFILE LOCKED</span>
          </div>

          {/* 노이즈 커브 그래프 */}
          <div className="space-y-2 bg-slate-900/90 rounded-xl border border-white/10 p-3">
            <div className="flex justify-between text-[9px] font-mono">
              <span className="text-white/70">NOISE SPECTRUM ENVELOPE:</span>
              <span className="text-cyan-400 font-bold">STATIONARY NOISE</span>
            </div>

            {/* 노이즈 플로어 시각화 바 */}
            <div className="h-12 bg-black/60 rounded-lg p-2 border border-white/5 flex items-end justify-between gap-1">
              {Array.from({ length: 32 }).map((_, i) => {
                const height = i < 4 ? 28 : i > 24 ? 20 : Math.sin(i * 0.5) * 8 + 12;
                return (
                  <div
                    key={i}
                    className="flex-1 rounded-t-sm bg-gradient-to-t from-emerald-950 to-emerald-400/80"
                    style={{ height: `${height}px` }}
                  />
                );
              })}
            </div>

            <div className="flex items-center justify-between text-[8px] font-mono text-white/50">
              <span>20 Hz</span>
              <span>1 kHz</span>
              <span>8 kHz</span>
              <span>20 kHz</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">ISOLATION CONFIDENCE: 98.7%</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> FINGERPRINT SAVED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            NOISE PRINT CAPTURED: READY FOR SPECTRAL SUBTRACTION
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
 * [STEP 03] AudioNoiseReductionViewer2: 스펙트럼 감산 알고리즘 조절 (SPECTRAL SUBTRACTION)
 */
export const AudioNoiseReductionViewer2: React.FC<ViewerProps> = () => {
  const [reductionDb, setReductionDb] = useState<number>(14);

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
          <Sliders className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SPECTRAL SUBTRACTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          ATTENUATION: -{reductionDb} dB (OPTIMAL)
        </div>
      </div>

      {/* 중앙 감산 슬라이더 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">NOISE REDUCTION DEPTH</span>
            <span className="text-emerald-400 font-bold">ANTI-MUSICAL NOISE</span>
          </div>

          <div className="space-y-3 bg-slate-900/90 rounded-xl border border-white/10 p-3">
            {/* 노이즈 감쇄 강도 */}
            <div>
              <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                <span className="text-white/70">REDUCTION AMOUNT (dB)</span>
                <span className="text-emerald-400 font-bold">-{reductionDb} dB</span>
              </div>
              <input
                type="range"
                min="3"
                max="30"
                step="1"
                value={reductionDb}
                onChange={(e) => setReductionDb(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between text-[8px] font-mono text-white/40 mt-0.5">
                <span>-3 dB (GENTLE)</span>
                <span>-14 dB (RECOMMENDED)</span>
                <span>-30 dB (AGGRESSIVE)</span>
              </div>
            </div>

            {/* 수중음 방어 지표 */}
            <div className="flex items-center justify-between bg-black/50 p-2 rounded-lg border border-white/5 font-mono text-[9px]">
              <span className="text-emerald-300">VOICE PRESERVATION: 99.2%</span>
              <span className="text-white/40">MUSICAL NOISE: ELIMINATED</span>
              <span className="text-cyan-300">SNR GAIN: +{reductionDb + 4} dB</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">ALGORITHM: WIENER SPECTRAL WEIGHTING</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> SUBTRACTION READY
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            SPECTRAL WEIGHTING APPLIED: AUDITION BEFORE EXPORT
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
 * [STEP 04] AudioNoiseReductionViewer3: 실시간 전/후 A/B 및 잡음 단독 청음 (A/B AUDITION)
 */
export const AudioNoiseReductionViewer3: React.FC<ViewerProps> = () => {
  const [listenMode, setListenMode] = useState<'clean' | 'original' | 'noiseOnly'>('clean');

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
          <Ear className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            A/B COMPARISON AUDITION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          LISTENING: {listenMode.toUpperCase()}
        </div>
      </div>

      {/* 중앙 3웨이 청음 모니터 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">3-WAY REAL-TIME SWITCH</span>
            <span className="text-emerald-400 font-bold">CLICK TO AUDITION</span>
          </div>

          {/* 3웨이 스위치 버튼들 */}
          <div className="grid grid-cols-3 gap-2 bg-slate-900/90 rounded-xl border border-white/10 p-2.5">
            {[
              { id: 'clean', label: 'CLEAN VOICE', desc: '잡음 제거된 맑은 소리', badge: 'PROCESSED' },
              { id: 'original', label: 'ORIGINAL (NOISY)', desc: '배경 소음 포함 원본', badge: 'RAW' },
              { id: 'noiseOnly', label: 'NOISE ONLY', desc: '깎여 나간 잡음만 청음', badge: 'REMOVED' },
            ].map((s) => {
              const isSelected = listenMode === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => setListenMode(s.id as any)}
                  className={`p-2 rounded-lg border text-left transition-all ${
                    isSelected
                      ? 'bg-emerald-600/30 border-emerald-400 text-white shadow-[0_0_10px_rgba(16,185,129,0.4)]'
                      : 'bg-black/40 border-white/5 text-white/60 hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[9px] font-bold">
                    <span>{s.label}</span>
                    <span className="text-[7px] px-1 py-0.5 rounded bg-white/10 text-white/50">{s.badge}</span>
                  </div>
                  <span className="font-mono text-[8px] text-white/40 block mt-0.5">{s.desc}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">VOICE LOSS: 0.0% (VERIFIED)</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> AUDITION VALIDATED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            A/B AUDITION CONFIRMED: READY FOR STUDIO VOCAL EXPORT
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
 * [STEP 05] AudioNoiseReductionViewer4: 방송 스튜디오급 클린 보컬 저장 (EXPORT)
 */
export const AudioNoiseReductionViewer4: React.FC<ViewerProps> = () => {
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
          <Download className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            CLEAN VOCAL MASTER EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          STATUS: 100% COMPLETE
        </div>
      </div>

      {/* 중앙 최종 렌더 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">EXPORT SPECIFICATION</span>
            <span className="text-emerald-400 font-bold">RENDER COMPLETE</span>
          </div>

          {/* 최종 결과 메트릭 */}
          <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2.5 font-mono text-[9px]">
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">NOISE ATTENUATION:</span>
              <span className="text-emerald-400 font-bold">-14.0 dB (BROADBAND REDUCED)</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">AUDIO CODEC & BITRATE:</span>
              <span className="text-white font-bold">320kbps MP3 / 24-bit 48kHz WAV</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">OUTPUT FIDELITY:</span>
              <span className="text-cyan-300 font-bold">WATERMARK-FREE CLEAR AUDIO</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">FILE SIZE:</span>
              <span className="text-amber-300 font-bold">8.1 MB (OPTIMIZED)</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">YOUTUBE & PODCAST READY</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> READY TO DOWNLOAD
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            CLEAN AUDIO SAVED: AUTO-DELETED AFTER ~1H
          </span>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white/10 text-white/70">
          STEP 5/5
        </span>
      </div>
    </div>
  );
};

