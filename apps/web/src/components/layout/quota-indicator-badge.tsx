import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Gauge,
  Zap,
  RotateCcw,
  Minus,
  Sparkles,
  ChevronDown,
  Info,
  ShieldAlert,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useDailyQuotaStore } from "@/stores/daily-quota-store";
import { usePlanStore } from "@/stores/plan-store";
import { SNAP_POPOVER_EXIT, SNAP_POPOVER_SPRING } from "@/lib/motion-tokens";
import { useCommonDict } from "@/i18n/use-common-dict";

interface QuotaIndicatorBadgeProps {
  isDark: boolean;
}

export function QuotaIndicatorBadge({ isDark }: QuotaIndicatorBadgeProps) {
  const [popoverOpen, setPopoverOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const getQuotaStatus = useDailyQuotaStore((s) => s.getQuotaStatus);
  const consumeQuota = useDailyQuotaStore((s) => s.consumeQuota);
  const resetQuota = useDailyQuotaStore((s) => s.resetQuotaForTesting);
  const setQuotaModalOpen = useDailyQuotaStore((s) => s.setQuotaModalOpen);
  const currentCount = useDailyQuotaStore((s) => s.currentCount);
  const isPro = usePlanStore((s) => s.isPro);

  const status = getQuotaStatus();
  const dict = useCommonDict();
  const quota = dict.modals?.quota;

  // 바깥 클릭 시 닫기
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setPopoverOpen(false);
      }
    }
    if (popoverOpen) {
      window.addEventListener("mousedown", handleClickOutside);
    }
    return () => window.removeEventListener("mousedown", handleClickOutside);
  }, [popoverOpen]);

  // 1회 테스트 차감 핸들러
  const handleTestConsume = () => {
    const success = consumeQuota("test-manual-trigger");
    if (!success) {
      // 한도 초과 시 팝오버 닫고 모달 열기
      setPopoverOpen(false);
    }
  };

  // 0회 한도 소진 시뮬레이션
  const handleForceExhaust = () => {
    // 10회까지 채우기
    while (useDailyQuotaStore.getState().canExecuteTool()) {
      useDailyQuotaStore.getState().consumeQuota("test-exhaust");
    }
    setPopoverOpen(false);
    setQuotaModalOpen(true);
  };

  // 리셋
  const handleReset = () => {
    resetQuota();
  };

  const isLow = !status.isUnlimited && status.remaining <= 2;
  const isExhausted = !status.isUnlimited && status.remaining === 0;

  return (
    <div ref={containerRef} className="relative inline-block text-left">
      {/* 트리거 버튼 (스위스 인더스트리얼 뱃지) */}
      <button
        type="button"
        onClick={() => setPopoverOpen((prev) => !prev)}
        aria-expanded={popoverOpen}
        title={quota?.badgeTitle || "일일 사용 쿼터 상태"}
        className={cn(
          "h-8 inline-flex items-center gap-1.5 px-2.5 rounded-xl text-xs font-mono font-medium transition-all duration-150 cursor-pointer shadow-2xs active:scale-[0.98]",
          status.isUnlimited
            ? isDark
              ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/15"
              : "border border-emerald-500/30 bg-emerald-50 text-emerald-700 hover:bg-emerald-100/60"
            : isExhausted
            ? isDark
              ? "border border-red-500/40 bg-red-500/10 text-red-400 hover:bg-red-500/15"
              : "border border-red-500/30 bg-red-50 text-red-700 hover:bg-red-100/60"
            : isLow
            ? isDark
              ? "border border-amber-500/40 bg-amber-500/10 text-amber-400 hover:bg-amber-500/15"
              : "border border-amber-500/30 bg-amber-50 text-amber-700 hover:bg-amber-100/60"
            : isDark
            ? "border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08]"
            : "border border-slate-200/90 bg-white text-slate-700 hover:bg-slate-50",
        )}
      >
        <Gauge
          className={cn(
            "w-3.5 h-3.5 shrink-0",
            status.isUnlimited
              ? "text-emerald-500"
              : isExhausted
              ? "text-red-500"
              : isLow
              ? "text-amber-500"
              : "text-slate-400",
          )}
        />
        <span className="font-semibold text-[11px] tracking-tight">
          {status.isUnlimited
            ? "UNLIMITED"
            : `${status.remaining}/${status.limit}`}
        </span>
        <ChevronDown
          className={cn(
            "w-3 h-3 text-slate-400 transition-transform duration-150",
            popoverOpen && "rotate-180",
          )}
        />
      </button>

      {/* 인터랙티브 테스트 팝오버 */}
      <AnimatePresence>
        {popoverOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: SNAP_POPOVER_SPRING }}
            exit={{ opacity: 0, y: -4, scale: 0.98, transition: SNAP_POPOVER_EXIT }}
            className={cn(
              "absolute right-0 top-full mt-2 w-72 rounded-2xl p-4 shadow-xl border z-50 text-left font-sans",
              isDark
                ? "bg-[#18191d] border-white/10 text-slate-100"
                : "bg-white border-slate-200 text-slate-900 shadow-slate-900/10",
            )}
          >
            {/* 상단 헤더 */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-200/60 dark:border-white/10">
              <div className="flex items-center gap-1.5">
                <Gauge className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">
                  DAILY QUOTA CONTROL
                </span>
              </div>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-400 font-bold">
                {status.tier}
              </span>
            </div>

            {/* 수치 현황 */}
            <div className="py-3 space-y-2">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {quota?.remainingTitle || "오늘 잔여 처리 한도"}
                </span>
                <span className="text-sm font-mono font-bold text-slate-900 dark:text-white">
                  {status.isUnlimited
                    ? quota?.unlimited || "무제한 (PRO)"
                    : `${status.remaining}${quota?.remainingUnit || "회 남음"} / ${status.limit}`}
                </span>
              </div>

              {/* 10칸 시각적 세그먼트 게이지 바 */}
              {!status.isUnlimited && (
                <div className="grid grid-cols-10 gap-1 pt-1">
                  {Array.from({ length: status.limit }).map((_, idx) => {
                    const isFilled = idx < status.remaining;
                    return (
                      <div
                        key={idx}
                        className={cn(
                          "h-1.5 rounded-full transition-colors",
                          isFilled
                            ? isLow
                              ? "bg-amber-500"
                              : "bg-emerald-500"
                            : "bg-slate-200 dark:bg-white/10",
                        )}
                      />
                    );
                  })}
                </div>
              )}

              <p className="text-[10px] text-slate-400 dark:text-slate-500 font-mono pt-1">
                {quota?.rechargeNote || "매일 한국 시간 자정에 비로그인 10회·회원 25회로 다시 채워집니다."}
              </p>
            </div>

            {/* 테스트 액션 도크 (개발 환경 전용) */}
            {import.meta.env.DEV && (
              <div className="pt-3 border-t border-slate-200/60 dark:border-white/10 space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block font-semibold">
                  MAINTENANCE & TEST CONTROLS
                </span>

                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={handleTestConsume}
                    className="h-8 px-2.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/15 text-slate-700 dark:text-slate-200 transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Minus className="w-3 h-3" />
                    <span>{quota?.simUse || "1회 차감 (-1)"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="h-8 px-2.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/15 text-slate-700 dark:text-slate-200 transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>{quota?.simReset || "10회 리셋"}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleForceExhaust}
                  className="w-full h-8 px-2.5 rounded-lg text-xs font-semibold bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 dark:text-amber-400 border border-amber-500/30 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ShieldAlert className="w-3 h-3 text-amber-500" />
                  <span>{quota?.simExhaust || "한도 소진 & 모달 체험"}</span>
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

