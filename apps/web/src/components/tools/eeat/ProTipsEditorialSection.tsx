// ============================================================================
// 🏛️ SNAP CUT SWISS WHITE BENTO SUITE: [eeat/ProTipsEditorialSection.tsx]
// Pure Swiss Industrial White Aesthetics · Zero Cheap Emojis · 8pt Grid Strict
// Category-Aware & Tool-Specific Dynamic E-E-A-T Editorial Engine
// ============================================================================
import React, { useEffect, useRef, useMemo } from "react";
import {
  Camera,
  CheckCircle2,
  ExternalLink,
  FileCheck,
  HardDrive,
  Lightbulb,
  Mic,
  Video,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getToolProTipsData } from "@/data/tool_pro_tips_catalog";
import { getCustomI18n } from "@/lib/custom-i18n";
import { trackRevenueTelemetry } from "@/lib/telemetry";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export interface ProTipsEditorialSectionProps {
  toolId: string;
  category?: string;
  locale?: string;
}

export function ProTipsEditorialSection({
  toolId,
  category = "image",
  locale = "ko",
}: ProTipsEditorialSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  // 1. 카탈로그에서 도구/카테고리 맞춤 팁 및 제휴 데이터 조회
  const rawData = getToolProTipsData(toolId, category);
  const bundle = getCustomI18n(locale);
  const data = useMemo(() => {
    if (locale && locale !== "ko" && bundle.proTips) {
      return {
        ...rawData,
        badgeText: bundle.proTips.badge || rawData.badgeText,
        headlineMain: bundle.proTips.headlineMain || rawData.headlineMain,
        headlineHighlight: bundle.proTips.headlineHighlight || rawData.headlineHighlight,
        headlineSuffix: bundle.proTips.headlineSuffix || rawData.headlineSuffix,
        subtitle: bundle.proTips.subtitle || rawData.subtitle,
        quoteTitle: bundle.proTips.quoteTitle || rawData.quoteTitle,
        quoteHighlight: bundle.proTips.quoteHighlight || rawData.quoteHighlight,
        quoteSuffix: bundle.proTips.quoteSuffix || rawData.quoteSuffix,
        tips: bundle.proTips.tips || rawData.tips,
        gear: {
          ...rawData.gear,
          categoryBadge: bundle.proTips.gear.categoryBadge || rawData.gear.categoryBadge,
          title: bundle.proTips.gear.title || rawData.gear.title,
          desc: bundle.proTips.gear.desc || rawData.gear.desc,
          specs: bundle.proTips.gear.specs || rawData.gear.specs,
          buttonText: bundle.proTips.gear.buttonText || rawData.gear.buttonText,
          disclosureEn: bundle.proTips.gear.disclosure || rawData.gear.disclosureEn,
          disclosureKo: bundle.proTips.gear.disclosure || rawData.gear.disclosureKo,
        },
      };
    }
    return rawData;
  }, [rawData, locale, bundle]);

  // 2. 로케일에 따른 제휴 링크 및 문구 자동 분기 (쿠팡 vs 아마존 — 도구별 맞춤 카탈로그 직결)
  const isKorean = locale === "ko" || !locale || locale.startsWith("ko");
  const amazonTag =
    (import.meta.env.VITE_AMAZON_ASSOCIATE_TAG as string | undefined)?.trim() ||
    (import.meta.env.VITE_AMAZON_PARTNER_TAG as string | undefined)?.trim() ||
    "snapcut0a-20";
  const coupangChannel =
    (import.meta.env.VITE_COUPANG_TRACKING_ID as string | undefined)?.trim() || "";
  const coupangSearchBase = `https://www.coupang.com/np/search?component=&q=${encodeURIComponent(data.gear.coupangQuery || data.gear.title)}`;
  const affiliateUrl = isKorean
    ? (data.gear.coupangUrl?.trim() ||
        (coupangChannel
          ? `${coupangSearchBase}&channel=${encodeURIComponent(coupangChannel)}`
          : coupangSearchBase))
    : `https://www.amazon.com/s?k=${encodeURIComponent(data.gear.amazonQuery || data.gear.title)}&tag=${encodeURIComponent(amazonTag)}`;
  const affiliateButtonText = isKorean ? data.gear.buttonText : "Check Best Price on Amazon";
  const affiliateDisclosure = isKorean ? data.gear.disclosureKo : data.gear.disclosureEn;

  const handleAffiliateClick = () => {
    trackRevenueTelemetry({
      stream_type: "affiliate",
      tool_id: toolId,
      slot_id: isKorean ? "pro-tips-coupang" : "pro-tips-amazon",
      amount_usd: 0, // TM-P0: 클릭당 추정 수수료 기록 금지 (클릭 이벤트 수만 집계)
      meta: {
        network: isKorean ? "coupang" : "amazon",
        gearTitle: data.gear.title,
        category,
        locale,
      },
    });
  };

  // 3. 카테고리별 시맨틱 아이콘 선택
  const renderCategoryIcon = () => {
    const norm = (category || "").toLowerCase();
    switch (norm) {
      case "document":
      case "pdf":
        return <FileCheck className="w-5 h-5" />;
      case "video":
        return <Video className="w-5 h-5" />;
      case "audio":
        return <Mic className="w-5 h-5" />;
      case "file":
      case "archive":
        return <HardDrive className="w-5 h-5" />;
      case "image":
      default:
        return <Camera className="w-5 h-5" />;
    }
  };

  useEffect(() => {
    const scrollerEl = document.getElementById("main-content") || window;
    const ctx = gsap.context(() => {
      // 안전 페이드업 (백화 방지: opacity 0.88 -> 1.0)
      if (sectionRef.current) {
        gsap.fromTo(
          sectionRef.current,
          { opacity: 0.88, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              scroller: scrollerEl,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll(".tips-word-popin");
        if (words.length > 0) {
          gsap.fromTo(
            words,
            { opacity: 0, y: 10 },
            {
              opacity: 1,
              y: 0,
              duration: 0.35,
              stagger: 0.025,
              ease: "power2.out",
              scrollTrigger: {
                trigger: headlineRef.current,
                scroller: scrollerEl,
                start: "top 90%",
                toggleActions: "play none none none",
              },
            }
          );
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [toolId]);

  return (
    <section
      ref={sectionRef}
      className="w-full relative pt-10 sm:pt-14 pb-12 sm:pb-16 border-t border-slate-200/80"
    >
      {/* 1. 스위스 미니멀 헤더: 오렌지 모노 Pill 뱃지 & 정제된 타이포그래피 */}
      <div className="flex flex-col items-center text-center mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-3 bg-orange-500/10 border border-orange-500/20 text-[#FF4200]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF4200] animate-pulse" />
          <span className="text-[11px] font-mono font-bold tracking-wider uppercase">
            {data.badgeText}
          </span>
        </div>

        <h3
          ref={headlineRef}
          className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight max-w-2xl"
        >
          <span className="tips-word-popin inline-block mr-1.5">{data.headlineMain}</span>
          <span className="tips-word-popin inline-block mr-1.5 text-[#FF4200]">
            {data.headlineHighlight}
          </span>
          <span className="tips-word-popin inline-block">{data.headlineSuffix}</span>
        </h3>

        <p className="mt-2 text-xs sm:text-sm text-slate-500 max-w-lg leading-relaxed font-normal">
          {data.subtitle}
        </p>
      </div>

      {/* 2. 스냅컷 스위스 화이트 벤토 컨테이너 (순백색 캔버스 + 도트 텍스처) */}
      <div className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-8 md:p-9 shadow-xs relative overflow-hidden transition-all max-w-5xl mx-auto bg-[radial-gradient(#f1f5f9_1px,transparent_1px)] [background-size:16px_16px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch relative z-10">
          
          {/* 좌측 7열: 3단계 전문가 실전 팁 */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-slate-100/90 border border-slate-200/80 text-slate-600 font-mono text-[10px] font-bold tracking-wide">
                <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                <span>WORKFLOW PROTOCOL · 01 TO 03</span>
              </div>

              <h4 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight leading-snug">
                {data.quoteTitle} <br />
                <span className="text-[#FF4200] font-extrabold">
                  {data.quoteHighlight}
                </span>
                {data.quoteSuffix}
              </h4>
            </div>

            {/* 3대 실전 팁 목록 (순백색 벤토 카드) */}
            <div className="space-y-2.5 pt-1">
              {data.tips.map((tip) => (
                <div
                  key={tip.num}
                  className="flex items-start gap-3.5 p-3.5 sm:p-4 rounded-2xl bg-white/90 border border-slate-200/80 hover:border-orange-500/40 hover:shadow-xs transition-all duration-200 group backdrop-blur-xs"
                >
                  <span className="w-7 h-7 rounded-lg font-mono font-bold text-xs flex items-center justify-center shrink-0 bg-slate-50 text-slate-700 border border-slate-200/80 group-hover:bg-[#FF4200] group-hover:text-white group-hover:border-[#FF4200] transition-all">
                    {tip.num}
                  </span>
                  <div className="space-y-1">
                    <h5 className="text-xs sm:text-sm font-bold text-slate-800 leading-snug">
                      {tip.title}
                    </h5>
                    <p className="text-[11.5px] sm:text-xs text-slate-500 leading-relaxed font-normal">
                      {tip.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 우측 5열: 제휴 하드웨어 추천 벤토 카드 (소프트 앰버 림 & 화이트 캔버스) */}
          <div className="lg:col-span-5 rounded-2xl p-5 sm:p-6 flex flex-col justify-between text-center bg-gradient-to-b from-orange-50/30 via-white to-slate-50/40 border border-orange-200/70 shadow-2xs relative overflow-hidden">
            {/* 은은한 앰비언트 글로우 */}
            <div className="absolute top-0 right-0 w-28 h-28 bg-orange-500/5 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-3 relative z-10 w-full flex flex-col items-center">
              <div className="w-11 h-11 rounded-2xl flex items-center justify-center bg-orange-500/10 text-[#FF4200] border border-orange-500/20 shadow-2xs">
                {renderCategoryIcon()}
              </div>

              <span className="text-[10px] font-mono uppercase tracking-widest font-bold px-2.5 py-0.5 rounded-full bg-orange-500/10 text-[#FF4200] border border-orange-500/20">
                {data.gear.categoryBadge}
              </span>

              <h5 className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">
                {data.gear.title}
              </h5>

              <p className="text-xs text-slate-600 leading-relaxed max-w-xs font-normal">
                {data.gear.desc}
              </p>

              {/* 스펙 태그 3종 */}
              <div className="flex flex-wrap justify-center gap-1.5 pt-2">
                {data.gear.specs.map((specItem, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 text-[10.5px] font-medium text-slate-600 bg-white border border-slate-200/70 px-2.5 py-1 rounded-lg shadow-2xs"
                  >
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                    <span>{specItem}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="w-full pt-5 relative z-10">
              <a
                href={affiliateUrl}
                target="_blank"
                rel="sponsored nofollow noopener"
                onClick={handleAffiliateClick}
                data-affiliate-network={isKorean ? "coupang" : "amazon"}
                data-affiliate-tool={toolId}
                className="w-full py-3 px-4 rounded-xl text-white font-bold text-xs transition-all shadow-xs flex items-center justify-center gap-2 bg-[#FF4200] hover:bg-[#e03a00] active:scale-[0.98] cursor-pointer"
              >
                <span>{affiliateButtonText}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <p className="text-[10px] text-slate-400 mt-2 font-normal">
                {affiliateDisclosure}
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
