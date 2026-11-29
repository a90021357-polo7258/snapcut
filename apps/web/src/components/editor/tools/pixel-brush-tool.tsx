// apps/web/src/components/editor/tools/pixel-brush-tool.tsx

import type Konva from "konva";
import { useCallback, useRef } from "react";
import { generateId } from "@/lib/utils";
import { useEditorStore } from "@/stores/editor-store";
import type { CanvasObject, ToolType } from "@/types/editor";
import {
  notifyLiveCanvasUpdated,
  registerLiveCanvas,
  unregisterLiveCanvas,
} from "../live-canvas-registry";
import { captureDocumentCanvas } from "../stage-capture";

const PIXEL_BRUSH_TOOLS = new Set<ToolType>(["blur-brush", "sharpen-brush", "smudge"]);

interface DirtyRect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

interface StrokeState {
  objectId: string;
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  workingData: ImageData;
  carryBuffer: Float32Array;
  scratchBuffer: Uint8ClampedArray;
  halfSize: number;
  brushDia: number;
  lastX: number;
  lastY: number;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function usePixelBrushTool(stageRef: React.RefObject<Konva.Stage | null>) {
  const strokeRef = useRef<StrokeState | null>(null);

  const handleMouseDown = useCallback(
    (_e: Konva.KonvaEventObject<MouseEvent>) => {
      const { activeTool, brushSize, pixelBrushStrength, canvasSize, zoom, panOffset } =
        useEditorStore.getState();

      if (!PIXEL_BRUSH_TOOLS.has(activeTool)) return;

      const stage = stageRef.current;
      if (!stage) return;

      const pointer = stage.getPointerPosition();
      if (!pointer) return;

      const rawX = Math.floor((pointer.x - panOffset.x) / zoom);
      const rawY = Math.floor((pointer.y - panOffset.y) / zoom);
      const halfSize = Math.max(1, Math.floor(brushSize / 2));

      // 브러시 반경이 문서 경계와 겹치는 영역까지는 자연스럽게 시작 허용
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

      // 드래그 시작 시점에 단 1회만 문서 해상도 픽셀 스냅샷 캡처
      const stageCanvas = captureDocumentCanvas(stage, canvasSize.width, canvasSize.height);
      const stageCtx = stageCanvas.getContext("2d", { willReadFrequently: true });
      if (!stageCtx) return;

      const workingData = stageCtx.getImageData(0, 0, canvasSize.width, canvasSize.height);

      const canvas = document.createElement("canvas");
      canvas.width = canvasSize.width;
      canvas.height = canvasSize.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.putImageData(workingData, 0, 0);

      const brushDia = halfSize * 2 + 1;
      const carryBuffer = new Float32Array(brushDia * brushDia * 4);
      const scratchBuffer = new Uint8ClampedArray(brushDia * brushDia * 4);

      // 손가락(Smudge) 도구 시작 위치의 픽셀 색상을 브러시 캐리 버퍼에 초기 적재
      if (activeTool === "smudge") {
        initSmudgeCarryBuffer(carryBuffer, workingData, x, y, halfSize, brushDia, canvasSize);
      }

      const strength = pixelBrushStrength / 100;
      const dirty = applyPixelBrushDab(
        workingData,
        carryBuffer,
        scratchBuffer,
        activeTool,
        x,
        y,
        halfSize,
        brushDia,
        strength,
        canvasSize,
      );

      if (dirty) {
        ctx.putImageData(
          workingData,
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

      strokeRef.current = {
        objectId: id,
        canvas,
        ctx,
        workingData,
        carryBuffer,
        scratchBuffer,
        halfSize,
        brushDia,
        lastX: x,
        lastY: y,
      };
    },
    [stageRef],
  );

  const handleMouseMove = useCallback(
    (_e: Konva.KonvaEventObject<MouseEvent>) => {
      const stroke = strokeRef.current;
      if (!stroke) return;

      const stage = stageRef.current;
      if (!stage) return;

      const pointer = stage.getPointerPosition();
      if (!pointer) return;

      const { activeTool, pixelBrushStrength, canvasSize, zoom, panOffset } =
        useEditorStore.getState();

      // 캔버스 경계를 넘어가더라도 멈추지 않고 가장자리를 따라 자연스럽게 클램핑
      const targetX = clamp(Math.floor((pointer.x - panOffset.x) / zoom), 0, canvasSize.width - 1);
      const targetY = clamp(Math.floor((pointer.y - panOffset.y) / zoom), 0, canvasSize.height - 1);

      const dx = targetX - stroke.lastX;
      const dy = targetY - stroke.lastY;
      const dist = Math.hypot(dx, dy);
      if (dist < 0.5) return;

      const strength = pixelBrushStrength / 100;
      const stepDist = Math.max(1, stroke.halfSize * 0.3);
      const steps = Math.max(1, Math.ceil(dist / stepDist));

      let unionLeft = canvasSize.width;
      let unionTop = canvasSize.height;
      let unionRight = 0;
      let unionBottom = 0;
      let hasDirty = false;

      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        const sx = Math.round(stroke.lastX + dx * t);
        const sy = Math.round(stroke.lastY + dy * t);

        const dirty = applyPixelBrushDab(
          stroke.workingData,
          stroke.carryBuffer,
          stroke.scratchBuffer,
          activeTool,
          sx,
          sy,
          stroke.halfSize,
          stroke.brushDia,
          strength,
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

      stroke.lastX = targetX;
      stroke.lastY = targetY;

      // 전체 캔버스가 아닌 변경된 브러시 바운딩 박스만 오프스크린 캔버스에 반영 (GPU 역읽기 0회)
      if (hasDirty && unionRight > unionLeft && unionBottom > unionTop) {
        stroke.ctx.putImageData(
          stroke.workingData,
          0,
          0,
          unionLeft,
          unionTop,
          unionRight - unionLeft,
          unionBottom - unionTop,
        );
        notifyLiveCanvasUpdated(stroke.objectId);
      }
    },
    [stageRef],
  );

  const handleMouseUp = useCallback(() => {
    const stroke = strokeRef.current;
    if (!stroke) return;
    strokeRef.current = null;

    try {
      const dataUrl = stroke.canvas.toDataURL();
      useEditorStore.getState().updateObject(stroke.objectId, { src: dataUrl });
      useEditorStore.setState({ lastAction: "Pixel Brush Stroke" });
    } catch {
      unregisterLiveCanvas(stroke.objectId);
    }
  }, []);

  return { handleMouseDown, handleMouseMove, handleMouseUp };
}

function initSmudgeCarryBuffer(
  carryBuffer: Float32Array,
  source: ImageData,
  centerX: number,
  centerY: number,
  halfSize: number,
  brushDia: number,
  canvasSize: { width: number; height: number },
): void {
  const srcData = source.data;
  const w = canvasSize.width;
  const h = canvasSize.height;

  for (let by = 0; by < brushDia; by++) {
    const sy = clamp(centerY - halfSize + by, 0, h - 1);
    for (let bx = 0; bx < brushDia; bx++) {
      const sx = clamp(centerX - halfSize + bx, 0, w - 1);
      const si = (sy * w + sx) * 4;
      const bi = (by * brushDia + bx) * 4;
      carryBuffer[bi] = srcData[si];
      carryBuffer[bi + 1] = srcData[si + 1];
      carryBuffer[bi + 2] = srcData[si + 2];
      carryBuffer[bi + 3] = srcData[si + 3];
    }
  }
}

function applyPixelBrushDab(
  workingData: ImageData,
  carryBuffer: Float32Array,
  scratchBuffer: Uint8ClampedArray,
  activeTool: ToolType,
  centerX: number,
  centerY: number,
  halfSize: number,
  brushDia: number,
  strength: number,
  canvasSize: { width: number; height: number },
): DirtyRect | null {
  const left = Math.max(0, centerX - halfSize);
  const top = Math.max(0, centerY - halfSize);
  const right = Math.min(canvasSize.width, centerX + halfSize + 1);
  const bottom = Math.min(canvasSize.height, centerY + halfSize + 1);
  const w = right - left;
  const h = bottom - top;

  if (w <= 0 || h <= 0) return null;

  if (activeTool === "smudge") {
    applySmudgeDab(
      workingData,
      carryBuffer,
      left,
      top,
      w,
      h,
      centerX,
      centerY,
      halfSize,
      brushDia,
      strength,
      canvasSize.width,
    );
  } else if (activeTool === "blur-brush") {
    applyBoxBlurDab(
      workingData,
      scratchBuffer,
      left,
      top,
      w,
      h,
      centerX,
      centerY,
      halfSize,
      strength,
      canvasSize.width,
      canvasSize.height,
    );
  } else if (activeTool === "sharpen-brush") {
    applySharpenDab(
      workingData,
      scratchBuffer,
      left,
      top,
      w,
      h,
      centerX,
      centerY,
      halfSize,
      strength,
      canvasSize.width,
      canvasSize.height,
    );
  }

  return { left, top, right, bottom };
}

function applySmudgeDab(
  workingData: ImageData,
  carryBuffer: Float32Array,
  left: number,
  top: number,
  w: number,
  h: number,
  centerX: number,
  centerY: number,
  halfSize: number,
  brushDia: number,
  strength: number,
  sourceWidth: number,
): void {
  const data = workingData.data;
  const radiusSq = halfSize * halfSize;
  const invRadius = 1 / Math.max(1, halfSize);
  const baseCarry = clamp(0.35 + strength * 0.6, 0.2, 0.96);

  for (let py = 0; py < h; py++) {
    const sy = top + py;
    const dy = sy - centerY;
    const by = dy + halfSize;
    for (let px = 0; px < w; px++) {
      const sx = left + px;
      const dx = sx - centerX;
      const distSq = dx * dx + dy * dy;
      if (distSq > radiusSq) continue;

      const bx = dx + halfSize;
      const bi = (by * brushDia + bx) * 4;
      const ci = (sy * sourceWidth + sx) * 4;

      // 브러시 외곽으로 갈수록 부드럽게 감쇠되는 페더링 적용
      const falloff = 1 - Math.sqrt(distSq) * invRadius * 0.65;
      const blend = clamp(baseCarry * falloff, 0.05, 0.95);
      const invBlend = 1 - blend;

      const nr = data[ci] * invBlend + carryBuffer[bi] * blend;
      const ng = data[ci + 1] * invBlend + carryBuffer[bi + 1] * blend;
      const nb = data[ci + 2] * invBlend + carryBuffer[bi + 2] * blend;
      const na = data[ci + 3] * invBlend + carryBuffer[bi + 3] * blend;

      // 브러시 이동 경로를 따라 색상을 자연스럽게 끌고 가도록 캐리 버퍼 동시 갱신
      carryBuffer[bi] = nr;
      carryBuffer[bi + 1] = ng;
      carryBuffer[bi + 2] = nb;
      carryBuffer[bi + 3] = na;

      data[ci] = Math.round(nr);
      data[ci + 1] = Math.round(ng);
      data[ci + 2] = Math.round(nb);
      data[ci + 3] = Math.round(na);
    }
  }
}

function applyBoxBlurDab(
  workingData: ImageData,
  scratchBuffer: Uint8ClampedArray,
  left: number,
  top: number,
  w: number,
  h: number,
  centerX: number,
  centerY: number,
  halfSize: number,
  strength: number,
  sourceWidth: number,
  sourceHeight: number,
): void {
  const data = workingData.data;
  const kernelSize = Math.max(1, Math.round(1 + strength * 3));
  const radiusSq = halfSize * halfSize;
  const blend = clamp(0.25 + strength * 0.75, 0.15, 1);

  for (let py = 0; py < h; py++) {
    const sy = top + py;
    const dy = sy - centerY;
    for (let px = 0; px < w; px++) {
      const sx = left + px;
      const dx = sx - centerX;
      const patchIdx = (py * w + px) * 4;
      const srcIdx = (sy * sourceWidth + sx) * 4;

      if (dx * dx + dy * dy > radiusSq) {
        scratchBuffer[patchIdx] = data[srcIdx];
        scratchBuffer[patchIdx + 1] = data[srcIdx + 1];
        scratchBuffer[patchIdx + 2] = data[srcIdx + 2];
        scratchBuffer[patchIdx + 3] = data[srcIdx + 3];
        continue;
      }

      let sumR = 0;
      let sumG = 0;
      let sumB = 0;
      let count = 0;

      const kyMin = Math.max(0, sy - kernelSize);
      const kyMax = Math.min(sourceHeight - 1, sy + kernelSize);
      const kxMin = Math.max(0, sx - kernelSize);
      const kxMax = Math.min(sourceWidth - 1, sx + kernelSize);

      for (let ny = kyMin; ny <= kyMax; ny++) {
        const rowOffset = ny * sourceWidth;
        for (let nx = kxMin; nx <= kxMax; nx++) {
          const si = (rowOffset + nx) * 4;
          sumR += data[si];
          sumG += data[si + 1];
          sumB += data[si + 2];
          count++;
        }
      }

      if (count > 0) {
        scratchBuffer[patchIdx] = Math.round(data[srcIdx] * (1 - blend) + (sumR / count) * blend);
        scratchBuffer[patchIdx + 1] = Math.round(
          data[srcIdx + 1] * (1 - blend) + (sumG / count) * blend,
        );
        scratchBuffer[patchIdx + 2] = Math.round(
          data[srcIdx + 2] * (1 - blend) + (sumB / count) * blend,
        );
      } else {
        scratchBuffer[patchIdx] = data[srcIdx];
        scratchBuffer[patchIdx + 1] = data[srcIdx + 1];
        scratchBuffer[patchIdx + 2] = data[srcIdx + 2];
      }
      scratchBuffer[patchIdx + 3] = data[srcIdx + 3];
    }
  }

  for (let py = 0; py < h; py++) {
    const sy = top + py;
    for (let px = 0; px < w; px++) {
      const sx = left + px;
      const patchIdx = (py * w + px) * 4;
      const dstIdx = (sy * sourceWidth + sx) * 4;
      data[dstIdx] = scratchBuffer[patchIdx];
      data[dstIdx + 1] = scratchBuffer[patchIdx + 1];
      data[dstIdx + 2] = scratchBuffer[patchIdx + 2];
      data[dstIdx + 3] = scratchBuffer[patchIdx + 3];
    }
  }
}

function applySharpenDab(
  workingData: ImageData,
  scratchBuffer: Uint8ClampedArray,
  left: number,
  top: number,
  w: number,
  h: number,
  centerX: number,
  centerY: number,
  halfSize: number,
  strength: number,
  sourceWidth: number,
  sourceHeight: number,
): void {
  const data = workingData.data;
  const factor = 0.25 + strength * 1.25;
  const radiusSq = halfSize * halfSize;

  for (let py = 0; py < h; py++) {
    const sy = top + py;
    const dy = sy - centerY;
    for (let px = 0; px < w; px++) {
      const sx = left + px;
      const dx = sx - centerX;
      const patchIdx = (py * w + px) * 4;
      const ci = (sy * sourceWidth + sx) * 4;

      if (dx * dx + dy * dy > radiusSq) {
        scratchBuffer[patchIdx] = data[ci];
        scratchBuffer[patchIdx + 1] = data[ci + 1];
        scratchBuffer[patchIdx + 2] = data[ci + 2];
        scratchBuffer[patchIdx + 3] = data[ci + 3];
        continue;
      }

      let avgR = 0;
      let avgG = 0;
      let avgB = 0;
      let count = 0;

      for (let ky = -1; ky <= 1; ky++) {
        const ny = sy + ky;
        if (ny < 0 || ny >= sourceHeight) continue;
        for (let kx = -1; kx <= 1; kx++) {
          if (kx === 0 && ky === 0) continue;
          const nx = sx + kx;
          if (nx < 0 || nx >= sourceWidth) continue;
          const ni = (ny * sourceWidth + nx) * 4;
          avgR += data[ni];
          avgG += data[ni + 1];
          avgB += data[ni + 2];
          count++;
        }
      }

      if (count > 0) {
        avgR /= count;
        avgG /= count;
        avgB /= count;
        scratchBuffer[patchIdx] = clamp(Math.round(data[ci] + factor * (data[ci] - avgR)), 0, 255);
        scratchBuffer[patchIdx + 1] = clamp(
          Math.round(data[ci + 1] + factor * (data[ci + 1] - avgG)),
          0,
          255,
        );
        scratchBuffer[patchIdx + 2] = clamp(
          Math.round(data[ci + 2] + factor * (data[ci + 2] - avgB)),
          0,
          255,
        );
      } else {
        scratchBuffer[patchIdx] = data[ci];
        scratchBuffer[patchIdx + 1] = data[ci + 1];
        scratchBuffer[patchIdx + 2] = data[ci + 2];
      }
      scratchBuffer[patchIdx + 3] = data[ci + 3];
    }
  }

  for (let py = 0; py < h; py++) {
    const sy = top + py;
    for (let px = 0; px < w; px++) {
      const sx = left + px;
      const patchIdx = (py * w + px) * 4;
      const dstIdx = (sy * sourceWidth + sx) * 4;
      data[dstIdx] = scratchBuffer[patchIdx];
      data[dstIdx + 1] = scratchBuffer[patchIdx + 1];
      data[dstIdx + 2] = scratchBuffer[patchIdx + 2];
      data[dstIdx + 3] = scratchBuffer[patchIdx + 3];
    }
  }
}
