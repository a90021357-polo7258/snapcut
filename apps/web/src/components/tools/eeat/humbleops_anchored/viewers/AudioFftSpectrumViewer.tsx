// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/AudioFftSpectrumViewer.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: DO NOT MODIFY SKELETON MANUALLY
// Injected by: Antigravity Audio Precision Engine
// ============================================================================
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SnapCutAudioMotionBackground } from './SnapCutAudioMotionBackground';

/**
 * AudioFftSpectrumViewer
 * [오디오 구간 1] 20Hz~20kHz 정밀 주파수 분석 (FFT 스펙트로그램)
 * - 24-채널 다이내믹 주파수 바운스 시뮬레이션
 * - 20kHz 초고음역 배음 보존 지표 (Zero High-Frequency Cutoff)
 * - 스튜디오 실시간 스펙트럼 텔레메트리 HUD
 */
export const AudioFftSpectrumViewer: React.FC = () => {
  const [pulseKey, setPulseKey] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulseKey(prev => prev + 1);
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07080d] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      {/* 1. 100% 자체 개발 32-Band 3D FFT 홀로그래픽 스펙트럼 동적 배경 */}
      <SnapCutAudioMotionBackground mode="spectrum" />

      {/* 3. 중앙 모션 스테이지: 상단 HUD와 하단 인포 드로어 사이 정중앙 안착 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-[320px] rounded-xl bg-black/85 backdrop-blur-xl border border-white/15 p-3.5 shadow-2xl text-white"
        >
          {/* 카드 상단 */}
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-[11px] font-black text-white tracking-wider">
                FFT SPECTROGRAM 1024-PT
              </span>
            </div>
            <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[9px] font-mono">
              PASS ✓
            </span>
          </div>

          {/* 중앙 주파수 밴드 지표 */}
          <div className="my-3 space-y-2">
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-white/60">SUB-BASS (20~60 Hz)</span>
              <span className="font-bold text-white">0.0 dB (Full)</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full bg-purple-500 rounded-full w-[88%]" />
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-white/60">MID VOCAL (250~4 kHz)</span>
              <span className="font-bold text-white">-1.2 dB (Clear)</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full bg-pink-500 rounded-full w-[94%]" />
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-[#FF4200] font-bold">AIR HARMONICS (16~20 kHz)</span>
              <span className="font-black text-[#FF4200]">PRESERVED ✓</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-pink-500 to-[#FF4200] rounded-full w-[98%]" />
            </div>
          </div>

          {/* 하단 스펙 칩 4종 */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-[10px] font-mono">
            <div className="flex items-center justify-between bg-white/5 px-2 py-1 rounded">
              <span className="text-white/50">RANGE</span>
              <span className="text-white/90 font-bold">20Hz-20kHz</span>
            </div>
            <div className="flex items-center justify-between bg-white/5 px-2 py-1 rounded">
              <span className="text-white/50">RESOLUTION</span>
              <span className="text-white/90 font-bold">1024 Bands</span>
            </div>
            <div className="flex items-center justify-between bg-white/5 px-2 py-1 rounded">
              <span className="text-white/50">CUTOFF</span>
              <span className="text-emerald-400 font-bold">0.0 Hz (Baseline)</span>
            </div>
            <div className="flex items-center justify-between bg-white/5 px-2 py-1 rounded">
              <span className="text-white/50">THD+N</span>
              <span className="text-[#FF4200] font-bold">&lt; 0.001%</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 4. 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SPECTRUM INTEGRITY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-[#FF4200] text-white font-mono text-[10px] font-black tracking-wide shadow-[0_2px_10px_rgba(255,66,0,0.4)]">
          20kHz FULL-RANGE
        </div>
      </div>
    </div>
  );
};

export default AudioFftSpectrumViewer;
