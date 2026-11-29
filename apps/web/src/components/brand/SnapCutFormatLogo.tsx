import * as React from "react";
import { motion, AnimatePresence, useReducedMotion, type Transition } from "framer-motion";
import { cn } from "@/lib/utils";

/* ============================================================================
 * SNAPCUT — "Format Cycle" (Concept 11 — CHOSEN BASE DIRECTION)
 * ----------------------------------------------------------------------------
 * A small file chip sits idle (just an icon) until hover/focus, then runs a
 * FINITE, decelerating flip sequence through file formats and lands on the
 * real spec number — it does not loop forever.
 *
 * Wordmark uses the brand-wide finalized treatment: SNAP at a lighter
 * weight/looser tracking, CUT heavier/tighter, bridged by a small connector
 * bar — same treatment shipped in SnapCutLogo.tsx and SnapCutPulseLogo.tsx.
 * ==========================================================================*/

const SEQUENCE = ["PNG", "SVG", "WEBP", "GIF", "MP4", "254+"] as const;

/** Cumulative gaps between flips, in ms — increasing on purpose: this is
 *  what gives the "slot machine slowing to a stop" feel instead of a
 *  constant-rate tick. */
const STEP_DELAYS_MS = [90, 105, 125, 155, 190, 240];
const FLIP_DURATION = 0.14;

const EXIT_TRANSITION: Transition = { duration: 0.18, ease: "easeOut" };

const ORANGE = "#FF4200";

export type FormatLogoSize = "sm" | "md" | "lg";

const SIZE_MAP: Record<FormatLogoSize, { chipW: number; chipH: number; font: string; gap: string }> = {
  sm: { chipW: 30, chipH: 19, font: "1.0rem", gap: "6px" },
  md: { chipW: 35, chipH: 22, font: "1.2rem", gap: "8px" },
  lg: { chipW: 42, chipH: 26, font: "1.45rem", gap: "10px" },
};

export interface SnapCutFormatLogoProps {
  /** Enables the hover/focus format-cycle sequence. Default true. */
  interactive?: boolean;
  /** Show the version badge. Default true. */
  showBadge?: boolean;
  badgeText?: string;
  /** Size preset — scales chip, wordmark and gap together. Default 'md'. */
  size?: FormatLogoSize;
  /** 'auto' follows the OS setting; 'always'/'never' force it.
   *  Default is 'never' to guarantee the roulette deceleration sequence plays. */
  reducedMotion?: "auto" | "always" | "never";
  className?: string;
  /** Force high-contrast inverted white styling for dark containers (e.g. Footer in light mode) */
  inverted?: boolean;
}

