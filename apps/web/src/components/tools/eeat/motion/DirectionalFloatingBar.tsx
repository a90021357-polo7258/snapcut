// @ts-nocheck
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowUp, Sparkles } from "lucide-react";

interface DirectionalFloatingBarProps {
  toolName?: string;
  badgeText?: string;
  actionText?: string;
  secondaryActionText?: string;
  onUploadClick?: () => void;
  onSecondaryClick?: () => void;
}

export function DirectionalFloatingBar({
  toolName = "250+ 온라인 미디어 도구",
  badgeText = "HTTPS · ~1H",
  actionText = "도구 즉시 검색",
  secondaryActionText,
  onUploadClick,
  onSecondaryClick,
}: DirectionalFloatingBarProps) {
  const [visible, setVisible] = useState(false);
  const [topOffset, setTopOffset] = useState(72);
  const [layoutBounds, setLayoutBounds] = useState<{ left: number; width: number } | null>(null);
  const [scrollPercent, setScrollPercent] = useState(0);
  const lastScrollYRef = useRef(0);
  const accumulatedUpRef = useRef(0);

  // 상단 TopNav 헤더 높이 및 메인 작업 영역의 실제 가로 영역(좌측 사이드바 유무에 따른 유동적 보정)을 실시간 추적
  useEffect(() => {
    const updatePosition = () => {
      // 1. 상단 오프셋 계산 (헤더 바닥면)
      const headerEl = document.querySelector("header");
      if (headerEl) {
        const rect = headerEl.getBoundingClientRect();
        setTopOffset(Math.round(rect.bottom + 12));
      }

      // 2. 가로 중앙 정렬 기준 영역 계산 (사이드바가 있을 경우 우측 메인 작업 영역의 left와 width 추적)
      const mainArea =
        document.querySelector("#main-app-canvas > .flex-1") ||
        document.querySelector("main .flex-1") ||
        document.querySelector("#main-content") ||
        document.querySelector("main");

      if (mainArea) {
        const rect = mainArea.getBoundingClientRect();
        if (rect.width > 0) {
          setLayoutBounds({
            left: Math.round(rect.left),
            width: Math.round(rect.width),
          });
          return;
        }
      }

      // 폴백: 전체 화면
      setLayoutBounds(null);
    };

    updatePosition();
    window.addEventListener("resize", updatePosition, { passive: true });

    const observer = new MutationObserver(updatePosition);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true });

    return () => {
      window.removeEventListener("resize", updatePosition);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const mainEl = document.getElementById("main-content");
    const target = mainEl || window;

    const handleScroll = () => {
      const currentScrollY = mainEl ? mainEl.scrollTop : window.scrollY;
      const scrollHeight = mainEl
        ? mainEl.scrollHeight - mainEl.clientHeight
        : document.documentElement.scrollHeight - window.innerHeight;

      const progress = scrollHeight > 0 ? Math.min(1, Math.max(0, currentScrollY / scrollHeight)) : 0;
      setScrollPercent(Math.round(progress * 100));

      const diff = currentScrollY - lastScrollYRef.current;

      // 최상단 근처(160px 이내)에서는 숨김
      if (currentScrollY < 160) {
        setVisible(false);
        accumulatedUpRef.current = 0;
        lastScrollYRef.current = currentScrollY;
        return;
      }

      // 아래로 스크롤 시 숨김
      if (diff > 8) {
        accumulatedUpRef.current = 0;
        setVisible(false);
      }
      // 위로 스크롤 감지 시 즉각 부드럽게 등장 (3px 이상 역방향 이동 감지)
      else if (diff < -1) {
        accumulatedUpRef.current += Math.abs(diff);
        if (accumulatedUpRef.current >= 3) {
          setVisible(true);
        }
      }

      lastScrollYRef.current = currentScrollY;
    };

    target.addEventListener("scroll", handleScroll, { passive: true });
    return () => target.removeEventListener("scroll", handleScroll);
  }, []);

  const handleAction = () => {
    if (onUploadClick) {
      onUploadClick();
      return;
    }
    const mainEl = document.getElementById("main-content");
    if (mainEl) {
      mainEl.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // 원형 SVG 프로그레스 계산 (r=9, circumference = 2 * PI * 9 ≈ 56.55)
  const radius = 9;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollPercent / 100) * circumference;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="directional-floating-bar"
          initial={{ y: -24, opacity: 0, scale: 0.96 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -20, opacity: 0, scale: 0.96 }}
          style={{
            top: `${topOffset}px`,
            left: layoutBounds ? `${layoutBounds.left}px` : "0px",
            width: layoutBounds ? `${layoutBounds.width}px` : "100%",
          }}
          transition={{
            type: "spring",
            stiffness: 420,
            damping: 28,
            mass: 0.6,
          }}
          className="fixed z-50 flex justify-center px-4 pointer-events-none transition-[left,width] duration-150"
        >
          <motion.div
            whileHover={{
              y: -2,
              boxShadow:
                "0 20px 48px -8px rgba(15, 23, 42, 0.18), 0 0 0 1px rgba(255, 66, 0, 0.25)",
            }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 500, damping: 24 }}
            className="pointer-events-auto relative flex items-center gap-3 sm:gap-4.5 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white/95 backdrop-blur-2xl border border-slate-200/90 shadow-[0_16px_40px_-10px_rgba(15,23,42,0.14),0_2px_8px_rgba(0,0,0,0.04)] ring-1 ring-black/[0.04] cursor-pointer select-none"
          >
            {/* 좌측: 실시간 가동 라이브 펄스 & 도구명 */}
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF4200] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF4200]" />
              </span>

              <span className="font-semibold text-xs sm:text-[13px] tracking-tight text-slate-800 whitespace-nowrap">
                {toolName}
              </span>

              <span className="px-2 py-0.5 rounded-full bg-orange-50 border border-orange-200/70 text-[10px] font-mono font-bold text-[#FF4200] whitespace-nowrap hidden sm:inline-block">
                {badgeText}
              </span>
            </div>

            {/* 정밀 마이크로 서큘러 게이지 (어색한 하단 빨간 줄을 완벽 대체하는 Awwwards급 원형 인디케이터) */}
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-slate-50 border border-slate-200/70 shrink-0">
              <div className="relative w-5 h-5 flex items-center justify-center">
                <svg className="w-5 h-5 -rotate-90" viewBox="0 0 24 24">
                  {/* 배경 트랙 */}
                  <circle
                    cx="12"
                    cy="12"
                    r={radius}
                    fill="none"
                    stroke="#e2e8f0"
                    strokeWidth="2.5"
                  />
                  {/* 반응형 오렌지 네온 프로그레스 스트로크 */}
                  <circle
                    cx="12"
                    cy="12"
                    r={radius}
                    fill="none"
                    stroke="#FF4200"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    style={{ transition: "stroke-dashoffset 0.12s ease-out" }}
                  />
                </svg>
                {/* 링 중심 미니 상승 화살표 */}
                <ArrowUp className="w-2.5 h-2.5 text-[#FF4200] absolute" />
              </div>
              <span className="font-mono text-[10px] font-extrabold text-slate-600 w-7 text-right">
                {scrollPercent}%
              </span>
            </div>

            <div className="h-4 w-px bg-slate-200/90 hidden sm:block shrink-0" />

            {/* 보조 액션 (선택적) */}
            {secondaryActionText && onSecondaryClick && (
              <motion.button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSecondaryClick();
                }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
              >
                <Sparkles className="w-3 h-3 text-[#FF4200]" />
                <span>{secondaryActionText}</span>
              </motion.button>
            )}

            {/* 메인 액션 버튼: 도구 즉시 검색 ↑ */}
            <motion.button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleAction();
              }}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 4px 14px rgba(255, 66, 0, 0.32)",
              }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-slate-900 hover:bg-[#FF4200] text-white text-xs font-bold transition-all duration-200 shadow-xs cursor-pointer group shrink-0"
            >
              <Search className="w-3.5 h-3.5 text-orange-400 group-hover:text-white transition-colors" />
              <span>{actionText}</span>
              <kbd className="hidden sm:inline-flex items-center text-[10px] font-mono text-slate-400 group-hover:text-white/80 transition-colors ml-0.5">
                ↑
              </kbd>
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default DirectionalFloatingBar;
