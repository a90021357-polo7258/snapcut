import React, { useRef, useEffect } from 'react';

export type PdfMotionMode = 'sandbox' | 'organize' | 'seal' | 'compress' | 'export';

interface SnapCutPdfMotionBackgroundProps {
  mode: PdfMotionMode;
  className?: string;
  isHovered?: boolean;
}

const PDF_THEMES: Record<PdfMotionMode, {
  label: string;
  code: string;
  accentColor: string;
  glowColor: string;
  radialCenter: string;
}> = {
  sandbox: {
    label: 'SECURE HTTPS // AUTO-DELETE ~1H',
    code: 'SEC.RAM.01',
    accentColor: '#06B6D4',
    glowColor: 'rgba(6, 182, 212, 0.22)',
    radialCenter: 'rgba(6, 182, 212, 0.12)',
  },
  organize: {
    label: 'A4 BINDER MULTI-PAGE STACK',
    code: 'ISO.GRID.02',
    accentColor: '#3B82F6',
    glowColor: 'rgba(59, 130, 246, 0.22)',
    radialCenter: 'rgba(59, 130, 246, 0.12)',
  },
  seal: {
    label: '300 DPI OFFICIAL RED SEAL',
    code: 'SHA256.SIGN.03',
    accentColor: '#EF4444',
    glowColor: 'rgba(239, 68, 68, 0.25)',
    radialCenter: 'rgba(239, 68, 68, 0.12)',
  },
  compress: {
    label: 'FAST WEB VIEW LINEARIZATION',
    code: 'SHRINK.90.04',
    accentColor: '#10B981',
    glowColor: 'rgba(16, 185, 129, 0.22)',
    radialCenter: 'rgba(16, 185, 129, 0.12)',
  },
  export: {
    label: 'ISO 19005-1 PDF/A ARCHIVE',
    code: 'VECTOR.FONTS.05',
    accentColor: '#F59E0B',
    glowColor: 'rgba(245, 158, 11, 0.22)',
    radialCenter: 'rgba(245, 158, 11, 0.12)',
  },
};

/**
 * SnapCutPdfMotionBackground
 * 🏛️ 스위스 인더스트리얼 미니멀리즘 PDF 문서 테크니컬 스테이지 (Swiss Document Technical Stage)
 * - 군용 벙커/극화 사진 배제 ➔ 순수 ISO 216 A4 기하학 가이드라인 & 조판 크롭 마크(⌖, +)
 * - 60fps 실시간 GPU 광학 문서 스캔 빔 & 보안 격리 암호화 펄스
 * - 전자 서명과 A4 시트가 100% 주인공으로 돋보이는 딥 미드나잇(Midnight) 캔버스
 */
export const SnapCutPdfMotionBackground: React.FC<SnapCutPdfMotionBackgroundProps> = ({
  mode,
  className = '',
  isHovered = false,
}) => {
  const theme = PDF_THEMES[mode] || PDF_THEMES.sandbox;
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.offsetWidth || 560);
    let height = (canvas.height = canvas.offsetHeight || 420);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth || 560;
      height = canvas.height = canvas.offsetHeight || 420;
    };
    window.addEventListener('resize', handleResize);

    let scanProgress = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      scanProgress += 0.014;

      // 1. 네 모퉁이 조판 크롭 마크 (Crop Registration Marks)
      ctx.strokeStyle = theme.accentColor;
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.45;

      const marks = [
        { x: 32, y: 32 },
        { x: width - 32, y: 32 },
        { x: 32, y: height - 32 },
        { x: width - 32, y: height - 32 },
      ];

      marks.forEach((mark) => {
        ctx.beginPath();
        ctx.moveTo(mark.x - 7, mark.y);
        ctx.lineTo(mark.x + 7, mark.y);
        ctx.moveTo(mark.x, mark.y - 7);
        ctx.lineTo(mark.x, mark.y + 7);
        ctx.stroke();
      });

      // 2. 수평 광학 레이저 스캐너 빔 (문서 상하 스캐닝 모션)
      const scanY = ((Math.sin(scanProgress) + 1) / 2) * (height - 40) + 20;

      const beamGrad = ctx.createLinearGradient(0, scanY - 18, 0, scanY + 18);
      beamGrad.addColorStop(0, 'rgba(0,0,0,0)');
      beamGrad.addColorStop(0.5, theme.glowColor);
      beamGrad.addColorStop(1, 'rgba(0,0,0,0)');

      ctx.fillStyle = beamGrad;
      ctx.globalAlpha = 0.65;
      ctx.fillRect(28, scanY - 18, width - 56, 36);

      // 초정밀 스캔 바늘 선
      ctx.strokeStyle = theme.accentColor;
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.75;
      ctx.beginPath();
      ctx.moveTo(32, scanY);
      ctx.lineTo(width - 32, scanY);
      ctx.stroke();

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, [mode, theme]);

  return (
    <div className={`absolute inset-0 z-0 overflow-hidden select-none pointer-events-none bg-[#06080e] ${className}`}>
      {/* 1. 은은한 앰비언트 보안 방사형 조명 */}
      <div
        className="absolute inset-0 opacity-40 transition-opacity duration-700"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${theme.radialCenter} 0%, transparent 65%)`,
        }}
      />

      {/* 2. 스위스 인더스트리얼 다큐먼트 그리드 */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px',
        }}
      />

      {/* 3. A4 규격 중앙 테크니컬 가이드라인 (ISO 216 Blueprint Boundary) */}
      <div className="absolute inset-x-8 inset-y-6 border border-white/10 rounded-xl pointer-events-none opacity-40" />

      {/* 4. 상단 밀리미터 눈금자 좌표계 (ISO 216 0-210mm Width Rulers) */}
      <div className="absolute top-2 inset-x-12 h-2 flex justify-between items-center opacity-30 font-mono text-[8px] text-white/60">
        <span>0mm</span>
        <span>·</span>
        <span>50mm</span>
        <span>·</span>
        <span>100mm</span>
        <span>·</span>
        <span>150mm</span>
        <span>·</span>
        <span>210mm</span>
      </div>

      {/* 5. 60fps GPU 캔버스 실시간 레이저 스캐너 레이어 */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-10 pointer-events-none mix-blend-screen"
      />

      {/* 6. 코너 테크니컬 메타데이터 브래킷 (Swiss Typography) */}
      <div className="absolute bottom-2.5 left-8 font-mono text-[9px] font-bold text-white/35 tracking-wider uppercase">
        {theme.code} // {theme.label}
      </div>
      <div className="absolute bottom-2.5 right-8 font-mono text-[9px] font-bold text-white/35 tracking-wider">
        SECURE HTTPS // AUTO-DELETE ~1H
      </div>

      {/* 7. 미세 다크 비네팅 (UI 가독성 극대화) */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#06080e]/85 via-transparent to-[#06080e]/60 pointer-events-none" />
    </div>
  );
};
