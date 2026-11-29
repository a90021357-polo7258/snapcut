// @ts-nocheck
import React from "react";
import { motion } from "framer-motion";

interface StaggeredMaskHeadlineProps {
  titlePrefix?: string;
  highlight?: string;
  titleSuffix?: string;
  className?: string;
  highlightColor?: string;
}

export function StaggeredMaskHeadline({
  titlePrefix = "",
  highlight = "",
  titleSuffix = "",
  className = "",
  highlightColor = "#FF4200",
}: StaggeredMaskHeadlineProps) {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.045,
        delayChildren: 0.05,
      },
    },
  };

  const wordVariants = {
    hidden: {
      y: "125%",
      opacity: 0,
      rotateX: -20,
    },
    visible: {
      y: "0%",
      opacity: 1,
      rotateX: 0,
      transition: {
        type: "spring",
        stiffness: 280,
        damping: 26,
        mass: 0.85,
      },
    },
  };

  const renderWords = (phrase: string, isHighlight = false) => {
    if (!phrase) return null;
    const words = phrase.split(/\s+/).filter(Boolean);
    return words.map((word, idx) => (
      <span
        key={`${word}-${idx}`}
        className="inline-block overflow-hidden pb-[0.12em] mr-[0.25em] align-top"
      >
        <motion.span
          variants={wordVariants}
          className="inline-block origin-bottom will-change-transform"
          style={isHighlight ? { color: highlightColor } : undefined}
        >
          {word}
        </motion.span>
      </span>
    ));
  };

  return (
    <motion.h3
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      className={`font-black tracking-tight leading-[1.22] select-none ${className}`}
      style={{
        perspective: 1000,
        fontFamily: '"Bricolage Grotesque", "Pretendard Variable", sans-serif',
      }}
    >
      {renderWords(titlePrefix, false)}
      {renderWords(highlight, true)}
      {renderWords(titleSuffix, false)}
    </motion.h3>
  );
}

export default StaggeredMaskHeadline;
