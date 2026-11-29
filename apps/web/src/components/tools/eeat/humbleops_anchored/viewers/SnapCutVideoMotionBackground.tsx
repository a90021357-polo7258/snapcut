import React, { useRef, useEffect } from 'react';

export type VideoMotionMode = 'mount' | 'keyframe' | 'scrubber' | 'stream' | 'export';

interface SnapCutVideoMotionBackgroundProps {
  mode: VideoMotionMode;
  className?: string;
  isHovered?: boolean;
}

const VIDEO_THEMES: Record<VideoMotionMode, {
  label: string;
  code: string;
  accentColor: string;
  glowColor: string;
  radialCenter: string;
}> = {
  mount: {
    label: 'SECURE HTTPS // AUTO-DELETE ~1H',
    code: 'HTTPS.CORE.01',
    accentColor: '#FF4200',
    glowColor: 'rgba(255, 66, 0, 0.22)',
    radialCenter: 'rgba(255, 66, 0, 0.12)',
  },
  keyframe: {
    label: 'I-FRAME OPTICAL INDEX',
    code: 'GOP.SCAN.02',
    accentColor: '#F59E0B',
    glowColor: 'rgba(245, 158, 11, 0.22)',
    radialCenter: 'rgba(245, 158, 11, 0.12)',
  },
  scrubber: {
    label: 'SUB-FRAME TIMECODE RULER',
    code: 'SMPTE.TIMECODE.03',
    accentColor: '#F43F5E',
    glowColor: 'rgba(244, 63, 94, 0.22)',
    radialCenter: 'rgba(244, 63, 94, 0.12)',
  },
  stream: {
    label: 'DIRECT BITSTREAM COPY',
    code: 'DEMUX.PASS.04',
    accentColor: '#38BDF8',
    glowColor: 'rgba(56, 189, 248, 0.22)',
    radialCenter: 'rgba(56, 189, 248, 0.12)',
  },
  export: {
    label: 'HARDWARE MUX CONTAINER',
    code: 'MP4.WEBM.05',
    accentColor: '#EAB308',
    glowColor: 'rgba(234, 179, 8, 0.22)',
    radialCenter: 'rgba(234, 179, 8, 0.12)',
  },
};

/**
 * SnapCutVideoMotionBackground
 * 🏛️ 스위스 인더스트리얼 미니멀리즘 비디오 테크니컬 스테이지 (Swiss Video Technical Stage)
 * - 복잡한 실사/SF 사진 배제 ➔ 순수 8pt 정밀 그리드 & 35mm 필름 타공 가이드
 * - 60fps GPU 가속 광학 스캔 빔 & 마이크로 타임코드 파티클
 * - 제품 UI가 100% 돋보이는 모노크롬 흑요석(Obsidian) 테크니컬 캔버스
 */
export const SnapCutVideoMotionBackground: React.FC<SnapCutVideoMotionBackgroundProps> = ({
  mode,
  className = '',
  isHovered = false,
}) => {
  const theme = VIDEO_THEMES[mode] || VIDEO_THEMES.mount;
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

    // 미세 서브프레임 타임코드 펄스 파티클
    const particles = Array.from({ length: 16 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -0.2 - Math.random() * 0.3,
      size: 1.0 + Math.random() * 1.5,
      alpha: 0.15 + Math.random() * 0.35,
    }));

    let scanProgress = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      scanProgress += 0.015;

      // 1. 미세 광학 파티클
      ctx.fillStyle = theme.accentColor;
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < 0) p.y = height;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        ctx.globalAlpha = p.alpha * (0.6 + Math.sin(scanProgress * 2 + p.x) * 0.4);
        ctx.fillRect(p.x, p.y, p.size, p.size);
      });

      // 2. 수평 광학 스캔 빔 (부드러운 상하 왕복 모션)
      const scanY = ((Math.sin(scanProgress) + 1) / 2) * (height - 30) + 15;
      const scanGrad = ctx.createLinearGradient(0, scanY - 18, 0, scanY + 18);
      scanGrad.addColorStop(0, 'rgba(0,0,0,0)');
      scanGrad.addColorStop(0.5, theme.glowColor);
      scanGrad.addColorStop(1, 'rgba(0,0,0,0)');

      ctx.globalAlpha = 0.65;
      ctx.fillStyle = scanGrad;
      ctx.fillRect(36, scanY - 18, width - 72, 36);

      // 초정밀 스캔 중심선
      ctx.strokeStyle = theme.accentColor;
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.moveTo(40, scanY);
      ctx.lineTo(width - 40, scanY);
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
    <div className={`absolute inset-0 z-0 overflow-hidden select-none pointer-events-none bg-[#06080d] ${className}`}>
      {/* 1. 은은한 앰비언트 방사형 광원 (깊이감 부여) */}
      <div
        className="absolute inset-0 opacity-40 transition-opacity duration-700"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${theme.radialCenter} 0%, transparent 65%)`,
        }}
      />

      {/* 2. 스위스 인더스트리얼 8pt 정밀 그리드 */}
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

      {/* 3. 좌우 35mm 필름 퍼포레이션 스프로킷 타공 가이드 (Swiss Film Layout) */}
      <div className="absolute left-2.5 top-0 bottom-0 w-3 flex flex-col justify-around py-3 opacity-25">
        {Array.from({ length: 14 }).map((_, i) => (
          <div key={i} className="w-2.5 h-3 rounded-[2px] border border-white/40 bg-white/5" />
        ))}
      </div>
      <div className="absolute right-2.5 top-0 bottom-0 w-3 flex flex-col justify-around py-3 opacity-25">
        {Array.from({ length: 14 }).map((_, i) => (
          <div key={i} className="w-2.5 h-3 rounded-[2px] border border-white/40 bg-white/5" />
        ))}
      </div>

      {/* 4. 상하 테크니컬 눈금자 좌표계 (Millimeter Sub-Frame Ticks) */}
      <div className="absolute top-2 inset-x-8 h-2 flex justify-between items-center opacity-30 font-mono text-[8px] text-white/60">
        <span>|00.00s</span>
        <span>·</span>
        <span>|00.05s</span>
        <span>·</span>
        <span>|00.10s</span>
        <span>·</span>
        <span>|00.15s</span>
        <span>·</span>
        <span>|00.20s</span>
      </div>

      {/* 5. 60fps GPU 캔버스 실시간 광학 스캔 레이어 */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-10 pointer-events-none mix-blend-screen"
      />

      {/* 6. 코너 테크니컬 메타데이터 브래킷 (Swiss Typography) */}
      <div className="absolute bottom-2.5 left-8 font-mono text-[9px] font-bold text-white/35 tracking-wider uppercase">
        {theme.code} // {theme.label}
      </div>
      <div className="absolute bottom-2.5 right-8 font-mono text-[9px] font-bold text-white/35 tracking-wider">
        REC.709 10-BIT // VIDEO
      </div>

      {/* 7. 미세 다크 비네팅 (UI 가독성 극대화) */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#06080d]/80 via-transparent to-[#06080d]/60 pointer-events-none" />
    </div>
  );
};
