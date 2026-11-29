/**
 * SNAP CUT C2C 크리에이터 광장 · 피드 상태 스토어
 * ---------------------------------------------------------------------------
 * 규격 준수: CREATOR_ECONOMY_TECH_SPEC.md § 5
 * ---------------------------------------------------------------------------
 */

import { create } from "zustand";
import {
  getAllPresetsCombined,
  saveNewCommunityPreset,
  togglePresetLike,
  isPresetLikedByUser,
  getBookmarkedPresetIds,
  togglePresetBookmark,
  isPresetBookmarkedByUser,
  hydrateCommunityFromServer,
  syncNewPresetToServer,
  syncPresetLikeToServer,
} from "@/lib/community/seed-loader";
import {
  canClaimDailyPublishReward,
  recordDailyPublishReward,
  validatePipelineSubmission,
} from "@/lib/community/pipeline-dna-validator";
import {
  getOrCreateLocalCreatorId,
  sanitizePromoUrl,
  useWalletStore,
} from "@/stores/wallet-store";
import type { CommunityCategory, PresetPost } from "@/types/community";

export type CommunitySortBy = "popular" | "recent" | "runs";
export type CommunityViewMode = "grid" | "list";
export type CuratedFilterTab = "all" | "top3" | "trending" | "official" | "bookmarked";

export interface ManagedPipeline {
  id: string;
  originSavedId: string;
  name: string;
  description?: string | null;
  transferredAt: string;
  steps: Array<{ toolId: string; settings: Record<string, unknown> }>;
  isPublished: boolean;
  publishedPresetId?: string;
  isArticleUnlocked?: boolean;
  stats?: {
    viewsCount: number;
    likesCount: number;
    runsCount: number;
    earnedPoints: number;
  };
}

const STORAGE_KEY_MANAGED = "snapcut_managed_pipelines";

function loadManagedPipelinesFromStorage(): ManagedPipeline[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY_MANAGED);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveManagedPipelinesToStorage(list: ManagedPipeline[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY_MANAGED, JSON.stringify(list));
  } catch {
    // ignore
  }
}

interface CommunityStore {
  presets: PresetPost[];
  selectedCategory: CommunityCategory;
  searchQuery: string;
  sortBy: CommunitySortBy;
  viewMode: CommunityViewMode;
  visibleCount: number;
  activePresetId: string | null;
  activeCuratedTab: CuratedFilterTab;
  bookmarkedPresetIds: string[];
  selectedPresetForDetail: PresetPost | null;
  isSubmitModalOpen: boolean;
  isTop3ModalOpen: boolean;
  isManagerModalOpen: boolean;
  managedPipelines: ManagedPipeline[];
  selectedManagedPipeline: ManagedPipeline | null;
  presetToPreFill: { title?: string; description?: string; steps: any[]; managedId?: string } | null;

  // 필터 및 검색
  setCategory: (category: CommunityCategory) => void;
  setSearchQuery: (query: string) => void;
  setSortBy: (sortBy: CommunitySortBy) => void;
  setViewMode: (mode: CommunityViewMode) => void;
  setActivePresetId: (id: string | null) => void;
  setActiveCuratedTab: (tab: CuratedFilterTab) => void;
  loadMore: () => void;
  resetVisibleCount: () => void;

  // 상세, 등록 및 Top 3 명예의 전당 모달 제어
  openDetailModal: (preset: PresetPost) => void;
  closeDetailModal: () => void;
  openSubmitModal: () => void;
  closeSubmitModal: () => void;
  openTop3Modal: () => void;
  closeTop3Modal: () => void;
  openManagerModal: () => void;
  closeManagerModal: () => void;
  selectManagedPipeline: (item: ManagedPipeline | null) => void;
  sendToManager: (saved: { id: string; name: string; description?: string | null; steps: any[] }) => void;
  deleteManagedPipeline: (id: string) => void;
  markManagedAsPublished: (managedId: string, publishedPresetId: string, awardedPoints?: number) => void;
  unlockManagedArticle: (managedId: string) => void;
  reorderManagedPipelineSteps: (pipelineId: string, newSteps: any[]) => void;
  openSubmitModalWithData: (data: { title?: string; description?: string; steps: any[]; managedId?: string }) => void;

