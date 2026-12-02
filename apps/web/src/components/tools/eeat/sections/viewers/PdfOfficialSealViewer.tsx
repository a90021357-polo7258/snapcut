// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/PdfOfficialSealViewer.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: DO NOT MODIFY SKELETON MANUALLY
// Injected by: Antigravity PDF Precision Engine
// ============================================================================
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * PdfOfficialSealViewer
 * [PDF 구간 2] 300 DPI 법적 효력 공인 서명 & 붉은 인감 직인 락온 (Official Seal & Sign)
 * - 종이 배경 100% 투명화 붉은 인감 도장 락온 애니메이션
 * - 마우스/스타일러스 펜 필압 감도 서명 오버레이
 * - 위변조 방지 SHA-256 전자서명 암호화 결속 HUD
 */
export const PdfOfficialSealViewer: React.FC = () => {
  const [isStamped, setIsStamped] = useState<boolean>(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsStamped(false);
      const timer = setTimeout(() => setIsStamped(true), 600);
      return () => clearTimeout(timer);
    }, 4200);

    const initialTimer = setTimeout(() => setIsStamped(true), 500);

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
      {/* 1. 100% 자체 개발 300 DPI 붉은 인감 도장 계약서 동적 배경 */}
      <SnapCutPdfMotionBackground mode="seal" />

      {/* 2. 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            300 DPI OFFICIAL SEAL
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-red-500/20 text-red-300 border border-red-500/40 font-mono text-[10px] font-black tracking-wide">
          LEGAL BINDING ✓
        </div>
      </div>

      {/* 3. 중앙 모션 스테이지: 상단 HUD와 하단 인포 드로어 사이 정중앙 안착 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <motion.div
          animate={{
            scale: isStamped ? 1 : 0.97,
            borderColor: isStamped ? 'rgba(239, 68, 68, 0.55)' : 'rgba(255, 255, 255, 0.12)',
          }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-[320px] rounded-xl bg-black/85 backdrop-blur-xl border p-3.5 shadow-2xl text-white"
        >
          {/* 카드 상단 */}
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="font-mono text-[11px] font-black text-white tracking-wider">
                SIGNATURE STAMP ENGINE
              </span>
            </div>
            <span className="px-1.5 py-0.5 rounded bg-red-500/20 text-red-300 border border-red-500/30 text-[9px] font-mono font-bold">
              300 DPI ALPHA
            </span>
          </div>

          {/* 중앙 인감 도장 락온 애니메이션 박스 */}
          <div className="my-3 p-3 rounded-lg bg-white/5 border border-white/10 flex items-center justify-between">
            <div className="space-y-0.5 font-mono text-[10px]">
              <span className="text-white/60 block">Status</span>
              <span className="font-bold text-red-400">
                {isStamped ? '날인 완료 (SEALED)' : '위치 스냅 대기...'}
              </span>
              <span className="text-[9px] text-white/40 block">SHA-256 Cryptographic Hash</span>
            </div>

            {/* 도장 도장 그래픽 */}
            <motion.div
              animate={{
                scale: isStamped ? [1.4, 1] : 0.8,
                opacity: isStamped ? 1 : 0.3,
                rotate: isStamped ? 0 : -15,
              }}
              transition={{ type: 'spring', stiffness: 420, damping: 22 }}
              className="w-12 h-12 rounded-full border-2 border-red-500/80 bg-red-500/15 flex flex-col items-center justify-center text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.4)]"
            >
              <span className="text-[8px] font-black tracking-widest uppercase">인감</span>
              <span className="text-[7px] font-mono">SEAL</span>
            </motion.div>
          </div>

          {/* 하단 계약서 메타데이터 */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 font-mono text-[10px]">
            <div>
              <span className="text-white/50 block">Paper Alpha</span>
              <span className="font-bold text-white/90">0.0% Transparency</span>
            </div>
            <div className="text-right">
              <span className="text-white/50 block">Audit Proof</span>
              <span className="font-bold text-emerald-400">Immutable</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
