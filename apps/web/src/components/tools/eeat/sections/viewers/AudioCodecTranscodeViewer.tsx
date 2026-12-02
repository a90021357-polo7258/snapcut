// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/AudioCodecTranscodeViewer.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: DO NOT MODIFY SKELETON MANUALLY
// Injected by: Antigravity Audio Precision Engine
// ============================================================================
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SnapCutAudioMotionBackground } from './SnapCutAudioMotionBackground';

/**
 * AudioCodecTranscodeViewer
 * [오디오 구간 2] 스마트 오디오 코덱 트랜스코딩
 * - FLAC 64.2 MB ➔ 320kbps MP3 7.1 MB (-89% 무손실 경량화)
 * - libmp3lame 320k CBR 인코딩 프로그레스 루프
 * - 실시간 트랜스코딩 빔 파티클 & 텔레메트리 HUD
 */
export const AudioCodecTranscodeViewer: React.FC = () => {
  const [encodeProgress, setEncodeProgress] = useState<number>(0);
  const [isDone, setIsDone] = useState<boolean>(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setEncodeProgress(0);
      setIsDone(false);

      const t1 = setTimeout(() => setEncodeProgress(35), 140);
      const t2 = setTimeout(() => setEncodeProgress(72), 280);
      const t3 = setTimeout(() => {
        setEncodeProgress(100);
        setIsDone(true);
      }, 420);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    }, 4500);

    const startT1 = setTimeout(() => setEncodeProgress(40), 120);
    const startT2 = setTimeout(() => setEncodeProgress(78), 240);
    const startT3 = setTimeout(() => {
      setEncodeProgress(100);
      setIsDone(true);
    }, 380);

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
      {/* 1. 100% 자체 개발 퀀텀 DSP 오디오 코덱 트랜스코딩 동적 배경 */}
      <SnapCutAudioMotionBackground mode="codec" />

      {/* 3. 중앙 모션 스테이지: 상단 HUD와 하단 인포 드로어 사이 정중앙 안착 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <motion.div
          animate={{
            scale: isDone ? 1 : 0.97,
            borderColor: isDone ? 'rgba(255, 66, 0, 0.5)' : 'rgba(255, 255, 255, 0.12)'
          }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-[320px] rounded-xl bg-black/85 backdrop-blur-xl border p-3.5 shadow-2xl text-white"
        >
          {/* 카드 상단 */}
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${isDone ? 'bg-[#FF4200]' : 'bg-amber-400'} animate-pulse`} />
              <span className="font-mono text-[11px] font-black text-white tracking-wider">
                {isDone ? 'TRANSCODING COMPLETE' : 'ENCODING BITSTREAM...'}
              </span>
            </div>
            <span className="px-1.5 py-0.5 rounded bg-[#FF4200]/20 text-[#FF4200] border border-[#FF4200]/30 text-[9px] font-mono font-bold">
              -89% SAVED
            </span>
          </div>

          {/* 중앙 인코딩 프로그레스 게이지 */}
          <div className="my-3 space-y-1.5">
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-white/60">LIBMP3LAME 320k CBR</span>
              <span className={`font-black ${isDone ? 'text-[#FF4200]' : 'text-white'}`}>
                {encodeProgress}%
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden relative">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-purple-600 via-[#FF4200] to-amber-400 relative"
                style={{ width: `${encodeProgress}%` }}
                transition={{ ease: "easeOut" }}
              >
                <div className="absolute inset-0 bg-white/30 animate-[shimmer_1.5s_infinite]" />
              </motion.div>
            </div>
          </div>

          {/* 하단 스펙 칩 4종 */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-[10px] font-mono">
            <div className="flex items-center justify-between bg-white/5 px-2 py-1 rounded">
              <span className="text-white/50">BITRATE</span>
              <span className="text-[#FF4200] font-bold">320 kbps CBR</span>
            </div>
            <div className="flex items-center justify-between bg-white/5 px-2 py-1 rounded">
              <span className="text-white/50">ENCODER</span>
              <span className="text-white/90 font-bold">LAME v3.100</span>
            </div>
            <div className="flex items-center justify-between bg-white/5 px-2 py-1 rounded">
              <span className="text-white/50">QUALITY</span>
              <span className="text-emerald-400 font-bold">q:0 (Highest)</span>
            </div>
            <div className="flex items-center justify-between bg-white/5 px-2 py-1 rounded">
              <span className="text-white/50">TIME</span>
              <span className="text-white/90 font-bold">FFMPEG SERVER</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 4. 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-[#FF4200] animate-ping" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            AUDIO CODEC ACCELERATOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-[#FF4200] text-white font-mono text-[10px] font-black tracking-wide shadow-[0_2px_10px_rgba(255,66,0,0.4)]">
          320k CBR PRO
        </div>
      </div>
    </div>
  );
};

export default AudioCodecTranscodeViewer;
