import * as React from "react";
import { motion, type HTMLMotionProps, type Variants } from "framer-motion";

/**
 * ─────────────────────────────────────────────────────────────
 *  SNAP CUT — Awwwards SOTD Cinematic Cutout Logo
 *  React 19 + Framer Motion · 초정밀 인라인 기하학 벡터 엔진
 *
 *  [Cinematic Motion Engine Spec]
 *  · 분리 거리: 5.5px (x, y 각각 ±3.89px — 한눈에 즉각 인지되는 과감한 분리)
 *  · 3D 마이크로 틸트: 좌상단(-2.5°), 우하단(+2°), 심볼 전체(scale 1.06)
 *  · 네온 레이저 글로우: 절단선에 45° 오렌지 네온 코어 빔(drop-shadow 8px) 플래시
 *  · 듀얼 물리 스프링: 열릴 때(stiffness: 380, damping: 20), 안착 시(stiffness: 500, damping: 28)
 * ─────────────────────────────────────────────────────────────
 */

export const SNAP_TOKENS = {
  cut: "#FF4200", // The Cut — Vibrant Safety Orange
  cutGlow: "rgba(255, 66, 0, 0.75)",
  frame: "#2F353B", // The Frame — Obsidian Dark Slate
  frameDeep: "#0F172A", // Deep Obsidian
  canvas: "#FFFFFF", // Pure White
} as const;

/**
 * 시네마틱 듀얼 물리 스프링 엔진
 */
const OPEN_SPRING = {
  type: "spring",
  stiffness: 380,
  damping: 20,
  mass: 0.7,
} as const;

const CLOSE_SPRING = {
  type: "spring",
  stiffness: 480,
  damping: 28,
  mass: 0.9,
} as const;

// 45° 방향 5.5px 과감한 분리 → x, y 각각 ±3.889px
const SLICE = 5.5 / Math.SQRT2;

/**
 * 3.5px 광학 갭 빗변 분할
 */
const TL_CLIP = "M -20 -20 L 117.5 -20 L -20 117.5 Z";
const BR_CLIP = "M 122.5 -20 L 120 -20 L 120 120 L -20 120 L -20 122.5 Z";

/* ─────────────────────────────────────────────────────────────
   <SnapCutSymbol /> — 시네마틱 투명 체커보드 컷아웃 벡터 심볼
───────────────────────────────────────────────────────────── */
export interface SnapCutSymbolProps {
  size?: string | number;
  interactive?: boolean;
  className?: string;
  isParentHovered?: boolean;
}

export function SnapCutSymbol({
  size = 36,
  interactive = true,
  className = "",
  isParentHovered = false,
}: SnapCutSymbolProps) {
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const checkerId = `sc-checker-${uid}`;
  const tlId = `sc-tl-${uid}`;
  const brId = `sc-br-${uid}`;

  const [isSelfHovered, setIsSelfHovered] = React.useState(false);
  const activeHover = interactive && (isParentHovered || isSelfHovered);

  // 다형성 사이징 대응
  const isClassSize = typeof size === "string" && (size.includes("w-") || size.includes("h-"));
  const widthVal = isClassSize ? undefined : size;
  const heightVal = isClassSize ? undefined : size;
  const sizeClass = isClassSize ? size : "";

  return (
    <motion.span
      animate={{
        scale: activeHover ? 1.06 : 1,
      }}
      transition={activeHover ? OPEN_SPRING : CLOSE_SPRING}
      onHoverStart={() => interactive && setIsSelfHovered(true)}
      onHoverEnd={() => interactive && setIsSelfHovered(false)}
      className={`inline-flex shrink-0 select-none ${interactive ? "cursor-pointer" : ""} ${sizeClass} ${className}`.trim()}
      style={{ lineHeight: 0 }}
    >
      <svg
        viewBox="0 0 100 100"
        width={widthVal}
        height={heightVal}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="SNAP CUT symbol"
        className="w-full h-full drop-shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
        style={{ display: "block", overflow: "visible" }}
      >
        <defs>
          {/* 정밀 투명 누끼 체커보드 패턴 */}
          <pattern id={checkerId} width="14" height="14" patternUnits="userSpaceOnUse">
            <rect width="7" height="7" fill="#CBD5E1" className="fill-slate-300 dark:fill-slate-700" />
            <rect x="7" width="7" height="7" fill="#FFFFFF" className="fill-white dark:fill-slate-900" />
            <rect y="7" width="7" height="7" fill="#FFFFFF" className="fill-white dark:fill-slate-900" />
            <rect x="7" y="7" width="7" height="7" fill="#CBD5E1" className="fill-slate-300 dark:fill-slate-700" />
          </pattern>

          {/* 45도 클립패스 */}
          <clipPath id={tlId}>
            <path d={TL_CLIP} />
          </clipPath>
          <clipPath id={brId}>
            <path d={BR_CLIP} />
          </clipPath>
        </defs>

        {/* 0. 호버 시 절단 갭 사이로 뿜어져 나오는 45° 네온 레이저 가이드 빔 */}
        <motion.line
          x1="94"
          y1="6"
          x2="6"
          y2="94"
          stroke={SNAP_TOKENS.cut}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="6 4"
          animate={{
            opacity: activeHover ? 0.9 : 0,
            strokeWidth: activeHover ? 3.5 : 0,
          }}
          transition={{ duration: 0.2 }}
          style={{
            filter: "drop-shadow(0 0 8px #FF4200)",
          }}
        />

        {/* 1. 좌상단 조각: 화이트 캔버스 원본 블록 (호버 시 ↖ -3.89px 분리 + -2.5° 틸트) */}
        <motion.g
          clipPath={`url(#${tlId})`}
          animate={{
            x: activeHover ? -SLICE : 0,
            y: activeHover ? -SLICE : 0,
            rotate: activeHover ? -2.5 : 0,
          }}
          transition={activeHover ? OPEN_SPRING : CLOSE_SPRING}
          style={{ transformOrigin: "20px 20px", willChange: "transform" }}
        >
          {/* 화이트 벤토 블록 */}
          <rect
            x="10"
            y="10"
            width="80"
            height="80"
            rx="22"
            fill="#FFFFFF"
            className="fill-white dark:fill-slate-900 stroke-[#2F353B] dark:stroke-slate-200"
            strokeWidth="4"
          />
          {/* 절단면 오렌지 레이저 라인 (호버 시 네온 발광) */}
          <line
            x1="87.5"
            y1="10"
            x2="10"
            y2="87.5"
            stroke={SNAP_TOKENS.cut}
            strokeWidth={activeHover ? 5.5 : 4.5}
            strokeLinecap="round"
            style={{
              filter: activeHover
                ? "drop-shadow(0 0 6px #FF4200) drop-shadow(0 0 10px rgba(255,66,0,0.7))"
                : "none",
              transition: "stroke-width 0.2s, filter 0.2s",
            }}
          />
        </motion.g>

        {/* 2. 우하단 조각: 투명 체커보드 컷아웃 블록 (호버 시 ↘ +3.89px 분리 + +2° 틸트) */}
        <motion.g
          clipPath={`url(#${brId})`}
          animate={{
            x: activeHover ? SLICE : 0,
            y: activeHover ? SLICE : 0,
            rotate: activeHover ? 2 : 0,
          }}
          transition={activeHover ? OPEN_SPRING : CLOSE_SPRING}
          style={{ transformOrigin: "80px 80px", willChange: "transform" }}
        >
          {/* 투명 체커보드 벤토 블록 */}
          <rect
            x="10"
            y="10"
            width="80"
            height="80"
            rx="22"
            fill={`url(#${checkerId})`}
            className="stroke-[#2F353B] dark:stroke-slate-200"
            strokeWidth="4"
          />
          {/* 절단면 오렌지 레이저 라인 (호버 시 네온 발광) */}
          <line
            x1="90"
            y1="12.5"
            x2="12.5"
            y2="90"
            stroke={SNAP_TOKENS.cut}
            strokeWidth={activeHover ? 5.5 : 4.5}
            strokeLinecap="round"
            style={{
              filter: activeHover
                ? "drop-shadow(0 0 6px #FF4200) drop-shadow(0 0 10px rgba(255,66,0,0.7))"
                : "none",
              transition: "stroke-width 0.2s, filter 0.2s",
            }}
          />
        </motion.g>
      </svg>
    </motion.span>
  );
}

