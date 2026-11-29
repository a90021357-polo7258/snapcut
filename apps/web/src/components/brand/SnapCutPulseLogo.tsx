"use client";

import * as React from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  type Transition,
  type Variants,
} from "framer-motion";

/* ============================================================================
 * SNAPCUT — "Pulse Node Trail" (Concept 4, elevated / SS-grade pass)
 * ----------------------------------------------------------------------------
 * Three independent motion layers per node (ambient breathing halo / core
 * dot / one-shot pulse ring). "CUT" catches the pulse and lifts + glows.
 * ==========================================================================*/

const BRAND_SPRING: Transition = {
  type: "spring",
  stiffness: 450,
  damping: 26,
  mass: 0.8,
};

const EXIT_TRANSITION: Transition = { duration: 0.2, ease: "easeOut" };

const RING_DURATION = 0.48;
const RING_EASE: [number, number, number, number] = [0, 0, 0.2, 1];
const RING_MAX_SCALE = 3.7;

const NODE_DIAMETER = 6;
const NODE_EDGE_GAP = 10;
const NODE_PITCH = NODE_DIAMETER + NODE_EDGE_GAP;

const LETTER_STAGGER_SEC = 0.015;
const LETTER_LIFT = -1;

const ORANGE = "#FF4200";

export type PulseLogoSize = "sm" | "md" | "lg";

export interface SnapCutPulseLogoProps {
  /** Enables the hover/focus choreography. Default true. */
  interactive?: boolean;
  /** Node count in the trail. Brand default 3. */
  nodeCount?: number;
  /** Delay between each node's activation, in ms. Default 90. */
  staggerMs?: number;
  /** Show the version badge. Default true. */
  showBadge?: boolean;
  badgeText?: string;
  size?: PulseLogoSize;
  reducedMotion?: "auto" | "always" | "never";
  className?: string;
}

const SIZE_MAP: Record<PulseLogoSize, { font: string; gap: string }> = {
  lg: { font: "1.35rem", gap: "12px" },
  md: { font: "1.15rem", gap: "10px" },
  sm: { font: "0.95rem", gap: "0px" },
};

