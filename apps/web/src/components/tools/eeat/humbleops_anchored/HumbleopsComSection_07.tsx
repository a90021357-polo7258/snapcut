// @ts-nocheck
// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [humbleops_anchored/HumbleopsComSection_07.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: DO NOT MODIFY SKELETON MANUALLY
// Injected by: nexus_lego_composer guard_backfill | Timestamp: 2026-09-16T08:46:11.166499
// ============================================================================
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './humbleops_com.scoped.css';
import { getCustomI18n } from '@/lib/custom-i18n';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * HumbleopsComSection_07
 * ID:  | Class: ['framer-9brq79']
 * Natural 60FPS Flow with Behavioral Ingestion
 */
export function HumbleopsComSection_07({ locale = 'ko' }: { locale?: string }) {
  const arch = getCustomI18n(locale).architectureTable;
  const sectionRef = useRef(null);
  const tableHeaderRef = useRef(null);
  const tableCardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const scrollerEl = document.getElementById('main-content') || window;

      // Pre-Paint Zero-FOUC
      if (tableHeaderRef.current) {
        gsap.set(tableHeaderRef.current, { y: 30, opacity: 0 });
      }
      if (tableCardRef.current) {
        gsap.set(tableCardRef.current, { y: 28, opacity: 0 });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          scroller: scrollerEl,
          start: 'top 82%',
          toggleActions: 'play none none none'
        },
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          // 96.0px 황금비 간격 100% 무결 사수
          if (tableHeaderRef.current && tableCardRef.current) {
            gsap.set([tableHeaderRef.current, tableCardRef.current], {
              clearProps: 'transform,opacity'
            });
          }
        }
      });

      // 1. 대주제 & 소주제 헤더 솟아오름
      if (tableHeaderRef.current) {
        tl.to(tableHeaderRef.current, {
          y: 0,
          opacity: 1,
          duration: 0.8
        });
      }

      // 2. 5-Way 비교표 모달 카드 안착
      if (tableCardRef.current) {
        tl.to(
          tableCardRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.8
          },
          "-=0.5"
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);


  return (
    <div ref={sectionRef} className="w-full relative" data-module-id="humbleopscomsection_07">
      <style>{`
        /* 0. 대주제 & 소주제 완벽 중앙 정렬 및 타이포그래피 스케일 */
        [data-module-id="humbleopscomsection_07"] .framer-mginzw {
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          justify-content: center !important;
          text-align: center !important;
          width: 100% !important;
          max-width: 960px !important;
          margin: 0 auto 36px auto !important;
        }
        [data-module-id="humbleopscomsection_07"] .framer-bpols1-container {
          display: flex !important;
          justify-content: center !important;
          width: 100% !important;
          margin-bottom: 20px !important;
        }
        [data-module-id="humbleopscomsection_07"] .framer-ASDK4 {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          padding: 6px 18px !important;
          background: rgba(255, 66, 0, 0.08) !important;
          border: 1px solid rgba(255, 66, 0, 0.22) !important;
          border-radius: 9999px !important;
        }
        [data-module-id="humbleopscomsection_07"] .framer-ASDK4 p {
          color: #FF4200 !important;
          font-size: 13px !important;
          font-weight: 700 !important;
          letter-spacing: 0.05em !important;
          text-transform: uppercase !important;
          margin: 0 !important;
        }
        [data-module-id="humbleopscomsection_07"] .framer-wj91m4 {
          width: 100% !important;
          margin-bottom: 16px !important;
        }
        [data-module-id="humbleopscomsection_07"] .framer-wj91m4 h3 {
          font-size: 38px !important;
          font-weight: 800 !important;
          line-height: 1.3 !important;
          letter-spacing: -0.025em !important;
          color: #0f172a !important;
          text-align: center !important;
          word-break: keep-all !important;
          margin: 0 !important;
        }
        [data-module-id="humbleopscomsection_07"] .framer-tnu6tz {
          width: 100% !important;
          border: none !important;
        }
        [data-module-id="humbleopscomsection_07"] .framer-nya7e3 p {
          font-size: 16.5px !important;
          font-weight: 500 !important;
          line-height: 1.65 !important;
          color: #64748b !important;
          text-align: center !important;
          max-width: 720px !important;
          margin: 0 auto !important;
          word-break: keep-all !important;
        }

        /* 1. 전체 테이블 래퍼 하이엔드 그림자 & 완벽 중앙 정렬 (1200px 일치) */
        [data-module-id="humbleopscomsection_07"] .framer-9brq79 {
          width: 100% !important;
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          justify-content: center !important;
        }
        [data-module-id="humbleopscomsection_07"] .framer-1gvmmou {
          width: 100% !important;
          max-width: 1200px !important;
          margin: 0 auto !important;
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          justify-content: center !important;
          padding: 0 !important;
        }
        [data-module-id="humbleopscomsection_07"] .framer-4oszmf-container {
          width: 100% !important;
          max-width: 1200px !important;
          margin: 0 auto !important;
          display: flex !important;
          justify-content: center !important;
        }
        [data-module-id="humbleopscomsection_07"] .framer-kO5H9 {
          width: 100% !important;
          max-width: 1200px !important;
          margin: 0 auto !important;
          padding: 0 !important;
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          justify-content: center !important;
        }
        [data-module-id="humbleopscomsection_07"] .framer-1f1pdmq {
          width: 100% !important;
          max-width: 1200px !important;
          margin: 0 auto !important;
          padding: 0 !important;
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          justify-content: center !important;
          overflow: visible !important;
        }
        [data-module-id="humbleopscomsection_07"] .framer-nffz6h {
          background: #ffffff !important;
          border-top: 1px solid rgba(0, 0, 0, 0.08) !important;
          border-left: 1px solid rgba(0, 0, 0, 0.08) !important;
          border-right: 1px solid rgba(0, 0, 0, 0.08) !important;
          border-bottom: 1px solid rgba(0, 0, 0, 0.06) !important;
          border-radius: 20px 20px 0 0 !important;
          overflow: visible !important;
          position: relative !important;
          z-index: 5 !important;
          box-sizing: border-box !important;
          width: 100% !important;
          max-width: 1200px !important;
          margin: 0 auto !important;
          display: flex !important;
          flex-direction: row !important;
          align-items: stretch !important;
        }
        [data-module-id="humbleopscomsection_07"] .framer-wpiddf {
          background: #ffffff !important;
          border-left: 1px solid rgba(0, 0, 0, 0.08) !important;
          border-right: 1px solid rgba(0, 0, 0, 0.08) !important;
          border-bottom: 1px solid rgba(0, 0, 0, 0.08) !important;
          border-radius: 0 0 20px 20px !important;
          box-shadow: 0 20px 45px -15px rgba(0, 0, 0, 0.07) !important;
          overflow: visible !important;
          position: relative !important;
          z-index: 5 !important;
          box-sizing: border-box !important;
          width: 100% !important;
          max-width: 1200px !important;
          margin: 0 auto !important;
          display: flex !important;
          flex-direction: row !important;
          align-items: stretch !important;
        }

        /* 2. 테이블 5개 열 너비 1:1 완벽 동기화 (칼럼 어긋남 영구 차단, 합계 1200px 일치) */
        /* 1열: 비교 기준 라벨 (고정 200px) */
        [data-module-id="humbleopscomsection_07"] .framer-1kicgp,
        [data-module-id="humbleopscomsection_07"] .framer-y92ewj {
          flex: 0 0 200px !important;
          width: 200px !important;
          max-width: 200px !important;
          min-width: 200px !important;
          box-sizing: border-box !important;
        }

        /* 2, 3, 4, 5열: 250px 균등 고정 (250px * 4 + 200px = 1200px 정합) */
        [data-module-id="humbleopscomsection_07"] .framer-tl9qq5,
        [data-module-id="humbleopscomsection_07"] .framer-kv5xjh,
        [data-module-id="humbleopscomsection_07"] .framer-rrjnzw,
        [data-module-id="humbleopscomsection_07"] .framer-cmqgqp,
        [data-module-id="humbleopscomsection_07"] .framer-fw7k7c,
        [data-module-id="humbleopscomsection_07"] .framer-wlkyab,
        [data-module-id="humbleopscomsection_07"] .framer-cikklq,
        [data-module-id="humbleopscomsection_07"] .framer-f9cse6 {
          flex: 1 1 250px !important;
          width: 250px !important;
          max-width: 250px !important;
          min-width: 200px !important;
          box-sizing: border-box !important;
        }

        /* 3. 오렌지 시그니처 림 카드 (화이트 베이스 + 2px 오렌지 정밀 테두리 + 플랫 타이포) */
        [data-module-id="humbleopscomsection_07"] .framer-tl9qq5::after,
        [data-module-id="humbleopscomsection_07"] .framer-kv5xjh::after {
          display: none !important;
        }
        [data-module-id="humbleopscomsection_07"] .framer-tl9qq5 {
          background: #ffffff !important;
          border-top: 2px solid #FF4200 !important;
          border-left: 2px solid #FF4200 !important;
          border-right: 2px solid #FF4200 !important;
          border-bottom: 1px solid rgba(255, 66, 0, 0.12) !important;
          border-top-left-radius: 20px !important;
          border-top-right-radius: 20px !important;
          border-bottom-left-radius: 0px !important;
          border-bottom-right-radius: 0px !important;
          box-shadow: 0 -8px 24px -4px rgba(255, 66, 0, 0.10),
                      -4px 0 16px -4px rgba(255, 66, 0, 0.05),
                      4px 0 16px -4px rgba(255, 66, 0, 0.05) !important;
          margin-top: -12px !important;
          padding-top: 28px !important;
          padding-bottom: 16px !important;
          margin-bottom: 0px !important;
          position: relative !important;
          z-index: 30 !important;
          text-shadow: none !important;
        }
        [data-module-id="humbleopscomsection_07"] .framer-tl9qq5 .framer-d7xq3p span {
          font-size: 14px !important;
          letter-spacing: 0.05em !important;
          white-space: nowrap !important;
          font-weight: 800 !important;
          color: #FF4200 !important;
          text-shadow: none !important;
        }
        [data-module-id="humbleopscomsection_07"] .framer-kv5xjh {
          background: #ffffff !important;
          border-left: 2px solid #FF4200 !important;
          border-right: 2px solid #FF4200 !important;
          border-bottom: 2px solid #FF4200 !important;
          border-top: none !important;
          border-top-left-radius: 0px !important;
          border-top-right-radius: 0px !important;
          border-bottom-left-radius: 20px !important;
          border-bottom-right-radius: 20px !important;
          box-shadow: 0 18px 36px -8px rgba(255, 66, 0, 0.12),
                      0 10px 24px -6px rgba(15, 23, 42, 0.04),
                      -4px 0 16px -4px rgba(255, 66, 0, 0.05),
                      4px 0 16px -4px rgba(255, 66, 0, 0.05) !important;
          margin-top: 0px !important;
          position: relative !important;
          z-index: 25 !important;
          text-shadow: none !important;
        }
        [data-module-id="humbleopscomsection_07"] .framer-kv5xjh > div {
          border-bottom: 1px solid rgba(255, 66, 0, 0.10) !important;
          height: 67px !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          padding: 0 16px !important;
          text-align: center !important;
          background: transparent !important;
          box-sizing: border-box !important;
        }
        [data-module-id="humbleopscomsection_07"] .framer-kv5xjh > div:last-child {
          border-bottom: none !important;
          border-bottom-left-radius: 18px !important;
          border-bottom-right-radius: 18px !important;
          background: #FFF7F4 !important;
        }

        /* 4. 1열(라벨 열) 스타일 및 가로 구분선 */
        [data-module-id="humbleopscomsection_07"] .framer-y92ewj {
          background-color: #f8fafc !important;
          border-right: 1px solid rgba(0, 0, 0, 0.08) !important;
          border-bottom-left-radius: 20px !important;
        }
        [data-module-id="humbleopscomsection_07"] .framer-y92ewj > div {
          border-bottom: 1px solid rgba(0, 0, 0, 0.06) !important;
          height: 67px !important;
          display: flex !important;
          align-items: center !important;
          padding: 0 0 0 24px !important;
          background: transparent !important;
          box-sizing: border-box !important;
        }
        [data-module-id="humbleopscomsection_07"] .framer-y92ewj > div:last-child {
          border-bottom: none !important;
          border-bottom-left-radius: 20px !important;
        }
        [data-module-id="humbleopscomsection_07"] .framer-y92ewj h6 {
          font-weight: 700 !important;
          color: #1e293b !important;
          font-size: 13.5px !important;
          letter-spacing: -0.01em !important;
        }

        /* 5. 3, 4, 5열 가로 구분선 및 정렬 */
        [data-module-id="humbleopscomsection_07"] .framer-cmqgqp > div,
        [data-module-id="humbleopscomsection_07"] .framer-wlkyab > div,
        [data-module-id="humbleopscomsection_07"] .framer-f9cse6 > div {
          border-bottom: 1px solid rgba(0, 0, 0, 0.06) !important;
          border-right: 1px solid rgba(0, 0, 0, 0.04) !important;
          height: 67px !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          padding: 0 16px !important;
          text-align: center !important;
          background-color: #ffffff !important;
          box-sizing: border-box !important;
        }
        [data-module-id="humbleopscomsection_07"] .framer-cmqgqp > div:last-child,
        [data-module-id="humbleopscomsection_07"] .framer-wlkyab > div:last-child,
        [data-module-id="humbleopscomsection_07"] .framer-f9cse6 > div:last-child {
          border-bottom: none !important;
        }
        [data-module-id="humbleopscomsection_07"] .framer-f9cse6 > div:last-child {
          border-bottom: none !important;
          border-bottom-right-radius: 20px !important;
        }
        [data-module-id="humbleopscomsection_07"] .framer-f9cse6 {
          border-bottom-right-radius: 20px !important;
        }

        /* 마지막 9행 높이 여유 확장 (8pt grid 규격: 76px) */
        [data-module-id="humbleopscomsection_07"] .framer-kv5xjh > div:last-child,
        [data-module-id="humbleopscomsection_07"] .framer-y92ewj > div:last-child,
        [data-module-id="humbleopscomsection_07"] .framer-cmqgqp > div:last-child,
        [data-module-id="humbleopscomsection_07"] .framer-wlkyab > div:last-child,
        [data-module-id="humbleopscomsection_07"] .framer-f9cse6 > div:last-child {
          height: 76px !important;
        }

        /* 6. 3, 4, 5열 텍스트 위아래 줄바꿈 및 띄어쓰기 완전 분리 */
        [data-module-id="humbleopscomsection_07"] .framer-cmqgqp p,
        [data-module-id="humbleopscomsection_07"] .framer-wlkyab p,
        [data-module-id="humbleopscomsection_07"] .framer-f9cse6 p {
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 4px !important;
          text-align: center !important;
          width: 100% !important;
          margin: 0 !important;
        }
        [data-module-id="humbleopscomsection_07"] .framer-cmqgqp p > span,
        [data-module-id="humbleopscomsection_07"] .framer-wlkyab p > span,
        [data-module-id="humbleopscomsection_07"] .framer-f9cse6 p > span {
          display: block !important;
          width: 100% !important;
          text-align: center !important;
        }
        [data-module-id="humbleopscomsection_07"] .framer-cmqgqp p > span:first-child,
        [data-module-id="humbleopscomsection_07"] .framer-wlkyab p > span:first-child,
        [data-module-id="humbleopscomsection_07"] .framer-f9cse6 p > span:first-child {
          font-size: 13.5px !important;
          font-weight: 600 !important;
          line-height: 1.25 !important;
          color: #1e293b !important;
        }
        [data-module-id="humbleopscomsection_07"] .framer-cmqgqp p > span:last-child,
        [data-module-id="humbleopscomsection_07"] .framer-wlkyab p > span:last-child,
        [data-module-id="humbleopscomsection_07"] .framer-f9cse6 p > span:last-child {
          font-size: 11.5px !important;
          font-weight: 400 !important;
          line-height: 1.25 !important;
        }
      `}</style>
      <section className="framer-9brq79 w-full flex flex-col items-center justify-center" data-framer-name="Why Humble Beats Alternatives">
      <div className="framer-1gvmmou w-full max-w-[1200px] mx-auto flex flex-col items-center justify-center" data-border="true" data-framer-name="Content">
        <div className="ssr-variant hidden-db56t6 hidden-1gg0wjx w-full flex justify-center">
          <div className="framer-1qedyly-container w-full max-w-[1200px] mx-auto flex justify-center">
            <div className="framer-TIZN7 framer-aMgYy framer-0uCAw framer-4eGvY framer-ukep10 framer-v-ukep10 w-full flex justify-center" data-framer-name="Full" style={{ width: '100%', opacity: '1' }}>
              <div 
                ref={tableHeaderRef}
                className="framer-mginzw will-change-[transform,opacity]" 
                data-framer-name="Content" 
                style={{ opacity: '1' }}
              >
                <div className="framer-bpols1-container" style={{ willChange: 'transform', opacity: '1', transform: 'none' }}>
                  <div className="framer-ASDK4 framer-1gjqytf framer-v-1gjqytf" data-framer-name="Pill" data-highlight="true" tabIndex="0">
                    <div className="framer-fw3pik" data-framer-name="Your Workflow, Not Ours." data-framer-component-type="RichTextContainer" style={{ opacity: '1', transform: 'none' }}>
                      <p className="framer-text">{arch.pill}</p>
                    </div>
                  </div>
                </div>
                <div className="framer-wj91m4" data-framer-name="Comparison Header" data-framer-component-type="RichTextContainer" style={{ transform: 'none', opacity: '1' }}>
                  <h3 className="framer-text">
                    <span>{arch.titlePrefix}</span>{" "}
                    <span style={{ color: '#FF4200' }}>{arch.titleHighlight}</span>{" "}
                    <span>{arch.titleSuffix}</span>
                  </h3>
                </div>
                <div className="framer-tnu6tz" data-border="true" data-framer-name="Body" style={{ willChange: 'transform', opacity: '1', transform: 'none' }}>
                  <div className="framer-nya7e3" data-framer-name="Comparison Subtitle" data-framer-component-type="RichTextContainer" style={{ transform: 'none', opacity: '1' }}>
                    <p className="framer-text whitespace-pre-line">
                      {arch.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="ssr-variant hidden-db56t6 hidden-1gg0wjx w-full flex justify-center">
          <div className="framer-4oszmf-container w-full max-w-[1200px] mx-auto flex justify-center">
            <div className="framer-kO5H9 framer-kDMBE framer-HnL4P framer-14vazmo framer-v-14vazmo" data-framer-name="Desktop" style={{ width: '100%', maxWidth: '1200px', margin: '0 auto', opacity: '1' }}>
              <div 
                ref={tableCardRef}
                className="framer-1f1pdmq will-change-[transform,opacity] origin-top" 
                data-framer-name="Table" 
                style={{ opacity: '1', width: '100%', maxWidth: '1200px', margin: '0 auto' }}
              >
                <div className="framer-nffz6h" data-framer-name="Header" style={{ backdropFilter: 'blur(24px)', borderRadius: '24px 24px 0 0', opacity: '1', display: 'flex', flexDirection: 'row', alignItems: 'stretch', width: '100%', maxWidth: '1200px', margin: '0 auto', borderBottom: '1px solid rgba(0,0,0,0.1)' }}>
                  <div className="framer-1kicgp" data-framer-name="Cell" style={{ opacity: '1', flex: '0 0 200px', width: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
                    <div className="flex items-center justify-center h-full">
                      <span className="font-mono text-xs font-bold uppercase tracking-widest text-black/50">{arch.colHeaders.criteria}</span>
                    </div>
                  </div>
                  <div className="framer-tl9qq5" data-border="true" data-framer-name="Cell" style={{ '--border-bottom-width': '0px', '--border-color': '#FF4200', '--border-left-width': '2px', '--border-right-width': '2px', '--border-style': 'solid', '--border-top-width': '2px', background: '#ffffff', borderTopLeftRadius: '20px', borderTopRightRadius: '20px', opacity: '1', flex: '1 1 250px', width: '250px', maxWidth: '250px', minWidth: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
                    <div className="framer-d7xq3p flex items-center justify-center gap-1.5" style={{ opacity: '1' }}>
                      <span className="w-2 h-2 rounded-full bg-[#FF4200] animate-pulse" />
                      <span className="font-mono text-[14px] font-black uppercase tracking-wider text-[#FF4200]">{arch.colHeaders.snapcut}</span>
                    </div>
                  </div>
                  <div className="framer-rrjnzw" data-framer-name="Cell" style={{ opacity: '1', flex: '1 1 250px', width: '250px', maxWidth: '250px', minWidth: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px 8px' }}>
                    <div className="framer-1vw9r2e" data-framer-name="Text" data-framer-component-type="RichTextContainer" style={{ '--framer-paragraph-spacing': '0px', transform: 'none', opacity: '1' }}>
                      <h6 className="framer-text whitespace-pre-line" style={{ fontSize: "14px", fontWeight: "600", textAlign: "center" }}>{arch.colHeaders.cloudApi}</h6>
                    </div>
                  </div>
                  <div className="framer-fw7k7c" data-framer-name="Cell" style={{ opacity: '1', flex: '1 1 250px', width: '250px', maxWidth: '250px', minWidth: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px 8px' }}>
                    <div className="framer-1fnsasb" data-framer-name="Text" data-framer-component-type="RichTextContainer" style={{ '--framer-paragraph-spacing': '0px', transform: 'none', opacity: '1' }}>
                      <h6 className="framer-text whitespace-pre-line" style={{ fontSize: "14px", fontWeight: "600", textAlign: "center" }}>{arch.colHeaders.opensource}</h6>
                    </div>
                  </div>
                  <div className="framer-cikklq" data-framer-name="Cell" style={{ opacity: '1', flex: '1 1 250px', width: '250px', maxWidth: '250px', minWidth: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px 8px' }}>
                    <div className="framer-jdbqex" data-framer-name="Text" data-framer-component-type="RichTextContainer" style={{ '--framer-paragraph-spacing': '0px', transform: 'none', opacity: '1' }}>
                      <h6 className="framer-text whitespace-pre-line" style={{ fontSize: "14px", fontWeight: "600", textAlign: "center" }}>{arch.colHeaders.manual}</h6>
                    </div>
                  </div>
                </div>
                <div className="framer-wpiddf" data-border="true" data-framer-name="Cards/Feature" style={{ '--border-bottom-width': '1px', '--border-color': 'rgba(0, 0, 0, 0.15)', '--border-left-width': '1px', '--border-right-width': '1px', '--border-style': 'solid', '--border-top-width': '0px', borderRadius: '0 0 24px 24px', opacity: '1', display: 'flex', flexDirection: 'row', alignItems: 'stretch', width: '100%', maxWidth: '1200px', margin: '0 auto', overflow: 'hidden', boxShadow: 'rgba(0, 0, 0, 0.04) 0px 20px 40px -10px' }}>
                  <div className="framer-y92ewj" data-border="true" data-framer-name="Container" style={{ '--border-bottom-width': '0px', '--border-color': 'rgba(0, 0, 0, 0.15)', '--border-left-width': '0px', '--border-right-width': '1px', '--border-style': 'solid', '--border-top-width': '0px', opacity: '1', flex: '0 0 200px', width: '200px', display: 'flex', flexDirection: 'column' }}>
                    <div className="framer-1caqciz" data-framer-name="Content" style={{ backgroundColor: 'rgb(255, 255, 255)', opacity: '1' }}>
                      <div className="framer-1wywzhy" style={{ opacity: '1' }}>
                        <div className="framer-h4rbcy" data-framer-name="Heading" style={{ opacity: '1' }}>
                          <div className="framer-1jarhzq" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{ justifyContent: 'center', '--extracted-1w1cjl5': 'var(--token-4270eee4-a0e6-4e2f-b815-f1bb5136c0e4, rgb(0, 0, 0))', '--framer-paragraph-spacing': '0px', transform: 'none', opacity: '1' }}>
                            <h6 className="framer-text framer-styles-preset-1xbpfa3" data-styles-preset="VW2UVeyPc" style={{ '--framer-text-color': 'var(--extracted-1w1cjl5, var(--token-4270eee4-a0e6-4e2f-b815-f1bb5136c0e4, rgb(0, 0, 0)))' }}>{arch.rows[0].criteria}</h6>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="framer-1qq8i6h" data-border="true" data-framer-name="Content" style={{ '--border-bottom-width': '0px', '--border-color': 'rgba(0, 0, 0, 0.25)', '--border-left-width': '0px', '--border-right-width': '0px', '--border-style': 'solid', '--border-top-width': '1px', backgroundColor: 'rgb(255, 255, 255)', opacity: '1' }}>
                      <div className="framer-p28kwm" style={{ opacity: '1' }}>
                        <div className="framer-fskm3e" data-framer-name="Heading" style={{ opacity: '1' }}>
                          <div className="framer-1kojlnv" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{ justifyContent: 'center', '--extracted-1w1cjl5': 'var(--token-4270eee4-a0e6-4e2f-b815-f1bb5136c0e4, rgb(0, 0, 0))', '--framer-paragraph-spacing': '0px', transform: 'none', opacity: '1' }}>
                            <h6 className="framer-text framer-styles-preset-1xbpfa3" data-styles-preset="VW2UVeyPc" style={{ '--framer-text-color': 'var(--extracted-1w1cjl5, var(--token-4270eee4-a0e6-4e2f-b815-f1bb5136c0e4, rgb(0, 0, 0)))' }}>{arch.rows[1].criteria}</h6>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="framer-8n7u7v" data-border="true" data-framer-name="Content" style={{ '--border-bottom-width': '0px', '--border-color': 'rgba(0, 0, 0, 0.25)', '--border-left-width': '0px', '--border-right-width': '0px', '--border-style': 'solid', '--border-top-width': '1px', backgroundColor: 'rgb(255, 255, 255)', opacity: '1' }}>
                      <div className="framer-1h1ax69" style={{ opacity: '1' }}>
                        <div className="framer-1jzh0tz" data-framer-name="Heading" style={{ opacity: '1' }}>
                          <div className="framer-1jk507q" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{ justifyContent: 'center', '--extracted-1w1cjl5': 'var(--token-4270eee4-a0e6-4e2f-b815-f1bb5136c0e4, rgb(0, 0, 0))', '--framer-paragraph-spacing': '0px', transform: 'none', opacity: '1' }}>
                            <h6 className="framer-text framer-styles-preset-1xbpfa3" data-styles-preset="VW2UVeyPc" style={{ '--framer-text-color': 'var(--extracted-1w1cjl5, var(--token-4270eee4-a0e6-4e2f-b815-f1bb5136c0e4, rgb(0, 0, 0)))' }}>{arch.rows[2].criteria}</h6>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="framer-kqkujq" data-border="true" data-framer-name="Content" style={{ '--border-bottom-width': '0px', '--border-color': 'rgba(0, 0, 0, 0.25)', '--border-left-width': '0px', '--border-right-width': '0px', '--border-style': 'solid', '--border-top-width': '1px', backgroundColor: 'rgb(255, 255, 255)', opacity: '1' }}>
                      <div className="framer-oazdy0" style={{ opacity: '1' }}>
                        <div className="framer-ehelbb" data-framer-name="Heading" style={{ opacity: '1' }}>
                          <div className="framer-1ef70z3" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{ justifyContent: 'center', '--extracted-1w1cjl5': 'var(--token-4270eee4-a0e6-4e2f-b815-f1bb5136c0e4, rgb(0, 0, 0))', '--framer-paragraph-spacing': '0px', transform: 'none', opacity: '1' }}>
                            <h6 className="framer-text framer-styles-preset-1xbpfa3" data-styles-preset="VW2UVeyPc" style={{ '--framer-text-color': 'var(--extracted-1w1cjl5, var(--token-4270eee4-a0e6-4e2f-b815-f1bb5136c0e4, rgb(0, 0, 0)))' }}>{arch.rows[3].criteria}</h6>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="framer-1re3lxk" data-border="true" data-framer-name="Content" style={{ '--border-bottom-width': '0px', '--border-color': 'rgba(0, 0, 0, 0.25)', '--border-left-width': '0px', '--border-right-width': '0px', '--border-style': 'solid', '--border-top-width': '1px', backgroundColor: 'rgb(255, 255, 255)', opacity: '1' }}>
                      <div className="framer-1pki0vy" style={{ opacity: '1' }}>
                        <div className="framer-1pmnlba" data-framer-name="Heading" style={{ opacity: '1' }}>
                          <div className="framer-erruc4" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{ justifyContent: 'center', '--extracted-1w1cjl5': 'var(--token-4270eee4-a0e6-4e2f-b815-f1bb5136c0e4, rgb(0, 0, 0))', '--framer-paragraph-spacing': '0px', transform: 'none', opacity: '1' }}>
                            <h6 className="framer-text framer-styles-preset-1xbpfa3" data-styles-preset="VW2UVeyPc" style={{ '--framer-text-color': 'var(--extracted-1w1cjl5, var(--token-4270eee4-a0e6-4e2f-b815-f1bb5136c0e4, rgb(0, 0, 0)))' }}>{arch.rows[4].criteria}</h6>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="framer-1a8kc5g" data-border="true" data-framer-name="Content" style={{ '--border-bottom-width': '0px', '--border-color': 'rgba(0, 0, 0, 0.25)', '--border-left-width': '0px', '--border-right-width': '0px', '--border-style': 'solid', '--border-top-width': '1px', backgroundColor: 'rgb(255, 255, 255)', opacity: '1' }}>
                      <div className="framer-14vbuf8" style={{ opacity: '1' }}>
                        <div className="framer-19c8hzd" data-framer-name="Heading" style={{ opacity: '1' }}>
                          <div className="framer-5olmkj" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{ justifyContent: 'center', '--extracted-1w1cjl5': 'var(--token-4270eee4-a0e6-4e2f-b815-f1bb5136c0e4, rgb(0, 0, 0))', '--framer-paragraph-spacing': '0px', transform: 'none', opacity: '1' }}>
                            <h6 className="framer-text framer-styles-preset-1xbpfa3" data-styles-preset="VW2UVeyPc" style={{ '--framer-text-color': 'var(--extracted-1w1cjl5, var(--token-4270eee4-a0e6-4e2f-b815-f1bb5136c0e4, rgb(0, 0, 0)))' }}>{arch.rows[5].criteria}</h6>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="framer-1heapgz" data-border="true" data-framer-name="Content" style={{ '--border-bottom-width': '0px', '--border-color': 'rgba(0, 0, 0, 0.25)', '--border-left-width': '0px', '--border-right-width': '0px', '--border-style': 'solid', '--border-top-width': '1px', backgroundColor: 'rgb(255, 255, 255)', opacity: '1' }}>
                      <div className="framer-1wpakk3" style={{ opacity: '1' }}>
                        <div className="framer-wtcfxj" data-framer-name="Heading" style={{ opacity: '1' }}>
                          <div className="framer-1q46til" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{ justifyContent: 'center', '--extracted-1w1cjl5': 'var(--token-4270eee4-a0e6-4e2f-b815-f1bb5136c0e4, rgb(0, 0, 0))', '--framer-paragraph-spacing': '0px', transform: 'none', opacity: '1' }}>
                            <h6 className="framer-text framer-styles-preset-1xbpfa3" data-styles-preset="VW2UVeyPc" style={{ '--framer-text-color': 'var(--extracted-1w1cjl5, var(--token-4270eee4-a0e6-4e2f-b815-f1bb5136c0e4, rgb(0, 0, 0)))' }}>{arch.rows[6].criteria}</h6>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="framer-1jx243w" data-border="true" data-framer-name="Content" style={{ '--border-bottom-width': '0px', '--border-color': 'rgba(0, 0, 0, 0.25)', '--border-left-width': '0px', '--border-right-width': '0px', '--border-style': 'solid', '--border-top-width': '1px', backgroundColor: 'rgb(255, 255, 255)', opacity: '1' }}>
                      <div className="framer-pqxmpy" style={{ opacity: '1' }}>
                        <div className="framer-1pm7u8a" data-framer-name="Heading" style={{ opacity: '1' }}>
                          <div className="framer-1y8u3mp" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{ justifyContent: 'center', '--extracted-1w1cjl5': 'var(--token-4270eee4-a0e6-4e2f-b815-f1bb5136c0e4, rgb(0, 0, 0))', '--framer-paragraph-spacing': '0px', transform: 'none', opacity: '1' }}>
                            <h6 className="framer-text framer-styles-preset-1xbpfa3" data-styles-preset="VW2UVeyPc" style={{ '--framer-text-color': 'var(--extracted-1w1cjl5, var(--token-4270eee4-a0e6-4e2f-b815-f1bb5136c0e4, rgb(0, 0, 0)))' }}>{arch.rows[7].criteria}</h6>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="framer-edh27m" data-border="true" data-framer-name="Content" style={{ '--border-bottom-width': '0px', '--border-color': 'rgba(0, 0, 0, 0.25)', '--border-left-width': '0px', '--border-right-width': '0px', '--border-style': 'solid', '--border-top-width': '1px', backgroundColor: 'rgb(255, 255, 255)', opacity: '1' }}>
                      <div className="framer-hg7vzh" style={{ opacity: '1' }}>
                        <div className="framer-zajyhb" data-framer-name="Heading" style={{ opacity: '1' }}>
                          <div className="framer-1oioxtl" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{ justifyContent: 'center', '--extracted-1w1cjl5': 'var(--token-4270eee4-a0e6-4e2f-b815-f1bb5136c0e4, rgb(0, 0, 0))', '--framer-paragraph-spacing': '0px', transform: 'none', opacity: '1' }}>
                            <h6 className="framer-text framer-styles-preset-1xbpfa3" data-styles-preset="VW2UVeyPc" style={{ '--framer-text-color': 'var(--extracted-1w1cjl5, var(--token-4270eee4-a0e6-4e2f-b815-f1bb5136c0e4, rgb(0, 0, 0)))' }}>{arch.rows[8].criteria}</h6>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Column 2: SNAP CUT WebGPU (Clean White Card + Orange Rim Border) */}
                  <div className="framer-kv5xjh" data-border="true" data-framer-name="Container" style={{ background: '#ffffff', opacity: '1', flex: '1 1 0px', minWidth: '170px', display: 'flex', flexDirection: 'column' }}>
                    {/* Row 1: 단일 누끼 처리 속도 */}
                    <div className="framer-feik5c" data-framer-name="Content">
                      <div className="framer-604l2f">
                        <div className="framer-zo0wzw">
                          <div className="framer-74zioj">
                            <p className="framer-text font-bold text-slate-900 flex flex-col items-center justify-center gap-1">
                              <span className="inline-flex items-center gap-1.5 text-[15px] font-black tracking-tight text-[#FF4200]">
                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] animate-pulse"></span>
                                <strong>{arch.rows[0].snapcutMain}</strong>
                              </span>
                              <span className="text-[11.5px] font-semibold text-slate-500 tracking-tight">{arch.rows[0].snapcutSub}</span>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 2: 개인정보 및 보안성 */}
                    <div className="framer-2f8o64" data-border="true" data-framer-name="Content">
                      <div className="framer-toigjw">
                        <div className="framer-1xpr697">
                          <div className="framer-4nugm2">
                            <p className="framer-text font-bold text-slate-900 flex flex-col items-center justify-center gap-1">
                              <span className="inline-flex items-center gap-1.5 text-[14px] font-black tracking-tight text-slate-900">
                                <span className="text-[13px]">🛡️</span>
                                <strong>{arch.rows[1].snapcutMain}</strong>
                              </span>
                              <span className="text-[11.5px] font-semibold text-slate-500 tracking-tight">{arch.rows[1].snapcutSub}</span>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 3: 최대 출력 해상도 */}
                    <div className="framer-108vwv6" data-border="true" data-framer-name="Content">
                      <div className="framer-1c874i1">
                        <div className="framer-ftxip6">
                          <div className="framer-1mvzxsm">
                            <p className="framer-text font-bold text-slate-900 flex flex-col items-center justify-center gap-1">
                              <span className="inline-flex items-center gap-1.5 text-[14px] font-black tracking-tight text-slate-900">
                                <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#FF4200] text-white font-black tracking-wider uppercase shadow-2xs">PRO</span>
                                <strong>{arch.rows[2].snapcutMain}</strong>
                              </span>
                              <span className="text-[11.5px] font-semibold text-slate-500 tracking-tight">{arch.rows[2].snapcutSub}</span>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 4: 잔머리·세부 엣지 보존 */}
                    <div className="framer-1m3wo1g" data-border="true" data-framer-name="Content">
                      <div className="framer-18cuzim">
                        <div className="framer-xyyjjq">
                          <div className="framer-1habyqm">
                            <p className="framer-text font-bold text-slate-900 flex flex-col items-center justify-center gap-1">
                              <span className="inline-flex items-center gap-1.5 text-[14px] font-black tracking-tight text-slate-900">
                                <span className="w-4 h-4 rounded-full bg-orange-100 text-[#FF4200] flex items-center justify-center text-[10px] font-black">✓</span>
                                <strong>{arch.rows[3].snapcutMain}</strong>
                              </span>
                              <span className="text-[11.5px] font-semibold text-slate-500 tracking-tight">{arch.rows[3].snapcutSub}</span>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 5: 투명 유리·반사체 보정 */}
                    <div className="framer-4bbk17" data-border="true" data-framer-name="Content">
                      <div className="framer-3lfqn1">
                        <div className="framer-wj5szt">
                          <div className="framer-11rifl6">
                            <p className="framer-text font-bold text-slate-900 flex flex-col items-center justify-center gap-1">
                              <span className="inline-flex items-center gap-1.5 text-[14px] font-black tracking-tight text-slate-900">
                                <span className="w-4 h-4 rounded-full bg-orange-100 text-[#FF4200] flex items-center justify-center text-[10px] font-black">✓</span>
                                <strong>{arch.rows[4].snapcutMain}</strong>
                              </span>
                              <span className="text-[11.5px] font-semibold text-slate-500 tracking-tight">{arch.rows[4].snapcutSub}</span>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 6: 대량 배치 병렬 처리 */}
                    <div className="framer-1bbmw9c" data-border="true" data-framer-name="Content">
                      <div className="framer-hvex26">
                        <div className="framer-v2vdhe">
                          <div className="framer-2a3xxe">
                            <p className="framer-text font-bold text-slate-900 flex flex-col items-center justify-center gap-1">
                              <span className="inline-flex items-center gap-1.5 text-[14px] font-black tracking-tight text-slate-900">
                                <span className="w-4 h-4 rounded-full bg-orange-100 text-[#FF4200] flex items-center justify-center text-[10px] font-black">✓</span>
                                <strong>{arch.rows[5].snapcutMain}</strong>
                              </span>
                              <span className="text-[11.5px] font-semibold text-slate-500 tracking-tight">{arch.rows[5].snapcutSub}</span>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 7: 설치 및 구동 환경 */}
                    <div className="framer-19q4a9s" data-border="true" data-framer-name="Content">
                      <div className="framer-5nb993">
                        <div className="framer-5potg3">
                          <div className="framer-f1xaov">
                            <p className="framer-text font-bold text-slate-900 flex flex-col items-center justify-center gap-1">
                              <span className="inline-flex items-center gap-1.5 text-[14px] font-black tracking-tight text-slate-900">
                                <span className="w-4 h-4 rounded-full bg-orange-100 text-[#FF4200] flex items-center justify-center text-[10px] font-black">✓</span>
                                <strong>{arch.rows[6].snapcutMain}</strong>
                              </span>
                              <span className="text-[11.5px] font-semibold text-slate-500 tracking-tight">{arch.rows[6].snapcutSub}</span>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 8: 서버 및 인프라 의존성 */}
                    <div className="framer-ldycoa" data-border="true" data-framer-name="Content">
                      <div className="framer-1cjdk3l">
                        <div className="framer-1e8jh2l">
                          <div className="framer-olpx0c">
                            <p className="framer-text font-bold text-slate-900 flex flex-col items-center justify-center gap-1">
                              <span className="inline-flex items-center gap-1.5 text-[14px] font-black tracking-tight text-slate-900">
                                <span className="w-4 h-4 rounded-full bg-orange-100 text-[#FF4200] flex items-center justify-center text-[10px] font-black">✓</span>
                                <strong>{arch.rows[7].snapcutMain}</strong>
                              </span>
                              <span className="text-[11.5px] font-semibold text-slate-500 tracking-tight">{arch.rows[7].snapcutSub}</span>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 9: 이용 요금 및 과금 체계 */}
                    <div className="framer-hasbwt" data-border="true" data-framer-name="Content">
                      <div className="framer-17vgee5">
                        <div className="framer-44vdwc">
                          <div className="framer-qfaqib">
                            <p className="framer-text font-bold text-slate-900 flex flex-col items-center justify-center gap-1.5">
                              <span className="text-[13px] font-black bg-[#FF4200] text-white px-3.5 py-1 rounded-full shadow-2xs tracking-tight">{arch.rows[8].snapcutMain}</span>
                              <span className="text-[12px] font-bold text-[#FF4200] tracking-tight">{arch.rows[8].snapcutSub}</span>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Column 3: 클라우드 유료 API */}
                  <div className="framer-cmqgqp" data-border="true" data-framer-name="Container" style={{ opacity: '1', flex: '1 1 0px', minWidth: '170px', display: 'flex', flexDirection: 'column' }}>
                    {/* Row 1: 속도 */}
                    <div className="framer-6gp05v" data-framer-name="Content">
                      <div className="framer-6asnxs">
                        <div className="framer-1g5fpgo">
                          <div className="framer-ylfvrk">
                            <div className="flex flex-col items-center justify-center text-center w-full gap-1">
                              <span className="font-semibold text-[13px] text-slate-800 block leading-tight">{arch.rows[0].cloudApiMain}</span>
                              <span className="text-[11px] text-slate-400 block leading-tight">{arch.rows[0].cloudApiSub}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 2: 보안 */}
                    <div className="framer-180a4ln" data-border="true" data-framer-name="Content">
                      <div className="framer-8f9owg">
                        <div className="framer-xqzugl">
                          <div className="framer-1iw2tzb">
                            <div className="flex flex-col items-center justify-center text-center w-full gap-1">
                              <span className="font-semibold text-[13px] text-slate-800 block leading-tight">{arch.rows[1].cloudApiMain}</span>
                              <span className="text-[11px] text-rose-500 font-medium block leading-tight">{arch.rows[1].cloudApiSub}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 3: 해상도 */}
                    <div className="framer-18ch2qr" data-border="true" data-framer-name="Content">
                      <div className="framer-gqrc9n">
                        <div className="framer-1vn3gtz">
                          <div className="framer-1gi38qb">
                            <div className="flex flex-col items-center justify-center text-center w-full gap-1">
                              <span className="font-semibold text-[13px] text-slate-800 block leading-tight">{arch.rows[2].cloudApiMain}</span>
                              <span className="text-[11px] text-slate-400 block leading-tight">{arch.rows[2].cloudApiSub}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 4: 잔머리 */}
                    <div className="framer-o5tjv9" data-border="true" data-framer-name="Content">
                      <div className="framer-1niuh1k">
                        <div className="framer-iiftn1">
                          <div className="framer-1bnj40h">
                            <div className="flex flex-col items-center justify-center text-center w-full gap-1">
                              <span className="font-semibold text-[13px] text-slate-800 block leading-tight">{arch.rows[3].cloudApiMain}</span>
                              <span className="text-[11px] text-slate-400 block leading-tight">{arch.rows[3].cloudApiSub}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 5: 투명 유리 */}
                    <div className="framer-1dvcy99" data-border="true" data-framer-name="Content">
                      <div className="framer-16t30af">
                        <div className="framer-u54unb">
                          <div className="framer-iv3n4f">
                            <div className="flex flex-col items-center justify-center text-center w-full gap-1">
                              <span className="font-semibold text-[13px] text-slate-800 block leading-tight">{arch.rows[4].cloudApiMain}</span>
                              <span className="text-[11px] text-slate-400 block leading-tight">{arch.rows[4].cloudApiSub}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 6: 대량 배치 */}
                    <div className="framer-t49hhm" data-border="true" data-framer-name="Content">
                      <div className="framer-1uqcy5d">
                        <div className="framer-um4yq7">
                          <div className="framer-d3ytuj">
                            <div className="flex flex-col items-center justify-center text-center w-full gap-1">
                              <span className="font-semibold text-[13px] text-slate-800 block leading-tight">{arch.rows[5].cloudApiMain}</span>
                              <span className="text-[11px] text-slate-400 block leading-tight">{arch.rows[5].cloudApiSub}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 7: 설치 환경 */}
                    <div className="framer-ifq926" data-border="true" data-framer-name="Content">
                      <div className="framer-1ycw881">
                        <div className="framer-1m0qlfy">
                          <div className="framer-b08n1o">
                            <div className="flex flex-col items-center justify-center text-center w-full gap-1">
                              <span className="font-semibold text-[13px] text-slate-800 block leading-tight">{arch.rows[6].cloudApiMain}</span>
                              <span className="text-[11px] text-slate-400 block leading-tight">{arch.rows[6].cloudApiSub}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 8: 인프라 의존 */}
                    <div className="framer-y8crjy" data-border="true" data-framer-name="Content">
                      <div className="framer-17s779o">
                        <div className="framer-17v36dq">
                          <div className="framer-1njjra3">
                            <div className="flex flex-col items-center justify-center text-center w-full gap-1">
                              <span className="font-semibold text-[13px] text-slate-800 block leading-tight">{arch.rows[7].cloudApiMain}</span>
                              <span className="text-[11px] text-slate-400 block leading-tight">{arch.rows[7].cloudApiSub}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 9: 요금 */}
                    <div className="framer-1955kk4" data-border="true" data-framer-name="Content">
                      <div className="framer-7wxpox">
                        <div className="framer-leyxow">
                          <div className="framer-oklm74">
                            <div className="flex flex-col items-center justify-center text-center w-full gap-1">
                              <span className="font-bold text-rose-600 text-[13px] block leading-tight">{arch.rows[8].cloudApiMain}</span>
                              <span className="text-[11px] text-slate-500 block leading-tight">{arch.rows[8].cloudApiSub}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Column 4: 오픈소스 라이브러리 */}
                  <div className="framer-wlkyab" data-border="true" data-framer-name="Container" style={{ opacity: '1', flex: '1 1 0px', minWidth: '170px', display: 'flex', flexDirection: 'column' }}>
                    {/* Row 1: 속도 */}
                    <div className="framer-1y87tmc" data-framer-name="Content">
                      <div className="framer-1khy282">
                        <div className="framer-172cqxu">
                          <div className="framer-g1ukv2">
                            <div className="flex flex-col items-center justify-center text-center w-full gap-1">
                              <span className="font-semibold text-[13px] text-slate-800 block leading-tight">{arch.rows[0].openSourceMain}</span>
                              <span className="text-[11px] text-slate-400 block leading-tight">{arch.rows[0].openSourceSub}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 2: 보안 */}
                    <div className="framer-1ubnl5a" data-border="true" data-framer-name="Content">
                      <div className="framer-4g6kfm">
                        <div className="framer-zxhc95">
                          <div className="framer-ugoe7j">
                            <div className="flex flex-col items-center justify-center text-center w-full gap-1">
                              <span className="font-semibold text-[13px] text-slate-800 block leading-tight">{arch.rows[1].openSourceMain}</span>
                              <span className="text-[11px] text-slate-400 block leading-tight">{arch.rows[1].openSourceSub}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 3: 해상도 */}
                    <div className="framer-1432h0n" data-border="true" data-framer-name="Content">
                      <div className="framer-1ol2wxw">
                        <div className="framer-yt3hub">
                          <div className="framer-en52zh">
                            <div className="flex flex-col items-center justify-center text-center w-full gap-1">
                              <span className="font-semibold text-[13px] text-slate-800 block leading-tight">{arch.rows[2].openSourceMain}</span>
                              <span className="text-[11px] text-slate-400 block leading-tight">{arch.rows[2].openSourceSub}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 4: 잔머리 */}
                    <div className="framer-1ypf0iv" data-border="true" data-framer-name="Content">
                      <div className="framer-1uq1ja4">
                        <div className="framer-11i3njc">
                          <div className="framer-i7tap7">
                            <div className="flex flex-col items-center justify-center text-center w-full gap-1">
                              <span className="font-semibold text-[13px] text-slate-800 block leading-tight">{arch.rows[3].openSourceMain}</span>
                              <span className="text-[11px] text-slate-400 block leading-tight">{arch.rows[3].openSourceSub}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 5: 투명 유리 */}
                    <div className="framer-ftkpbt" data-border="true" data-framer-name="Content">
                      <div className="framer-nro1k2">
                        <div className="framer-14zeqqq">
                          <div className="framer-11ksxcz">
                            <div className="flex flex-col items-center justify-center text-center w-full gap-1">
                              <span className="font-semibold text-[13px] text-slate-800 block leading-tight">{arch.rows[4].openSourceMain}</span>
                              <span className="text-[11px] text-slate-400 block leading-tight">{arch.rows[4].openSourceSub}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 6: 대량 배치 */}
                    <div className="framer-zuck2t" data-border="true" data-framer-name="Content">
                      <div className="framer-c0fgn6">
                        <div className="framer-j7lbaa">
                          <div className="framer-1vhh1f0">
                            <div className="flex flex-col items-center justify-center text-center w-full gap-1">
                              <span className="font-semibold text-[13px] text-slate-800 block leading-tight">{arch.rows[5].openSourceMain}</span>
                              <span className="text-[11px] text-slate-400 block leading-tight">{arch.rows[5].openSourceSub}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 7: 설치 환경 */}
                    <div className="framer-lls2ll" data-border="true" data-framer-name="Content">
                      <div className="framer-1y0dsnl">
                        <div className="framer-qwjulf">
                          <div className="framer-ur2qm5">
                            <div className="flex flex-col items-center justify-center text-center w-full gap-1">
                              <span className="font-semibold text-[13px] text-slate-800 block leading-tight">{arch.rows[6].openSourceMain}</span>
                              <span className="text-[11px] text-slate-400 block leading-tight">{arch.rows[6].openSourceSub}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 8: 인프라 의존 */}
                    <div className="framer-k898bm" data-border="true" data-framer-name="Content">
                      <div className="framer-1nc79cq">
                        <div className="framer-vl1a5">
                          <div className="framer-19y0i0u">
                            <div className="flex flex-col items-center justify-center text-center w-full gap-1">
                              <span className="font-semibold text-[13px] text-slate-800 block leading-tight">{arch.rows[7].openSourceMain}</span>
                              <span className="text-[11px] text-slate-400 block leading-tight">{arch.rows[7].openSourceSub}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 9: 요금 */}
                    <div className="framer-1etg799" data-border="true" data-framer-name="Content">
                      <div className="framer-20a3uz">
                        <div className="framer-i9ge65">
                          <div className="framer-112nfdh">
                            <div className="flex flex-col items-center justify-center text-center w-full gap-1">
                              <span className="font-semibold text-[13px] text-slate-800 block leading-tight">{arch.rows[8].openSourceMain}</span>
                              <span className="text-[11px] text-slate-500 block leading-tight">{arch.rows[8].openSourceSub}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Column 5: 수작업 펜툴 (Photoshop) */}
                  <div className="framer-f9cse6" data-border="true" data-framer-name="Container" style={{ opacity: '1', flex: '1 1 0px', minWidth: '170px', display: 'flex', flexDirection: 'column' }}>
                    {/* Row 1: 속도 */}
                    <div className="framer-16vskau" data-framer-name="Content">
                      <div className="framer-1tqim3p">
                        <div className="framer-uv8zov">
                          <div className="framer-1god86a">
                            <div className="flex flex-col items-center justify-center text-center w-full gap-1">
                              <span className="font-semibold text-[13px] text-slate-800 block leading-tight">{arch.rows[0].manualMain}</span>
                              <span className="text-[11px] text-slate-400 block leading-tight">{arch.rows[0].manualSub}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 2: 보안 */}
                    <div className="framer-n68os3" data-border="true" data-framer-name="Content">
                      <div className="framer-1i25iz4">
                        <div className="framer-1w0w01a">
                          <div className="framer-tf9j8f">
                            <div className="flex flex-col items-center justify-center text-center w-full gap-1">
                              <span className="font-semibold text-[13px] text-slate-800 block leading-tight">{arch.rows[1].manualMain}</span>
                              <span className="text-[11px] text-slate-400 block leading-tight">{arch.rows[1].manualSub}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 3: 해상도 */}
                    <div className="framer-tyd9am" data-border="true" data-framer-name="Content">
                      <div className="framer-nmwhw4">
                        <div className="framer-bagaq6">
                          <div className="framer-1ji1v7u">
                            <div className="flex flex-col items-center justify-center text-center w-full gap-1">
                              <span className="font-semibold text-[13px] text-slate-800 block leading-tight">{arch.rows[2].manualMain}</span>
                              <span className="text-[11px] text-slate-400 block leading-tight">{arch.rows[2].manualSub}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 4: 잔머리 */}
                    <div className="framer-yg3ti" data-border="true" data-framer-name="Content">
                      <div className="framer-qkapzm">
                        <div className="framer-1dscaf6">
                          <div className="framer-1yoxp5a">
                            <div className="flex flex-col items-center justify-center text-center w-full gap-1">
                              <span className="font-semibold text-[13px] text-slate-800 block leading-tight">{arch.rows[3].manualMain}</span>
                              <span className="text-[11px] text-slate-400 block leading-tight">{arch.rows[3].manualSub}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 5: 투명 유리 */}
                    <div className="framer-165a8ft" data-border="true" data-framer-name="Content">
                      <div className="framer-1xqj4bc">
                        <div className="framer-1aqzzvv">
                          <div className="framer-4x7ax9">
                            <div className="flex flex-col items-center justify-center text-center w-full gap-1">
                              <span className="font-semibold text-[13px] text-slate-800 block leading-tight">{arch.rows[4].manualMain}</span>
                              <span className="text-[11px] text-slate-400 block leading-tight">{arch.rows[4].manualSub}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 6: 대량 배치 */}
                    <div className="framer-1blscew" data-border="true" data-framer-name="Content">
                      <div className="framer-1siwl6w">
                        <div className="framer-5t33f">
                          <div className="framer-1uq2xrf">
                            <div className="flex flex-col items-center justify-center text-center w-full gap-1">
                              <span className="font-semibold text-[13px] text-slate-800 block leading-tight">{arch.rows[5].manualMain}</span>
                              <span className="text-[11px] text-slate-400 block leading-tight">{arch.rows[5].manualSub}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 7: 설치 환경 */}
                    <div className="framer-7yrhxj" data-border="true" data-framer-name="Content">
                      <div className="framer-1r5g4jb">
                        <div className="framer-1jva6bu">
                          <div className="framer-1p4v1lq">
                            <div className="flex flex-col items-center justify-center text-center w-full gap-1">
                              <span className="font-semibold text-[13px] text-slate-800 block leading-tight">{arch.rows[6].manualMain}</span>
                              <span className="text-[11px] text-slate-400 block leading-tight">{arch.rows[6].manualSub}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 8: 인프라 의존 */}
                    <div className="framer-1kw2f9d" data-border="true" data-framer-name="Content">
                      <div className="framer-jnbs0m">
                        <div className="framer-18nqy3g">
                          <div className="framer-dv7wpp">
                            <div className="flex flex-col items-center justify-center text-center w-full gap-1">
                              <span className="font-semibold text-[13px] text-slate-800 block leading-tight">{arch.rows[7].manualMain}</span>
                              <span className="text-[11px] text-slate-400 block leading-tight">{arch.rows[7].manualSub}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Row 9: 요금 */}
                    <div className="framer-1ex2npi" data-border="true" data-framer-name="Content">
                      <div className="framer-ssjtuw">
                        <div className="framer-150bxe4">
                          <div className="framer-vu8f90">
                            <div className="flex flex-col items-center justify-center text-center w-full gap-1">
                              <span className="font-bold text-slate-800 text-[13px] block leading-tight">{arch.rows[8].manualMain}</span>
                              <span className="text-[11px] text-slate-500 block leading-tight">{arch.rows[8].manualSub}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    </div>
  );
}


export default HumbleopsComSection_07;
