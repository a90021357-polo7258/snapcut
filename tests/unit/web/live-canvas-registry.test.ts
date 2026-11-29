// @vitest-environment jsdom
import { describe, it, expect, vi } from "vitest";
import {
  registerLiveCanvas,
  getLiveCanvas,
  subscribeLiveCanvas,
  notifyLiveCanvasUpdated,
  unregisterLiveCanvas,
} from "@/components/editor/live-canvas-registry";

describe("live-canvas-registry", () => {
  it("registers, retrieves, notifies via rAF coalescing, and unregisters offscreen canvas", async () => {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;

    registerLiveCanvas("stroke-obj-1", canvas);
    expect(getLiveCanvas("stroke-obj-1")).toBe(canvas);

    const listener = vi.fn();
    const unsubscribe = subscribeLiveCanvas("stroke-obj-1", listener);

    // 연속 호출 시 단일 프레임(rAF)으로 병합되는지 확인
    notifyLiveCanvasUpdated("stroke-obj-1");
    notifyLiveCanvasUpdated("stroke-obj-1");
    notifyLiveCanvasUpdated("stroke-obj-1");

    await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));
    expect(listener).toHaveBeenCalledTimes(1);

    unsubscribe();
    notifyLiveCanvasUpdated("stroke-obj-1");
    await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));
    expect(listener).toHaveBeenCalledTimes(1);

    unregisterLiveCanvas("stroke-obj-1");
    expect(getLiveCanvas("stroke-obj-1")).toBeUndefined();
  });
});

