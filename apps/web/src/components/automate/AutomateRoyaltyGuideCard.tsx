/**
 * SNAP CUT (1351 Engine) · AutomateRoyaltyGuideCard
 * ---------------------------------------------------------------------------
 * 디자인 헌법: Swiss White Bento · Process-First Minimal Ribbon
 * 목적: 복잡한 텍스트 카드를 배제하고, "과정 중심(5-Step Flow)"으로 간결하고 심플하게 제공
 * 프로세스: ①체인저장 ➔ ②관리함이관 ➔ ③광장발행(+100P) ➔ ④원고해금(50P) ➔ ⑤백링크로열티(공유 링크)
 * ---------------------------------------------------------------------------
 */

import { motion } from "framer-motion";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import {
  ArrowRight,
  Coins,
  FileCheck,
  Globe,
  Save,
  Send,
} from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

interface Props {
  onOpenSaveForm?: () => void;
  className?: string;
}

interface StepNode {
  step: string;
  title: string;
  sub: string;
  badge?: string;
  badgeStyle?: string;
  icon: React.ComponentType<{ className?: string }>;
  isHero?: boolean;
  onClick: (handlers: {
    navigate: (path: string) => void;
    onOpenSaveForm?: () => void;
  }) => void;
}

export function AutomateRoyaltyGuideCard({ onOpenSaveForm, className }: Props) {
  // P0-7: 클릭/실행당 포인트(공유 링크) 보상형 트래픽 오해 방지를 위해 기본 비노출
  if (import.meta.env.VITE_ENABLE_ROYALTY_GUIDE !== "true") {
    return null;
  }
  const navigate = useNavigate();
  const { locale } = useTranslation();
  const isKo = !locale || locale === "ko" || locale.startsWith("ko-");
  const ad = useCommonDict().automate;
  const rSteps = ad?.royaltySteps || [];

  const STEPS: StepNode[] = [
    {
      step: "01",
      title: isKo ? "체인 저장" : (rSteps[0]?.title || "Save Chain"),
      sub: isKo ? "하단 개인저장" : (rSteps[0]?.sub || "Save Locally"),
      icon: Save,
      onClick: ({ onOpenSaveForm }) => {
        if (onOpenSaveForm) onOpenSaveForm();
      },
    },
    {
      step: "02",
      title: isKo ? "관리함 이관" : (rSteps[1]?.title || "Send to Hub"),
      sub: isKo ? "개인저장 전송" : (rSteps[1]?.sub || "Transfer Chain"),
      icon: Send,
      onClick: ({ navigate }) => {
        navigate("/pipelines");
      },
    },
    {
      step: "03",
      title: isKo ? "광장 발행" : (rSteps[2]?.title || "Publish"),
      sub: isKo ? "+100 P 적립" : (rSteps[2]?.sub || "Earn +100 P"),
      badge: "+100 P",
      badgeStyle: "bg-emerald-500 text-white",
      icon: Globe,
      onClick: ({ navigate }) => {
        navigate("/pipelines");
      },
    },
    {
      step: "04",
      title: isKo ? "원고 해금" : (rSteps[3]?.title || "Unlock Guide"),
      sub: isKo ? "애드센스 6종" : (rSteps[3]?.sub || "6 AdSense Formats"),
      badge: "50 P",
      badgeStyle: "bg-orange-500 text-white",
      icon: FileCheck,
      onClick: ({ navigate }) => {
        navigate("/pipelines?tab=manuscript");
      },
    },
    {
      step: "05",
      title: isKo ? "프리셋 공유" : (rSteps[4]?.title || "Preset Sharing"),
      sub: isKo ? "기여 공유" : (rSteps[4]?.sub || "Share Link"),
      badge: isKo ? "공유 링크" : "Share Link",
      badgeStyle: "bg-amber-500 text-white",
      icon: Coins,
      isHero: true,
      onClick: ({ navigate }) => {
        navigate("/pipelines?tab=guide");
      },
    },
  ];

  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1a1b1e] p-3 sm:p-3.5 shadow-xs select-none transition-all duration-200",
        className
      )}
    >
      {/* 1. Header Bar: 스위스 미니멀 단일 헤더 (중복 배제 & 기능 특화 코인 아이콘) */}
      <div className="flex items-center gap-2 mb-2">
        <div className="w-5.5 h-5.5 rounded-lg bg-orange-500/10 text-[#FF4200] border border-orange-500/20 flex items-center justify-center shrink-0 shadow-2xs">
          <Coins className="w-3.5 h-3.5" />
        </div>
        <h3 className="text-xs sm:text-[13px] font-extrabold text-slate-900 dark:text-white tracking-tight">
          {isKo ? "프리셋 공유 및 커뮤니티 기여 5단계 가이드" : (ad?.royaltyTitle || "5-Step Preset Sharing & Community Guide")}
        </h3>
      </div>

      {/* 2. Process Stepper Ribbon (5단계 가로 체인) */}
      <div className="grid grid-cols-5 gap-1 sm:gap-1.5 p-1.5 sm:p-2 rounded-xl bg-slate-50/80 dark:bg-white/[0.02] border border-slate-200/70 dark:border-white/5 relative">
        {STEPS.map((item, idx) => {
          const Icon = item.icon;
          const isLast = idx === STEPS.length - 1;

          return (
            <div key={item.step} className="relative flex items-center">
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => item.onClick({ navigate, onOpenSaveForm })}
                className={cn(
                  "w-full flex flex-col items-center text-center p-1.5 rounded-lg transition-all duration-200 cursor-pointer border group",
                  item.isHero
                    ? "bg-amber-500/10 dark:bg-amber-950/30 border-amber-300/80 dark:border-amber-700/60 shadow-2xs hover:bg-amber-500/15"
                    : "bg-white dark:bg-slate-800/60 border-slate-200/80 dark:border-white/10 hover:border-orange-500/40 shadow-2xs hover:bg-white"
                )}
                title={`${item.step}. ${item.title} (${item.sub})`}
              >
                {/* Step Number or Badge */}
                <div className="flex items-center justify-center mb-0.5">
                  {item.badge ? (
                    <span
                      className={cn(
                        "text-[8.5px] font-extrabold px-1 py-0.2 rounded-full leading-tight shadow-2xs",
                        item.badgeStyle
                      )}
                    >
                      {item.badge}
                    </span>
                  ) : (
                    <span className="text-[9px] font-mono font-bold text-slate-400 dark:text-slate-500">
                      STEP {item.step}
                    </span>
                  )}
                </div>

                {/* Icon Box */}
                <div
                  className={cn(
                    "w-6 h-6 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center mb-1 transition-colors shadow-2xs",
                    item.isHero
                      ? "bg-amber-500 text-white"
                      : "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 group-hover:bg-orange-500/10 group-hover:text-[#FF4200]"
                  )}
                >
                  <Icon className="w-3.5 h-3.5" />
                </div>

                {/* Step Title */}
                <span
                  className={cn(
                    "text-[10.5px] sm:text-[11px] font-bold leading-tight truncate w-full",
                    item.isHero
                      ? "text-amber-950 dark:text-amber-200 font-extrabold"
                      : "text-slate-800 dark:text-slate-200"
                  )}
                >
                  {item.title}
                </span>

                {/* Step Subtext */}
                <span
                  className={cn(
                    "text-[9px] sm:text-[9.5px] leading-tight truncate w-full mt-0.5",
                    item.isHero
                      ? "text-amber-700 dark:text-amber-400 font-bold"
                      : "text-slate-400 dark:text-slate-500"
                  )}
                >
                  {item.sub}
                </span>
              </motion.button>

              {/* Connector Arrow (Except Last) */}
              {!isLast && (
                <div className="hidden lg:flex absolute -right-1.5 z-10 w-2.5 h-2.5 items-center justify-center text-slate-300 dark:text-slate-600 pointer-events-none text-[9px]">
                  ➔
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 3. Footer 1-Line Summary Banner */}
      <div className="mt-2 pt-1.5 border-t border-slate-100 dark:border-white/5 flex items-center justify-between gap-2 text-[10.5px] text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-1.5 truncate">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
          <span className="truncate">
            {isKo ? (
              <>체인을 저장하고 검증된 프리셋을 광장에 공유하면 <strong>기여 포인트</strong>와 전용 <strong>프리셋 공유 링크</strong>를 사용할 수 있습니다.</>
            ) : (
              ad?.royaltyFooter || "Save your chain and publish verified presets to the Plaza to get a dedicated preset share link."
            )}
          </span>
        </div>

        <button
          type="button"
          onClick={() => navigate("/pipelines?tab=guide")}
          className="shrink-0 font-bold text-[#FF4200] hover:text-[#E03A00] transition-colors flex items-center gap-1 cursor-pointer"
        >
          <span>{isKo ? "자세히 ➔" : (ad?.royaltyDetailLink || "Details ➔")}</span>
        </button>
      </div>
    </div>
  );
}
