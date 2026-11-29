import { create } from "zustand";
import { usePlanStore } from "@/stores/plan-store";
import { useWalletStore } from "@/stores/wallet-store";

export type QuotaTier = "ANONYMOUS" | "REGISTERED" | "PRO";

export interface QuotaStatus {
  tier: QuotaTier;
  limit: number;
  used: number;
  remaining: number;
  isUnlimited: boolean;
  canExecute: boolean;
  dateKey: string;
}

const STORAGE_KEY = "snapotter_daily_quota_v1";

export const QUOTA_LIMITS = {
  ANONYMOUS: 10,
  REGISTERED: 25,
  PRO: Infinity,
} as const;

function getTodayKey(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

interface StoredQuotaData {
  date: string;
  count: number;
  lastUsedTool?: string;
  lastUsedAt?: string;
}

function loadStoredData(): StoredQuotaData {
  const today = getTodayKey();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { date: today, count: 0 };
    }
    const parsed = JSON.parse(raw) as StoredQuotaData;
    if (parsed.date !== today || typeof parsed.count !== "number" || isNaN(parsed.count)) {
      return { date: today, count: 0 };
    }
    return parsed;
  } catch {
    return { date: today, count: 0 };
  }
}

function saveStoredData(data: StoredQuotaData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // 로컬 스토리지 쓰기 실패(시크릿 모드 쿼터 한도 초과 등) 시 조용히 무시
  }
}

interface DailyQuotaState {
  quotaModalOpen: boolean;
  currentCount: number;
  setQuotaModalOpen: (open: boolean) => void;
  getQuotaStatus: (isAuthenticated?: boolean) => QuotaStatus;
  canExecuteTool: (isAuthenticated?: boolean) => boolean;
  consumeQuota: (toolId?: string, isAuthenticated?: boolean) => boolean;
  markQuotaExhausted: (limit?: number) => void;
  resetQuotaForTesting: () => void;
  syncFromStorage: () => void;
}

export const useDailyQuotaStore = create<DailyQuotaState>((set, get) => {
  const initialData = loadStoredData();

  return {
    quotaModalOpen: false,
    currentCount: initialData.count,

    setQuotaModalOpen: (open: boolean) => set({ quotaModalOpen: open }),

    syncFromStorage: () => {
      const data = loadStoredData();
      set({ currentCount: data.count });
    },

    getQuotaStatus: (isAuthenticated = false): QuotaStatus => {
      const wallet = useWalletStore.getState();
      const hasUnlimitedPass =
        usePlanStore.getState().isPro || wallet.isVipActive() || wallet.isAdFreeActive();
      const today = getTodayKey();
      const data = loadStoredData();

      if (hasUnlimitedPass) {
        return {
          tier: "PRO",
          limit: QUOTA_LIMITS.PRO,
          used: data.count,
          remaining: Infinity,
          isUnlimited: true,
          canExecute: true,
          dateKey: today,
        };
      }

      const tier: QuotaTier = isAuthenticated ? "REGISTERED" : "ANONYMOUS";
      const limit = isAuthenticated ? QUOTA_LIMITS.REGISTERED : QUOTA_LIMITS.ANONYMOUS;
      const used = data.count;
      const remaining = Math.max(0, limit - used);

      return {
        tier,
        limit,
        used,
        remaining,
        isUnlimited: false,
        canExecute: remaining > 0,
        dateKey: today,
      };
    },

    canExecuteTool: (isAuthenticated = false): boolean => {
      const status = get().getQuotaStatus(isAuthenticated);
      return status.canExecute;
    },

    /**
     * 작업 실행 시 쿼터를 1회 차감합니다.
     * 한도 초과 시 자동으로 쿼터 안내 모달을 띄우고 false를 반환합니다.
     */
    consumeQuota: (toolId?: string, isAuthenticated = false): boolean => {
      const wallet = useWalletStore.getState();
      const hasUnlimitedPass =
        usePlanStore.getState().isPro || wallet.isVipActive() || wallet.isAdFreeActive();
      if (hasUnlimitedPass) {
        // PRO 구독자 및 지갑 VIP/무광고 바우처 활성 유저는 무제한 통과
        return true;
      }

      const today = getTodayKey();
      const current = loadStoredData();
      const limit = isAuthenticated ? QUOTA_LIMITS.REGISTERED : QUOTA_LIMITS.ANONYMOUS;

      if (current.count >= limit) {
        set({ quotaModalOpen: true });
        return false;
      }

      const nextCount = current.count + 1;
      const updated: StoredQuotaData = {
        date: today,
        count: nextCount,
        lastUsedTool: toolId,
        lastUsedAt: new Date().toISOString(),
      };
      saveStoredData(updated);
      set({ currentCount: nextCount });

      return true;
    },

    markQuotaExhausted: (limit?: number) => {
      const today = getTodayKey();
      const targetCount =
        typeof limit === "number" && Number.isFinite(limit) && limit > 0
          ? limit
          : QUOTA_LIMITS.ANONYMOUS;
      const updated: StoredQuotaData = {
        date: today,
        count: targetCount,
        lastUsedAt: new Date().toISOString(),
      };
      saveStoredData(updated);
      set({ currentCount: targetCount, quotaModalOpen: true });
    },

    resetQuotaForTesting: () => {
      const today = getTodayKey();
      const empty: StoredQuotaData = { date: today, count: 0 };
      saveStoredData(empty);
      set({ currentCount: 0, quotaModalOpen: false });
    },
  };
});

