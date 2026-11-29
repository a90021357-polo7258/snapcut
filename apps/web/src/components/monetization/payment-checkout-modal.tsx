import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Coffee,
  CreditCard,
  Lock,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import {
  SNAP_BACKDROP_EXIT,
  SNAP_BACKDROP_TRANSITION,
  SNAP_MODAL_BACKDROP_CLASS,
  SNAP_MODAL_EXIT,
  SNAP_MODAL_PANEL_CLASS,
  SNAP_MODAL_SPRING,
} from "@/lib/motion-tokens";
import { cn } from "@/lib/utils";
import { SOURCE_ISSUES_NEW_URL } from "@/lib/source-url";
import { PAYMENT_RETURN_URL_KEY } from "@/pages/payment-success-page";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";

export interface PaymentCheckoutModalProps {
  open: boolean;
  onClose: () => void;
  defaultPlanId?: "day-pass" | "starter" | "business";
  onPaymentSuccess?: () => void;
}

const PLAN_DATA = {
  "day-pass": {
    name: "1-Day Light Pass",
    badge: "무가입 1회권",
    priceText: "₩990",
    priceSub: "24시간 1회 · 자동연장 없음",
    amount: 990,
    features: [
      "24시간 일일 처리 횟수 제한 해제",
      "여러 파일 일괄 처리 및 ZIP 다운로드 지원",
      "광고 대기 없이 즉시 다운로드",
      "만기 후 자동결제·자동연장 없음",
    ],
  },
  starter: {
    name: "Personal PRO (30일)",
    badge: "개인 추천",
    priceText: "₩3,900",
    priceSub: "30일 · 자동연장 없음 · VAT 포함",
    amount: 3900,
    features: [
      "30일간 일일 처리 횟수 제한 해제",
      "여러 파일 일괄 처리 및 ZIP 다운로드 지원",
      "광고 대기 없이 즉시 다운로드",
      "이미지·PDF·비디오·오디오 변환 도구 이용",
    ],
  },
  business: {
    name: "Business Studio",
    badge: "팀·기업용",
    priceText: "별도 문의",
    priceSub: "팀 단위 대량 처리 맞춤 상담",
    amount: 0,
    features: [
      "일일 처리 횟수 제한 해제 및 일괄 처리 지원",
      "여러 파일 일괄 변환 및 ZIP 다운로드 지원",
      "팀 워크플로우 및 프리셋 구성 상담",
      "계약 조건 및 이용 범위 사전 협의",
    ],
  },
};

