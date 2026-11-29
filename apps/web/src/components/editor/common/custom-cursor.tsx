// apps/web/src/components/editor/common/custom-cursor.tsx
import type React from "react";
import { useEffect, useRef } from "react";
import { useEditorStore } from "@/stores/editor-store";
import type { ToolType } from "@/types/editor";

const TOOL_CURSORS: Record<ToolType, string> = {
  move: "default",
  "marquee-rect": "crosshair",
  "marquee-ellipse": "crosshair",
  "lasso-free": "crosshair",
  "lasso-poly": "crosshair",
  "magic-wand": "crosshair",
  crop: "crosshair",
  eyedropper: "crosshair",
  brush: "none",
  eraser: "none",
  pencil: "none",
  "clone-stamp": "none",
  dodge: "none",
  burn: "none",
  sponge: "none",
  "blur-brush": "none",
  "sharpen-brush": "none",
  smudge: "none",
  fill: "crosshair",
  gradient: "crosshair",
  "shape-rect": "crosshair",
  "shape-ellipse": "crosshair",
  "shape-line": "crosshair",
  "shape-arrow": "crosshair",
  "shape-polygon": "crosshair",
  "shape-star": "crosshair",
  text: "text",
  hand: "grab",
  zoom: "zoom-in",
  transform: "default",
  "signature-stamp": "pointer",
};

const BRUSH_CURSOR_TOOLS = new Set<ToolType>([
  "brush",
  "eraser",
  "pencil",
  "clone-stamp",
  "dodge",
  "burn",
  "sponge",
  "blur-brush",
  "sharpen-brush",
  "smudge",
]);

export function useEditorCursor(): string {
  const activeTool = useEditorStore((s) => s.activeTool);
  const isSpaceHeld = useEditorStore((s) => s.isSpaceHeld);
  if (isSpaceHeld) return "grab";
  return TOOL_CURSORS[activeTool] || "default";
}

interface BrushCursorOverlayProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * 브러시 커서 오버레이: 마우스 이동마다 EditorCanvas 전체 React 트리를 리렌더링하지 않고,
 * 컨테이너 네이티브 포인터 이벤트를 통해 DOM transform(GPU 가속)만 직접 갱신합니다.
 * 캔버스 영역 밖(좌측 툴박스, 상단 바, 우측 패널)으로 벗어나면 즉시 숨겨 경계 잔상을 방지합니다.
 */
export function BrushCursorOverlay({ containerRef }: BrushCursorOverlayProps) {
  const activeTool = useEditorStore((s) => s.activeTool);
  const brushSize = useEditorStore((s) => s.brushSize);
  const zoom = useEditorStore((s) => s.zoom);
  const sourceImageUrl = useEditorStore((s) => s.sourceImageUrl);

  const cursorRef = useRef<HTMLDivElement>(null);
  const pointerStateRef = useRef({ x: -9999, y: -9999, inside: false });

  const isBrushCursorActive = Boolean(sourceImageUrl) && BRUSH_CURSOR_TOOLS.has(activeTool);
  const displaySize = Math.max(4, brushSize * zoom);
  const displaySizeRef = useRef(displaySize);
  displaySizeRef.current = displaySize;

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !isBrushCursorActive) return;

    const applyTransform = () => {
      const el = cursorRef.current;
      if (!el) return;
      const { x, y, inside } = pointerStateRef.current;
      if (!inside) {
        el.style.opacity = "0";
        return;
      }
      const half = displaySizeRef.current / 2;
      el.style.transform = `translate3d(${x - half}px, ${y - half}px, 0)`;
      el.style.opacity = "0.85";
    };

    const handlePointerMove = (ev: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ev.clientX - rect.left;
      const y = ev.clientY - rect.top;
      const inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;
      pointerStateRef.current = { x, y, inside };
      applyTransform();
    };

    const handlePointerLeave = () => {
      pointerStateRef.current.inside = false;
      const el = cursorRef.current;
      if (el) {
        el.style.opacity = "0";
      }
    };

    container.addEventListener("pointermove", handlePointerMove, { passive: true });
    container.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    // 브러시 크기나 줌 변경 시 현재 포인터 좌표 기준으로 즉시 재정렬
    applyTransform();

    return () => {
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [containerRef, isBrushCursorActive, displaySize]);

  if (!isBrushCursorActive) return null;

  const isEraser = activeTool === "eraser";

  return (
    <div
      ref={cursorRef}
      className="pointer-events-none absolute left-0 top-0 z-50"
      style={{
        width: displaySize,
        height: displaySize,
        borderRadius: "50%",
        border: isEraser ? "1.5px dashed rgba(15, 23, 42, 0.9)" : "1.5px solid rgba(15, 23, 42, 0.9)",
        boxShadow: "0 0 0 1px rgba(255, 255, 255, 0.9)",
        opacity: 0,
        willChange: "transform, opacity",
        transform: "translate3d(-9999px, -9999px, 0)",
      }}
    />
  );
}
