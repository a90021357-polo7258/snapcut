import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Gauge,
  Sparkles,
  Zap,
  Check,
  X,
  ArrowRight,
  ShieldCheck,
  UserPlus,
  Crown,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  SNAP_BACKDROP_EXIT,
  SNAP_BACKDROP_TRANSITION,
  SNAP_MODAL_BACKDROP_CLASS,
  SNAP_MODAL_EXIT,
  SNAP_MODAL_PANEL_CLASS,
  SNAP_MODAL_SPRING,
} from "@/lib/motion-tokens";
import { useDailyQuotaStore } from "@/stores/daily-quota-store";
import { usePlanStore } from "@/stores/plan-store";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";

export function DailyQuotaModal() {
  const open = useDailyQuotaStore((s) => s.quotaModalOpen);
  const setOpen = useDailyQuotaStore((s) => s.setQuotaModalOpen);
  const setPaymentModalOpen = usePlanStore((s) => s.setPaymentModalOpen);
  const navigate = useNavigate();
  const { locale } = useTranslation();
  const dict = useCommonDict();
  const quota = dict.modals?.quota;

  const freeFeatures =
    locale === "ko"
      ? ["일일 25회로 즉시 2.5배 확대", "작업 히스토리 로컬 자동 보관"]
      : locale === "ja"
        ? ["1日の上限が25回（2.5倍）に拡大", "作業履歴をローカルに自動保存"]
        : ["Instant 2.5x boost to 25 runs/day", "Local auto-save for task history"];

  const passFeatures =
    locale === "ko"
      ? ["일일 처리 횟수 제한 해제", "500MB 대용량 미디어 지원", "광고 대기 없는 즉시 다운로드"]
      : locale === "ja"
        ? ["1日の処理回数制限を解除", "500MB大容量メディア対応", "広告待機なしの即時ダウンロード"]
        : ["No daily quota limit", "Unlock 500MB large media files", "Ad-free instant downloads"];

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, setOpen]);

  if (!open) return null;

  const handleRegister = () => {
    setOpen(false);
    navigate("/login");
  };

  const handleProUpgrade = () => {
    setOpen(false);
    setPaymentModalOpen(true, "day-pass");
  };

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quota-modal-title"
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: SNAP_BACKDROP_TRANSITION }}
          exit={{ opacity: 0, transition: SNAP_BACKDROP_EXIT }}
          onClick={() => setOpen(false)}
          aria-hidden="true"
          className={SNAP_MODAL_BACKDROP_CLASS}
        />

        {/* Modal Window Container (Swiss Minimal Bento) */}
        <motion.div
          initial={{ scale: 0.96, opacity: 0, y: 12 }}
          animate={{ scale: 1, opacity: 1, y: 0, transition: SNAP_MODAL_SPRING }}
          exit={{ scale: 0.97, opacity: 0, y: 8, transition: SNAP_MODAL_EXIT }}
          data-lenis-prevent="true"
          className={cn(
            "relative w-full max-w-lg max-h-[92vh] overflow-y-auto z-10 my-auto text-left",
            SNAP_MODAL_PANEL_CLASS,
          )}
        >
          {/* Close Button */}
          <button
            onClick={() => setOpen(false)}
            aria-label={quota?.close || "닫기"}
            className="absolute top-4 right-4 z-20 w-8 h-8 rounded-xl bg-slate-100/80 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white flex items-center justify-center transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="p-5 sm:p-7 relative z-10 space-y-6">
            {/* Header Monospace Tag */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/20 text-[11px] font-mono font-bold text-amber-600 dark:text-amber-400">
                  <Gauge className="w-3.5 h-3.5" />
                  <span>SYSTEM // DAILY_QUOTA_REACHED</span>
                </span>
                <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
                  KST 00:00 AUTO RESET
                </span>
              </div>

              <h3
                id="quota-modal-title"
                className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white"
              >
                {quota?.modalHeadline || "오늘의 일일 무료 처리 한도에 도달했습니다"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                {quota?.modalDesc1 || "안정적인 서버 처리 품질과 공정한 인프라 유지를 위해 일일 기본 쿼터가 적용됩니다."}{" "}
                {quota?.modalDesc2 || "원하시는 방식으로 즉시 한도를 확장할 수 있습니다."}
              </p>
            </div>

            {/* 2단 무자극 선택지 카드 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* 옵션 1: 무료 회원가입 */}
              <div className="p-4 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.03] flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-200/70 dark:bg-white/10 text-slate-700 dark:text-slate-300">
                      STEP 1 · FREE
                    </span>
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      {quota?.freeLabel || "0원"}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <UserPlus className="w-4 h-4 text-slate-700 dark:text-slate-300" />
                    <span>{quota?.freeTitle || "무료 회원가입"}</span>
                  </h4>
                  <ul className="text-[11px] text-slate-600 dark:text-slate-400 space-y-1.5">
                    {freeFeatures.map((feat, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={handleRegister}
                  className="w-full h-10 px-3 rounded-lg text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>{quota?.freeCta || "무료 가입"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* 옵션 2: PRO 24시간 패스 / 무제한 */}
              <div className="p-4 rounded-xl border border-amber-500/30 dark:border-amber-500/30 bg-amber-500/[0.04] flex flex-col justify-between space-y-4 relative overflow-hidden">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-amber-500/20 text-amber-700 dark:text-amber-400">
                      RECOMMENDED
                    </span>
                    <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                      {quota?.passPrice || "990원 / 일"}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Crown className="w-4 h-4 text-amber-500" />
                    <span>{quota?.passTitle || "PRO 24시간 패스"}</span>
                  </h4>
                  <ul className="text-[11px] text-slate-600 dark:text-slate-400 space-y-1.5">
                    {passFeatures.map((feat, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={handleProUpgrade}
                  className="w-full h-10 px-3 rounded-lg text-xs font-bold bg-[#FF4200] text-white hover:bg-[#e03a00] transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Zap className="w-3.5 h-3.5 fill-current" />
                  <span>{quota?.passCta || "990원 패스 이용"}</span>
                </button>
              </div>
            </div>

            {/* 안내 푸터 */}
            <div className="pt-2 border-t border-slate-200/70 dark:border-white/10 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-mono">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
                <span>{quota?.midnightNote || "내일 00:00(KST)에 10회가 자동 충전됩니다."}</span>
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="hover:underline text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                {quota?.close || "닫기"}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

