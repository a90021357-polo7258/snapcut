// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/VideoInstantExportViewer.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: DO NOT MODIFY SKELETON MANUALLY
// Injected by: Antigravity Video Precision Engine
// ============================================================================
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

/**
 * VideoInstantExportViewer
 * [비디오 구간 4] MP4 / WebM 고속 내보내기 & 파이프라인 인터랙티브 뷰어
 * - 완성된 4K 클립 컨테이너 패키징
 * - SNS 멀티 프리셋 (Shorts 9:16 / YouTube 16:9 / Reels) 즉시 적용
 * - 0.12s 원클릭 로컬 다이렉트 저장 쾌감 모션
 */
export const VideoInstantExportViewer: React.FC = () => {
  const [downloadProgress, setDownloadProgress] = useState<number>(0);
  const [isDone, setIsDone] = useState<boolean>(false);
  const [activePreset, setActivePreset] = useState<'shorts' | 'wide' | 'square'>('shorts');

  useEffect(() => {
    const cycle = () => {
      setDownloadProgress(0);
      setIsDone(false);

      const t1 = setTimeout(() => setDownloadProgress(45), 100);
      const t2 = setTimeout(() => setDownloadProgress(90), 220);
      const t3 = setTimeout(() => {
        setDownloadProgress(100);
        setIsDone(true);
      }, 350);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    };

    cycle();
    const interval = setInterval(cycle, 4800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090f] group pt-14 pb-[88px] px-5 flex flex-col justify-between"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      {/* 1. 100% 자체 개발 시네마틱 컨테이너 렌더러 동적 배경 */}
      <SnapCutVideoMotionBackground mode="export" />

      {/* 2. 중앙 모션 스테이지: 상단 HUD와 하단 인포 드로어 사이(가용 영역) 수직 정중앙 안착 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <motion.div
          animate={{
            scale: isDone ? 1 : 0.97,
            borderColor: isDone ? 'rgba(245, 158, 11, 0.5)' : 'rgba(255, 255, 255, 0.12)'
          }}
          className="w-full max-w-[340px] p-3.5 rounded-xl bg-black/85 backdrop-blur-xl border shadow-2xl text-white"
        >
          {/* 카드 헤더 */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
              <span className="font-mono text-xs font-black text-white">
                EXPORT CONTAINER (MP4)
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 text-[10px] font-mono font-bold border border-amber-500/30">
              H.264 / AAC
            </span>
          </div>

          {/* 프리셋 선택 칩 3종 */}
          <div className="grid grid-cols-3 gap-2 my-3">
            {[
              { id: 'shorts', label: '9:16 Shorts', desc: '1080×1920' },
              { id: 'wide', label: '16:9 4K', desc: '3840×2160' },
              { id: 'square', label: '1:1 Feed', desc: '1080×1080' },
            ].map((p) => {
              const isSelected = activePreset === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setActivePreset(p.id as any)}
                  className={`p-2 rounded-xl text-left transition-all border ${
                    isSelected
                      ? 'bg-amber-500/20 border-amber-400/50 text-white shadow-[0_0_12px_rgba(245,158,11,0.2)]'
                      : 'bg-white/5 border-white/10 text-white/50 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono font-bold">
                    <span>{p.label}</span>
                    {isSelected && <span className="text-amber-400 text-[9px]">✓</span>}
                  </div>
                  <span className="text-[9px] text-white/40 block mt-0.5">{p.desc}</span>
                </button>
              );
            })}
          </div>

          {/* 다운로드 프로그레스 바 */}
          <div className="space-y-1.5 my-2">
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-white/60">DIRECT DISK WRITE SPEED</span>
              <span className="text-amber-400 font-bold">{downloadProgress}% · 840 MB/s</span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden relative">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-emerald-400 relative"
                style={{ width: `${downloadProgress}%` }}
              >
                <div className="absolute inset-0 bg-white/40 animate-[shimmer_1s_infinite]" />
              </motion.div>
            </div>
          </div>

          {/* 완료 상태 토스트 */}
          {isDone && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 p-2 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-between text-[10px] font-mono font-bold"
            >
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                READY FOR DOWNLOAD
              </span>
              <span>EXPORT READY</span>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* 4. 하단 제어 및 상태 바 (strip-metadata 표준 형태 & 간격) */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Download className="w-4 h-4 text-amber-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            서버 FFmpeg 렌더 및 숏폼 MP4 다운로드 준비 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold border border-amber-500/30">
            READY TO EXPORT
          </span>
        </div>
      </div>

      {/* 3. 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            DIRECT EXPORT PIPELINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          1-CLICK INSTANT SAVE
        </div>
      </div>
    </div>
  );
};

export default VideoInstantExportViewer;