export function SnapCutFormatLogo({
  interactive = true,
  showBadge = true,
  badgeText = "v2.1",
  size = "md",
  reducedMotion = "never",
  className = "",
  inverted = false,
}: SnapCutFormatLogoProps) {
  const systemReduced = useReducedMotion();
  const reduceMotion =
    reducedMotion === "always" ? true : reducedMotion === "never" ? false : !!systemReduced;

  // -1 = idle (아이콘 대기); 0..5 = SEQUENCE 인덱스
  const [step, setStep] = React.useState(-1);
  const timers = React.useRef<ReturnType<typeof setTimeout>[]>([]);
  const isRunningRef = React.useRef(false);

  const clearTimers = React.useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);

  const activate = React.useCallback(() => {
    if (!interactive) return;
    clearTimers();

    if (reduceMotion) {
      setStep(SEQUENCE.length - 1); // 254+ 직행
      return;
    }

    isRunningRef.current = true;
    let cumulative = 0;
    STEP_DELAYS_MS.forEach((delay, i) => {
      cumulative += delay;
      timers.current.push(
        setTimeout(() => {
          setStep(i);
          if (i === SEQUENCE.length - 1) {
            isRunningRef.current = false;
          }
        }, cumulative)
      );
    });
  }, [interactive, reduceMotion, clearTimers]);

  const deactivate = React.useCallback(() => {
    if (!interactive) return;
    clearTimers();
    isRunningRef.current = false;
    setStep(-1); // 초기 idle 상태로 즉시 복귀
  }, [interactive, clearTimers]);

  React.useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const isFinal = step === SEQUENCE.length - 1;
  const isCycling = step >= 0;
  const label = step >= 0 ? SEQUENCE[step] : null;
  const { chipW, chipH, font: fontSize, gap } = SIZE_MAP[size];

  return (
    <div
      role="img"
      aria-label="SNAPCUT"
      tabIndex={interactive ? 0 : undefined}
      onMouseEnter={activate}
      onMouseLeave={deactivate}
      onFocus={activate}
      onBlur={deactivate}
      className={[
        "inline-flex select-none items-center rounded-2xl outline-none",
        "transition-shadow duration-300",
        interactive ? "cursor-pointer hover:shadow-brand-ambient focus-visible:shadow-brand-ambient" : "",
        className,
      ].join(" ")}
      style={{ gap, padding: "2px 4px" }}
    >
      {/* ── Format chip (Dog-ear 접힌 모서리 파일 칩) ──────────────────── */}
      <motion.div
        aria-hidden="true"
        animate={{
          backgroundColor: isFinal
            ? ORANGE
            : isCycling
            ? inverted
              ? "rgba(255, 66, 0, 0.15)"
              : "rgba(255, 66, 0, 0.04)"
            : inverted
            ? "#1E232A"
            : "#F8FAFC",
          scale: isFinal ? 1.08 : 1,
          borderColor: isFinal
            ? ORANGE
            : isCycling
            ? "rgba(255, 66, 0, 0.4)"
            : inverted
            ? "rgba(255, 255, 255, 0.18)"
            : "#E2E8F0",
        }}
        transition={
          isFinal
            ? { type: "spring", stiffness: 450, damping: 26, mass: 0.8 }
            : EXIT_TRANSITION
        }
        className={cn(
          "relative flex shrink-0 items-center justify-center rounded-[6px] border transition-colors",
          inverted
            ? "bg-[#1E232A] border-white/20 shadow-xs"
            : "dark:bg-[#1E232A] dark:border-white/10"
        )}
        style={{
          width: chipW,
          height: chipH,
          perspective: 240,
        }}
      >
        {/* 우측 상단 Dog-ear 종이 접힘 디테일 (대기 상태) */}
        {!isFinal && (
          <div
            className="absolute top-0 right-0 w-2 h-2 pointer-events-none overflow-hidden"
            style={{ borderTopRightRadius: "5px" }}
          >
            <div
              className="absolute top-0 right-0 w-0 h-0 border-solid"
              style={{
                borderWidth: "0 7px 7px 0",
                borderColor: inverted
                  ? "transparent #475569 transparent transparent"
                  : "transparent #CBD5E1 transparent transparent",
              }}
            />
            <div
              className="absolute top-0 right-0 w-0 h-0 border-solid opacity-60 dark:opacity-40"
              style={{
                borderWidth: "6px 6px 0 0",
                borderColor: inverted
                  ? "#64748B transparent transparent transparent"
                  : "#94A3B8 transparent transparent transparent",
              }}
            />
          </div>
        )}

        {/* 대기 상태의 파일 문서 아이콘 (두 줄 가로 바) */}
        <motion.span
          animate={{ opacity: isCycling ? 0 : 1, scale: isCycling ? 0.7 : 1 }}
          transition={{ duration: 0.15 }}
          className={cn(
            "absolute flex flex-col items-center justify-center rounded-[2.5px] border-[1.2px] pointer-events-none",
            inverted
              ? "border-slate-300"
              : "border-[#64748B] dark:border-[#94A3B8]"
          )}
          style={{ width: Math.round(chipW * 0.34), height: Math.round(chipH * 0.54) }}
        >
          <span className={cn("w-[60%] h-[1.2px] rounded-full my-[1px]", inverted ? "bg-slate-300" : "bg-[#64748B] dark:bg-[#94A3B8]")} />
          <span className={cn("w-[60%] h-[1.2px] rounded-full my-[1px]", inverted ? "bg-slate-300" : "bg-[#64748B] dark:bg-[#94A3B8]")} />
        </motion.span>

        {/* 룰렛 3D 플립 텍스트 (PNG ➔ SVG ➔ WEBP ➔ GIF ➔ MP4 ➔ 254+) */}
        <div style={{ perspective: 240 }} className="relative flex items-center justify-center">
          <AnimatePresence mode="popLayout" initial={false}>
            {label && (
              <motion.span
                key={label}
                initial={{ rotateX: -90, opacity: 0 }}
                animate={{ rotateX: 0, opacity: 1 }}
                exit={{ rotateX: 90, opacity: 0 }}
                transition={{
                  duration: FLIP_DURATION,
                  ease: isFinal ? [0.16, 1, 0.3, 1] : "easeInOut",
                }}
                className="font-mono inline-block select-none"
                style={{
                  fontSize: isFinal ? "0.64rem" : "0.55rem",
                  color: isFinal ? "#FFFFFF" : inverted ? "#F1F5F9" : "#475569",
                  fontWeight: isFinal ? 800 : 700,
                  backfaceVisibility: "hidden",
                  letterSpacing: isFinal ? "-0.02em" : "0.01em",
                }}
              >
                {label}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* ── Wordmark (SNAP_CUT 원본 규격 1:1 보존) ────────────────────── */}
      <span className="font-sans leading-none flex items-center" style={{ fontSize, transform: "translateY(0.5px)" }}>
        <span
          className={cn(
            "transition-colors",
            inverted ? "text-white" : "text-[#2F353B] dark:text-white"
          )}
          style={{ fontWeight: 600, letterSpacing: "-0.02em" }}
        >
          SNAP
        </span>
        <span
          className="relative inline-block text-[#FF4200]"
          style={{ fontWeight: 800, letterSpacing: "-0.05em", paddingLeft: "0.2em" }}
        >
          {/* 오렌지색 밑줄 커넥터 바 (SNAP과 CUT의 밑단 Baseline에 정확히 일치) */}
          <span
            aria-hidden="true"
            className="absolute rounded-full bg-[#FF4200]"
            style={{ left: "-0.12em", bottom: "0.04em", width: "0.27em", height: "0.08em" }}
          />
          CUT
        </span>
      </span>

      {/* ── Badge ──────────────────────────────────────────────────────── */}
      {showBadge && (
        <span
          className={cn(
            "font-mono rounded border border-[#FF4200]/30 px-1.5 py-0.5 text-[0.625rem] font-bold leading-none tracking-tight text-[#FF4200]",
            inverted ? "bg-[#FF4200]/20 text-[#FF5A1F]" : "bg-[#FF4200]/10 dark:bg-[#FF4200]/15"
          )}
        >
          {badgeText}
        </span>
      )}
    </div>
  );
}

export default SnapCutFormatLogo;

