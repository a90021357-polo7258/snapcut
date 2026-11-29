// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/AudioMetadataExportViewer.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: DO NOT MODIFY SKELETON MANUALLY
// Injected by: Antigravity Audio Precision Engine
// ============================================================================
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SnapCutAudioMotionBackground } from './SnapCutAudioMotionBackground';

/**
 * AudioMetadataExportViewer
 * [오디오 구간 4] ID3v2 메타데이터 보존 초고속 저장
 * - ID3v2.4 메타데이터 & 앨범 아트 100% 보존 패킹
 * - 즉각 브라우저 인메모리 다운로드 0.05s 시뮬레이션
 * - 사운드클라우드/스포티파이/애플뮤직 규격 텔레메트리 HUD
 */
export const AudioMetadataExportViewer: React.FC = () => {
  const [isExported, setIsExported] = useState<boolean>(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsExported(false);
      const timer = setTimeout(() => setIsExported(true), 500);
      return () => clearTimeout(timer);
    }, 3800);

    const initialTimer = setTimeout(() => setIsExported(true), 400);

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
      {/* 1. 100% 자체 개발 골든 마스터 릴테이프 & 무손실 패키징 동적 배경 */}
      <SnapCutAudioMotionBackground mode="export" />

      {/* 2. 중앙 모션 스테이지: 상단 HUD와 하단 인포 드로어 사이 정중앙 안착 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <motion.div
          animate={{
            scale: isExported ? 1 : 0.97,
            borderColor: isExported ? 'rgba(255, 66, 0, 0.5)' : 'rgba(255, 255, 255, 0.12)'
          }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-[320px] rounded-xl bg-black/85 backdrop-blur-xl border p-3.5 shadow-2xl text-white"
        >
          {/* 카드 상단 */}
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#FF4200] animate-pulse" />
              <span className="font-mono text-[11px] font-black text-white tracking-wider">
                ID3v2.4 PACKAGER
              </span>
            </div>
            <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[9px] font-mono font-bold">
              READY TO SAVE ✓
            </span>
          </div>

          {/* 중앙 메타데이터 카드 */}
          <div className="my-3 space-y-2">
            <div className="flex items-center gap-3 bg-white/5 p-2 rounded-lg border border-white/10">
              <div className="w-9 h-9 rounded bg-gradient-to-br from-purple-600 to-[#FF4200] flex items-center justify-center text-white font-bold text-xs shadow-md">
                ART
              </div>
              <div className="font-mono text-[10px] overflow-hidden">
                <div className="font-bold text-white truncate">Studio Track (Remastered)</div>
                <div className="text-white/60 truncate">Artist • Hi-Fi Album • 2026</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono px-1">
              <span className="text-white/60">TAGS PRESERVED</span>
              <span className="text-emerald-400 font-bold">Cover Art, Title, ISRC Preserved</span>
            </div>
          </div>

          {/* 하단 스펙 칩 4종 */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-[10px] font-mono">
            <div className="flex items-center justify-between bg-white/5 px-2 py-1 rounded">
              <span className="text-white/50">FORMAT</span>
              <span className="text-[#FF4200] font-bold">MP3 320k / FLAC</span>
            </div>
            <div className="flex items-center justify-between bg-white/5 px-2 py-1 rounded">
              <span className="text-white/50">DOWNLOAD</span>
              <span className="text-white/90 font-bold">0.05s Instant</span>
            </div>
            <div className="flex items-center justify-between bg-white/5 px-2 py-1 rounded">
              <span className="text-white/50">PLATFORM</span>
              <span className="text-emerald-400 font-bold">Apple / Spotify</span>
            </div>
            <div className="flex items-center justify-between bg-white/5 px-2 py-1 rounded">
              <span className="text-white/50">WATERMARK</span>
              <span className="text-white/90 font-bold">Clean Tag Output</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 3. 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-[#FF4200] animate-ping" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            DIRECT EXPORT HUB
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-[#FF4200] text-white font-mono text-[10px] font-black tracking-wide shadow-[0_2px_10px_rgba(255,66,0,0.4)]">
          ID3 EMBEDDED
        </div>
      </div>
    </div>
  );
};

export default AudioMetadataExportViewer;
