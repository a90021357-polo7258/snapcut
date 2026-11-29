import { useEffect, useRef } from 'react';

interface SyncMotionCanvasProps {
  sliderPos: number; // 0 ~ 100
  beforeSrc?: string;
  afterSrc?: string;
  mode?: 'remove-gif-bg' | 'gif-webp';
  className?: string;
}

export function SyncMotionCanvas({
  sliderPos,
  beforeSrc = '/assets/showcase/mascot_sprite_before.webp',
  afterSrc = '/assets/showcase/mascot_sprite_after.webp',
  mode = 'remove-gif-bg',
  className = '',
}: SyncMotionCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sliderPosRef = useRef(sliderPos);

  // sliderPos를 ref로 관리하여 RAF 루프에서 항상 최신값을 즉시 반영 (리렌더링 최소화)
  useEffect(() => {
    sliderPosRef.current = sliderPos;
  }, [sliderPos]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let isDestroyed = false;

    const beforeImg = new Image();
    beforeImg.src = beforeSrc;

    const afterImg = new Image();
    afterImg.src = afterSrc;

    let loadedCount = 0;
    const checkLoaded = () => {
      loadedCount++;
      if (loadedCount === 2 && !isDestroyed) {
        resize();
        animId = requestAnimationFrame(render);
      }
    };

    beforeImg.onload = checkLoaded;
    afterImg.onload = checkLoaded;

    const TOTAL_FRAMES = 24;
    const FRAME_DUR = 42; // ms
    const LOOP_DUR = TOTAL_FRAMES * FRAME_DUR; // 1008 ms

    // Checkerboard pattern canvas 생성 (remove-gif-bg 전용)
    const patternCanvas = document.createElement('canvas');
    patternCanvas.width = 40;
    patternCanvas.height = 40;
    const pctx = patternCanvas.getContext('2d');
    if (pctx) {
      pctx.fillStyle = '#1e293b';
      pctx.fillRect(0, 0, 40, 40);
      pctx.fillStyle = '#0f172a';
      pctx.fillRect(0, 0, 20, 20);
      pctx.fillRect(20, 20, 20, 20);
    }
    const pattern = ctx.createPattern(patternCanvas, 'repeat');

    // Dither pattern canvas 생성 (gif-webp Before 256색 디더링 시뮬레이션용)
    const ditherCanvas = document.createElement('canvas');
    ditherCanvas.width = 4;
    ditherCanvas.height = 4;
    const dctx = ditherCanvas.getContext('2d');
    if (dctx) {
      dctx.fillStyle = 'rgba(0,0,0,0.15)';
      dctx.fillRect(0, 0, 4, 4);
      dctx.fillStyle = 'rgba(255,255,255,0.08)';
      dctx.fillRect(0, 0, 2, 2);
      dctx.fillRect(2, 2, 2, 2);
    }
    const ditherPattern = ctx.createPattern(ditherCanvas, 'repeat');

    const resize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const render = (now: number) => {
      if (isDestroyed) return;

      const w = canvas.width;
      const h = canvas.height;

      if (w > 0 && h > 0) {
        const elapsed = now % LOOP_DUR;
        const frame = Math.floor(elapsed / FRAME_DUR) % TOTAL_FRAMES;

        const currentPos = sliderPosRef.current;
        const splitX = w * (currentPos / 100);

        ctx.clearRect(0, 0, w, h);

        // Aspect-ratio contain calculations (640x640 정방형 에셋)
        const imgRatio = 1.0;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const pad = 20 * dpr;
        const availW = w - pad * 2;
        const availH = h - pad * 2;

        let drawW: number, drawH: number, drawX: number, drawY: number;

        if (availW / availH > imgRatio) {
          drawH = availH;
          drawW = availH * imgRatio;
          drawX = (w - drawW) / 2;
          drawY = pad;
        } else {
          drawW = availW;
          drawH = availW / imgRatio;
          drawX = pad;
          drawY = (h - drawH) / 2;
        }

        if (mode === 'remove-gif-bg') {
          // ── 1. 전체 화면에 AFTER 렌더링 (다크 체커보드 + 32-bit 투명 누끼 모션) ──
          if (pattern) {
            ctx.fillStyle = pattern;
            ctx.fillRect(0, 0, w, h);
          }
          ctx.drawImage(
            afterImg,
            frame * 640, 0, 640, 640,
            drawX, drawY, drawW, drawH
          );

          // ── 2. 슬라이더 좌측에 BEFORE 렌더링 (3D 무대 배경 + 오리지널 모션) ──
          ctx.save();
          ctx.beginPath();
          ctx.rect(0, 0, splitX, h);
          ctx.clip();

          const grad = ctx.createLinearGradient(0, 0, drawX + drawW * 0.5, h);
          grad.addColorStop(0, '#2e1065'); // deep purple
          grad.addColorStop(0.5, '#1e1b4b'); // indigo
          grad.addColorStop(1, '#0f172a'); // slate 900
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, w, h);

          ctx.drawImage(
            beforeImg,
            frame * 640, 0, 640, 640,
            drawX, drawY, drawW, drawH
          );
          ctx.restore();
        } else {
          // ── mode === 'gif-webp' (32-bit WebP 트루컬러 vs 256색 GIF 디더링) ──
          // ── 1. AFTER (우측/전체): 32-bit 트루컬러 WebP 렌더링 + 모던 스튜디오 배경 ──
          const afterGrad = ctx.createLinearGradient(0, 0, w, h);
          afterGrad.addColorStop(0, '#0f172a'); // slate 900
          afterGrad.addColorStop(1, '#020617'); // slate 950
          ctx.fillStyle = afterGrad;
          ctx.fillRect(0, 0, w, h);

          // After 고화질 32-bit WebP 스프라이트 (부드러운 그라데이션)
          ctx.drawImage(
            afterImg,
            frame * 640, 0, 640, 640,
            drawX, drawY, drawW, drawH
          );

          // ── 2. BEFORE (좌측): 256색 GIF 디더링 노이즈 & 팔레트 양자화 ──
          ctx.save();
          ctx.beginPath();
          ctx.rect(0, 0, splitX, h);
          ctx.clip();

          // Before 어두운 배경 + 거친 계조
          const beforeGrad = ctx.createLinearGradient(0, 0, w, h);
          beforeGrad.addColorStop(0, '#18181b'); // zinc 900
          beforeGrad.addColorStop(1, '#09090b'); // zinc 950
          ctx.fillStyle = beforeGrad;
          ctx.fillRect(0, 0, w, h);

          ctx.drawImage(
            beforeImg,
            frame * 640, 0, 640, 640,
            drawX, drawY, drawW, drawH
          );

          // 256색 GIF 디더링 도트 매트릭스 노이즈 오버레이
          if (ditherPattern) {
            ctx.fillStyle = ditherPattern;
            ctx.fillRect(0, 0, splitX, h);
          }
          ctx.restore();
        }
      }

      animId = requestAnimationFrame(render);
    };

    return () => {
      isDestroyed = true;
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, [beforeSrc, afterSrc, mode]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none select-none ${className}`}
    />
  );
}
