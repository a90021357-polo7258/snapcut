import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Crown,
  ExternalLink,
  FileText,
  Gift,
  Link2,
  Lock,
  ReceiptText,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Unlock,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { isKoreanLocale } from "@/lib/community/community-i18n";
import {
  SNAP_CARD_ACTIVE_CLASS,
  SNAP_CARD_HOVER_CLASS,
  SNAP_EASE_EXPO,
  SNAP_ROW_HOVER_CLASS,
} from "@/lib/motion-tokens";
import { cn } from "@/lib/utils";
import { useCommunityStore } from "@/stores/community-store";
import {
  sanitizePromoUrl,
  useWalletStore,
  type WalletLedgerFilter,
  type WalletVoucherId,
} from "@/stores/wallet-store";
import type { WalletTransaction } from "@/types/community";

/**
 * 레거시 이중 대괄호([[카테고리] 제목]) 및 잔여 괄호를 깔끔하게 정제합니다.
 */
function formatTxReason(raw: string, isKo: boolean): string {
  if (!raw) return "";
  if (!isKo) {
    if (raw.includes("웰컴 축하 리워드")) return "🎉 SNAP CUT Creator Welcome Reward";
    if (raw.includes("로열티")) return "PoE Execution Royalty";
  }
  return raw
    .replace(/\[(\[[^\]]+\][^\]]*)\]/g, "$1")
    .replace(/\[\[/g, "[")
    .replace(/\]\]/g, "]")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * 트랜잭션 카테고리를 소비자 친화적인 분류명으로 변환합니다.
 */
function getTxCategoryLabel(tx: WalletTransaction, isKo: boolean): string {
  if (tx.category === "royalty" || tx.reason.includes("로열티")) return isKo ? "PoE 실행 로열티" : "PoE Royalty";
  if (tx.category === "welcome" || tx.reason.includes("웰컴")) return isKo ? "웰컴 축하 리워드" : "Welcome Reward";
  if (tx.category === "publish") return isKo ? "파이프라인 공개 보너스" : "Publish Bonus";
  if (tx.category === "article" || tx.reason.includes("원고")) return isKo ? "애드센스 원고 해금" : "Article Unlock";
  if (tx.category === "adfree") return isKo ? "24h 무광고 패스" : "24h Ad-Free Pass";
  if (tx.category === "vip") return isKo ? "30일 VIP 프리패스" : "30d VIP Free Pass";
  if (tx.category === "boost") return isKo ? "광장 상단 부스트" : "Feed Top Boost";
  if (tx.category === "brand") return isKo ? "브랜드 홍보 슬롯" : "Brand Promo Slot";
  return tx.type === "earn"
    ? (isKo ? "크레딧 적립" : "Credit Earned")
    : (isKo ? "리워드 교환" : "Reward Redeemed");
}

