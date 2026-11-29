// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [eeat/StripePricingSection.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: DO NOT MODIFY SKELETON MANUALLY
// Injected by: nexus_lego_composer guard_backfill | Timestamp: 2026-09-16T08:46:11.166499
// ============================================================================
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles, ShieldCheck, Zap, ArrowRight, HelpCircle, Lock } from "lucide-react";
import { SOURCE_ISSUES_NEW_URL } from "@/lib/source-url";
import { usePlanStore } from "@/stores/plan-store";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";

export interface PricingPlan {
  id: string;
  isOneTime?: boolean;
  priceKrw?: number;
  name: string;
  badge?: string;
  priceMonthly: number;
  priceYearly: number;
  desc: string;
  features: string[];
  stripeLinkMonthly: string;
  stripeLinkYearly: string;
  popular?: boolean;
}

export interface StripePricingTableProps {
  title?: string;
  subtitle?: string;
  plans?: PricingPlan[];
  currency?: "USD" | "KRW";
}

interface LocalePricing {
  currencySymbol: string;
  amount: string;
  subDollarBadge?: string;
  periodText: string;
  btnText: string;
}

function getPlanPricing(planId: string, _isYearly: boolean, locale: string): LocalePricing {
  const isKo = locale === "ko";
  const isJa = locale === "ja";

  if (planId === "day-pass") {
    if (isKo) {
      return {
        currencySymbol: "₩",
        amount: "990",
        subDollarBadge: "VAT 포함",
        periodText: "(24시간 1회권 · 자동연장 없음)",
        btnText: "₩990 간편결제",
      };
    }
    if (isJa) {
      return {
        currencySymbol: "₩",
        amount: "990",
        subDollarBadge: "税込",
        periodText: "(24時間 1回券 · 自動更新なし)",
        btnText: "₩990 決済",
      };
    }
    return {
      currencySymbol: "₩",
      amount: "990",
      subDollarBadge: "VAT included",
      periodText: "(24h pass · No auto-renewal)",
      btnText: "Get 24h Pass (₩990)",
    };
  }

  if (planId === "starter") {
    if (isKo) {
      return {
        currencySymbol: "₩",
        amount: "3,900",
        subDollarBadge: "VAT 포함",
        periodText: "/30일 (30일 이용권)",
        btnText: "Personal PRO 시작하기",
      };
    }
    if (isJa) {
      return {
        currencySymbol: "₩",
        amount: "3,900",
        subDollarBadge: "税込",
        periodText: "/30日 (30日間パス)",
        btnText: "Personal PROを始める",
      };
    }
    return {
      currencySymbol: "₩",
      amount: "3,900",
      subDollarBadge: "VAT included",
      periodText: "/30 days (30-day pass)",
      btnText: "Start Personal PRO",
    };
  }

  return {
    currencySymbol: "",
    amount: isKo ? "별도 문의" : isJa ? "お問い合わせ" : "Contact Us",
    periodText: isKo ? "(팀·기업 맞춤 협의)" : isJa ? "(チーム・法人向け相談)" : "(Custom team plan)",
    btnText: isKo ? "도입 문의하기" : isJa ? "導入のお問い合わせ" : "Contact Sales",
  };
}

const DEFAULT_PLANS: PricingPlan[] = [
  {
    id: "day-pass",
    name: "1-Day Light Pass",
    badge: "1회 이용권",
    isOneTime: true,
    priceKrw: 990,
    priceMonthly: 0.99,
    priceYearly: 0.99,
    desc: "단기 대량 작업을 위한 24시간 일괄 처리 이용권 (정기결제 없음)",
    features: [
      "24시간 일일 처리 횟수 제한 해제",
      "여러 파일 일괄 처리 및 ZIP 다운로드 지원",
      "광고 대기 없이 즉시 다운로드",
      "정기결제/자동연장 없음",
    ],
    stripeLinkMonthly: "/contact",
    stripeLinkYearly: "/contact",
    popular: false,
  },
  {
    id: "starter",
    name: "Personal PRO",
    badge: "추천 (VAT 포함)",
    priceKrw: 3900,
    priceMonthly: 2.9,
    priceYearly: 2.9,
    desc: "반복 작업이 많은 개인 사용자를 위한 30일 ₩3,900(VAT 포함 · 자동연장 없음) 이용권",
    features: [
      "일일 처리 횟수 제한 해제",
      "여러 파일 일괄 처리 및 ZIP 다운로드 지원",
      "광고 대기 없이 즉시 다운로드",
      "이미지·PDF·비디오·오디오 변환 도구 이용",
    ],
    stripeLinkMonthly: "/contact",
    stripeLinkYearly: "/contact",
    popular: true,
  },
  {
    id: "enterprise",
    name: "Team / Enterprise",
    badge: "별도 문의",
    priceMonthly: 0,
    priceYearly: 0,
    desc: "팀 단위 대량 워크플로우 및 맞춤 도입 상담",
    features: [
      "Personal PRO 전 기능 포함",
      "팀 워크플로우·프리셋 구성 상담",
      "도입 규모 및 이용 조건 개별 협의",
      "이메일 문의(/contact)를 통해 순차 안내",
    ],
    stripeLinkMonthly: "/contact",
    stripeLinkYearly: "/contact",
    popular: false,
  },
];

