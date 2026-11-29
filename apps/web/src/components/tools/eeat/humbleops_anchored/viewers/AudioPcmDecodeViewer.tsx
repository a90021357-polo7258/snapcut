// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/AudioPcmDecodeViewer.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: DO NOT MODIFY SKELETON MANUALLY
// Injected by: Antigravity Audio Precision Engine
// ============================================================================
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SnapCutAudioMotionBackground } from './SnapCutAudioMotionBackground';

/**
 * AudioPcmDecodeViewer
 * [오디오 구간 0] 24-bit 비압축 오디오 디코딩 및 메모리 언팩 (Privacy-First & 0.02s 버퍼)
 * - 96kHz / 24-bit 무손실 PCM 스트림 실시간 마운트
 * - 인메모리 버퍼 할당 프로그레스 0% -> 100%
 * - Privacy-First 및 로컬 RAM 가상화 텔레메트리 HUD
 */
export const AudioPcmDecodeViewer: React.FC = () => {
  const [mountProgress, setMountProgress] = useState<number>(0);
  const [isMounted, setIsMounted] = useState<boolean>(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setMountProgress(0);
      setIsMounted(false);

      const t1 = setTimeout(() => setMountProgress(42), 100);
      const t2 = setTimeout(() => setMountProgress(82), 220);
      const t3 = setTimeout(() => {
        setMountProgress(100);
        setIsMounted(true);
      }, 360);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    }, 4200);

    const startT1 = setTimeout(() => setMountProgress(50), 90);
    const startT2 = setTimeout(() => setMountProgress(88), 200);
    const startT3 = setTimeout(() => {
      setMountProgress(100);
      setIsMounted(true);
    }, 340);

    return () => {
      clearInterval(interval);
      clearTimeout(startT1);
      clearTimeout(startT2);
      clearTimeout(startT3);
    };
  }, []);

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      {/* 1. 100% 자체 개발 시네마틱 24-bit 진공관 디코딩 동적 배경 */}
      <SnapCutAudioMotionBackground mode="decode" />

      {/* 3. 중앙 모션 스테이지: 상단 HUD와 하단 인포 드로어 사이 정중앙 안착 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <motion.div
          animate={{
            scale: isMounted ? 1 : 0.97,
            borderColor: isMounted ? 'rgba(255, 66, 0, 0.45)' : 'rgba(255, 255, 255, 0.12)'
          }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-[320px] rounded-xl bg-black/85 backdrop-blur-xl border p-3.5 shadow-2xl text-white"
        >
          {/* 카드 상단: 파일명 및 규격 */}
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#FF4200] animate-pulse" />
              <span className="font-mono text-[11px] font-black text-white tracking-wider">
                STUDIO_MASTER_96K.FLAC
              </span>
            </div>
            <span className="px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30 text-[9px] font-mono">
              64.2 MB
            </span>
          </div>

          {/* 중앙 마운트 프로그레스 게이지 */}
          <div className="my-3 space-y-1.5">
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-white/60">PCM BUFFER ALLOCATION</span>
              <span className={`font-black ${isMounted ? 'text-[#FF4200]' : 'text-white'}`}>
                {mountProgress}%
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden relative">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-purple-600 via-[#FF4200] to-amber-400 relative"
                style={{ width: `${mountProgress}%` }}
                transition={{ ease: "easeOut" }}
              >
                <div className="absolute inset-0 bg-white/30 animate-[shimmer_1.5s_infinite]" />
              </motion.div>
            </div>
          </div>

          {/* 하단 스펙 칩 4종 */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-[10px] font-mono">
            <div className="flex items-center justify-between bg-white/5 px-2 py-1 rounded">
              <span className="text-white/50">SAMPLE</span>
              <span className="text-white/90 font-bold">96,000 Hz</span>
            </div>
            <div className="flex items-center justify-between bg-white/5 px-2 py-1 rounded">
              <span className="text-white/50">DEPTH</span>
              <span className="text-white/90 font-bold">24-bit Linear</span>
            </div>
            <div className="flex items-center justify-between bg-white/5 px-2 py-1 rounded">
              <span className="text-white/50">CHANNELS</span>
              <span className="text-emerald-400 font-bold">Discrete 2ch</span>
            </div>
            <div className="flex items-center justify-between bg-white/5 px-2 py-1 rounded">
              <span className="text-white/50">LATENCY</span>
              <span className="text-[#FF4200] font-bold">0.02s Unpack</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 4. 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-purple-500 animate-ping" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PCM STREAM DECODER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-gradient-to-r from-purple-600 to-[#FF4200] text-white font-mono text-[10px] font-black tracking-wide shadow-[0_2px_10px_rgba(255,66,0,0.4)]">
          96kHz 24-BIT
        </div>
      </div>
    </div>
  );
};

export default AudioPcmDecodeViewer;
