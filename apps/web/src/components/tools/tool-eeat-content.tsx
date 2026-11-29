/**
 * SNAP CUT Tool E-E-A-T Content Suite
 * ---------------------------------------------------------------------------
 * Swiss White Bento Grid Architecture (Balanced Screen Width & Proportions)
 * Tier 1: 3-Step Practical Guide (3-Cols Full Width)
 * Tier 2: 4 Core Differentiators (4-Cols Bento Grid)
 * Tier 3: 4 Professional Workflows + [Coupang & Amazon Affiliate Hooks]
 * Tier 4: Deep-Tech AI Architecture (6-Cols) vs Format Comparison Matrix (6-Cols)
 * Tier 5: Pro Tips for Flawless Cutouts + [Coupang Partners Pro Lighting Box]
 * Tier 6: 8-Question FAQ Accordion (8-Cols) + [AdSense Slot 1] & [Download Ad Modal Demo Trigger]
 * ---------------------------------------------------------------------------
 */

import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronRight,
  Cpu,
  ExternalLink,
  FileCheck,
  HelpCircle,
  Image as ImageIcon,
  Layers,
  Lock,
  ShieldCheck,
  ShoppingBag,
  Sliders,
  Sparkles,
  Tag,
  UserCheck,
  Video,
  Wrench,
  Zap,
} from "lucide-react";
import { useMemo, useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaqAccordion, type FaqItem } from "@/components/common/faq-accordion";
import { AdSlot } from "@/components/monetization/ad-slot";
import { getToolPrecisionSpec } from "@/lib/tools_spec_registry";
import { getCustomI18n } from "@/lib/custom-i18n";
import { getLocaleShard } from "@/lib/i18n-tool-spec-overlay";
import { getCommonDictForLocale } from "@/i18n/use-common-dict";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CutoutCurtainShowcase } from "./eeat/CutoutCurtainShowcase";
import { UniversalShowcaseHarness } from "./eeat/UniversalShowcaseHarness";
import { HumbleopsComSection_04 } from "./eeat/humbleops_anchored/HumbleopsComSection_04";
import { HumbleopsComSection_06 } from "./eeat/humbleops_anchored/HumbleopsComSection_06";
import { HumbleopsComSection_07 } from "./eeat/humbleops_anchored/HumbleopsComSection_07";
import { ProTipsEditorialSection } from "./eeat/ProTipsEditorialSection";
import "./eeat/humbleops_anchored/humbleops_com.scoped.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export interface ToolEeatContentProps {
  toolId: string;
  toolName: string;
  category: string;
  locale?: string;
}

