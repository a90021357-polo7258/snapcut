// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/PdfAirgapSandboxViewer.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: DO NOT MODIFY SKELETON MANUALLY
// Injected by: Antigravity PDF Precision Engine
// ============================================================================
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * PdfAirgapSandboxViewer
 * [PDF 구간 0] 보안 격리 로컬 샌드박스 격리 마운트 (Privacy-First & 0.04s 메모리 로드)
 * - 외부 서버 네트워크 1바이트 유출 차단 (원본 비보관 Egress)
 * - 브라우저 격리 샌드박스 보안 할당 게이지 0% -> 100%
 * - PDF.js 네이티브 렌더링 파이프라인 텔레메트리 HUD
 */
export const PdfAirgapSandboxViewer: React.FC = () => {
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [isIsolated, setIsIsolated] = useState<boolean>(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setLoadProgress(0);
      setIsIsolated(false);

      const t1 = setTimeout(() => setLoadProgress(45), 100);
      const t2 = setTimeout(() => setLoadProgress(85), 220);
      const t3 = setTimeout(() => {
        setLoadProgress(100);
        setIsIsolated(true);
      }, 340);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    }, 4200);

    const startT1 = setTimeout(() => setLoadProgress(50), 90);
    const startT2 = setTimeout(() => setLoadProgress(90), 200);
    const startT3 = setTimeout(() => {
      setLoadProgress(100);
      setIsIsolated(true);
    }, 320);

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
      {/* 1. 100% 자체 개발 보안 격리 보안 샌드박스 동적 배경 */}
      <SnapCutPdfMotionBackground mode="sandbox" />

      {/* 2. 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            HTTPS AUTO-DELETE POLICY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          HTTPS · ~1H AUTO-DELETE ✓
        </div>
      </div>

      {/* 3. 중앙 모션 스테이지: 상단 HUD와 하단 인포 드로어 사이 정중앙 안착 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <motion.div
          animate={{
            scale: isIsolated ? 1 : 0.97,
            borderColor: isIsolated ? 'rgba(6, 182, 212, 0.5)' : 'rgba(255, 255, 255, 0.12)',
          }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-[320px] rounded-xl bg-black/85 backdrop-blur-xl border p-3.5 shadow-2xl text-white"
        >
          {/* 카드 상단 */}
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="font-mono text-[11px] font-black text-white tracking-wider">
                DOCUMENT VAULT
              </span>
            </div>
            <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[9px] font-mono font-bold">
              RAM ISOLATED
            </span>
          </div>

          {/* 중앙 문서 프로그레스 바 */}
          <div className="my-3 space-y-1.5">
            <div className="flex items-center justify-between font-mono text-[11px] text-white/80">
              <span className="text-white/60">Memory Pipeline</span>
              <span className="font-bold text-cyan-400">{loadProgress}%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-500 to-blue-400"
                style={{ width: `${loadProgress}%` }}
                transition={{ duration: 0.2 }}
              />
            </div>
          </div>

          {/* 하단 보안 지표 */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 font-mono text-[10px]">
            <div>
              <span className="text-white/50 block">Transfer Policy</span>
              <span className="font-bold text-emerald-400">No Permanent Storage</span>
            </div>
            <div className="text-right">
              <span className="text-white/50 block">Render Mode</span>
              <span className="font-bold text-cyan-300">Native PDF.js</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