export function StripePricingTable({
  title,
  subtitle,
  plans = DEFAULT_PLANS,
  currency = "USD",
}: StripePricingTableProps) {
  const [isYearly, setIsYearly] = useState(false);
  const { locale } = useTranslation();
  const dict = useCommonDict();
  const pricingDict = dict.pricing;
  const resolvedTitle = title ?? pricingDict?.headline ?? "투명하고 합리적인 SNAP CUT 요금제";
  const resolvedSubtitle =
    subtitle ??
    pricingDict?.subtitle ??
    "기본 단일 작업은 무료로 이용할 수 있으며, 대량 배치 등 확장 기능만 선택적으로 구독할 수 있습니다.";

  return (
    <section
      className="w-full py-14 sm:py-18 md:py-20 px-4 sm:px-6 md:px-8 relative bg-white"
      style={{ overflowX: "clip", overflowY: "visible" }}
      data-module-id="stripe-pricing-v1"
    >
      {/* Soft Ambient Background Light */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-b from-orange-50/50 via-amber-50/20 to-transparent blur-3xl pointer-events-none rounded-full z-0" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-50/80 border border-orange-200/60 rounded-full text-xs font-bold text-[#FF4200] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{pricingDict?.eyebrow || "TRANSPARENT GLOBAL PRICING"}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug">
            {resolvedTitle}
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-2 font-normal leading-relaxed">
            {resolvedSubtitle}
          </p>

          {/* Billing Cycle Toggle */}
          <div className="inline-flex items-center gap-1 bg-slate-100/90 p-1 rounded-full border border-slate-200/80 mt-6 shadow-2xs">
            <button
              type="button"
              onClick={() => setIsYearly(false)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                !isYearly ? "bg-white text-slate-900 font-bold shadow-2xs" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {pricingDict?.monthly || "월간 결제"}
            </button>
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 text-slate-400 opacity-60 cursor-not-allowed"
            >
              <span>{pricingDict?.yearly || "연간 결제 (준비 중)"}</span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-slate-200/80 text-slate-500">
                {pricingDict?.discountBadge || "준비 중"}
              </span>
            </button>
          </div>
        </div>

        {/* 3-Tier Pricing Cards (정중앙 대칭 배치) */}
        <div
          className={
            plans.length === 3
              ? "grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 items-stretch max-w-5xl mx-auto"
              : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 items-stretch"
          }
        >
          {plans.map((p) => {
            const pricing = getPlanPricing(p.id, isYearly, locale);
            const localizedPlan = pricingDict?.plans?.[p.id as "day-pass" | "starter" | "business" | "enterprise"];
            const badgeText = localizedPlan?.badge || p.badge;
            const descText = localizedPlan?.desc || p.desc;
            const featureList = localizedPlan?.features?.length ? localizedPlan.features : p.features;
            const checkoutUrl = isYearly ? p.stripeLinkYearly : p.stripeLinkMonthly;

            return (
              <motion.div
                key={p.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className={`relative rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all ${
                  p.popular
                    ? "bg-gradient-to-b from-orange-50/50 via-white to-amber-50/30 text-slate-900 border-2 border-[#FF4200]/70 shadow-[0_15px_35px_-10px_rgba(255,66,0,0.12)]"
                    : "bg-white text-slate-900 border border-slate-200/90 shadow-2xs hover:shadow-xs hover:border-slate-300"
                }`}
              >
                {p.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#FF4200] text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-0.5 rounded-full shadow-xs">
                    {badgeText}
                  </div>
                )}

                <div>
                  <div className="mb-5">
                    {badgeText && !p.popular && (
                      <span className="inline-block text-[10px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full mb-2 border border-slate-200/60">
                        {badgeText}
                      </span>
                    )}
                    <h3 className="text-xl font-bold text-slate-900 tracking-tight">{p.name}</h3>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      {descText}
                    </p>
                  </div>

                  {/* Price Header */}
                  <div className="mb-6 pb-5 border-b border-slate-100">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-baseline gap-1">
                        <span className="text-xl font-bold text-slate-700 font-mono">
                          {pricing.currencySymbol}
                        </span>
                        <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-mono">
                          {pricing.amount}
                        </span>
                        {pricing.subDollarBadge && (
                          <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200/80 font-mono ml-1.5 shrink-0">
                            {pricing.subDollarBadge}
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-slate-400 font-medium">
                        {pricing.periodText}
                      </span>
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="space-y-2.5 mb-6">
                    {featureList.map((f, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs leading-snug">
                        <div
                          className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                            p.popular
                              ? "bg-orange-100 text-[#FF4200]"
                              : "bg-emerald-50 text-emerald-600 border border-emerald-200/60"
                          }`}
                        >
                          <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                        </div>
                        <span className={p.popular ? "text-slate-800 font-medium" : "text-slate-600"}>
                          {f}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 1-Click Checkout Action (Toss/Stripe Modal) */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (p.id === "day-pass" || p.id === "starter") {
                        usePlanStore.getState().setPaymentModalOpen(true, p.id);
                      } else {
                        const contactEmail = (
                          (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) || ""
                        ).trim();
                        if (contactEmail) {
                          window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent("SNAP CUT Business 도입 문의")}`;
                        } else {
                          window.open(SOURCE_ISSUES_NEW_URL, "_blank", "noopener,noreferrer");
                        }
                      }
                    }}
                    className={`w-full py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      p.popular
                        ? "bg-gradient-to-r from-[#FF4200] to-[#E03A00] text-white shadow-sm hover:shadow-md hover:brightness-105"
                        : "bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200/90 hover:border-slate-300 shadow-2xs"
                    }`}
                  >
                    <span>{pricing.btnText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 font-mono mt-2.5">
                    <Lock className="w-3 h-3 text-slate-400" />
                    <span>{pricingDict?.securityFooter || "토스페이먼츠 · 카카오페이 안전 결제"}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

    </section>
  );
}
