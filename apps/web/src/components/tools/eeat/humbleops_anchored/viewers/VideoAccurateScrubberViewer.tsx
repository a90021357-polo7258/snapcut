// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/VideoAccurateScrubberViewer.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: DO NOT MODIFY SKELETON MANUALLY
// Injected by: Antigravity Video Precision Engine
// ============================================================================
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

/**
 * VideoAccurateScrubberViewer
 * [비디오 구간 2] 밀리초 단위 실시간 타임라인 스크러버 뷰어
 * - Zero-Overlap: 하단 모달을 완전히 제거하고, 비디오 중앙 오버레이로 HUD 통합
 * - 0.01s 밀리초 타임코드 실시간 틱
 * - 슬림 타임라인 트랙 & 인/아웃 마커 스냅 모션
 */
export const VideoAccurateScrubberViewer: React.FC = () => {
  const [playheadPos, setPlayheadPos] = useState<number>(25);
  const [currentTimeCode, setCurrentTimeCode] = useState<string>('00:05.420');
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const IN_POS = 18;
  const OUT_POS = 82;

  useEffect(() => {
    let animId: number;
    let start: number | null = null;
    const duration = isHovered ? 2400 : 3400;

    const animate = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = (timestamp - start) % duration;
      const normalized = progress / duration;

      let pos: number;
      if (normalized < 0.5) {
        pos = IN_POS + (normalized * 2) * (OUT_POS - IN_POS);
      } else {
        pos = OUT_POS - ((normalized - 0.5) * 2) * (OUT_POS - IN_POS);
      }
      setPlayheadPos(pos);

      const totalSec = 3.24 + (pos / 100) * 15;
      const min = Math.floor(totalSec / 60);
      const sec = Math.floor(totalSec % 60);
      const ms = Math.floor((totalSec % 1) * 1000);
      setCurrentTimeCode(
        `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}.${String(ms).padStart(3, '0')}`
      );

      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [isHovered]);

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 1. SnapCut 100% 자체 제작 정밀 조그셔틀 콘솔 시네마틱 배경 */}
      <SnapCutVideoMotionBackground mode="scrubber" isHovered={isHovered} />

      {/* 2. 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            MILLISECOND SCRUBBER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          0.01s PRECISION
        </div>
      </div>

      {/* 3. 중앙 모션 스테이지: 상단 HUD와 하단 인포 드로어 사이(파란색 영역) 수직 정중앙 안착 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col justify-center pointer-events-none space-y-3.5">
        {/* 타임코드 & 듀레이션 배지 */}
        <div className="flex items-center justify-between">
          <div className="px-3.5 py-1.5 rounded-xl bg-black/85 backdrop-blur-xl border border-rose-500/30 shadow-xl flex items-center gap-2.5 text-white">
            <div className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
            <div>
              <span className="text-[8px] font-mono text-white/50 block leading-none mb-0.5">CURRENT TIMECODE</span>
              <span className="font-mono text-base font-black text-rose-400 tracking-wider">
                {currentTimeCode}
              </span>
            </div>
          </div>

          <div className="px-3 py-1.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-right">
            <span className="text-[8px] font-mono text-white/50 block leading-none mb-0.5">CLIP DURATION</span>
            <span className="font-mono text-[11px] font-bold text-white tracking-wide">
              00:11.620 <span className="text-[#FF4200]">(348f)</span>
            </span>
          </div>
        </div>

        {/* 비디오 중앙 슬림 타임라인 바 */}
        <div className="space-y-1.5">
          <div className="h-7 w-full bg-black/75 backdrop-blur-md rounded-xl border border-white/15 relative overflow-hidden flex items-center px-1 shadow-xl">
            {/* 선택 구간 하이라이트 */}
            <div
              className="absolute top-0 bottom-0 bg-[#FF4200]/30 border-y border-[#FF4200]/60"
              style={{ left: `${IN_POS}%`, width: `${OUT_POS - IN_POS}%` }}
            />

            {/* IN 마커 */}
            <div
              className="absolute top-0 bottom-0 w-2.5 -translate-x-full bg-[#FF4200] rounded-l flex items-center justify-center shadow-md"
              style={{ left: `${IN_POS}%` }}
            >
              <span className="text-[7px] font-mono font-black text-white -rotate-90">IN</span>
            </div>

            {/* OUT 마커 */}
            <div
              className="absolute top-0 bottom-0 w-2.5 bg-[#FF4200] rounded-r flex items-center justify-center shadow-md"
              style={{ left: `${OUT_POS}%` }}
            >
              <span className="text-[7px] font-mono font-black text-white -rotate-90">OUT</span>
            </div>

            {/* 플레이헤드 */}
            <div
              className="absolute top-0 bottom-0 z-30 pointer-events-none -translate-x-1/2 flex flex-col items-center"
              style={{ left: `${playheadPos}%` }}
            >
              <div className="w-2.5 h-1.5 bg-white rounded-b shadow-[0_0_6px_white]" />
              <div className="w-[1.5px] h-full bg-white shadow-[0_0_8px_white]" />
            </div>
          </div>

          {/* 힌트 태그 */}
          <div className="flex items-center justify-between text-[8px] font-mono text-white/50 px-1">
            <span>IN: 00:03.24</span>
            <span className="text-emerald-400 font-bold">FRAME-ACCURATE SNAP</span>
            <span>OUT: 00:14.86</span>
          </div>
        </div>
      </div>

      {/* 하단 영역: 100% 빈 공간 보장 (하단 인포 드로어 단독 렌더링 영역) */}
      {/* 4. 하단 제어 및 상태 바 (strip-metadata 표준 형태 & 간격) */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-amber-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            0.01초 단위 밀리초 타임라인 룰러 및 듀얼 In/Out 핸들 락온
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold border border-amber-500/30">
            FRAME-ACCURATE
          </span>
        </div>
      </div>
    </div>
  );
};

export default VideoAccurateScrubberViewer;
