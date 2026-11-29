// apps/web/src/components/editor/tools/eraser-tool.tsx

import type Konva from "konva";
import { useCallback, useRef } from "react";
import { generateId } from "@/lib/utils";
import { useEditorStore } from "@/stores/editor-store";
import type { CanvasObject, LineAttrs } from "@/types/editor";

interface StrokeState {
  points: number[];
  objectId: string;
  stage: Konva.Stage;
  rafId: number | null;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function useEraserTool() {
  const strokeRef = useRef<StrokeState | null>(null);

  const flushToStore = useCallback((stroke: StrokeState) => {
    if (stroke.rafId !== null && typeof cancelAnimationFrame === "function") {
      cancelAnimationFrame(stroke.rafId);
      stroke.rafId = null;
    }
    useEditorStore.getState().updateObject(stroke.objectId, {
      points: stroke.points.slice(),
    });
  }, []);

  const handleMouseDown = useCallback((e: Konva.KonvaEventObject<MouseEvent>) => {
    const stage = e.target.getStage();
    if (!stage) return;

    const {
      activeTool,
      brushSize,
      brushOpacity,
      brushHardness,
      eraserMode,
      canvasSize,
      selection,
      zoom,
      panOffset,
    } = useEditorStore.getState();

    if (activeTool !== "eraser") return;

    const pointer = stage.getPointerPosition();
    if (!pointer) return;

    const rawX = (pointer.x - panOffset.x) / zoom;
    const rawY = (pointer.y - panOffset.y) / zoom;
    const halfBrush = brushSize / 2;

    if (
      rawX < -halfBrush ||
      rawX > canvasSize.width + halfBrush ||
      rawY < -halfBrush ||
      rawY > canvasSize.height + halfBrush
    ) {
      return;
    }

    const x = clamp(rawX, 0, canvasSize.width);
    const y = clamp(rawY, 0, canvasSize.height);

    if (selection) {
      const { bounds } = selection;
      if (
        x < bounds.x ||
        x > bounds.x + bounds.width ||
        y < bounds.y ||
        y > bounds.y + bounds.height
      ) {
        return;
      }
    }

    const id = generateId();
    const shadowBlurValue = brushSize * 0.4 * (1 - brushHardness);
    const isBlock = eraserMode === "block";
    const initialPoints = isBlock ? [x, y, x + 0.01, y] : [x, y, x, y];

    const attrs: LineAttrs = {
      points: initialPoints,
      stroke: "#000000",
      strokeWidth: brushSize,
      tension: isBlock ? 0 : 0.4,
      lineCap: isBlock ? "square" : "round",
      lineJoin: isBlock ? "miter" : "round",
      opacity: brushOpacity,
      globalCompositeOperation: "destination-out",
      ...(shadowBlurValue > 0 && {
        shadowBlur: shadowBlurValue,
        shadowColor: "#000000",
        shadowOffsetX: 0,
        shadowOffsetY: 0,
      }),
    };

    const obj: CanvasObject = {
      id,
      type: "line",
      layerId: useEditorStore.getState().activeLayerId,
      attrs,
    };

    useEditorStore.getState().addObject(obj);
    strokeRef.current = {
      points: initialPoints.slice(),
      objectId: id,
      stage,
      rafId: null,
    };
  }, []);

  const handleMouseMove = useCallback((e: Konva.KonvaEventObject<MouseEvent>) => {
    const stroke = strokeRef.current;
    if (!stroke) return;

    const stage = e.target.getStage() ?? stroke.stage;
    const pointer = stage.getPointerPosition();
    if (!pointer) return;

    const { zoom, panOffset, canvasSize, selection } = useEditorStore.getState();

    let x = clamp((pointer.x - panOffset.x) / zoom, 0, canvasSize.width);
    let y = clamp((pointer.y - panOffset.y) / zoom, 0, canvasSize.height);

    if (selection) {
      const { bounds } = selection;
      x = clamp(x, bounds.x, bounds.x + bounds.width);
      y = clamp(y, bounds.y, bounds.y + bounds.height);
    }

    const pts = stroke.points;
    const prevX = pts[pts.length - 2];
    const prevY = pts[pts.length - 1];
    const minStep = Math.max(0.5, 1.2 / Math.max(zoom, 0.25));
    if (Math.hypot(x - prevX, y - prevY) < minStep) return;

    pts.push(x, y);

    const lineNode = stage.findOne(`#${stroke.objectId}`) as Konva.Line | undefined;
    if (lineNode) {
      lineNode.points(pts);
      lineNode.getLayer()?.batchDraw();
    }

    if (stroke.rafId === null) {
      if (typeof requestAnimationFrame === "function") {
        stroke.rafId = requestAnimationFrame(() => {
          stroke.rafId = null;
          if (strokeRef.current === stroke) {
            useEditorStore.getState().updateObject(stroke.objectId, {
              points: stroke.points.slice(),
            });
          }
        });
      } else {
        useEditorStore.getState().updateObject(stroke.objectId, {
          points: stroke.points.slice(),
        });
      }
    }
  }, []);

  const handleMouseUp = useCallback(() => {
    const stroke = strokeRef.current;
    if (!stroke) return;
    strokeRef.current = null;

    flushToStore(stroke);
    useEditorStore.setState({ lastAction: "Eraser Stroke" });
  }, [flushToStore]);

  return { handleMouseDown, handleMouseMove, handleMouseUp };
}
