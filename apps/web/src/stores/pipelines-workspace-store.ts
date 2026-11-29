import { create } from "zustand";
import type { ArticleArchetype } from "@/lib/community/adsense-manuscript-engine";

export type PipelineWorkspaceTab = "pipelines" | "manuscript" | "guide";
export type PipelineFilter = "all" | "published" | "draft" | "unlocked";
export type PipelineInspectorTab = "steps" | "article";
export type PipelineViewMode = "grid" | "list";
export type PipelineSortMode = "recent" | "runs" | "royalty" | "name" | "steps";

interface PipelinesWorkspaceStore {
  activeWorkspaceTab: PipelineWorkspaceTab;
  setActiveWorkspaceTab: (tab: PipelineWorkspaceTab) => void;
  openManuscriptForPipeline: (pipelineId: string) => void;
  selectedPipelineId: string | null;
  setSelectedPipelineId: (id: string | null) => void;
  filter: PipelineFilter;
  setFilter: (filter: PipelineFilter) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  viewMode: PipelineViewMode;
  setViewMode: (mode: PipelineViewMode) => void;
  sortMode: PipelineSortMode;
  setSortMode: (mode: PipelineSortMode) => void;
  inspectorTab: PipelineInspectorTab;
  setInspectorTab: (tab: PipelineInspectorTab) => void;
  archetype: ArticleArchetype;
  setArchetype: (archetype: ArticleArchetype) => void;
  articleSeed: number;
  rerollArticleSeed: () => void;
}

export const usePipelinesWorkspaceStore = create<PipelinesWorkspaceStore>((set) => ({
  activeWorkspaceTab: "pipelines",
  setActiveWorkspaceTab: (activeWorkspaceTab) => set({ activeWorkspaceTab }),
  openManuscriptForPipeline: (pipelineId) =>
    set({ selectedPipelineId: pipelineId, activeWorkspaceTab: "manuscript" }),
  selectedPipelineId: null,
  setSelectedPipelineId: (id) => set({ selectedPipelineId: id }),
  filter: "all",
  setFilter: (filter) => set({ filter }),
  searchQuery: "",
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  viewMode: "list",
  setViewMode: (viewMode) => set({ viewMode }),
  sortMode: "recent",
  setSortMode: (sortMode) => set({ sortMode }),
  inspectorTab: "steps",
  setInspectorTab: (inspectorTab) => set({ inspectorTab }),
  archetype: "random",
  setArchetype: (archetype) => set({ archetype }),
  articleSeed: Date.now(),
  rerollArticleSeed: () =>
    set({ articleSeed: Date.now() + Math.floor(Math.random() * 1000) }),
}));
