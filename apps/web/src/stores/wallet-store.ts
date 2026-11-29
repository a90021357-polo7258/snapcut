/**
 * SNAP CUT C2C 크리에이터 광장 · 포인트 리워드 지갑 & 브랜드 스토어
 * ---------------------------------------------------------------------------
 * 규격 준수: CREATOR_ECONOMY_TECH_SPEC.md § 4 & 3-Deck Studio Architecture
 * ---------------------------------------------------------------------------
 */

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { trackRevenueTelemetry } from "@/lib/telemetry";
import type {
  CreatorBrandProfile,
  CreatorWalletState,
  WalletTransaction,
} from "@/types/community";

export type WalletStudioTab = "store" | "ledger" | "brand" | "guide";
export type WalletVoucherId = "adfree_24h" | "article_50p" | "boost_24h" | "vip_30d";
export type WalletLedgerFilter = "all" | "royalty" | "publish" | "article" | "spend";

const DEFAULT_CREATOR_PROFILE: CreatorBrandProfile = {
  displayName: "",
  tagline: "",
  promoLabel: "",
  promoUrl: "",
  isPromoUnlocked: false,
};

/**
 * 로컬 브라우저 고유 크리에이터 식별자 조회/생성 (자전거래 방지 및 내 프리셋 식별용)
 */
