import {
  ArrowUpRight,
  Coins,
  FileText,
  Flame,
  HelpCircle,
  Plus,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import type React from "react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useCommunityStore } from "@/stores/community-store";
import {
  usePipelinesWorkspaceStore,
  type PipelineWorkspaceTab,
} from "@/stores/pipelines-workspace-store";
import { useWalletStore } from "@/stores/wallet-store";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { isKoreanLocale } from "@/lib/community/community-i18n";

interface PipelineSidebarNavProps {
  onSelectComplete?: () => void;
}

export function PipelineSidebarNav({ onSelectComplete }: PipelineSidebarNavProps) {
  const navigate = useNavigate();
  const { locale } = useTranslation();
  const dict = useCommonDict();
  const pDict = dict.pipelines;
  const cd = dict.community;
  const isKo = isKoreanLocale(locale);
  const activeWorkspaceTab = usePipelinesWorkspaceStore((s) => s.activeWorkspaceTab);
  const setActiveWorkspaceTab = usePipelinesWorkspaceStore(
    (s) => s.setActiveWorkspaceTab,
  );
  const setFilter = usePipelinesWorkspaceStore((s) => s.setFilter);
  const managedPipelines = useCommunityStore((s) => s.managedPipelines);
  const points = useWalletStore((s) => s.points);

  const handleSelectTab = (tab: PipelineWorkspaceTab) => {
    setActiveWorkspaceTab(tab);
    if (tab === "pipelines") {
      setFilter("all");
    }
    onSelectComplete?.();
  };

  const navItems: Array<{
    id: PipelineWorkspaceTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge: string;
  }> = [
    {
      id: "pipelines",
      label: pDict?.navChains ?? "내 파이프라인 체인",
      icon: Workflow,
      badge: isKo ? `${managedPipelines.length}개` : `${managedPipelines.length}`,
    },
    {
      id: "manuscript",
      label: pDict?.navAdsense ?? "애드센스 원고 스튜디오",
      icon: FileText,
      badge: isKo ? "6종 포맷" : "6 Formats",
    },
    {
      id: "guide",
      label: pDict?.navBacklink ?? "백링크 수익화 가이드",
      icon: HelpCircle,
      badge: isKo ? "프리셋 공유" : "Share Link",
    },
  ];

  return (
    <div className="w-full h-full flex flex-col justify-between p-4 select-none bg-[#FCFCFD] dark:bg-[#18191d]">
      <div className="space-y-4">
        {/* Section 1: 파이프라인 핵심 워크스페이스 메뉴 */}
        <div>
          <span className="block text-[11px] font-bold tracking-tight text-muted-foreground mb-2 px-1">
            {pDict?.navTitle ?? "스튜디오 탐색 메뉴"}
          </span>
          <div className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isSelected = activeWorkspaceTab === item.id;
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
            {pDict?.quickActions ?? "빠른 스튜디오 액션"}
          </span>
          <div className="space-y-1.5">
            <button
              type="button"
              onClick={() => navigate("/automate")}
              className="group w-full flex items-center justify-between p-2.5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1a1b1e] hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/20 hover:shadow-[0_2px_12px_rgba(255,66,0,0.08)] text-slate-800 dark:text-slate-200 transition-all duration-200 cursor-pointer text-left shadow-2xs"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 shadow-2xs transition-colors duration-200 bg-[#FF4200] text-white">
                  <Plus className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold truncate text-slate-900 dark:text-white group-hover:text-[#FF4200] transition-colors">
                    {pDict?.assembleNew ?? "새 파이프라인 조립"}
                  </div>
                  <div className="text-[10.5px] font-medium text-slate-400 dark:text-slate-500">
                    {pDict?.openBuilder ?? "자동화 빌더 열기"}
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#FF4200] transition-colors shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => navigate("/wallet")}
              className="group w-full flex items-center justify-between p-2.5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1a1b1e] hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/20 hover:shadow-[0_2px_12px_rgba(255,66,0,0.08)] text-slate-800 dark:text-slate-200 transition-all duration-200 cursor-pointer text-left shadow-2xs"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 shadow-2xs transition-colors duration-200 bg-slate-100 dark:bg-slate-800 text-[#FF4200]">
                  <Coins className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold truncate text-slate-900 dark:text-white group-hover:text-[#FF4200] transition-colors">
                    {pDict?.walletTitle ?? "내 크리에이터 지갑"}
                  </div>
                  <div className="text-[10.5px] font-medium tabular-nums text-slate-400 dark:text-slate-500">
                    {(pDict?.pointsAvailable ?? "{points} P 가용").replace(
                      "{points}",
                      points.toLocaleString(),
                    )}
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#FF4200] transition-colors shrink-0" />
            </button>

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
                    {cd?.plazaHeader ?? (isKo ? "크리에이터 광장" : "Creator Plaza")}
                  </div>
                  <div className="text-[10.5px] font-medium text-slate-400 dark:text-slate-500">
                    {cd?.plazaSub ?? (isKo ? "커뮤니티 파이프라인 허브" : "Community Pipeline Hub")}
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#FF4200] transition-colors shrink-0" />
            </button>
          </div>
        </div>
      </div>

      {/* 하단 로컬 보안 보증 카드 */}
      <div className="pt-3 border-t border-slate-200/70 dark:border-white/10">
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 flex items-start gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-[#FF4200] shrink-0 mt-0.5" />
          <div className="text-[11px] leading-snug">
            <strong className="font-bold text-slate-800 dark:text-slate-200 block">
              {pDict?.vaultTitle ?? "브라우저 우선 로컬 볼트"}
            </strong>
            <span className="text-slate-500 dark:text-slate-400 text-[10.5px]">
              {pDict?.vaultDesc ?? "파이프라인 및 원고 데이터는 내 브라우저에만 암호화 보관됩니다."}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