  // 인터랙션
  toggleLike: (presetId: string) => void;
  toggleBookmark: (presetId: string) => void;
  isBookmarked: (presetId: string) => boolean;
  addNewPreset: (preset: PresetPost) => number;
  reloadPresets: () => void;
  isHydratedFromServer: boolean;
  hydrateFromServer: () => Promise<void>;

  // 연산 셀렉터
  getFilteredPresets: () => PresetPost[];
  getActivePreset: () => PresetPost | null;
}

const initialPresets = getAllPresetsCombined();

export const useCommunityStore = create<CommunityStore>((set, get) => ({
  presets: initialPresets,
  selectedCategory: "all",
  searchQuery: "",
  sortBy: "popular",
  viewMode: "list",
  visibleCount: 12,
  activePresetId: initialPresets[0]?.id || null,
  activeCuratedTab: "all",
  bookmarkedPresetIds: getBookmarkedPresetIds(),
  selectedPresetForDetail: null,
  isSubmitModalOpen: false,
  isTop3ModalOpen: false,
  isManagerModalOpen: false,
  managedPipelines: loadManagedPipelinesFromStorage(),
  selectedManagedPipeline: null,
  presetToPreFill: null,
  isHydratedFromServer: false,

  setCategory: (category) =>
    set({ selectedCategory: category, activeCuratedTab: "all", visibleCount: 12 }),
  setSearchQuery: (searchQuery) => set({ searchQuery, visibleCount: 12 }),
  setSortBy: (sortBy) => set({ sortBy }),
  setViewMode: (viewMode) => set({ viewMode }),
  setActivePresetId: (id) => set({ activePresetId: id }),
  setActiveCuratedTab: (tab) =>
    set({ activeCuratedTab: tab, selectedCategory: "all", visibleCount: 12 }),
  loadMore: () => set((state) => ({ visibleCount: state.visibleCount + 12 })),
  resetVisibleCount: () => set({ visibleCount: 12 }),

  openDetailModal: (preset) => set({ selectedPresetForDetail: preset, activePresetId: preset.id }),
  closeDetailModal: () => set({ selectedPresetForDetail: null }),
  openSubmitModal: () => set({ isSubmitModalOpen: true, presetToPreFill: null }),
  closeSubmitModal: () => set({ isSubmitModalOpen: false, presetToPreFill: null }),
  openTop3Modal: () => set({ isTop3ModalOpen: true }),
  closeTop3Modal: () => set({ isTop3ModalOpen: false }),
  openManagerModal: () => {
    const list = loadManagedPipelinesFromStorage();
    set({
      isManagerModalOpen: true,
      managedPipelines: list,
      selectedManagedPipeline: list[0] || null,
    });
  },
  closeManagerModal: () => set({ isManagerModalOpen: false }),
  selectManagedPipeline: (item) => set({ selectedManagedPipeline: item }),

  sendToManager: (saved) => {
    const existing = loadManagedPipelinesFromStorage();
    const alreadyIndex = existing.findIndex((m) => m.originSavedId === saved.id);
    const now = new Date().toISOString();

    let updated: ManagedPipeline[];
    if (alreadyIndex >= 0) {
      const item = existing[alreadyIndex];
      const refreshed: ManagedPipeline = {
        ...item,
        name: saved.name,
        description: saved.description,
        steps: saved.steps,
        transferredAt: now,
      };
      updated = [...existing];
      updated[alreadyIndex] = refreshed;
    } else {
      const newRecord: ManagedPipeline = {
        id: `mgt-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        originSavedId: saved.id,
        name: saved.name,
        description: saved.description,
        transferredAt: now,
        steps: saved.steps,
        isPublished: false,
        stats: {
          viewsCount: 1,
          likesCount: 0,
          runsCount: 0,
          earnedPoints: 0,
        },
      };
      updated = [newRecord, ...existing];
    }

    saveManagedPipelinesToStorage(updated);
    set({
      managedPipelines: updated,
      selectedManagedPipeline: updated[0] || null,
    });
  },

  deleteManagedPipeline: (id) => {
    const existing = loadManagedPipelinesFromStorage();
    const updated = existing.filter((m) => m.id !== id);
    saveManagedPipelinesToStorage(updated);
    set((state) => ({
      managedPipelines: updated,
      selectedManagedPipeline:
        state.selectedManagedPipeline?.id === id
          ? updated[0] || null
          : state.selectedManagedPipeline,
    }));
  },

  markManagedAsPublished: (managedId, publishedPresetId, awardedPoints) => {
    const existing = loadManagedPipelinesFromStorage();

    // 발행 직후 실제 초기 통계와 실제 지급 포인트(지갑 원장)를 1:1 정합화 (난수 허위 통계 금지)
    const updated = existing.map((m) =>
      m.id === managedId
        ? {
            ...m,
            isPublished: true,
            publishedPresetId,
            stats: {
              viewsCount: Math.max(1, m.stats?.viewsCount || 0),
              likesCount: Math.max(1, m.stats?.likesCount || 0),
              runsCount: Math.max(1, m.stats?.runsCount || 0),
              earnedPoints:
                typeof awardedPoints === "number"
                  ? awardedPoints
                  : (m.stats?.earnedPoints || 0),
            },
          }
        : m,
    );
    saveManagedPipelinesToStorage(updated);
    set((state) => ({
      managedPipelines: updated,
      selectedManagedPipeline:
        state.selectedManagedPipeline?.id === managedId
          ? updated.find((m) => m.id === managedId) || null
          : state.selectedManagedPipeline,
    }));
  },

  unlockManagedArticle: (managedId) => {
    const existing = loadManagedPipelinesFromStorage();
    const updated = existing.map((m) =>
      m.id === managedId ? { ...m, isArticleUnlocked: true } : m,
    );
    saveManagedPipelinesToStorage(updated);
    set((state) => ({
      managedPipelines: updated,
      selectedManagedPipeline:
        state.selectedManagedPipeline?.id === managedId
          ? updated.find((m) => m.id === managedId) || null
          : state.selectedManagedPipeline,
    }));
  },

  reorderManagedPipelineSteps: (pipelineId, newSteps) => {
    const existing = loadManagedPipelinesFromStorage();
    const updated = existing.map((m) =>
      m.id === pipelineId ? { ...m, steps: newSteps } : m
    );
    saveManagedPipelinesToStorage(updated);
    set((state) => ({
      managedPipelines: updated,
      selectedManagedPipeline:
        state.selectedManagedPipeline?.id === pipelineId
          ? { ...state.selectedManagedPipeline, steps: newSteps }
          : state.selectedManagedPipeline,
    }));
  },

  openSubmitModalWithData: (data) => {
    set({
      presetToPreFill: data,
      isSubmitModalOpen: true,
    });
  },

  toggleLike: (presetId) => {
    const { newCount } = togglePresetLike(presetId);
    void syncPresetLikeToServer(presetId);
    set((state) => ({
      presets: state.presets.map((p) =>
        p.id === presetId
          ? { ...p, stats: { ...p.stats, likesCount: newCount } }
          : p,
      ),
      selectedPresetForDetail:
        state.selectedPresetForDetail?.id === presetId
          ? {
              ...state.selectedPresetForDetail,
              stats: {
                ...state.selectedPresetForDetail.stats,
                likesCount: newCount,
              },
            }
          : state.selectedPresetForDetail,
    }));
  },

  toggleBookmark: (presetId) => {
    const { isBookmarked, bookmarkedIds } = togglePresetBookmark(presetId);
    set({ bookmarkedPresetIds: bookmarkedIds });
  },

  isBookmarked: (presetId) => {
    return get().bookmarkedPresetIds.includes(presetId);
  },

  addNewPreset: (newPreset) => {
    const currentCreatorId = getOrCreateLocalCreatorId();
    const normalizedPreset: PresetPost = {
      ...newPreset,
      author: {
        ...newPreset.author,
        id:
          newPreset.author?.id && newPreset.author.id !== "user-local"
            ? newPreset.author.id
            : currentCreatorId,
      },
    };

    // 등록 전 기존 프리셋 목록과 DNA 대조하여 트랙 판정
    const currentPresets = get().presets.filter((p) => p.id !== normalizedPreset.id);
    const validation = validatePipelineSubmission(
      normalizedPreset.pipeline.nodes.map((n) => ({ toolId: n.toolId, settings: n.settings })),
      currentPresets,
      { title: normalizedPreset.title, description: normalizedPreset.description },
      normalizedPreset.id
    );

    saveNewCommunityPreset(normalizedPreset);
    void syncNewPresetToServer(normalizedPreset, false);
    set((state) => ({
      presets: [normalizedPreset, ...state.presets.filter((p) => p.id !== normalizedPreset.id)],
      isSubmitModalOpen: false,
    }));

    // 트랙 A (신규 독창적 조합): 1일 1회 웰컴 보너스 +100P 지급
    let awardedPoints = 0;
    if (validation.track === "NEW_COMBINATION") {
      const isEligible = canClaimDailyPublishReward();
      if (isEligible) {
        recordDailyPublishReward();
        awardedPoints = 100;
        useWalletStore.getState().earnPoints(
          100,
          `🎉 [${normalizedPreset.title}] 신규 노하우 공개 일일 웰컴 보너스`,
          normalizedPreset.id
        );
      }
    }
    // 트랙 B (용도 특화 등록): 즉시 적립은 0P (포인트 파밍 방지) / 타인 실행 시 공유 링크 로열티 활성화
    return awardedPoints;
  },

  reloadPresets: () => {
    set({ presets: getAllPresetsCombined() });
    void get().hydrateFromServer();
  },

  hydrateFromServer: async () => {
    const synced = await hydrateCommunityFromServer();
    if (!synced) return;
    set((state) => ({
      presets: synced.presets,
      bookmarkedPresetIds: synced.bookmarkedIds,
      activePresetId:
        state.activePresetId && synced.presets.some((p) => p.id === state.activePresetId)
          ? state.activePresetId
          : synced.presets[0]?.id || null,
      isHydratedFromServer: true,
    }));
  },

  getActivePreset: () => {
    const { presets, activePresetId, managedPipelines } = get();
    const raw =
      (activePresetId ? presets.find((p) => p.id === activePresetId) : null) ||
      presets[0] ||
      null;
    if (!raw) return null;

    const wallet = useWalletStore.getState();
    const currentCreatorId = getOrCreateLocalCreatorId();
    const managedIds = new Set(
      managedPipelines.map((m) => m.publishedPresetId).filter(Boolean) as string[],
    );
    const isMyPreset =
      raw.author?.id === currentCreatorId ||
      managedIds.has(raw.id) ||
      ((!raw.author?.id || raw.author.id === "user-local") && raw.id.startsWith("preset-user-"));

    if (!isMyPreset) return raw;

    const profile = wallet.creatorProfile;
    const promoEligible = wallet.isPromoLinkEligible();
    const cleanUrl = promoEligible ? sanitizePromoUrl(profile?.promoUrl) : "";

    return {
      ...raw,
      isBoosted: wallet.isFeedBoostActive(),
      author: {
        ...raw.author,
        name: profile?.displayName?.trim() || raw.author.name,
        tier: wallet.tier,
        badge:
          wallet.tier === "master_seller"
            ? "MASTER"
            : wallet.tier === "pro_creator"
              ? "PRO CREATOR"
              : raw.author.badge || "COMMUNITY",
        tagline: profile?.tagline?.trim() || raw.author.tagline,
        promoLabel: cleanUrl
          ? profile?.promoLabel?.trim() || "크리에이터 대표 채널"
          : undefined,
        promoUrl: cleanUrl || undefined,
      },
    };
  },

  getFilteredPresets: () => {
    const {
      presets,
      selectedCategory,
      searchQuery,
      sortBy,
      activeCuratedTab,
      managedPipelines,
      bookmarkedPresetIds,
    } = get();
    const query = searchQuery.trim().toLowerCase();

    const wallet = useWalletStore.getState();
    const boostActive = wallet.isFeedBoostActive();
    const currentCreatorId = getOrCreateLocalCreatorId();
    const promoEligible = wallet.isPromoLinkEligible();
    const profile = wallet.creatorProfile;
    const cleanPromoUrl = promoEligible ? sanitizePromoUrl(profile?.promoUrl) : "";
    const managedPublishedIds = new Set(
      managedPipelines.map((m) => m.publishedPresetId).filter(Boolean) as string[],
    );

    const enriched = presets.map((p) => {
      const isMyPreset =
        p.author?.id === currentCreatorId ||
        managedPublishedIds.has(p.id) ||
        ((!p.author?.id || p.author.id === "user-local") && p.id.startsWith("preset-user-"));

      if (!isMyPreset) return p;

      return {
        ...p,
        isBoosted: boostActive,
        author: {
          ...p.author,
          name: profile?.displayName?.trim() || p.author.name,
          tier: wallet.tier,
          badge:
            wallet.tier === "master_seller"
              ? "MASTER"
              : wallet.tier === "pro_creator"
                ? "PRO CREATOR"
                : p.author.badge || "COMMUNITY",
          tagline: profile?.tagline?.trim() || p.author.tagline,
          promoLabel: cleanPromoUrl
            ? profile?.promoLabel?.trim() || "크리에이터 대표 채널"
            : undefined,
          promoUrl: cleanPromoUrl || undefined,
        },
      };
    });

    const sorted = enriched
      .filter((p) => {
        // 1. Curated tab filter
        if (activeCuratedTab === "official" && !p.isOfficial) return false;
        if (activeCuratedTab === "bookmarked" && !bookmarkedPresetIds.includes(p.id)) return false;

        // 2. Category filter
        const matchCategory =
          selectedCategory === "all" || p.category === selectedCategory;

        // 3. Search query
        const matchSearch =
          !query ||
          p.title.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.tags.some((t) => t.toLowerCase().includes(query)) ||
          p.author.name.toLowerCase().includes(query) ||
          p.pipeline.nodes.some((n) =>
            n.toolNameKo.toLowerCase().includes(query) ||
            n.toolId.toLowerCase().includes(query),
          );
        return matchCategory && matchSearch;
      })
      .sort((a, b) => {
        if (activeCuratedTab === "top3") {
          return (
            b.stats.runsCount * 2 +
            b.stats.likesCount -
            (a.stats.runsCount * 2 + a.stats.likesCount)
          );
        }

        // 24시간 상단 부스트가 활성화된 내 공개 프리셋 최상단 핀 고정
        if (boostActive && activeCuratedTab !== "official") {
          if (a.isBoosted && !b.isBoosted) return -1;
          if (!a.isBoosted && b.isBoosted) return 1;
        }

        if (sortBy === "popular") return b.stats.likesCount - a.stats.likesCount;
        if (sortBy === "runs") return b.stats.runsCount - a.stats.runsCount;
        // 최신순(recent) 정렬 시 유저 신규 등록 프리셋(!isOfficial)을 시드/공식 프리셋보다 우선 노출
        if (Boolean(a.isOfficial) !== Boolean(b.isOfficial)) {
          return a.isOfficial ? 1 : -1;
        }
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });

    if (activeCuratedTab === "top3") {
      return sorted.slice(0, 3);
    }

    return sorted;
  },
}));

// 브라우저 최초 마운트 시 :13490 서버 DB 원장으로부터 글로벌 프리셋/좋아요/델타 비동기 Hydrate
if (typeof window !== "undefined") {
  void useCommunityStore.getState().hydrateFromServer();
}
