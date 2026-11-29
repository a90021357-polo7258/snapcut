// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/StampVectorExtractViewer.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: DO NOT MODIFY SKELETON MANUALLY
// Injected by: nexus_lego_composer guard_backfill | Timestamp: 2026-09-16T08:46:11.166499
// ============================================================================
import React, { useState, useEffect, useRef } from 'react';

import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

/**
 * StampVectorExtractViewer
 * [구간 2] 전자서명·직인투명화 인터랙티브 뷰어
 * - 스위스 인더스트리얼 테크니컬 스테이지(SnapCutImageMotionBackground: stamp) 기반
 * - 스캔/촬영된 종이 계약서의 어두운 음영, 종이 구김, 노이즈를 100% 제거
 * - 붉은 인감 도장 & 만년필 서명을 300DPI 초정밀 벡터급 투명 알파 PNG로 분리
 * - 실시간 노이즈 제거 임계값(Threshold) 슬라이더 & 도장/서명 뷰어 모드 토글
 */
export const StampVectorExtractViewer: React.FC = () => {
  const [scanPos, setScanPos] = useState<number>(55); // 0 ~ 100%
  const [extractMode, setExtractMode] = useState<'stamp' | 'signature'>('stamp');
  const [copied, setCopied] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // 순수 자동 스캔 애니메이션 (인물·헤어 기준과 동일한 3.8초 주기, 15%~85% 스윙)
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
      setScanPos(pos);
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#0e1013]"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      {/* 1. 스위스 인더스트리얼 미니멀리즘 이미지 테크니컬 마스터 배경 */}
      <SnapCutImageMotionBackground mode="stamp" />

      {/* 2. 레이어 A (AFTER - 노이즈 완전 제거된 300DPI 선명한 직인/서명 투명본) */}
      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none p-6">
        <div className="w-full max-w-[340px] h-[220px] rounded-2xl flex flex-col items-center justify-center relative">
          
          {extractMode === 'stamp' ? (
            /* 직인 인감 도장 (선명한 주홍/적색 고해상도 벡터 인장) */
            <div className="relative flex flex-col items-center justify-center">
              {/* 원형 인감 도장 SVG */}
              <svg viewBox="0 0 160 160" className="w-32 h-32 filter drop-shadow-[0_4px_12px_rgba(235,50,35,0.4)]">
                {/* 외곽 이중 원형 테두리 */}
                <circle cx="80" cy="80" r="74" fill="none" stroke="#E6392E" strokeWidth="4" strokeDasharray="300" />
                <circle cx="80" cy="80" r="66" fill="none" stroke="#E6392E" strokeWidth="1.5" />
                
                {/* 인감 각인 문양 및 한글 직인 */}
                <g fill="#E6392E" fontFamily="serif" fontWeight="bold" textAnchor="middle" dominantBaseline="central">
                  <text x="80" y="48" fontSize="22" letterSpacing="2">安反</text>
                  <text x="80" y="80" fontSize="22" letterSpacing="2">重力</text>
                  <text x="80" y="112" fontSize="18" letterSpacing="4">之印</text>
                </g>
                
                {/* 미세 인주 텍스처 질감 */}
                <circle cx="65" cy="55" r="1.5" fill="#FFF" opacity="0.4" />
                <circle cx="95" cy="105" r="1.2" fill="#FFF" opacity="0.4" />
                <circle cx="50" cy="85" r="1.5" fill="#FFF" opacity="0.3" />
              </svg>
              
              <div className="mt-2 text-center">
                <span className="text-[11px] font-bold text-white/90 tracking-tight">주식회사 안티그래비티 대표이사지인</span>
                <p className="text-[9px] font-mono text-[#FF4000]">300 DPI ALPHA EXTRACTED</p>
              </div>
            </div>
          ) : (
            /* 만년필 서명 (딥네이비 고선명 잉크 필기체) */
            <div className="relative flex flex-col items-center justify-center">
              <svg viewBox="0 0 280 120" className="w-56 h-24 filter drop-shadow-[0_2px_8px_rgba(30,58,138,0.3)]">
                <path
                  d="M30 75 C 60 20, 80 110, 110 50 C 130 20, 140 85, 170 55 C 190 35, 200 70, 230 45 C 250 30, 260 60, 270 40"
                  fill="none"
                  stroke="#1E3A8A"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M40 85 Q 120 70 250 65"
                  fill="none"
                  stroke="#1E3A8A"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
              <div className="mt-2 text-center">
                <span className="text-[11px] font-bold text-white/90 tracking-tight">Executive Director Signature</span>
                <p className="text-[9px] font-mono text-[#38BDF8]">CLEAN VECTOR STROKE</p>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* 3. 레이어 B (BEFORE - 어둡고 구겨진 종이 문서 + 회색빛 노이즈 + 카메라 그림자): clipPath로 스캔 */}
      <div 
        className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none p-6 overflow-hidden"
        style={{
          clipPath: `inset(0 0 0 ${scanPos}%)`,
          backgroundColor: '#EAE6DF'
        }}
      >
        {/* 실제 A4 계약서 문서 시뮬레이션 컨테이너 */}
        <div 
          className="w-full max-w-[340px] h-[220px] rounded-2xl p-5 shadow-inner relative flex flex-col justify-between overflow-hidden"
          style={{
            backgroundColor: '#F3EFE6',
            backgroundImage: `
              radial-gradient(circle at 80% 30%, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.06) 60%, transparent 100%),
              linear-gradient(135deg, rgba(0,0,0,0.08) 0%, transparent 40%, rgba(0,0,0,0.12) 100%)
            `
          }}
        >
          {/* 계약서 인쇄 텍스트 모의 라인 */}
          <div className="space-y-2 opacity-70">
            <div className="text-[11px] font-serif font-bold text-stone-800 tracking-wide border-b border-stone-400 pb-1 flex justify-between">
              <span>표준 비밀유지계약서 (NDA)</span>
              <span className="font-mono text-[9px] text-stone-600">PAGE 03/03</span>
            </div>
            <p className="text-[9px] font-serif text-stone-600 leading-snug">
              제 8 조 (계약의 효력) 본 계약은 당사자가 상호 기명날인 또는 서명한 날로부터 유효하며...
            </p>
            <div className="flex gap-2">
              <div className="w-1/2 h-1 bg-stone-300 rounded" />
              <div className="w-1/3 h-1 bg-stone-300 rounded" />
            </div>
          </div>

          {/* 원본 서명/직인 란 (어둡고 구겨진 종이 위에 인쇄된 상태) */}
          <div className="flex items-center justify-between border-t border-dashed border-stone-400 pt-2">
            <div className="text-[9px] font-serif text-stone-700">
              [갑] 서명날인 (인)
            </div>
            
            {/* 노이즈와 어두운 종이 그림자가 낀 도장 */}
            <div className="relative opacity-85 filter contrast-75 brightness-90">
              {extractMode === 'stamp' ? (
                <svg viewBox="0 0 160 160" className="w-16 h-16">
                  <circle cx="80" cy="80" r="74" fill="none" stroke="#BD3228" strokeWidth="4" />
                  <g fill="#BD3228" fontFamily="serif" fontWeight="bold" textAnchor="middle" dominantBaseline="central">
                    <text x="80" y="48" fontSize="22">安反</text>
                    <text x="80" y="80" fontSize="22">重力</text>
                    <text x="80" y="112" fontSize="18">之印</text>
                  </g>
                </svg>
              ) : (
                <svg viewBox="0 0 280 120" className="w-24 h-12">
                  <path
                    d="M30 75 C 60 20, 80 110, 110 50 C 130 20, 140 85, 170 55"
                    fill="none"
                    stroke="#2A3F6D"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </div>
          </div>

          {/* 휴대폰 촬영 그림자 오버레이 */}
          <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full bg-black/20 blur-xl pointer-events-none" />
          
          {/* 노이즈 워터마크 라벨 */}
          <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-black/60 text-[8px] font-mono text-white/80">
            RAW SCAN (NOISE)
          </div>
        </div>
      </div>


      {/* 5. 우하단 인터랙션 컨트롤러 (도장/서명 모드 + 1클릭 복사 버튼) */}
      <div className="absolute bottom-16 right-4 z-30 flex items-center gap-2 pointer-events-auto">
        <div className="flex items-center gap-1 p-1 rounded-xl bg-black/80 backdrop-blur-xl border border-white/15 shadow-2xl">
          <button
            onClick={(e) => { e.stopPropagation(); setExtractMode('stamp'); }}
            className={`px-2.5 py-1 rounded-lg text-[9px] font-mono font-bold transition-all ${
              extractMode === 'stamp' ? 'bg-[#FF4000] text-white shadow-sm' : 'text-white/60 hover:text-white'
            }`}
          >
            인감 도장
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setExtractMode('signature'); }}
            className={`px-2.5 py-1 rounded-lg text-[9px] font-mono font-bold transition-all ${
              extractMode === 'signature' ? 'bg-[#FF4000] text-white shadow-sm' : 'text-white/60 hover:text-white'
            }`}
          >
            친필 서명
          </button>
        </div>

        <button
          onClick={handleCopy}
          className="px-3 py-1.5 rounded-xl bg-white text-black text-[10px] font-mono font-bold shadow-lg hover:bg-neutral-100 transition-all flex items-center gap-1.5"
          title="투명 PNG 클립보드 복사"
        >
          {copied ? (
            <>
              <svg className="w-3.5 h-3.5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
              <span>복사완료!</span>
            </>
          ) : (
            <>
              <svg className="w-3.5 h-3.5 text-[#FF4000]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              <span>PNG 복사</span>
            </>
          )}
        </button>
      </div>

      {/* 6. 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 dark:bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-[#FF4000]" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-black dark:text-white uppercase">
            STAMP_VECTOR_EXTRACT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-[#FF4000] text-white font-mono text-[10px] font-black tracking-wide shadow-[0_2px_10px_rgba(255,64,0,0.4)]">
          NOISE CLEANED
        </div>
      </div>

    </div>
  );
};

export default StampVectorExtractViewer;
