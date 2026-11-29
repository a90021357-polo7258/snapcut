import {
  Award,
  Coins,
  Gift,
  HelpCircle,
  ReceiptText,
  Sparkles,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AppLayout } from "@/components/layout/app-layout";
import { WalletCenterBoard } from "@/components/wallet/wallet-center-board";
import { WalletInspector } from "@/components/wallet/wallet-inspector";
import { WalletSidebarNav } from "@/components/wallet/wallet-sidebar-nav";
import { useMobile } from "@/hooks/use-mobile";
import { usePageTitle } from "@/hooks/use-page-title";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { isKoreanLocale } from "@/lib/community/community-i18n";
import { useWalletStore, type WalletStudioTab } from "@/stores/wallet-store";

export function WalletPage() {
  const { locale } = useTranslation();
  const dict = useCommonDict();
  const isKo = isKoreanLocale(locale);
  const wl = dict.subpages?.wallet;
  usePageTitle(isKo ? "내 크리에이터 지갑 | SNAP CUT" : (wl?.pageTitle ?? "Creator Wallet | SNAP CUT"));
  const isMobile = useMobile();
  const [searchParams] = useSearchParams();

  const points = useWalletStore((s) => s.points);
  const transactions = useWalletStore((s) => s.transactions);
  const tier = useWalletStore((s) => s.tier);
  const activeStudioTab = useWalletStore((s) => s.activeStudioTab);
  const setActiveStudioTab = useWalletStore((s) => s.setActiveStudioTab);
  const hydrateWalletFromServer = useWalletStore((s) => s.hydrateWalletFromServer);

  const [mobileView, setMobileView] = useState<"board" | "assets" | "menu">("board");

  // /wallet 페이지 진입 시 :13490 서버 지갑 원장(타인 PoE 로열티 적립분 포함) 최신화
  useEffect(() => {
    void hydrateWalletFromServer();
  }, [hydrateWalletFromServer]);

  // URL 쿼리(?tab=ledger 등) 연동
  useEffect(() => {
    const tabParam = searchParams.get("tab") as WalletStudioTab | null;
    if (
      tabParam === "store" ||
      tabParam === "ledger" ||
      tabParam === "brand" ||
      tabParam === "guide"
    ) {
      setActiveStudioTab(tabParam);
    }
  }, [searchParams, setActiveStudioTab]);

  const headerMeta = useMemo(() => {
    if (activeStudioTab === "ledger") {
      return {
        title: isKo ? "PoE 로열티 원장" : (wl?.tabLedger ?? "PoE Royalty Ledger"),
        badge: isKo ? `${transactions.length}건 기록` : (wl?.badgeRecords || "{count} entries").replace("{count}", String(transactions.length)),
        subtitle: isKo ? "파이프라인 실행 활동 적립 및 리워드 바우처 교환 내역" : (wl?.subLedger ?? ""),
        Icon: ReceiptText,
      };
    }
    if (activeStudioTab === "brand") {
      return {
        title: isKo ? "크리에이터 브랜드 설정" : (wl?.tabBrand ?? "Creator Brand Profile"),
        badge:
          tier === "master_seller"
            ? isKo ? "MASTER 등급" : (wl?.tierMaster ?? "MASTER")
            : tier === "pro_creator"
              ? isKo ? "PRO 등급" : (wl?.tierPro ?? "PRO")
              : isKo ? "STARTER 등급" : (wl?.tierStarter ?? "STARTER"),
        subtitle: isKo ? "광장 노출 닉네임 및 대표 홍보 채널(스마트스토어·유튜브) 연결 관리" : (wl?.subBrand ?? ""),
        Icon: Award,
      };
    }
    if (activeStudioTab === "guide") {
      return {
        title: isKo ? "크레딧 및 패스 가이드" : (wl?.tabGuide ?? "Credits & Pass Guide"),
        badge: isKo ? "4단계 플라이휠" : (wl?.badge4Steps ?? "4 Steps"),
        subtitle: isKo ? "서버 비용 없이 포인트와 트래픽을 쌓는 프리셋 공유 플라이휠 구조" : (wl?.subGuide ?? ""),
        Icon: HelpCircle,
      };
    }
    return {
      title: isKo ? "리워드 교환 스토어" : (wl?.tabStore ?? "Rewards Store"),
      badge: isKo ? "4종 리워드" : (wl?.badge4 ?? "4 Items"),
      subtitle: isKo ? "획득한 크레딧으로 무광고 다운로드, 피드 부스트, 100장 배치 패스를 즉시 활성화합니다" : (wl?.subStore ?? ""),
      Icon: Gift,
    };
  }, [activeStudioTab, transactions.length, tier, isKo, wl]);

  const ActiveHeaderIcon = headerMeta.Icon;

  /* ------------------------------------------------------------------ */
  /*  Mobile Layout — 팝업 없는 심플 3탭 구조                           */
  /* ------------------------------------------------------------------ */
  if (isMobile) {
    return (
      <AppLayout>
        <h1 className="sr-only">{isKo ? "내 크리에이터 지갑" : (wl?.sidebarTitle ?? "Creator Wallet")}</h1>
        <div className="flex flex-col h-full w-full overflow-hidden select-none bg-[#FAFAFA] dark:bg-[#16171a]">
          <div className="flex border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#1a1b1e]">
            <button
              type="button"
              onClick={() => setMobileView("board")}
              className={`flex-1 py-2.5 text-xs font-bold text-center transition-colors ${
                mobileView === "board"
                  ? "text-[#FF4200] border-b-2 border-[#FF4200]"
                  : "text-muted-foreground"
              }`}
            >
              {isKo ? "지갑 스튜디오" : (wl?.walletStudio ?? "Studio")}
            </button>
            <button
              type="button"
              onClick={() => setMobileView("assets")}
              className={`flex-1 py-2.5 text-xs font-bold text-center transition-colors ${
                mobileView === "assets"
                  ? "text-[#FF4200] border-b-2 border-[#FF4200]"
                  : "text-muted-foreground"
              }`}
            >
              {isKo
                ? `내 자산 (${points.toLocaleString()} P)`
                : (wl?.myAssets || "Assets ({points} P)").replace("{points}", points.toLocaleString())}
            </button>
            <button
              type="button"
              onClick={() => setMobileView("menu")}
              className={`flex-1 py-2.5 text-xs font-bold text-center transition-colors ${
                mobileView === "menu"
                  ? "text-[#FF4200] border-b-2 border-[#FF4200]"
                  : "text-muted-foreground"
              }`}
            >
              {isKo ? "탐색 메뉴" : (wl?.navTitle ?? "Menu")}
            </button>
          </div>

          <div className="flex-1 overflow-hidden">
            {mobileView === "board" ? (
              <WalletCenterBoard />
            ) : mobileView === "assets" ? (
              <WalletInspector />
            ) : (
              <WalletSidebarNav onSelectComplete={() => setMobileView("board")} />
            )}
          </div>
        </div>
      </AppLayout>
    );
  }

  /* ------------------------------------------------------------------ */
  /*  Desktop Layout — 3-Deck Swiss White Bento Workspace               */
  /* ------------------------------------------------------------------ */
  return (
    <AppLayout>
      <h1 className="sr-only">{isKo ? "내 크리에이터 지갑 스튜디오" : (wl?.sidebarTitle ?? "Creator Wallet")}</h1>
      <div className="flex h-full w-full p-3 sm:p-4 gap-3 sm:gap-4 bg-[#FAFAFA] dark:bg-[#16171a] overflow-hidden select-none">
        {/* CARD 1 (Left): 지갑 탐색기 & 스튜디오 바로가기 */}
        <div className="w-64 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-xs flex flex-col relative z-20 overflow-hidden">
          <div className="h-15 flex items-center gap-3 px-4 border-b border-slate-200/70 dark:border-white/10 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-t-2xl">
            <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[#FF4200] shrink-0 shadow-2xs">
              <Coins className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-foreground tracking-tight truncate">
                {isKo ? "내 크리에이터 지갑" : (wl?.sidebarTitle ?? "Creator Wallet")}
              </h2>
              <p className="text-[11px] font-medium text-muted-foreground truncate">
                {isKo ? "브라우저 지갑 저장소" : (wl?.vaultSub ?? "Browser Wallet Storage")}
              </p>
            </div>
          </div>
          <div className="flex-1 min-h-0 overflow-y-auto">
            <WalletSidebarNav />
          </div>
        </div>

        {/* CARD 2 (Center): 리워드 스토어 / 원장 / 브랜드 / 가이드 캔버스 */}
        <div className="flex-1 min-w-[380px] bg-white dark:bg-[#1a1b1e] rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-xs flex flex-col overflow-hidden relative z-10">
          <div className="h-15 flex items-center justify-between gap-3 px-5 border-b border-slate-200/70 dark:border-white/10 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-t-2xl">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[#FF4200] shrink-0 shadow-2xs">
                <ActiveHeaderIcon className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-bold text-foreground tracking-tight truncate">
                    {headerMeta.title}
                  </h2>
                  <span className="text-[10.5px] font-bold tabular-nums text-[#FF4200] bg-[#FF4200]/10 border border-[#FF4200]/20 px-2 py-0.5 rounded-full">
                    {headerMeta.badge}
                  </span>
                </div>
                <p className="text-[11px] font-medium text-muted-foreground truncate">
                  {headerMeta.subtitle}
                </p>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <span className="px-2.5 py-1 rounded-full text-xs font-bold tabular-nums bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/25">
                {isKo
                  ? `${points.toLocaleString()} P 가용`
                  : (wl?.availablePoints || "{points} P").replace("{points}", points.toLocaleString())}
              </span>
            </div>
          </div>

          <div className="flex-1 min-h-0 overflow-hidden flex flex-col">
            <WalletCenterBoard />
          </div>
        </div>

        {/* CARD 3 (Right): 내 자산 & 패스 현황 보드 (4대 핵심 KPI 상시 집약) */}
        <div className="w-72 lg:w-80 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-xs flex flex-col overflow-hidden relative z-10">
          <div className="h-15 flex items-center gap-3 px-4 border-b border-slate-200/70 dark:border-white/10 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-t-2xl">
            <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[#FF4200] shrink-0 shadow-2xs">
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-foreground tracking-tight truncate">
                {isKo ? "내 자산 & 패스 현황" : (wl?.assetsBoardTitle ?? "Assets & Passes")}
              </h2>
              <p className="text-[11px] font-medium text-muted-foreground truncate">
                {isKo ? "실시간 크레딧 및 멤버십 패스" : (wl?.assetsBoardSub ?? "Live Credits")}
              </p>
            </div>
          </div>
          <div className="flex-1 min-h-0 overflow-hidden">
            <WalletInspector />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
export default WalletPage;
