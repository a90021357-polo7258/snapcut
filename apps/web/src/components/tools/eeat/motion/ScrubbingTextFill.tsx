// @ts-nocheck
import React, { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ScrubbingTextFillProps {
  text: string;
  className?: string;
  highlightWords?: string[];
  highlightColor?: string;
  textColor?: [string, string];
  dark?: boolean;
  containerId?: string;
}

interface WordProps {
  children: string;
  progress: any;
  range: [number, number];
  isHighlight?: boolean;
  highlightColor?: string;
  textColor?: [string, string];
  dark?: boolean;
}

function Word({ children, progress, range, isHighlight, highlightColor, textColor, dark }: WordProps) {
  // 스크롤 전 0.18의 은은한 반투명에서 1.0의 완전한 불투명으로 선명하게 차오름
  const opacity = useTransform(progress, range, [0.18, 1]);
  
  const defaultColors: [string, string] = dark 
    ? ["rgba(255, 255, 255, 0.25)", "#FFFFFF"]
    : ["#94A3B8", "#0F172A"];
  const finalColors = textColor || defaultColors;

  const defaultHighlightColors: [string, string] = dark
    ? ["rgba(254, 229, 126, 0.3)", highlightColor || "#FFE57E"]
    : ["rgba(255, 64, 0, 0.3)", highlightColor || "#FF5500"];

  const color = useTransform(
    progress,
    range,
    isHighlight ? defaultHighlightColors : finalColors
  );

  return (
    <span className="relative inline-block mr-[0.28em] my-[0.08em] select-none">
      <motion.span
        style={{ opacity, color }}
        className={isHighlight ? "font-bold" : "font-medium"}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function ScrubbingTextFill({
  text,
  className = "",
  highlightWords = [],
  highlightColor,
  textColor,
  dark = false,
  containerId = "main-content",
}: ScrubbingTextFillProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const [scrollEl, setScrollEl] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const el = document.getElementById(containerId) || document.getElementById("main-content");
    if (el) {
      setScrollEl(el);
    }
  }, [containerId]);

  // 뷰포트 하단 88% 지점 진입부터 화면 중앙(48%) 도달 시점에 100% 차오름이 완료되도록 정밀 튜닝
  const { scrollYProgress } = useScroll({
    target: containerRef,
    container: scrollEl ? { current: scrollEl } : undefined,
    offset: ["start 0.88", "start 0.48"],
  });

  const words = text.split(/\s+/).filter(Boolean);
  const totalWords = words.length;

  return (
    <p
      ref={containerRef}
      className={`leading-relaxed ${dark ? "text-white" : "text-slate-800"} transition-colors ${className}`}
      style={{ wordBreak: "keep-all" }}
    >
      {words.map((word, i) => {
        // 진행률 80% 구간에서 마지막 단어까지 100% 차오름을 보장 (화면 중앙 도달 시 반투명 방지)
        const start = Math.max(0, (i / totalWords) * 0.8);
        const end = Math.min(1, start + 0.22);
        const cleanWord = word.replace(/[.,·—()]/g, "");
        const isHighlight = highlightWords.some((hw) => cleanWord.includes(hw));

        return (
          <Word
            key={`${word}-${i}`}
            progress={scrollYProgress}
            range={[start, end]}
            isHighlight={isHighlight}
            highlightColor={highlightColor}
            textColor={textColor}
            dark={dark}
          >
            {word}
          </Word>
        );
      })}
    </p>
  );
}

export default ScrubbingTextFill;
