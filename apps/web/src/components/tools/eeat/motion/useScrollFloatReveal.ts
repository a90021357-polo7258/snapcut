// @ts-nocheck
import { useEffect, RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface RevealOptions {
  start?: string; // 기본값: "top 85%"
  yOffset?: number; // 기본값: 36px 아래에서 시작
  scale?: number; // 기본값: 0.97
  duration?: number; // 기본값: 0.85s
  stagger?: number; // 기본값: 0.12s
}

/**
 * useScrollFloatReveal
 * ---------------------------------------------------------------------------
 * Awwwards SOTD급 시네마틱 스크롤 솟아오름(Float-Up Reveal) 모션 하네스
 * - 스크롤이 내려올 때 각 모달/카드/컨테이너가 아래에서 위로 차오르는 모션
 * - main-content 스크롤러 100% 무결 바인딩
 * - Pre-Paint Zero-FOUC & onComplete 클린업으로 60fps 무결 사수
 * ---------------------------------------------------------------------------
 */
export function useScrollFloatReveal(
  containerRef: RefObject<HTMLElement | null>,
  targetRefs: RefObject<HTMLElement | null>[] | RefObject<HTMLElement | null>,
  options: RevealOptions = {}
) {
  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const scrollerEl = document.getElementById('main-content') || window;
      const targets = (Array.isArray(targetRefs) ? targetRefs : [targetRefs])
        .map(r => (r && 'current' in r ? r.current : r))
        .filter(Boolean);

      if (targets.length === 0) return;

      const {
        start = 'top 85%',
        yOffset = 36,
        scale = 0.97,
        duration = 0.85,
        stagger = 0.12,
      } = options;

      // Pre-Paint Zero-FOUC 초기 세팅 (아래로 내려두고 투명화)
      targets.forEach(el => {
        gsap.set(el, {
          y: yOffset,
          scale: scale,
          opacity: 0,
          transformOrigin: 'center top'
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          scroller: scrollerEl,
          start,
          toggleActions: 'play none none none',
        },
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          targets.forEach(el => {
            gsap.set(el, { clearProps: 'transform,opacity' });
          });
        }
      });

      tl.to(targets, {
        y: 0,
        scale: 1,
        opacity: 1,
        duration,
        stagger,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);
}

export default useScrollFloatReveal;