export function getOrCreateLocalCreatorId(): string {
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

/**
 * 외부 홍보 링크 URL 보안 검증 (https:// 또는 http:// 프로토콜만 허용)
 */
export function sanitizePromoUrl(rawUrl?: string | null): string {
  if (!rawUrl) return "";
  const trimmed = rawUrl.trim();
  if (!trimmed) return "";
  try {
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return "";
    return parsed.toString();
  } catch {
    return "";
  }
}

function formatDurationKo(diffMs: number): string {
  if (diffMs <= 0) return "만료됨";
  const totalMinutes = Math.max(1, Math.floor(diffMs / (1000 * 60)));
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;

  if (days > 0) {
    return `${days}일 ${hours}시간 남음`;
  }
  return `${hours}시간 ${minutes}분 남음`;
}

interface WalletStore extends CreatorWalletState {
  // 레거시 모달 호환 상태 (현재는 /wallet 3-Deck 페이지로 승격)
  isWalletModalOpen: boolean;
  openWalletModal: () => void;
  closeWalletModal: () => void;

  // 3-Deck 스튜디오 UI 동기화 상태 (비영속 런타임 뷰 상태는 기본값 유지 가능)
  activeStudioTab: WalletStudioTab;
  selectedVoucherId: WalletVoucherId;
  selectedTransactionId: string | null;
  ledgerFilter: WalletLedgerFilter;
  ledgerSearchQuery: string;
  setActiveStudioTab: (tab: WalletStudioTab) => void;
  setSelectedVoucherId: (id: WalletVoucherId) => void;
  setSelectedTransactionId: (id: string | null) => void;
  setLedgerFilter: (filter: WalletLedgerFilter) => void;
  setLedgerSearchQuery: (query: string) => void;

  // 포인트 적립 & 차감
  earnPoints: (
    amount: number,
    reason: string,
    relatedPresetId?: string,
    category?: WalletTransaction["category"],
  ) => void;
  earnRoyalty: (amount: number, presetTitle: string, presetId?: string) => void;
  spendPoints: (
    amount: number,
    reason: string,
    category?: WalletTransaction["category"],
    relatedPresetId?: string,
  ) => boolean;

  // 보상 상점 (무광고권, VIP 100장 배치 패스, 24h 피드 부스트, 외부 홍보 슬롯)
  redeemAdFree24h: () => { success: boolean; message: string };
  redeemAdFreeVip30d: () => { success: boolean; message: string };
  redeemFeedBoost24h: () => { success: boolean; message: string };
  activateAdFreePass: (hours?: number) => void;
  resetAdFreePass: () => void;

  // 크리에이터 브랜드 & 외부 채널 관리
  updateCreatorProfile: (patch: Partial<CreatorBrandProfile>) => void;
  isPromoLinkEligible: () => boolean;
  unlockPromoLinkSlot: () => { success: boolean; message: string };

  // 상태 검사 유틸
  isVipActive: () => boolean;
  getVipTimeRemaining: () => string | null;
  isAdFreeActive: () => boolean;
  getFormattedTimeRemaining: () => string | null;
  isFeedBoostActive: () => boolean;
  getFeedBoostTimeRemaining: () => string | null;

  // :13490 Postgres 서버 원장 양방향 동기화 (Ticket 4-C)
  hydrateWalletFromServer: () => Promise<void>;
  syncWalletToServer: () => Promise<void>;
}

const INITIAL_STATE: CreatorWalletState = {
  points: 0, // 실제 활동 집계만 반영 (가상 초기 포인트 없음)
  tier: "starter",
  totalEarned: 0,
  royaltyEarned: 0,
  adFreeUntil: null,
  vipUntil: null,
  isAdFreeVip: false,
  feedBoostUntil: null,
  creatorProfile: DEFAULT_CREATOR_PROFILE,
  transactions: [],
};

export const useWalletStore = create<WalletStore>()(
  persist(
    (set, get) => ({
      ...INITIAL_STATE,
      isWalletModalOpen: false,
      activeStudioTab: "store",
      selectedVoucherId: "adfree_24h",
      selectedTransactionId: null,
      ledgerFilter: "all",
      ledgerSearchQuery: "",

      openWalletModal: () => set({ isWalletModalOpen: true }),
      closeWalletModal: () => set({ isWalletModalOpen: false }),

      setActiveStudioTab: (tab) => set({ activeStudioTab: tab }),
      setSelectedVoucherId: (id) => set({ selectedVoucherId: id }),
      setSelectedTransactionId: (id) => set({ selectedTransactionId: id }),
      setLedgerFilter: (filter) => set({ ledgerFilter: filter }),
      setLedgerSearchQuery: (query) => set({ ledgerSearchQuery: query }),

      earnPoints: (amount, reason, relatedPresetId, category = "publish") => {
        if (amount <= 0) return;
        const newTx: WalletTransaction = {
          id: `tx-earn-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          type: "earn",
          category,
          amount,
          reason,
          timestamp: Date.now(),
          relatedPresetId,
        };

        set((state) => {
          const totalEarned = state.totalEarned + amount;
          const royaltyEarned =
            category === "royalty"
              ? (state.royaltyEarned || 0) + amount
              : state.royaltyEarned || 0;
          let tier = state.tier;
          if (totalEarned >= 1000) tier = "master_seller";
          else if (totalEarned >= 300) tier = "pro_creator";

          return {
            points: state.points + amount,
            totalEarned,
            royaltyEarned,
            tier,
            selectedTransactionId: newTx.id,
            transactions: [newTx, ...state.transactions],
          };
        });
        void get().syncWalletToServer();
      },

      earnRoyalty: (amount, presetTitle, presetId) => {
        get().earnPoints(
          amount,
          `🚀 '${presetTitle}' 타인 실행 프리셋 공유 환원 (+${amount}P PoE)`,
          presetId,
          "royalty",
        );
      },

      spendPoints: (amount, reason, category, relatedPresetId) => {
        const currentPoints = get().points;
        if (currentPoints < amount) return false;

        const newTx: WalletTransaction = {
          id: `tx-spend-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          type: "spend",
          category,
          amount: -amount,
          reason,
          timestamp: Date.now(),
          relatedPresetId,
        };

        set((state) => ({
          points: state.points - amount,
          selectedTransactionId: newTx.id,
          transactions: [newTx, ...state.transactions],
        }));
        void get().syncWalletToServer();
        return true;
      },

      activateAdFreePass: (hours = 24) => {
        const now = Date.now();
        const currentUntil = get().adFreeUntil || now;
        const baseTime = currentUntil > now ? currentUntil : now;
        const newUntil = baseTime + hours * 60 * 60 * 1000;
        set({ adFreeUntil: newUntil });
        void get().syncWalletToServer();
        // 유료 결제(1일 패스/구독)는 :13490 서버 서명 subscription 웹훅으로 정식 기록되므로
        // point_redeem 허위 중복 이벤트를 발송하지 않습니다.
      },

      resetAdFreePass: () => {
        set({ adFreeUntil: null, vipUntil: null, isAdFreeVip: false });
        void get().syncWalletToServer();
      },

      redeemAdFree24h: () => {
        const cost = 100;
        if (get().points < cost) {
          return {
            success: false,
            message: `포인트가 부족합니다. (필요: ${cost}P, 보유: ${get().points.toLocaleString()}P)`,
          };
        }

        const success = get().spendPoints(
          cost,
          "⚡ 24시간 다운로드 광고 완전 스킵권 교환",
          "adfree",
        );
        if (!success) return { success: false, message: "포인트 차감에 실패했습니다." };

        const now = Date.now();
        const currentUntil = get().adFreeUntil || now;
        const baseTime = currentUntil > now ? currentUntil : now;
        const newUntil = baseTime + 24 * 60 * 60 * 1000;

        set({ adFreeUntil: newUntil });
        void get().syncWalletToServer();
        trackRevenueTelemetry({
          stream_type: "point_redeem",
          slot_id: "wallet-voucher-adfree-24h",
          amount_usd: 0,
          meta: { voucher: "adfree_24h", cost, nonBillable: true },
        });
        return {
          success: true,
          message: "🎉 24시간 무광고 쾌속 다운로드 패스가 활성화되었습니다!",
        };
      },

      redeemAdFreeVip30d: () => {
        const cost = 1000;
        if (get().points < cost) {
          return {
            success: false,
            message: `포인트가 부족합니다. (필요: ${cost.toLocaleString()}P, 보유: ${get().points.toLocaleString()}P)`,
          };
        }

        const success = get().spendPoints(
          cost,
          "👑 30일 VIP 무광고 & 100장 병렬 배치 프리패스 교환",
          "vip",
        );
        if (!success) return { success: false, message: "포인트 차감에 실패했습니다." };

        const now = Date.now();
        const currentVipUntil = get().vipUntil || get().adFreeUntil || now;
        const baseVip = currentVipUntil > now ? currentVipUntil : now;
        const newVipUntil = baseVip + 30 * 24 * 60 * 60 * 1000;

        const currentAdFreeUntil = get().adFreeUntil || now;
        const newAdFreeUntil = Math.max(currentAdFreeUntil, newVipUntil);

        set({
          vipUntil: newVipUntil,
          adFreeUntil: newAdFreeUntil,
          isAdFreeVip: true,
        });
        void get().syncWalletToServer();
        trackRevenueTelemetry({
          stream_type: "point_redeem",
          slot_id: "wallet-voucher-vip-30d",
          amount_usd: 0,
          meta: { voucher: "vip_30d", cost, nonBillable: true },
        });
        return {
          success: true,
          message: "👑 30일 VIP 무광고 + 100장 대용량 병렬 배치 패스가 활성화되었습니다!",
        };
      },

      redeemFeedBoost24h: () => {
        const cost = 200;
        if (get().points < cost) {
          return {
            success: false,
            message: `포인트가 부족합니다. (필요: ${cost}P, 보유: ${get().points.toLocaleString()}P)`,
          };
        }

        const success = get().spendPoints(
          cost,
          "🚀 24시간 크리에이터 광장 피드 상단 부스트 활성화",
          "boost",
        );
        if (!success) return { success: false, message: "포인트 차감에 실패했습니다." };

        const now = Date.now();
        const currentUntil = get().feedBoostUntil || now;
        const baseTime = currentUntil > now ? currentUntil : now;
        const newUntil = baseTime + 24 * 60 * 60 * 1000;

        set({ feedBoostUntil: newUntil });
        void get().syncWalletToServer();
        trackRevenueTelemetry({
          stream_type: "point_redeem",
          slot_id: "wallet-voucher-boost-24h",
          amount_usd: 0,
          amount_krw: 0,
          meta: { voucher: "boost_24h", cost, nonBillable: true },
        });
        return {
          success: true,
          message: "🚀 24시간 광장 피드 상단 부스트가 활성화되었습니다! 내 공개 프리셋이 최상단에 노출됩니다.",
        };
      },

      updateCreatorProfile: (patch) => {
        set((state) => {
          const current = state.creatorProfile || DEFAULT_CREATOR_PROFILE;
          return {
            creatorProfile: {
              ...current,
              ...patch,
            },
          };
        });
        void get().syncWalletToServer();
      },

      isPromoLinkEligible: () => {
        const { totalEarned, tier, creatorProfile } = get();
        return (
          totalEarned >= 300 ||
          tier === "pro_creator" ||
          tier === "master_seller" ||
          Boolean(creatorProfile?.isPromoUnlocked)
        );
      },

      unlockPromoLinkSlot: () => {
        if (get().isPromoLinkEligible()) {
          return {
            success: true,
            message: "이미 외부 홍보 채널 슬롯이 활성화되어 있습니다.",
          };
        }

        const cost = 300;
        if (get().points < cost) {
          return {
            success: false,
            message: `포인트가 부족합니다. 누적 300P 달성 시 무료 개방되거나, ${cost}P로 즉시 해금할 수 있습니다.`,
          };
        }

        const ok = get().spendPoints(
          cost,
          "🔗 크리에이터 외부 홍보 채널(스마트스토어/SNS) 연결 슬롯 해금",
          "brand",
        );
        if (!ok) {
          return { success: false, message: "포인트 차감에 실패했습니다." };
        }

        set((state) => ({
          creatorProfile: {
            ...(state.creatorProfile || DEFAULT_CREATOR_PROFILE),
            isPromoUnlocked: true,
          },
        }));
        void get().syncWalletToServer();
        trackRevenueTelemetry({
          stream_type: "point_redeem",
          slot_id: "wallet-brand-promo-slot",
          amount_usd: 0,
          amount_krw: 0,
          meta: { voucher: "promo_slot", cost, nonBillable: true },
        });

        return {
          success: true,
          message: "🎉 외부 홍보 채널 연결 슬롯이 해금되었습니다!",
        };
      },

      isVipActive: () => {
        const { vipUntil, isAdFreeVip, adFreeUntil } = get();
        const now = Date.now();
        if (vipUntil && vipUntil > now) return true;
        // 기존 저장분 호환: isAdFreeVip 플래그가 켜져 있고 adFreeUntil이 유효한 경우만 인정
        if (isAdFreeVip && adFreeUntil && adFreeUntil > now) return true;
        return false;
      },

      getVipTimeRemaining: () => {
        const { vipUntil, isAdFreeVip, adFreeUntil } = get();
        const now = Date.now();
        const target =
          vipUntil && vipUntil > now
            ? vipUntil
            : isAdFreeVip && adFreeUntil && adFreeUntil > now
              ? adFreeUntil
              : null;
        if (!target) return null;
        return formatDurationKo(target - now);
      },

      isAdFreeActive: () => {
        if (get().isVipActive()) return true;
        const { adFreeUntil } = get();
        if (!adFreeUntil) return false;
        return adFreeUntil > Date.now();
      },

      getFormattedTimeRemaining: () => {
        const now = Date.now();
        if (get().isVipActive()) {
          const vipRemain = get().getVipTimeRemaining();
          return vipRemain ? `VIP ${vipRemain}` : null;
        }
        const { adFreeUntil } = get();
        if (!adFreeUntil || adFreeUntil <= now) return null;
        return formatDurationKo(adFreeUntil - now);
      },

      isFeedBoostActive: () => {
        const { feedBoostUntil } = get();
        if (!feedBoostUntil) return false;
        return feedBoostUntil > Date.now();
      },

      getFeedBoostTimeRemaining: () => {
        const { feedBoostUntil } = get();
        if (!feedBoostUntil || feedBoostUntil <= Date.now()) return null;
        return formatDurationKo(feedBoostUntil - Date.now());
      },

      syncWalletToServer: async () => {
        if (typeof window === "undefined") return;
        try {
          const creatorId = getOrCreateLocalCreatorId();
          const state = get();
          const res = await fetch("/api/v1/community/wallet", {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              "X-Creator-Id": creatorId,
            },
            body: JSON.stringify({
              wallet: {
                points: state.points,
                tier: state.tier,
                totalEarned: state.totalEarned,
                royaltyEarned: state.royaltyEarned,
                adFreeUntil: state.adFreeUntil,
                vipUntil: state.vipUntil,
                isAdFreeVip: state.isAdFreeVip,
                feedBoostUntil: state.feedBoostUntil,
                creatorProfile: state.creatorProfile,
                transactions: state.transactions,
              },
            }),
          });
          if (!res.ok) return;
          const data = (await res.json()) as {
            ok?: boolean;
            wallet?: CreatorWalletState;
          };
          if (data?.ok && data.wallet) {
            const w = data.wallet;
            set({
              points: w.points,
              tier: w.tier,
              totalEarned: w.totalEarned,
              royaltyEarned: w.royaltyEarned,
              adFreeUntil: w.adFreeUntil,
              vipUntil: w.vipUntil,
              isAdFreeVip: w.isAdFreeVip,
              feedBoostUntil: w.feedBoostUntil,
              creatorProfile: w.creatorProfile,
              transactions: w.transactions,
            });
          }
        } catch {
          // 오프라인 폴백
        }
      },

      hydrateWalletFromServer: async () => {
        await get().syncWalletToServer();
      },
    }),
    {
      name: "snapcut_creator_wallet",
      partialize: (state) => ({
        points: state.points,
        tier: state.tier,
        totalEarned: state.totalEarned,
        royaltyEarned: state.royaltyEarned,
        adFreeUntil: state.adFreeUntil,
        vipUntil: state.vipUntil,
        isAdFreeVip: state.isAdFreeVip,
        feedBoostUntil: state.feedBoostUntil,
        creatorProfile: state.creatorProfile,
        transactions: state.transactions,
      }),
    },
  ),
);

if (typeof window !== "undefined") {
  void useWalletStore.getState().hydrateWalletFromServer();
}
