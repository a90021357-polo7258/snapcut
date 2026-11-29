// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/VideoKeyframeIndexViewer.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: DO NOT MODIFY SKELETON MANUALLY
// Injected by: Antigravity Video Precision Engine
// ============================================================================
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Scissors } from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface FrameMarker {
  id: number;
  type: 'I' | 'P' | 'B';
  pos: number;
  timestamp: string;
}

const FRAMES: FrameMarker[] = [
  { id: 1, type: 'I', pos: 8, timestamp: '00:00.000' },
  { id: 2, type: 'B', pos: 17, timestamp: '00:00.266' },
  { id: 3, type: 'P', pos: 26, timestamp: '00:00.533' },
  { id: 4, type: 'B', pos: 35, timestamp: '00:00.800' },
  { id: 5, type: 'I', pos: 46, timestamp: '00:01.066' },
  { id: 6, type: 'P', pos: 55, timestamp: '00:01.333' },
  { id: 7, type: 'B', pos: 64, timestamp: '00:01.600' },
  { id: 8, type: 'I', pos: 74, timestamp: '00:01.866' },
  { id: 9, type: 'P', pos: 83, timestamp: '00:02.133' },
  { id: 10, type: 'B', pos: 92, timestamp: '00:02.400' },
];

/**
 * VideoKeyframeIndexViewer
 * [비디오 구간 1] I-프레임 키프레임 인덱싱 & 버퍼링 인터랙티브 뷰어
 * - Zero-Overlap 원칙: 하단 영역을 100% 비워두어 인포 드로어와 절대 겹치지 않음
 * - GOP 트랙 및 키프레임 인디케이터를 상단/중앙 오버레이로 완전 융합
 */
export const VideoKeyframeIndexViewer: React.FC = () => {
  const [scanPos, setScanPos] = useState<number>(10);
  const [activeIFrame, setActiveIFrame] = useState<FrameMarker>(FRAMES[0]);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let animId: number;
    let start: number | null = null;
    const duration = isHovered ? 2200 : 3600;

    const animate = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = (timestamp - start) % duration;
      const pos = (progress / duration) * 100;
      setScanPos(pos);

      const passedIFrames = FRAMES.filter(f => f.type === 'I' && f.pos <= pos);
      if (passedIFrames.length > 0) {
        setActiveIFrame(passedIFrames[passedIFrames.length - 1]);
      } else {
        setActiveIFrame(FRAMES[0]);
      }

      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [isHovered]);

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#080a0f] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 1. SnapCut 100% 자체 제작 8K 광학 프레임 스캐너 시네마틱 배경 */}
      <SnapCutVideoMotionBackground mode="keyframe" isHovered={isHovered} />

      {/* 2. 레이저 스캐너 수직 빔 (Sweep Laser) */}
      <div
        className="absolute top-0 bottom-0 z-20 pointer-events-none transition-transform duration-75"
        style={{ left: `${scanPos}%` }}
      >
        <div className="w-[2px] h-full bg-gradient-to-b from-transparent via-[#FF4200] to-amber-300 shadow-[0_0_16px_#FF4200]" />
        <div className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-4 h-4 rounded-full bg-[#FF4200] flex items-center justify-center shadow-[0_0_12px_#FF4200]">
          <div className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
        </div>
      </div>

      {/* 4. 하단 제어 및 상태 바 (strip-metadata 표준 형태 & 간격) */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Scissors className="w-4 h-4 text-amber-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            GOP 비디오 키프레임 무재인코딩 컷팅 포인트 인덱싱 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold border border-amber-500/30">
            49 I-FRAMES
          </span>
        </div>
      </div>

      {/* 3. 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            I-FRAME PARSER ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          ACCURATE CUT SAFE
        </div>
      </div>

      {/* 4. 중앙 모션 스테이지: 상단 HUD와 하단 인포 드로어 사이(가용 영역) 수직 정중앙 안착 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col justify-center pointer-events-none space-y-3">
        {/* 키프레임 감지 상태 칩 */}
        <div className="flex items-center justify-between">
          <motion.div
            key={`iframe-status-${activeIFrame.id}`}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            className="px-3 py-1.5 rounded-xl bg-black/85 backdrop-blur-xl border border-emerald-500/40 shadow-xl flex items-center gap-2.5 text-white"
          >
            <div className="w-5 h-5 rounded-md bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center font-mono font-black text-emerald-400 text-[10px]">
              I
            </div>
            <div className="flex items-center gap-2 font-mono text-[11px]">
              <span className="font-bold text-white">KEYFRAME LOCKED</span>
              <span className="text-emerald-400 font-extrabold">{activeIFrame.timestamp}</span>
            </div>
          </motion.div>

          <span className="px-2 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-[9px] font-mono text-white/70">
            12-FRAME GOP
          </span>
        </div>

        {/* 슬림형 프레임 시퀀스 바 (하단이 아닌 상단 비디오 위에 직접 안착) */}
        <div className="h-8 w-full bg-black/70 backdrop-blur-md rounded-xl border border-white/15 relative flex items-center px-1.5 overflow-hidden shadow-lg">
          {FRAMES.map((f) => {
            const isPassed = scanPos >= f.pos;
            const isKey = f.type === 'I';
            return (
              <div
                key={`frame-${f.id}`}
                className="absolute -translate-x-1/2 flex items-center justify-center transition-all"
                style={{ left: `${f.pos}%` }}
              >
                <div
                  className={`w-4 h-5 rounded flex items-center justify-center text-[9px] font-mono font-black transition-colors ${
                    isKey
                      ? isPassed
                        ? 'bg-[#FF4200] text-white shadow-[0_0_8px_#FF4200]'
                        : 'bg-[#FF4200]/30 text-white/70 border border-[#FF4200]/50'
                      : isPassed
                      ? 'bg-white/35 text-white'
                      : 'bg-white/10 text-white/30'
                  }`}
                >
                  {f.type}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 하단 영역: 100% 빈 공간 보장 (하단 인포 드로어 단독 렌더링 영역) */}
    </div>
  );
};

export default VideoKeyframeIndexViewer;
