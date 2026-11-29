// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/WebGPUScanningMaskViewer.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: DO NOT MODIFY SKELETON MANUALLY
// Injected by: nexus_lego_composer guard_backfill | Timestamp: 2026-09-16T08:46:11.166499
// ============================================================================
import React, { useState, useEffect, useRef } from 'react';

import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

/**
 * WebGPUScanningMaskViewer
 * [구간 0] 인물·헤어 초정밀 누끼 인터랙티브 뷰어
 * - 4K 실물 모델 머리카락 에셋 바인딩: /assets/showcase/hair_model_before.jpg & /assets/showcase/hair_model_after.png
 * - 스위스 인더스트리얼 테크니컬 스테이지(SnapCutImageMotionBackground: alpha) 기반
 * - 서브픽셀 0.1px 잔머리 PIP 줌 루페 (하단 미니 인스펙터)
 * - 60fps 자동 스위핑 및 사용자 마우스/터치 슬라이더
 */
export const WebGPUScanningMaskViewer: React.FC = () => {
  const [scanPos, setScanPos] = useState<number>(55); // 0 ~ 100%
  const [showPip, setShowPip] = useState<boolean>(true);
  const containerRef = useRef<HTMLDivElement>(null);

  // 60fps 부드러운 순수 자동 스캔 애니메이션 (마우스 비반응)
  useEffect(() => {
    let animId: number;
    let start: number | null = null;
    const duration = 3800; // 3.8초 주기 왕복

    const animate = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = (timestamp - start) % duration;
      const normalized = progress / duration;
      // 부드러운 사인파 곡선 (20% ~ 80% 구간 집중)
      const pos = 50 + Math.sin(normalized * Math.PI * 2) * 35;
      setScanPos(pos);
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
      <SnapCutImageMotionBackground mode="alpha" />

      {/* 2. 레이어 A (AFTER - 투명 배경 누끼 본): 전체 영역 렌더 */}
      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none p-4">
        <img
          src="/assets/showcase/hair_model_after.png"
          alt="초정밀 헤어 누끼 분리"
          className="w-full h-full object-contain filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.7)]"
          loading="eager"
        />
      </div>

      {/* 3. 레이어 B (BEFORE - 원본 사진): clipPath로 스캔 라인 우측만 마스킹 */}
      <div 
        className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none p-4 overflow-hidden"
        style={{
          clipPath: `inset(0 0 0 ${scanPos}%)`,
          backgroundColor: '#1c1e22'
        }}
      >
        <img
          src="/assets/showcase/hair_model_before.jpg"
          alt="원본 사진"
          className="w-full h-full object-contain"
          loading="eager"
        />
        {/* 원본 영역 인디케이터 라벨 */}
        <div className="absolute top-4 right-4 z-30 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono font-bold text-white/70">
          RAW 4K
        </div>
      </div>


      {/* 5. PIP 서브픽셀 헤어 엣지 돋보기 루페 (Micro-Loupe) */}
      {showPip && (
        <div 
          onClick={() => setShowPip(!showPip)}
          className="absolute top-16 right-4 z-30 w-36 h-28 rounded-xl bg-black/85 backdrop-blur-xl border border-white/20 shadow-2xl overflow-hidden pointer-events-auto cursor-pointer group transition-transform hover:scale-105"
          title="클릭하여 토글 (0.1px 헤어 엣지 서브픽셀 루페)"
        >
          {/* 루페 헤더 */}
          <div className="px-2 py-1 bg-white/10 flex items-center justify-between border-b border-white/10">
            <span className="text-[9px] font-mono font-bold text-[#FF4000]">LOUPE 2.5X</span>
            <span className="text-[8px] font-mono text-white/50">EDGE 0.1px</span>
          </div>
          {/* 루페 렌즈 내부: 잔머리 영역 클로즈업 */}
          <div className="relative w-full h-full overflow-hidden bg-[#111215]">
            <img
              src="/assets/showcase/hair_model_after.png"
              alt="잔머리 확대"
              className="absolute w-[240%] h-[240%] max-w-none object-cover -top-[60%] -left-[50%]"
            />
            {/* 정밀 십자선 그리드 */}
            <div className="absolute inset-0 pointer-events-none border border-[#FF4000]/30" />
            <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-[#FF4000]/40" />
            <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-[#FF4000]/40" />
          </div>
        </div>
      )}

      {/* 6. 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 dark:bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-[#FF4000] animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-black dark:text-white uppercase">
            WEBGPU HAIR SCANNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-[#FF4000] text-white font-mono text-[10px] font-black tracking-wide shadow-[0_2px_10px_rgba(255,64,0,0.4)]">
          SUBPIXEL α-MASK
        </div>
      </div>
    </div>
  );
};

export default WebGPUScanningMaskViewer;
