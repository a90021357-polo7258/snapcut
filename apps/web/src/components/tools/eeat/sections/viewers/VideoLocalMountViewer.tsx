// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/VideoLocalMountViewer.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: DO NOT MODIFY SKELETON MANUALLY
// Injected by: Antigravity Video Precision Engine
// ============================================================================
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Film } from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

/**
 * VideoLocalMountViewer
 * [비디오 구간 0] 로컬 비디오 즉시 마운트 (Privacy-First & 0.05s 메모리 버퍼)
 * - 4K 비디오 백그라운드 재생 루프
 * - 메모리 마운트 청크 게이지 0 -> 100% 고속 채움
 * - Privacy-First 및 로컬 RAM 가상화 텔레메트리 HUD
 */
export const VideoLocalMountViewer: React.FC = () => {
  const [mountProgress, setMountProgress] = useState<number>(0);
  const [isMounted, setIsMounted] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // 0.05s 고속 마운트 시뮬레이션 루프
    const interval = setInterval(() => {
      setMountProgress(0);
      setIsMounted(false);

      const t1 = setTimeout(() => setMountProgress(38), 120);
      const t2 = setTimeout(() => setMountProgress(76), 260);
      const t3 = setTimeout(() => {
        setMountProgress(100);
        setIsMounted(true);
      }, 420);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    }, 4500);

    // 최초 1회 즉시 실행
    const startT1 = setTimeout(() => setMountProgress(45), 100);
    const startT2 = setTimeout(() => setMountProgress(85), 240);
    const startT3 = setTimeout(() => {
      setMountProgress(100);
      setIsMounted(true);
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
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#090b10] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
      onMouseEnter={() => {
        setIsHovered(true);
        if (videoRef.current) {
          videoRef.current.playbackRate = 1.25;
        }
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        if (videoRef.current) {
          videoRef.current.playbackRate = 1.0;
        }
      }}
    >
      {/* 1. SnapCut 100% 자체 제작 4K 시네마틱 동적 마스터 배경 (Ken Burns + 60fps GPU 캔버스) */}
      <SnapCutVideoMotionBackground mode="mount" isHovered={isHovered} />

      {/* 2. 가상 메모리 버퍼 그리드 오버레이 */}
      <div 
        className="absolute inset-0 z-10 pointer-events-none opacity-25"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 66, 0, 0.15) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 66, 0, 0.15) 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px'
        }}
      />

      {/* 3. 중앙 모션 스테이지: 상단 HUD와 하단 인포 드로어 사이(가용 영역) 수직 정중앙 안착 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <motion.div
          animate={{
            scale: isMounted ? 1 : 0.96,
            borderColor: isMounted ? 'rgba(255, 66, 0, 0.45)' : 'rgba(255, 255, 255, 0.12)'
          }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-[320px] rounded-xl bg-black/85 backdrop-blur-xl border p-3 shadow-2xl text-white"
        >
          {/* 카드 상단: 파일명 및 규격 */}
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#FF4200] animate-pulse" />
              <span className="font-mono text-[11px] font-black text-white tracking-wider">
                RAW_CINEMATIC_4K.MP4
              </span>
            </div>
            <span className="px-1.5 py-0.5 rounded bg-white/10 text-[9px] font-mono text-white/70">
              3.42 GB
            </span>
          </div>

          {/* 중앙 마운트 프로그레스 게이지 */}
          <div className="my-3 space-y-1.5">
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-white/60">RAM CHUNK ALLOCATION</span>
              <span className={`font-black ${isMounted ? 'text-[#FF4200]' : 'text-white'}`}>
                {mountProgress}%
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden relative">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-orange-600 via-[#FF4200] to-amber-400 relative"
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
              <span className="text-white/50">RES</span>
              <span className="text-white/90 font-bold">3840×2160</span>
            </div>
            <div className="flex items-center justify-between bg-white/5 px-2 py-1 rounded">
              <span className="text-white/50">FPS</span>
              <span className="text-white/90 font-bold">59.94 fps</span>
            </div>
            <div className="flex items-center justify-between bg-white/5 px-2 py-1 rounded">
              <span className="text-white/50">RETENTION</span>
              <span className="text-emerald-400 font-bold">No Permanent Storage (HTTPS)</span>
            </div>
            <div className="flex items-center justify-between bg-white/5 px-2 py-1 rounded">
              <span className="text-white/50">LATENCY</span>
              <span className="text-[#FF4200] font-bold">0.05s Mount</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 4. 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-[#FF4200] animate-ping" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            WEBDISK MEMORY MAPPER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-[#FF4200] text-white font-mono text-[10px] font-black tracking-wide shadow-[0_2px_10px_rgba(255,66,0,0.5)]">
          HTTPS · 1H DELETE
        </div>
      </div>
      {/* 4. 하단 제어 및 상태 바 (strip-metadata 표준 형태 & 간격) */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Film className="w-4 h-4 text-amber-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            원본 비디오 스트림 로드 및 메타데이터 인덱싱 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold border border-amber-500/30">
            STREAM MOUNTED
          </span>
        </div>
      </div>
    </div>
  );
};

export default VideoLocalMountViewer;
