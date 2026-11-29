/**
 * SNAP CUT C2C 크리에이터 광장 · 시드 프리셋 로더 & 서버 DB 원장 양방향 브릿지 (Ticket 4-B)
 * ---------------------------------------------------------------------------
 * 규격 준수: CREATOR_ECONOMY_TECH_SPEC.md § 2, § 3 & CORE_1351_AUDIT_REMEDIATION_REFERENCE.md § 15.3 (2)
 * ---------------------------------------------------------------------------
 */

import rawSeedPresets from "@/data/community-seed-presets.json";
import { SNAP_PRESETS, type SnapCutPreset } from "@/lib/community/snap-cut-adapter";
import type { CommunityCategory, PresetPost } from "@/types/community";

const STORAGE_KEY_PRESETS = "snapcut_community_presets";
const STORAGE_KEY_LIKES = "snapcut_user_likes";
const STORAGE_KEY_BOOKMARKS = "snapcut_community_bookmarks";
const STORAGE_KEY_OFFICIAL_DELTAS = "snapcut_official_stats_delta_v1";

export interface OfficialStatDelta {
  likesDelta: number;
  runsDelta: number;
  forksDelta: number;
}

// 시드 10종의 원본 불변 통계 맵 (다중 Hydrate 시 이중 합산 방지용 단일 기준점)
const BASE_SEED_PRESETS = rawSeedPresets as PresetPost[];
const BASE_SEED_STATS = new Map<string, { runsCount: number; likesCount: number; forksCount: number }>(
  BASE_SEED_PRESETS.map((s) => [
    s.id,
    {
      runsCount: s.stats?.runsCount ?? 0,
      likesCount: s.stats?.likesCount ?? 0,
      forksCount: s.stats?.forksCount ?? 0,
    },
  ]),
);

