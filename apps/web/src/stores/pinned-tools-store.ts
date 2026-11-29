import { create } from "zustand";
import { apiGet, apiPut } from "@/lib/api";

export interface FavoriteFolder {
  id: string;
  name: string;
  color: "orange" | "blue" | "emerald" | "purple" | "rose" | "amber" | "slate";
  order: number;
  createdAt: number;
}

export interface PinnedToolItem {
  toolId: string;
  folderId: string | null; // null represents '미분류' (Unclassified)
  order: number;
  note?: string;
  pinnedAt: number;
}

interface StoredFavoritesPayload {
  folders: FavoriteFolder[];
  toolItems: Record<string, PinnedToolItem>;
}

export interface PinnedToolsState {
  /** Tool ids in display order (backwards compatibility for tool cards) */
  pinnedTools: string[];
  folders: FavoriteFolder[];
  toolItems: Record<string, PinnedToolItem>;
  selectedFolderId: string | null; // null = 전체 즐겨찾기, "unclassified" = 미분류, "section:image" = 카테고리 필터, or folderId
  selectedToolId: string | null; // For Inspector (Card 3)
  searchQuery: string;
  viewMode: "grid" | "compact";
  sortMode: "custom" | "recent" | "name";

  lastConfirmed: string[];
  loaded: boolean;
  loadError: boolean;

  fetch: () => Promise<void>;
  pin: (id: string, folderId?: string | null) => void;
  unpin: (id: string) => void;
  isPinned: (id: string) => boolean;

  // Folder Operations
  createFolder: (name: string, color?: FavoriteFolder["color"]) => string;
  renameFolder: (folderId: string, newName: string) => void;
  updateFolderColor: (folderId: string, color: FavoriteFolder["color"]) => void;
  deleteFolder: (folderId: string) => void;
  reorderFolders: (orderedIds: string[]) => void;

  // Tool Operations
  moveToolToFolder: (toolId: string, folderId: string | null) => void;
  updateToolNote: (toolId: string, note: string) => void;
  reorderToolsInFolder: (folderId: string | null, orderedToolIds: string[]) => void;

  // UI state setters
  setSelectedFolderId: (id: string | null) => void;
  setSelectedToolId: (id: string | null) => void;
  setSearchQuery: (query: string) => void;
  setViewMode: (mode: "grid" | "compact") => void;
  setSortMode: (mode: "custom" | "recent" | "name") => void;
}

const FAVORITES_STORAGE_KEY = "snapotter-favorites-workspace-v1";

function loadFromLocalStorage(): StoredFavoritesPayload {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        return {
          folders: Array.isArray(parsed.folders) ? parsed.folders : [],
          toolItems: parsed.toolItems && typeof parsed.toolItems === "object" ? parsed.toolItems : {},
        };
      }
    }
  } catch (err) {
    console.warn("Failed to load favorites from localStorage:", err);
  }
  return { folders: [], toolItems: {} };
}

function saveToLocalStorage(folders: FavoriteFolder[], toolItems: Record<string, PinnedToolItem>) {
  try {
    localStorage.setItem(
      FAVORITES_STORAGE_KEY,
      JSON.stringify({ folders, toolItems })
    );
  } catch (err) {
    console.warn("Failed to save favorites to localStorage:", err);
  }
}

let inFlight: Promise<void> | null = null;
let writeQueue: Promise<void> = Promise.resolve();

function isStringArray(v: unknown): v is string[] {
  return Array.isArray(v) && v.every((x) => typeof x === "string");
}

function sameArray(a: string[], b: string[]): boolean {
  return a.length === b.length && a.every((x, i) => x === b[i]);
}

export function flushPinnedWrites(): Promise<void> {
  return writeQueue;
}

// Initial Local Load
const initialLocal = loadFromLocalStorage();
const initialPinnedTools = Object.keys(initialLocal.toolItems);

