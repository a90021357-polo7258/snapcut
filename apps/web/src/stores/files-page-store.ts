import { create } from "zustand";
import type { UserFile } from "@/lib/api";
import {
  deleteVaultFiles,
  exportVaultZip,
  getVaultFiles,
  getVaultStorageEstimate,
  saveVaultFiles,
} from "@/lib/local-vault-db";

interface FilesPageState {
  files: UserFile[];
  total: number;
  selectedFileId: string | null;
  checkedIds: Set<string>;
  activeTab: "recent" | "upload";
  searchQuery: string;
  loading: boolean;
  uploadProgress: number | null;
  error: string | null;
  storageUsage: { usedBytes: number; quotaBytes: number; percentage: number };

  fetchFiles: () => Promise<void>;
  uploadFiles: (files: File[]) => Promise<void>;
  deleteChecked: () => Promise<void>;
  exportZip: (ids?: string[]) => Promise<void>;
  selectFile: (id: string | null) => void;
  toggleChecked: (id: string) => void;
  toggleCheckAll: () => void;
  setSearchQuery: (q: string) => void;
  setActiveTab: (tab: "recent" | "upload") => void;
}

export const useFilesPageStore = create<FilesPageState>((set, get) => ({
  files: [],
  total: 0,
  selectedFileId: null,
  checkedIds: new Set(),
  activeTab: "recent",
  searchQuery: "",
  loading: false,
  uploadProgress: null,
  error: null,
  storageUsage: { usedBytes: 0, quotaBytes: 0, percentage: 0 },

  fetchFiles: async () => {
    set({ loading: true, error: null });
    try {
      const { searchQuery } = get();
      const [result, storageUsage] = await Promise.all([
        getVaultFiles({ search: searchQuery || undefined, limit: 200 }),
        getVaultStorageEstimate(),
      ]);
      set({
        files: result.files,
        total: result.total,
        storageUsage,
        loading: false,
      });
    } catch (err) {
      set({ error: err instanceof Error ? err.message : "Failed to load files from local vault", loading: false });
    }
  },

  uploadFiles: async (files) => {
    set({ loading: true, error: null, uploadProgress: 10 });
    try {
      set({ uploadProgress: 50 });
      await saveVaultFiles(files);
      set({ uploadProgress: 100 });
      await get().fetchFiles();
      set({ activeTab: "recent", uploadProgress: null });
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : "Local vault save failed",
        loading: false,
        uploadProgress: null,
      });
    }
  },

  deleteChecked: async () => {
    const { checkedIds } = get();
    if (checkedIds.size === 0) return;
    set({ loading: true, error: null });
    try {
      await deleteVaultFiles(Array.from(checkedIds));
      set({ checkedIds: new Set(), selectedFileId: null });
      await get().fetchFiles();
    } catch (err) {
      set({ error: err instanceof Error ? err.message : "Delete failed", loading: false });
    }
  },

  exportZip: async (explicitIds?: string[]) => {
    const { checkedIds } = get();
    try {
      const ids = explicitIds ?? (checkedIds.size > 0 ? Array.from(checkedIds) : undefined);
      const zipBlob = await exportVaultZip(ids);
      const url = URL.createObjectURL(zipBlob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `snapcut-vault-backup-${new Date().toISOString().slice(0, 10)}.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      set({ error: err instanceof Error ? err.message : "ZIP export failed" });
    }
  },

  selectFile: (id) => set({ selectedFileId: id }),
  toggleChecked: (id) => {
    const { checkedIds } = get();
    const next = new Set(checkedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    set({ checkedIds: next });
  },
  toggleCheckAll: () => {
    const { files, checkedIds } = get();
    set({
      checkedIds: checkedIds.size === files.length ? new Set() : new Set(files.map((f) => f.id)),
    });
  },
  setSearchQuery: (q) => set({ searchQuery: q }),
  setActiveTab: (tab) => set({ activeTab: tab }),
}));
