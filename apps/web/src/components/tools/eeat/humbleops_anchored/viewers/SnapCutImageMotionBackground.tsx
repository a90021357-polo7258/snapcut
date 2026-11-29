import React, { useRef, useEffect } from 'react';

export type ImageMotionMode = 'alpha' | 'product' | 'stamp' | 'batch' | 'sdk';

interface SnapCutImageMotionBackgroundProps {
  mode: ImageMotionMode;
  className?: string;
  isHovered?: boolean;
}

const IMAGE_THEMES: Record<ImageMotionMode, {
  label: string;
  code: string;
  accentColor: string;
  glowColor: string;
  radialCenter: string;
}> = {
  alpha: {
    label: 'SUBPIXEL ALPHA EDGE // 0.1PX',
    code: 'ALPHA.MATTE.01',
    accentColor: '#FF4200',
    glowColor: 'rgba(255, 66, 0, 0.22)',
    radialCenter: 'rgba(255, 66, 0, 0.12)',
  },
  product: {
    label: '4K CAUSTIC REFRACT & AO SHADOW',
    code: 'RAY.BOUNCE.02',
    accentColor: '#10B981',
    glowColor: 'rgba(16, 185, 129, 0.22)',
    radialCenter: 'rgba(16, 185, 129, 0.12)',
  },
  stamp: {
    label: '300 DPI VECTOR CONTOUR TRACE',
    code: 'BEZIER.TRACE.03',
    accentColor: '#EF4444',
    glowColor: 'rgba(239, 68, 68, 0.25)',
    radialCenter: 'rgba(239, 68, 68, 0.12)',
  },
  batch: {
    label: '4-THREAD PARALLEL RASTER QUEUE',
    code: 'ASYNC.QUEUE.04',
    accentColor: '#3B82F6',
    glowColor: 'rgba(59, 130, 246, 0.22)',
    radialCenter: 'rgba(59, 130, 246, 0.12)',
  },
  sdk: {
    label: 'SECURE HTTPS // AUTO-DELETE ~1H',
    code: 'HTTPS.TTL1H.05',
    accentColor: '#F59E0B',
    glowColor: 'rgba(245, 158, 11, 0.22)',
    radialCenter: 'rgba(245, 158, 11, 0.12)',
  },
};

/**
 * SnapCutImageMotionBackground
 * 🏛️ 스위스 인더스트리얼 미니멀리즘 이미지 테크니컬 스테이지 (Swiss Image Technical Stage)
 * - 인위적인 스톡 사진 전면 배제 ➔ 순수 픽셀 CAD 좌표축(0~3840px) & 16px 체커보드 알파 매트릭스
 * - 60fps GPU 가속 광학 서브픽셀 크로스헤어 & 벡터 윤곽 레이저 빔
 * - 인물 잔머리, 상품 굴절면, 붉은 인감이 100% 주인공으로 돋보이는 모노크롬 흑요석(Obsidian) 테크니컬 캔버스
 */
export const SnapCutImageMotionBackground: React.FC<SnapCutImageMotionBackgroundProps> = ({
  mode,
  className = '',
  isHovered = false,
}) => {
  const theme = IMAGE_THEMES[mode] || IMAGE_THEMES.alpha;
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 640);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 420);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    let t = 0;

    // 미세 좌표 파티클 풀
    const particles = Array.from({ length: 18 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      size: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.35 + 0.1,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. 60fps 광학 크로스헤어 / 스캔라인
      t += isHovered ? 0.025 : 0.015;
      const scanX = ((Math.sin(t) + 1) / 2) * width;
      const scanY = ((Math.cos(t * 0.7) + 1) / 2) * height;

      // 수직 광학 스캔 빔
      const gradV = ctx.createLinearGradient(scanX - 30, 0, scanX + 30, 0);
      gradV.addColorStop(0, 'rgba(0, 0, 0, 0)');
      gradV.addColorStop(0.5, theme.glowColor);
      gradV.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gradV;
      ctx.fillRect(scanX - 30, 0, 60, height);

      // 메인 0.5px 레이저 헤어라인
      ctx.beginPath();
      ctx.strokeStyle = theme.accentColor;
      ctx.globalAlpha = 0.22;
      ctx.lineWidth = 1;
      ctx.moveTo(scanX, 0);
      ctx.lineTo(scanX, height);
      ctx.stroke();

      // 수평 보조 정밀 스캐너 라인
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.lineWidth = 0.75;
      ctx.moveTo(0, scanY);
      ctx.lineTo(width, scanY);
      ctx.stroke();

      // 크로스헤어 타겟 락온 (교차점 미세 앵커)
      ctx.save();
      ctx.beginPath();
      ctx.strokeStyle = theme.accentColor;
      ctx.globalAlpha = 0.35;
      ctx.arc(scanX, scanY, 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // 2. 미세 좌표 파티클
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.fillStyle = theme.accentColor;
        ctx.globalAlpha = p.alpha * (isHovered ? 1.0 : 0.6);
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [theme, isHovered]);

  return (
    <div
      className={`absolute inset-0 z-0 overflow-hidden select-none pointer-events-none rounded-[20px] bg-[#06080d] ${className}`}
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.06)',
      }}
    >
      {/* 1. 기저 테크니컬 비네트 & 은은한 앰비언트 글로우 */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse at 50% 45%, ${theme.radialCenter} 0%, rgba(6, 8, 13, 0.85) 60%, #06080d 100%)`,
        }}
      />

      {/* 2. 스위스 8pt CAD 격자망 */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.07) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.07) 1px, transparent 1px)
          `,
          backgroundSize: '32px 32px',
        }}
      />

      {/* 3. 16px 투명도 인지 다크 체커보드 (알파 채널 증명) */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.12]"
        style={{
          backgroundImage: `
            linear-gradient(45deg, #1f2430 25%, transparent 25%), 
            linear-gradient(-45deg, #1f2430 25%, transparent 25%), 
            linear-gradient(45deg, transparent 75%, #1f2430 75%), 
            linear-gradient(-45deg, transparent 75%, #1f2430 75%)
          `,
          backgroundSize: '16px 16px',
          backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0px',
        }}
      />

      {/* 4. 미니멀 상단/좌측 테크니컬 헤어라인 가이드 (텍스트 배제 · 0% Collision) */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
      <div className="absolute left-0 inset-y-0 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent pointer-events-none" />

      {/* 5. 60fps GPU 캔버스 광학 스캔 빔 & 크로스헤어 레이어 */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* 6. 네 귀퉁이 정밀 CAD 타겟 브래킷 (외곽 구석 밀착 배치) */}
      <div className="absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t border-l border-white/20 pointer-events-none" />
      <div className="absolute top-2.5 right-2.5 w-2.5 h-2.5 border-t border-r border-white/20 pointer-events-none" />
      <div className="absolute bottom-2.5 left-2.5 w-2.5 h-2.5 border-b border-l border-white/20 pointer-events-none" />
      <div className="absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-b border-r border-white/20 pointer-events-none" />

      {/* 7. 포그라운드 UI 가독성 극대화를 위한 상하 테크니컬 다크 비네팅 */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#06080d]/90 via-transparent to-[#06080d]/50 pointer-events-none" />
    </div>
  );
};
