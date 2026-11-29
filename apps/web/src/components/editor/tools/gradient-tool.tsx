// apps/web/src/components/editor/tools/gradient-tool.tsx

import type Konva from "konva";
import { useCallback, useRef, useState } from "react";
import { Circle, Group, Line } from "react-konva";
import { generateId } from "@/lib/utils";
import { useEditorStore } from "@/stores/editor-store";
import type { CanvasObject } from "@/types/editor";

interface DragState {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}

export interface GradientPreview {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  gradientType: "linear" | "radial";
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function useGradientTool() {
  const dragRef = useRef<DragState | null>(null);
  const [preview, setPreview] = useState<GradientPreview | null>(null);

  const handleMouseDown = useCallback((e: Konva.KonvaEventObject<MouseEvent>) => {
    const { activeTool, canvasSize, zoom, panOffset, gradientType } = useEditorStore.getState();

    if (activeTool !== "gradient") return;

    const stage = e.target.getStage();
    if (!stage) return;

    const pointer = stage.getPointerPosition();
    if (!pointer) return;

    const x = clamp((pointer.x - panOffset.x) / zoom, 0, canvasSize.width);
    const y = clamp((pointer.y - panOffset.y) / zoom, 0, canvasSize.height);

    dragRef.current = { startX: x, startY: y, endX: x, endY: y };
    setPreview({ startX: x, startY: y, endX: x, endY: y, gradientType });
  }, []);

  const handleMouseMove = useCallback((e: Konva.KonvaEventObject<MouseEvent>) => {
    if (!dragRef.current) return;

    const { canvasSize, zoom, panOffset, gradientType } = useEditorStore.getState();

    const stage = e.target.getStage();
    if (!stage) return;

    const pointer = stage.getPointerPosition();
    if (!pointer) return;

    let endX = clamp((pointer.x - panOffset.x) / zoom, 0, canvasSize.width);
    let endY = clamp((pointer.y - panOffset.y) / zoom, 0, canvasSize.height);
    const { startX, startY } = dragRef.current;

    if (e.evt?.shiftKey) {
      const dx = endX - startX;
      const dy = endY - startY;
      const angle = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) * (Math.PI / 4);
      const dist = Math.hypot(dx, dy);
      endX = clamp(startX + Math.cos(angle) * dist, 0, canvasSize.width);
      endY = clamp(startY + Math.sin(angle) * dist, 0, canvasSize.height);
    }

    dragRef.current.endX = endX;
    dragRef.current.endY = endY;
    setPreview({ startX, startY, endX, endY, gradientType });
  }, []);

  const handleMouseUp = useCallback((e: Konva.KonvaEventObject<MouseEvent>) => {
    const drag = dragRef.current;
    if (!drag) return;
    dragRef.current = null;
    setPreview(null);

    const {
      foregroundColor,
      backgroundColor,
      gradientType,
      gradientOpacity,
      gradientReverse,
      canvasSize,
      selection,
      zoom,
      panOffset,
    } = useEditorStore.getState();

    let endX = drag.endX;
    let endY = drag.endY;

    const stage = e.target?.getStage?.();
    const pointer = stage?.getPointerPosition();
    if (pointer) {
      endX = clamp((pointer.x - panOffset.x) / zoom, 0, canvasSize.width);
      endY = clamp((pointer.y - panOffset.y) / zoom, 0, canvasSize.height);
    }

    const { startX, startY } = drag;
    const dx = endX - startX;
    const dy = endY - startY;
    if (Math.hypot(dx, dy) < 2) {
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = canvasSize.width;
    canvas.height = canvasSize.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const color1 = gradientReverse ? backgroundColor : foregroundColor;
    const color2 = gradientReverse ? foregroundColor : backgroundColor;

    const gradient =
      gradientType === "radial"
        ? ctx.createRadialGradient(startX, startY, 0, startX, startY, Math.hypot(dx, dy))
        : ctx.createLinearGradient(startX, startY, endX, endY);

    gradient.addColorStop(0, color1);
    gradient.addColorStop(1, color2);

    ctx.fillStyle = gradient;
    if (selection) {
      const { x, y, width, height } = selection.bounds;
      ctx.fillRect(x, y, width, height);
    } else {
      ctx.fillRect(0, 0, canvasSize.width, canvasSize.height);
    }

    const dataUrl = canvas.toDataURL();

    const obj: CanvasObject = {
      id: generateId(),
      type: "image",
      layerId: useEditorStore.getState().activeLayerId,
      attrs: {
        x: 0,
        y: 0,
        width: canvasSize.width,
        height: canvasSize.height,
        rotation: 0,
        opacity: gradientOpacity,
        src: dataUrl,
      },
    };

    useEditorStore.getState().addObject(obj);
  }, []);

  return { handleMouseDown, handleMouseMove, handleMouseUp, preview };
}

/**
 * 그라디언트 드래그 중 시작점·끝점 및 반경을 시각적으로 표시하는 가이드 오버레이
 */
export function GradientPreviewOverlay({
  preview,
  zoom,
}: {
  preview: GradientPreview;
  zoom: number;
}) {
  const { startX, startY, endX, endY, gradientType } = preview;
  const invZoom = 1 / Math.max(zoom, 0.05);
  const radius = Math.hypot(endX - startX, endY - startY);

  return (
    <Group listening={false}>
      {gradientType === "radial" && radius > 2 && (
        <Circle
          x={startX}
          y={startY}
          radius={radius}
          stroke="#FF4200"
          strokeWidth={1.2 * invZoom}
          dash={[5 * invZoom, 4 * invZoom]}
          listening={false}
        />
      )}
      <Line
        points={[startX, startY, endX, endY]}
        stroke="#ffffff"
        strokeWidth={2.5 * invZoom}
        listening={false}
      />
      <Line
        points={[startX, startY, endX, endY]}
        stroke="#FF4200"
        strokeWidth={1.5 * invZoom}
        dash={[6 * invZoom, 4 * invZoom]}
        listening={false}
      />
      <Circle
        x={startX}
        y={startY}
        radius={4.5 * invZoom}
        fill="#ffffff"
        stroke="#FF4200"
        strokeWidth={1.5 * invZoom}
        listening={false}
      />
      <Circle
        x={endX}
        y={endY}
        radius={4.5 * invZoom}
        fill="#FF4200"
        stroke="#ffffff"
        strokeWidth={1.5 * invZoom}
        listening={false}
      />
    </Group>
  );
}
