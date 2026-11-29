import { AlertTriangle, ArrowLeft, Mail, RotateCcw } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { SOURCE_ISSUES_NEW_URL } from "@/lib/source-url";
import { usePlanStore } from "@/stores/plan-store";
import { PAYMENT_RETURN_URL_KEY } from "./payment-success-page";

function getSafeReturnUrl(): string {
  try {
    const saved = sessionStorage.getItem(PAYMENT_RETURN_URL_KEY);
    if (saved && saved.startsWith("/") && !saved.startsWith("//")) {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return "/";
}

export function PaymentFailPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const code = (searchParams.get("code") || "PAYMENT_FAILED").trim();
  const message =
    searchParams.get("message") || "결제가 취소되었거나 진행 중 오류가 발생했습니다.";
  const contactEmail = ((import.meta.env.VITE_CONTACT_EMAIL as string | undefined) || "").trim();

  const isCanceled = code === "PAY_PROCESS_CANCELED";
  const isAborted = code === "PAY_PROCESS_ABORTED";

  const handleGoBack = () => {
    const returnUrl = getSafeReturnUrl();
    navigate(returnUrl, { replace: true });
  };

  const handleRetry = () => {
    const returnUrl = getSafeReturnUrl();
    usePlanStore.getState().setPaymentModalOpen(true, "day-pass");
    navigate(returnUrl, { replace: true });
  };

  const handleContact = () => {
    if (contactEmail) {
      window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent("SNAP CUT 결제 오류 문의 (PAY_PROCESS_ABORTED)")}`;
    } else {
      window.open(SOURCE_ISSUES_NEW_URL, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xl text-center space-y-4">
        <AlertTriangle className="w-10 h-10 text-amber-500 mx-auto" />

        {isCanceled ? (
          <>
            <h1 className="text-lg font-bold text-slate-900 dark:text-white">결제를 취소했어요</h1>
            <p className="text-xs text-slate-600 dark:text-slate-300 break-keep">
              결제 진행이 취소되어 비용이 청구되지 않았습니다. 원하실 때 다시 시도해 주세요.
            </p>
            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={handleRetry}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FF4200] hover:bg-[#E03A00] text-white text-xs font-bold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                다시 시도
              </button>
              <button
                type="button"
                onClick={handleGoBack}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                돌아가기
              </button>
            </div>
          </>
        ) : isAborted ? (
          <>
            <h1 className="text-lg font-bold text-slate-900 dark:text-white">
              결제 처리 중 문제가 발생했습니다
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-300 break-keep">
              {message}
              {contactEmail ? ` 계속 문제가 발생하면 ${contactEmail}로 문의해 주세요.` : " 계속 문제가 발생하면 고객 문의를 남겨 주세요."}
            </p>
            <p className="text-[11px] font-mono text-slate-400">오류 코드: {code}</p>
            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={handleContact}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FF4200] hover:bg-[#E03A00] text-white text-xs font-bold cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5" />
                문의하기
              </button>
              <button
                type="button"
                onClick={handleGoBack}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                돌아가기
              </button>
            </div>
          </>
        ) : (
          <>
            <h1 className="text-lg font-bold text-slate-900 dark:text-white">
              결제가 완료되지 않았습니다
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-300 break-keep">{message}</p>
            <p className="text-[11px] font-mono text-slate-400">오류 코드: {code}</p>
            <div className="pt-2">
              <button
                type="button"
                onClick={handleGoBack}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold hover:opacity-90 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                돌아가기
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