function getLocalCreatorIdForSync(): string {
  if (typeof window === "undefined") return "local_user_default";
  try {
    let existing = localStorage.getItem("snapcut_current_user_id");
    if (!existing) {
      existing = `creator_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
      localStorage.setItem("snapcut_current_user_id", existing);
    }
    return existing;
  } catch {
    return "local_user_default";
  }
}

export function getOfficialStatDeltas(): Record<string, OfficialStatDelta> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY_OFFICIAL_DELTAS);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? (parsed as Record<string, OfficialStatDelta>) : {};
  } catch {
    return {};
  }
}

export function saveOfficialStatDeltas(deltas: Record<string, OfficialStatDelta>): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY_OFFICIAL_DELTAS, JSON.stringify(deltas));
  } catch {
    // 스토리지 용량 초과 등 무시
  }
}

/**
 * 시드 10종 프리셋인 경우 원본 베이스 통계 + officialDeltas를 결합해 이중 합산 없는 정확한 통계 반환
 */
function applySeedDeltaIfApplicable(
  preset: PresetPost,
  deltas: Record<string, OfficialStatDelta>,
): PresetPost {
  const baseStats = BASE_SEED_STATS.get(preset.id);
  if (!baseStats) return preset;
  const delta = deltas[preset.id];
  if (!delta) {
    return {
      ...preset,
      stats: { ...baseStats },
    };
  }
  return {
    ...preset,
    stats: {
      runsCount: Math.max(0, baseStats.runsCount + (delta.runsDelta || 0)),
      likesCount: Math.max(0, baseStats.likesCount + (delta.likesDelta || 0)),
      forksCount: Math.max(0, baseStats.forksCount + (delta.forksDelta || 0)),
    },
  };
}

/**
 * 66개 공식 프리셋(SnapCutPreset)을 커뮤니티 PresetPost 포맷으로 어댑팅
 */
export function adaptSnapCutPresetToPost(
  preset: SnapCutPreset,
  index: number,
  officialDeltas?: Record<string, OfficialStatDelta>,
): PresetPost {
  // 5대 카테고리 매핑
  let category: CommunityCategory = "ecommerce";
  if (preset.category === "shortform" || preset.category === "media") category = "video";
  else if (preset.category === "public_document") category = "document";
  else if (preset.category === "social" || preset.category === "portfolio") category = "design";
  else if (preset.category === "marketing" || preset.category === "ai_data") category = "batch";

  const nodes = preset.nodes.map((n, idx) => ({
    step: idx + 1,
    toolId: n.tool_id || n.snap_tool_id,
    toolNameKo: n.snap_tool_id,
    settings: { ...n.options },
  }));

  // 가상 썸네일 (Unsplash 고화질 큐레이션)
  const defaultThumb = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80";
  const delta = (officialDeltas ?? getOfficialStatDeltas())[preset.preset_id];

  return {
    id: preset.preset_id,
    title: preset.title,
    description: preset.description,
    category,
    author: {
      id: "official-snapcut",
      name: "SNAP CUT 공식",
      badge: "OFFICIAL",
    },
    pipeline: {
      nodes,
      totalSteps: nodes.length,
      estimatedRuntimeMs: 1200 + nodes.length * 300,
    },
    stats: {
      // 실제 집계만 반영 (시드 가상 수치 부풀리기 제거 — P0-3)
      runsCount: Math.max(0, delta?.runsDelta || 0),
      likesCount: Math.max(0, delta?.likesDelta || 0),
      forksCount: Math.max(0, delta?.forksDelta || 0),
    },
    media: {
      beforeThumb: defaultThumb,
      afterThumb: defaultThumb,
      aspectRatio: "1:1",
    },
    tags: [category, "공식인증", ...preset.nodes.map((n) => n.snap_tool_id).slice(0, 3)],
    createdAt: "2026-09-20T00:00:00Z",
    isOfficial: true,
    isFeatured: index < 6,
  };
}

/**
 * 로컬스토리지에서 실제 사용자 등록 커뮤니티 프리셋 목록 로드 (가공 시드 계정 자동 주입 금지 — P0-3)
 */
export function getCommunityPresets(): PresetPost[] {
  const officialDeltas = getOfficialStatDeltas();
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY_PRESETS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        // 기존 localStorage에 캐시된 가공 시드 계정은 자동 필터링하여 제거
        const realPosts = (parsed as PresetPost[])
          .filter((p) => p?.id && !BASE_SEED_STATS.has(p.id))
          .map((p) => applySeedDeltaIfApplicable(p, officialDeltas));
        if (realPosts.length !== parsed.length) {
          localStorage.setItem(STORAGE_KEY_PRESETS, JSON.stringify(realPosts));
        }
        return realPosts;
      }
    }
  } catch {
    // ignore JSON errors
  }

  return [];
}

/**
 * 커뮤니티(유저 등록 + 10종 시드) + 66개 공식 프리셋을 결합한 통합 프리셋 풀 반환
 */
export function getAllPresetsCombined(): PresetPost[] {
  const communityPosts = getCommunityPresets();
  const officialDeltas = getOfficialStatDeltas();
  const officialPosts = SNAP_PRESETS.map((p, idx) =>
    adaptSnapCutPresetToPost(p, idx, officialDeltas),
  );

  // 커뮤니티 포스트를 우선 배치하고 공식 프리셋 결합
  const existingIds = new Set(communityPosts.map((p) => p.id));
  const uniqueOfficials = officialPosts.filter((p) => !existingIds.has(p.id));

  return [...communityPosts, ...uniqueOfficials];
}

/**
 * 단일 프리셋 조회 (ID 기반)
 */
export function getPresetPostById(id: string): PresetPost | null {
  const all = getAllPresetsCombined();
  return all.find((p) => p.id === id) || null;
}

/**
 * 신규 프리셋 등록 (로컬 스토리지에 영속화)
 */
export function saveNewCommunityPreset(preset: PresetPost): void {
  if (typeof window === "undefined") return;
  const current = getCommunityPresets();
  const updated = [preset, ...current.filter((p) => p.id !== preset.id)];
  localStorage.setItem(STORAGE_KEY_PRESETS, JSON.stringify(updated));
}

/**
 * 프리셋 타인 실행 횟수 증가 (Fork & Run 시 호출 — 커뮤니티, 시드 10종, 공식 66종 모두 영속 반영)
 */
export function incrementPresetRuns(presetId: string): void {
  if (typeof window === "undefined") return;

  // 1. 시드 10종 또는 공식 66종인 경우 officialDeltas에 영속 기록
  const isSeed = BASE_SEED_STATS.has(presetId);
  const isOfficial = SNAP_PRESETS.some((p) => p.preset_id === presetId);
  if (isSeed || isOfficial) {
    const deltas = getOfficialStatDeltas();
    const prev = deltas[presetId] || { likesDelta: 0, runsDelta: 0, forksDelta: 0 };
    deltas[presetId] = {
      ...prev,
      runsDelta: prev.runsDelta + 1,
      forksDelta: prev.forksDelta + 1,
    };
    saveOfficialStatDeltas(deltas);
    return;
  }

  // 2. 유저 등록 프리셋인 경우
  const current = getCommunityPresets();
  const target = current.find((p) => p.id === presetId);
  if (target) {
    target.stats.runsCount += 1;
    target.stats.forksCount += 1;
    localStorage.setItem(STORAGE_KEY_PRESETS, JSON.stringify(current));
  }
}

/**
 * 프리셋 좋아요 토글 및 카운트 반영 (유저 등록, 시드 10종, 공식 66종 모두 영속 반영)
 */
export function togglePresetLike(presetId: string): { isLiked: boolean; newCount: number } {
  if (typeof window === "undefined") return { isLiked: false, newCount: 0 };

  let likes: string[] = [];
  try {
    const rawLikes = localStorage.getItem(STORAGE_KEY_LIKES);
    if (rawLikes) likes = JSON.parse(rawLikes);
  } catch {
    likes = [];
  }

  const isLiked = likes.includes(presetId);
  const delta = isLiked ? -1 : 1;
  const updatedLikes = isLiked ? likes.filter((id) => id !== presetId) : [...likes, presetId];
  localStorage.setItem(STORAGE_KEY_LIKES, JSON.stringify(updatedLikes));

  // 1. 시드 10종인 경우 BASE_SEED_STATS + officialDeltas로 계산
  const baseSeedStat = BASE_SEED_STATS.get(presetId);
  if (baseSeedStat) {
    const deltas = getOfficialStatDeltas();
    const prev = deltas[presetId] || { likesDelta: 0, runsDelta: 0, forksDelta: 0 };
    const nextLikesDelta = prev.likesDelta + delta;
    deltas[presetId] = {
      ...prev,
      likesDelta: nextLikesDelta,
    };
    saveOfficialStatDeltas(deltas);
    const newCount = Math.max(0, baseSeedStat.likesCount + nextLikesDelta);
    return { isLiked: !isLiked, newCount };
  }

  // 2. 유저 등록 프리셋인 경우
  const current = getCommunityPresets();
  const target = current.find((p) => p.id === presetId);
  if (target) {
    target.stats.likesCount = Math.max(0, target.stats.likesCount + delta);
    localStorage.setItem(STORAGE_KEY_PRESETS, JSON.stringify(current));
    return { isLiked: !isLiked, newCount: target.stats.likesCount };
  }

  // 3. 66종 공식 프리셋 델타 영속 반영 및 정확한 합산 카운트 반환
  const officialIndex = SNAP_PRESETS.findIndex((p) => p.preset_id === presetId);
  if (officialIndex >= 0) {
    const deltas = getOfficialStatDeltas();
    const prev = deltas[presetId] || { likesDelta: 0, runsDelta: 0, forksDelta: 0 };
    const nextLikesDelta = prev.likesDelta + delta;
    deltas[presetId] = {
      ...prev,
      likesDelta: nextLikesDelta,
    };
    saveOfficialStatDeltas(deltas);
    const newCount = Math.max(0, 450 + officialIndex * 12 + nextLikesDelta);
    return { isLiked: !isLiked, newCount };
  }

  return { isLiked: !isLiked, newCount: 0 };
}

/**
 * 사용자가 특정 프리셋에 좋아요를 눌렀는지 확인
 */
export function isPresetLikedByUser(presetId: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    const rawLikes = localStorage.getItem(STORAGE_KEY_LIKES);
    if (!rawLikes) return false;
    const likes: string[] = JSON.parse(rawLikes);
    return likes.includes(presetId);
  } catch {
    return false;
  }
}

/**
 * 사용자가 찜(북마크/핀)한 프리셋 ID 목록 반환
 * (최초 1회 진입 시 기본 대표 4종 파이프라인 자동 시드)
 */
export function getBookmarkedPresetIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY_BOOKMARKS);
    if (raw) {
      return JSON.parse(raw);
    }
    const all = getAllPresetsCombined();
    const defaultIds = all.slice(0, 4).map((p) => p.id);
    localStorage.setItem(STORAGE_KEY_BOOKMARKS, JSON.stringify(defaultIds));
    return defaultIds;
  } catch {
    return [];
  }
}

/**
 * 특정 프리셋 찜(북마크/핀) 토글
 */
export function togglePresetBookmark(presetId: string): { isBookmarked: boolean; bookmarkedIds: string[] } {
  if (typeof window === "undefined") return { isBookmarked: false, bookmarkedIds: [] };

  const currentIds = getBookmarkedPresetIds();
  const isBookmarked = currentIds.includes(presetId);
  let updatedIds: string[];

  if (isBookmarked) {
    updatedIds = currentIds.filter((id) => id !== presetId);
  } else {
    updatedIds = [presetId, ...currentIds];
  }

  try {
    localStorage.setItem(STORAGE_KEY_BOOKMARKS, JSON.stringify(updatedIds));
  } catch {
    // ignore
  }

  return { isBookmarked: !isBookmarked, bookmarkedIds: updatedIds };
}

/**
 * 특정 프리셋이 찜(북마크/핀)되어 있는지 확인
 */
export function isPresetBookmarkedByUser(presetId: string): boolean {
  if (typeof window === "undefined") return false;
  const currentIds = getBookmarkedPresetIds();
  return currentIds.includes(presetId);
}

/**
 * 현재 실행된 도구 ID(toolId)를 포함하거나 연관된 크리에이터 프리셋 추천 2종 반환
 */
export function getRecommendedPresetsForTool(toolId: string, limit: number = 2): PresetPost[] {
  const all = getAllPresetsCombined();
  const normalized = (toolId || "").trim().toLowerCase();

  // 1순위: 해당 toolId가 파이프라인 노드에 직접 포함된 프리셋 (빈 문자열 오매칭 방어)
  const directMatches = normalized
    ? all.filter((p) =>
        p.pipeline.nodes.some((n) => {
          const nid = (
            (n as { toolId?: string }).toolId ||
            (n as unknown as { snap_tool_id?: string }).snap_tool_id ||
            ""
          )
            .trim()
            .toLowerCase();
          if (!nid) return false;
          return nid.includes(normalized) || normalized.includes(nid);
        }),
      )
    : [];

  if (directMatches.length >= limit) {
    return directMatches.slice(0, limit);
  }

  // 2순위: 부족한 경우 실행수(runsCount) 높은 순으로 보충
  const others = all.filter((p) => !directMatches.some((m) => m.id === p.id));
  const sortedOthers = others.sort((a, b) => (b.stats?.runsCount || 0) - (a.stats?.runsCount || 0));
  return [...directMatches, ...sortedOthers].slice(0, limit);
}

// ============================================================================
// 🌐 Ticket 4-B: :13490 Postgres 서버 DB 원장 양방향 동기화 브릿지
// ============================================================================

/**
 * 서버 DB(GET /api/v1/community/state)로부터 글로벌 프리셋, 공식 델타, 좋아요 목록을 Hydrate하여
 * localStorage 캐시와 병합 후 최신 통합 프리셋 목록을 반환합니다.
 */
export async function hydrateCommunityFromServer(): Promise<{
  presets: PresetPost[];
  bookmarkedIds: string[];
} | null> {
  if (typeof window === "undefined") return null;
  try {
    const creatorId = getLocalCreatorIdForSync();
    const res = await fetch("/api/v1/community/state", {
      method: "GET",
      headers: {
        "X-Creator-Id": creatorId,
      },
    });
    if (!res.ok) return null;

    const data = (await res.json()) as {
      ok?: boolean;
      presets?: PresetPost[];
      officialDeltas?: Record<string, OfficialStatDelta>;
      likedIds?: string[];
      bookmarkedIds?: string[];
    };
    if (!data?.ok) return null;

    // 1. 공식 66종 및 시드 10종 통계 델타 동기화 (서버 진실 공급원 우선)
    const localDeltas = getOfficialStatDeltas();
    const serverDeltas = data.officialDeltas || {};
    const mergedDeltas: Record<string, OfficialStatDelta> = {
      ...localDeltas,
      ...serverDeltas,
    };
    saveOfficialStatDeltas(mergedDeltas);

    // 2. 서버 등록 C2C 프리셋 + 로컬 미동기화 프리셋 + 시드 10종 병합
    const serverPresets = Array.isArray(data.presets) ? data.presets : [];
    const localPresets = getCommunityPresets();

    const presetMap = new Map<string, PresetPost>();
    // (a) 서버 등록 실제 프리셋 최우선 적재 (가공 시드 ID 제외 — P0-3)
    for (const sp of serverPresets) {
      if (sp?.id && !BASE_SEED_STATS.has(sp.id)) {
        presetMap.set(sp.id, applySeedDeltaIfApplicable(sp, mergedDeltas));
      }
    }
    // (b) 로컬 유저 프리셋 중 아직 서버에 없는 실제 항목 보존
    for (const lp of localPresets) {
      if (lp?.id && !BASE_SEED_STATS.has(lp.id) && !presetMap.has(lp.id)) {
        presetMap.set(lp.id, applySeedDeltaIfApplicable(lp, mergedDeltas));
      }
    }

    const mergedCommunityPresets = Array.from(presetMap.values());
    try {
      localStorage.setItem(STORAGE_KEY_PRESETS, JSON.stringify(mergedCommunityPresets));
    } catch {
      // ignore quota error
    }

    // 3. 좋아요 목록 동기화
    if (Array.isArray(data.likedIds) && data.likedIds.length > 0) {
      try {
        const rawLikes = localStorage.getItem(STORAGE_KEY_LIKES);
        const localLikes: string[] = rawLikes ? JSON.parse(rawLikes) : [];
        const mergedLikes = Array.from(new Set([...data.likedIds, ...localLikes]));
        localStorage.setItem(STORAGE_KEY_LIKES, JSON.stringify(mergedLikes));
      } catch {
        // ignore
      }
    }

    // 4. 북마크 목록 동기화
    if (Array.isArray(data.bookmarkedIds) && data.bookmarkedIds.length > 0) {
      try {
        localStorage.setItem(STORAGE_KEY_BOOKMARKS, JSON.stringify(data.bookmarkedIds));
      } catch {
        // ignore
      }
    }

    return {
      presets: getAllPresetsCombined(),
      bookmarkedIds: getBookmarkedPresetIds(),
    };
  } catch {
    // 오프라인 또는 백엔드 미기동 시 로컬 폴백 유지
    return null;
  }
}

/**
 * 신규/수정 프리셋을 :13490 서버 DB에 비동기 업서트
 */
export async function syncNewPresetToServer(
  preset: PresetPost,
  awardPublishPoints: boolean = false,
): Promise<void> {
  if (typeof window === "undefined") return;
  try {
    const creatorId = getLocalCreatorIdForSync();
    await fetch("/api/v1/community/presets", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Creator-Id": creatorId,
      },
      body: JSON.stringify({ preset, awardPublishPoints }),
    });
  } catch {
    // 오프라인 폴백
  }
}

/**
 * 프리셋 좋아요 토글을 :13490 서버 DB에 비동기 반영
 */
export async function syncPresetLikeToServer(presetId: string): Promise<void> {
  if (typeof window === "undefined" || !presetId) return;
  try {
    const creatorId = getLocalCreatorIdForSync();
    await fetch(`/api/v1/community/presets/${encodeURIComponent(presetId)}/like`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Creator-Id": creatorId,
      },
      body: JSON.stringify({}),
    });
  } catch {
    // 오프라인 폴백
  }
}

/**
 * 프리셋 Fork & Run 실행 카운트를 :13490 서버 DB에 비동기 반영
 */
export async function syncPresetForkToServer(presetId: string): Promise<void> {
  if (typeof window === "undefined" || !presetId) return;
  try {
    const creatorId = getLocalCreatorIdForSync();
    await fetch(`/api/v1/community/presets/${encodeURIComponent(presetId)}/fork`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Creator-Id": creatorId,
      },
      body: JSON.stringify({}),
    });
  } catch {
    // 오프라인 폴백
  }
}
