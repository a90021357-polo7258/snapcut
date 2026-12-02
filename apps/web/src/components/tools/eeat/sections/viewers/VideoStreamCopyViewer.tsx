// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/VideoStreamCopyViewer.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: DO NOT MODIFY SKELETON MANUALLY
// Injected by: Antigravity Video Precision Engine
// ============================================================================
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

/**
 * VideoStreamCopyViewer
 * [비디오 구간 3] 스트림 무재인코딩 분할 (Stream Copy) 인터랙티브 뷰어
 * - Zero-Overlap: 하단 모달을 완전히 제거하고, 상단-중앙 파이프라인 캔버스에 집중
 * - 0.18s 고속 비트스트림 바이패스 빔 모션
 * - 100% 무손실 (Zero Transcode) 텔레메트리
 */
export const VideoStreamCopyViewer: React.FC = () => {
  const [streamProgress, setStreamProgress] = useState<number>(0);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  useEffect(() => {
    const cycle = () => {
      setStreamProgress(0);
      setIsCopied(false);

      const t1 = setTimeout(() => setStreamProgress(65), 100);
      const t2 = setTimeout(() => {
        setStreamProgress(100);
        setIsCopied(true);
      }, 220);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    };

    cycle();
    const interval = setInterval(cycle, 4200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#06080d] group p-5"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      {/* 1. 100% 자체 개발 시네마틱 스트림 바이패스 동적 배경 */}
      <SnapCutVideoMotionBackground mode="stream" />

      {/* 2. 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            BITSTREAM COPY ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          STREAM-COPY
        </div>
      </div>

      {/* 3. 중앙 모션 스테이지: 상단 HUD와 하단 인포 드로어 사이(가용 영역) 수직 정중앙 안착 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col justify-center pointer-events-none space-y-3">
        {/* 상태 헤더 */}
        <div className="p-3.5 rounded-2xl bg-black/80 backdrop-blur-xl border border-blue-500/30 text-white shadow-xl">
          <div className="flex items-center justify-between text-[11px] font-mono mb-2">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
              <span className="text-white font-black tracking-wide">DIRECT PACKET BYPASS</span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 text-[10px] font-black border border-blue-500/30">
              DIRECT STREAM COPY
            </span>
          </div>

          {/* 고속 비트스트림 게이지 */}
          <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden relative mb-2.5">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-blue-600 via-cyan-400 to-emerald-400 relative"
              style={{ width: `${streamProgress}%` }}
            >
              <div className="absolute inset-0 bg-white/40 animate-[shimmer_1s_infinite]" />
            </motion.div>
          </div>

          {/* 3열 스펙 칩 */}
          <div className="grid grid-cols-3 gap-2 text-center text-[9px] font-mono">
            <div className="bg-white/5 py-1.5 px-1 rounded-lg border border-white/5">
              <span className="text-white/50 block text-[8px]">RE-ENCODE</span>
              <span className="text-emerald-400 font-black">0 SEC</span>
            </div>
            <div className="bg-white/5 py-1.5 px-1 rounded-lg border border-white/5">
              <span className="text-white/50 block text-[8px]">STREAM COPY</span>
              <span className="text-blue-400 font-black">100.0%</span>
            </div>
            <div className="bg-white/5 py-1.5 px-1 rounded-lg border border-white/5">
              <span className="text-white/50 block text-[8px]">AUDIO SYNC</span>
              <span className="text-cyan-400 font-black">LOCKED</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 영역: 100% 빈 공간 보장 (하단 인포 드로어 단독 렌더링 영역) */}
      {/* 4. 하단 제어 및 상태 바 (strip-metadata 표준 형태 & 간격) */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-amber-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            재인코딩을 생략하는 원본 스트림 직접 복사 처리
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold border border-amber-500/30">
            STREAM COPY
          </span>
        </div>
      </div>
    </div>
  );
};

export default VideoStreamCopyViewer;
