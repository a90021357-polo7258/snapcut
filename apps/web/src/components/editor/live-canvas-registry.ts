// apps/web/src/components/editor/live-canvas-registry.ts

/**
 * 픽셀 기반 브러시 도구(흐림/선명하게/손가락, 닷지/번/스펀지, 복제 도장) 드래그 중
 * 매 마우스 이동마다 고비용 toDataURL() 인코딩이나 Zustand 전체 객체 배열 복제를 일으키지 않고
 * 오프스크린 HTMLCanvasElement를 Konva Image 노드에 직접 연결해 60fps로 즉시 리페인트하기 위한 레지스트리
 */

const liveCanvasMap = new Map<string, HTMLCanvasElement>();
const listenersMap = new Map<string, Set<() => void>>();
const pendingRafMap = new Map<string, number>();

export function registerLiveCanvas(objectId: string, canvas: HTMLCanvasElement): void {
  liveCanvasMap.set(objectId, canvas);
}

export function getLiveCanvas(objectId: string): HTMLCanvasElement | undefined {
  return liveCanvasMap.get(objectId);
}

export function subscribeLiveCanvas(objectId: string, listener: () => void): () => void {
  let set = listenersMap.get(objectId);
  if (!set) {
    set = new Set();
    listenersMap.set(objectId, set);
  }
  set.add(listener);

  return () => {
    const current = listenersMap.get(objectId);
    if (!current) return;
    current.delete(listener);
    if (current.size === 0) {
      listenersMap.delete(objectId);
    }
  };
}

export function notifyLiveCanvasUpdated(objectId: string): void {
  if (pendingRafMap.has(objectId)) return;

  const flush = () => {
    pendingRafMap.delete(objectId);
    const listeners = listenersMap.get(objectId);
    if (!listeners) return;
    for (const fn of listeners) {
      fn();
    }
  };

  if (typeof requestAnimationFrame === "function") {
    const rafId = requestAnimationFrame(flush);
    pendingRafMap.set(objectId, rafId);
  } else {
    flush();
  }
}

export function unregisterLiveCanvas(objectId: string): void {
  const rafId = pendingRafMap.get(objectId);
  if (rafId !== undefined && typeof cancelAnimationFrame === "function") {
    cancelAnimationFrame(rafId);
  }
  pendingRafMap.delete(objectId);
  liveCanvasMap.delete(objectId);
}

