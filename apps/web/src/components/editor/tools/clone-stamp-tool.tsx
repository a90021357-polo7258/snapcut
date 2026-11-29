// apps/web/src/components/editor/tools/clone-stamp-tool.tsx

import type Konva from "konva";
import { useCallback, useRef } from "react";
import { generateId } from "@/lib/utils";
import { useEditorStore } from "@/stores/editor-store";
import type { CanvasObject } from "@/types/editor";
import {
  notifyLiveCanvasUpdated,
  registerLiveCanvas,
  unregisterLiveCanvas,
} from "../live-canvas-registry";
import { captureDocumentCanvas } from "../stage-capture";

interface DirtyRect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

interface StampState {
  objectId: string;
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  sourceSnapshot: ImageData;
  outputData: ImageData;
  halfSize: number;
  lastX: number;
  lastY: number;
  offsetX: number;
  offsetY: number;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function useCloneStampTool(stageRef: React.RefObject<Konva.Stage | null>) {
  const stampRef = useRef<StampState | null>(null);
  const initialOffsetRef = useRef<{ x: number; y: number } | null>(null);
  const setCloneSource = useEditorStore((s) => s.setCloneSource);

  const handleMouseDown = useCallback(
    (e: Konva.KonvaEventObject<MouseEvent>) => {
      const {
        activeTool,
        cloneSource,
        cloneAligned,
        brushSize,
        brushOpacity,
        brushHardness,
        canvasSize,
        zoom,
        panOffset,
      } = useEditorStore.getState();

      if (activeTool !== "clone-stamp") return;

      const stage = stageRef.current;
      if (!stage) return;

      const pointer = stage.getPointerPosition();
      if (!pointer) return;

      const rawX = Math.floor((pointer.x - panOffset.x) / zoom);
      const rawY = Math.floor((pointer.y - panOffset.y) / zoom);
      const halfSize = Math.max(1, Math.floor(brushSize / 2));

      // Alt+클릭 시 복제 소스 원점 지정
      if (e.evt.altKey) {
        const sx = clamp(rawX, 0, canvasSize.width - 1);
        const sy = clamp(rawY, 0, canvasSize.height - 1);
        setCloneSource({ x: sx, y: sy, aligned: cloneAligned });
        initialOffsetRef.current = null;
        return;
      }

      if (!cloneSource) return;

      if (
        rawX < -halfSize ||
        rawX >= canvasSize.width + halfSize ||
        rawY < -halfSize ||
        rawY >= canvasSize.height + halfSize
      ) {
        return;
      }

      const x = clamp(rawX, 0, canvasSize.width - 1);
      const y = clamp(rawY, 0, canvasSize.height - 1);

      const stageCanvas = captureDocumentCanvas(stage, canvasSize.width, canvasSize.height);
      const stageCtx = stageCanvas.getContext("2d", { willReadFrequently: true });
      if (!stageCtx) return;

      const sourceSnapshot = stageCtx.getImageData(0, 0, canvasSize.width, canvasSize.height);

      const canvas = document.createElement("canvas");
      canvas.width = canvasSize.width;
      canvas.height = canvasSize.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const outputData = new ImageData(canvasSize.width, canvasSize.height);

      let offsetX: number;
      let offsetY: number;

      if (cloneAligned && initialOffsetRef.current) {
        offsetX = initialOffsetRef.current.x;
        offsetY = initialOffsetRef.current.y;
      } else {
        offsetX = cloneSource.x - x;
        offsetY = cloneSource.y - y;
        if (cloneAligned) {
          initialOffsetRef.current = { x: offsetX, y: offsetY };
        }
      }

      const dirty = paintCloneDab(
        outputData,
        sourceSnapshot,
        x,
        y,
        offsetX,
        offsetY,
        halfSize,
        brushOpacity,
        brushHardness,
        canvasSize,
      );

      if (dirty) {
        ctx.putImageData(
          outputData,
          0,
          0,
          dirty.left,
          dirty.top,
          dirty.right - dirty.left,
          dirty.bottom - dirty.top,
        );
      }

      const id = generateId();
      registerLiveCanvas(id, canvas);

      const obj: CanvasObject = {
        id,
        type: "image",
        layerId: useEditorStore.getState().activeLayerId,
        attrs: {
          x: 0,
          y: 0,
          width: canvasSize.width,
          height: canvasSize.height,
          rotation: 0,
          opacity: 1,
          src: "",
        },
      };

      useEditorStore.getState().addObject(obj);
      notifyLiveCanvasUpdated(id);

      stampRef.current = {
        objectId: id,
        canvas,
        ctx,
        sourceSnapshot,
        outputData,
        halfSize,
        lastX: x,
        lastY: y,
        offsetX,
        offsetY,
      };
    },
    [stageRef, setCloneSource],
  );

  const handleMouseMove = useCallback(
    (_e: Konva.KonvaEventObject<MouseEvent>) => {
      const stamp = stampRef.current;
      if (!stamp) return;

      const stage = stageRef.current;
      if (!stage) return;

      const pointer = stage.getPointerPosition();
      if (!pointer) return;

      const { brushOpacity, brushHardness, canvasSize, zoom, panOffset } =
        useEditorStore.getState();

      const targetX = clamp(Math.floor((pointer.x - panOffset.x) / zoom), 0, canvasSize.width - 1);
      const targetY = clamp(Math.floor((pointer.y - panOffset.y) / zoom), 0, canvasSize.height - 1);

      const dx = targetX - stamp.lastX;
      const dy = targetY - stamp.lastY;
      const dist = Math.hypot(dx, dy);
      if (dist < 0.5) return;

      const stepDist = Math.max(1, stamp.halfSize * 0.3);
      const steps = Math.max(1, Math.ceil(dist / stepDist));

      let unionLeft = canvasSize.width;
      let unionTop = canvasSize.height;
      let unionRight = 0;
      let unionBottom = 0;
      let hasDirty = false;

      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        const sx = Math.round(stamp.lastX + dx * t);
        const sy = Math.round(stamp.lastY + dy * t);

        const dirty = paintCloneDab(
          stamp.outputData,
          stamp.sourceSnapshot,
          sx,
          sy,
          stamp.offsetX,
          stamp.offsetY,
          stamp.halfSize,
          brushOpacity,
          brushHardness,
          canvasSize,
        );

        if (dirty) {
          hasDirty = true;
          if (dirty.left < unionLeft) unionLeft = dirty.left;
          if (dirty.top < unionTop) unionTop = dirty.top;
          if (dirty.right > unionRight) unionRight = dirty.right;
          if (dirty.bottom > unionBottom) unionBottom = dirty.bottom;
        }
      }

      stamp.lastX = targetX;
      stamp.lastY = targetY;

      if (hasDirty && unionRight > unionLeft && unionBottom > unionTop) {
        stamp.ctx.putImageData(
          stamp.outputData,
          0,
          0,
          unionLeft,
          unionTop,
          unionRight - unionLeft,
          unionBottom - unionTop,
        );
        notifyLiveCanvasUpdated(stamp.objectId);
      }
    },
    [stageRef],
  );