export function ToolEeatContent({
  toolId,
  toolName,
  category,
  locale = "ko",
}: ToolEeatContentProps) {
  const isRemoveBg = toolId === "remove-background" || toolId === "remove-bg";
  const customI18n = getCustomI18n(locale);
  const shard = getLocaleShard(locale);
  const commonDict = getCommonDictForLocale(locale);
  const spec = useMemo(() => getToolPrecisionSpec(toolId, category, toolName, locale), [toolId, category, toolName, locale]);

  // Awwwards SOTD급 가독성 중심 FAQ & 사이드바 GSAP ScrollTrigger
  const faqSectionRef = useRef<HTMLElement>(null);
  const faqHeaderRef = useRef<HTMLDivElement>(null);
  const faqAccordionRef = useRef<HTMLDivElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const scrollerEl = document.getElementById('main-content') || window;

      // Pre-Paint Zero-FOUC
      if (faqHeaderRef.current) gsap.set(faqHeaderRef.current, { y: 20, opacity: 0 });
      if (faqAccordionRef.current) gsap.set(faqAccordionRef.current, { y: 20, opacity: 0 });
      if (sidebarRef.current) gsap.set(sidebarRef.current, { y: 24, opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: faqSectionRef.current,
          scroller: scrollerEl,
          start: "top 85%",
          toggleActions: "play none none none",
        },
        defaults: { ease: "power3.out" },
        onComplete: () => {
          // 96.0px 황금비 간격 100% 무결 사수
          if (faqHeaderRef.current && faqAccordionRef.current && sidebarRef.current) {
            gsap.set([faqHeaderRef.current, faqAccordionRef.current, sidebarRef.current], {
              clearProps: "transform,opacity",
            });
          }
        },
      });

      // 1. FAQ 헤더 솟아오름
      if (faqHeaderRef.current) {
        tl.to(faqHeaderRef.current, { y: 0, opacity: 1, duration: 0.75 });
      }

      // 2. FAQ 아코디언 카드 안착
      if (faqAccordionRef.current) {
        tl.to(faqAccordionRef.current, { y: 0, opacity: 1, duration: 0.8 }, "-=0.45");
      }

      // 3. 우측 사이드바 3대 카드 안착
      if (sidebarRef.current) {
        tl.to(sidebarRef.current, { y: 0, opacity: 1, duration: 0.8 }, "-=0.6");
      }
    }, faqSectionRef);

    return () => ctx.revert();
  }, []);

  // 사실 기반 FAQ: 새로 쓰기 완료된 시범/배치 도구는 한국어에서 도구별 spec.faqs 사용, 그 외는 공통 사실 FAQ 유지
  const REWRITTEN_FAQ_TOOL_IDS = useMemo(
    () =>
      new Set([
        "image-compress",
        "compress",
        "merge-pdf",
        "trim-video",
        "sign-pdf",
        "remove-bg",
        "remove-background",
        "perspective-crop",
        "perspective-warp",
        "adjust-colors",
        "heic-to-jpg",
        "jpg-heic",
        "image-upscale",
        "upscale",
        "upscale-image",
        "crop-image",
        "crop",
        "image-crop",
        "resize-image",
        "resize",
        "image-resize",
        "erase-object",
        "object-eraser",
        "erase",
        "blur-faces",
        "face-blur",
        "blur-face",
        "background-replace",
        "watermark-image",
        "image-watermark",
      ]),
    [],
  );
  const isKoLocale = !locale || locale === "ko" || locale.startsWith("ko-");
  const normalizedToolId = (toolId || "").toLowerCase().trim();
  const activeFaqs: FaqItem[] = useMemo(() => {
    if (
      isKoLocale &&
      REWRITTEN_FAQ_TOOL_IDS.has(normalizedToolId) &&
      spec.faqs &&
      spec.faqs.length > 0
    ) {
      return spec.faqs;
    }
    return isKoLocale
      ? [
          {
            question: "업로드한 파일은 서버에 보관되나요?",
            answer:
              "대부분의 도구는 HTTPS로 암호화 전송해 서버에서 처리하며, 업로드 및 결과 파일은 다운로드 제공을 위해 약 1시간 보관된 후 순차적으로 자동 삭제됩니다. 원근 보정, QR 생성, PDF 서명 3개 도구는 브라우저에서 직접 처리하며, 배경 제거와 PDF 병합은 브라우저에서 먼저 처리하고 안 되면 서버로 처리합니다.",
          },
          {
            question: "결과 파일은 언제까지 다시 다운로드할 수 있나요?",
            answer:
              "서버에서 처리된 결과 파일은 약 1시간 동안 보관된 뒤 순차적으로 자동 삭제됩니다. 보관 기간이 지나면 파일이 삭제되므로 다시 변환해 내려받아야 합니다.",
          },
          {
            question: "별도 프로그램을 설치해야 하나요?",
            answer:
              "아니요. Chrome, Safari, Edge, Firefox 등 최신 데스크톱 및 모바일 웹 브라우저에서 별도 프로그램 설치 없이 바로 이용할 수 있습니다.",
          },
        ]
      : [
          {
            question: "Are my uploaded files stored on servers?",
            answer:
              "Most tools send your files to SNAP CUT servers over HTTPS for processing. Uploaded and output files are stored for approximately 1 hour to provide downloads and then automatically deleted sequentially. Perspective Crop, QR Generator, and Sign PDF run directly in your browser, while Background Removal and Merge PDF try your browser first before falling back to our server.",
          },
          {
            question: "How long can I download my output files?",
            answer:
              "Server-processed output files are kept for approximately 1 hour and then automatically deleted sequentially. Once expired, you will need to run the conversion again.",
          },
          {
            question: "Do I need to install any software?",
            answer:
              "No. You can use the tools directly in modern desktop and mobile browsers such as Chrome, Safari, Edge, and Firefox without installing software.",
          },
        ];
  }, [isKoLocale, normalizedToolId, REWRITTEN_FAQ_TOOL_IDS, spec.faqs]);

  // Schema.org JSON-LD Structured Data (사실 기반 고정 3단계 HowTo + 공통 FAQPage)
  const jsonLdData = useMemo(() => {
    const isKo = !locale || locale === "ko" || locale.startsWith("ko-");
    const appName = isKo
      ? (isRemoveBg ? "SNAP CUT AI 사진 배경 제거" : `SNAP CUT ${toolName}`)
      : `SNAP CUT ${spec.title || toolName}`;
    const appDesc = spec.subtitle || (isKo ? `${toolName} 온라인 미디어 도구.` : `${toolName} online media tool.`);

    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "SoftwareApplication",
          name: appName,
          applicationCategory: "DesignApplication",
          operatingSystem: "Web Browser (All Platforms)",
          browserRequirements: "Requires a modern web browser",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: isKo ? "KRW" : "USD",
          },
          description: appDesc,
        },
        {
          "@type": "HowTo",
          name: isKo ? `${toolName} 3단계 사용 방법` : `How to use ${spec.title || toolName}`,
          step: isKo
            ? [
                {
                  "@type": "HowToStep",
                  name: "파일 올리기",
                  text: "처리할 파일을 선택하거나 작업 영역에 끌어다 놓습니다.",
                  position: 1,
                },
                {
                  "@type": "HowToStep",
                  name: "옵션 선택",
                  text: "출력 포맷이나 필요한 편집 옵션을 선택한 뒤 처리를 시작합니다.",
                  position: 2,
                },
                {
                  "@type": "HowToStep",
                  name: "결과 내려받기",
                  text: "처리가 완료된 결과 파일을 다운로드합니다. 서버 처리 파일은 약 1시간 후 순차적으로 자동 삭제됩니다.",
                  position: 3,
                },
              ]
            : [
                {
                  "@type": "HowToStep",
                  name: "Upload file",
                  text: "Select a file from your device or drag and drop it into the workspace.",
                  position: 1,
                },
                {
                  "@type": "HowToStep",
                  name: "Choose options",
                  text: "Select your desired output format or editing options and start processing.",
                  position: 2,
                },
                {
                  "@type": "HowToStep",
                  name: "Download result",
                  text: "Download your processed file. Server-processed files are automatically deleted sequentially after about 1 hour.",
                  position: 3,
                },
              ],
        },
        {
          "@type": "FAQPage",
          mainEntity: activeFaqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        },
      ],
    };
  }, [toolName, isRemoveBg, activeFaqs, locale, spec.title, spec.subtitle]);

  return (
    <div className="w-full mt-16 sm:mt-20 md:mt-24 space-y-16 sm:space-y-20 md:space-y-24">
      {/* Inject Google Rich Snippets JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData).replace(/</g, "\\u003c") }}
      />

      {/* ============================================================
        * ACT 1: Realtime Before/After Split Showcase
        * remove-background는 기존 커튼 쇼케이스, 기타 도구는 Previews 5대 뼈대 결속
        * ============================================================ */}
      {isRemoveBg ? (
        <CutoutCurtainShowcase toolName={toolName} spec={spec} locale={locale} />
      ) : (
        <UniversalShowcaseHarness spec={spec} toolName={toolName} locale={locale} />
      )}

      {/* ============================================================
        * ACT 2: Interactive 5-Pipeline Role Slider (Track B S-Class Ingestion)
        * HumbleopsComSection_04: Precision Workflows & Real-time WebGPU Telemetry
        * ============================================================ */}
      <HumbleopsComSection_04 spec={spec} />

      {/* ============================================================
        * ACT 3: 5 Core Differentiators & Cinematic Folder Stacking
        * HumbleopsComSection_06: S-Class Sticky Panel & Stacking Cards Engine
        * ============================================================ */}
      <HumbleopsComSection_06 spec={spec} toolName={toolName} locale={locale} />

      {/* ============================================================
        * ACT 4: Deep-Tech Architecture Benchmark Matrix (누끼 전용 도구에만 노출 — P0-10)
        * ============================================================ */}
      {["remove-bg", "remove-background", "background-replace", "remove-gif-background"].includes(
        (toolId || "").toLowerCase(),
      ) && <HumbleopsComSection_07 locale={locale} />}

      {/* ============================================================
        * ACT 5: Pro Tips for Flawless Cutouts & Coupang Affiliate Box
        * ============================================================ */}
      <ProTipsEditorialSection toolId={toolId} category={category} locale={locale} />

      {/* ============================================================
        * TIER 6: 8-Question FAQ Accordion (8-Cols) + [AdSlot] & [Modal Trigger] (4-Cols)
        * ============================================================ */}
      <section id="faq-section" ref={faqSectionRef} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-6 sm:pt-8 pb-12 border-t border-slate-200/80">
        {/* Left 8-Cols: FAQ Accordion with 60FPS Grid Slide */}
        <div 
          data-animate
          className="lg:col-span-8 space-y-6"
        >
          <div ref={faqHeaderRef} className="space-y-2 will-change-[transform,opacity]">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50/80 border border-orange-200/60 text-[#FF4200]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF4200] animate-pulse"></span>
              <span className="text-[11px] font-mono font-bold tracking-wider uppercase">Frequently Asked Questions</span>
            </div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              {customI18n?.faqSidebar
                ? customI18n.faqSidebar.headerTitle(spec.title || toolName)
                : locale === "ko"
                ? `${toolName} 자주 묻는 질문`
                : (shard?.ui?.faqTitle || "{toolName} — FAQ").replace(/\{toolName\}/g, spec.title || toolName)}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 font-normal leading-relaxed">
              {customI18n?.faqSidebar
                ? customI18n.faqSidebar.headerDesc
                : isKoLocale
                ? "상업적 이용, 보안 정책, 세부 기능에 대해 가장 많이 주시는 질문들을 모았습니다."
                : commonDict.faq?.headerDesc || ""}
            </p>
          </div>
          <div ref={faqAccordionRef} className="will-change-[transform,opacity]">
            <FaqAccordion faqs={activeFaqs} />
          </div>
        </div>

        {/* Right 4-Cols: [AdSlot] + [Download Ad Modal Preview Trigger] + [Security Card] */}
        <aside 
          ref={sidebarRef}
          data-animate
          className="lg:col-span-4 space-y-5 self-start will-change-[transform,opacity]"
        >
          {/* [1] Google AdSense Slot (Realistic Display Ad Simulation) */}
          <AdSlot slot={`tool-detail-${toolId}`} />

          {/* [2] Security & Retention Notice Card */}
          <div className="p-5 rounded-2xl border border-slate-200/80 bg-white shadow-2xs space-y-3 bento-card-interactive group cursor-pointer">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-xs text-emerald-800">
                <ShieldCheck className="w-4.5 h-4.5 text-emerald-600 group-hover:scale-115 group-hover:text-emerald-500 transition-all duration-300" />
                <span className="group-hover:text-emerald-900 transition-colors">
                  {customI18n?.faqSidebar
                    ? customI18n.faqSidebar.securityTitle
                    : isKoLocale
                    ? "파일 보안 및 자동 삭제"
                    : commonDict.faq?.securityTitle || "File Security"}
                </span>
              </div>
              <span className="font-mono text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2 py-0.5 rounded-md">
                HTTPS
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              {customI18n?.faqSidebar
                ? customI18n.faqSidebar.securityDesc
                : isKoLocale
                ? "파일은 변환을 위해 암호화(HTTPS) 전송되어 처리되며, 업로드 및 결과 파일은 다운로드 제공을 위해 약 1시간 보관된 후 순차적으로 자동 삭제됩니다."
                : commonDict.faq?.securityDesc || ""}
            </p>
            <ul className="text-[11.5px] text-slate-600 space-y-2 pt-3 border-t border-slate-100">
              <li className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                </div>
                <span>
                  {customI18n?.faqSidebar
                    ? customI18n.faqSidebar.securityChecks[0]
                    : isKoLocale
                    ? "HTTPS 암호화 전송 구간 적용"
                    : commonDict.faq?.securityChecks?.[0] || ""}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                </div>
                <span>
                  {customI18n?.faqSidebar
                    ? customI18n.faqSidebar.securityChecks[1]
                    : isKoLocale
                    ? "업로드·결과 파일 약 1시간 보관 후 순차 자동 삭제"
                    : commonDict.faq?.securityChecks?.[1] || ""}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                </div>
                <span>
                  {customI18n?.faqSidebar
                    ? customI18n.faqSidebar.securityChecks[2]
                    : isKoLocale
                    ? "브라우저 단독 처리: 원근 보정·QR 생성·PDF 서명"
                    : commonDict.faq?.securityChecks?.[2] || ""}
                </span>
              </li>
            </ul>
          </div>

          {/* [3] Quick Hub Back Link */}
          <Link
            to="/"
            className="flex items-center justify-between p-4.5 rounded-2xl border border-slate-200/80 bg-white shadow-2xs bento-card-interactive group cursor-pointer text-xs font-bold text-slate-700 hover:border-slate-300 hover:shadow-xs transition-all"
          >
            <span className="group-hover:text-blue-600 transition-colors">
              {customI18n?.faqSidebar
                ? customI18n.faqSidebar.hubBackLink
                : isKoLocale
                ? "전체 254+ 미디어 도구 허브 보기"
                : commonDict.faq?.hubBackLink || ""}
            </span>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-200" />
          </Link>
        </aside>
      </section>

      
    </div>
  );
}