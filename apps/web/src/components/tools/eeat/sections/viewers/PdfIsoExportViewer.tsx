// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/PdfIsoExportViewer.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: DO NOT MODIFY SKELETON MANUALLY
// Injected by: Antigravity PDF Precision Engine
// ============================================================================
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * PdfIsoExportViewer
 * [PDF 구간 4] ISO 19005-1 (PDF/A) 공공기관 제출 표준 벡터 사출 & 영구 보존
 * - 폰트 100% 임베딩 및 디바이스 독립적 컬러 프로파일 (ICC Profile)
 * - 관공서/법원/세무서 전자문서 제출 규격 즉시 만족
 * - 즉각 브라우저 인메모리 다운로드 0.05s 시뮬레이션
 */
export const PdfIsoExportViewer: React.FC = () => {
  const [isReady, setIsReady] = useState<boolean>(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsReady(false);
      const timer = setTimeout(() => setIsReady(true), 500);
      return () => clearTimeout(timer);
    }, 4000);

    const initialTimer = setTimeout(() => setIsReady(true), 400);

    return () => {
      clearInterval(interval);
      clearTimeout(initialTimer);
    };
  }, []);

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#08090f] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      {/* 1. 100% 자체 개발 ISO 19005-1 공공문서 보존 표준 동적 배경 */}
      <SnapCutPdfMotionBackground mode="export" />

      {/* 2. 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ISO 19005-1 PDF/A
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          FONTS EMBEDDED ✓
        </div>
      </div>

      {/* 3. 중앙 모션 스테이지: 상단 HUD와 하단 인포 드로어 사이 정중앙 안착 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <motion.div
          animate={{
            scale: isReady ? 1 : 0.97,
            borderColor: isReady ? 'rgba(245, 158, 11, 0.55)' : 'rgba(255, 255, 255, 0.12)',
          }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-[320px] rounded-xl bg-black/85 backdrop-blur-xl border p-3.5 shadow-2xl text-white"
        >
          {/* 카드 상단 */}
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span className="font-mono text-[11px] font-black text-white tracking-wider">
                CERTIFIED ARCHIVE
              </span>
            </div>
            <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[9px] font-mono font-bold">
              VERIFIED ✓
            </span>
          </div>

          {/* 중앙 파일 스펙 박스 */}
          <div className="my-3 p-2.5 rounded-lg bg-white/5 border border-white/10 flex items-center justify-between">
            <div className="space-y-0.5 font-mono text-[10px]">
              <span className="text-white/60 block">Format standard</span>
              <span className="font-bold text-amber-400">PDF/A-1b Compliant</span>
              <span className="text-[9px] text-white/40 block">sRGB ICC Profile Embedded</span>
            </div>
            <div className="px-2 py-1 rounded bg-amber-500/20 border border-amber-500/40 text-amber-300 font-mono text-[10px] font-black">
              EXPORT READY
            </div>
          </div>

          {/* 하단 관공서 표준 지표 */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 font-mono text-[10px]">
            <div>
              <span className="text-white/50 block">Target Authority</span>
              <span className="font-bold text-white/90">법원·관공서 규격</span>
            </div>
            <div className="text-right">
              <span className="text-white/50 block">Retention Policy</span>
              <span className="font-bold text-emerald-400">Auto-Deleted (~1h)</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