/* ─────────────────────────────────────────────────────────────
   <SnapCutLogo /> — 시네마틱 완성형 브랜드 로고 컴포넌트
───────────────────────────────────────────────────────────── */
export interface SnapCutLogoProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  showBadge?: boolean;
  badgeText?: string;
  symbolSize?: string | number;
  textSize?: string;
  interactive?: boolean;
}

export function SnapCutLogo({
  showBadge = true,
  badgeText = "v2.1",
  symbolSize = "w-7 h-7",
  textSize = "text-xl",
  interactive = true,
  className = "",
  ...rest
}: SnapCutLogoProps) {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <div
      className={`inline-flex select-none items-center gap-2.5 cursor-pointer ${className}`.trim()}
      onMouseEnter={() => interactive && setIsHovered(true)}
      onMouseLeave={() => interactive && setIsHovered(false)}
      {...rest}
    >
      {/* 1. 시네마틱 투명 누끼 컷아웃 심볼 */}
      <SnapCutSymbol
        size={symbolSize}
        interactive={interactive}
        isParentHovered={isHovered}
      />

      {/* 2. 동기화된 워드마크: SNAP + CUT */}
      <div className="flex items-center gap-1.5">
        <span
          className={`font-black ${textSize} tracking-tight font-sans leading-none flex items-center`}
          style={{ transform: "translateY(0.5px)" }}
        >
          <span className="text-[#2F353B] dark:text-white transition-colors duration-200">
            SNAP
          </span>
          <motion.span
            animate={{
              scale: isHovered ? 1.05 : 1,
            }}
            transition={{ duration: 0.2 }}
            className="text-[#FF4200] ml-1 transition-colors duration-200 inline-block"
            style={{
              filter: isHovered ? "drop-shadow(0 0 8px rgba(255, 66, 0, 0.4))" : "none",
            }}
          >
            CUT
          </motion.span>
        </span>

        {/* 3. Monospace Micro Chip — 버전 배지 */}
        {showBadge && (
          <motion.span
            animate={{
              borderColor: isHovered ? "rgba(255, 66, 0, 0.6)" : "rgba(255, 66, 0, 0.2)",
              backgroundColor: isHovered ? "rgba(255, 66, 0, 0.15)" : "rgba(255, 66, 0, 0.08)",
            }}
            transition={{ duration: 0.2 }}
            className="inline-flex items-center rounded-md border border-[#FF4200]/30
                       bg-[#FF4200]/10 px-1.5 py-0.5 font-mono text-[10px]
                       font-extrabold leading-none tracking-tight text-[#FF4200]"
            style={{ transform: "translateY(0.5px)" }}
          >
            {badgeText}
          </motion.span>
        )}
      </div>
    </div>
  );
}

export default SnapCutLogo;



