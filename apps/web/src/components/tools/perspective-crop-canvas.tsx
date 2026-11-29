import { useCallback, useEffect, useRef, useState } from "react";
import type { PerspectiveCorners, Point } from "@/lib/perspective-warp";

export interface PerspectiveCropCanvasProps {
  imageSrc: string;
  corners: PerspectiveCorners;
  imgDimensions: { width: number; height: number } | null;
  onCornersChange: (corners: PerspectiveCorners) => void;
  onImageLoad: (dims: { width: number; height: number }) => void;
}

type CornerKey = keyof PerspectiveCorners;

const CORNER_NAMES: Record<CornerKey, { label: string; badge: string }> = {
  tl: { label: "좌측 상단", badge: "TL" },
  tr: { label: "우측 상단", badge: "TR" },
  br: { label: "우측 하단", badge: "BR" },
  bl: { label: "좌측 하단", badge: "BL" },
};

export function PerspectiveCropCanvas({
  imageSrc,
  corners,
  imgDimensions,
  onCornersChange,
  onImageLoad,
}: PerspectiveCropCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const loupeCanvasRef = useRef<HTMLCanvasElement>(null);

  const [activePin, setActivePin] = useState<CornerKey | null>(null);
  const [selectedPin, setSelectedPin] = useState<CornerKey>("tl");
  const [imageRect, setImageRect] = useState<{ width: number; height: number; left: number; top: number }>({
    width: 0,
    height: 0,
    left: 0,
    top: 0,
  });

  // Keep fresh ref for high-performance 60fps drag without effect tearing
  const cornersRef = useRef(corners);
  cornersRef.current = corners;

  const activePinRef = useRef(activePin);
  activePinRef.current = activePin;

  // Update rendered image bounds on resize or load
  const updateImageRect = useCallback(() => {
    if (!imgRef.current) return;
    const imgEl = imgRef.current;
    const imgR = imgEl.getBoundingClientRect();

    setImageRect({
      width: imgR.width,
      height: imgR.height,
      left: 0,
      top: 0,
    });
  }, []);

  const handleImageLoad = useCallback(
    (e: React.SyntheticEvent<HTMLImageElement>) => {
      const img = e.currentTarget;
      onImageLoad({ width: img.naturalWidth, height: img.naturalHeight });
      updateImageRect();
    },
    [onImageLoad, updateImageRect],
  );

  // ResizeObserver for zero-lag bounding box tracking
  useEffect(() => {
    updateImageRect();
    const imgEl = imgRef.current;
    if (!imgEl) return;

    const observer = new ResizeObserver(() => {
      updateImageRect();
    });
    observer.observe(imgEl);

    window.addEventListener("resize", updateImageRect);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateImageRect);
    };
  }, [updateImageRect]);

  // Pointer drag logic (stable 60fps drag without hover-thrashing or listener churn)
  const handlePointerDown = (key: CornerKey, e: React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActivePin(key);
    setSelectedPin(key);
  };

  useEffect(() => {
    if (!activePin) return;

    const targetPin = activePin;

    const onPointerMove = (e: PointerEvent) => {
      if (!imgRef.current) return;
      const imgR = imgRef.current.getBoundingClientRect();

      // Calculate percentage relative to image rendered rectangle (0% ~ 100%)
      const rawX = ((e.clientX - imgR.left) / imgR.width) * 100;
      const rawY = ((e.clientY - imgR.top) / imgR.height) * 100;

      const clampedX = Math.max(0, Math.min(100, Math.round(rawX * 10) / 10));
      const clampedY = Math.max(0, Math.min(100, Math.round(rawY * 10) / 10));

      onCornersChange({
        ...cornersRef.current,
        [targetPin]: { x: clampedX, y: clampedY },
      });
    };

    const onPointerUp = () => {
      setActivePin(null);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [activePin, onCornersChange]);

  // Keyboard nudging for sub-pixel precision
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Tab") {
        e.preventDefault();
        const keys: CornerKey[] = ["tl", "tr", "br", "bl"];
        const nextIdx = (keys.indexOf(selectedPin) + (e.shiftKey ? 3 : 1)) % 4;
        setSelectedPin(keys[nextIdx]);
        return;
      }

      const step = e.shiftKey ? 2 : 0.5;
      let dx = 0;
      let dy = 0;
      if (e.key === "ArrowLeft") dx = -step;
      else if (e.key === "ArrowRight") dx = step;
      else if (e.key === "ArrowUp") dy = -step;
      else if (e.key === "ArrowDown") dy = step;
      else if (e.key === "Escape") {
        // Reset to default 8% inset corners
        onCornersChange({
          tl: { x: 8, y: 8 },
          tr: { x: 92, y: 8 },
          br: { x: 92, y: 92 },
          bl: { x: 8, y: 92 },
        });
        e.preventDefault();
        return;
      } else if (e.key === "Enter") {
        const form = document.querySelector<HTMLFormElement>("form[data-perspective-form]");
        if (form) form.requestSubmit();
        e.preventDefault();
        return;
      } else return;

      e.preventDefault();
      const curr = corners[selectedPin];
      onCornersChange({
        ...corners,
        [selectedPin]: {
          x: Math.max(0, Math.min(100, Math.round((curr.x + dx) * 10) / 10)),
          y: Math.max(0, Math.min(100, Math.round((curr.y + dy) * 10) / 10)),
        },
      });
    };

    el.addEventListener("keydown", handleKeyDown);
    return () => el.removeEventListener("keydown", handleKeyDown);
  }, [corners, selectedPin, onCornersChange]);

  // Update loupe magnifier canvas when dragging a pin
  useEffect(() => {
    if (!activePin || !imgRef.current || !loupeCanvasRef.current) return;
    const canvas = loupeCanvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imgRef.current;
    const pin = cornersRef.current[activePin];
    const naturalX = (pin.x / 100) * img.naturalWidth;
    const naturalY = (pin.y / 100) * img.naturalHeight;

    const zoom = 2.4;
    const size = 110;
    canvas.width = size;
    canvas.height = size;

    ctx.clearRect(0, 0, size, size);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    // Draw magnified image slice centered around (naturalX, naturalY) safely clamped
    const sw = size / zoom;
    const sh = size / zoom;
    const maxSx = Math.max(0, img.naturalWidth - sw);
    const maxSy = Math.max(0, img.naturalHeight - sh);
    const sx = Math.max(0, Math.min(maxSx, naturalX - sw / 2));
    const sy = Math.max(0, Math.min(maxSy, naturalY - sh / 2));

    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, size, size);

    // Crosshair reticle in Swiss Orange (#FF4200)
    ctx.strokeStyle = "#FF4200";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    // Horizontal crosshair
    ctx.moveTo(0, size / 2);
    ctx.lineTo(size / 2 - 6, size / 2);
    ctx.moveTo(size / 2 + 6, size / 2);
    ctx.lineTo(size, size / 2);
    // Vertical crosshair
    ctx.moveTo(size / 2, 0);
    ctx.lineTo(size / 2, size / 2 - 6);
    ctx.moveTo(size / 2, size / 2 + 6);
    ctx.lineTo(size / 2, size);
    ctx.stroke();

    // Center micro dot
    ctx.fillStyle = "#FF4200";
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, 3, 0, Math.PI * 2);
    ctx.fill();
  }, [activePin, corners]);

  // Calculate pixel position on rendered screen for any corner
  const getPixelCoord = (pt: Point) => {
    return {
      x: (pt.x / 100) * imageRect.width,
      y: (pt.y / 100) * imageRect.height,
    };
  };

  const pTL = getPixelCoord(corners.tl);
  const pTR = getPixelCoord(corners.tr);
  const pBR = getPixelCoord(corners.br);
  const pBL = getPixelCoord(corners.bl);

  // Loupe position: float 70px above the active pin
  const activeCoord = activePin ? getPixelCoord(corners[activePin]) : null;

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      className="relative flex flex-col items-center justify-center w-full h-full max-w-4xl mx-auto select-none outline-none rounded-xl overflow-hidden p-2 sm:p-4"
    >
      {/* Visual Instruction Badge */}
      <div className="absolute top-3 left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/80 shadow-xs text-xs text-slate-700">
        <span className="w-2 h-2 rounded-full bg-[#FF4200] animate-pulse" />
        <span className="font-semibold text-slate-900">4점 정밀 조준 핀</span>: 모서리 십자선을 영수증/서류 꼭짓점에 맞추세요
      </div>

      {/* Main Image Viewport */}
      <div className="relative inline-flex items-center justify-center max-w-full max-h-[72vh] overflow-hidden rounded-lg bg-slate-950/5 border border-slate-200">
        <img
          ref={imgRef}
          src={imageSrc}
          alt="원근 왜곡 보정 대상 이미지"
          onLoad={handleImageLoad}
          className="block max-w-full max-h-[70vh] w-auto h-auto object-contain pointer-events-none"
          draggable={false}
        />

        {/* Dynamic SVG Perspective Quad Overlay */}
        {imageRect.width > 0 && (
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-10"
            viewBox={`0 0 ${imageRect.width} ${imageRect.height}`}
          >
            {/* Guide Grid Polygon */}
            <polygon
              points={`${pTL.x},${pTL.y} ${pTR.x},${pTR.y} ${pBR.x},${pBR.y} ${pBL.x},${pBL.y}`}
              fill="rgba(255, 66, 0, 0.12)"
              stroke="#FF4200"
              strokeWidth="2"
              strokeDasharray="6 3"
            />

            {/* Inner Diagonal Guidelines for Planar Verification */}
            <line
              x1={pTL.x}
              y1={pTL.y}
              x2={pBR.x}
              y2={pBR.y}
              stroke="rgba(255, 66, 0, 0.25)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <line
              x1={pTR.x}
              y1={pTR.y}
              x2={pBL.x}
              y2={pBL.y}
              stroke="rgba(255, 66, 0, 0.25)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
          </svg>
        )}

        {/* 4 Interactive Corner Precision Reticle Pins */}
        {imageRect.width > 0 &&
          (Object.keys(corners) as CornerKey[]).map((key) => {
            const coord = getPixelCoord(corners[key]);
            const isSelected = selectedPin === key;
            const isDragging = activePin === key;

            return (
              <div
                key={key}
                onPointerDown={(e) => handlePointerDown(key, e)}
                style={{
                  transform: `translate3d(${coord.x}px, ${coord.y}px, 0) translate(-50%, -50%)`,
                  touchAction: "none",
                }}
                className={`absolute top-0 left-0 w-11 h-11 flex items-center justify-center cursor-crosshair z-20 group select-none ${
                  isDragging ? "z-30" : ""
                }`}
                title={`${CORNER_NAMES[key].label} 조준 핀 (드래그하여 이동)`}
              >
                {/* Visual Target Reticle (Zero scale-jitter on hover) */}
                <div
                  className={`w-7 h-7 rounded-full bg-white/90 backdrop-blur-xs shadow-md border-2 flex items-center justify-center relative transition-colors duration-150 ${
                    isSelected || isDragging
                      ? "border-[#FF4200] ring-4 ring-[#FF4200]/30 shadow-orange-500/20"
                      : "border-slate-800/90 group-hover:border-[#FF4200] group-hover:ring-2 group-hover:ring-[#FF4200]/20"
                  }`}
                >
                  {/* Micro Crosshair Guide Inside Pin */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div
                      className={`w-full h-[1px] transition-colors ${
                        isSelected || isDragging ? "bg-[#FF4200]/70" : "bg-slate-400/60 group-hover:bg-[#FF4200]/60"
                      }`}
                    />
                    <div
                      className={`h-full w-[1px] absolute transition-colors ${
                        isSelected || isDragging ? "bg-[#FF4200]/70" : "bg-slate-400/60 group-hover:bg-[#FF4200]/60"
                      }`}
                    />
                  </div>

                  {/* Center Precision Target Dot */}
                  <div
                    className={`w-2 h-2 rounded-full z-10 transition-colors shadow-2xs ${
                      isSelected || isDragging
                        ? "bg-[#FF4200] ring-1 ring-white"
                        : "bg-slate-800 group-hover:bg-[#FF4200]"
                    }`}
                  />
                </div>

                {/* Corner Mini Badge */}
                <span
                  className={`absolute -top-4 px-1.5 py-0.5 rounded text-[10px] font-bold shadow-xs pointer-events-none select-none whitespace-nowrap transition-colors duration-150 ${
                    isSelected || isDragging
                      ? "bg-[#FF4200] text-white ring-1 ring-white/50"
                      : "bg-slate-900/85 text-white group-hover:bg-[#FF4200]"
                  }`}
                >
                  {CORNER_NAMES[key].badge}
                </span>
              </div>
            );
          })}

        {/* CamScanner Floating Loupe Magnifier */}
        {activePin && activeCoord && (
          <div
            style={{
              transform: `translate3d(${activeCoord.x - 55}px, ${Math.max(10, activeCoord.y - 130)}px, 0)`,
            }}
            className="absolute top-0 left-0 pointer-events-none z-40 flex flex-col items-center"
          >
            <div className="w-[110px] h-[110px] rounded-full overflow-hidden border-2 border-white shadow-2xl bg-black ring-2 ring-[#FF4200]">
              <canvas ref={loupeCanvasRef} className="w-full h-full" />
            </div>
            <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-[#FF4200] -mt-0.5 shadow-sm" />
            <span className="mt-1 px-2 py-0.5 rounded-full bg-slate-900/90 text-white text-[10px] font-mono tracking-tight shadow">
              {corners[activePin].x.toFixed(1)}%, {corners[activePin].y.toFixed(1)}%
            </span>
          </div>
        )}
      </div>

      {/* Keyboard Controls Footnote */}
      <div className="mt-2 text-center text-[11px] text-slate-600 hidden sm:block">
        <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded text-[10px] font-mono">Tab</kbd> 키로 핀 전환, <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded text-[10px] font-mono">방향키</kbd>로 0.5% 미세 조정 (Shift 누르면 2%), <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded text-[10px] font-mono">Enter</kbd>로 즉시 평탄화
      </div>
    </div>
  );
}

