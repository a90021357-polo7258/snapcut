/**
 * SNAP CUT C2C 크리에이터 광장 · 포인트 리워드 지갑 모달 (Swiss Studio Vault)
 * ---------------------------------------------------------------------------
 * 디자인 헌법:
 * 1. 형식 100% 보존: 3대 탭(자산/원장/가이드) + 4대 핵심 지표 + 4대 바우처(2x2 그리드)
 * 2. 'PRO 시작하기' 모달(pro-upgrade-modal.tsx)의 심플 벤토 UI 미학 이식:
 *    - bg-slate-50/70 & bg-white/[0.03] 은은한 카드 베이스 + 1px border-slate-200/80
 *    - 둥근 사각 아이콘 뱃지(w-6 h-6 rounded-lg bg-[#FF4200]/10 text-[#FF4200])
 *    - 두 번째 사진과 동일한 시그니처 오렌지(#FF4200) 메인 버튼 시스템
 *    - 절제된 타이포그래피 & 8pt Grid 정렬
 * ---------------------------------------------------------------------------
 */

import React, { useState, useMemo, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  SNAP_BACKDROP_EXIT,
  SNAP_BACKDROP_TRANSITION,
  SNAP_MODAL_BACKDROP_CLASS,
  SNAP_MODAL_EXIT,
  SNAP_MODAL_PANEL_CLASS,
  SNAP_MODAL_SPRING,
} from "@/lib/motion-tokens";
import {
  X,
  Coins,
  Crown,
  Clock,
  ShieldCheck,
  Gift,
  ArrowRight,
  TrendingUp,
  Sparkles,
  FileText,
  Rocket,
  Workflow,
  ReceiptText,
  HelpCircle,
  ArrowUpRight,
  Zap,
  Lock,
} from "lucide-react";
import { toast } from "sonner";
import { useWalletStore } from "@/stores/wallet-store";
import { useCommunityStore } from "@/stores/community-store";
import { cn } from "@/lib/utils";

type WalletTab = "assets" | "ledger" | "guide";
type LedgerFilter = "all" | "royalty" | "article" | "spend";