export const usePinnedToolsStore = create<PinnedToolsState>((set, get) => {
  function persistChanges(newFolders: FavoriteFolder[], newToolItems: Record<string, PinnedToolItem>) {
    saveToLocalStorage(newFolders, newToolItems);
    const pinIds = Object.keys(newToolItems);
    set({
      folders: newFolders,
      toolItems: newToolItems,
      pinnedTools: pinIds,
    });
    enqueueWrite();
  }

  function enqueueWrite() {
    writeQueue = writeQueue.then(async () => {
      const snapshot = get().pinnedTools;
      if (sameArray(snapshot, get().lastConfirmed)) return;
      try {
        await apiPut("/v1/preferences", { pinnedTools: snapshot });
        set({ lastConfirmed: snapshot });
      } catch {
        // Local-first: If server write fails, keep local state intact
      }
    });
  }

  return {
    pinnedTools: initialPinnedTools,
    folders: initialLocal.folders,
    toolItems: initialLocal.toolItems,
    selectedFolderId: null,
    selectedToolId: null,
    searchQuery: "",
    viewMode: "grid",
    sortMode: "custom",
    lastConfirmed: initialPinnedTools,
    loaded: true,
    loadError: false,

    fetch: async () => {
      if (inFlight) return inFlight;

      inFlight = (async () => {
        try {
          const data = await apiGet<{ preferences: Record<string, unknown> }>("/v1/preferences");
          const raw = data.preferences?.pinnedTools;
          const remotePins = isStringArray(raw) ? raw : [];

          // Merge server pins with local state
          const { folders, toolItems } = get();
          const updatedItems = { ...toolItems };
          let changed = false;

          for (const toolId of remotePins) {
            if (!updatedItems[toolId]) {
              updatedItems[toolId] = {
                toolId,
                folderId: null,
                order: Object.keys(updatedItems).length,
                pinnedAt: Date.now(),
              };
              changed = true;
            }
          }

          if (changed) {
            saveToLocalStorage(folders, updatedItems);
          }

          set({
            pinnedTools: Object.keys(updatedItems),
            toolItems: updatedItems,
            lastConfirmed: remotePins,
            loaded: true,
            loadError: false,
          });
        } catch {
          set({ loaded: true, loadError: false });
        }
      })();

      try {
        await inFlight;
      } finally {
        inFlight = null;
      }
    },

    pin: (id, folderId = null) => {
      const { folders, toolItems } = get();
      if (toolItems[id]) return;

      const nextOrder = Object.values(toolItems).filter((t) => t.folderId === folderId).length;
      const updatedItems = {
        ...toolItems,
        [id]: {
          toolId: id,
          folderId,
          order: nextOrder,
          pinnedAt: Date.now(),
        },
      };

      persistChanges(folders, updatedItems);
    },

    unpin: (id) => {
      const { folders, toolItems, selectedToolId } = get();
      if (!toolItems[id]) return;

      const updatedItems = { ...toolItems };
      delete updatedItems[id];

      persistChanges(folders, updatedItems);
      if (selectedToolId === id) {
        set({ selectedToolId: null });
      }
    },

    isPinned: (id) => Boolean(get().toolItems[id]),

    createFolder: (name, color = "orange") => {
      const { folders, toolItems } = get();
      const trimmed = name.trim();
      if (!trimmed) return "";

      const newFolder: FavoriteFolder = {
        id: `folder_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        name: trimmed,
        color,
        order: folders.length,
        createdAt: Date.now(),
      };

      const updatedFolders = [...folders, newFolder];
      persistChanges(updatedFolders, toolItems);
      set({ selectedFolderId: newFolder.id });
      return newFolder.id;
    },

    renameFolder: (folderId, newName) => {
      const { folders, toolItems } = get();
      const trimmed = newName.trim();
      if (!trimmed) return;

      const updatedFolders = folders.map((f) =>
        f.id === folderId ? { ...f, name: trimmed } : f
      );
      persistChanges(updatedFolders, toolItems);
    },

    updateFolderColor: (folderId, color) => {
      const { folders, toolItems } = get();
      const updatedFolders = folders.map((f) =>
        f.id === folderId ? { ...f, color } : f
      );
      persistChanges(updatedFolders, toolItems);
    },

    deleteFolder: (folderId) => {
      const { folders, toolItems, selectedFolderId } = get();
      const updatedFolders = folders.filter((f) => f.id !== folderId);

      // Move items in this folder to unclassified
      const updatedItems: Record<string, PinnedToolItem> = {};
      Object.entries(toolItems).forEach(([tId, item]) => {
        if (item.folderId === folderId) {
          updatedItems[tId] = { ...item, folderId: null };
        } else {
          updatedItems[tId] = item;
        }
      });

      persistChanges(updatedFolders, updatedItems);
      if (selectedFolderId === folderId) {
        set({ selectedFolderId: null });
      }
    },

    reorderFolders: (orderedIds) => {
      const { folders, toolItems } = get();
      const idMap = new Map(orderedIds.map((id, index) => [id, index]));
      const updatedFolders = [...folders].sort((a, b) => {
        const orderA = idMap.get(a.id) ?? 999;
        const orderB = idMap.get(b.id) ?? 999;
        return orderA - orderB;
      }).map((f, i) => ({ ...f, order: i }));

      persistChanges(updatedFolders, toolItems);
    },

    moveToolToFolder: (toolId, folderId) => {
      const { folders, toolItems } = get();
      const current = toolItems[toolId];
      if (!current) return;

      const nextOrder = Object.values(toolItems).filter((t) => t.folderId === folderId).length;
      const updatedItems = {
        ...toolItems,
        [toolId]: {
          ...current,
          folderId,
          order: nextOrder,
        },
      };

      persistChanges(folders, updatedItems);
    },

    updateToolNote: (toolId, note) => {
      const { folders, toolItems } = get();
      const current = toolItems[toolId];
      if (!current) return;

      const updatedItems = {
        ...toolItems,
        [toolId]: {
          ...current,
          note,
        },
      };

      persistChanges(folders, updatedItems);
    },

    reorderToolsInFolder: (folderId, orderedToolIds) => {
      const { folders, toolItems } = get();
      const idMap = new Map(orderedToolIds.map((id, index) => [id, index]));

      const updatedItems: Record<string, PinnedToolItem> = {};
      Object.entries(toolItems).forEach(([tId, item]) => {
        if (item.folderId === folderId) {
          const newOrder = idMap.get(tId) ?? item.order;
          updatedItems[tId] = { ...item, order: newOrder };
        } else {
          updatedItems[tId] = item;
        }
      });

      persistChanges(folders, updatedItems);
    },

    setSelectedFolderId: (id) => set({ selectedFolderId: id }),
    setSelectedToolId: (id) => set({ selectedToolId: id }),
    setSearchQuery: (query) => set({ searchQuery: query }),
    setViewMode: (mode) => set({ viewMode: mode }),
    setSortMode: (mode) => set({ sortMode: mode }),
  };
});
