// @ts-nocheck
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Crown,
  Check,
  Zap,
  Coffee,
  ShieldCheck,
  X,
  ArrowRight,
  Play,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useCommonDict } from "@/i18n/use-common-dict";
import { usePlanStore } from "@/stores/plan-store";
import {
  SNAP_BACKDROP_EXIT,
  SNAP_BACKDROP_TRANSITION,
  SNAP_MODAL_BACKDROP_CLASS,
  SNAP_MODAL_EXIT,
  SNAP_MODAL_PANEL_CLASS,
  SNAP_MODAL_SPRING,
} from "@/lib/motion-tokens";

export interface ProUpgradeModalProps {
  open: boolean;
  onClose: () => void;
  onTriggerAdPreview?: () => void;
}

export function ProUpgradeModal({
  open,
  onClose,
  onTriggerAdPreview,
}: ProUpgradeModalProps) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
  const dict = useCommonDict();
  const pro = dict.modals?.pro;
  const benefits = pro?.benefits?.length
    ? pro.benefits
    : [
        {
          title: "여러 파일 일괄 처리 · ZIP 다운로드",
          desc: "여러 파일을 한 번에 변환하고 ZIP으로 일괄 다운로드",
        },
        {
          title: "광고 대기 없이 즉시 다운로드",
          desc: "대기 시간 없이 변환 완료 후 바로 결과 파일 저장",
        },
        {
          title: "일일 처리 횟수 제한 해제",
          desc: "패스 이용 기간 동안 일일 횟수 한도 없이 반복 작업 수행",
        },
        {
          title: "이미지·PDF·오디오·비디오 도구 이용",
          desc: "다양한 포맷 변환 및 편집 파이프라인 지원",
        },
      ];

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pro-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto"
        >
          {/* Backdrop blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: SNAP_BACKDROP_TRANSITION }}
            exit={{ opacity: 0, transition: SNAP_BACKDROP_EXIT }}
            onClick={onClose}
            aria-hidden="true"
            className={SNAP_MODAL_BACKDROP_CLASS}
          />

          {/* Modal Window Container (Swiss White Bento Concept) */}
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0, transition: SNAP_MODAL_SPRING }}
            exit={{ scale: 0.97, opacity: 0, y: 8, transition: SNAP_MODAL_EXIT }}
            data-lenis-prevent="true"
            className={cn(
              "relative w-full max-w-xl max-h-[92vh] overflow-y-auto z-10 my-auto text-left",
              SNAP_MODAL_PANEL_CLASS,
            )}
          >
          {/* Close Button */}
          <button
            onClick={onClose}
            aria-label={pro?.closeAria || "닫기"}
            className="absolute top-4 right-4 z-20 w-8 h-8 rounded-xl bg-slate-100/80 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white flex items-center justify-center transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="p-5 sm:p-8 relative z-10">
            {/* Header Tag */}
            <div className="flex items-center gap-2 mb-2.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FF4200]/10 border border-[#FF4200]/20 text-[11px] font-bold text-[#FF4200]">
                <Crown className="w-3.5 h-3.5" />
                <span>SNAP CUT PRO</span>
              </span>
              <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
                {pro?.securityBadge || "파일 보안"}
              </span>
            </div>

            {/* Headline: 절제된 볼드 타이포그래피 */}
            <h3
              id="pro-modal-title"
              className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-snug"
            >
              {pro?.headlinePrefix || "반복 미디어·문서 작업을"} <br className="hidden sm:inline" />
              <span className="text-[#FF4200]">{pro?.headlineHighlight || "PRO 패스"}</span> {pro?.headlineSuffix || "로 빠르게 처리하세요"}
            </h3>

            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed font-normal">
              {pro?.subtext || "패스 이용 기간 동안 일일 처리 횟수 제한이 해제되며, 여러 파일 일괄 처리 및 광고 대기 없는 즉시 다운로드를 이용할 수 있습니다."}
            </p>

            {/* Core Features 4 Grid (심플 Bento 미니멀 카드) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 my-5">
              {benefits.map((feat, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50/70 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 hover:border-[#FF4200]/35 dark:hover:border-[#FF4200]/35 hover:bg-orange-50/20 dark:hover:bg-white/[0.05] transition-colors duration-200 shadow-2xs"
                >
                  <div className="w-5 h-5 rounded-lg bg-[#FF4200]/10 text-[#FF4200] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 stroke-[2.5]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
                      {feat.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-tight">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Pricing Selection Card (심플 Bento 규격) */}
            <div className="p-5 rounded-2xl bg-white dark:bg-[#20232a] border border-slate-200/90 dark:border-white/10 shadow-xs space-y-4">
              {/* Card Header & Billing Toggle */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-white/5">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/20">
                    {pro?.planBadge || "추천 플랜"}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white tracking-tight">
                    {pro?.planName || "PRO 30일 패스"}
                  </span>
                </div>

                {/* Billing Cycle Switch (스위스 스튜디오 세그먼트) */}
                <div className="inline-flex items-center gap-1 bg-slate-100 dark:bg-white/[0.06] p-1 rounded-xl border border-slate-200/70 dark:border-white/5">
                  <button
                    type="button"
                    onClick={() => setBillingCycle("monthly")}
                    className={cn(
                      "px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer",
                      billingCycle === "monthly"
                        ? "bg-white dark:bg-[#1a1b1e] text-slate-900 dark:text-white font-bold shadow-2xs"
                        : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                    )}
                  >
                    {pro?.monthly || "월간 결제"}
                  </button>
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 text-slate-400 opacity-60 cursor-not-allowed"
                  >
                    <span>{pro?.yearly || "연간 결제 (준비 중)"}</span>
                    <span className="text-[9px] font-bold bg-slate-200 dark:bg-white/10 text-slate-500 px-1 py-0.2 rounded">
                      {pro?.save35 || "준비 중"}
                    </span>
                  </button>
                </div>
              </div>

              {/* Price Row & Checkout Button */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-lg font-bold text-slate-400 font-mono">₩</span>
                    <span className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-mono">
                      3,900
                    </span>
                    <span className="text-xs text-slate-400 dark:text-slate-500 font-medium font-mono">
                      {pro?.perMonth || "/30일"}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#FF4200] font-semibold block mt-0.5">
                    {billingCycle === "yearly"
                      ? pro?.yearlyNote || "연간 요금제는 준비 중입니다 · 지금은 30일 패스만 결제됩니다"
                      : pro?.monthlyNote || "30일 이용권 · 자동연장 없음 · VAT 포함"}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    usePlanStore.getState().setPaymentModalOpen(true, "starter");
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#FF4200] hover:bg-[#E03A00] text-white font-bold text-xs shadow-xs hover:shadow-md transition-all duration-150 cursor-pointer group active:scale-[0.99]"
                >
                  <span>{pro?.ctaStart || "지금 바로 시작하기"}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>

            {/* Bottom Alternative: Coffee Supporter & Ad Preview */}
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2.5">
              {/* Coffee Support / 1-Day Pass Action */}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  usePlanStore.getState().setPaymentModalOpen(true, "day-pass");
                }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] hover:bg-slate-100 dark:hover:bg-white/[0.08] border border-slate-200/80 dark:border-white/10 text-xs text-slate-700 dark:text-slate-300 font-semibold transition-all cursor-pointer shadow-2xs group"
              >
                <Coffee className="w-3.5 h-3.5 text-amber-500 group-hover:scale-105 transition-transform" />
                <span>{pro?.coffeeSupport || "1일 패스 ₩990"}</span>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-normal">
                  {pro?.stripeOneClick || "토스 간편 결제"}
                </span>
              </button>

              {/* Optional Ad Modal Preview Trigger for Owner */}
              {onTriggerAdPreview && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onTriggerAdPreview();
                  }}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-100/70 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-500 dark:text-slate-400 text-[11px] font-mono transition-colors cursor-pointer"
                >
                  <Play className="w-3 h-3 text-blue-500" />
                  <span>{pro?.adPreview || "3초 광고 모달 미리보기"}</span>
                </button>
              )}
            </div>

            {/* Trust Footer */}
            <div className="mt-3.5 pt-1 flex items-center justify-center gap-3 text-[10px] font-mono text-slate-400 dark:text-slate-500">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                HTTPS 암호화
              </span>
            </div>
          </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default ProUpgradeModal;
