/**
 * SNAP CUT C2C 크리에이터 광장 · CARD 1 (좌측) 광장 탐색기 & 카테고리 사이드바
 * ---------------------------------------------------------------------------
 * 디자인 헌법: 메인 인덱스(/) 도구 카테고리 디자인 & 모션 문법 1:1 계승
 * [상단 2열 그리드]: '전체 파이프라인' + '업종별 실전 카테고리 5종' (총 6개 카드)
 * [하단 스위트 리스트]: '주간 베스트 Top 3' + '공식 인증 규격' + '내가 찜한 꿀팁'
 * 텍스트 크기 확대 & 큐빅 베지어 호버 리프트(-translate-y-1, scale-110, shadow-md) 적용
 * ---------------------------------------------------------------------------
 */

import React from "react";
import {
  Compass,
  ShoppingBag,
  Video,
  FileText,
  Palette,
  Layers,
  Trophy,
  ShieldCheck,
  Bookmark,
  Pin,
  Coins,
  Flame,
  LayoutGrid,
  FolderKanban,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { useCommunityStore, type CuratedFilterTab } from "@/stores/community-store";
import { useWalletStore } from "@/stores/wallet-store";
import type { CommunityCategory } from "@/types/community";
import { cn } from "@/lib/utils";

// ── 상단 2열 그리드: 전체 파이프라인 + 업종별 5대 실전 카테고리 ──
interface TopCategoryGridItem {
  id: "all" | CommunityCategory;
  label: string;
  sublabel: string;
  icon: React.ComponentType<{ className?: string }>;
}

const TOP_GRID_ITEMS: TopCategoryGridItem[] = [
  { id: "all", label: "전체 파이프라인", sublabel: "All Hub", icon: LayoutGrid },
  { id: "ecommerce", label: "이커머스/셀러", sublabel: "E-Commerce", icon: ShoppingBag },
  { id: "video", label: "숏폼/비디오", sublabel: "Shorts & Video", icon: Video },
  { id: "document", label: "PDF/문서 가공", sublabel: "Secure Doc", icon: FileText },
  { id: "design", label: "디자인/포토", sublabel: "Design & SNS", icon: Palette },
  { id: "batch", label: "대량 배치", sublabel: "Batch Infra", icon: Layers },
];

// ── 하단 스위트 리스트: 큐레이션 피드 3종 ──
interface BottomCuratedItem {
  id: CuratedFilterTab;
  label: string;
  sublabel: string;
  icon: React.ComponentType<{ className?: string }>;
  badge: string;
  badgeColor: string;
}

const BOTTOM_CURATED_ITEMS: BottomCuratedItem[] = [
  {
    id: "top3",
    label: "주간 베스트 Top 3",
    sublabel: "Weekly Champion",
    icon: Trophy,
    badge: "BEST",
    badgeColor: "bg-amber-500/10 text-amber-600 border-amber-500/25",
  },
  {
    id: "official",
    label: "공식 인증 규격",
    sublabel: "Enterprise Verified",
    icon: ShieldCheck,
    badge: "OFFICIAL",
    badgeColor: "bg-emerald-500/10 text-emerald-600 border-emerald-500/25",
  },
  {
    id: "bookmarked",
    label: "내가 찜한 꿀팁",
    sublabel: "Saved Bookmarks",
    icon: Pin,
    badge: "SAVED",
    badgeColor: "bg-slate-100 text-slate-600 border-slate-200/80 dark:bg-white/10 dark:text-slate-300",
  },
];

export function CommunitySidebarNav() {
  const navigate = useNavigate();
  const { locale } = useTranslation();
  const isKo = !locale || locale === "ko" || locale.startsWith("ko-");
  const cd = useCommonDict().community;
  const {
    activeCuratedTab,
    setActiveCuratedTab,
    selectedCategory,
    setCategory,
    openManagerModal,
    managedPipelines,
    presets,
    bookmarkedPresetIds,
  } = useCommunityStore();

  const points = useWalletStore((s) => s.points);
  const isAdFree = useWalletStore((s) => s.isAdFreeActive());

  const totalPresetsCount = presets.length;

  const getCategoryCount = (catId: "all" | CommunityCategory) => {
    if (catId === "all") return totalPresetsCount;
    return presets.filter((p) => p.category === catId).length;
  };

  // 상단 2열 그리드 클릭 핸들러
  const handleTopGridClick = (id: "all" | CommunityCategory) => {
    if (id === "all") {
      setActiveCuratedTab("all");
      setCategory("all");
    } else {
      setActiveCuratedTab("all");
      setCategory(id);
    }
  };

  // 하단 큐레이션 클릭 핸들러 (동일 탭 재클릭 시 'all'로 토글 해제)
  const handleBottomCuratedClick = (id: CuratedFilterTab) => {
    if (activeCuratedTab === id) {
      setActiveCuratedTab("all");
    } else {
      setActiveCuratedTab(id);
    }
  };

  return (
    <aside className="w-64 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-xs flex flex-col relative z-20 overflow-hidden select-none">
      {/* ── CARD 1 Header (메인 인덱스 완벽 일치: EXACT h-15) ── */}
      <div className="h-15 p-4 border-b border-slate-200/70 dark:border-white/10 flex items-center justify-between bg-white dark:bg-[#1a1b1e] rounded-t-2xl shrink-0">
        <div>
          <span className="text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase">
            CATEGORIES
          </span>
          <h2 className="text-sm sm:text-[15px] font-extrabold text-slate-900 dark:text-white tracking-tight">
            {isKo ? "도구 카테고리" : (cd?.sidebarHeader || "Tool Categories")}
          </h2>
        </div>
        <span className="px-2.5 py-0.5 bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 text-xs font-mono font-bold rounded-md border border-slate-200/80 dark:border-white/10 shadow-2xs">
          {totalPresetsCount} Presets
        </span>
      </div>

      {/* ── CARD 1 Body: 상단 2열 그리드 + 하단 스위트 리스트 ── */}
      <div className="flex-1 min-h-0 overflow-y-auto p-3 space-y-4">
        {/* SECTION 1: 상단 2열 그리드 (전체 파이프라인 + 업종별 카테고리 5종) */}
        <div>
          <div className="grid grid-cols-2 gap-2">
            {TOP_GRID_ITEMS.map((item) => {
              const Icon = item.icon;
              const isAll = item.id === "all";
              const isActive = isAll
                ? selectedCategory === "all" && activeCuratedTab === "all"
                : selectedCategory === item.id && activeCuratedTab === "all";

              const count = getCategoryCount(item.id);

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleTopGridClick(item.id)}
                  className={cn(
                    "relative flex flex-col items-center justify-center h-20 p-2 rounded-xl transition-all duration-200 group text-center cursor-pointer border select-none",
                    isActive
                      ? "bg-white dark:bg-[#1a1b1e] border-[#FF4200]/40 text-[#FF4200] shadow-[0_2px_12px_rgba(255,66,0,0.12)] ring-1 ring-[#FF4200]/25"
                      : "bg-white dark:bg-[#1a1b1e] border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/20 hover:bg-orange-50/15 hover:shadow-[0_2px_10px_rgba(255,66,0,0.08)] hover:text-slate-950 dark:hover:text-white shadow-2xs",
                  )}
                >
                  {/* Count Pill */}
                  <span
                    className={cn(
                      "absolute top-1.5 right-1.5 px-1.5 py-0.2 text-[9px] font-mono font-bold rounded-md transition-colors duration-200",
                      isActive
                        ? "bg-orange-50 dark:bg-orange-950/40 text-[#FF4200] border border-orange-200 dark:border-orange-500/30 shadow-2xs font-bold"
                        : "bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-400 border border-slate-200/60 dark:border-white/10 group-hover:bg-orange-50 group-hover:text-[#FF4200] group-hover:border-orange-200",
                    )}
                  >
                    {count}
                  </span>

                  <Icon
                    className={cn(
                      "w-5 h-5 mb-1 transition-transform duration-200 group-hover:scale-105",
                      isActive
                        ? "text-[#FF4200]"
                        : "text-slate-600 dark:text-slate-400 group-hover:text-[#FF4200]",
                    )}
                  />

                  <span className="text-[11.5px] font-bold tracking-tight leading-tight transition-colors">
                    {isKo ? item.label : (cd?.categories?.[item.id] || item.label)}
                  </span>
                  <span
                    className={cn(
                      "text-[9px] font-mono tracking-tighter transition-colors",
                      isActive ? "text-orange-500/80" : "text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300",
                    )}
                  >
                    {item.sublabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* SECTION 2: 하단 스위트 리스트 (주간 베스트 Top 3 + 공식 인증 규격 + 내가 찜한 꿀팁) */}
        <div className="pt-2 border-t border-slate-200/70 dark:border-white/10 space-y-1.5">
          <div className="px-1 text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase">
            Curated Suites
          </div>

          <div className="space-y-1.5">
            {BOTTOM_CURATED_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeCuratedTab === item.id && selectedCategory === "all";

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleBottomCuratedClick(item.id)}
                  className={cn(
                    "w-full flex items-center justify-between p-2.5 rounded-xl border transition-all duration-200 group cursor-pointer text-left shadow-2xs",
                    isActive
                      ? "bg-white dark:bg-[#1a1b1e] border-[#FF4200]/40 shadow-[0_2px_12px_rgba(255,66,0,0.12)] ring-1 ring-[#FF4200]/25 text-slate-900 dark:text-white"
                      : "border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1a1b1e] hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/20 hover:shadow-[0_2px_12px_rgba(255,66,0,0.08)] text-slate-800 dark:text-slate-200",
                  )}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={cn(
                        "w-7 h-7 rounded-lg flex items-center justify-center shrink-0 shadow-2xs transition-colors duration-200",
                        isActive
                          ? "bg-[#FF4200] text-white"
                          : "bg-slate-900 dark:bg-white text-white dark:text-slate-900 group-hover:bg-[#FF4200] dark:group-hover:text-white",
                      )}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-left min-w-0">
                      <div
                        className={cn(
                          "text-xs font-bold transition-colors truncate",
                          isActive
                            ? "text-[#FF4200]"
                            : "text-slate-900 dark:text-white group-hover:text-[#FF4200]",
                        )}
                      >
                        {isKo ? item.label : (cd?.curated?.[item.id] || item.label)}
                      </div>
                      <div
                        className={cn(
                          "text-[10px] font-mono",
                          isActive ? "text-orange-600/80" : "text-slate-400 dark:text-slate-500",
                        )}
                      >
                        {item.id === "bookmarked" && bookmarkedPresetIds.length > 0
                          ? (isKo
                              ? `${bookmarkedPresetIds.length}개 보관중`
                              : (cd?.curated?.bookmarkedCount || "{count} Saved").replace(
                                  "{count}",
                                  String(bookmarkedPresetIds.length),
                                ))
                          : item.sublabel}
                      </div>
                    </div>
                  </div>
                  <span
                    className={cn(
                      "px-1.5 py-0.5 text-[9px] rounded font-mono transition-colors",
                      isActive
                        ? "font-extrabold bg-[#FF4200] text-white"
                        : item.id === "bookmarked" && bookmarkedPresetIds.length > 0
                          ? "font-bold bg-orange-50 text-[#FF4200] border border-orange-200 dark:bg-orange-950/40 dark:border-orange-500/30"
                          : "font-bold bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-300 border border-slate-200/80 dark:border-white/10",
                    )}
                  >
                    {item.id === "bookmarked" && bookmarkedPresetIds.length > 0
                      ? `${bookmarkedPresetIds.length} PINNED`
                      : item.badge}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── CARD 1 Footer: 크리에이터 지갑 & 파이프라인 관리 (Curated Suites와 디자인 100% 통일) ── */}
      <div className="p-3 border-t border-slate-200/70 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02] space-y-1.5 shrink-0">
        <div className="px-1 text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase">
          Creator Studio
        </div>
        <button
          type="button"
          onClick={() => navigate("/wallet")}
          className="w-full flex items-center justify-between p-2.5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1a1b1e] hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/20 hover:shadow-[0_2px_12px_rgba(255,66,0,0.08)] text-slate-800 dark:text-slate-200 transition-all duration-200 group cursor-pointer text-left shadow-2xs"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 shadow-2xs transition-colors duration-200 bg-slate-900 dark:bg-white text-white dark:text-slate-900 group-hover:bg-[#FF4200] dark:group-hover:text-white">
              <Coins className="w-3.5 h-3.5" />
            </div>
            <div className="text-left min-w-0">
              <div className="text-xs font-bold transition-colors truncate text-slate-900 dark:text-white group-hover:text-[#FF4200]">
                {isKo ? "내 크리에이터 지갑" : (cd?.walletTitle || "Creator Wallet")}
              </div>
              <div className="text-[10px] font-mono text-slate-400 dark:text-slate-500 font-semibold">
                {isKo
                  ? `${points.toLocaleString()} P 보유`
                  : (cd?.walletBalance || "{points} P").replace("{points}", points.toLocaleString())}
              </div>
            </div>
          </div>
          <span className="px-1.5 py-0.5 text-[9px] rounded font-mono font-bold bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-300 border border-slate-200/80 dark:border-white/10">
            {isAdFree
              ? (isKo ? "VIP 무광고" : (cd?.walletAdFree || "VIP Ad-Free"))
              : (isKo ? "포인트 교환소" : (cd?.walletShop || "Rewards Shop"))}
          </span>
        </button>

        {/* ── 파이프라인 관리 버튼 (상단 Curated Suites와 1:1 완벽 일치) ── */}
        <button
          type="button"
          onClick={() => navigate("/pipelines")}
          className="w-full flex items-center justify-between p-2.5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1a1b1e] hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/20 hover:shadow-[0_2px_12px_rgba(255,66,0,0.08)] text-slate-800 dark:text-slate-200 transition-all duration-200 group cursor-pointer text-left shadow-2xs"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 shadow-2xs transition-colors duration-200 bg-slate-900 dark:bg-white text-white dark:text-slate-900 group-hover:bg-[#FF4200] dark:group-hover:text-white">
              <FolderKanban className="w-3.5 h-3.5" />
            </div>
            <div className="text-left min-w-0">
              <div className="text-xs font-bold transition-colors truncate text-slate-900 dark:text-white group-hover:text-[#FF4200]">
                {isKo ? "파이프라인 관리" : (cd?.managePipelines || "Manage Pipelines")}
              </div>
              <div className="text-[10px] font-mono text-slate-400 dark:text-slate-500">
                Workflow Hub
              </div>
            </div>
          </div>
          <span className="px-1.5 py-0.5 text-[9px] rounded font-mono font-bold bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-300 border border-slate-200/80 dark:border-white/10">
            {isKo
              ? `${managedPipelines.length}개`
              : (cd?.countUnit || "{count}").replace("{count}", String(managedPipelines.length))}
          </span>
        </button>
      </div>
    </aside>
  );
}

export default CommunitySidebarNav;
