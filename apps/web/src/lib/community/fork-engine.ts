/**
 * SNAP CUT C2C 크리에이터 광장 · 원클릭 복제 실행 엔진 (Fork & Run Engine)
 * ---------------------------------------------------------------------------
 * 규격 준수: CREATOR_ECONOMY_TECH_SPEC.md § 3
 * ---------------------------------------------------------------------------
 */

import { useCommunityStore } from "@/stores/community-store";
import { usePipelineStore } from "@/stores/pipeline-store";
import type { PresetPost } from "@/types/community";
import { incrementPresetRuns, syncPresetForkToServer } from "./seed-loader";
import { normalizeToolIdFor1351 } from "./snap-cut-adapter";

/**
 * 프리셋의 PipelineStepNode[]를 1351 usePipelineStore의 loadSteps 규격으로 정밀 변환
 * (예: aspect-ratio-crop -> crop, resize-canvas -> resize, compress-webp -> compress)
 */
export function translatePresetToStoreSteps(preset: PresetPost) {
  return preset.pipeline.nodes.map((node) => {
    const rawId = node.toolId || (node as unknown as { snap_tool_id?: string }).snap_tool_id || "";
    return normalizeToolIdFor1351(rawId, node.settings || {});
  });
}

/**
 * 원클릭 복제 실행 (Frictionless Ingestion)
 * - 1. 기존 파이프라인 스토어에 즉시 주입
 * - 2. 로컬 백업 및 원작자 ID 추적 태깅
 * - 3. 실행 카운트 누적
 * - 4. 작업실(/automate)로 전환
 */
export function executeForkAndRun(
  preset: PresetPost,
  navigate: (path: string, options?: { state?: unknown }) => void,
): void {
  // 1. 파이프라인 스토어에 100% 무손실 로드
  const storeSteps = translatePresetToStoreSteps(preset);
  usePipelineStore.getState().loadSteps(storeSteps);

  // 2. 로컬 백업 및 원작자 ID 추적 태깅 (로열티 증명용)
  if (typeof window !== "undefined") {
    localStorage.setItem("snapcut_active_pipeline", JSON.stringify(preset.pipeline));
    localStorage.setItem("snapcut_forked_from", preset.id);
    localStorage.setItem("snapcut_forked_author", preset.author.id);
  }

  // 3. 통계 카운트 증가 및 광장 스토어/서버 DB 즉시 동기화
  incrementPresetRuns(preset.id);
  void syncPresetForkToServer(preset.id);
  useCommunityStore.getState().reloadPresets();

  // 4. 작업실로 스무스하게 전환
  navigate(`/automate?preset=${encodeURIComponent(preset.id)}&source=community`, {
    state: { forkedPresetTitle: preset.title },
  });
}
