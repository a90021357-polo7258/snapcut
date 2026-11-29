import {
  ArrowUpRight,
  Award,
  Flame,
  FolderKanban,
  Gift,
  HelpCircle,
  ReceiptText,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { isKoreanLocale } from "@/lib/community/community-i18n";
import { cn } from "@/lib/utils";
import { useCommunityStore } from "@/stores/community-store";
import { useWalletStore, type WalletStudioTab } from "@/stores/wallet-store";

interface WalletSidebarNavProps {
  onSelectComplete?: () => void;
}

export function WalletSidebarNav({ onSelectComplete }: WalletSidebarNavProps) {
  const navigate = useNavigate();
  const { locale } = useTranslation();
  const dict = useCommonDict();
  const isKo = isKoreanLocale(locale);
  const wl = dict.subpages?.wallet;
  const activeStudioTab = useWalletStore((s) => s.activeStudioTab);
  const setActiveStudioTab = useWalletStore((s) => s.setActiveStudioTab);
  const transactions = useWalletStore((s) => s.transactions);
  const tier = useWalletStore((s) => s.tier);
  const isPromoEligible = useWalletStore((s) => s.isPromoLinkEligible());
  const managedPipelines = useCommunityStore((s) => s.managedPipelines);

  const tierShortLabel =
    tier === "master_seller" ? "MASTER" : tier === "pro_creator" ? "PRO" : "STARTER";

  const handleSelectTab = (tab: WalletStudioTab) => {
    setActiveStudioTab(tab);
    onSelectComplete?.();
  };

  const navItems: Array<{
    id: WalletStudioTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge: string;
  }> = [
    {
      id: "store",
      label: isKo ? "리워드 교환 스토어" : (wl?.tabStore ?? "Rewards Store"),
      icon: Gift,
      badge: isKo ? "4종" : (wl?.badge4 ?? "4"),
    },
    {
      id: "ledger",
      label: isKo ? "PoE 로열티 원장" : (wl?.tabLedger ?? "PoE Ledger"),
      icon: ReceiptText,
      badge: String(transactions.length),
    },
    {
      id: "brand",
      label: isKo ? "크리에이터 브랜드 설정" : (wl?.tabBrand ?? "Brand Profile"),
      icon: Award,
      badge: isPromoEligible ? `${tierShortLabel} · ${isKo ? "활성" : (wl?.active ?? "Active")}` : tierShortLabel,
    },
    {
      id: "guide",
      label: isKo ? "크레딧 및 패스 가이드" : (wl?.tabGuide ?? "Credits & Pass Guide"),
      icon: HelpCircle,
      badge: isKo ? "4단계" : (wl?.badge4Steps ?? "4 Steps"),
    },
  ];

  return (
    <div className="w-full h-full flex flex-col justify-between p-4 select-none bg-[#FCFCFD] dark:bg-[#18191d]">
      <div className="space-y-4">
        {/* Section 1: 지갑 핵심 메뉴 */}
        <div>
          <span className="block text-[11px] font-bold tracking-tight text-muted-foreground mb-2 px-1">
            {isKo ? "지갑 탐색 메뉴" : (wl?.navTitle ?? "Navigation")}
          </span>
          <div className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isSelected = activeStudioTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectTab(item.id)}
                  className={cn(
                    "w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer border text-left",
                    isSelected
                      ? "bg-white dark:bg-[#1a1b1e] border-[#FF4200]/40 text-[#FF4200] shadow-[0_2px_12px_rgba(255,66,0,0.12)] ring-1 ring-[#FF4200]/25 font-bold"
                      : "bg-white dark:bg-[#202227] border-slate-200/80 dark:border-white/5 text-slate-700 dark:text-slate-300 hover:border-[#FF4200]/30 hover:bg-orange-50/20",
                  )}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={cn(
                        "w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-colors",
                        isSelected
                          ? "bg-[#FF4200]/10 text-[#FF4200]"
                          : "bg-slate-100 dark:bg-slate-800 text-muted-foreground",
                      )}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <span className="truncate">{item.label}</span>
                  </div>
                  <span
                    className={cn(
                      "text-[10.5px] tabular-nums px-1.5 py-0.5 rounded-md border font-bold shrink-0",
                      isSelected
                        ? "bg-[#FF4200]/10 text-[#FF4200] border-[#FF4200]/20"
                        : "bg-slate-100 dark:bg-slate-800 border-slate-200/60 dark:border-slate-700 text-muted-foreground",
                    )}
                  >
                    {item.badge}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Section 2: 연동 스튜디오 바로가기 */}
        <div className="pt-2 border-t border-slate-200/70 dark:border-white/10">
          <span className="block text-[11px] font-bold tracking-tight text-muted-foreground mb-2 px-1">
            {isKo ? "연동 스튜디오 바로가기" : (wl?.quickStudios ?? "Connected Studios")}
          </span>
          <div className="space-y-1.5">
            <button
              type="button"
              onClick={() => navigate("/community")}
              className="group w-full flex items-center justify-between p-2.5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1a1b1e] hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/20 hover:shadow-[0_2px_12px_rgba(255,66,0,0.08)] text-slate-800 dark:text-slate-200 transition-all duration-200 cursor-pointer text-left shadow-2xs"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 shadow-2xs transition-colors duration-200 bg-slate-900 dark:bg-white text-white dark:text-slate-900 group-hover:bg-[#FF4200] dark:group-hover:text-white">
                  <Flame className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold truncate text-slate-900 dark:text-white group-hover:text-[#FF4200] transition-colors">
                    {isKo ? "크리에이터 광장" : (wl?.plazaTitle ?? "Creator Plaza")}
                  </div>
                  <div className="text-[10.5px] font-medium text-slate-400 dark:text-slate-500">
                    {isKo ? "커뮤니티 파이프라인 허브" : (wl?.plazaSub ?? "Pipeline Hub")}
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#FF4200] transition-colors shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => navigate("/pipelines")}
              className="group w-full flex items-center justify-between p-2.5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1a1b1e] hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/20 hover:shadow-[0_2px_12px_rgba(255,66,0,0.08)] text-slate-800 dark:text-slate-200 transition-all duration-200 cursor-pointer text-left shadow-2xs"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 shadow-2xs transition-colors duration-200 bg-slate-900 dark:bg-white text-white dark:text-slate-900 group-hover:bg-[#FF4200] dark:group-hover:text-white">
                  <FolderKanban className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold truncate text-slate-900 dark:text-white group-hover:text-[#FF4200] transition-colors">
                    {isKo ? "파이프라인 관리" : (wl?.managerTitle ?? "Pipeline Manager")}
                  </div>
                  <div className="text-[10.5px] font-medium text-slate-400 dark:text-slate-500">
                    {isKo ? "원고 해금 & 발행 관리" : (wl?.managerSub ?? "Articles & Publishing")}
                  </div>
                </div>
              </div>
              <span className="px-1.5 py-0.5 text-[10px] tabular-nums rounded-md font-bold bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-300 border border-slate-200/80 dark:border-white/10 shrink-0">
                {isKo ? `${managedPipelines.length}개` : managedPipelines.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate("/automate")}
              className="group w-full flex items-center justify-between p-2.5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1a1b1e] hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/20 hover:shadow-[0_2px_12px_rgba(255,66,0,0.08)] text-slate-800 dark:text-slate-200 transition-all duration-200 cursor-pointer text-left shadow-2xs"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 shadow-2xs transition-colors duration-200 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 group-hover:bg-[#FF4200]/10 group-hover:text-[#FF4200]">
                  <Workflow className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold truncate text-slate-800 dark:text-slate-200 group-hover:text-[#FF4200] transition-colors">
                    {isKo ? "파이프라인 자동화 빌더" : (wl?.builderTitle ?? "Automation Builder")}
                  </div>
                  <div className="text-[10.5px] font-medium text-slate-400 dark:text-slate-500">
                    {isKo ? "새 체인 조립하기" : (wl?.builderSub ?? "Build New Chains")}
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#FF4200] transition-colors shrink-0" />
            </button>
          </div>
        </div>
      </div>

      {/* 하단 로컬 보안 보증 카드 (뉴트럴 Swiss Bento 통일) */}
      <div className="pt-3 border-t border-slate-200/70 dark:border-white/10">
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 flex items-start gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-[#FF4200] shrink-0 mt-0.5" />
          <div className="text-[11px] leading-snug">
            <strong className="font-bold text-slate-800 dark:text-slate-200 block">
              {isKo ? "브라우저 지갑 저장소" : (wl?.vaultSub ?? "Browser Wallet Storage")}
            </strong>
            <span className="text-slate-500 dark:text-slate-400 text-[10.5px]">
              {isKo ? "크레딧 잔액 및 원장은 내 브라우저에만 암호화 보관됩니다." : wl?.vaultDesc}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
