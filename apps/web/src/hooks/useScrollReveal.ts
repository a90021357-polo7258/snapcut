import { useEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export interface UseScrollRevealOptions {
  animateSelector?: string;
  parallaxSelector?: string;
  y?: number;
  stagger?: number;
  duration?: number;
  start?: string;
}

/**
 * useScrollReveal — Kajabi 오리지널 GSAP ScrollTrigger 스크롤 진입 모션 훅
 * (test-nexus-ui/src/sandbox/www_kajabi_com/useScrollReveal.js 1:1 이식)
 */
export function useScrollReveal<T extends HTMLElement = HTMLElement>({
  animateSelector = '[data-animate]',
  parallaxSelector = '[data-parallax]',
  y = 48,
  stagger = 0.12,
  duration = 0.9,
  start = 'top 85%',
}: UseScrollRevealOptions = {}): RefObject<T | null> {
  const sectionRef = useRef<T>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const scroller = document.getElementById('main-content') || window;

      // 1. 헤드라인, 서브텍스트, CTA 스태거 페이드업 (Kajabi power2.out)
      const animateEls = sectionRef.current?.querySelectorAll(animateSelector);
      if (animateEls && animateEls.length > 0) {
        gsap.from(animateEls, {
          y,
          opacity: 0,
          duration,
          stagger,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            scroller,
            start,
            toggleActions: 'play none none none',
          },
        });
      }

      // 2. 패럴랙스 (이미지, 대시보드, 박스 등)
      const parallaxEls = sectionRef.current?.querySelectorAll(parallaxSelector);
      if (parallaxEls && parallaxEls.length > 0) {
        gsap.from(parallaxEls, {
          y: 60,
          opacity: 0,
          scale: 0.96,
          duration: 1.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            scroller,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [animateSelector, parallaxSelector, y, stagger, duration, start]);

  return sectionRef;
}

export function handleImageLoad() {
  ScrollTrigger.refresh();
}

export default useScrollReveal;
