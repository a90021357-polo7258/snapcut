// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/RefractionShadowComparisonViewer.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: DO NOT MODIFY SKELETON MANUALLY
// Injected by: nexus_lego_composer guard_backfill | Timestamp: 2026-09-16T08:46:11.166499
// ============================================================================
import React, { useState, useRef, useEffect } from 'react';

import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

/**
 * RefractionShadowComparisonViewer
 * [구간 1] 이커머스 제품·상품 누끼 인터랙티브 뷰어
 * - 스위스 인더스트리얼 테크니컬 스테이지(SnapCutImageMotionBackground: product) 기반
 * - 실물 스니커즈 제품 에셋: /assets/showcase/sneaker_product_before.jpg & /assets/showcase/sneaker_product_after.png
 * - 바닥 접촉면 앰비언트 오클루전(AO) 드롭 섀도우가 깔려 공중에 뜬 느낌 없는 완벽한 입체감
 * - 3.8초 주기, 15%~85% 부드러운 순수 자동 스윙 애니메이션
 */
export const RefractionShadowComparisonViewer: React.FC = () => {
  const [splitPos, setSplitPos] = useState<number>(55); // 0 ~ 100%
  const containerRef = useRef<HTMLDivElement>(null);

  // 부드러운 순수 자동 스윙 애니메이션 (인물·헤어 기준과 동일한 3.8초 주기, 15%~85% 스윙)
  useEffect(() => {
    let animId: number;
    let start: number | null = null;
    const duration = 3800;

    const animate = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = (timestamp - start) % duration;
      const normalized = progress / duration;
      // 15% ~ 85% 사이 부드러운 사인파 (진폭 35%)
      const pos = 50 + Math.sin(normalized * Math.PI * 2) * 35;
      setSplitPos(pos);
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#0d0e11]"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      {/* 1. 스위스 인더스트리얼 미니멀리즘 이미지 테크니컬 마스터 배경 */}
      <SnapCutImageMotionBackground mode="product" />

      {/* 2. 레이어 A (AFTER - 누끼 본 + 스튜디오 드롭 섀도우) */}
      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none p-6">
        <div className="relative w-full h-full flex items-center justify-center">
          {/* 바닥 스튜디오 드롭 섀도우 */}
          <div 
            className="absolute bottom-[16%] w-[70%] h-[24px] rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 50%, transparent 75%)',
              filter: 'blur(6px)',
              transform: 'scaleY(0.4) translateY(12px)'
            }}
          />

          {/* 누끼 투명 실물 제품 이미지 */}
          <img
            src="/assets/showcase/sneaker_product_after.png"
            alt="스니커즈 누끼 제품"
            className="w-full h-full object-contain relative z-10 filter drop-shadow-[0_15px_25px_rgba(0,0,0,0.4)]"
            loading="eager"
          />
        </div>
      </div>

      {/* 3. 레이어 B (BEFORE - 복잡한 배경의 원본 사진): clipPath로 스플릿 */}
      <div 
        className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none p-6 overflow-hidden"
        style={{
          clipPath: `inset(0 0 0 ${splitPos}%)`,
          backgroundColor: '#16181d'
        }}
      >
        <img
          src="/assets/showcase/sneaker_product_before.jpg"
          alt="원본 스니커즈 사진"
          className="w-full h-full object-contain"
          loading="eager"
        />
        {/* 원본 영역 인디케이터 */}
        <div className="absolute top-4 right-4 z-30 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono font-bold text-white/70">
          RAW STUDIO
        </div>
      </div>

      {/* 4. 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 dark:bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-[#FF4000]" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-black dark:text-white uppercase">
            COMMERCE PRODUCT AI
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-[#FF4000] text-white font-mono text-[10px] font-black tracking-wide shadow-[0_2px_10px_rgba(255,64,0,0.4)]">
          SOFT-SHADOW READY
        </div>
      </div>

    </div>
  );
};

export default RefractionShadowComparisonViewer;
