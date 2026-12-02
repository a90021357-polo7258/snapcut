// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/AudioLoudnormViewer.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: DO NOT MODIFY SKELETON MANUALLY
// Injected by: Antigravity Audio Precision Engine
// ============================================================================
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SnapCutAudioMotionBackground } from './SnapCutAudioMotionBackground';

/**
 * AudioLoudnormViewer
 * [오디오 구간 3] EBU R128 (-14 LUFS) 노멀라이즈 & 클리핑 방지
 * - 글로벌 음압 표준 -14.0 LUFS 스마트 노멀라이즈 시뮬레이션
 * - 디지털 트루 피크(True-Peak) -0.1 dBTP 리미터 작동
 * - 사운드 왜곡 없는 다이내믹 레인지 보존 텔레메트리
 */
export const AudioLoudnormViewer: React.FC = () => {
  const [isNormalized, setIsNormalized] = useState<boolean>(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsNormalized(false);
      const timer = setTimeout(() => setIsNormalized(true), 600);
      return () => clearTimeout(timer);
    }, 4000);

    const initialTimer = setTimeout(() => setIsNormalized(true), 500);

    return () => {
      clearInterval(interval);
      clearTimeout(initialTimer);
    };
  }, []);

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      {/* 1. 100% 자체 개발 방송 표준 EBU R128 아날로그 VU 마스터링 동적 배경 */}
      <SnapCutAudioMotionBackground mode="loudnorm" />

      {/* 3. 중앙 모션 스테이지: 상단 HUD와 하단 인포 드로어 사이 정중앙 안착 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <motion.div
          animate={{
            scale: isNormalized ? 1 : 0.97,
            borderColor: isNormalized ? 'rgba(52, 211, 153, 0.45)' : 'rgba(255, 255, 255, 0.12)'
          }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-[320px] rounded-xl bg-black/85 backdrop-blur-xl border p-3.5 shadow-2xl text-white"
        >
          {/* 카드 상단 */}
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${isNormalized ? 'bg-emerald-400' : 'bg-rose-400'} animate-pulse`} />
              <span className="font-mono text-[11px] font-black text-white tracking-wider">
                EBU R128 LOUDNORM
              </span>
            </div>
            <span className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-bold ${
              isNormalized
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
            }`}>
              {isNormalized ? '-14.0 LUFS LOCKED' : 'ANALYZING PEAKS...'}
            </span>
          </div>

          {/* 중앙 레벨 미터 */}
          <div className="my-3 space-y-2">
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-white/60">INTEGRATED LOUDNESS</span>
              <span className={`font-black ${isNormalized ? 'text-emerald-400' : 'text-rose-400'}`}>
                {isNormalized ? '-14.0 LUFS' : '-22.4 LUFS (Low)'}
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden relative">
              <motion.div
                className={`h-full rounded-full ${
                  isNormalized
                    ? 'bg-gradient-to-r from-emerald-500 via-teal-400 to-[#FF4200]'
                    : 'bg-gradient-to-r from-rose-600 to-amber-500'
                }`}
                animate={{ width: isNormalized ? '78%' : '45%' }}
                transition={{ duration: 0.4 }}
              />
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono pt-1">
              <span className="text-white/60">TRUE-PEAK LIMITER</span>
              <span className="font-bold text-white">-0.1 dBTP (Safe)</span>
            </div>
          </div>

          {/* 하단 스펙 칩 4종 */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-[10px] font-mono">
            <div className="flex items-center justify-between bg-white/5 px-2 py-1 rounded">
              <span className="text-white/50">STANDARD</span>
              <span className="text-white/90 font-bold">ITU-R BS.1770</span>
            </div>
            <div className="flex items-center justify-between bg-white/5 px-2 py-1 rounded">
              <span className="text-white/50">LRA</span>
              <span className="text-white/90 font-bold">7.2 LU (Dynamic)</span>
            </div>
            <div className="flex items-center justify-between bg-white/5 px-2 py-1 rounded">
              <span className="text-white/50">CLIPPING</span>
              <span className="text-emerald-400 font-bold">LOW DISTORTION</span>
            </div>
            <div className="flex items-center justify-between bg-white/5 px-2 py-1 rounded">
              <span className="text-white/50">HEADROOM</span>
              <span className="text-[#FF4200] font-bold">32-bit Float</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 4. 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            BROADCAST NORMALIZER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500 text-white font-mono text-[10px] font-black tracking-wide shadow-[0_2px_10px_rgba(16,185,129,0.4)]">
          -14 LUFS TARGET
        </div>
      </div>
    </div>
  );
};

export default AudioLoudnormViewer;
