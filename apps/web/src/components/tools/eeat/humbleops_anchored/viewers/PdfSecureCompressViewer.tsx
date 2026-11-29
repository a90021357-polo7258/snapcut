// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/PdfSecureCompressViewer.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: DO NOT MODIFY SKELETON MANUALLY
// Injected by: Antigravity PDF Precision Engine
// ============================================================================
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * PdfSecureCompressViewer
 * [PDF 구간 3] 군사급 256-bit AES 암호화 & 초고속 무손실 압축/선형화 (Fast Web View)
 * - 48.6 MB ➔ 4.2 MB (-91.3%) 시각 무손실 압축 게이지
 * - 바이트 레인지(Byte-Range) 웹 스트리밍 선형화
 * - 군사급 256-bit AES 키 락온 텔레메트리 HUD
 */
export const PdfSecureCompressViewer: React.FC = () => {
  const [compressProgress, setCompressProgress] = useState<number>(0);
  const [isCompressed, setIsCompressed] = useState<boolean>(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCompressProgress(0);
      setIsCompressed(false);

      const t1 = setTimeout(() => setCompressProgress(40), 120);
      const t2 = setTimeout(() => setCompressProgress(80), 240);
      const t3 = setTimeout(() => {
        setCompressProgress(100);
        setIsCompressed(true);
      }, 380);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    }, 4500);

    const startT1 = setTimeout(() => setCompressProgress(45), 100);
    const startT2 = setTimeout(() => setCompressProgress(85), 220);
    const startT3 = setTimeout(() => {
      setCompressProgress(100);
      setIsCompressed(true);
    }, 360);

    return () => {
      clearInterval(interval);
      clearTimeout(startT1);
      clearTimeout(startT2);
      clearTimeout(startT3);
    };
  }, []);

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#06080e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      {/* 1. 100% 자체 개발 암호화 압축 & 선형화 볼트 동적 배경 */}
      <SnapCutPdfMotionBackground mode="compress" />

      {/* 2. 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            COMPRESS & LINEARIZE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          -91.3% SHRINK ✓
        </div>
      </div>

      {/* 3. 중앙 모션 스테이지: 상단 HUD와 하단 인포 드로어 사이 정중앙 안착 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <motion.div
          animate={{
            scale: isCompressed ? 1 : 0.97,
            borderColor: isCompressed ? 'rgba(16, 185, 129, 0.55)' : 'rgba(255, 255, 255, 0.12)',
          }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-[320px] rounded-xl bg-black/85 backdrop-blur-xl border p-3.5 shadow-2xl text-white"
        >
          {/* 카드 상단 */}
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-[11px] font-black text-white tracking-wider">
                STREAM OPTIMIZER
              </span>
            </div>
            <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[9px] font-mono font-bold">
              AES-256 VAULT
            </span>
          </div>

          {/* 중앙 압축률 게이지 */}
          <div className="my-3 space-y-2">
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="text-white/60">48.6 MB RAW</span>
              <span className="text-emerald-400 font-bold">➔ 4.2 MB (-91.3%)</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-400"
                style={{ width: `${compressProgress}%` }}
                transition={{ duration: 0.2 }}
              />
            </div>
          </div>

          {/* 하단 선형화 지표 */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 font-mono text-[10px]">
            <div>
              <span className="text-white/50 block">Fast Web View</span>
              <span className="font-bold text-emerald-400">Byte-Range Ready</span>
            </div>
            <div className="text-right">
              <span className="text-white/50 block">Vector Integrity</span>
              <span className="font-bold text-white/90">Crisp Text</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
