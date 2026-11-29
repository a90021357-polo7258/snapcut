import React, { useRef, useEffect } from 'react';

export type ArchiveMotionMode = 'spreadsheet' | 'ast' | 'chunk' | 'deflate' | 'vault';

interface SnapCutArchiveMotionBackgroundProps {
  mode: ArchiveMotionMode;
  className?: string;
  isHovered?: boolean;
}

const ARCHIVE_THEMES: Record<ArchiveMotionMode, {
  label: string;
  code: string;
  accentColor: string;
  glowColor: string;
  radialCenter: string;
}> = {
  spreadsheet: {
    label: '2D SPREADSHEET MATRIX // UTF-8 BOM',
    code: 'CSV.XLSX.01',
    accentColor: '#10B981',
    glowColor: 'rgba(16, 185, 129, 0.22)',
    radialCenter: 'rgba(16, 185, 129, 0.12)',
  },
  ast: {
    label: 'HIERARCHICAL AST TREE // RFC 8259',
    code: 'JSON.TREE.02',
    accentColor: '#38BDF8',
    glowColor: 'rgba(56, 189, 248, 0.22)',
    radialCenter: 'rgba(56, 189, 248, 0.12)',
  },
  chunk: {
    label: 'STREAM BUFFER CHUNK SLICER',
    code: 'BYTE.SLICE.03',
    accentColor: '#F59E0B',
    glowColor: 'rgba(245, 158, 11, 0.25)',
    radialCenter: 'rgba(245, 158, 11, 0.12)',
  },
  deflate: {
    label: 'DEFLATE LZMA COMPRESSOR // -66.5%',
    code: 'ZLIB.CORE.04',
    accentColor: '#8B5CF6',
    glowColor: 'rgba(139, 92, 246, 0.22)',
    radialCenter: 'rgba(139, 92, 246, 0.12)',
  },
  vault: {
    label: 'HTTPS AES-256 ARCHIVE // CRC-32',
    code: 'CRC32.PASS.05',
    accentColor: '#FF4200',
    glowColor: 'rgba(255, 66, 0, 0.22)',
    radialCenter: 'rgba(255, 66, 0, 0.12)',
  },
};

/**
 * SnapCutArchiveMotionBackground
 * 🏛️ 스위스 인더스트리얼 미니멀리즘 파일·압축 테크니컬 스테이지 (Swiss File & Archive Technical Stage)
 * - 인위적인 스톡 사진 전면 배제 ➔ 순수 헥스 오프셋 좌표계(0x0000~0x0100) & W3C 데이터 그리드
 * - 60fps GPU 가속 바이트 스트림 펄스 & 바이너리 패킷 파티클
 * - 스프레드시트, JSON AST, ZIP 트리 구조가 100% 주인공으로 돋보이는 모노크롬 딥 차콜(Charcoal) 캔버스
 */
export const SnapCutArchiveMotionBackground: React.FC<SnapCutArchiveMotionBackgroundProps> = ({
  mode,
  className = '',
  isHovered = false,
}) => {
  const theme = ARCHIVE_THEMES[mode] || ARCHIVE_THEMES.spreadsheet;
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

    // 바이트 패킷 스트림 파티클 풀
    const packets = Array.from({ length: 24 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      speed: Math.random() * 0.8 + 0.3,
      length: Math.random() * 20 + 8,
      alpha: Math.random() * 0.4 + 0.1,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. 60fps 바이트 스트림 수평 스캔 빔
      t += isHovered ? 0.025 : 0.015;
      const scanY = ((Math.sin(t) + 1) / 2) * height;

      const gradH = ctx.createLinearGradient(0, scanY - 20, 0, scanY + 20);
      gradH.addColorStop(0, 'rgba(0, 0, 0, 0)');
      gradH.addColorStop(0.5, theme.glowColor);
      gradH.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gradH;
      ctx.fillRect(0, scanY - 20, width, 40);

      // 메인 0.5px 바이트 스캔 헤어라인
      ctx.beginPath();
      ctx.strokeStyle = theme.accentColor;
      ctx.globalAlpha = 0.35;
      ctx.lineWidth = 1;
      ctx.moveTo(0, scanY);
      ctx.lineTo(width, scanY);
      ctx.stroke();

      // 2. 바이트 패킷 스트림 (가로 방향 고속 이동)
      packets.forEach((p) => {
        p.x += p.speed * (isHovered ? 2.0 : 1.0);
        if (p.x > width) {
          p.x = -p.length;
          p.y = Math.random() * height;
        }

        ctx.beginPath();
        ctx.strokeStyle = theme.accentColor;
        ctx.globalAlpha = p.alpha * (isHovered ? 1.5 : 0.8);
        ctx.lineWidth = 1.5;
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + p.length, p.y);
        ctx.stroke();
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
      className={`absolute inset-0 z-0 overflow-hidden select-none pointer-events-none rounded-[20px] bg-[#05070a] ${className}`}
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.06)',
      }}
    >
      {/* 1. 기저 테크니컬 비네트 & 은은한 앰비언트 글로우 */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse at 50% 50%, ${theme.radialCenter} 0%, rgba(5, 7, 10, 0.85) 60%, #05070a 100%)`,
        }}
      />

      {/* 2. 스위스 8pt CAD 데이터 테이블 격자망 */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: '40px 24px',
        }}
      />

      {/* 3. 60fps GPU 캔버스 바이트 스트림 펄스 */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* 4. 네 귀퉁이 정밀 CAD 타겟 브래킷 */}
      <div className="absolute top-4 left-4 w-3 h-3 border-t-2 border-l-2 border-white/20 pointer-events-none" />
      <div className="absolute top-4 right-4 w-3 h-3 border-t-2 border-r-2 border-white/20 pointer-events-none" />
      <div className="absolute bottom-4 left-4 w-3 h-3 border-b-2 border-l-2 border-white/20 pointer-events-none" />
      <div className="absolute bottom-4 right-4 w-3 h-3 border-b-2 border-r-2 border-white/20 pointer-events-none" />
    </div>
  );
};
