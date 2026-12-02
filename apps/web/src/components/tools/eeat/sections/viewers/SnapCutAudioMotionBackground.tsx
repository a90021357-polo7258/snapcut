import React, { useRef, useEffect } from 'react';

export type AudioMotionMode = 'decode' | 'spectrum' | 'codec' | 'loudnorm' | 'export';

interface SnapCutAudioMotionBackgroundProps {
  mode: AudioMotionMode;
  className?: string;
  isHovered?: boolean;
}

const AUDIO_THEMES: Record<AudioMotionMode, {
  label: string;
  code: string;
  accentColor: string;
  glowColor: string;
  radialCenter: string;
}> = {
  decode: {
    label: 'PCM AUDIO DECODE // 24-BIT',
    code: 'PCM.96KHZ.01',
    accentColor: '#FF4200',
    glowColor: 'rgba(255, 66, 0, 0.22)',
    radialCenter: 'rgba(255, 66, 0, 0.12)',
  },
  spectrum: {
    label: '32-BAND FFT FREQ CALIBRATION',
    code: 'FFT.1024PT.02',
    accentColor: '#10B981',
    glowColor: 'rgba(16, 185, 129, 0.22)',
    radialCenter: 'rgba(16, 185, 129, 0.12)',
  },
  codec: {
    label: 'DSP BITSTREAM TRANSCODING',
    code: 'MP3.FLAC.AAC.03',
    accentColor: '#38BDF8',
    glowColor: 'rgba(56, 189, 248, 0.22)',
    radialCenter: 'rgba(56, 189, 248, 0.12)',
  },
  loudnorm: {
    label: 'EBU R128 BROADCAST NORM',
    code: 'LUFS.TARGET.04',
    accentColor: '#F59E0B',
    glowColor: 'rgba(245, 158, 11, 0.25)',
    radialCenter: 'rgba(245, 158, 11, 0.12)',
  },
  export: {
    label: 'ID3V2 CONTAINER PACKAGER',
    code: 'METADATA.SAVE.05',
    accentColor: '#EAB308',
    glowColor: 'rgba(234, 179, 8, 0.22)',
    radialCenter: 'rgba(234, 179, 8, 0.12)',
  },
};

/**
 * SnapCutAudioMotionBackground
 * 🏛️ 스위스 인더스트리얼 미니멀리즘 오디오 테크니컬 스테이지 (Swiss Audio Technical Stage)
 * - 현실 인물/스튜디오 사진 배제 ➔ 순수 음향 주파수(20Hz~20kHz) 눈금 & 60fps 오실로스코프 파형
 * - 60fps 실시간 GPU 듀얼 사인파 빔 & 음향 하모닉 펄스
 * - 오디오 파형과 VU 미터기가 선명하게 돋보이는 모노크롬 그래파이트(Graphite) 캔버스
 */
export const SnapCutAudioMotionBackground: React.FC<SnapCutAudioMotionBackgroundProps> = ({
  mode,
  className = '',
  isHovered = false,
}) => {
  const theme = AUDIO_THEMES[mode] || AUDIO_THEMES.decode;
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

    // 하모닉 에너지 마이크로 파티클
    const particles = Array.from({ length: 16 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: -0.15 - Math.random() * 0.35,
      size: 1.0 + Math.random() * 1.5,
      alpha: 0.15 + Math.random() * 0.35,
    }));

    let phase = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      phase += 0.035;

      // 1. 하모닉 파티클 부유
      ctx.fillStyle = theme.accentColor;
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < 0) p.y = height;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        ctx.globalAlpha = p.alpha * (0.6 + Math.sin(phase + p.x * 0.05) * 0.4);
        ctx.fillRect(p.x, p.y, p.size, p.size);
      });

      // 2. 실시간 60fps 오실로스코프 음향 정현파 (하단 미세 배경)
      const centerY = height * 0.72;

      // 메인 테마 컬러 정현파
      ctx.beginPath();
      ctx.strokeStyle = theme.accentColor;
      ctx.lineWidth = 1.6;
      ctx.globalAlpha = 0.45;

      for (let x = 30; x < width - 30; x += 3) {
        const wave1 = Math.sin(x * 0.022 + phase) * 12;
        const wave2 = Math.cos(x * 0.045 - phase * 0.8) * 6;
        const y = centerY + wave1 + wave2;
        if (x === 30) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // 보조 화이트 정현파
      ctx.beginPath();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 0.8;
      ctx.globalAlpha = 0.18;
      for (let x = 30; x < width - 30; x += 4) {
        const wave = Math.sin(x * 0.016 - phase * 0.6) * 8;
        const y = centerY - 10 + wave;
        if (x === 30) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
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
    <div className={`absolute inset-0 z-0 overflow-hidden select-none pointer-events-none bg-[#06070c] ${className}`}>
      {/* 1. 은은한 앰비언트 음향 방사형 조명 */}
      <div
        className="absolute inset-0 opacity-40 transition-opacity duration-700"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${theme.radialCenter} 0%, transparent 65%)`,
        }}
      />

      {/* 2. 스위스 인더스트리얼 오디오 데시벨 그리드 */}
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

      {/* 3. 좌측 주파수 눈금자 축 (20Hz ~ 20kHz Acoustic Ruler) */}
      <div className="absolute left-3 inset-y-8 w-6 flex flex-col justify-between py-2 opacity-35 font-mono text-[8px] text-white/70">
        <span>+6dB</span>
        <span>0dB</span>
        <span>-6dB</span>
        <span>-14dB</span>
        <span>-24dB</span>
        <span>-inf</span>
      </div>

      {/* 4. 상단 주파수 대역 좌표계 (20Hz - 20kHz Spectrum Bands) */}
      <div className="absolute top-2 inset-x-12 h-2 flex justify-between items-center opacity-30 font-mono text-[8px] text-white/60">
        <span>20Hz</span>
        <span>100Hz</span>
        <span>500Hz</span>
        <span>1kHz</span>
        <span>4kHz</span>
        <span>10kHz</span>
        <span>20kHz</span>
      </div>

      {/* 5. 60fps GPU 캔버스 실시간 오실로스코프 레이어 */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-10 pointer-events-none mix-blend-screen"
      />

      {/* 6. 코너 테크니컬 메타데이터 브래킷 (Swiss Typography) */}
      <div className="absolute bottom-2.5 left-8 font-mono text-[9px] font-bold text-white/35 tracking-wider uppercase">
        {theme.code} // {theme.label}
      </div>
      <div className="absolute bottom-2.5 right-8 font-mono text-[9px] font-bold text-white/35 tracking-wider">
        AUDIO ENGINE // DAW
      </div>

      {/* 7. 미세 다크 비네팅 (UI 가독성 극대화) */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#06070c]/85 via-transparent to-[#06070c]/60 pointer-events-none" />
    </div>
  );
};
