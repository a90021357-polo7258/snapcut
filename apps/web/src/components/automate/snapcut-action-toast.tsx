import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Check, Share2, Download, X, ArrowRight, BookmarkCheck, Send, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SnapCutToastData {
  type: "save" | "share" | "import" | "transfer" | "success";
  title: string;
  message: string;
  detail?: string;
  actionLabel?: string;
  onAction?: () => void;
  duration?: number;
}

interface SnapCutActionToastProps {
  toast: SnapCutToastData;
  onClose: () => void;
  className?: string;
}

export function SnapCutActionToast({
  toast,
  onClose,
  className,
}: SnapCutActionToastProps) {
  const duration = toast.duration ?? 4000;
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(100);
  const startTimeRef = useRef<number>(Date.now());
  const remainingTimeRef = useRef<number>(duration);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isPaused) {
      if (timerRef.current) clearTimeout(timerRef.current);
      return;
    }

    startTimeRef.current = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      const currentRemaining = Math.max(0, remainingTimeRef.current - elapsed);
      setProgress((currentRemaining / duration) * 100);

      if (currentRemaining <= 0) {
        clearInterval(interval);
        onClose();
      }
    }, 30);

    return () => {
      clearInterval(interval);
    };
  }, [isPaused, duration, onClose]);

  const handleMouseEnter = () => {
    setIsPaused(true);
    const elapsed = Date.now() - startTimeRef.current;
    remainingTimeRef.current = Math.max(0, remainingTimeRef.current - elapsed);
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
  };

  // Type configuration
  const config = {
    transfer: {
      badgeBg: "bg-[#FF4200]/10 text-[#FF4200] border-[#FF4200]/25",
      icon: Send,
      badgeText: "체인 전송 완료",
      progressBg: "bg-gradient-to-r from-[#FF4200] to-orange-400",
    },
    save: {
      badgeBg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
      icon: BookmarkCheck,
      badgeText: "체인 개인저장 완료",
      progressBg: "bg-gradient-to-r from-emerald-500 to-teal-400",
    },
    share: {
      badgeBg: "bg-[#FF4200]/10 text-[#FF4200] border-[#FF4200]/25",
      icon: Share2,
      badgeText: "공유 링크 복사됨",
      progressBg: "bg-gradient-to-r from-[#FF4200] to-orange-400",
    },
    import: {
      badgeBg: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
      icon: Download,
      badgeText: "체인 가져오기 완료",
      progressBg: "bg-gradient-to-r from-blue-500 to-indigo-500",
    },
    success: {
      badgeBg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
      icon: Check,
      badgeText: "완료",
      progressBg: "bg-gradient-to-r from-emerald-500 to-teal-400",
    },
  }[toast.type || "save"];

  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.96, transition: { duration: 0.15 } }}
      transition={{ type: "spring", stiffness: 440, damping: 30 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "absolute bottom-full right-0 mb-3 z-50 w-[340px] sm:w-[380px] bg-white/98 dark:bg-[#18191e]/98 backdrop-blur-xl border border-slate-200/90 dark:border-white/10 shadow-[0_20px_48px_rgba(0,0,0,0.14),0_4px_16px_rgba(0,0,0,0.08)] rounded-2xl p-4 overflow-hidden text-left pointer-events-auto",
        className
      )}
      role="status"
      aria-live="polite"
    >
      {/* 1. Header: Status Badge + Close Button */}
      <div className="flex items-center justify-between gap-2">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold border shadow-2xs",
            config.badgeBg
          )}
        >
          <Icon className="h-3 w-3 stroke-[2.5]" />
          <span>{toast.title || config.badgeText}</span>
        </span>

        <button
          type="button"
          onClick={onClose}
          className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
          title="알림 닫기"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* 2. Main Message */}
      <div className="mt-2.5">
        <p className="text-xs font-bold text-slate-900 dark:text-white leading-snug line-clamp-2">
          {toast.message}
        </p>
        {toast.detail && (
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
            {toast.detail}
          </p>
        )}
      </div>

      {/* 3. Interactive Link or Action */}
      {toast.actionLabel && toast.onAction && (
        <div className="mt-2.5 pt-2 border-t border-slate-100 dark:border-white/5 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              toast.onAction?.();
              onClose();
            }}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#FF4200] hover:text-[#E63B00] transition-colors cursor-pointer group"
          >
            <span>{toast.actionLabel}</span>
            <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
          </button>
          <span className="text-[10px] text-muted-foreground font-mono">
            클릭하여 확인
          </span>
        </div>
      )}

      {/* 4. Bottom Speech Bubble Anchor Tail (Pointing to the '개인저장' button below) */}
      <div className="absolute -bottom-1.5 right-8 w-3 h-3 bg-white dark:bg-[#18191e] border-r border-b border-slate-200/90 dark:border-white/10 rotate-45 transform" />

      {/* 5. Progress Timer Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-slate-100 dark:bg-white/5 overflow-hidden">
        <div
          className={cn("h-full transition-all duration-75", config.progressBg)}
          style={{ width: `${progress}%` }}
        />
      </div>
    </motion.div>
  );
}