export function WalletCenterBoard() {
  const navigate = useNavigate();
  const { locale } = useTranslation();
  const dict = useCommonDict();
  const isKo = isKoreanLocale(locale);
  const wl = dict.subpages?.wallet;

  const points = useWalletStore((s) => s.points);
  const tier = useWalletStore((s) => s.tier);
  const totalEarned = useWalletStore((s) => s.totalEarned);
  const transactions = useWalletStore((s) => s.transactions);
  const creatorProfile = useWalletStore((s) => s.creatorProfile);

  const activeStudioTab = useWalletStore((s) => s.activeStudioTab);
  const setActiveStudioTab = useWalletStore((s) => s.setActiveStudioTab);
  const ledgerFilter = useWalletStore((s) => s.ledgerFilter);
  const setLedgerFilter = useWalletStore((s) => s.setLedgerFilter);
  const ledgerSearchQuery = useWalletStore((s) => s.ledgerSearchQuery);
  const setLedgerSearchQuery = useWalletStore((s) => s.setLedgerSearchQuery);

  const redeemAdFree24h = useWalletStore((s) => s.redeemAdFree24h);
  const redeemAdFreeVip30d = useWalletStore((s) => s.redeemAdFreeVip30d);
  const redeemFeedBoost24h = useWalletStore((s) => s.redeemFeedBoost24h);
  const updateCreatorProfile = useWalletStore((s) => s.updateCreatorProfile);
  const isPromoLinkEligible = useWalletStore((s) => s.isPromoLinkEligible);
  const unlockPromoLinkSlot = useWalletStore((s) => s.unlockPromoLinkSlot);

  const isVipActive = useWalletStore((s) => s.isVipActive);
  const getVipTimeRemaining = useWalletStore((s) => s.getVipTimeRemaining);
  const isAdFreeActive = useWalletStore((s) => s.isAdFreeActive);
  const getFormattedTimeRemaining = useWalletStore((s) => s.getFormattedTimeRemaining);
  const isFeedBoostActive = useWalletStore((s) => s.isFeedBoostActive);
  const getFeedBoostTimeRemaining = useWalletStore((s) => s.getFeedBoostTimeRemaining);

  const managedPipelines = useCommunityStore((s) => s.managedPipelines);

  // 실시간 패스 잔여 시간 갱신 틱
  const [, setTick] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setTick((n) => n + 1), 15000);
    return () => window.clearInterval(id);
  }, []);

  const vipActive = isVipActive();
  const vipRemain = getVipTimeRemaining();
  const adFreeActive = isAdFreeActive();
  const adFreeRemain = getFormattedTimeRemaining();
  const boostActive = isFeedBoostActive();
  const boostRemain = getFeedBoostTimeRemaining();
  const promoEligible = isPromoLinkEligible();

  // 원장 인라인 영수증 아코디언 상태 및 복사 피드백
  const [expandedTxId, setExpandedTxId] = useState<string | null>(null);
  const [copiedTxId, setCopiedTxId] = useState<string | null>(null);

  // 브랜드 프로필 폼 로컬 상태
  const [displayName, setDisplayName] = useState(creatorProfile?.displayName || "");
  const [tagline, setTagline] = useState(creatorProfile?.tagline || "");
  const [promoLabel, setPromoLabel] = useState(creatorProfile?.promoLabel || "");
  const [promoUrl, setPromoUrl] = useState(creatorProfile?.promoUrl || "");

  useEffect(() => {
    setDisplayName(creatorProfile?.displayName || "");
    setTagline(creatorProfile?.tagline || "");
    setPromoLabel(creatorProfile?.promoLabel || "");
    setPromoUrl(creatorProfile?.promoUrl || "");
  }, [
    creatorProfile?.displayName,
    creatorProfile?.tagline,
    creatorProfile?.promoLabel,
    creatorProfile?.promoUrl,
  ]);

  const publishedCount = useMemo(
    () => managedPipelines.filter((m) => m.isPublished).length,
    [managedPipelines],
  );
  const unlockedArticleCount = useMemo(
    () => managedPipelines.filter((m) => m.isArticleUnlocked).length,
    [managedPipelines],
  );

  // 원장 필터링
  const filteredTransactions = useMemo(() => {
    const q = ledgerSearchQuery.trim().toLowerCase();
    return transactions.filter((tx) => {
      const isRoyalty = tx.category === "royalty" || tx.reason.includes("로열티");
      if (ledgerFilter === "royalty" && !isRoyalty) {
        return false;
      }
      if (ledgerFilter === "publish") {
        if (isRoyalty) return false;
        if (
          tx.category !== "publish" &&
          tx.category !== "welcome" &&
          !tx.reason.includes("웰컴")
        ) {
          return false;
        }
      }
      if (
        ledgerFilter === "article" &&
        tx.category !== "article" &&
        !tx.reason.includes("원고")
      ) {
        return false;
      }
      if (ledgerFilter === "spend" && tx.type !== "spend") {
        return false;
      }
      if (!q) return true;
      return (
        tx.reason.toLowerCase().includes(q) ||
        tx.id.toLowerCase().includes(q) ||
        (tx.relatedPresetId || "").toLowerCase().includes(q)
      );
    });
  }, [transactions, ledgerFilter, ledgerSearchQuery]);

  // 조회된 원장 내역 합계 요약
  const ledgerSummary = useMemo(() => {
    let earned = 0;
    let spent = 0;
    for (const tx of filteredTransactions) {
      if (tx.type === "earn") earned += tx.amount;
      else spent += Math.abs(tx.amount);
    }
    return { earned, spent };
  }, [filteredTransactions]);

  const handleVoucherAction = (id: WalletVoucherId) => {
    if (id === "adfree_24h") {
      const res = redeemAdFree24h();
      res.success ? toast.success(res.message) : toast.error(res.message);
      return;
    }
    if (id === "article_50p") {
      navigate("/pipelines?tab=manuscript");
      return;
    }
    if (id === "boost_24h") {
      const res = redeemFeedBoost24h();
      res.success ? toast.success(res.message) : toast.error(res.message);
      return;
    }
    if (id === "vip_30d") {
      const res = redeemAdFreeVip30d();
      res.success ? toast.success(res.message) : toast.error(res.message);
    }
  };

  const handleCopyTxId = (txId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(txId);
    setCopiedTxId(txId);
    toast.success(isKo ? "트랜잭션 ID가 클립보드에 복사되었습니다." : "Transaction ID copied to clipboard.");
    window.setTimeout(() => {
      setCopiedTxId((prev) => (prev === txId ? null : prev));
    }, 1800);
  };

  const handleSaveBrandProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoUrl.trim() && !sanitizePromoUrl(promoUrl)) {
      toast.error(isKo ? "유효한 외부 채널 주소(https://...)를 입력해 주세요." : "Please enter a valid external URL (https://...).");
      return;
    }
    const normalizedUrl = promoUrl.trim() ? sanitizePromoUrl(promoUrl) : "";
    updateCreatorProfile({
      displayName: displayName.trim(),
      tagline: tagline.trim(),
      promoLabel: promoLabel.trim(),
      promoUrl: normalizedUrl,
    });
    toast.success(isKo ? "크리에이터 브랜드 프로필이 내 브라우저에 저장되었습니다!" : "Creator brand profile saved in your browser!");
  };

  const handleUnlockPromoSlot = () => {
    const res = unlockPromoLinkSlot();
    res.success ? toast.success(res.message) : toast.error(res.message);
  };

  const tierKoLabel =
    tier === "master_seller"
      ? (isKo ? "마스터 셀러" : wl?.tierMaster ?? "Master Seller")
      : tier === "pro_creator"
        ? (isKo ? "프로 크리에이터" : wl?.tierPro ?? "Pro Creator")
        : (isKo ? "스타터" : wl?.tierStarter ?? "Starter");
  const tierProgressPct = Math.min(100, Math.round((totalEarned / 1000) * 100));
  const nextTierRemain =
    tier === "starter"
      ? Math.max(0, 300 - totalEarned)
      : tier === "pro_creator"
        ? Math.max(0, 1000 - totalEarned)
        : 0;
  const sanitizedPreviewUrl = sanitizePromoUrl(promoUrl);

  return (
    <div className="w-full h-full flex flex-col overflow-hidden bg-white dark:bg-[#1a1b1e]">
      <div className="flex-1 min-h-0 overflow-y-auto p-6 select-none">
        <AnimatePresence mode="wait">
          {/* ================================================================
              VIEW 1: 리워드 교환 스토어 (store)
          ================================================================ */}
          {activeStudioTab === "store" && (
            <motion.div
              key="wallet-store"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: SNAP_EASE_EXPO }}
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Gift className="w-4 h-4 text-[#FF4200]" />
                  <h3 className="text-xs sm:text-sm font-bold text-foreground tracking-tight">
                    {isKo ? "4대 멤버십 리워드 원클릭 교환" : "One-Click Member Rewards"}
                  </h3>
                </div>
                <span className="text-xs font-medium text-muted-foreground">
                  {isKo ? "각 카드에서 적용 혜택과 예상 잔액을 확인 후 즉시 활성화합니다" : "Check benefits and projected balance on each card to activate instantly"}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* 바우처 1: 24시간 무광고 쾌속 패스 */}
                <div
                  className={cn(
                    "group p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-2xs flex flex-col justify-between bg-white dark:bg-[#1a1b1e]",
                    SNAP_CARD_HOVER_CLASS,
                  )}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-[#FF4200] flex items-center justify-center shrink-0 shadow-2xs">
                          <Zap className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-bold text-foreground group-hover:text-[#FF4200] transition-colors tracking-tight">
                            {isKo ? "24시간 무광고 쾌속 패스" : "24h Ad-Free Fast Pass"}
                          </h4>
                          <span className="text-[11px] font-medium text-muted-foreground">
                            {isKo ? "0초 다운로드 · 대기 광고 완전 스킵" : "0s Downloads · Skip all wait ads"}
                          </span>
                        </div>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold tabular-nums bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/20 shrink-0">
                        100 P
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-[#F8F9FA] dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/5 space-y-1.5">
                      {(isKo
                        ? [
                            "전 도구 및 파이프라인 완료 후 0초 즉시 저장",
                            "중복 교환 시 남은 시간에 +24시간 자동 합산",
                            "재접속 없이 브라우저 즉시 활성화",
                          ]
                        : [
                            "0s instant save across all tools and pipelines",
                            "+24 hours stacked automatically on repeat redemption",
                            "Activates immediately in browser without reload",
                          ]
                      ).map((benefit) => (
                        <div
                          key={benefit}
                          className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#FF4200] shrink-0" />
                          <span className="truncate">{benefit}</span>
                        </div>
                      ))}
                    </div>

                    {adFreeActive && (
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FF4200]/10 border border-[#FF4200]/20 text-[11px] font-bold text-[#FF4200]">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{isKo ? `현재 활성 중 · ${adFreeRemain}` : `Active · ${adFreeRemain}`}</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/5 space-y-2">
                    <div className="flex items-center justify-between text-xs px-0.5">
                      <span className="text-muted-foreground font-medium">
                        {points >= 100
                          ? (isKo ? "교환 후 예상 잔액" : "Projected balance")
                          : (isKo ? "교환 필요 크레딧" : "Required credits")}
                      </span>
                      {points >= 100 ? (
                        <span className="font-bold tabular-nums text-slate-900 dark:text-white">
                          {isKo ? `${(points - 100).toLocaleString()} P 남음` : `${(points - 100).toLocaleString()} P left`}
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setActiveStudioTab("guide")}
                          className="font-bold tabular-nums text-[#FF4200] hover:underline cursor-pointer"
                        >
                          {isKo
                            ? `${(100 - points).toLocaleString()} P 부족 · 적립 방법 →`
                            : `Need ${(100 - points).toLocaleString()} P · How to earn →`}
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleVoucherAction("adfree_24h")}
                      disabled={points < 100}
                      className={cn(
                        "w-full h-10 rounded-xl text-xs font-bold tabular-nums transition-all flex items-center justify-center gap-1.5 shadow-2xs",
                        points >= 100
                          ? "bg-[#FF4200] hover:bg-[#e03a00] text-white cursor-pointer active:scale-[0.99]"
                          : "bg-slate-100 dark:bg-white/5 text-slate-400 border border-slate-200/60 dark:border-white/10 cursor-not-allowed",
                      )}
                    >
                      <Zap className="w-3.5 h-3.5" />
                      <span>
                        {adFreeActive
                          ? (isKo ? "24시간 추가 연장하기 (100 P)" : "Extend +24h (100 P)")
                          : points >= 100
                            ? (isKo ? "100 P로 즉시 활성화" : "Activate with 100 P")
                            : (isKo ? `100 P 필요 (보유 ${points.toLocaleString()} P)` : `100 P required (Have ${points.toLocaleString()} P)`)}
                      </span>
                    </button>
                  </div>
                </div>

                {/* 바우처 2: 애드센스 원고 & 백링크 해금 */}
                <div
                  className={cn(
                    "group p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-2xs flex flex-col justify-between bg-white dark:bg-[#1a1b1e]",
                    SNAP_CARD_HOVER_CLASS,
                  )}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-[#FF4200] flex items-center justify-center shrink-0 shadow-2xs">
                          <FileText className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-bold text-foreground group-hover:text-[#FF4200] transition-colors tracking-tight">
                            {isKo ? "애드센스 원고 & 백링크 해금" : "SEO Article & Backlink Unlock"}
                          </h4>
                          <span className="text-[11px] font-medium text-muted-foreground">
                            {isKo ? "SEO 블로그 원고 · 프리셋 공유 딥링크" : "SEO Blog Draft · Preset Share Deep Link"}
                          </span>
                        </div>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold tabular-nums bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/20 shrink-0">
                        50 P
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-[#F8F9FA] dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/5 space-y-1.5">
                      {(isKo
                        ? [
                            "티스토리·워드프레스 맞춤형 마크다운 & HTML 원고",
                            "독자가 공유 링크로 파이프라인을 바로 실행할 수 있도록 연결",
                            "파이프라인별 1회 해금 시 보관 및 자유 복사",
                          ]
                        : [
                            "Ready-to-publish Markdown & HTML blog drafts",
                            "Let readers open and run your verified preset directly via deep link",
                            "Saved archive & flexible copies per pipeline",
                          ]
                      ).map((benefit) => (
                        <div
                          key={benefit}
                          className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#FF4200] shrink-0" />
                          <span className="truncate">{benefit}</span>
                        </div>
                      ))}
                    </div>

                    {unlockedArticleCount > 0 && (
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/10 text-[11px] font-bold tabular-nums text-slate-700 dark:text-slate-300">
                        <Unlock className="w-3 h-3 text-[#FF4200]" />
                        <span>
                          {isKo ? `해금된 원고 ${unlockedArticleCount}개 보유 중` : `${unlockedArticleCount} unlocked articles`}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/5 space-y-2">
                    <div className="flex items-center justify-between text-xs px-0.5">
                      <span className="text-muted-foreground font-medium">{isKo ? "내 파이프라인 현황" : "My Pipelines"}</span>
                      <span className="font-bold tabular-nums text-slate-700 dark:text-slate-300">
                        {isKo
                          ? `공개 ${publishedCount}개 · 해금 가능 ${Math.floor(points / 50)}회분`
                          : `Published ${publishedCount} · ${Math.floor(points / 50)} unlocks available`}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleVoucherAction("article_50p")}
                      className="w-full h-10 rounded-xl text-xs font-bold bg-slate-900 hover:bg-[#FF4200] dark:bg-slate-800 dark:hover:bg-[#FF4200] text-white transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs active:scale-[0.99]"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>{isKo ? "파이프라인 관리에서 원고 해금" : "Unlock Article in Pipelines"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* 바우처 3: 광장 피드 24h 상단 부스트 */}
                <div
                  className={cn(
                    "group p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-2xs flex flex-col justify-between bg-white dark:bg-[#1a1b1e]",
                    SNAP_CARD_HOVER_CLASS,
                  )}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-[#FF4200] flex items-center justify-center shrink-0 shadow-2xs">
                          <Rocket className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-bold text-foreground group-hover:text-[#FF4200] transition-colors tracking-tight">
                            {isKo ? "광장 피드 24h 상단 부스트" : "24h Feed Top Boost"}
                          </h4>
                          <span className="text-[11px] font-medium text-muted-foreground">
                            {isKo ? "최상단 핀 고정 · BOOST 전용 뱃지" : "Top Pinning · Exclusive BOOST Badge"}
                          </span>
                        </div>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold tabular-nums bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/20 shrink-0">
                        200 P
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-[#F8F9FA] dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/5 space-y-1.5">
                      {(isKo
                        ? [
                            "크리에이터 광장 메인 목록 최상단 24시간 고정",
                            "전용 프리셋 딥링크로 독자 활용도 극대화",
                            "중복 활성화 시 만료 시각 기준 +24시간 연장",
                          ]
                        : [
                            "Pinned at top of Community Feed for 24 hours",
                            "Maximize preset usability via direct share links",
                            "Stackable +24h from current expiration",
                          ]
                      ).map((benefit) => (
                        <div
                          key={benefit}
                          className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#FF4200] shrink-0" />
                          <span className="truncate">{benefit}</span>
                        </div>
                      ))}
                    </div>

                    {boostActive && (
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FF4200]/10 border border-[#FF4200]/20 text-[11px] font-bold text-[#FF4200]">
                        <Rocket className="w-3 h-3" />
                        <span>{isKo ? `피드 최상단 부스트 중 · ${boostRemain}` : `Top Boost Active · ${boostRemain}`}</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/5 space-y-2">
                    <div className="flex items-center justify-between text-xs px-0.5">
                      <span className="text-muted-foreground font-medium">
                        {points >= 200
                          ? (isKo ? "교환 후 예상 잔액" : "Projected balance")
                          : (isKo ? "교환 필요 크레딧" : "Required credits")}
                      </span>
                      {points >= 200 ? (
                        <span className="font-bold tabular-nums text-slate-900 dark:text-white">
                          {isKo ? `${(points - 200).toLocaleString()} P 남음` : `${(points - 200).toLocaleString()} P left`}
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setActiveStudioTab("guide")}
                          className="font-bold tabular-nums text-[#FF4200] hover:underline cursor-pointer"
                        >
                          {isKo
                            ? `${(200 - points).toLocaleString()} P 부족 · 적립 방법 →`
                            : `Need ${(200 - points).toLocaleString()} P · How to earn →`}
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleVoucherAction("boost_24h")}
                      disabled={points < 200}
                      className={cn(
                        "w-full h-10 rounded-xl text-xs font-bold tabular-nums transition-all flex items-center justify-center gap-1.5 shadow-2xs",
                        points >= 200
                          ? "bg-[#FF4200] hover:bg-[#e03a00] text-white cursor-pointer active:scale-[0.99]"
                          : "bg-slate-100 dark:bg-white/5 text-slate-400 border border-slate-200/60 dark:border-white/10 cursor-not-allowed",
                      )}
                    >
                      <Rocket className="w-3.5 h-3.5" />
                      <span>
                        {boostActive
                          ? (isKo ? "부스트 24시간 연장하기 (200 P)" : "Extend Boost +24h (200 P)")
                          : points >= 200
                            ? (isKo ? "200 P로 부스트 활성화" : "Activate Boost (200 P)")
                            : (isKo ? `200 P 필요 (보유 ${points.toLocaleString()} P)` : `200 P required (Have ${points.toLocaleString()} P)`)}
                      </span>
                    </button>
                  </div>
                </div>

                {/* 바우처 4: 30일 VIP 무제한 프리패스 */}
                <div
                  className={cn(
                    "group p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-2xs flex flex-col justify-between bg-white dark:bg-[#1a1b1e]",
                    SNAP_CARD_HOVER_CLASS,
                  )}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-[#FF4200] flex items-center justify-center shrink-0 shadow-2xs">
                          <Crown className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-bold text-foreground group-hover:text-[#FF4200] transition-colors tracking-tight">
                            {isKo ? "30일 VIP 확장 패스" : "30-Day VIP Extended Pass"}
                          </h4>
                          <span className="text-[11px] font-medium text-muted-foreground">
                            {isKo ? "30일 광고 대기 없음 · 대량 일괄 배치" : "30d Ad-Free · Bulk Parallel Batch"}
                          </span>
                        </div>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold tabular-nums bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/20 shrink-0">
                        1,000 P
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-[#F8F9FA] dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/5 space-y-1.5">
                      {(isKo
                        ? [
                            "무료 3장 제한 해제 · 최대 100장 동시 병렬 배치",
                            "30일 내내 모든 도구 0초 무광고 즉시 다운로드",
                            "유료 결제 없이 크리에이터 활동만으로 PRO급 개방",
                          ]
                        : [
                            "Unlock 3-file cap · Up to 100 parallel batch files",
                            "0s ad-free instant downloads across all tools for 30d",
                            "PRO-tier access earned solely via creator activity",
                          ]
                      ).map((benefit) => (
                        <div
                          key={benefit}
                          className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#FF4200] shrink-0" />
                          <span className="truncate">{benefit}</span>
                        </div>
                      ))}
                    </div>

                    {vipActive && (
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FF4200]/10 border border-[#FF4200]/20 text-[11px] font-bold text-[#FF4200]">
                        <Crown className="w-3 h-3" />
                        <span>{isKo ? `VIP 패스 활성 중 · ${vipRemain}` : `VIP Active · ${vipRemain}`}</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/5 space-y-2">
                    <div className="flex items-center justify-between text-xs px-0.5">
                      <span className="text-muted-foreground font-medium">
                        {points >= 1000
                          ? (isKo ? "교환 후 예상 잔액" : "Projected balance")
                          : (isKo ? "교환 필요 크레딧" : "Required credits")}
                      </span>
                      {points >= 1000 ? (
                        <span className="font-bold tabular-nums text-slate-900 dark:text-white">
                          {isKo ? `${(points - 1000).toLocaleString()} P 남음` : `${(points - 1000).toLocaleString()} P left`}
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setActiveStudioTab("guide")}
                          className="font-bold tabular-nums text-[#FF4200] hover:underline cursor-pointer"
                        >
                          {isKo
                            ? `${(1000 - points).toLocaleString()} P 부족 · 적립 방법 →`
                            : `Need ${(1000 - points).toLocaleString()} P · How to earn →`}
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleVoucherAction("vip_30d")}
                      disabled={points < 1000}
                      className={cn(
                        "w-full h-10 rounded-xl text-xs font-bold tabular-nums transition-all flex items-center justify-center gap-1.5 shadow-2xs",
                        points >= 1000
                          ? "bg-[#FF4200] hover:bg-[#e03a00] text-white cursor-pointer active:scale-[0.99]"
                          : "bg-slate-100 dark:bg-white/5 text-slate-400 border border-slate-200/60 dark:border-white/10 cursor-not-allowed",
                      )}
                    >
                      <Crown className="w-3.5 h-3.5" />
                      <span>
                        {vipActive
                          ? (isKo ? "VIP 30일 연장하기 (1,000 P)" : "Extend VIP +30d (1,000 P)")
                          : points >= 1000
                            ? (isKo ? "1,000 P로 VIP 즉시 교환" : "Redeem VIP (1,000 P)")
                            : (isKo ? `1,000 P 필요 (보유 ${points.toLocaleString()} P)` : `1,000 P required (Have ${points.toLocaleString()} P)`)}
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* 하단 크리에이터 브랜드 & 외부 홍보 채널 안내 배너 */}
              <div className="p-4 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-[#FCFCFD] dark:bg-[#202227] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
                <div className="flex items-start sm:items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-[#FF4200] flex items-center justify-center shrink-0">
                    <Award className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-foreground">
                        {isKo ? "크리에이터 브랜드 & 대표 채널 홍보 특전" : "Creator Brand & External Channel Perk"}
                      </span>
                      <span
                        className={cn(
                          "px-2 py-0.5 rounded-full text-[10.5px] font-bold tabular-nums border",
                          promoEligible
                            ? "bg-[#FF4200]/10 text-[#FF4200] border-[#FF4200]/20"
                            : "bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 border-slate-200/80 dark:border-white/10",
                        )}
                      >
                        {promoEligible
                          ? (isKo ? "외부 채널 링크 활성 완료" : "External Link Slot Active")
                          : (isKo
                              ? `무료 개방까지 ${Math.max(0, 300 - totalEarned).toLocaleString()} P 남음`
                              : `${Math.max(0, 300 - totalEarned).toLocaleString()} P until free unlock`)}
                      </span>
                    </div>
                    <p className="text-[11px] text-muted-foreground mt-0.5 truncate">
                      {isKo
                        ? "내가 공유한 파이프라인에 스마트스토어·유튜브·외주 문의 링크를 공식 연결할 수 있습니다."
                        : "Attach your store, YouTube, or portfolio link directly to your published pipelines."}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveStudioTab("brand")}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold bg-white dark:bg-[#1a1b1e] border border-slate-200/80 dark:border-white/10 hover:border-[#FF4200]/40 hover:text-[#FF4200] transition-all cursor-pointer shrink-0 flex items-center gap-1.5 shadow-2xs"
                >
                  <span>{isKo ? "브랜드 설정하기" : "Configure Brand"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          )}

          {/* ================================================================
              VIEW 2: PoE 로열티 원장 (ledger)
          ================================================================ */}
          {activeStudioTab === "ledger" && (
            <motion.div
              key="wallet-ledger"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: SNAP_EASE_EXPO }}
              className="space-y-4"
            >
              {/* 검색 및 카테고리 필터 바 */}
              <div className="p-3.5 rounded-2xl bg-[#FCFCFD] dark:bg-[#202227] border border-slate-200/80 dark:border-white/10 space-y-2.5 shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="relative flex-1 min-w-[200px] max-w-xs">
                    <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder={isKo ? "사유 또는 트랜잭션 ID 검색..." : "Search reason or transaction ID..."}
                      value={ledgerSearchQuery}
                      onChange={(e) => setLedgerSearchQuery(e.target.value)}
                      className="w-full pl-8 pr-7 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#1a1b1e] text-foreground focus:outline-none focus:ring-1 focus:ring-[#FF4200]"
                    />
                    {ledgerSearchQuery && (
                      <button
                        type="button"
                        onClick={() => setLedgerSearchQuery("")}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-1 flex-wrap">
                    {(
                      [
                        { id: "all", label: isKo ? `전체 (${transactions.length})` : `All (${transactions.length})` },
                        { id: "royalty", label: isKo ? "기여 내역 (프리셋 공유)" : "Contributions (Preset Share)" },
                        { id: "publish", label: isKo ? "웰컴/발행 (+100 P)" : "Welcome/Publish (+100 P)" },
                        { id: "article", label: isKo ? "원고 해금 (-50 P)" : "Article Unlock (-50 P)" },
                        { id: "spend", label: isKo ? "패스/교환 지출" : "Pass/Redeem" },
                      ] as Array<{ id: WalletLedgerFilter; label: string }>
                    ).map((tab) => {
                      const active = ledgerFilter === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setLedgerFilter(tab.id)}
                          className={cn(
                            "px-2.5 py-1 rounded-lg text-[11px] font-bold tabular-nums transition-all cursor-pointer border",
                            active
                              ? "bg-white dark:bg-[#1a1b1e] border-[#FF4200]/40 text-[#FF4200] shadow-2xs"
                              : "border-transparent text-muted-foreground hover:text-foreground",
                          )}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 조회 내역 1줄 정산 요약 스트립 (100% Pretendard + tabular-nums) */}
                <div className="pt-2.5 border-t border-slate-200/60 dark:border-white/5 flex flex-wrap items-center justify-between gap-2 text-xs px-1">
                  <span className="text-muted-foreground font-medium tabular-nums">
                    {isKo ? (
                      <>
                        조회 결과 <strong className="text-foreground font-bold">{filteredTransactions.length}건</strong> · 항목을 클릭하면 검증 영수증과 바로가기가 열립니다
                      </>
                    ) : (
                      <>
                        Showing <strong className="text-foreground font-bold">{filteredTransactions.length}</strong> entries · Click an item to open receipt &amp; shortcut
                      </>
                    )}
                  </span>
                  <div className="flex items-center gap-3 tabular-nums">
                    <span className="text-[#FF4200] font-bold">
                      {isKo ? "적립" : "Earned"} +{ledgerSummary.earned.toLocaleString()} P
                    </span>
                    <span className="text-slate-300 dark:text-white/15">|</span>
                    <span className="text-slate-600 dark:text-slate-400 font-bold">
                      {isKo ? "사용" : "Spent"} -{ledgerSummary.spent.toLocaleString()} P
                    </span>
                  </div>
                </div>
              </div>

              {/* 트랜잭션 리스트 */}
              {filteredTransactions.length === 0 ? (
                <div className="min-h-[260px] flex flex-col items-center justify-center p-8 text-center rounded-2xl border-2 border-dashed border-slate-200 dark:border-white/10 bg-[#FAFAFA]/60 dark:bg-[#16171a]/40">
                  <div className="w-11 h-11 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mb-2.5">
                    <ReceiptText className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-foreground mb-1">
                    {isKo ? "일치하는 원장 기록이 없습니다" : "No matching ledger records"}
                  </h4>
                  <p className="text-xs text-muted-foreground max-w-sm">
                    {isKo
                      ? "파이프라인을 광장에 공개하거나 타인이 내 파이프라인을 실행하면 실시간으로 기록됩니다."
                      : "Publish a pipeline to Community or earn credits in real time when peers execute yours."}
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {filteredTransactions.map((tx) => {
                    const isExpanded = expandedTxId === tx.id;
                    const categoryLabel = getTxCategoryLabel(tx, isKo);
                    const isCopied = copiedTxId === tx.id;

                    return (
                      <div
                        key={tx.id}
                        className={cn(
                          "rounded-2xl border overflow-hidden bg-white dark:bg-[#1a1b1e]",
                          isExpanded
                            ? SNAP_CARD_ACTIVE_CLASS
                            : cn(
                                "border-slate-200/80 dark:border-white/10 shadow-2xs",
                                SNAP_ROW_HOVER_CLASS,
                              ),
                        )}
                      >
                        {/* 메인 행 */}
                        <div
                          onClick={() => setExpandedTxId(isExpanded ? null : tx.id)}
                          className="group p-4 cursor-pointer flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className={cn(
                                "w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-2xs",
                                tx.type === "earn"
                                  ? "bg-[#FF4200]/10 text-[#FF4200]"
                                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300",
                              )}
                            >
                              {tx.type === "earn" ? (
                                <TrendingUp className="w-4 h-4" />
                              ) : (
                                <Zap className="w-4 h-4" />
                              )}
                            </div>

                            <div className="min-w-0">
                              <p className="text-xs font-bold text-foreground group-hover:text-[#FF4200] transition-colors truncate tracking-tight">
                                {formatTxReason(tx.reason, isKo)}
                              </p>
                              <div className="flex flex-wrap items-center gap-2 mt-1 text-[11px] text-muted-foreground tabular-nums">
                                <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 font-bold text-[10.5px]">
                                  {categoryLabel}
                                </span>
                                <span>{new Date(tx.timestamp).toLocaleString(isKo ? "ko-KR" : locale)}</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            {tx.relatedPresetId && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  navigate(
                                    `/community?preset=${encodeURIComponent(tx.relatedPresetId!)}`,
                                  );
                                }}
                                className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-50 dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-white/10 hover:border-[#FF4200]/40 hover:text-[#FF4200] transition-colors cursor-pointer"
                              >
                                <span>{isKo ? "광장 보기" : "Community"}</span>
                                <ArrowUpRight className="w-3 h-3" />
                              </button>
                            )}

                            <div className="text-right tabular-nums">
                              <span
                                className={cn(
                                  "text-sm font-extrabold block",
                                  tx.type === "earn"
                                    ? "text-[#FF4200]"
                                    : "text-slate-700 dark:text-slate-300",
                                )}
                              >
                                {tx.type === "earn" ? `+${tx.amount}` : tx.amount} P
                              </span>
                              <span className="text-[10.5px] font-medium text-muted-foreground">
                                {tx.type === "earn"
                                  ? (isKo ? "리워드 적립" : "Reward Earned")
                                  : (isKo ? "크레딧 사용" : "Credit Used")}
                              </span>
                            </div>

                            <div
                              className={cn(
                                "w-6 h-6 rounded-lg flex items-center justify-center text-slate-400 transition-transform duration-200",
                                isExpanded && "rotate-180 text-[#FF4200]",
                              )}
                            >
                              <ChevronDown className="w-4 h-4" />
                            </div>
                          </div>
                        </div>

                        {/* 인라인 온디바이스 영수증 드로어 */}
                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.16, ease: SNAP_EASE_EXPO }}
                              className="px-4 pb-4 pt-3 border-t border-slate-100 dark:border-white/10 bg-[#FCFCFD] dark:bg-[#202227]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                            >
                              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-muted-foreground font-medium">
                                    {isKo ? "트랜잭션 ID:" : "Transaction ID:"}
                                  </span>
                                  <span className="text-foreground font-mono text-[11px] font-semibold">
                                    {tx.id}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={(e) => handleCopyTxId(tx.id, e)}
                                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white dark:bg-[#1a1b1e] border border-slate-200 dark:border-white/10 text-[10.5px] font-bold text-slate-600 dark:text-slate-300 hover:border-[#FF4200]/40 hover:text-[#FF4200] transition-colors cursor-pointer"
                                  >
                                    {isCopied ? (
                                      <>
                                        <Check className="w-2.5 h-2.5 text-[#FF4200]" />
                                        <span>{isKo ? "복사됨" : "Copied"}</span>
                                      </>
                                    ) : (
                                      <>
                                        <Copy className="w-2.5 h-2.5" />
                                        <span>{isKo ? "복사" : "Copy"}</span>
                                      </>
                                    )}
                                  </button>
                                </div>

                                <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300 font-semibold">
                                  <ShieldCheck className="w-3.5 h-3.5 text-[#FF4200]" />
                                  <span>{isKo ? "브라우저 로컬 볼트 저장 완료" : "Saved in Browser IndexedDB Vault"}</span>
                                </div>
                              </div>

                              <div className="shrink-0">
                                {tx.relatedPresetId ? (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      navigate(
                                        `/community?preset=${encodeURIComponent(tx.relatedPresetId!)}`,
                                      )
                                    }
                                    className="w-full sm:w-auto px-3.5 py-2 rounded-xl text-xs font-bold bg-[#FF4200] text-white hover:bg-[#e03a00] transition-all flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer"
                                  >
                                    <span>{isKo ? "연관 파이프라인 광장에서 보기" : "View Pipeline in Community"}</span>
                                    <ExternalLink className="w-3.5 h-3.5" />
                                  </button>
                                ) : tx.category === "article" || tx.reason.includes("원고") ? (
                                  <button
                                    type="button"
                                    onClick={() => navigate("/pipelines")}
                                    className="w-full sm:w-auto px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-[#FF4200] dark:hover:bg-[#FF4200] dark:hover:text-white transition-all flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer"
                                  >
                                    <span>{isKo ? "파이프라인 원고 보관함 열기" : "Open Pipeline Article Vault"}</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                  </button>
                                ) : tx.type === "spend" ? (
                                  <button
                                    type="button"
                                    onClick={() => setActiveStudioTab("store")}
                                    className="w-full sm:w-auto px-3.5 py-2 rounded-xl text-xs font-bold bg-white dark:bg-[#1a1b1e] border border-slate-200/80 dark:border-white/10 hover:border-[#FF4200]/40 hover:text-[#FF4200] transition-all flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer"
                                  >
                                    <span>{isKo ? "리워드 스토어 보기" : "View Reward Store"}</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                  </button>
                                ) : null}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          )}

          {/* ================================================================
              VIEW 3: 크리에이터 브랜드 & 채널 설정 (brand)
          ================================================================ */}
          {activeStudioTab === "brand" && (
            <motion.div
              key="wallet-brand"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: SNAP_EASE_EXPO }}
              className="space-y-4"
            >
              {/* 등급 진행도 & 승급 안내 통합 카드 */}
              <div className="p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-[#FCFCFD] dark:bg-[#202227] space-y-3 shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-[#FF4200]" />
                    <span className="text-xs sm:text-sm font-bold text-foreground tracking-tight">
                      {isKo ? `크리에이터 등급 로드맵 (${tierKoLabel})` : `Creator Tier Roadmap (${tierKoLabel})`}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold tabular-nums bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/20">
                      {nextTierRemain > 0
                        ? (isKo
                            ? `다음 등급까지 ${nextTierRemain.toLocaleString()} P 남음`
                            : `${nextTierRemain.toLocaleString()} P to next tier`)
                        : (isKo ? "최상위 MASTER 달성" : "Top MASTER Unlocked")}
                    </span>
                  </div>
                  <span className="text-xs font-bold tabular-nums text-[#FF4200]">
                    {isKo ? `누적 ${totalEarned.toLocaleString()} / 1,000 P` : `Total ${totalEarned.toLocaleString()} / 1,000 P`}
                  </span>
                </div>

                <div className="w-full h-2 rounded-full bg-slate-200/80 dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#FF4200] transition-all duration-500"
                    style={{ width: `${Math.max(6, tierProgressPct)}%` }}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                  <div className="p-3 rounded-xl bg-white dark:bg-[#1a1b1e] border border-slate-200/70 dark:border-white/10">
                    <span className="font-bold tabular-nums text-slate-900 dark:text-white block">
                      STARTER (0 P+)
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      {isKo ? "검증 프리셋 기여 · 공유 링크" : "Verified Preset Contribution · Share Link"}
                    </span>
                  </div>
                  <div
                    className={cn(
                      "p-3 rounded-xl border",
                      totalEarned >= 300 || promoEligible
                        ? "bg-orange-50/50 dark:bg-orange-950/20 border-[#FF4200]/40"
                        : "bg-white dark:bg-[#1a1b1e] border-slate-200/70 dark:border-white/10",
                    )}
                  >
                    <span className="font-bold tabular-nums text-[#FF4200] block">
                      PRO (300 P+)
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      {isKo ? "외부 대표 홍보 링크 무료 개방" : "Free External Promo Link Slot"}
                    </span>
                  </div>
                  <div
                    className={cn(
                      "p-3 rounded-xl border",
                      totalEarned >= 1000
                        ? "bg-orange-50/50 dark:bg-orange-950/20 border-[#FF4200]/40"
                        : "bg-white dark:bg-[#1a1b1e] border-slate-200/70 dark:border-white/10",
                    )}
                  >
                    <span className="font-bold tabular-nums text-slate-900 dark:text-white block">
                      MASTER (1,000 P+)
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      {isKo ? "MASTER 뱃지 & 100장 VIP 교환" : "MASTER Badge & 100-Batch VIP"}
                    </span>
                  </div>
                </div>
              </div>

              {/* 브랜드 프로필 및 외부 채널 입력 폼 */}
              <form
                onSubmit={handleSaveBrandProfile}
                className="p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1a1b1e] space-y-4 shadow-2xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-white/5 pb-3">
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-foreground tracking-tight">
                      {isKo ? "내 크리에이터 프로필 & 외부 홍보 링크" : "My Creator Profile & External Promo Link"}
                    </h4>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      {isKo
                        ? "저장 시 노하우 신규 등록에 자동 반영되며, 공개한 내 파이프라인 인스펙터에 노출됩니다."
                        : "Automatically applied to new publications and shown in your published pipeline inspector."}
                    </p>
                  </div>
                  {promoEligible ? (
                    <span className="px-2.5 py-1 rounded-lg bg-[#FF4200]/10 border border-[#FF4200]/20 text-[11px] font-bold text-[#FF4200] flex items-center gap-1 shrink-0">
                      <CheckCircle2 className="w-3 h-3" />
                      {isKo ? "홍보 링크 슬롯 활성" : "Promo Link Slot Active"}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={handleUnlockPromoSlot}
                      className="px-2.5 py-1 rounded-lg bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800/40 text-[11px] font-bold tabular-nums text-[#FF4200] hover:bg-[#FF4200] hover:text-white transition-colors cursor-pointer shrink-0 flex items-center gap-1"
                    >
                      <Lock className="w-3 h-3" />
                      <span>{isKo ? "300 P로 즉시 해금" : "Unlock Now (300 P)"}</span>
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-foreground">
                      {isKo ? "기본 활동 닉네임" : "Creator Display Name"}
                    </label>
                    <input
                      type="text"
                      placeholder={isKo ? "예: 스튜디오크래프트, 숏폼마스터" : "e.g. StudioCraft, PixelMaster"}
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-white/10 bg-[#FCFCFD] dark:bg-[#202227] text-foreground focus:outline-none focus:ring-1 focus:ring-[#FF4200]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-foreground">
                      {isKo ? "전문 분야 한 줄 소개" : "Specialty Tagline"}
                    </label>
                    <input
                      type="text"
                      placeholder={isKo ? "예: 이커머스 상세페이지 1초 자동화 전문" : "e.g. 1-second e-commerce batch automation"}
                      value={tagline}
                      onChange={(e) => setTagline(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-white/10 bg-[#FCFCFD] dark:bg-[#202227] text-foreground focus:outline-none focus:ring-1 focus:ring-[#FF4200]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-foreground flex items-center gap-1.5">
                      <Link2 className="w-3.5 h-3.5 text-[#FF4200]" />
                      <span>{isKo ? "대표 홍보 채널 버튼명" : "Promo Channel Button Label"}</span>
                    </label>
                    <input
                      type="text"
                      disabled={!promoEligible}
                      placeholder={
                        promoEligible
                          ? (isKo ? "예: 스마트스토어 구경하기 / 유튜브 채널" : "e.g. Visit My Store / YouTube Channel")
                          : (isKo ? "누적 300 P 달성 시 입력 가능" : "Unlocks at 300 P cumulative")
                      }
                      value={promoLabel}
                      onChange={(e) => setPromoLabel(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-white/10 bg-[#FCFCFD] dark:bg-[#202227] text-foreground focus:outline-none focus:ring-1 focus:ring-[#FF4200] disabled:opacity-50 disabled:cursor-not-allowed"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-foreground">
                      {isKo ? "연결할 외부 URL (https://)" : "External URL (https://)"}
                    </label>
                    <input
                      type="text"
                      disabled={!promoEligible}
                      placeholder={
                        promoEligible
                          ? "https://..."
                          : (isKo ? "PRO 등급(300 P+) 이상 전용 특전" : "PRO tier (300 P+) perk")
                      }
                      value={promoUrl}
                      onChange={(e) => setPromoUrl(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-white/10 bg-[#FCFCFD] dark:bg-[#202227] text-foreground focus:outline-none focus:ring-1 focus:ring-[#FF4200] disabled:opacity-50 disabled:cursor-not-allowed"
                    />
                  </div>
                </div>

                {/* 실시간 노출 미리보기 및 링크 클릭 테스트 */}
                <div className="p-3.5 rounded-xl bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[10.5px] font-bold text-slate-400 block">
                      {isKo ? "광장 노출 실시간 미리보기" : "Live Community Preview"}
                    </span>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="text-xs font-bold text-foreground">
                        by {displayName.trim() || (isKo ? "익명 크리에이터" : "Anonymous Creator")}
                      </span>
                      <span className="px-1.5 py-0.5 rounded text-[9.5px] font-bold bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/20">
                        {tier === "master_seller"
                          ? "MASTER"
                          : tier === "pro_creator"
                            ? "PRO CREATOR"
                            : "STARTER"}
                      </span>
                    </div>
                    {tagline.trim() && (
                      <p className="text-[11px] text-muted-foreground mt-0.5 truncate">
                        {tagline.trim()}
                      </p>
                    )}
                  </div>

                  {promoEligible && sanitizedPreviewUrl && (
                    <a
                      href={sanitizedPreviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold bg-white dark:bg-[#1a1b1e] text-[#FF4200] border border-[#FF4200]/30 hover:bg-[#FF4200] hover:text-white transition-colors shadow-2xs"
                    >
                      <span>{promoLabel.trim() || (isKo ? "크리에이터 대표 채널" : "Creator Channel")}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[#FF4200] hover:bg-[#e03a00] text-white transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs active:scale-[0.99]"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{isKo ? "브랜드 설정 저장하기" : "Save Brand Settings"}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {/* ================================================================
              VIEW 4: 크레딧 및 패스 가이드 (guide)
          ================================================================ */}
          {activeStudioTab === "guide" && (
            <motion.div
              key="wallet-guide"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: SNAP_EASE_EXPO }}
              className="space-y-4"
            >
              <div className="p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-[#FCFCFD] dark:bg-[#202227] space-y-1.5 shadow-2xs">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#FF4200]" />
                  <h3 className="text-xs sm:text-sm font-bold text-foreground tracking-tight">
                    {isKo ? "크리에이터 프리셋 공유 생태계" : "Creator Preset Sharing Ecosystem"}
                  </h3>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {isKo
                    ? "스냅컷은 크리에이터의 실전 작업 노하우를 검증된 파이프라인 프리셋으로 공유하고, 양질의 프리셋 기여에 대한 커뮤니티 활동을 지원합니다."
                    : "SNAP CUT distributes creator workflows as web-based pipelines, rewarding creators with credits and brand traffic perks whenever others clone and run them."}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(isKo
                  ? [
                      {
                        step: "STEP 01",
                        title: "독창적 파이프라인 광장 공개",
                        desc: "작업실(/automate)에서 조립한 새 도구 조합을 공개하면 1일 1회 발행 보너스가 즉시 지급됩니다.",
                        reward: "+100 P 즉시",
                        ctaLabel: "자동화 빌더에서 조립하기",
                        onClick: () => navigate("/automate"),
                      },
                      {
                        step: "STEP 02",
                        title: "검증 프리셋 공유 및 활용 확산",
                        desc: "다른 사용자가 내 파이프라인을 복제해 실제 변환을 마칠 때마다 검증 후 자동 적립됩니다.",
                        reward: "프리셋 공유 링크",
                        ctaLabel: "크리에이터 광장 둘러보기",
                        onClick: () => navigate("/community"),
                      },
                      {
                        step: "STEP 03",
                        title: "SEO 블로그 원고 & 백링크 해금",
                        desc: "적립한 포인트로 고유 딥링크가 삽입된 블로그 원고를 해금하여 외부 검색 유입을 구축합니다.",
                        reward: "-50 P 해금",
                        ctaLabel: "파이프라인 원고 해금하기",
                        onClick: () => navigate("/pipelines"),
                      },
                      {
                        step: "STEP 04",
                        title: "무광고·100장 배치 & 내 채널 홍보",
                        desc: "VIP 대용량 배치 작업 권한은 물론, PRO 달성 시 내 스마트스토어·SNS 홍보 링크를 연결합니다.",
                        reward: "브랜드 자산화",
                        ctaLabel: "내 브랜드 & 홍보 링크 설정",
                        onClick: () => setActiveStudioTab("brand"),
                      },
                    ]
                  : [
                      {
                        step: "STEP 01",
                        title: "Publish Unique Pipelines",
                        desc: "Publish a new tool chain built in Automation Studio (/automate) to receive an instant daily publish bonus.",
                        reward: "+100 P Instant",
                        ctaLabel: "Build in Automation Studio",
                        onClick: () => navigate("/automate"),
                      },
                      {
                        step: "STEP 02",
                        title: "Perpetual PoE Royalties",
                        desc: "Credits are automatically awarded whenever another user clones and completes a run using your pipeline.",
                        reward: "Share Link",
                        ctaLabel: "Explore Community Feed",
                        onClick: () => navigate("/community"),
                      },
                      {
                        step: "STEP 03",
                        title: "Unlock SEO Articles & Backlinks",
                        desc: "Redeem points to unlock blog drafts embedded with your unique deep link to drive search traffic.",
                        reward: "-50 P Permanent",
                        ctaLabel: "Unlock Pipeline Articles",
                        onClick: () => navigate("/pipelines"),
                      },
                      {
                        step: "STEP 04",
                        title: "Ad-Free · 100-Batch & Brand Perks",
                        desc: "Unlock VIP 100-file parallel batching and attach your external store or SNS link upon reaching PRO tier.",
                        reward: "Brand Equity",
                        ctaLabel: "Configure Brand & Promo Link",
                        onClick: () => setActiveStudioTab("brand"),
                      },
                    ]
                ).map((item) => (
                  <div
                    key={item.step}
                    className={cn(
                      "p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1a1b1e] flex flex-col justify-between gap-4 shadow-2xs",
                      SNAP_CARD_HOVER_CLASS,
                    )}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[10.5px] font-bold tabular-nums text-slate-400">
                          {item.step}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10.5px] font-bold tabular-nums bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/20">
                          {item.reward}
                        </span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-bold text-foreground tracking-tight">
                        {item.title}
                      </h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 dark:border-white/5">
                      <button
                        type="button"
                        onClick={item.onClick}
                        className="w-full py-2 px-3 rounded-xl text-xs font-bold bg-[#FCFCFD] dark:bg-[#202227] border border-slate-200/80 dark:border-white/10 hover:border-[#FF4200]/40 hover:text-[#FF4200] transition-colors flex items-center justify-between cursor-pointer"
                      >
                        <span>{item.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
