import { create } from "zustand";
import { useWalletStore } from "@/stores/wallet-store";

export type PlanType = "free" | "day-pass" | "pro" | "business";

export const PASS_TOKEN_STORAGE_KEY = "snapcut_adfree_token";
export const PASS_EXPIRES_STORAGE_KEY = "snapcut_pass_expires_at";

interface PlanState {
  plan: PlanType;
  isPro: boolean;
  expiresAt: number | null;
  proModalOpen: boolean;
  paymentModalOpen: boolean;
  selectedPlanId: "day-pass" | "starter" | "business";
  setProModalOpen: (open: boolean) => void;
  setPaymentModalOpen: (open: boolean, planId?: "day-pass" | "starter" | "business") => void;
  setPlan: (plan: PlanType) => void;
  activatePass: (planId: string, token: string, expiresAt: number) => void;
  clearPass: () => void;
  verifyStoredPass: () => Promise<void>;
  checkBatchLimit: (fileCount: number) => boolean;
}

let expiryTimer: ReturnType<typeof setTimeout> | null = null;

function mapServerPlanId(planId: string | undefined): PlanType {
  if (planId === "day-pass") return "day-pass";
  if (planId === "starter" || planId === "pro") return "pro";
  return "free";
}

function parseTokenMeta(token: string): { planId: string; expiresAt: number } | null {
  try {
    const dotIdx = token.lastIndexOf(".");
    if (dotIdx <= 0) return null;
    const b64 = token.slice(0, dotIdx);
    const decoded = atob(b64);
    const parts = decoded.split("|");
    if (parts.length !== 4 || parts[0] !== "v2") return null;
    const expiresAt = Number.parseInt(parts[3], 10);
    if (!parts[1] || !Number.isFinite(expiresAt)) return null;
    return { planId: parts[1], expiresAt };
  } catch {
    return null;
  }
}

function clearStoredPassKeys(): void {
  try {
    localStorage.removeItem(PASS_TOKEN_STORAGE_KEY);
    localStorage.removeItem(PASS_EXPIRES_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}

function readInitialPassState(): { plan: PlanType; expiresAt: number | null } {
  try {
    const token = localStorage.getItem(PASS_TOKEN_STORAGE_KEY) || "";
    if (!token) return { plan: "free", expiresAt: null };
    const meta = parseTokenMeta(token);
    const storedExpRaw = localStorage.getItem(PASS_EXPIRES_STORAGE_KEY);
    const storedExp = storedExpRaw ? Number.parseInt(storedExpRaw, 10) : Number.NaN;
    const expiresAt = meta?.expiresAt ?? (Number.isFinite(storedExp) ? storedExp : 0);
    if (!meta || !Number.isFinite(expiresAt) || Date.now() >= expiresAt) {
      clearStoredPassKeys();
      return { plan: "free", expiresAt: null };
    }
    return { plan: mapServerPlanId(meta.planId), expiresAt };
  } catch {
    return { plan: "free", expiresAt: null };
  }
}

export const usePlanStore = create<PlanState>((set, get) => {
  const initial = readInitialPassState();

  const scheduleExpiryCheck = (expiresAt: number | null) => {
    if (expiryTimer) {
      clearTimeout(expiryTimer);
      expiryTimer = null;
    }
    if (!expiresAt) return;
    const delay = expiresAt - Date.now();
    if (delay <= 0) {
      clearStoredPassKeys();
      set({ plan: "free", isPro: false, expiresAt: null });
      return;
    }
    // 최대 setTimeout 상한(약 24.8일) 초과 시 분할 대기
    const safeDelay = Math.min(delay, 2_000_000_000);
    expiryTimer = setTimeout(() => {
      if (Date.now() >= expiresAt) {
        clearStoredPassKeys();
        set({ plan: "free", isPro: false, expiresAt: null });
      } else {
        scheduleExpiryCheck(expiresAt);
      }
    }, safeDelay);
  };

  if (initial.expiresAt) {
    scheduleExpiryCheck(initial.expiresAt);
  }

  return {
    plan: initial.plan,
    isPro: initial.plan !== "free",
    expiresAt: initial.expiresAt,
    proModalOpen: false,
    paymentModalOpen: false,
    selectedPlanId: "day-pass",

    setProModalOpen: (open: boolean) => set({ proModalOpen: open }),
    setPaymentModalOpen: (open: boolean, planId: "day-pass" | "starter" | "business" = "day-pass") =>
      set({ paymentModalOpen: open, selectedPlanId: planId }),

    setPlan: (plan: PlanType) => {
      set({ plan, isPro: plan !== "free" });
    },

    activatePass: (planId: string, token: string, expiresAt: number) => {
      const mapped = mapServerPlanId(planId);
      if (mapped === "free" || !token || Date.now() >= expiresAt) {
        clearStoredPassKeys();
        scheduleExpiryCheck(null);
        set({ plan: "free", isPro: false, expiresAt: null });
        return;
      }
      try {
        localStorage.setItem(PASS_TOKEN_STORAGE_KEY, token);
        localStorage.setItem(PASS_EXPIRES_STORAGE_KEY, String(expiresAt));
      } catch {
        // ignore storage errors
      }
      scheduleExpiryCheck(expiresAt);
      set({ plan: mapped, isPro: true, expiresAt });
    },

    clearPass: () => {
      clearStoredPassKeys();
      scheduleExpiryCheck(null);
      set({ plan: "free", isPro: false, expiresAt: null });
    },

    verifyStoredPass: async () => {
      let token = "";
      try {
        token = localStorage.getItem(PASS_TOKEN_STORAGE_KEY) || "";
      } catch {
        token = "";
      }
      if (!token) {
        get().clearPass();
        return;
      }

      const apiBase = import.meta.env.VITE_API_URL || "";
      try {
        const res = await fetch(`${apiBase}/api/v1/payments/verify-token`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token }),
        });
        if (!res.ok) return;
        const data = (await res.json()) as { valid?: boolean; planId?: string; expiresAt?: number };
        if (data.valid && data.expiresAt && Date.now() < data.expiresAt) {
          get().activatePass(data.planId || "day-pass", token, data.expiresAt);
        } else {
          get().clearPass();
        }
      } catch {
        // 일시적 네트워크 오류 시 만료 시각만 재확인
        const exp = get().expiresAt;
        if (!exp || Date.now() >= exp) {
          get().clearPass();
        }
      }
    },

    /**
     * 일괄 처리 파일 수 제한 검사
     * - 유효한 서버 검증 패스 보유자: 무제한 허용
     * - 30일 VIP 프리패스(1,000P) 활성 유저: 최대 100장 병렬 배치 허용
     * - 무료 유저: 최대 3장까지 허용 (초과 시 결제 안내 모달 오픈)
     */
    checkBatchLimit: (fileCount: number) => {
      const state = get();
      if (state.expiresAt && Date.now() >= state.expiresAt) {
        state.clearPass();
      } else if (state.isPro) {
        return true;
      }
      if (useWalletStore.getState().isVipActive() && fileCount <= 100) return true;
      if (fileCount > 3) {
        set({ paymentModalOpen: true, selectedPlanId: "day-pass" });
        return false;
      }
      return true;
    },
  };
});
