/**
 * SNAP CUT Legal Dual-View Layout Component
 * ---------------------------------------------------------------------------
 * Provides an enterprise-grade Swiss White Bento viewer for legal documents:
 * 1. Single View (Standard Localized Document)
 * 2. Dual-View (Side-by-side: Localized Standard + English Master Original)
 * 3. 18-Language Prevailing Language Alert Banner
 * 4. 4 Jurisdiction-Specific Addenda (EU, Japan, Brazil, California)
 * ---------------------------------------------------------------------------
 */

import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Columns,
  FileCheck2,
  Globe2,
  Info,
  ShieldCheck,
  Split,
  ChevronRight,
  ExternalLink,
  Lock,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { TrustFooter } from "@/components/layout/trust-footer";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { isKoreanLocale } from "@/lib/community/community-i18n";
import {
  LegalDocumentData,
  PREVAILING_LANGUAGE_CLAUSES,
  JURISDICTION_ADDENDA,
  JurisdictionAddendum,
} from "@/data/legal-docs-spec";

interface LegalDualViewLayoutProps {
  document: LegalDocumentData;
  activeNavTab?: "privacy" | "terms" | "cookies";
}

export function LegalDualViewLayout({ document, activeNavTab = "privacy" }: LegalDualViewLayoutProps) {
  const { locale } = useTranslation();
  const dict = useCommonDict();
  const isKo = isKoreanLocale(locale);
  const sp = dict.subpages;
  const lg = sp?.legal;
  const currentLocale = locale || "ko";

  // Dual-view toggle state (persisted in localStorage)
  const [isDualView, setIsDualView] = useState<boolean>(() => {
    try {
      return localStorage.getItem("snapcut_legal_dual_view") === "true";
    } catch {
      return false;
    }
  });

  const toggleDualView = () => {
    setIsDualView((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("snapcut_legal_dual_view", String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  // Selected jurisdiction addendum tab
  const [activeAddendum, setActiveAddendum] = useState<JurisdictionAddendum>(JURISDICTION_ADDENDA[0]);

  // Prevailing clause for current locale
  const prevailingNotice =
    PREVAILING_LANGUAGE_CLAUSES[currentLocale] || PREVAILING_LANGUAGE_CLAUSES.en;
  const isEnglishOnly = currentLocale === "en";

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-900 flex flex-col justify-between selection:bg-orange-500/10 selection:text-[#FF4200]">
      <div
        className={`mx-auto px-4 sm:px-6 py-10 md:py-14 w-full transition-all duration-300 ${
          isDualView ? "max-w-7xl" : "max-w-4xl"
        }`}
      >
        {/* Navigation & Breadcrumb */}
        <div className="flex items-center justify-between mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {isKo ? "메인 홈으로 돌아가기" : (sp?.backToHome ?? "Back to Home")}
          </Link>

          {/* Quick legal tab switcher */}
          <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200/80 shadow-2xs text-xs">
            <Link
              to="/privacy"
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                activeNavTab === "privacy"
                  ? "bg-slate-900 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {isKo ? "개인정보 처리방침" : (lg?.navPrivacy ?? "Privacy Policy")}
            </Link>
            <Link
              to="/terms"
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                activeNavTab === "terms"
                  ? "bg-slate-900 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {isKo ? "서비스 이용약관" : (lg?.navTerms ?? "Terms of Service")}
            </Link>
            <Link
              to="/cookies"
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                activeNavTab === "cookies"
                  ? "bg-slate-900 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {isKo ? "쿠키 정책" : (lg?.navCookies ?? "Cookie Policy")}
            </Link>
          </div>
        </div>

        {/* Title Header with Dual-View Switch */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200/80 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/60 text-blue-700 text-xs font-semibold mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{document.badge}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {isKo ? document.koTitle : document.enTitle}{" "}
              {isKo && (
                <span className="text-slate-400 font-normal text-xl sm:text-2xl">
                  ({document.enTitle})
                </span>
              )}
            </h1>
            <p className="mt-2 text-xs text-slate-500 font-mono">
              {isKo
                ? `최종 개정일: ${document.lastUpdated} · HTTPS 전송 및 약 1시간 후 자동 삭제 원칙`
                : (lg?.lastUpdated || "Last Updated: {date} · HTTPS Transfer & ~1h Auto-Delete Policy").replace("{date}", document.lastUpdated)}
            </p>
          </div>

          {/* Dual-View Toggle Action */}
          <button
            type="button"
            onClick={toggleDualView}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all border cursor-pointer shrink-0 ${
              isDualView
                ? "bg-[#FF4200] text-white border-[#FF4200] shadow-sm hover:brightness-105"
                : "bg-white text-slate-700 hover:text-slate-900 border-slate-200/90 hover:border-slate-300 shadow-2xs"
            }`}
          >
            {isDualView ? (
              <>
                <Columns className="w-4 h-4" />
                <span>{isKo ? "영문 원문 나란히 보기 (Dual View) 활성화됨" : (lg?.dualActive ?? "Dual View Active")}</span>
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              </>
            ) : (
              <>
                <Split className="w-4 h-4 text-[#FF4200]" />
                <span>{isKo ? "영문 원문 함께 보기 (Dual View)" : (lg?.dualToggle ?? "Dual View")}</span>
              </>
            )}
          </button>
        </div>

        {/* 18-Language Prevailing Language Alert Banner (Section 3 of Spec) */}
        {!isEnglishOnly && (
          <div className="mb-8 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-950 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-start gap-2.5">
              <Globe2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-amber-900">
                  {isKo
                    ? `영문 원문 최우선 효력 고지 (Prevailing Language Notice · ${prevailingNotice.langName})`
                    : (lg?.prevailingTitle || "Prevailing Language Notice ({lang})").replace("{lang}", prevailingNotice.langName)}
                </p>
                <p className="text-amber-800 leading-relaxed mt-0.5">
                  {prevailingNotice.clause}
                </p>
              </div>
            </div>
            {!isDualView && (
              <button
                type="button"
                onClick={toggleDualView}
                className="inline-flex items-center gap-1 font-bold text-amber-900 hover:text-[#FF4200] shrink-0 underline decoration-amber-400 underline-offset-2 transition-colors cursor-pointer"
              >
                {isKo ? "영문 원문 나란히 열기" : (lg?.openDual ?? "Open Dual View")} <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}

        {/* Dual View Column Header */}
        {isDualView && (
          <div className="hidden lg:grid grid-cols-2 gap-6 mb-4 text-xs font-bold text-slate-500 uppercase tracking-wider px-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>한국어 기준본 (Korean Standard Version)</span>
            </div>
            <div className="flex items-center gap-2 text-blue-600">
              <span className="w-2 h-2 rounded-full bg-blue-600" />
              <span>English Master Original (Legal Prevailing Version)</span>
            </div>
          </div>
        )}

        {/* Main Document Body */}
        <div className="space-y-6">
          {document.sections.map((section, idx) => {
            if (isDualView) {
              return (
                <div
                  key={section.id}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch"
                >
                  {/* Left Column: Korean Standard */}
                  <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-6 sm:p-7 space-y-4 text-xs sm:text-sm leading-relaxed text-slate-700 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-slate-900 font-bold text-base sm:text-lg border-b border-slate-100 pb-3">
                        <span className="w-6 h-6 rounded-lg bg-emerald-500/10 text-emerald-600 font-mono text-xs flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <h2>{section.koTitle}</h2>
                      </div>
                      <div className="space-y-2.5">
                        {section.koContent.map((p, pIdx) => (
                          <p key={pIdx} className="leading-relaxed">
                            {p}
                          </p>
                        ))}
                      </div>
                    </div>
                    <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-400 font-mono flex items-center justify-between">
                      <span>KOREAN REFERENCE</span>
                      <span>SEC {idx + 1}</span>
                    </div>
                  </div>

                  {/* Right Column: English Master Original */}
                  <div className="bg-slate-900 text-slate-200 rounded-2xl border border-slate-800 shadow-2xs p-6 sm:p-7 space-y-4 text-xs sm:text-sm leading-relaxed flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-white font-bold text-base sm:text-lg border-b border-slate-800 pb-3">
                        <span className="w-6 h-6 rounded-lg bg-blue-500/20 text-blue-400 font-mono text-xs flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <h2>{section.enTitle}</h2>
                        <span className="ml-auto text-[10px] font-semibold bg-blue-600/30 text-blue-300 border border-blue-500/30 px-2 py-0.5 rounded-full">
                          PREVAILING
                        </span>
                      </div>
                      <div className="space-y-2.5 text-slate-300 font-sans">
                        {section.enContent.map((p, pIdx) => (
                          <p key={pIdx} className="leading-relaxed">
                            {p}
                          </p>
                        ))}
                      </div>
                    </div>
                    <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-500 font-mono flex items-center justify-between">
                      <span>ENGLISH MASTER</span>
                      <span>OFFICIAL TEXT</span>
                    </div>
                  </div>
                </div>
              );
            }

            // Single View (Standard)
            return (
              <div
                key={section.id}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-6 sm:p-8 space-y-4 text-xs sm:text-sm leading-relaxed text-slate-700"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2 text-slate-900 font-bold text-base sm:text-lg">
                    <span className="w-6 h-6 rounded-lg bg-slate-100 text-slate-700 font-mono text-xs flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <h2>{isKo ? section.koTitle : section.enTitle}</h2>
                  </div>
                  {isKo && (
                    <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">
                      {section.enTitle}
                    </span>
                  )}
                </div>
                <div className="space-y-2.5">
                  {(isKo ? section.koContent : section.enContent).map((p, pIdx) => (
                    <p key={pIdx} className="leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Jurisdiction Specific Addenda Section (Section 2 of Spec) */}
        <div className="mt-12 bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-6 sm:p-8 space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-base sm:text-lg mb-1">
              <Globe2 className="w-5 h-5 text-indigo-600" />
              <h2>{isKo ? "권역별 법적 특칙 (Jurisdiction-Specific Addenda)" : (lg?.addendaTitle ?? "Jurisdiction-Specific Addenda")}</h2>
            </div>
            <p className="text-xs text-slate-500">
              {isKo
                ? "Tier 1~2 주요 국가(유럽, 일본, 브라질, 미국) 거주 이용자의 강행법규 권리를 보장하는 현지 법률 특칙입니다."
                : lg?.addendaSub}
            </p>
          </div>

          {/* Region Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {JURISDICTION_ADDENDA.map((item) => {
              const displayRegion = isKo
                ? item.regionName
                : item.id === "eu"
                ? "EU / EEA"
                : item.id === "ja"
                ? "Japan"
                : item.id === "br"
                ? "Brazil"
                : "United States";
              const displayLaws = isKo
                ? item.laws
                : item.laws.replace(/[\uac00-\ud7a3]+/g, "").replace(/\s{2,}/g, " ").trim();
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveAddendum(item)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                    activeAddendum.id === item.id
                      ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                      : "bg-slate-50/70 hover:bg-slate-100/70 border-slate-200/80 text-slate-700"
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-base">
                    <span>{item.flag}</span>
                    <span className="text-xs font-bold truncate">{displayRegion}</span>
                  </div>
                  <span
                    className={`text-[10px] mt-1 truncate ${
                      activeAddendum.id === item.id ? "text-slate-300" : "text-slate-400"
                    }`}
                  >
                    {displayLaws}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Addendum Content Card */}
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-3 font-mono text-xs text-slate-700 leading-relaxed">
            <div className="flex items-center justify-between border-b border-slate-200/60 pb-2 text-slate-900 font-bold">
              <span>{activeAddendum.title}</span>
              <span className="text-[10px] bg-slate-200 text-slate-700 px-2 py-0.5 rounded-full font-sans">
                {isKo ? activeAddendum.laws : activeAddendum.laws.replace(/[\uac00-\ud7a3]+/g, "").trim()}
              </span>
            </div>
            <div className="space-y-2">
              {activeAddendum.content.map((c, i) => (
                <p key={i}>{c}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Legal Contact & Compliance Officer Card */}
        <div className="mt-8 p-6 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-600">
          <div className="space-y-1">
            <p className="font-bold text-slate-900 text-sm">
              SNAP CUT Legal & Compliance Oversight Team
            </p>
            <p className="text-slate-500">
              {isKo ? (
                <>공식 법무 문의: <code>legal@snapcut.io</code> · 개인정보 보호 책임: <code>privacy@snapcut.io</code></>
              ) : (
                lg?.legalContact ?? "Legal: legal@snapcut.io · Privacy: privacy@snapcut.io"
              )}
            </p>
            <p className="text-slate-400 text-[11px]">
              {isKo
                ? "접수일로부터 영업일 기준 3일 이내 신속 접수 및 회신 (GDPR Article 12 & PIPA 제30조 준수)"
                : lg?.slaText}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/about"
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium transition-colors"
            >
              About SNAP CUT
            </Link>
          </div>
        </div>
      </div>

      <TrustFooter />
    </div>
  );
}

