// @ts-nocheck
// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [humbleops_anchored/HumbleopsComSection_06.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: DO NOT MODIFY SKELETON MANUALLY
// Injected by: nexus_lego_composer guard_backfill | Timestamp: 2026-09-16T08:46:11.166499
// ============================================================================
import React, { useEffect, useRef, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Zap, ShieldCheck, Layers, ShoppingBag, CheckCircle2, ArrowUpRight } from 'lucide-react';
import './humbleops_com.scoped.css';
import type { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { getLocaleShard } from '@/lib/i18n-tool-spec-overlay';
import { getCommonDictForLocale } from '@/i18n/use-common-dict';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export interface HumbleopsComSection_06Props {
  spec?: ToolPrecisionSpec;
  toolName?: string;
  locale?: string;
}

/**
 * HumbleopsComSection_06
 * S-Class Cinematic File-Folder Tab Ears Stacking Engine
 * Anchored to SNAP CUT v2.1 Precision Differentiator Matrix
 * Final Modal Formation with 5 Staggered Index Tabs (Manila Folder Aesthetic)
 * Data-Driven Architecture: Accepts spec and toolName props
 */
export function HumbleopsComSection_06({ spec, toolName = '미디어 도구', locale = 'ko' }: HumbleopsComSection_06Props) {
  const isKo = !locale || locale === 'ko' || locale.startsWith('ko-');
  const shard = getLocaleShard(locale);
  const sectionRef = useRef<HTMLDivElement>(null);
  const stackHeaderRef = useRef<HTMLDivElement>(null);

  const isRemoveBg = !spec || spec.toolId === 'remove-background' || spec.toolId === 'remove-bg';

  // 좌측 Sticky 헤드라인 동적 계산 (spec.differentiatorsHeadline 연동)
  const headline = useMemo(() => {
    if (spec?.differentiatorsHeadline) {
      return {
        prefix: spec.differentiatorsHeadline.prefix,
        highlight: spec.differentiatorsHeadline.highlight,
        description: spec.differentiatorsHeadline.description,
      };
    }
    return {
      prefix: '단순한 배경 삭제가 아닌,',
      highlight: '상업용 프로급 디테일',
      description: '머리카락과 상품 외곽선의 세밀한 경계가 결과물의 완성도를 좌우합니다. WebGPU 지원 시 브라우저에서 우선 처리하고 미지원 시 서버에서 처리합니다.',
    };
  }, [spec]);

  // 우측 5대 파일 폴더 카드 동적 계산 (spec.differentiators 연동)
  const cards = useMemo(() => {
    // 1. 이미 5개 이상 온전히 갖춰진 스펙은 원본 100% 무손실 즉시 반환
    if (spec?.differentiators && spec.differentiators.length >= 5) {
      return spec.differentiators;
    }
    // 2. remove-background 도구이고 spec이 없을 때만 기본 전용 누끼 데이터 사용 (한국어 원문 보존)
    const isKoLocale = !locale || locale === 'ko' || locale.startsWith('ko-');
    if (isKoLocale && isRemoveBg && (!spec?.differentiators || spec.differentiators.length === 0)) {
      return [
        {
          tabLabel: '01. 엣지 추출',
          title: '머리카락과 미세 경계까지 깔끔하게 분리',
          todayTitle: 'TODAY (기존 방식)',
          todayDesc: '수동 펜툴 마스킹 작업으로 작업 시간이 급증하거나, 일반 AI의 일괄 스무딩으로 잔머리·반투명 레이스 디테일이 뭉개집니다.',
          withSnapCutTitle: 'WITH SNAP CUT',
          withSnapCutDesc: '배경 색 번짐을 줄여 투명 배경 PNG로 깔끔하게 분리해 내려받을 수 있습니다.',
          featureBadge: '설치 없이 웹에서 바로 배경 제거',
        },
        {
          tabLabel: '02. 초고속 연산',
          title: '복잡한 설정 없이 클릭 한 번으로 시작',
          todayTitle: 'Today (기존 방식)',
          todayDesc: '여러 단계의 수동 선택과 반복 저장 과정 때문에 작업 시간이 길어집니다.',
          withSnapCutTitle: 'WITH SNAP CUT',
          withSnapCutDesc: 'WebGPU 지원 환경에서는 브라우저에서 우선 처리하고, 미지원 시 서버에서 처리합니다.',
          featureBadge: '브라우저에서 바로 실행',
        },
        {
          tabLabel: '03. 자동 삭제',
          title: 'HTTPS 전송 및 약 1시간 후 자동 삭제',
          todayTitle: 'Today (기존 방식)',
          todayDesc: '파일을 올린 뒤 언제 삭제되는지 안내가 불명확해 관리가 번거롭습니다.',
          withSnapCutTitle: 'WITH SNAP CUT',
          withSnapCutDesc: 'WebGPU 미지원 시 HTTPS로 서버에서 처리하며, 업로드·결과 파일은 약 1시간 후 순차 자동 삭제됩니다.',
          featureBadge: 'HTTPS 암호화 전송 · 1시간 후 삭제',
        },
        {
          tabLabel: '04. 자연 그림자',
          title: '공중에 붕 뜬 어색함 완전 제거',
          todayTitle: 'Today (기존 방식)',
          todayDesc: '배경 제거 시 자연스러운 그림자까지 지워져 피사체가 허공에 뜬 느낌이 들고 재작업이 필요합니다.',
          withSnapCutTitle: 'WITH SNAP CUT',
          withSnapCutDesc: '피사체와 바닥의 자연스러운 그림자 표현을 지원해 합성 시 어색함을 줄입니다.',
          featureBadge: '합성 시 즉각적인 바닥 밀착 현실감 부여',
        },
        {
          tabLabel: '05. 이커머스 규격',
          title: '상세페이지 규격 맞춤 간편 정리',
          todayTitle: 'Today (기존 방식)',
          todayDesc: '오픈마켓 규격에 맞추기 위해 캔버스 리사이징, 흰색 배경 채우기, 파일 저장을 수십 번 반복해야 합니다.',
          withSnapCutTitle: 'WITH SNAP CUT',
          withSnapCutDesc: '수십 장을 한 번에 드래그하여 흰색 배경 패딩 및 1:1 정사각형 리사이징 후 일괄 ZIP 다운로드합니다.',
          featureBadge: '여러 파일 일괄 · ZIP 저장 지원',
        },
      ];
    }

    // 2. 다른 모든 도구: spec.differentiators를 기반으로 정규화하여 5장 슬롯 채우기
    const eeatDict = getCommonDictForLocale(locale).eeat;
    const rawDiffs = spec?.differentiators || [];
    const normalized = rawDiffs.map((d: any, idx: number) => ({
      tabLabel: d.tabLabel || `0${idx + 1}. ${d.badge || (isKoLocale ? '핵심 기능' : eeatDict.defaultBadge)}`,
      title: d.title || (isKoLocale ? `${toolName} 정밀 처리` : `${toolName}`),
      desc: d.desc || '',
      stat: d.stat || (isKoLocale ? '웹 기반 처리' : eeatDict.defaultStat),
      todayTitle: d.todayTitle || eeatDict.todayTitle,
      todayDesc:
        d.todayDesc ||
        (isKoLocale
          ? '별도 프로그램을 설치하거나 여러 단계를 거쳐야 하는 번거로움이 있습니다.'
          : (eeatDict.defaultCards[idx % eeatDict.defaultCards.length]?.todayDesc || '').replace(/\{toolName\}/g, toolName)),
      withSnapCutTitle: d.withSnapCutTitle || eeatDict.withSnapCutTitle,
      withSnapCutDesc:
        d.withSnapCutDesc ||
        d.desc ||
        (isKoLocale
          ? `${toolName} 기능으로 설치 없이 웹에서 간편하게 처리할 수 있습니다.`
          : (eeatDict.defaultCards[idx % eeatDict.defaultCards.length]?.withSnapCutDesc || '').replace(/\{toolName\}/g, toolName)),
      featureBadge: d.featureBadge || d.badge || (isKoLocale ? '웹 기반 처리' : eeatDict.defaultBadge),
    }));

    // 5장이 안 될 경우 도구에 맞는 범용 폴더 카드 슬롯 보충 (한국어 원문 100% 보존 + 다국어 사전 연동)
    const defaultExtraCards = isKoLocale
      ? [
          {
            tabLabel: '01. 정밀 연산',
            title: `${toolName} 웹 기반 처리`,
            desc: '원본 비율과 형식을 고려한 깔끔한 결과 출력.',
            stat: '웹 처리',
            todayTitle: 'TODAY (기존 방식)',
            todayDesc: '해상도 저하나 서식 깨짐으로 재작업이 빈번하게 발생합니다.',
            withSnapCutTitle: 'WITH SNAP CUT',
            withSnapCutDesc: '설정한 옵션에 맞춰 원본 특성을 유지하며 결과를 생성합니다.',
            featureBadge: '설치 없이 웹에서 처리',
          },
          {
            tabLabel: '02. 초고속 처리',
            title: '대기 없는 클릭 즉시 완성',
            desc: '설치 없이 웹에서 바로 파일을 처리합니다.',
            stat: '즉각 처리',
            todayTitle: 'TODAY (기존 방식)',
            todayDesc: '서버 전송 및 큐 대기 시간으로 작업이 지연됩니다.',
            withSnapCutTitle: 'WITH SNAP CUT',
            withSnapCutDesc: '별도 설치 없이 브라우저에서 바로 올리고 결과를 내려받습니다.',
            featureBadge: '간편한 웹 기반 작업',
          },
          {
            tabLabel: '03. 자동 삭제',
            title: 'HTTPS 전송 · 약 1시간 후 자동 삭제',
            desc: '암호화 전송 후 약 1시간 보관 뒤 순차 삭제됩니다.',
            stat: '1시간 삭제',
            todayTitle: 'TODAY (기존 방식)',
            todayDesc: '파일 보관 기간과 삭제 시점이 불명확해 관리가 불편합니다.',
            withSnapCutTitle: 'WITH SNAP CUT',
            withSnapCutDesc: 'HTTPS로 암호화 전송해 처리하며, 파일은 약 1시간 후 순차 자동 삭제됩니다.',
            featureBadge: 'HTTPS · 1시간 후 삭제',
          },
          {
            tabLabel: '04. 무설치 웹',
            title: '프로그램 설치 없는 올인원 구동',
            desc: '어떤 운영체제나 브라우저에서도 즉시 실행.',
            stat: 'No-Install',
            todayTitle: 'TODAY (기존 방식)',
            todayDesc: '무거운 전용 소프트웨어 설치나 유료 라이선스가 요구됩니다.',
            withSnapCutTitle: 'WITH SNAP CUT',
            withSnapCutDesc: '링크 접속 즉시 맥, 윈도우, 모바일 어디서나 무료로 작동합니다.',
            featureBadge: '크로스 플랫폼 호환',
          },
          {
            tabLabel: '05. 규격 최적화',
            title: '표준 파일 포맷 폭넓은 호환',
            desc: '주요 표준 파일 포맷 출력 지원.',
            stat: '표준 준수',
            todayTitle: 'TODAY (기존 방식)',
            todayDesc: '특정 뷰어에서 파일이 열리지 않거나 오류가 발생합니다.',
            withSnapCutTitle: 'WITH SNAP CUT',
            withSnapCutDesc: '표준 파일 형식으로 출력해 다양한 기기와 뷰어에서 열어볼 수 있습니다.',
            featureBadge: '표준 포맷 출력 지원',
          },
        ]
      : eeatDict.defaultCards.map((c) => ({
          ...c,
          title: c.title.replace(/\{toolName\}/g, toolName),
          desc: c.desc.replace(/\{toolName\}/g, toolName),
          todayDesc: c.todayDesc.replace(/\{toolName\}/g, toolName),
          withSnapCutDesc: c.withSnapCutDesc.replace(/\{toolName\}/g, toolName),
        }));

    while (normalized.length < 5) {
      const fillIndex = normalized.length;
      normalized.push(defaultExtraCards[fillIndex]);
    }

    return normalized;
  }, [spec, isRemoveBg, toolName, locale]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const scrollerEl = document.getElementById('main-content') || window;

      // Pre-Paint Zero-FOUC
      if (stackHeaderRef.current) {
        gsap.set(stackHeaderRef.current, { y: 30, opacity: 0 });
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
          // Sticky 동작 및 96.0px 황금비 간격 100% 무결 사수
          if (stackHeaderRef.current) {
            gsap.set(stackHeaderRef.current, {
              clearProps: 'transform,opacity'
            });
          }
        }
      });

      // 좌측 Sticky 헤드라인 패널 솟아오름
      if (stackHeaderRef.current) {
        tl.to(stackHeaderRef.current, {
          y: 0,
          opacity: 1,
          duration: 0.8
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToCard = (cardIndex: number) => {
    const scroller = document.getElementById('main-content') || window;
    const card = document.querySelector(`.folder-card-${cardIndex}`) as HTMLElement;
    if (card && scroller) {
      const topOffset = card.offsetTop - 140;
      if (scroller === window) {
        window.scrollTo({ top: topOffset, behavior: 'smooth' });
      } else {
        (scroller as HTMLElement).scrollTo({ top: topOffset, behavior: 'smooth' });
      }
    }
  };

  const scrollToUploader = () => {
    const scroller = document.getElementById('main-content');
    if (scroller) {
      scroller.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div ref={sectionRef} className="w-full relative framer-rX6iA" data-module-id="humbleopscomsection_06">
      <style>{`
        /* 1. 섹션 래퍼 및 레이아웃 */
        [data-module-id="humbleopscomsection_06"] .framer-huwddc {
          width: 100% !important;
          display: flex !important;
          justify-content: center !important;
          background: #FAF8F5 !important;
          border-radius: 24px !important;
          padding: 56px 0 16px 0 !important;
          overflow: visible !important;
        }
        [data-module-id="humbleopscomsection_06"] .framer-vnjqrn {
          width: 100% !important;
          max-width: 1200px !important;
          display: flex !important;
          flex-direction: row !important;
          align-items: flex-start !important;
          justify-content: space-between !important;
          gap: 56px !important;
          padding: 0 32px !important;
          margin: 0 auto !important;
          background: transparent !important;
          overflow: visible !important;
        }

        /* 2. 좌측 Sticky 고정 헤드라인 패널 */
        [data-module-id="humbleopscomsection_06"] .framer-17ripiy {
          flex: 0 0 420px !important;
          width: 420px !important;
          position: sticky !important;
          top: 152px !important;
          z-index: 10 !important;
          padding: 24px 0 !important;
          display: flex !important;
          flex-direction: column !important;
          align-items: flex-start !important;
          gap: 24px !important;
        }

        /* 3. 우측 시네마틱 폴더 스택 컨테이너 */
        [data-module-id="humbleopscomsection_06"] .framer-rd4oe4 {
          flex: 1 1 0px !important;
          width: 100% !important;
          max-width: 680px !important;
          display: flex !important;
          flex-direction: column !important;
          gap: 120px !important;
          position: relative !important;
          overflow: visible !important;
          padding-top: 60px !important;
          padding-bottom: 0px !important;
        }

        /* 4. 카드 본체 섀도우 및 보더 (스케치와 동일한 파일 서류철 폴더 모달) */
        [data-module-id="humbleopscomsection_06"] .folder-stack-card {
          position: sticky !important;
          background: #ffffff !important;
          border: 1px solid rgba(0, 0, 0, 0.12) !important;
          border-radius: 20px !important;
          box-shadow: 0 1px 3px rgba(0,0,0,0.04), 0 14px 28px -8px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(0, 0, 0, 0.04) !important;
          overflow: visible !important;
          height: 422px !important;
          min-height: 422px !important;
          top: 152px !important;
          transition: border-color 0.2s ease, box-shadow 0.2s ease !important;
        }
        [data-module-id="humbleopscomsection_06"] .folder-stack-card:hover {
          border-color: rgba(255, 66, 0, 0.35) !important;
        }

        /* 5. 스크롤 최종 반응 시 단일 모달로 겹쳐지는 Sticky 위치 및 스케치 특유의 다층 실루엣 */
        /* 모든 카드의 sticky top을 152px로 일치시켜 5개 탭 귀가 수평 일직선으로 완벽 정렬되도록 보장 */
        [data-module-id="humbleopscomsection_06"] .folder-card-0 {
          top: 152px !important;
          z-index: 21 !important;
          width: calc(100% + 24px) !important;
          margin-left: -12px !important;
          background: #faf8f5 !important;
        }
        [data-module-id="humbleopscomsection_06"] .folder-card-1 {
          top: 152px !important;
          z-index: 22 !important;
          width: calc(100% + 18px) !important;
          margin-left: -9px !important;
          background: #fbf9f6 !important;
        }
        [data-module-id="humbleopscomsection_06"] .folder-card-2 {
          top: 152px !important;
          z-index: 23 !important;
          width: calc(100% + 12px) !important;
          margin-left: -6px !important;
          background: #fcfbfa !important;
        }
        [data-module-id="humbleopscomsection_06"] .folder-card-3 {
          top: 152px !important;
          z-index: 24 !important;
          width: calc(100% + 6px) !important;
          margin-left: -3px !important;
          background: #fdfcfb !important;
        }
        [data-module-id="humbleopscomsection_06"] .folder-card-4 {
          top: 152px !important;
          z-index: 25 !important;
          width: 100% !important;
          margin-left: 0 !important;
          background: #ffffff !important;
        }

        /* 6. 파일 폴더 인덱스 탭 귀 (Folder Tab Ears) 5대 가로 엇갈림 반응형 분배 */
        [data-module-id="humbleopscomsection_06"] .folder-tab-ear {
          position: absolute !important;
          top: -42px !important;
          height: 44px !important;
          width: 18.5% !important;
          max-width: 130px !important;
          min-width: 80px !important;
          border-top: 1px solid rgba(0, 0, 0, 0.14) !important;
          border-left: 1px solid rgba(0, 0, 0, 0.14) !important;
          border-right: 1px solid rgba(0, 0, 0, 0.14) !important;
          border-top-left-radius: 14px !important;
          border-top-right-radius: 14px !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 6px !important;
          padding: 0 8px !important;
          box-shadow: 0 -4px 10px rgba(0, 0, 0, 0.04) !important;
          box-sizing: border-box !important;
          cursor: pointer !important;
          transition: transform 0.2s ease, background-color 0.2s ease !important;
          overflow: hidden !important;
        }
        [data-module-id="humbleopscomsection_06"] .folder-tab-ear:hover {
          transform: translateY(-2px) !important;
        }
        [data-module-id="humbleopscomsection_06"] .folder-tab-ear-0 {
          left: 1.5% !important;
          background: #faf8f5 !important;
          border-bottom: 2px solid #faf8f5 !important;
        }
        [data-module-id="humbleopscomsection_06"] .folder-tab-ear-1 {
          left: 21% !important;
          background: #fbf9f6 !important;
          border-bottom: 2px solid #fbf9f6 !important;
        }
        [data-module-id="humbleopscomsection_06"] .folder-tab-ear-2 {
          left: 40.5% !important;
          background: #fcfbfa !important;
          border-bottom: 2px solid #fcfbfa !important;
        }
        [data-module-id="humbleopscomsection_06"] .folder-tab-ear-3 {
          left: 60% !important;
          background: #fdfcfb !important;
          border-bottom: 2px solid #fdfcfb !important;
        }
        [data-module-id="humbleopscomsection_06"] .folder-tab-ear-4 {
          left: 79.5% !important;
          background: #ffffff !important;
          border-bottom: 2px solid #ffffff !important;
        }

        /* 탭 귀 내부 타이포그래피 */
        [data-module-id="humbleopscomsection_06"] .folder-tab-dot {
          width: 6px !important;
          height: 6px !important;
          border-radius: 50% !important;
          background-color: #FF4200 !important;
          flex-shrink: 0 !important;
        }
        [data-module-id="humbleopscomsection_06"] .folder-tab-label {
          font-family: inherit !important;
          font-size: 11.5px !important;
          font-weight: 700 !important;
          color: #1a1a1a !important;
          letter-spacing: -0.02em !important;
          white-space: nowrap !important;
          overflow: hidden !important;
          text-overflow: ellipsis !important;
          max-width: calc(100% - 14px) !important;
          display: inline-block !important;
          text-align: center !important;
        }

        /* 반응형 모바일 분기 */
        @media (max-width: 960px) {
          [data-module-id="humbleopscomsection_06"] .framer-vnjqrn {
            flex-direction: column !important;
            gap: 40px !important;
            padding: 0 20px !important;
          }
          [data-module-id="humbleopscomsection_06"] .framer-17ripiy {
            position: relative !important;
            top: 0 !important;
            width: 100% !important;
            flex: none !important;
            padding: 0 !important;
          }
          [data-module-id="humbleopscomsection_06"] .framer-rd4oe4 {
            width: 100% !important;
            max-width: 100% !important;
            padding-top: 24px !important;
            gap: 48px !important;
          }
          [data-module-id="humbleopscomsection_06"] .folder-card-0,
          [data-module-id="humbleopscomsection_06"] .folder-card-1,
          [data-module-id="humbleopscomsection_06"] .folder-card-2,
          [data-module-id="humbleopscomsection_06"] .folder-card-3,
          [data-module-id="humbleopscomsection_06"] .folder-card-4 {
            position: relative !important;
            top: 0 !important;
          }
          [data-module-id="humbleopscomsection_06"] .folder-tab-ear {
            position: relative !important;
            top: 0 !important;
            left: 0 !important;
            width: auto !important;
            display: inline-flex !important;
            border-radius: 8px !important;
            border-bottom: 1px solid rgba(0,0,0,0.12) !important;
            margin-bottom: 12px !important;
          }
        }
      `}</style>

      <section className="framer-huwddc" data-framer-name="Tailor Made">
        <div className="framer-vnjqrn" data-framer-name="Content">
          
          {/* ============================================================
            * LEFT COLUMN: Sticky Hero Advantage Panel (Position: Sticky)
            * ============================================================ */}
          <div 
            ref={stackHeaderRef}
            className="framer-17ripiy will-change-[transform,opacity]" 
            data-framer-name="Sticky Headline"
          >
            {/* Main Headline */}
            <h3 className="text-3xl sm:text-4xl font-black text-zinc-900 tracking-tight leading-[1.25] whitespace-pre-line word-keep-all">
              {headline.prefix}
              <br />
              <span className="text-[#FF4200]">{headline.highlight}</span>
            </h3>

            {/* Subtitle Description */}
            <p className="text-zinc-600 text-[15px] sm:text-[16px] leading-relaxed word-keep-all">
              {headline.description}
            </p>

            {/* Interactive CTA Button */}
            <button
              onClick={scrollToUploader}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-zinc-950 hover:bg-[#FF4200] text-white text-[15px] font-bold rounded-full shadow-[0_12px_28px_-6px_rgba(0,0,0,0.3)] hover:shadow-[0_14px_28px_-6px_rgba(255,66,0,0.3)] transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer mt-2"
            >
              <span>{isKo ? '지금 무료로 체험해보기' : (shard?.ui?.ctaDefault || 'Try Free Now')}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            {/* Trust Indicator */}
            <div className="flex items-center gap-2 text-xs font-semibold text-zinc-400 mt-1">
              <span className="w-2 h-2 rounded-full bg-[#FF4200] animate-pulse"></span>
              <span>{isKo ? '설치 없이 웹에서 바로 · 약 1시간 후 자동 삭제' : (shard?.ui?.badgeLabel || 'Install-Free · Auto-deleted after ~1 hour')}</span>
            </div>
          </div>

          {/* ============================================================
            * RIGHT COLUMN: 5-Card Cinematic Folder Stacking Pipeline
            * Final Modal Formation with 5 Staggered Manila Folder Tabs
            * ============================================================ */}
          <div className="framer-rd4oe4" data-framer-name="FolderCards">
            
            {/* ------------------------------------------------------------
              * CARD 1: (Tab Ear 0: Left 16px)
              * ------------------------------------------------------------ */}
            <div className="w-full folder-card-0 folder-stack-card" id="card-0">
              {/* Protruding Manila Folder Tab Ear (Slot 1) */}
              <div className="folder-tab-ear folder-tab-ear-0" onClick={() => scrollToCard(0)}>
                <span className="folder-tab-dot"></span>
                <span className="folder-tab-label">{cards[0]?.tabLabel || '01. 엣지 추출'}</span>
              </div>

              {/* Card Body Container (Bento Vertical Rhythm) */}
              <div className="p-6 sm:p-8 h-full flex flex-col justify-between">
                {/* Header: Title & Key Metric Badge */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight leading-snug">
                      {cards[0]?.title}
                    </h4>
                    {cards[0]?.desc && (
                      <p className="text-xs text-zinc-500 font-medium mt-1 leading-relaxed">
                        {cards[0]?.desc}
                      </p>
                    )}
                  </div>
                  {cards[0]?.stat && (
                    <span className="shrink-0 inline-flex items-center px-3 py-1 rounded-full bg-[#FF4200]/10 border border-[#FF4200]/25 text-[#FF4200] font-mono text-xs font-bold shadow-2xs">
                      {cards[0].stat}
                    </span>
                  )}
                </div>

                {/* Vertical Comparison Bento Grid: Eliminates Empty Void */}
                <div className="grid grid-cols-1 gap-3 my-auto py-2">
                  {/* Today Section */}
                  <div className="bg-zinc-50/90 border border-zinc-200/80 rounded-xl p-3.5 sm:p-4 space-y-1.5 transition-all">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-400"></span>
                      <span className="text-[11.5px] font-mono font-bold text-zinc-500 uppercase tracking-wider">
                        {cards[0]?.todayTitle || getCommonDictForLocale(locale).eeat.todayTitle}
                      </span>
                    </div>
                    <p className="text-[13.5px] text-zinc-600 leading-relaxed word-keep-all pl-3.5 font-normal">
                      {cards[0]?.todayDesc}
                    </p>
                  </div>

                  {/* With SNAP CUT Section */}
                  <div className="bg-gradient-to-br from-orange-50/80 via-white to-amber-50/30 border border-[#FF4200]/30 rounded-xl p-3.5 sm:p-4 space-y-1.5 shadow-2xs transition-all ring-1 ring-[#FF4200]/10">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#FF4200] animate-pulse"></span>
                      <span className="text-[11.5px] font-mono font-bold text-[#FF4200] uppercase tracking-wider">
                        {cards[0]?.withSnapCutTitle || 'WITH SNAP CUT'}
                      </span>
                    </div>
                    <p className="text-[13.5px] text-zinc-950 font-semibold leading-relaxed word-keep-all pl-4">
                      {cards[0]?.withSnapCutDesc}
                    </p>
                  </div>
                </div>

                {/* Footer Feature Badges */}
                <div className="pt-3.5 border-t border-zinc-100 flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2 text-zinc-800 font-semibold truncate">
                    <CheckCircle2 className="w-4 h-4 text-[#FF4200] shrink-0" />
                    <span className="truncate">{cards[0]?.featureBadge}</span>
                  </div>
                  <span className="shrink-0 font-mono text-[10.5px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-md">
                    Web-Ready
                  </span>
                </div>
              </div>
            </div>

            {/* ------------------------------------------------------------
              * CARD 2: (Tab Ear 1: Left 146px)
              * ------------------------------------------------------------ */}
            <div className="w-full folder-card-1 folder-stack-card" id="card-1">
              {/* Protruding Manila Folder Tab Ear (Slot 2) */}
              <div className="folder-tab-ear folder-tab-ear-1" onClick={() => scrollToCard(1)}>
                <span className="folder-tab-dot"></span>
                <span className="folder-tab-label">{cards[1]?.tabLabel || '02. 초고속 연산'}</span>
              </div>

              <div className="p-6 sm:p-8 h-full flex flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight leading-snug">
                      {cards[1]?.title}
                    </h4>
                    {cards[1]?.desc && (
                      <p className="text-xs text-zinc-500 font-medium mt-1 leading-relaxed">
                        {cards[1]?.desc}
                      </p>
                    )}
                  </div>
                  {cards[1]?.stat && (
                    <span className="shrink-0 inline-flex items-center px-3 py-1 rounded-full bg-[#FF4200]/10 border border-[#FF4200]/25 text-[#FF4200] font-mono text-xs font-bold shadow-2xs">
                      {cards[1].stat}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3 my-auto py-2">
                  <div className="bg-zinc-50/90 border border-zinc-200/80 rounded-xl p-3.5 sm:p-4 space-y-1.5 transition-all">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-400"></span>
                      <span className="text-[11.5px] font-mono font-bold text-zinc-500 uppercase tracking-wider">
                        {cards[1]?.todayTitle || getCommonDictForLocale(locale).eeat.todayTitle}
                      </span>
                    </div>
                    <p className="text-[13.5px] text-zinc-600 leading-relaxed word-keep-all pl-3.5 font-normal">
                      {cards[1]?.todayDesc}
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-orange-50/80 via-white to-amber-50/30 border border-[#FF4200]/30 rounded-xl p-3.5 sm:p-4 space-y-1.5 shadow-2xs transition-all ring-1 ring-[#FF4200]/10">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#FF4200] animate-pulse"></span>
                      <span className="text-[11.5px] font-mono font-bold text-[#FF4200] uppercase tracking-wider">
                        {cards[1]?.withSnapCutTitle || 'WITH SNAP CUT'}
                      </span>
                    </div>
                    <p className="text-[13.5px] text-zinc-950 font-semibold leading-relaxed word-keep-all pl-4">
                      {cards[1]?.withSnapCutDesc}
                    </p>
                  </div>
                </div>

                <div className="pt-3.5 border-t border-zinc-100 flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2 text-zinc-800 font-semibold truncate">
                    <Zap className="w-4 h-4 text-[#FF4200] shrink-0" />
                    <span className="truncate">{cards[1]?.featureBadge}</span>
                  </div>
                  <span className="shrink-0 font-mono text-[10.5px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-md">
                    Web-Ready
                  </span>
                </div>
              </div>
            </div>

            {/* ------------------------------------------------------------
              * CARD 3: (Tab Ear 2: Left 276px)
              * ------------------------------------------------------------ */}
            <div className="w-full folder-card-2 folder-stack-card" id="card-2">
              {/* Protruding Manila Folder Tab Ear (Slot 3) */}
              <div className="folder-tab-ear folder-tab-ear-2" onClick={() => scrollToCard(2)}>
                <span className="folder-tab-dot"></span>
                <span className="folder-tab-label">{cards[2]?.tabLabel || '03. 프라이버시'}</span>
              </div>

              <div className="p-6 sm:p-8 h-full flex flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight leading-snug">
                      {cards[2]?.title}
                    </h4>
                    {cards[2]?.desc && (
                      <p className="text-xs text-zinc-500 font-medium mt-1 leading-relaxed">
                        {cards[2]?.desc}
                      </p>
                    )}
                  </div>
                  {cards[2]?.stat && (
                    <span className="shrink-0 inline-flex items-center px-3 py-1 rounded-full bg-[#FF4200]/10 border border-[#FF4200]/25 text-[#FF4200] font-mono text-xs font-bold shadow-2xs">
                      {cards[2].stat}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3 my-auto py-2">
                  <div className="bg-zinc-50/90 border border-zinc-200/80 rounded-xl p-3.5 sm:p-4 space-y-1.5 transition-all">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-400"></span>
                      <span className="text-[11.5px] font-mono font-bold text-zinc-500 uppercase tracking-wider">
                        {cards[2]?.todayTitle || getCommonDictForLocale(locale).eeat.todayTitle}
                      </span>
                    </div>
                    <p className="text-[13.5px] text-zinc-600 leading-relaxed word-keep-all pl-3.5 font-normal">
                      {cards[2]?.todayDesc}
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-orange-50/80 via-white to-amber-50/30 border border-[#FF4200]/30 rounded-xl p-3.5 sm:p-4 space-y-1.5 shadow-2xs transition-all ring-1 ring-[#FF4200]/10">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#FF4200] animate-pulse"></span>
                      <span className="text-[11.5px] font-mono font-bold text-[#FF4200] uppercase tracking-wider">
                        {cards[2]?.withSnapCutTitle || 'WITH SNAP CUT'}
                      </span>
                    </div>
                    <p className="text-[13.5px] text-zinc-950 font-semibold leading-relaxed word-keep-all pl-4">
                      {cards[2]?.withSnapCutDesc}
                    </p>
                  </div>
                </div>

                <div className="pt-3.5 border-t border-zinc-100 flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2 text-zinc-800 font-semibold truncate">
                    <ShieldCheck className="w-4 h-4 text-[#FF4200] shrink-0" />
                    <span className="truncate">{cards[2]?.featureBadge}</span>
                  </div>
                  <span className="shrink-0 font-mono text-[10.5px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-md">
                    Web-Ready
                  </span>
                </div>
              </div>
            </div>

            {/* ------------------------------------------------------------
              * CARD 4: (Tab Ear 3: Left 406px)
              * ------------------------------------------------------------ */}
            <div className="w-full folder-card-3 folder-stack-card" id="card-3">
              {/* Protruding Manila Folder Tab Ear (Slot 4) */}
              <div className="folder-tab-ear folder-tab-ear-3" onClick={() => scrollToCard(3)}>
                <span className="folder-tab-dot"></span>
                <span className="folder-tab-label">{cards[3]?.tabLabel || '04. 무설치 웹'}</span>
              </div>

              <div className="p-6 sm:p-8 h-full flex flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight leading-snug">
                      {cards[3]?.title}
                    </h4>
                    {cards[3]?.desc && (
                      <p className="text-xs text-zinc-500 font-medium mt-1 leading-relaxed">
                        {cards[3]?.desc}
                      </p>
                    )}
                  </div>
                  {cards[3]?.stat && (
                    <span className="shrink-0 inline-flex items-center px-3 py-1 rounded-full bg-[#FF4200]/10 border border-[#FF4200]/25 text-[#FF4200] font-mono text-xs font-bold shadow-2xs">
                      {cards[3].stat}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3 my-auto py-2">
                  <div className="bg-zinc-50/90 border border-zinc-200/80 rounded-xl p-3.5 sm:p-4 space-y-1.5 transition-all">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-400"></span>
                      <span className="text-[11.5px] font-mono font-bold text-zinc-500 uppercase tracking-wider">
                        {cards[3]?.todayTitle || getCommonDictForLocale(locale).eeat.todayTitle}
                      </span>
                    </div>
                    <p className="text-[13.5px] text-zinc-600 leading-relaxed word-keep-all pl-3.5 font-normal">
                      {cards[3]?.todayDesc}
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-orange-50/80 via-white to-amber-50/30 border border-[#FF4200]/30 rounded-xl p-3.5 sm:p-4 space-y-1.5 shadow-2xs transition-all ring-1 ring-[#FF4200]/10">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#FF4200] animate-pulse"></span>
                      <span className="text-[11.5px] font-mono font-bold text-[#FF4200] uppercase tracking-wider">
                        {cards[3]?.withSnapCutTitle || 'WITH SNAP CUT'}
                      </span>
                    </div>
                    <p className="text-[13.5px] text-zinc-950 font-semibold leading-relaxed word-keep-all pl-4">
                      {cards[3]?.withSnapCutDesc}
                    </p>
                  </div>
                </div>

                <div className="pt-3.5 border-t border-zinc-100 flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2 text-zinc-800 font-semibold truncate">
                    <Layers className="w-4 h-4 text-[#FF4200] shrink-0" />
                    <span className="truncate">{cards[3]?.featureBadge}</span>
                  </div>
                  <span className="shrink-0 font-mono text-[10.5px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-md">
                    Web-Ready
                  </span>
                </div>
              </div>
            </div>

            {/* ------------------------------------------------------------
              * CARD 5: (Tab Ear 4: Left 536px)
              * ------------------------------------------------------------ */}
            <div className="w-full folder-card-4 folder-stack-card" id="card-4">
              {/* Protruding Manila Folder Tab Ear (Slot 5) */}
              <div className="folder-tab-ear folder-tab-ear-4" onClick={() => scrollToCard(4)}>
                <span className="folder-tab-dot"></span>
                <span className="folder-tab-label">{cards[4]?.tabLabel || '05. 이커머스 규격'}</span>
              </div>

              <div className="p-6 sm:p-8 h-full flex flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight leading-snug">
                      {cards[4]?.title}
                    </h4>
                    {cards[4]?.desc && (
                      <p className="text-xs text-zinc-500 font-medium mt-1 leading-relaxed">
                        {cards[4]?.desc}
                      </p>
                    )}
                  </div>
                  {cards[4]?.stat && (
                    <span className="shrink-0 inline-flex items-center px-3 py-1 rounded-full bg-[#FF4200]/10 border border-[#FF4200]/25 text-[#FF4200] font-mono text-xs font-bold shadow-2xs">
                      {cards[4].stat}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3 my-auto py-2">
                  <div className="bg-zinc-50/90 border border-zinc-200/80 rounded-xl p-3.5 sm:p-4 space-y-1.5 transition-all">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-400"></span>
                      <span className="text-[11.5px] font-mono font-bold text-zinc-500 uppercase tracking-wider">
                        {cards[4]?.todayTitle || getCommonDictForLocale(locale).eeat.todayTitle}
                      </span>
                    </div>
                    <p className="text-[13.5px] text-zinc-600 leading-relaxed word-keep-all pl-3.5 font-normal">
                      {cards[4]?.todayDesc}
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-orange-50/80 via-white to-amber-50/30 border border-[#FF4200]/30 rounded-xl p-3.5 sm:p-4 space-y-1.5 shadow-2xs transition-all ring-1 ring-[#FF4200]/10">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#FF4200] animate-pulse"></span>
                      <span className="text-[11.5px] font-mono font-bold text-[#FF4200] uppercase tracking-wider">
                        {cards[4]?.withSnapCutTitle || 'WITH SNAP CUT'}
                      </span>
                    </div>
                    <p className="text-[13.5px] text-zinc-950 font-semibold leading-relaxed word-keep-all pl-4">
                      {cards[4]?.withSnapCutDesc}
                    </p>
                  </div>
                </div>

                <div className="pt-3.5 border-t border-zinc-100 flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2 text-zinc-800 font-semibold truncate">
                    <ShoppingBag className="w-4 h-4 text-[#FF4200] shrink-0" />
                    <span className="truncate">{cards[4]?.featureBadge}</span>
                  </div>
                  <span className="shrink-0 font-mono text-[10.5px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-md">
                    Web-Ready
                  </span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>
    </div>
  );
}

export default HumbleopsComSection_06;
