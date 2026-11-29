import { AlertCircle, CheckCircle2, Loader2, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getStoredUtmAttribution } from "@/lib/telemetry";
import { useDailyQuotaStore } from "@/stores/daily-quota-store";
import { PASS_EXPIRES_STORAGE_KEY, PASS_TOKEN_STORAGE_KEY, usePlanStore } from "@/stores/plan-store";
import { useWalletStore } from "@/stores/wallet-store";

export const PAYMENT_RETURN_URL_KEY = "snapcut_payment_return_url";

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

export function PaymentSuccessPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState<"confirming" | "success" | "error">("confirming");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const confirmedRef = useRef(false);

  const paymentKey = searchParams.get("paymentKey") || "";
  const orderId = searchParams.get("orderId") || "";
  const amount = Number(searchParams.get("amount") || "0");

  const runConfirm = useCallback(async () => {
    if (!paymentKey || !orderId || !Number.isFinite(amount) || amount <= 0) {
      setStatus("error");
      setErrorMessage("결제 확인에 필요한 정보(paymentKey, orderId, amount)가 누락되었습니다.");
      return;
    }

    setStatus("confirming");
    setErrorMessage("");
    try {
      const apiBase = import.meta.env.VITE_API_URL || "";
      const storedUtm = getStoredUtmAttribution();
      const res = await fetch(`${apiBase}/api/v1/payments/toss/confirm`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          paymentKey,
          orderId,
          amount,
          ...(storedUtm?.tool_id ? { tool_id: storedUtm.tool_id } : {}),
          ...(storedUtm?.utm_source ? { utm_source: storedUtm.utm_source } : {}),
          ...(storedUtm?.utm_medium ? { utm_medium: storedUtm.utm_medium } : {}),
          ...(storedUtm?.utm_campaign ? { utm_campaign: storedUtm.utm_campaign } : {}),
          ...(storedUtm?.article_id ? { article_id: storedUtm.article_id } : {}),
        }),
      });
      const data = (await res.json()) as {
        success?: boolean;
        error?: string;
        code?: string;
        pass?: { token: string; planId: string; expiresAt: number; durationHours?: number };
      };

      if (!res.ok || !data.success || !data.pass?.token || !data.pass?.expiresAt) {
        throw new Error(data.error || "결제 승인 처리에 실패했습니다.");
      }

      localStorage.setItem(PASS_TOKEN_STORAGE_KEY, data.pass.token);
      localStorage.setItem(PASS_EXPIRES_STORAGE_KEY, String(data.pass.expiresAt));
      usePlanStore.getState().activatePass(data.pass.planId, data.pass.token, data.pass.expiresAt);
      useWalletStore.getState().activateAdFreePass?.(data.pass.durationHours || 24);
      useDailyQuotaStore.getState().syncFromStorage();

      setStatus("success");
      const returnUrl = getSafeReturnUrl();
      try {
        sessionStorage.removeItem(PAYMENT_RETURN_URL_KEY);
      } catch {
        // ignore
      }
      setTimeout(() => {
        navigate(returnUrl, { replace: true });
      }, 1200);
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "결제 승인 중 오류가 발생했습니다.");
    }
  }, [paymentKey, orderId, amount, navigate]);

  useEffect(() => {
    if (confirmedRef.current) return;
    confirmedRef.current = true;
    void runConfirm();
  }, [runConfirm]);

  const handleGoBack = () => {
    const returnUrl = getSafeReturnUrl();
    navigate(returnUrl, { replace: true });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xl text-center space-y-4">
        {status === "confirming" && (
          <>
            <Loader2 className="w-10 h-10 text-[#FF4200] animate-spin mx-auto" />
            <h1 className="text-lg font-bold text-slate-900 dark:text-white">결제 승인 확인 중</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              토스페이먼츠 승인 결과를 확인하고 패스를 활성화하고 있습니다.
            </p>
          </>
        )}

        {status === "success" && (
          <>
            <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
            <h1 className="text-lg font-bold text-slate-900 dark:text-white">결제가 완료되었습니다</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              패스가 활성화되었습니다. 이전 화면으로 이동합니다.
            </p>
            <p className="text-[11px] text-slate-400 dark:text-slate-500 break-keep">
              결제 후 7일 이내, 패스로 처리하기 전이면 전액 환불됩니다. 한 번이라도 처리하면 환불되지 않습니다.
            </p>
          </>
        )}

        {status === "error" && (
          <>
            <AlertCircle className="w-10 h-10 text-rose-500 mx-auto" />
            <h1 className="text-lg font-bold text-slate-900 dark:text-white">결제 승인에 실패했습니다</h1>
            <p className="text-xs text-rose-600 dark:text-rose-400 break-keep">{errorMessage}</p>
            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => void runConfirm()}
                className="px-4 py-2 rounded-xl bg-[#FF4200] hover:bg-[#E03A00] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                다시 시도
              </button>
              <button
                type="button"
                onClick={handleGoBack}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                돌아가기
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