export function PointWalletModal() {
  const isOpen = useWalletStore((s) => s.isWalletModalOpen);
  const closeWalletModal = useWalletStore((s) => s.closeWalletModal);
  const points = useWalletStore((s) => s.points);
  const tier = useWalletStore((s) => s.tier);
  const totalEarned = useWalletStore((s) => s.totalEarned);
  const royaltyEarned = useWalletStore((s) => s.royaltyEarned || 0);
  const transactions = useWalletStore((s) => s.transactions);
  const isAdFree = useWalletStore((s) => s.isAdFreeActive());
  const timeRemaining = useWalletStore((s) => s.getFormattedTimeRemaining());
  const isFeedBoost = useWalletStore((s) => s.isFeedBoostActive());
  const boostTimeRemaining = useWalletStore((s) => s.getFeedBoostTimeRemaining());

  const redeemAdFree24h = useWalletStore((s) => s.redeemAdFree24h);
  const redeemAdFreeVip30d = useWalletStore((s) => s.redeemAdFreeVip30d);
  const redeemFeedBoost24h = useWalletStore((s) => s.redeemFeedBoost24h);

  const openManagerModal = useCommunityStore((s) => s.openManagerModal);
  const managedPipelines = useCommunityStore((s) => s.managedPipelines);

  const [activeTab, setActiveTab] = useState<WalletTab>("assets");
  const [ledgerFilter, setLedgerFilter] = useState<LedgerFilter>("all");

  // 트랜잭션 필터링 로직
  const filteredTransactions = useMemo(() => {
    if (ledgerFilter === "all") return transactions;
    if (ledgerFilter === "royalty") {
      return transactions.filter(
        (t) => t.category === "royalty" || t.reason.includes("로열티")
      );
    }
    if (ledgerFilter === "article") {
      return transactions.filter(
        (t) => t.category === "article" || t.reason.includes("원고")
      );
    }
    if (ledgerFilter === "spend") {
      return transactions.filter((t) => t.type === "spend");
    }
    return transactions;
  }, [transactions, ledgerFilter]);

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeWalletModal();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, closeWalletModal]);

  const handleRedeem24h = () => {
    const res = redeemAdFree24h();
    if (res.success) {
      toast.success(res.message);
    } else {
      toast.error(res.message);
    }
  };

  const handleRedeem30d = () => {
    const res = redeemAdFreeVip30d();
    if (res.success) {
      toast.success(res.message);
    } else {
      toast.error(res.message);
    }
  };

  const handleRedeemBoost = () => {
    const res = redeemFeedBoost24h();
    if (res.success) {
      toast.success(res.message);
    } else {
      toast.error(res.message);
    }
  };

  const handleOpenPipelineManager = () => {
    closeWalletModal();
    window.location.href = "/pipelines";
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="wallet-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-hidden select-none"
        >
          {/* Backdrop Blur Fade Motion */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: SNAP_BACKDROP_TRANSITION }}
            exit={{ opacity: 0, transition: SNAP_BACKDROP_EXIT }}
            aria-hidden="true"
            className={SNAP_MODAL_BACKDROP_CLASS}
            onClick={closeWalletModal}
          />

          {/* Modal Window Container (스위스 화이트 벤토 와이드스크린 규격) */}
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0, transition: SNAP_MODAL_SPRING }}
            exit={{ scale: 0.97, opacity: 0, y: 8, transition: SNAP_MODAL_EXIT }}
            data-lenis-prevent="true"
            className={cn(
              "relative z-10 w-[94vw] max-w-[780px] h-[82vh] max-h-[740px] flex flex-col overflow-hidden text-left",
              SNAP_MODAL_PANEL_CLASS,
            )}
          >
          {/* ── Modal Header: 'PRO 시작하기' 감성의 깔끔한 타이틀 바 (h-16) ── */}
          <div className="h-16 px-6 sm:px-8 border-b border-slate-200/80 dark:border-white/10 flex items-center justify-between shrink-0 bg-white dark:bg-[#1a1b1e]">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-2xl bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/20 flex items-center justify-center shrink-0 shadow-2xs">
                <Coins className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FF4200]/10 border border-[#FF4200]/20 text-[10px] font-mono font-bold text-[#FF4200]">
                    SNAP CUT VAULT
                  </span>
                  <h2
                    id="wallet-modal-title"
                    className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white tracking-tight truncate"
                  >
                    크리에이터 볼트
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/25 shrink-0">
                    {points.toLocaleString()} P 가용
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                  크리에이터 프리셋 기여 내역과 커뮤니티 포인트를 통합 관리합니다.
                </p>
              </div>
            </div>

            {/* Close Button (두 번째 사진과 동일한 둥근 닫기 버튼) */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={closeWalletModal}
                className="w-8 h-8 rounded-xl bg-slate-100/80 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white flex items-center justify-center transition-all cursor-pointer"
                title="닫기"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* ── 상단 3대 세그먼트 탭 컨트롤 (형식 유지) ── */}
          <div className="px-6 sm:px-8 pt-3.5 pb-2 shrink-0 bg-white dark:bg-[#1a1b1e]">
            <div className="p-1 bg-slate-100 dark:bg-white/[0.05] rounded-2xl flex items-center gap-1 border border-slate-200/80 dark:border-white/5">
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveTab("assets")}
                className={cn(
                  "relative flex-1 py-1.5 px-3 rounded-xl text-xs sm:text-[13px] font-extrabold transition-colors duration-200 cursor-pointer flex items-center justify-center gap-1.5",
                  activeTab === "assets"
                    ? "text-slate-900 dark:text-white"
                    : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                )}
              >
                {activeTab === "assets" && (
                  <motion.div
                    layoutId="wallet-active-tab-pill"
                    transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    className="absolute inset-0 bg-white dark:bg-[#22252d] rounded-xl shadow-xs border border-slate-200/80 dark:border-white/10 z-[-1]"
                  />
                )}
                <Gift className="w-3.5 h-3.5 text-[#FF4200]" />
                <span>자산 볼트 & 교환 스토어</span>
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveTab("ledger")}
                className={cn(
                  "relative flex-1 py-1.5 px-3 rounded-xl text-xs sm:text-[13px] font-extrabold transition-colors duration-200 cursor-pointer flex items-center justify-center gap-1.5",
                  activeTab === "ledger"
                    ? "text-slate-900 dark:text-white"
                    : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                )}
              >
                {activeTab === "ledger" && (
                  <motion.div
                    layoutId="wallet-active-tab-pill"
                    transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    className="absolute inset-0 bg-white dark:bg-[#22252d] rounded-xl shadow-xs border border-slate-200/80 dark:border-white/10 z-[-1]"
                  />
                )}
                <ReceiptText className="w-3.5 h-3.5 text-[#FF4200]" />
                <span>PoE 로열티 원장</span>
                <span className="px-1.5 py-0.2 rounded text-[10px] font-mono font-bold bg-slate-200/60 dark:bg-white/10 text-slate-700 dark:text-slate-300">
                  {transactions.length}
                </span>
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveTab("guide")}
                className={cn(
                  "relative flex-1 py-1.5 px-3 rounded-xl text-xs sm:text-[13px] font-extrabold transition-colors duration-200 cursor-pointer flex items-center justify-center gap-1.5",
                  activeTab === "guide"
                    ? "text-slate-900 dark:text-white"
                    : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                )}
              >
                {activeTab === "guide" && (
                  <motion.div
                    layoutId="wallet-active-tab-pill"
                    transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    className="absolute inset-0 bg-white dark:bg-[#22252d] rounded-xl shadow-xs border border-slate-200/80 dark:border-white/10 z-[-1]"
                  />
                )}
                <HelpCircle className="w-3.5 h-3.5 text-[#FF4200]" />
                <span>크레딧 및 패스 가이드</span>
              </motion.button>
            </div>
          </div>

          {/* ── Modal Body: 탭 콘텐츠 영역 ── */}
          <div className="flex-1 min-h-0 overflow-y-auto px-6 sm:px-8 py-3 flex flex-col">
            <AnimatePresence mode="wait">
              {/* ══════════════════════════════════════════════════════════════
                  탭 1: 자산 볼트 & 4대 리워드 교환 스토어 (형식 유지 + UI 고도화)
              ══════════════════════════════════════════════════════════════ */}
              {activeTab === "assets" && (
                <motion.div
                  key="assets"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full flex-1 flex flex-col justify-between min-h-0 space-y-3.5"
                >
                  {/* 1. 4대 핵심 지표 벤토 그리드 ('PRO 시작하기' Feature 카드 룩 1:1) */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                    {/* 카드 1: 보유 크레딧 */}
                    <motion.div
                      whileHover={{ y: -2, transition: { type: "spring", stiffness: 400, damping: 24 } }}
                      className="p-3.5 rounded-xl bg-slate-50/70 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 transition-all shadow-2xs flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <div className="w-5 h-5 rounded-md bg-[#FF4200]/10 text-[#FF4200] flex items-center justify-center shrink-0">
                            <Coins className="w-3 h-3" />
                          </div>
                          <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400">
                            보유 크레딧
                          </span>
                        </div>
                        <span className="px-1.5 py-0.2 rounded text-[9px] font-mono font-bold bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/20">
                          {tier === "master_seller" ? "마스터" : tier === "pro_creator" ? "프로" : "스타터"}
                        </span>
                      </div>
                      <div className="my-1.5">
                        <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white font-mono tracking-tight flex items-baseline gap-1">
                          <span>{points.toLocaleString()}</span>
                          <span className="text-xs font-bold text-[#FF4200]">P</span>
                        </div>
                      </div>
                      <div className="text-[10px] text-slate-400 dark:text-slate-500 font-mono truncate">
                        누적 획득 {totalEarned.toLocaleString()}P
                      </div>
                    </motion.div>

                    {/* 카드 2: PoE 실행 로열티 */}
                    <motion.div
                      whileHover={{ y: -2, transition: { type: "spring", stiffness: 400, damping: 24 } }}
                      className="p-3.5 rounded-xl bg-slate-50/70 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 transition-all shadow-2xs flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <div className="w-5 h-5 rounded-md bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
                            <TrendingUp className="w-3 h-3" />
                          </div>
                          <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400">
                            PoE 로열티
                          </span>
                        </div>
                      </div>
                      <div className="my-1.5">
                        <div className="text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono tracking-tight flex items-baseline gap-1">
                          <span>+{royaltyEarned.toLocaleString()}</span>
                          <span className="text-xs font-bold">P</span>
                        </div>
                      </div>
                      <div className="text-[10px] text-slate-400 dark:text-slate-500 font-mono truncate">
                        프리셋 기여 기록
                      </div>
                    </motion.div>

                    {/* 카드 3: 등록 파이프라인 */}
                    <motion.div
                      whileHover={{ y: -2, transition: { type: "spring", stiffness: 400, damping: 24 } }}
                      className="p-3.5 rounded-xl bg-slate-50/70 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 transition-all shadow-2xs flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <div className="w-5 h-5 rounded-md bg-slate-200/80 dark:bg-white/10 text-slate-700 dark:text-slate-300 flex items-center justify-center shrink-0">
                            <Workflow className="w-3 h-3" />
                          </div>
                          <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400">
                            등록 파이프라인
                          </span>
                        </div>
                      </div>
                      <div className="my-1.5">
                        <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white font-mono tracking-tight">
                          {managedPipelines.length}
                          <span className="text-xs font-bold text-slate-400 ml-1">개</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleOpenPipelineManager}
                        className="text-[10px] font-bold text-[#FF4200] hover:underline flex items-center gap-0.5 cursor-pointer"
                      >
                        <span>체인 관리</span>
                        <ArrowUpRight className="w-2.5 h-2.5" />
                      </button>
                    </motion.div>

                    {/* 카드 4: 멤버십 패스 */}
                    <motion.div
                      whileHover={{ y: -2, transition: { type: "spring", stiffness: 400, damping: 24 } }}
                      className="p-3.5 rounded-xl bg-slate-50/70 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 transition-all shadow-2xs flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <div className="w-5 h-5 rounded-md bg-slate-200/80 dark:bg-white/10 text-slate-700 dark:text-slate-300 flex items-center justify-center shrink-0">
                            {isAdFree ? (
                              <ShieldCheck className="w-3 h-3 text-emerald-500" />
                            ) : (
                              <Clock className="w-3 h-3 text-slate-400" />
                            )}
                          </div>
                          <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400">
                            멤버십 패스
                          </span>
                        </div>
                      </div>
                      <div className="my-1.5">
                        <div className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white truncate">
                          {isAdFree ? "VIP 쾌속 렌더" : "스탠다드 패스"}
                        </div>
                      </div>
                      <div className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 truncate">
                        {isAdFree ? `${timeRemaining} 광고 제거` : isFeedBoost ? `${boostTimeRemaining} 부스트` : "기본 웹 플랜"}
                      </div>
                    </motion.div>
                  </div>

                  {/* 2. 4대 실전 리워드 바우처 교환 센터 (형식 유지 + 'PRO 시작하기' UI 감성 이식) */}
                  <div className="flex-1 flex flex-col justify-between space-y-2.5 pt-0.5">
                    <div className="flex items-center justify-between shrink-0">
                      <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Gift className="w-4 h-4 text-[#FF4200]" />
                        <span>스냅컷 4대 멤버십 리워드 교환</span>
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">
                        교환 즉시 현재 브라우저에 적용
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 flex-1">
                      {/* 바우처 1: 24시간 무광고 쾌속 패스 (100 P) */}
                      <motion.div
                        whileHover={{ y: -2, transition: { type: "spring", stiffness: 400, damping: 24 } }}
                        className="p-3.5 sm:p-4 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#1d1f25] flex flex-col justify-between space-y-3 shadow-2xs hover:border-slate-300 dark:hover:border-white/20 hover:shadow-xs transition-all"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-xl bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/20 flex items-center justify-center shrink-0">
                                <Zap className="w-3.5 h-3.5" />
                              </div>
                              <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                                24시간 무광고 쾌속 패스
                              </h4>
                            </div>
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/20">
                              100 P
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                            변환 및 가공 후 3초 대기 없이 0초 즉시 다운로드 스킵.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={handleRedeem24h}
                          disabled={points < 100}
                          className={cn(
                            "w-full h-9.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-xs",
                            points >= 100
                              ? "bg-[#FF4200] hover:bg-[#E03A00] text-white hover:shadow-sm active:scale-[0.99]"
                              : "bg-slate-100 dark:bg-white/5 text-slate-400 border border-slate-200/60 dark:border-white/5 cursor-not-allowed"
                          )}
                        >
                          <Zap className="w-3.5 h-3.5" />
                          <span>100 P로 즉시 교환</span>
                        </button>
                      </motion.div>

                      {/* 바우처 2: 애드센스 원고 확정 발행 (50 P) */}
                      <motion.div
                        whileHover={{ y: -2, transition: { type: "spring", stiffness: 400, damping: 24 } }}
                        className="p-3.5 sm:p-4 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#1d1f25] flex flex-col justify-between space-y-3 shadow-2xs hover:border-slate-300 dark:hover:border-white/20 hover:shadow-xs transition-all"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-xl bg-orange-500/10 text-[#FF4200] border border-orange-500/20 flex items-center justify-center shrink-0">
                                <FileText className="w-3.5 h-3.5" />
                              </div>
                              <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                                애드센스 원고 확정 발행
                              </h4>
                            </div>
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/20">
                              50 P
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                            전용 딥링크가 심어진 고단가 블로그 원고 잠금 해제 및 백링크 복사.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={handleOpenPipelineManager}
                          className="w-full h-9.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-xs bg-[#FF4200] hover:bg-[#E03A00] text-white hover:shadow-sm active:scale-[0.99]"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>파이프라인 관리에서 해금</span>
                          <ArrowRight className="w-3 h-3 ml-0.5" />
                        </button>
                      </motion.div>

                      {/* 바우처 3: 광장 피드 24h 상단 부스트 (200 P) */}
                      <motion.div
                        whileHover={{ y: -2, transition: { type: "spring", stiffness: 400, damping: 24 } }}
                        className="p-3.5 sm:p-4 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#1d1f25] flex flex-col justify-between space-y-3 shadow-2xs hover:border-slate-300 dark:hover:border-white/20 hover:shadow-xs transition-all"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-xl bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/20 flex items-center justify-center shrink-0">
                                <Rocket className="w-3.5 h-3.5" />
                              </div>
                              <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                                광장 피드 24h 상단 부스트
                              </h4>
                            </div>
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/20">
                              200 P
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                            내 파이프라인을 크리에이터 광장 메인 최상단에 24시간 하이라이트 핀 고정.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={handleRedeemBoost}
                          disabled={points < 200}
                          className={cn(
                            "w-full h-9.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-xs",
                            points >= 200
                              ? "bg-[#FF4200] hover:bg-[#E03A00] text-white hover:shadow-sm active:scale-[0.99]"
                              : "bg-slate-100 dark:bg-white/5 text-slate-400 border border-slate-200/60 dark:border-white/5 cursor-not-allowed"
                          )}
                        >
                          <Rocket className="w-3.5 h-3.5" />
                          <span>{isFeedBoost ? "부스트 24시간 연장 (+200P)" : "200 P로 부스트 활성화"}</span>
                        </button>
                      </motion.div>

                      {/* 바우처 4: 30일 VIP 확장 패스 (1,000 P) */}
                      <motion.div
                        whileHover={{ y: -2, transition: { type: "spring", stiffness: 400, damping: 24 } }}
                        className="p-3.5 sm:p-4 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#1d1f25] flex flex-col justify-between space-y-3 shadow-2xs hover:border-slate-300 dark:hover:border-white/20 hover:shadow-xs transition-all"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-xl bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/20 flex items-center justify-center shrink-0">
                                <Crown className="w-3.5 h-3.5" />
                              </div>
                              <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                                30일 VIP 확장 패스
                              </h4>
                            </div>
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/20">
                              1,000 P
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                            30일간 완전 무광고 + 100장 대용량 병렬 배치 렌더링 우선권 부여.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={handleRedeem30d}
                          disabled={points < 1000}
                          className={cn(
                            "w-full h-9.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-xs",
                            points >= 1000
                              ? "bg-[#FF4200] hover:bg-[#E03A00] text-white hover:shadow-sm active:scale-[0.99]"
                              : "bg-slate-100 dark:bg-white/5 text-slate-400 border border-slate-200/60 dark:border-white/5 cursor-not-allowed"
                          )}
                        >
                          <Crown className="w-3.5 h-3.5" />
                          <span>1,000 P로 VIP 교환</span>
                        </button>
                      </motion.div>
                    </div>
                  </div>

                  {/* 하단 브랜드 철학 검증 바 ('PRO 시작하기' Trust 풋터 감성) */}
                  <div className="mt-auto pt-2.5 pb-0.5 flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-200/60 dark:border-white/5 shrink-0">
                    <span className="flex items-center gap-1.5">
                      <Lock className="w-3 h-3 text-[#FF4200]" />
                      <span>브라우저 IndexedDB 보관함</span>
                    </span>
                    <span className="font-mono text-[10px] text-slate-400 dark:text-slate-500">
                      SNAP CUT PROTOCOL v2.0
                    </span>
                  </div>
                </motion.div>
              )}

              {/* ══════════════════════════════════════════════════════════════
                  탭 2: 로열티 트랜잭션 원장 (형식 유지 + UI 고도화)
              ══════════════════════════════════════════════════════════════ */}
              {activeTab === "ledger" && (
                <motion.div
                  key="ledger"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full flex-1 flex flex-col justify-between min-h-0 space-y-3"
                >
                  {/* 상단 필터 툴바 */}
                  <div className="flex flex-wrap items-center justify-between gap-2 p-1 rounded-xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/5 shrink-0">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setLedgerFilter("all")}
                        className={cn(
                          "px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer",
                          ledgerFilter === "all"
                            ? "bg-white dark:bg-[#1d1f25] text-slate-900 dark:text-white shadow-xs"
                            : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                        )}
                      >
                        전체 ({transactions.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setLedgerFilter("royalty")}
                        className={cn(
                          "px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer",
                          ledgerFilter === "royalty"
                            ? "bg-white dark:bg-[#1d1f25] text-emerald-600 dark:text-emerald-400 shadow-xs"
                            : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                        )}
                      >
                        기여 기록
                      </button>
                      <button
                        type="button"
                        onClick={() => setLedgerFilter("article")}
                        className={cn(
                          "px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer",
                          ledgerFilter === "article"
                            ? "bg-white dark:bg-[#1d1f25] text-[#FF4200] shadow-xs"
                            : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                        )}
                      >
                        원고 발행 (-50P)
                      </button>
                      <button
                        type="button"
                        onClick={() => setLedgerFilter("spend")}
                        className={cn(
                          "px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer",
                          ledgerFilter === "spend"
                            ? "bg-white dark:bg-[#1d1f25] text-slate-900 dark:text-white shadow-xs"
                            : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                        )}
                      >
                        교환 지출
                      </button>
                    </div>

                    <span className="text-[10px] font-mono text-slate-400 pr-2">
                      브라우저 SHA-256 해시 기록 완료
                    </span>
                  </div>

                  {/* 트랜잭션 목록 */}
                  <div className="flex-1 min-h-0 overflow-y-auto space-y-2 pr-0.5">
                    {filteredTransactions.length === 0 ? (
                      <div className="h-full min-h-[220px] flex flex-col items-center justify-center p-8 text-center space-y-2.5 rounded-2xl border border-dashed border-slate-200 dark:border-white/10">
                        <ReceiptText className="w-8 h-8 mx-auto text-slate-300 dark:text-slate-600" />
                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                          해당 조건의 트랜잭션 내역이 없습니다.
                        </p>
                        <p className="text-[11px] text-slate-400 max-w-sm">
                          파이프라인을 광장에 공유하면 타인 실행 시 프리셋 공유 이력이 브라우저에 자동 기록됩니다.
                        </p>
                      </div>
                    ) : (
                      filteredTransactions.map((tx) => (
                        <div
                          key={tx.id}
                          className="p-3 rounded-xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1d1f25] flex items-center justify-between text-xs shadow-2xs hover:border-slate-300 transition-colors"
                        >
                          <div className="flex items-center gap-2.5 min-w-0 pr-2">
                            <div
                              className={cn(
                                "w-7 h-7 rounded-lg flex items-center justify-center shrink-0 font-bold",
                                tx.type === "earn"
                                  ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                                  : "bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300"
                              )}
                            >
                              {tx.type === "earn" ? (
                                <TrendingUp className="w-3.5 h-3.5" />
                              ) : (
                                <Zap className="w-3.5 h-3.5 text-[#FF4200]" />
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="font-bold text-slate-900 dark:text-white truncate">
                                {tx.reason}
                              </p>
                              <div className="flex items-center gap-1.5 mt-0.5 text-[10px] font-mono text-slate-400">
                                <span>{new Date(tx.timestamp).toLocaleString("ko-KR")}</span>
                                <span>•</span>
                                <span className="uppercase">{tx.id.slice(0, 12)}...</span>
                              </div>
                            </div>
                          </div>

                          <div className="text-right shrink-0">
                            <span
                              className={cn(
                                "text-sm font-mono font-black",
                                tx.type === "earn"
                                  ? "text-emerald-600 dark:text-emerald-400"
                                  : "text-rose-500 dark:text-rose-400"
                              )}
                            >
                              {tx.type === "earn" ? `+${tx.amount}` : tx.amount} P
                            </span>
                            <div className="text-[10px] font-mono text-slate-400">
                              {tx.type === "earn" ? "정상 적립" : "사용 완료"}
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* 하단 요약 바 */}
                  <div className="mt-auto p-3.5 rounded-xl bg-slate-50/90 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 flex items-center justify-between text-xs shrink-0 shadow-2xs">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-lg bg-[#FF4200]/10 text-[#FF4200] flex items-center justify-center shrink-0">
                        <Lock className="w-3 h-3" />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white">
                          브라우저 SHA-256 기록 원장
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono">
                          브라우저 IndexedDB 보관 • 기기 내 저장
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-right">
                      <div>
                        <div className="text-[10px] font-mono text-slate-400 uppercase">보유 크레딧</div>
                        <div className="text-xs sm:text-sm font-black text-slate-900 dark:text-white font-mono">
                          {points.toLocaleString()} P
                        </div>
                      </div>
                      <div className="w-px h-5 bg-slate-200 dark:bg-white/10" />
                      <div>
                        <div className="text-[10px] font-mono text-slate-400 uppercase">누적 PoE</div>
                        <div className="text-xs sm:text-sm font-black text-emerald-600 dark:text-emerald-400 font-mono">
                          +{royaltyEarned.toLocaleString()} P
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* ══════════════════════════════════════════════════════════════
                  탭 3: 프리셋 공유 플라이휠 수익화 가이드 (형식 유지 + UI 고도화)
              ══════════════════════════════════════════════════════════════ */}
              {activeTab === "guide" && (
                <motion.div
                  key="guide"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full flex-1 flex flex-col justify-between min-h-0 space-y-3"
                >
                  {/* 상단 플라이휠 배너 */}
                  <div className="p-3.5 sm:p-4 rounded-xl bg-slate-50/70 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 space-y-1 shrink-0">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#FF4200]" />
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                        크리에이터 프리셋 공유 안내
                      </h4>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      스냅컷은 크리에이터의 도구 조합 노하우를 링크로 쉽게 공유할 수 있도록 지원합니다. 웹 브라우저에서
                      검증된 프리셋과 활용 가이드를 공유해 커뮤니티 크리에이터 활동을 이어갈 수 있습니다.
                    </p>
                  </div>

                  {/* 4단계 스텝 카드 */}
                  <div className="flex-1 flex flex-col justify-between space-y-2">
                    {[
                      {
                        step: "01",
                        title: "파이프라인 광장 공식 등록",
                        desc: "작업실에서 완성한 도구 체인을 등록 시 웰컴 보너스 즉시 적립",
                        reward: "+100 P",
                      },
                      {
                        step: "02",
                        title: "타인 실행 프리셋 공유",
                        desc: "검증된 나만의 파이프라인 프리셋을 커뮤니티 광장에 공유",
                        reward: "프리셋 공유 링크",
                      },
                      {
                        step: "03",
                        title: "고단가 애드센스 마크다운 원고 해금",
                        desc: "블로그 활용 가이드 원고와 전용 프리셋 딥링크 활용",
                        reward: "-50 P",
                      },
                      {
                        step: "04",
                        title: "외부 블로그/SNS 배포 & 무한 선순환",
                        desc: "외부 독자가 딥링크로 접속해 파이프라인을 간편하게 바로 실행",
                        reward: "무한 환원 🚀",
                      },
                    ].map((s) => (
                      <div
                        key={s.step}
                        className="p-3 rounded-xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1d1f25] flex items-center justify-between shadow-2xs"
                      >
                        <div className="flex items-center gap-2.5 min-w-0 pr-2">
                          <span className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300 font-mono font-bold text-[10px] flex items-center justify-center shrink-0">
                            {s.step}
                          </span>
                          <div>
                            <h5 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-tight">
                              {s.title}
                            </h5>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-tight">
                              {s.desc}
                            </p>
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#FF4200]/10 text-[#FF4200] shrink-0">
                          {s.reward}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* 하단 CTA */}
                  <div className="mt-auto pt-1 shrink-0">
                    <button
                      type="button"
                      onClick={handleOpenPipelineManager}
                      className="w-full h-11 rounded-xl bg-[#FF4200] hover:bg-[#E03A00] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs active:scale-[0.99]"
                    >
                      <Workflow className="w-4 h-4" />
                      <span>내 파이프라인 관리하러 가기</span>
                      <ArrowRight className="w-4 h-4 opacity-80" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default PointWalletModal;