export function SnapCutPulseLogo({
  interactive = true,
  nodeCount = 3,
  staggerMs = 90,
  showBadge = true,
  badgeText = "v2.1",
  size = "md",
  reducedMotion = "auto",
  className = "",
}: SnapCutPulseLogoProps) {
  const systemReduced = useReducedMotion();
  const reduceMotion =
    reducedMotion === "always" ? true : reducedMotion === "never" ? false : !!systemReduced;

  const [active, setActive] = React.useState(false);
  const [pulseKey, setPulseKey] = React.useState(0);

  const activate = React.useCallback(() => {
    if (!interactive) return;
    setActive(true);
    setPulseKey((k) => k + 1);
  }, [interactive]);
  const deactivate = React.useCallback(() => {
    if (!interactive) return;
    setActive(false);
  }, [interactive]);

  const staggerSec = staggerMs / 1000;
  const totalTravelSec = reduceMotion ? 0 : (nodeCount - 1) * staggerSec;

  const showNodes = size !== "sm";
  const showTrack = size === "lg";
  const trackWidth = (nodeCount - 1) * NODE_PITCH;

  const nodeVariants: Variants = React.useMemo(
    () => ({
      idle: { opacity: 0.28, scale: 1, transition: EXIT_TRANSITION },
      hover: (i: number) => ({
        opacity: 1,
        scale: 1.15,
        transition: reduceMotion ? { duration: 0 } : { ...BRAND_SPRING, delay: i * staggerSec },
      }),
    }),
    [reduceMotion, staggerSec]
  );

  const trackVariants: Variants = React.useMemo(
    () => ({
      idle: { scaleX: 0, opacity: 0, transition: EXIT_TRANSITION },
      hover: {
        scaleX: 1,
        opacity: 1,
        transition: reduceMotion ? { duration: 0 } : { duration: totalTravelSec, ease: "linear" },
      },
    }),
    [reduceMotion, totalTravelSec]
  );

  const cutLetterVariants: Variants = React.useMemo(
    () => ({
      idle: {
        y: 0,
        filter: "drop-shadow(0 0 0px rgba(255,66,0,0))",
        transition: EXIT_TRANSITION,
      },
      hover: (i: number) => ({
        y: LETTER_LIFT,
        filter: "drop-shadow(0 0 6px rgba(255,66,0,0.55))",
        transition: reduceMotion
          ? { duration: 0 }
          : { ...BRAND_SPRING, delay: totalTravelSec + i * LETTER_STAGGER_SEC },
      }),
    }),
    [reduceMotion, totalTravelSec]
  );

  return (
    <motion.div
      role="img"
      aria-label="SNAPCUT"
      tabIndex={interactive ? 0 : undefined}
      initial="idle"
      whileHover={interactive ? "hover" : undefined}
      whileFocus={interactive ? "hover" : undefined}
      onHoverStart={activate}
      onHoverEnd={deactivate}
      onFocus={activate}
      onBlur={deactivate}
      className={[
        "inline-flex select-none items-center rounded-xl outline-none",
        "transition-shadow duration-300",
        interactive ? "cursor-pointer hover:shadow-xs focus-visible:ring-1 focus-visible:ring-[#FF4200]/30" : "",
        className,
      ].join(" ")}
      style={{ gap: SIZE_MAP[size].gap, padding: "4px 6px" }}
    >
      {/* ── Node + track trail ───────────────────────────────────────── */}
      {showNodes && (
        <div
          className="relative shrink-0"
          style={{ width: trackWidth + NODE_DIAMETER, height: Math.max(NODE_DIAMETER + 8, 14) }}
          aria-hidden="true"
        >
          {showTrack && (
            <motion.div
              variants={trackVariants}
              style={{
                position: "absolute",
                top: "50%",
                left: NODE_DIAMETER / 2,
                width: trackWidth,
                height: 1.5,
                marginTop: -0.75,
                transformOrigin: "left center",
                background: ORANGE,
                borderRadius: 999,
                willChange: "transform, opacity",
              }}
            />
          )}

          {Array.from({ length: nodeCount }).map((_, i) => (
            <span
              key={i}
              className="absolute top-1/2"
              style={{
                left: i * NODE_PITCH,
                width: NODE_DIAMETER,
                height: NODE_DIAMETER,
                marginTop: -NODE_DIAMETER / 2,
              }}
            >
              {/* ambient idle breathing */}
              {!reduceMotion && (
                <motion.span
                  aria-hidden="true"
                  style={{ position: "absolute", inset: -3, borderRadius: "50%", background: ORANGE }}
                  animate={{ opacity: [0.05, 0.16, 0.05] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
                />
              )}

              {/* core dot */}
              <motion.span
                custom={i}
                variants={nodeVariants}
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  background: ORANGE,
                  willChange: "transform, opacity",
                }}
              />

              {/* one-shot pulse ring */}
              <AnimatePresence>
                {active && !reduceMotion && (
                  <motion.span
                    key={`ring-${i}-${pulseKey}`}
                    aria-hidden="true"
                    initial={{ scale: 1, opacity: 0.55 }}
                    animate={{ scale: RING_MAX_SCALE, opacity: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.15 } }}
                    transition={{ duration: RING_DURATION, ease: RING_EASE, delay: i * staggerSec }}
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: "50%",
                      border: `1.5px solid ${ORANGE}`,
                    }}
                  />
                )}
              </AnimatePresence>
            </span>
          ))}
        </div>
      )}

      {/* ── Wordmark ─────────────────────────────────────────────────── */}
      <span
        className="font-sans leading-none flex items-center"
        style={{ fontSize: SIZE_MAP[size].font, transform: "translateY(0.5px)" }}
      >
        <span
          className="text-[#2F353B] dark:text-white font-bold"
          style={{ letterSpacing: "-0.02em" }}
        >
          SNAP
        </span>
        <span
          className="relative inline-block font-extrabold"
          style={{ letterSpacing: "-0.04em", paddingLeft: "0.18em" }}
        >
          <span
            aria-hidden="true"
            className="absolute rounded-full"
            style={{ left: "-0.08em", bottom: "0.04em", width: "0.22em", height: "0.08em", background: ORANGE }}
          />
          {"CUT".split("").map((ch, i) => (
            <motion.span
              key={i}
              custom={i}
              variants={cutLetterVariants}
              className="inline-block"
              style={{ color: ORANGE, willChange: "transform, filter" }}
            >
              {ch}
            </motion.span>
          ))}
        </span>
      </span>

      {/* ── Badge ────────────────────────────────────────────────────── */}
      {showBadge && (
        <span className="font-mono rounded border border-[#FF4200]/30 bg-[#FF4200]/10 px-1.5 py-0.5 text-[0.625rem] font-bold leading-none tracking-tight text-[#FF4200] dark:bg-[#FF4200]/15">
          {badgeText}
        </span>
      )}
    </motion.div>
  );
}

export default SnapCutPulseLogo;