export function PaymentCheckoutModal({
  open,
  onClose,
  defaultPlanId = "day-pass",
  onPaymentSuccess,
}: PaymentCheckoutModalProps) {
  const [selectedPlan, setSelectedPlan] = useState<"day-pass" | "starter" | "business">(defaultPlanId);
  const [customerEmail, setCustomerEmail] = useState("");
  const [paymentProvider, setPaymentProvider] = useState<"toss" | "stripe">("toss");
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const { locale } = useTranslation();
  const dict = useCommonDict();
  const checkout = dict.modals?.checkout;
  const pricingPlans = dict.pricing?.plans;

  const getLocalizedPlanView = (id: "day-pass" | "starter" | "business") => {
    const base = PLAN_DATA[id];
    const localized = pricingPlans?.[id];
    const isKo = locale === "ko";
    const isJa = locale === "ja";

    let priceText = base.priceText;
    let priceSub = base.priceSub;
    let name = base.name;

    if (isJa) {
      if (id === "day-pass") {
        priceText = "₩990";
        priceSub = "24時間・自動更新なし・税込";
      } else if (id === "starter") {
        name = "Personal PRO (30日)";
        priceText = "₩3,900";
        priceSub = "30日間・自動更新なし・税込";
      } else {
        name = "Business Studio";
        priceText = "お問い合わせ";
        priceSub = "チーム・大量処理向け個別相談";
      }
    } else if (!isKo) {
      if (id === "day-pass") {
        priceText = "₩990";
        priceSub = "24h · No auto-renewal · VAT included";
      } else if (id === "starter") {
        name = "Personal PRO (30 Days)";
        priceText = "₩3,900";
        priceSub = "30 days · No auto-renewal · VAT included";
      } else {
        name = "Business Studio";
        priceText = "Contact Us";
        priceSub = "Custom plan for teams & bulk workflows";
      }
    }

    return {
      ...base,
      name,
      badge: localized?.badge || base.badge,
      priceText,
      priceSub,
      features: localized?.features?.length ? localized.features.slice(0, 4) : base.features,
    };
  };

  useEffect(() => {
    if (defaultPlanId) setSelectedPlan(defaultPlanId);
  }, [defaultPlanId]);

  useEffect(() => {
    if (!open) {
      setProcessing(false);
      setSuccess(false);
    }
  }, [open]);

  // Handle ESC
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !processing) onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, processing, onClose]);

  const activePlan = getLocalizedPlanView(selectedPlan);

  const handleBusinessInquiry = () => {
    const contactEmail = ((import.meta.env.VITE_CONTACT_EMAIL as string | undefined) || "").trim();
    if (contactEmail) {
      window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent("SNAP CUT Business 도입 문의")}`;
    } else {
      window.open(SOURCE_ISSUES_NEW_URL, "_blank", "noopener,noreferrer");
    }
  };

  const handleExecutePayment = async () => {
    if (selectedPlan === "business") {
      handleBusinessInquiry();
      return;
    }

    setProcessing(true);
    try {
      const email = customerEmail.trim();
      const apiBase = import.meta.env.VITE_API_URL || "";

      // 결제 완료 후 돌아올 현재 화면 주소 저장
      try {
        sessionStorage.setItem(
          PAYMENT_RETURN_URL_KEY,
          `${window.location.pathname}${window.location.search}${window.location.hash}`,
        );
      } catch {
        // ignore storage errors
      }

      // 1. 서버 고정 가격표 기준 주문 생성
      const orderRes = await fetch(`${apiBase}/api/v1/payments/create-order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planId: selectedPlan,
          ...(email ? { customerEmail: email } : {}),
        }),
      });
      const orderData = (await orderRes.json()) as {
        success?: boolean;
        error?: string;
        orderId?: string;
        amount?: number;
        orderName?: string;
        clientKey?: string;
      };

      if (!orderRes.ok || !orderData.success || !orderData.orderId || !orderData.amount || !orderData.clientKey) {
        throw new Error(orderData.error || "주문 생성에 실패했습니다.");
      }

      // 2. 토스페이먼츠 권장 결제창형(Payment Window) SDK 호출
      const { loadTossPayments, ANONYMOUS } = await import("@tosspayments/tosspayments-sdk");
      const tossPayments = await loadTossPayments(orderData.clientKey);
      const widgets = tossPayments.widgets({ customerKey: ANONYMOUS });
      const resolvedOrderName = orderData.orderName || activePlan.name;

      await widgets.setAmount({ value: orderData.amount, currency: "KRW" });
      const paymentWindow = await widgets.renderPaymentWindow({
        orderName: resolvedOrderName,
        variantKey: { paymentMethod: "DEFAULT", agreement: "AGREEMENT" },
      });

      paymentWindow.on("paymentRequest", async () => {
        try {
          await widgets.requestPayment({
            orderId: orderData.orderId!,
            orderName: resolvedOrderName,
            successUrl: `${window.location.origin}/payment/success`,
            failUrl: `${window.location.origin}/payment/fail`,
            ...(email ? { customerEmail: email } : {}),
          });
        } catch (reqErr: unknown) {
          const reqMsg =
            reqErr instanceof Error ? reqErr.message : "결제 요청 중 오류가 발생했습니다.";
          if (reqMsg) {
            alert(reqMsg);
          }
        }
      });
      onPaymentSuccess?.();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "결제 처리 중 오류가 발생했습니다.";
      if (message) {
        alert(message);
      }
    } finally {
      setProcessing(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout-modal-title"
          className="fixed inset-0 z-[10000] flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: SNAP_BACKDROP_TRANSITION }}
            exit={{ opacity: 0, transition: SNAP_BACKDROP_EXIT }}
            onClick={() => {
              if (!processing) onClose();
            }}
            className={SNAP_MODAL_BACKDROP_CLASS}
          />

          {/* Modal Frame: Swiss White Bento */}
          <motion.div
            initial={{ scale: 0.97, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0, transition: SNAP_MODAL_SPRING }}
            exit={{ scale: 0.97, opacity: 0, y: 8, transition: SNAP_MODAL_EXIT }}
            data-lenis-prevent="true"
            className={cn(
              "relative w-full max-w-lg max-h-[92vh] overflow-y-auto z-10 my-auto text-left bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xl p-6 sm:p-7 select-none",
              SNAP_MODAL_PANEL_CLASS
            )}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              disabled={processing}
              aria-label={checkout?.closeAria || "닫기"}
              className="absolute top-4 right-4 z-20 w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header Tag */}
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#FF4200]/10 border border-[#FF4200]/20 text-[11px] font-bold text-[#FF4200]">
                <Coffee className="w-3.5 h-3.5" />
                <span>{checkout?.passBadge || "가입 없이 쓰는 패스"}</span>
              </span>
              <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
                {checkout?.localBadge || "웹 기반 워크스페이스"}
              </span>
            </div>

            <h3 id="checkout-modal-title" className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {checkout?.title || "간편 결제 및 즉시 패스 발급"}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              {checkout?.subtitle || "회원가입 없이 패스 이용 기간 동안 일일 횟수 제한이 해제되고 광고 대기 없이 즉시 다운로드됩니다."}
            </p>

            {/* Plan Selector (3-Tab Bento) */}
            <div className="grid grid-cols-3 gap-2 my-4">
              {(["day-pass", "starter", "business"] as const).map((id) => {
                const isSelected = selectedPlan === id;
                const p = getLocalizedPlanView(id);
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSelectedPlan(id)}
                    className={cn(
                      "p-3 rounded-xl border text-left transition-all cursor-pointer",
                      isSelected
                        ? "bg-orange-50/60 dark:bg-orange-950/20 border-[#FF4200] shadow-2xs"
                        : "bg-slate-50/50 dark:bg-slate-800/40 border-slate-200/80 dark:border-slate-700 hover:border-slate-300"
                    )}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className={cn("text-[10px] font-bold px-1.5 py-0.2 rounded", isSelected ? "bg-[#FF4200] text-white" : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300")}>
                        {p.badge}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {p.name.split(" ")[0]}
                    </p>
                    <p className="text-xs font-extrabold text-[#FF4200] font-mono mt-0.5">
                      {p.priceText}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Selected Plan Details Box (탭 전환 시 모달 높이 유지 및 모바일 텍스트 잘림 방지) */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 space-y-2 mb-4 min-h-[168px] flex flex-col justify-between">
              <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 border-b border-slate-200/60 dark:border-slate-700/60 pb-2">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {activePlan.name}
                </span>
                <span className="flex flex-wrap items-baseline gap-1.5 justify-end">
                  <span className="text-base font-extrabold text-slate-900 dark:text-white font-mono whitespace-nowrap">
                    {activePlan.priceText}
                  </span>
                  <span className="text-[11px] font-normal text-slate-500 dark:text-slate-400 break-keep">
                    ({activePlan.priceSub})
                  </span>
                </span>
              </div>

              <div className="space-y-1.5 pt-1 flex-1">
                {activePlan.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2 text-[11.5px] text-slate-600 dark:text-slate-300 leading-snug">
                    <Check className="w-3 h-3 text-[#FF4200] shrink-0 stroke-[2.5] mt-0.5" />
                    <span className="break-keep">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Email Input for Receipt */}
            <div className="mb-4">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                {checkout?.emailLabel || "영수증 받을 이메일"}{" "}
                <span className="text-slate-400 font-normal">{checkout?.emailOptional || "(선택)"}</span>
              </label>
              <input
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder={checkout?.emailPlaceholder || "your-email@example.com (선택 · 영수증용)"}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#FF4200]"
              />
            </div>

            {/* Payment Method Switcher */}
            <div className="grid grid-cols-2 gap-2 mb-5">
              <button
                type="button"
                onClick={() => setPaymentProvider("toss")}
                className={cn(
                  "p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer",
                  paymentProvider === "toss"
                    ? "bg-[#0064FF]/10 border-[#0064FF] text-[#0064FF]"
                    : "bg-slate-50 dark:bg-slate-800 border-slate-200 text-slate-600"
                )}
              >
                <CreditCard className="w-4 h-4" />
                <span>{checkout?.payDomestic || "토스페이 / 카카오페이 / 카드"}</span>
              </button>

              <button
                type="button"
                disabled
                aria-disabled="true"
                className="p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400 opacity-50 cursor-not-allowed"
              >
                <CreditCard className="w-4 h-4" />
                <span>해외 결제 (준비 중)</span>
              </button>
            </div>

            {/* Checkout CTA Buttons */}
            <div className="space-y-2">
              <button
                type="button"
                disabled={processing || success}
                onClick={() => void handleExecutePayment()}
                className="w-full py-3.5 rounded-xl bg-[#FF4200] hover:bg-[#E03A00] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xs hover:shadow-md transition-all cursor-pointer disabled:opacity-50 active:scale-[0.99]"
              >
                {selectedPlan === "business" ? (
                  <>
                    <span>도입 문의하기</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                ) : success ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-white" />
                    <span>{checkout?.btnApproved || "결제 승인 완료! 즉시 패스 적용 중..."}</span>
                  </>
                ) : processing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>{checkout?.btnProcessing || "토스 결제창을 준비하고 있습니다..."}</span>
                  </>
                ) : (
                  <>
                    <span>{activePlan.priceText} {checkout?.btnStart || "간편 결제 시작"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              {/* 개발 환경 전용: 토스 테스트 키 결제창 실행 버튼 */}
              {import.meta.env.DEV && selectedPlan !== "business" && (
                <button
                  type="button"
                  disabled={processing || success}
                  onClick={() => void handleExecutePayment()}
                  className="w-full py-2 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-500 hover:text-slate-700 text-[11px] font-mono flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5 text-amber-500" />
                  <span>{checkout?.btnTestMock || "[개발용] 토스 테스트 결제창 열기"}</span>
                </button>
              )}

              {/* 환불 안내 (결제 버튼 바로 아래) */}
              {selectedPlan !== "business" && (
                <p className="text-[11px] text-slate-500 dark:text-slate-400 text-center leading-relaxed pt-1 break-keep">
                  {dict.modals?.pro?.refundNote ||
                    "결제 후 7일 이내, 패스로 처리하기 전이면 전액 환불됩니다. 한 번이라도 처리하면 환불되지 않습니다."}
                </p>
              )}
            </div>

            {/* Footer Trust Notice */}
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-center gap-3 text-[10.5px] font-mono text-slate-400">
              <span className="flex items-center gap-1">
                <Lock className="w-3 h-3 text-emerald-500" />
                HTTPS ENCRYPTED
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-500" />
                TOSS PAYMENTS (KRW)
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

