import { create } from "zustand";

type ConnectionStatus = "connected" | "disconnected" | "reconnected" | "offline";

interface ConnectionState {
  status: ConnectionStatus;
  failedSince: number | null;
  lastHealthCheck: number | null;
  consecutiveFailures: number;

  setDisconnected: () => void;
  setOffline: () => void;
  setOnline: () => void;
  checkHealth: () => Promise<void>;
  startPolling: () => void;
  stopPolling: () => void;
  refreshStaleData: () => Promise<void>;
}

let pollingInterval: ReturnType<typeof setInterval> | null = null;

export const useConnectionStore = create<ConnectionState>((set, get) => ({
  status: "connected",
  failedSince: null,
  lastHealthCheck: null,

  consecutiveFailures: 0,

  setDisconnected: () => {
    const current = get();
    if (current.status === "disconnected") return;
    set({
      status: "disconnected",
      failedSince: current.failedSince ?? Date.now(),
    });
  },

  setOffline: () => {
    set({ status: "offline", failedSince: get().failedSince ?? Date.now() });
  },

  setOnline: () => {
    if (get().status !== "offline") return;
    set({ status: "disconnected" });
  },

  checkHealth: async () => {
    try {
      const res = await fetch("/api/v1/health", { signal: AbortSignal.timeout(2000) });
      if (res.ok) {
        const current = get().status;
        set({ consecutiveFailures: 0 });
        if (current === "disconnected" || current === "offline") {
          set({ status: "reconnected", lastHealthCheck: Date.now(), failedSince: null });
        } else {
          set({ lastHealthCheck: Date.now() });
        }
      } else {
        const fails = get().consecutiveFailures + 1;
        set({ consecutiveFailures: fails });
        if (get().status === "connected") {
          get().setDisconnected();
        }
        // 3회 이상 실패 시 과도한 폴링 방지를 위해 주기적 폴링 중단 (WASM 독립 모드 유지)
        if (fails >= 3) {
          get().stopPolling();
        }
      }
    } catch {
      const fails = get().consecutiveFailures + 1;
      set({ consecutiveFailures: fails });
      if (get().status === "connected") {
        get().setDisconnected();
      }
      if (fails >= 3) {
        get().stopPolling();
      }
    }
  },

  startPolling: () => {
    if (pollingInterval) return;
    pollingInterval = setInterval(() => {
      get().checkHealth();
    }, 3000);
  },

  stopPolling: () => {
    if (pollingInterval) {
      clearInterval(pollingInterval);
      pollingInterval = null;
    }
  },

  refreshStaleData: async () => {
    const { useSettingsStore } = await import("@/stores/settings-store");
    const { useFeaturesStore } = await import("@/stores/features-store");

    useSettingsStore.setState({ loaded: false });
    await Promise.allSettled([
      useSettingsStore.getState().fetch(),
      useFeaturesStore.getState().refresh(),
    ]);
  },
}));