  const handleMouseUp = useCallback(() => {
    const stamp = stampRef.current;
    if (!stamp) return;
    stampRef.current = null;

    try {
      const dataUrl = stamp.canvas.toDataURL();
      useEditorStore.getState().updateObject(stamp.objectId, { src: dataUrl });
      useEditorStore.setState({ lastAction: "Clone Stamp Stroke" });
    } catch {
      unregisterLiveCanvas(stamp.objectId);
    }
  }, []);

  return { handleMouseDown, handleMouseMove, handleMouseUp };
}

function paintCloneDab(
  outputData: ImageData,
  source: ImageData,
  destX: number,
  destY: number,
  offsetX: number,
  offsetY: number,
  halfSize: number,
  opacity: number,
  hardness: number,
  canvasSize: { width: number; height: number },
): DirtyRect | null {
  const left = Math.max(0, destX - halfSize);
  const top = Math.max(0, destY - halfSize);
  const right = Math.min(canvasSize.width, destX + halfSize + 1);
  const bottom = Math.min(canvasSize.height, destY + halfSize + 1);
  if (right <= left || bottom <= top) return null;

  const srcData = source.data;
  const dstData = outputData.data;
  const w = canvasSize.width;
  const h = canvasSize.height;
  const radiusSq = halfSize * halfSize;
  const softStart = clamp(hardness, 0.1, 1);

  for (let py = top; py < bottom; py++) {
    const dy = py - destY;
    const sy = py + offsetY;
    if (sy < 0 || sy >= h) continue;

    for (let px = left; px < right; px++) {
      const dx = px - destX;
      const distSq = dx * dx + dy * dy;
      if (distSq > radiusSq) continue;

      const sx = px + offsetX;
      if (sx < 0 || sx >= w) continue;

      const normDist = Math.sqrt(distSq) / Math.max(1, halfSize);
      const feather =
        normDist <= softStart ? 1 : clamp((1 - normDist) / Math.max(0.05, 1 - softStart), 0, 1);

      const si = (sy * w + sx) * 4;
      const di = (py * w + px) * 4;

      const srcA = (srcData[si + 3] / 255) * opacity * feather;
      if (srcA <= 0) continue;

      const dstA = dstData[di + 3] / 255;
      const outA = srcA + dstA * (1 - srcA);
      if (outA <= 0) continue;

      dstData[di] = Math.round((srcData[si] * srcA + dstData[di] * dstA * (1 - srcA)) / outA);
      dstData[di + 1] = Math.round(
        (srcData[si + 1] * srcA + dstData[di + 1] * dstA * (1 - srcA)) / outA,
      );
      dstData[di + 2] = Math.round(
        (srcData[si + 2] * srcA + dstData[di + 2] * dstA * (1 - srcA)) / outA,
      );
      dstData[di + 3] = clamp(Math.round(outA * 255), 0, 255);
    }
  }

  return { left, top, right, bottom };
}
