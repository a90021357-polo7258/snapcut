// @ts-nocheck
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, ArrowRight, ShieldCheck, Zap, Compass } from "lucide-react";

interface ScrollDepthModalCTAProps {
  toolName?: string;
  depthThreshold?: number; // 기본값 0.15 (약 15%)
  minScrollPx?: number; // 최소 스크롤 픽셀 (기본값 240px)
  title?: string;
  description?: string;
  badgeText?: string;
  ctaText?: string;
  onCtaClick?: () => void;
}

export function ScrollDepthModalCTA({
  toolName = "AI 배경 제거",
  depthThreshold = 0.15,
  minScrollPx = 240,
  title,
  description,
  badgeText,
  ctaText,
  onCtaClick,
}: ScrollDepthModalCTAProps) {
  // ─── [UI 비교 테스트용 시각적 숨김 스위치: true = 숨김, false = 노출] ───
  // 기능과 로직은 100% 보존되며, 시각적으로만 렌더링되지 않도록 처리합니다.
  const IS_VISUALLY_HIDDEN = true;
  if (IS_VISUALLY_HIDDEN) {
    return null;
  }

  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [activeStage, setActiveStage] = useState(0); // 0: 상단, 1: 중단, 2: 하단

  useEffect(() => {
    const mainEl = document.getElementById("main-content");
    const target = mainEl || window;

    const handleScroll = () => {
      if (dismissed) return;

      const scrollTop = mainEl ? mainEl.scrollTop : window.scrollY;
      const scrollHeight = mainEl
        ? mainEl.scrollHeight - mainEl.clientHeight
        : document.documentElement.scrollHeight - window.innerHeight;

      const progress = scrollHeight > 0 ? Math.min(1, Math.max(0, scrollTop / scrollHeight)) : 0;
      const percent = Math.round(progress * 100);
      setScrollPercent(percent);

      // 스크롤 구간별 모태 단계 결정 (0: 0~38%, 1: 38~72%, 2: 72~100%)
      if (percent < 38) {
        setActiveStage(0);
      } else if (percent < 72) {
        setActiveStage(1);
      } else {
        setActiveStage(2);
      }

      // 스크롤이 minScrollPx 이상 내려갔거나 뎁스 임계치 도달 시 모달 솟아오름
      if (scrollTop >= minScrollPx || progress >= depthThreshold) {
        if (!visible) setVisible(true);
      } else if (scrollTop < 100) {
        // 최상단 근처로 돌아오면 부드럽게 숨김
        if (visible) setVisible(false);
      }
    };

    target.addEventListener("scroll", handleScroll, { passive: true });
    // 초기 로드 시 스크롤 위치 검사
    handleScroll();

    return () => target.removeEventListener("scroll", handleScroll);
  }, [depthThreshold, minScrollPx, visible, dismissed]);

  const handleDismiss = () => {
    setVisible(false);
    setDismissed(true);
  };

  const handleCta = () => {
    if (onCtaClick) {
      onCtaClick();
      return;
    }
    const mainEl = document.getElementById("main-content");
    if (mainEl) {
      mainEl.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // 스크롤 구간별 적응형 다이내믹 카피 세트
  const stageCopies = [
    {
      badge: badgeText || "254+ FREE TOOLS",
      title: title || `고화질 ${toolName}`,
      desc: description || "HTTPS 암호화 전송 · 약 1시간 후 순차 자동 삭제.",
      cta: ctaText || "지금 시작하기",
    },
    {
      badge: "HTTPS 암호화 보안",
      title: "HTTPS 전송 및 자동 삭제",
      desc: "서버 처리 파일은 약 1시간 보관 후 순차적으로 자동 삭제됩니다.",
      cta: "보안 기능 보기",
    },
    {
      badge: "무료 플랜 · 상업용",
      title: "워터마크 없는 원본 렌더링",
      desc: "쇼핑몰, 썸네일 등 횟수 제한 없이 자유롭게 활용하세요.",
      cta: "전체 도구 보기",
    },
  ];

  const currentCopy = stageCopies[activeStage] || stageCopies[0];

  return (
    <AnimatePresence>
      {visible && !dismissed && (
        <motion.div
          key="scroll-depth-modal-cta"
          initial={{ x: 60, opacity: 0, scale: 0.94 }}
          animate={{ x: 0, opacity: 1, scale: 1 }}
          exit={{ x: 60, opacity: 0, scale: 0.94 }}
          transition={{
            type: "spring",
            stiffness: 380,
            damping: 30,
            mass: 0.7,
          }}
          className="fixed bottom-6 right-2 sm:right-3.5 z-35 w-[calc(100%-1.25rem)] sm:w-[218px] pointer-events-auto cursor-pointer"
        >
          <div className="relative p-3.5 rounded-2xl bg-white/95 backdrop-blur-2xl border border-slate-200/90 shadow-[0_16px_36px_-6px_rgba(0,0,0,0.14),0_2px_6px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_44px_-6px_rgba(255,85,0,0.24)] hover:border-orange-300/90 transition-all duration-300 overflow-hidden group/modal">
            {/* 1. 실시간 스크롤 프로그레스 네온 바 */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-slate-100 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-orange-400 via-[#FF4200] to-[#FF5000]"
                style={{ width: `${scrollPercent}%` }}
                transition={{ ease: "easeOut", duration: 0.1 }}
              />
            </div>

            {/* Ambient Background Accent */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-orange-400/15 via-[#FF4200]/5 to-transparent rounded-full blur-lg pointer-events-none group-hover/modal:scale-125 transition-transform duration-500" />

            {/* Header & Close Button */}
            <div className="flex items-center justify-between gap-1 mb-2 pt-0.5">
              <div className="flex items-center gap-1">
                <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 border border-orange-200/70 text-[#FF4200]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF4200] animate-pulse" />
                  <span className="font-mono text-[9px] font-bold tracking-tight uppercase">
                    {currentCopy.badge}
                  </span>
                </div>

                {/* 실시간 스크롤 깊이 퍼센트 인디케이터 */}
                <div className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200/60 font-mono text-[9px] font-semibold">
                  <Compass className="w-2.5 h-2.5 text-orange-500 animate-spin" style={{ animationDuration: "10s" }} />
                  <span>{scrollPercent}%</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleDismiss}
                aria-label="닫기"
                className="w-5 h-5 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Content Body: 스크롤 구간에 따라 부드럽게 전환 */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`stage-${activeStage}`}
                initial={{ opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -3 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="space-y-1 mb-3"
              >
                <h4 className="text-[12px] font-black text-slate-900 tracking-tight leading-snug group-hover/modal:text-[#FF4200] transition-colors line-clamp-2">
                  {currentCopy.title}
                </h4>
                <p className="text-[10.5px] text-slate-500 leading-tight line-clamp-2 font-normal">
                  {currentCopy.desc}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* CTA Button */}
            <motion.button
              type="button"
              onClick={handleCta}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-gradient-to-r from-slate-900 via-slate-800 to-black hover:from-[#FF4200] hover:to-[#FF5000] text-white text-[11px] font-extrabold shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer group/btn"
            >
              <span>{currentCopy.cta}</span>
              <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
            </motion.button>

            {/* Footer Trust Proof */}
            <div className="flex items-center justify-between mt-2 text-[9px] text-slate-400 font-medium">
              <div className="flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-500" />
                <span>무료 플랜 지원</span>
              </div>
              <span className="font-mono text-[8px] px-1 py-0.2 rounded-xs bg-slate-100 text-slate-500 font-semibold">HTTPS</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ScrollDepthModalCTA;
