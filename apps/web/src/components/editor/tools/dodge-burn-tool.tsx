// apps/web/src/components/editor/tools/dodge-burn-tool.tsx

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

const DODGE_BURN_TOOLS = new Set<ToolType>(["dodge", "burn", "sponge"]);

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
  halfSize: number;
  lastX: number;
  lastY: number;
}

function getRangeFactor(
  r: number,
  g: number,
  b: number,
  range: "shadows" | "midtones" | "highlights",
): number {
  const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
  switch (range) {
    case "shadows":
      return luminance < 85 ? 1 : luminance < 160 ? Math.max(0.15, (160 - luminance) / 75) : 0.15;
    case "highlights":
      return luminance > 170 ? 1 : luminance > 95 ? Math.max(0.15, (luminance - 95) / 75) : 0.15;
    default:
      // 미드톤에서도 순백(#FFFFFF)·순흑(#000000) 픽셀이 무반응이 되지 않도록 최소 감도(0.28) 보장
      if (luminance < 64) return 0.28 + (luminance / 64) * 0.72;
      if (luminance > 192) return 0.28 + ((255 - luminance) / 63) * 0.72;
      return 1;
  }
}

function rgbToHsl(rIn: number, gIn: number, bIn: number): [number, number, number] {
  const r = rIn / 255;
  const g = gIn / 255;
  const b = bIn / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      case b:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }

  return [h, s, l];
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  if (s === 0) {
    const v = Math.round(l * 255);
    return [v, v, v];
  }

  const hue2rgb = (p: number, q: number, t: number) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };

  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;

  return [
    Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
    Math.round(hue2rgb(p, q, h) * 255),
    Math.round(hue2rgb(p, q, h - 1 / 3) * 255),
  ];
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function useDodgeBurnTool(stageRef: React.RefObject<Konva.Stage | null>) {
  const strokeRef = useRef<StrokeState | null>(null);

  const handleMouseDown = useCallback(
    (_e: Konva.KonvaEventObject<MouseEvent>) => {
      const { activeTool, brushSize, canvasSize, zoom, panOffset } = useEditorStore.getState();

      if (!DODGE_BURN_TOOLS.has(activeTool)) return;

      const stage = stageRef.current;
      if (!stage) return;

      const pointer = stage.getPointerPosition();
      if (!pointer) return;

      const rawX = Math.floor((pointer.x - panOffset.x) / zoom);
      const rawY = Math.floor((pointer.y - panOffset.y) / zoom);
      const halfSize = Math.max(1, Math.floor(brushSize / 2));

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

      // 드래그 시작 시 1회만 문서 픽셀 캡처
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

      const dirty = applyDodgeBurnDab(workingData, x, y, halfSize, canvasSize);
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
        halfSize,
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

      const { canvasSize, zoom, panOffset } = useEditorStore.getState();

      const targetX = clamp(Math.floor((pointer.x - panOffset.x) / zoom), 0, canvasSize.width - 1);
      const targetY = clamp(Math.floor((pointer.y - panOffset.y) / zoom), 0, canvasSize.height - 1);

      const dx = targetX - stroke.lastX;
      const dy = targetY - stroke.lastY;
      const dist = Math.hypot(dx, dy);
      if (dist < 0.5) return;

      const stepDist = Math.max(1, stroke.halfSize * 0.35);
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

        const dirty = applyDodgeBurnDab(
          stroke.workingData,
          sx,
          sy,
          stroke.halfSize,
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
      useEditorStore.setState({ lastAction: "Dodge/Burn Stroke" });
    } catch {
      unregisterLiveCanvas(stroke.objectId);
    }
  }, []);

  return { handleMouseDown, handleMouseMove, handleMouseUp };
}

function applyDodgeBurnDab(
  workingData: ImageData,
  centerX: number,
  centerY: number,
  halfSize: number,
  canvasSize: { width: number; height: number },
): DirtyRect | null {
  const { activeTool, dodgeBurnExposure, dodgeBurnRange, spongeMode, spongeFlow } =
    useEditorStore.getState();

  const left = Math.max(0, centerX - halfSize);
  const top = Math.max(0, centerY - halfSize);
  const right = Math.min(canvasSize.width, centerX + halfSize + 1);
  const bottom = Math.min(canvasSize.height, centerY + halfSize + 1);
  if (right <= left || bottom <= top) return null;

  const exposure = dodgeBurnExposure / 100;
  const flow = spongeFlow / 100;
  const data = workingData.data;
  const w = canvasSize.width;
  const radiusSq = halfSize * halfSize;
  const invRadius = 1 / Math.max(1, halfSize);

  for (let sy = top; sy < bottom; sy++) {
    const dy = sy - centerY;
    const rowOffset = sy * w;
    for (let sx = left; sx < right; sx++) {
      const dx = sx - centerX;
      const distSq = dx * dx + dy * dy;
      if (distSq > radiusSq) continue;

      const falloff = 1 - Math.sqrt(distSq) * invRadius * 0.6;
      const idx = (rowOffset + sx) * 4;
      let r = data[idx];
      let g = data[idx + 1];
      let b = data[idx + 2];

      if (activeTool === "dodge") {
        const factor = getRangeFactor(r, g, b, dodgeBurnRange) * falloff;
        const lift = exposure * factor * 0.22;
        r = clamp(Math.round(r + (255 - r) * lift + lift * 18), 0, 255);
        g = clamp(Math.round(g + (255 - g) * lift + lift * 18), 0, 255);
        b = clamp(Math.round(b + (255 - b) * lift + lift * 18), 0, 255);
      } else if (activeTool === "burn") {
        const factor = getRangeFactor(r, g, b, dodgeBurnRange) * falloff;
        const darken = exposure * factor * 0.22;
        r = clamp(Math.round(r * (1 - darken) - darken * 18), 0, 255);
        g = clamp(Math.round(g * (1 - darken) - darken * 18), 0, 255);
        b = clamp(Math.round(b * (1 - darken) - darken * 18), 0, 255);
      } else if (activeTool === "sponge") {
        const [h, s, l] = rgbToHsl(r, g, b);
        const delta = flow * 0.08 * falloff;
        const newS = spongeMode === "saturate" ? Math.min(1, s + delta) : Math.max(0, s - delta);
        const [nr, ng, nb] = hslToRgb(h, newS, l);
        r = nr;
        g = ng;
        b = nb;
      }

      data[idx] = r;
      data[idx + 1] = g;
      data[idx + 2] = b;
    }
  }

  return { left, top, right, bottom };
}
