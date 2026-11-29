import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Cookie,
  Cpu,
  Download,
  ExternalLink,
  EyeOff,
  FileCheck2,
  FileText,
  Globe2,
  HelpCircle,
  Layers,
  Lock,
  Mail,
  MessageSquare,
  Scale,
  Send,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { SnapCutSymbol } from "@/components/brand/snap-cut-logo";
import {
  LegalDocumentData,
  PREVAILING_LANGUAGE_CLAUSES,
  JURISDICTION_ADDENDA,
  JurisdictionAddendum,
  PRIVACY_POLICY_DOC,
  TERMS_OF_SERVICE_DOC,
  COOKIE_POLICY_DOC,
} from "@/data/legal-docs-spec";
import { Columns, Split, ChevronRight } from "lucide-react";
import { useEffect } from "react";
import { FaqAccordion, type FaqItem } from "@/components/common/faq-accordion";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { isKoreanLocale } from "@/lib/community/community-i18n";

/* ------------------------------------------------------------------ */
/* Shared Document Layout Shell (정통 워드/서류 A4 포맷 캔버스)          */
/* ------------------------------------------------------------------ */
function DocumentPaper({
  docCategory,
  docNumber,
  title,
  subtitle,
  lastUpdated,
  legalDoc,
  children,
}: {
  docCategory: string;
  docNumber: string;
  title: string;
  subtitle?: string;
  lastUpdated: string;
  legalDoc?: LegalDocumentData;
  children?: React.ReactNode;
}) {
  const { locale } = useTranslation();
  const dict = useCommonDict();
  const isKo = isKoreanLocale(locale);
  const lg = dict.subpages?.legal;
  const currentLocale = locale || "ko";

  const [isDualView, setIsDualView] = useState<boolean>(() => {
    try {
      return localStorage.getItem("snapcut_legal_dual_view") === "true";
    } catch {
      return false;
    }
  });

  const [activeAddendum, setActiveAddendum] = useState<JurisdictionAddendum>(JURISDICTION_ADDENDA[0]);

  const toggleDualView = () => {
    setIsDualView((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("snapcut_legal_dual_view", String(next));
        window.dispatchEvent(
          new CustomEvent("snapcut-dual-view-change", { detail: { isDualView: next } })
        );
      } catch {
        // ignore
      }
      return next;
    });
  };

  useEffect(() => {
    if (legalDoc) {
      window.dispatchEvent(
        new CustomEvent("snapcut-dual-view-change", { detail: { isDualView } })
      );
    }
  }, [legalDoc, isDualView]);

  const prevailingNotice =
    PREVAILING_LANGUAGE_CLAUSES[currentLocale] || PREVAILING_LANGUAGE_CLAUSES.en;
  const isEnglishOnly = currentLocale === "en";

  return (
    <article className="w-full bg-white dark:bg-[#16181d] rounded-2xl border border-slate-200/90 dark:border-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.03)] dark:shadow-none overflow-hidden transition-all duration-300">
      {/* 1. Document Official Top Header Strip (워드 공문서 상단 규격) */}
      <header className="px-6 sm:px-12 pt-8 sm:pt-12 pb-6 border-b border-slate-200/70 dark:border-white/10 bg-slate-50/50 dark:bg-white/[0.02]">
        <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-slate-400 dark:text-slate-500 mb-4 pb-3 border-b border-slate-200/60 dark:border-white/5">
          <div className="flex items-center gap-2">
            <SnapCutSymbol className="w-3.5 h-3.5" />
            <span className="font-bold tracking-wider text-slate-700 dark:text-slate-300 uppercase">
              SNAP CUT OFFICIAL ARCHITECTURE
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span>DOC NO: {docNumber}</span>
            <span>·</span>
            <span>VER: 2.1 (WEB ENGINE)</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#FF4200]/10 text-[#FF4200] text-[11px] font-mono font-bold self-start">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF4200]" />
            <span>{docCategory}</span>
          </div>

          {/* Legal Document: Dual-View Switch Button */}
          {legalDoc && (
            <button
              type="button"
              onClick={toggleDualView}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border cursor-pointer ${
                isDualView
                  ? "bg-[#FF4200] text-white border-[#FF4200] shadow-xs"
                  : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-slate-900 border-slate-200/90 dark:border-slate-700 shadow-2xs"
              }`}
            >
              {isDualView ? (
                <>
                  <Columns className="w-3.5 h-3.5" />
                  <span>{isKo ? "Dual View 활성화 (영문 원문 나란히 보기)" : (lg?.dualActive ?? "Dual View Active (English Master Side-by-Side)")}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                </>
              ) : (
                <>
                  <Split className="w-3.5 h-3.5 text-[#FF4200]" />
                  <span>{isKo ? "영문 원문 함께 보기 (Dual View)" : (lg?.dualToggle ?? "Dual View (English Master)")}</span>
                </>
              )}
            </button>
          )}
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-snug mt-3">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-2.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
            {subtitle}
          </p>
        )}

        <div className="mt-5 pt-3.5 border-t border-slate-200/60 dark:border-white/5 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex items-center gap-1.5 font-mono">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>{isKo ? `최종 개정일: ${lastUpdated}` : `${lg?.lastUpdatedPrefix ?? "Last Updated"}: ${lastUpdated}`}</span>
          </div>
          <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-200/60 dark:border-emerald-800/40">
            {isKo ? "✓ 처리 방식·자동 삭제 기준 안내" : (lg?.verifiedBadge ?? "✓ Processing & Auto-Delete Policy")}
          </span>
        </div>

        {/* 18-Language Prevailing Notice Banner for Legal Docs */}
        {legalDoc && !isEnglishOnly && (
          <div className="mt-4 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-950 dark:text-amber-200 text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
            <div className="flex items-start gap-2">
              <Globe2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-amber-900 dark:text-amber-100">
                  {isKo
                    ? `영문 원문 최우선 효력 고지 (Prevailing Language Notice · ${prevailingNotice.langName})`
                    : `Prevailing Language Notice (${prevailingNotice.langName})`}
                </p>
                <p className="text-amber-800 dark:text-amber-300 leading-relaxed text-[11px] mt-0.5">
                  {prevailingNotice.clause}
                </p>
              </div>
            </div>
            {!isDualView && (
              <button
                type="button"
                onClick={toggleDualView}
                className="inline-flex items-center gap-1 font-bold text-amber-900 dark:text-amber-200 hover:text-[#FF4200] shrink-0 underline decoration-amber-400 text-xs transition-colors cursor-pointer"
              >
                {isKo ? "영문 원문 나란히 열기" : (lg?.openDual ?? "Open Dual View")} <ChevronRight className="w-3 h-3" />
              </button>
            )}
          </div>
        )}
      </header>

      {/* 2. Document Body Flow */}
      <div className="px-6 sm:px-12 py-8 sm:py-12 space-y-8 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
        {legalDoc ? (
          <>
            {isDualView && (
              <div className="hidden lg:grid grid-cols-2 gap-6 mb-2 text-xs font-bold text-slate-500 uppercase tracking-wider px-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>{isKo ? "한국어 공문서 기준본 (Korean Standard)" : (lg?.localizedStandard ?? "Localized Reference")}</span>
                </div>
                <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                  <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400" />
                  <span>English Master Original (Legal Prevailing Version)</span>
                </div>
              </div>
            )}

            <div className="space-y-6">
              {legalDoc.sections.map((section, idx) => {
                if (isDualView) {
                  return (
                    <div
                      key={section.id}
                      className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch"
                    >
                      {/* Left: Korean or Localized Reference */}
                      <div className="p-5 sm:p-6 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/50 dark:bg-white/[0.02] space-y-3 flex flex-col justify-between">
                        <div className="space-y-2.5">
                          <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm sm:text-base border-b border-slate-200/60 dark:border-white/10 pb-2">
                            <span className="w-5 h-5 rounded bg-emerald-500/10 text-emerald-600 font-mono text-xs flex items-center justify-center shrink-0">
                              {idx + 1}
                            </span>
                            <h2>{isKo ? section.koTitle : section.enTitle}</h2>
                          </div>
                          {(isKo ? section.koContent : section.enContent).map((p, pIdx) => (
                            <p key={pIdx} className="leading-relaxed text-xs sm:text-sm text-slate-700 dark:text-slate-300 break-keep">
                              {p}
                            </p>
                          ))}
                        </div>
                        <div className="pt-2 border-t border-slate-200/60 dark:border-white/5 text-[10px] text-slate-400 font-mono flex items-center justify-between">
                          <span>{isKo ? "KOREAN REFERENCE" : "OFFICIAL REFERENCE"}</span>
                          <span>SEC {idx + 1}</span>
                        </div>
                      </div>

                      {/* Right: English Master Original */}
                      <div className="p-5 sm:p-6 rounded-xl border border-slate-800 bg-slate-900 text-slate-200 space-y-3 flex flex-col justify-between">
                        <div className="space-y-2.5">
                          <div className="flex items-center gap-2 text-white font-bold text-sm sm:text-base border-b border-slate-800 pb-2">
                            <span className="w-5 h-5 rounded bg-blue-500/20 text-blue-400 font-mono text-xs flex items-center justify-center shrink-0">
                              {idx + 1}
                            </span>
                            <h2>{section.enTitle}</h2>
                            <span className="ml-auto text-[9px] font-semibold bg-blue-600/30 text-blue-300 border border-blue-500/30 px-1.5 py-0.5 rounded">
                              PREVAILING
                            </span>
                          </div>
                          {section.enContent.map((p, pIdx) => (
                            <p key={pIdx} className="leading-relaxed text-xs sm:text-sm text-slate-300 hyphens-auto">
                              {p}
                            </p>
                          ))}
                        </div>
                        <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-500 font-mono flex items-center justify-between">
                          <span>ENGLISH MASTER</span>
                          <span>OFFICIAL TEXT</span>
                        </div>
                      </div>
                    </div>
                  );
                }

                // Single View (A4 서류 양식)
                return (
                  <section key={section.id} className="space-y-3 pt-5 first:pt-0 border-t border-slate-200/60 dark:border-white/10 first:border-t-0">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-base">
                        <span className="w-5 h-5 rounded bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300 font-mono text-xs flex items-center justify-center shrink-0">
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
                    <div className="space-y-2 pl-7">
                      {(isKo ? section.koContent : section.enContent).map((p, pIdx) => (
                        <p key={pIdx} className="leading-relaxed">
                          {p}
                        </p>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>

            {/* Jurisdiction-Specific Addenda (4대 권역 특칙 부록) */}
            <div className="mt-10 pt-8 border-t border-slate-200/80 dark:border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm sm:text-base">
                  <Globe2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  <h3>{isKo ? "권역별 법적 특칙 부록 (Jurisdiction-Specific Addenda)" : (lg?.addendaTitle ?? "Jurisdiction-Specific Addenda")}</h3>
                </div>
                <span className="text-[11px] font-mono text-slate-400">APPENDIX A</span>
              </div>
              <p className="text-xs text-slate-500">
                {isKo
                  ? "Tier 1~2 주요 권역(유럽, 일본, 브라질, 미국 캘리포니아) 거주 이용자의 강행규정을 준수하는 공식 법률 부록입니다."
                  : (lg?.addendaDesc ?? "Official statutory compliance addenda for users in EU/EEA, Japan, Brazil, and California (USA).")}
              </p>

              {/* 4대 권역 탭 */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                {JURISDICTION_ADDENDA.map((item) => {
                  const cleanRegion = isKo
                    ? item.regionName
                    : (item.regionName.match(/\(([^)]+)\)/)?.[1] || item.regionName);
                  const cleanLaws = isKo
                    ? item.laws
                    : item.laws.replace(/\s*\([^)]*[가-힣]+[^)]*\)/g, "").replace(/[가-힣]+/g, "").trim();
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveAddendum(item)}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                        activeAddendum.id === item.id
                          ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white shadow-xs"
                          : "bg-slate-50 dark:bg-white/[0.02] hover:bg-slate-100 dark:hover:bg-white/[0.05] border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-300"
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-sm">
                        <span>{item.flag}</span>
                        <span className="text-xs font-bold truncate">{cleanRegion}</span>
                      </div>
                      <span
                        className={`text-[9px] mt-1 truncate ${
                          activeAddendum.id === item.id ? "text-slate-300 dark:text-slate-600" : "text-slate-400"
                        }`}
                      >
                        {cleanLaws}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* 선택된 권역 내용 */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/10 space-y-2.5 font-mono text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-white/10 pb-2 text-slate-900 dark:text-white font-bold">
                  <span>
                    {isKo
                      ? activeAddendum.title
                      : activeAddendum.laws.replace(/\s*\([^)]*[가-힣]+[^)]*\)/g, "").replace(/[가-힣]+/g, "").trim()}
                  </span>
                  <span className="text-[10px] bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-full font-sans">
                    {isKo
                      ? activeAddendum.laws
                      : activeAddendum.laws.replace(/\s*\([^)]*[가-힣]+[^)]*\)/g, "").replace(/[가-힣]+/g, "").trim()}
                  </span>
                </div>
                <div className="space-y-1.5">
                  {activeAddendum.content.map((c, i) => (
                    <p key={i}>
                      {isKo
                        ? c
                        : c.replace(/[가-힣]+/g, "").trim() ||
                          activeAddendum.laws.replace(/\s*\([^)]*[가-힣]+[^)]*\)/g, "").replace(/[가-힣]+/g, "").trim()}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </>
        ) : (
          children
        )}
      </div>

      {/* 3. Document Footer Sign-off (문서 하단 검증 인장) */}
      <footer className="px-6 sm:px-12 py-6 bg-slate-50/60 dark:bg-white/[0.015] border-t border-slate-200/70 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400 font-mono">
        <p>© 2026 SNAP CUT Architecture Core. All Rights Reserved.</p>
        <p className="text-slate-500 dark:text-slate-400 font-semibold">
          Certified by AGPLv3 Open-Source Engine
        </p>
      </footer>
    </article>
  );
}
/* ------------------------------------------------------------------ */
/* 1. Inline About View (서비스 소개)                                  */
/* ------------------------------------------------------------------ */
export function InlineAboutView() {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);

  if (!isKo) {
    return (
      <DocumentPaper
        docCategory="ABOUT SNAP CUT"
        docNumber="SC-WP-2026-01"
        title="About SNAP CUT"
        subtitle="Web-based media conversion and editing utility suite for images, PDFs, video, audio, and files"
        lastUpdated="2026-11-23"
      >
        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 pb-2 border-b border-slate-200/80 dark:border-white/10">
            <span className="text-[#FF4200] font-mono text-sm">01.</span>
            <span>Service Overview</span>
          </h2>
          <p className="leading-relaxed">
            SNAP CUT provides web-based tools for converting and editing images, PDFs, audio, video, and archive files directly from a browser without installing desktop software.
          </p>
          <p className="leading-relaxed">
            Most tools transmit files over encrypted HTTPS to SNAP CUT servers for processing, and uploaded and output files are stored for approximately 1 hour to provide downloads before being automatically deleted sequentially. Select tools (perspective crop, QR generation, and PDF signing) run locally in the browser.
          </p>
        </section>
      </DocumentPaper>
    );
  }

  return (
    <DocumentPaper
      docCategory="ABOUT SNAP CUT"
      docNumber="SC-WP-2026-01"
      title="SNAP CUT 서비스 소개"
      subtitle="이미지, PDF, 동영상, 오디오, 파일 변환 및 편집을 지원하는 웹 미디어 도구"
      lastUpdated="2026년 11월 23일"
    >
      <section className="space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 pb-2 border-b border-slate-200/80 dark:border-white/10">
          <span className="text-[#FF4200] font-mono text-sm">01.</span>
          <span>서비스 개요</span>
        </h2>
        <p className="leading-relaxed">
          <strong className="text-slate-900 dark:text-white font-semibold">SNAP CUT</strong>은 별도 프로그램 설치 없이 웹 브라우저에서 이미지, PDF, 오디오, 동영상 및 파일 포맷 변환과 편집 작업을 수행할 수 있는 웹 미디어 도구입니다.
        </p>
        <p className="leading-relaxed">
          대부분의 도구는 암호화(HTTPS) 전송을 통해 SNAP CUT 서버에서 파일을 처리하며, 업로드 및 결과 파일은 다운로드 제공을 위해 약 1시간 보관된 후 순차적으로 자동 삭제됩니다. 일부 도구(원근 보정·QR 생성·PDF 서명)는 브라우저 내부에서 직접 처리됩니다.
        </p>
      </section>

      <section className="space-y-2 pt-2">
        <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 pb-2 border-b border-slate-200/80 dark:border-white/10">
          <span className="text-[#FF4200] font-mono text-sm">02.</span>
          <span>오픈소스 라이선스 고지</span>
        </h2>
        <p className="leading-relaxed">
          본 서비스의 코어 미디어 엔진은 <strong>GNU Affero General Public License v3.0 (AGPLv3)</strong> 라이선스를 따르며, 타사 상표와 무관한 독립 프로젝트입니다.
        </p>
      </section>
    </DocumentPaper>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Inline Architecture View (파일 보안 및 처리 안내)                */
/* ------------------------------------------------------------------ */
export function InlineArchitectureView() {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);

  if (!isKo) {
    return (
      <DocumentPaper
        docCategory="FILE SECURITY & PROCESSING"
        docNumber="SC-ARCH-2026-02"
        title="File Processing & Retention Overview"
        subtitle="How SNAP CUT transmits, processes, and automatically deletes uploaded and output files"
        lastUpdated="2026-11-23"
      >
        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 pb-2 border-b border-slate-200/80 dark:border-white/10">
            <span className="text-[#FF4200] font-mono text-sm">01.</span>
            <span>Processing & Automatic Deletion</span>
          </h2>
          <p className="leading-relaxed">
            Most SNAP CUT tools process files on our servers via encrypted HTTPS transmission. Uploaded and output files are stored for approximately 1 hour to provide downloads and then automatically deleted sequentially.
          </p>
          <p className="leading-relaxed">
            Select tools (perspective crop, QR generation, and PDF signing) run locally within your browser. Background removal attempts in-browser WebGPU processing on supported browsers and falls back to SNAP CUT servers when unsupported, on high-quality options, or on timeout.
          </p>
        </section>
      </DocumentPaper>
    );
  }

  return (
    <DocumentPaper
      docCategory="FILE SECURITY & PROCESSING"
      docNumber="SC-ARCH-2026-02"
      title="파일 보안 및 처리 안내"
      subtitle="SNAP CUT의 파일 전송, 처리 방식 및 자동 삭제 보관 정책 안내"
      lastUpdated="2026년 11월 23일"
    >
      <section className="space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 pb-2 border-b border-slate-200/80 dark:border-white/10">
          <span className="text-[#FF4200] font-mono text-sm">01.</span>
          <span>파일 처리 방식 및 자동 삭제 기준</span>
        </h2>
        <div className="p-4 rounded-xl border border-emerald-200/80 dark:border-emerald-900/50 bg-emerald-50/60 dark:bg-emerald-950/20 text-xs text-emerald-950 dark:text-emerald-200 space-y-1.5">
          <p className="font-bold flex items-center gap-1.5 text-emerald-900 dark:text-emerald-100">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>암호화 전송 및 약 1시간 보관 후 순차 자동 삭제</span>
          </p>
          <p className="leading-relaxed">
            대부분의 변환·편집 도구는 암호화(HTTPS) 전송을 통해 SNAP CUT 서버에서 처리되며, 업로드 및 결과 파일은 다운로드 제공을 위해 <strong>약 1시간 보관된 후 순차적으로 자동 삭제</strong>됩니다.
          </p>
        </div>
        <p className="leading-relaxed">
          일부 도구(원근 보정, QR 생성, PDF 서명)는 브라우저 내부에서 직접 처리됩니다. 배경 제거 도구는 지원 브라우저(WebGPU)에서 기기 내 처리를 시도하며, 미지원 환경·고품질 옵션·시간 초과 시 SNAP CUT 서버로 전송되어 처리됩니다.
        </p>
      </section>
    </DocumentPaper>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Inline Guide View (254+ 공식 가이드 - Official OS Guide)        */
/* ------------------------------------------------------------------ */
export function InlineGuideView() {
  const { locale } = useTranslation();
  const dict = useCommonDict();
  const isKo = isKoreanLocale(locale);
  const gd = dict.subpages?.guide;
  const fallbackFaqs = dict.faq?.fallbackFaqs || [];

  if (!isKo) {
    const localizedFaqs: FaqItem[] = fallbackFaqs.map((f) => ({ question: f.question, answer: f.answer }));
    return (
      <DocumentPaper
        docCategory="OFFICIAL MEDIA GUIDE"
        docNumber="SC-GD-2026-01"
        title={gd?.heroTitle ?? "SNAP CUT Official Media Tools Guide"}
        subtitle={gd?.heroSubtitle ?? "Guide to image, video, audio, and PDF conversion and editing tools"}
        lastUpdated="2026-11-23"
      >
        <section className="p-5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 space-y-2">
          <p className="text-sm font-bold text-slate-900 dark:text-white">
            {gd?.tldrTitle ?? "SNAP CUT provides web-based tools for images, video, audio, PDFs, and archive files."}
          </p>
          <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-400 list-disc pl-5">
            <li>{gd?.point1 ?? "Retention Policy: Uploaded and output files sent to our servers are stored for approximately 1 hour and then automatically deleted sequentially."}</li>
            <li>{gd?.point2 ?? "Daily Free Quota: Single tasks are available within the daily free quota, with optional passes for batch processing."}</li>
            <li>{gd?.point3 ?? "Multi-Step Chaining: Combine tools into repeatable workflows in the Automation Builder (/automate)."}</li>
          </ul>
        </section>
        {localizedFaqs.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              {gd?.faqTitle ?? "Frequently Asked Questions"}
            </h2>
            <FaqAccordion faqs={localizedFaqs} />
          </section>
        )}
      </DocumentPaper>
    );
  }

  const guideFaqs: FaqItem[] = [
    {
      question: "스냅컷(SNAP CUT)은 무료로 이용할 수 있나요?",
      answer:
        "기본 단일 작업은 일일 무료 횟수 내에서 이용할 수 있으며, 여러 파일 일괄 처리가 필요한 경우 확장 패스를 선택할 수 있습니다.",
    },
    {
      question: "업로드한 미디어 파일은 서버에 계속 보관되나요?",
      answer:
        "아닙니다. 대부분의 도구는 암호화(HTTPS) 전송을 통해 SNAP CUT 서버에서 처리되며, 업로드 및 결과 파일은 다운로드 제공을 위해 약 1시간 보관된 후 순차적으로 자동 삭제됩니다. 일부 도구(원근 보정·QR 생성·PDF 서명)는 브라우저 내부에서 처리됩니다.",
    },
    {
      question: "무료 이용 시 원본 해상도가 강제로 축소되나요?",
      answer:
        "선택한 출력 포맷과 옵션에 맞춰 원본 비율을 유지한 결과물로 내려받을 수 있습니다.",
    },
    {
      question: "하루 이용 횟수 제한이 있나요?",
      answer:
        "기본 단일 작업은 일일 무료 횟수(비로그인 10회 / 로그인 25회) 내에서 이용할 수 있으며, 패스 이용 기간 동안에는 일일 횟수 제한이 해제됩니다.",
    },
    {
      question: "아이폰 Safari, 갤럭시 Chrome 등 모바일 환경에서도 작동하나요?",
      answer:
        "네, 모바일 웹 브라우저에서 별도 앱 설치 없이 바로 접속해 이미지·PDF·미디어 도구를 이용할 수 있습니다.",
    },
    {
      question: "배경을 제거한 뒤 다른 도구로 연속 작업할 수 있나요?",
      answer:
        "네, 파이프라인 자동화(/automate) 기능을 통해 여러 변환 단계를 순서대로 연결해 실행할 수 있습니다.",
    },
    {
      question: "일반 사진 외에 도장 직인이나 손글씨 서명도 배경 투명화가 가능한가요?",
      answer:
        "네, 종이에 찍힌 도장이나 자필 서명을 촬영해 올리면 배경을 투명 PNG로 분리해 문서 편집에 활용할 수 있습니다.",
    },
    {
      question: "원하는 도구를 가장 빠르게 찾는 방법은 무엇인가요?",
      answer:
        "메인 상단의 검색창에 '배경 제거', '워터마크', 'PDF', 'GIF' 등 키워드를 입력해 이동하거나, 카테고리 탭에서 원하는 도구를 선택할 수 있습니다.",
    },
  ];

  return (
    <DocumentPaper
      docCategory="OFFICIAL GUIDE & SPECIFICATION"
      docNumber="SC-GD-2026-00"
      title="스냅컷 웹 사진·동영상·PDF 변환 및 편집 도구 종합 가이드"
      subtitle="이미지, 동영상, 오디오, PDF 변환 도구 사용법 및 파일 자동 삭제 정책 안내"
      lastUpdated="2026년 11월 23일"
    >
      {/* TL;DR Capsule */}
      <section className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-orange-50/80 via-white to-orange-50/30 dark:from-orange-950/20 dark:via-transparent dark:to-orange-950/10 border-l-4 border-[#FF4200] border border-orange-200/60 dark:border-orange-500/20 shadow-2xs space-y-3">
        <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
          💡 <strong>한 줄 요약:</strong> 스냅컷(SNAP CUT)은 별도 프로그램 설치 없이 웹 브라우저에서 이미지·동영상·오디오·PDF·파일 변환 및 편집을 지원하는 웹 미디어 도구입니다.
        </p>
        <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 space-y-1.5 pt-2 border-t border-orange-100 dark:border-white/5">
          <p className="font-semibold text-slate-800 dark:text-slate-200">핵심 안내:</p>
          <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-400">
            <li><strong>암호화 전송 및 자동 삭제:</strong> 서버로 전송된 업로드 및 결과 파일은 다운로드 제공을 위해 약 1시간 보관된 후 순차적으로 자동 삭제됩니다.</li>
            <li><strong>일일 무료 제공 및 확장 패스:</strong> 기본 단일 작업은 일일 무료 횟수 내에서 이용할 수 있으며, 여러 파일 일괄 처리가 필요한 경우 패스를 선택할 수 있습니다.</li>
            <li><strong>파이프라인 연속 작업:</strong> 배경 제거, 리사이즈, 워터마크, 포맷 변환 등 여러 단계를 파이프라인(/automate)으로 연결해 실행할 수 있습니다.</li>
          </ul>
        </div>
      </section>

      {/* 서론 */}
      <section className="space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        <p>
          디지털 콘텐츠 제작과 쇼핑몰 상품 등록 과정에서는 이미지 리사이즈, 배경 제거, 포맷 변환, PDF 정리 등 반복적인 미디어 가공 작업이 자주 발생합니다.
          SNAP CUT은 별도 데스크톱 프로그램을 설치하지 않고 웹 브라우저에서 필요한 도구를 바로 실행할 수 있도록 구성했습니다.
        </p>
        <p>
          대부분의 도구는 암호화(HTTPS) 전송을 통해 SNAP CUT 서버에서 파일을 처리하며, 업로드 및 결과 파일은 다운로드 제공을 위해 약 1시간 보관된 후 순차적으로 자동 삭제됩니다.
          일부 도구(원근 보정·QR 생성·PDF 서명)는 브라우저 내부에서 직접 처리됩니다.
        </p>
      </section>

      {/* Section 1: 5대 모달리티 & 24개 카테고리 완전 명세표 */}
      <section className="space-y-4 pt-2">
        <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 pb-2 border-b border-slate-200/80 dark:border-white/10">
          <span className="text-[#FF4200] font-mono text-sm">01.</span>
          <span>5대 모달리티 & 24개 카테고리 핵심 도구 생태계 심층 명세</span>
        </h2>

        <div className="overflow-x-auto rounded-xl border border-slate-200/80 dark:border-white/10">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-100/80 dark:bg-slate-800/60 text-slate-800 dark:text-slate-200 font-bold border-b border-slate-200/80 dark:border-white/10">
              <tr>
                <th className="p-3">모달리티 (Modality)</th>
                <th className="p-3">카테고리 규모</th>
                <th className="p-3">핵심 세부 기능군</th>
                <th className="p-3">연산 가속 엔진</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5 text-slate-600 dark:text-slate-400 text-[11px]">
              <tr>
                <td className="p-3 font-bold text-slate-900 dark:text-white">Image (이미지)</td>
                <td className="p-3">8개 카테고리 (84개 도구)</td>
                <td className="p-3">누끼제거(BiRefNet), 리사이즈, 포맷 변환, 사진 복원, 워터마크</td>
                <td className="p-3 font-mono font-semibold text-emerald-600 dark:text-emerald-400">Sharp / Hybrid AI</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900 dark:text-white">Video (동영상)</td>
                <td className="p-3">5개 카테고리 (48개 도구)</td>
                <td className="p-3">FFmpeg 컷편집, MP4/WebM/GIF 변환, 자막 추출, EXIF 삭제</td>
                <td className="p-3 font-mono font-semibold text-emerald-600 dark:text-emerald-400">FFmpeg Server Core</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900 dark:text-white">Audio (오디오)</td>
                <td className="p-3">4개 카테고리 (36개 도구)</td>
                <td className="p-3">파형 시각화, 노이즈 캔슬링, MP3/WAV/FLAC 변환, 볼륨 정규화</td>
                <td className="p-3 font-mono font-semibold text-emerald-600 dark:text-emerald-400">서버 오디오 처리 (FFmpeg)</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900 dark:text-white">PDF & Documents</td>
                <td className="p-3">5개 카테고리 (52개 도구)</td>
                <td className="p-3">암호 잠금/해제, 다중 병합/분할, 전자서명 날인, 이미지 변환</td>
                <td className="p-3 font-mono font-semibold text-emerald-600 dark:text-emerald-400">서버 PDF 처리 (서명은 브라우저)</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900 dark:text-white">Files & Archives</td>
                <td className="p-3">2개 카테고리 (22개 도구)</td>
                <td className="p-3">MD5/SHA-256 해시 검증, ZIP/7z 압축 및 풀기</td>
                <td className="p-3 font-mono font-semibold text-emerald-600 dark:text-emerald-400">서버 파일·압축 처리</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 3: 4단계 연속 체이닝 실전 워크플로우 */}
      <section className="space-y-4 pt-2">
        <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 pb-2 border-b border-slate-200/80 dark:border-white/10">
          <span className="text-[#FF4200] font-mono text-sm">03.</span>
          <span>4단계 연속 도구 체이닝(Chaining) 실전 워크플로우</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="p-4 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/50 dark:bg-white/[0.02] space-y-1.5">
            <span className="text-xs font-mono font-bold text-[#FF4200]">STEP 01</span>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">초정밀 AI 누끼 분리</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              AI 세그멘테이션 모델을 통해 인물·반려동물·상품의 외곽선을 투명 배경 PNG로 분리합니다.
            </p>
          </div>
          <div className="p-4 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/50 dark:bg-white/[0.02] space-y-1.5">
            <span className="text-xs font-mono font-bold text-[#FF4200]">STEP 02</span>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">스마트스토어 표준 규격 리사이즈</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              쿠팡·스마트스토어 권장 해상도(1000x1000px 등)에 맞춰 픽셀 깨짐 없이 종횡비 고정 리사이즈를 즉시 연동합니다.
            </p>
          </div>
          <div className="p-4 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/50 dark:bg-white/[0.02] space-y-1.5">
            <span className="text-xs font-mono font-bold text-[#FF4200]">STEP 03</span>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">브랜드 도장 및 서명 날인</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              자사 로고나 투명 직인을 드래그하여 적정 투명도로 합성함으로써 상세페이지 이미지 무단 도용을 효과적으로 예방합니다.
            </p>
          </div>
          <div className="p-4 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/50 dark:bg-white/[0.02] space-y-1.5">
            <span className="text-xs font-mono font-bold text-[#FF4200]">STEP 04</span>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">차세대 WebP 고효율 용량 압축</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              PNG 대비 용량을 70% 이상 다이어트하여 모바일 로딩 속도를 극대화하는 WebP 포맷으로 최종 내보내기를 완료합니다.
            </p>
          </div>
        </div>
      </section>

      {/* Section 5: FAQs */}
      <section className="space-y-4 pt-2">
        <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 pb-2 border-b border-slate-200/80 dark:border-white/10">
          <span className="text-[#FF4200] font-mono text-sm">03.</span>
          <span>SNAP CUT 자주 묻는 질문 (FAQ)</span>
        </h2>
        <FaqAccordion faqs={guideFaqs} />
      </section>
    </DocumentPaper>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Inline Contact View (고객 지원 및 기술 문의 신청 서식)           */
/* ------------------------------------------------------------------ */
export function InlineContactView() {
  const { locale } = useTranslation();
  const dict = useCommonDict();
  const isKo = isKoreanLocale(locale);
  const ct = dict.subpages?.contact;
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    category: "bug",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.message) return;
    setSubmitted(true);
  };

  if (!isKo) {
    return (
      <DocumentPaper
        docCategory="SUPPORT & INQUIRY"
        docNumber="SC-CT-2026-01"
        title={ct?.heroTitle ?? "Support & Technical Inquiry"}
        subtitle={ct?.heroSubtitle ?? "Bug reports, enterprise deployment, and partnership inquiries"}
        lastUpdated="2026-09-23"
      >
        {submitted ? (
          <div className="p-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
            <h3 className="text-base font-bold text-slate-900">{ct?.sentTitle ?? "Inquiry Received"}</h3>
            <p className="text-xs text-slate-600">{ct?.sentDesc ?? "Thank you. Our team will respond within 1-2 business days."}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder={ct?.namePlaceholder ?? "Your Name"}
                value={formData.name}
                onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-xs"
              />
              <input
                type="email"
                required
                placeholder={ct?.emailPlaceholder ?? "Email Address"}
                value={formData.email}
                onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-xs"
              />
            </div>
            <input
              type="text"
              placeholder={ct?.subjectPlaceholder ?? "Subject"}
              value={formData.subject}
              onChange={(e) => setFormData((p) => ({ ...p, subject: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-xs"
            />
            <textarea
              required
              rows={4}
              placeholder={ct?.messagePlaceholder ?? "Describe your inquiry..."}
              value={formData.message}
              onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-xs"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FF4200] text-white text-xs font-bold cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{ct?.submitBtn ?? "Send Inquiry"}</span>
            </button>
          </form>
        )}
      </DocumentPaper>
    );
  }

  return (
    <DocumentPaper
      docCategory="SUPPORT & INQUIRY FORM"
      docNumber="SC-SUP-2026-02"
      title="고객 지원 및 기술 문의 신청서"
      subtitle="기능 제안, 버그 리포트, 사내 도입 및 파트너십 문의를 위한 공식 양식"
      lastUpdated="2026년 9월 23일"
    >
      {/* 채널 안내 요약 */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="p-3.5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/50 dark:bg-white/[0.02]">
          <div className="flex items-center gap-2 text-slate-800 dark:text-slate-200 font-bold text-xs mb-1">
            <Mail className="w-3.5 h-3.5 text-[#FF4200]" />
            <span>기술 지원 담당 이메일</span>
          </div>
          <p className="text-xs font-mono text-[#FF4200]">support@snapcut.io</p>
          <p className="text-[11px] text-slate-400 mt-1">영업일 기준 24시간 내 엔지니어 직접 회신</p>
        </div>

        <div className="p-3.5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/50 dark:bg-white/[0.02]">
          <div className="flex items-center gap-2 text-slate-800 dark:text-slate-200 font-bold text-xs mb-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>엔터프라이즈 / 폐쇄망 도입</span>
          </div>
          <p className="text-xs font-mono text-emerald-600 dark:text-emerald-400">enterprise@snapcut.io</p>
          <p className="text-[11px] text-slate-400 mt-1">사내 온프레미스 패키지 및 보안 검증 지원</p>
        </div>
      </section>

      {/* 세로형 워드 공식 신청 폼 */}
      <section className="space-y-4 pt-2">
        <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 pb-2 border-b border-slate-200/80 dark:border-white/10">
          <span className="text-[#FF4200] font-mono text-sm">01.</span>
          <span>온라인 접수 서식 작성</span>
        </h2>

        {submitted ? (
          <div className="text-center py-10 px-6 rounded-2xl border border-emerald-200/70 dark:border-emerald-800/40 bg-emerald-50/40 dark:bg-emerald-950/20 space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              문의가 정상적으로 접수되었습니다
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 max-w-sm mx-auto">
              접수번호 <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">#REQ-{Math.floor(100000 + Math.random() * 900000)}</span>로 기록되었으며, 입력하신 이메일({formData.email})로 담당 팀이 검토 후 신속히 연락드리겠습니다.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setFormData({ name: "", email: "", category: "bug", subject: "", message: "" });
              }}
              className="mt-4 px-4 py-2 text-xs font-bold rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/10 hover:bg-slate-50 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
            >
              추가 신청서 작성하기
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  신청자 성명 / 소속 <span className="text-[#FF4200]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="예: 홍길동 (디자인팀)"
                  className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-white/5 rounded-xl border border-slate-200/90 dark:border-white/10 focus:outline-none focus:border-[#FF4200] text-slate-900 dark:text-white transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  회신받으실 이메일 주소 <span className="text-[#FF4200]">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@company.com"
                  className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-white/5 rounded-xl border border-slate-200/90 dark:border-white/10 focus:outline-none focus:border-[#FF4200] text-slate-900 dark:text-white transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                문의 분류
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-white/5 rounded-xl border border-slate-200/90 dark:border-white/10 focus:outline-none focus:border-[#FF4200] text-slate-900 dark:text-white transition-colors"
              >
                <option value="bug">버그 리포트 (도구 오작동 및 렌더링 결함)</option>
                <option value="feature">기능 제안 및 신규 도구 요청</option>
                <option value="enterprise">기업용 온프레미스 / 볼륨 라이선스 도입</option>
                <option value="partner">파트너십 및 제휴 제안</option>
                <option value="general">기타 일반 문의</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                문의 제목 <span className="text-[#FF4200]">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="문의 건명을 간결하게 입력하세요"
                className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-white/5 rounded-xl border border-slate-200/90 dark:border-white/10 focus:outline-none focus:border-[#FF4200] text-slate-900 dark:text-white transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                상세 기술 내용 <span className="text-[#FF4200]">*</span>
              </label>
              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="사용 환경(브라우저, OS)이나 문제 현상, 제안 내용을 구체적으로 기술해 주시면 더욱 신속한 조치가 가능합니다."
                className="w-full px-3.5 py-2.5 text-xs bg-slate-50 dark:bg-white/5 rounded-xl border border-slate-200/90 dark:border-white/10 focus:outline-none focus:border-[#FF4200] text-slate-900 dark:text-white resize-none transition-colors leading-relaxed"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#FF4200] hover:bg-[#E03A00] text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
            >
              <Send className="w-3.5 h-3.5" />
              <span>문의 서식 제출하기 (Submit Request)</span>
            </button>
          </form>
        )}
      </section>
    </DocumentPaper>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Inline FAQ View (자주 묻는 질문 - Technical FAQ & Support)      */
/* ------------------------------------------------------------------ */
const COMPREHENSIVE_FAQS: FaqItem[] = [
  {
    question: "스냅컷(SNAP CUT)의 도구는 무료로 이용할 수 있나요?",
    answer:
      "기본 단일 작업은 일일 무료 횟수 내에서 이용할 수 있으며, 여러 파일 일괄 처리가 필요한 경우 확장 패스를 선택할 수 있습니다.",
    tags: ["일일 무료 제공", "확장 패스 선택"],
  },
  {
    question: "업로드한 미디어 파일은 서버에 계속 보관되나요?",
    answer:
      "아닙니다. 대부분의 도구는 암호화(HTTPS) 전송을 통해 SNAP CUT 서버에서 처리되며, 업로드 및 결과 파일은 다운로드 제공을 위해 약 1시간 보관된 후 순차적으로 자동 삭제됩니다. 일부 도구(원근 보정·QR 생성·PDF 서명)는 브라우저 내부에서 처리됩니다.",
    tags: ["HTTPS 암호화 전송", "약 1시간 후 자동 삭제"],
  },
  {
    question: "다운로드할 때 이미지 해상도가 강제로 축소되나요?",
    answer:
      "선택한 출력 포맷과 옵션에 맞춰 원본 비율을 유지한 결과물로 내려받을 수 있습니다.",
    tags: ["원본 비율 유지", "포맷별 품질 선택"],
  },
  {
    question: "하루 이용 횟수 제한이 있나요?",
    answer:
      "기본 단일 작업은 일일 무료 횟수(비로그인 10회 / 로그인 25회) 내에서 이용할 수 있으며, 패스 이용 기간 동안에는 일일 횟수 제한이 해제됩니다.",
    tags: ["일일 무료 횟수", "패스 한도 해제"],
  },
  {
    question: "아이폰 Safari, 갤럭시 Chrome 등 모바일 환경에서도 작동하나요?",
    answer:
      "네, 모바일 웹 브라우저에서 별도 앱 설치 없이 바로 접속해 이미지·PDF·미디어 도구를 이용할 수 있습니다.",
    tags: ["모바일 브라우저 지원", "별도 앱 설치 불필요"],
  },
  {
    question: "배경을 제거한 뒤 다른 도구로 연속 작업할 수 있나요?",
    answer:
      "네, 파이프라인 자동화(/automate) 기능을 통해 여러 변환 단계를 순서대로 연결해 실행할 수 있습니다.",
    tags: ["파이프라인 자동화", "다단계 연속 변환"],
  },
  {
    question: "일반 사진 외에 도장 직인, 손글씨 서명도 배경 투명화가 가능한가요?",
    answer:
      "네, 종이에 찍힌 도장이나 자필 서명을 촬영해 올리면 배경을 투명 PNG로 분리해 문서 편집에 활용할 수 있습니다.",
    tags: ["도장 배경 투명화", "서명 PNG 변환"],
  },
  {
    question: "광고는 왜 표시되며 어떻게 관리되나요?",
    answer:
      "무료 서비스 운영을 위해 Google AdSense 광고가 게재될 수 있으며, 개인정보 처리방침에서 안내하는 Google 광고 설정을 통해 맞춤형 광고 수신을 거부(Opt-Out)할 수 있습니다.",
    tags: ["광고 정책 고지", "Opt-Out 지원"],
  },
];

export function InlineFaqView() {
  const { locale } = useTranslation();
  const dict = useCommonDict();
  const isKo = isKoreanLocale(locale);
  const fallbackFaqs = dict.faq?.fallbackFaqs || [];

  if (!isKo) {
    const localizedFaqs: FaqItem[] = fallbackFaqs.map((f) => ({ question: f.question, answer: f.answer }));
    return (
      <DocumentPaper
        docCategory="TECHNICAL FAQ & SUPPORT"
        docNumber="SC-FAQ-2026-06"
        title="Frequently Asked Questions"
        subtitle="File processing, automatic deletion retention, usage quotas, and support for SNAP CUT"
        lastUpdated="2026-11-23"
      >
        <FaqAccordion faqs={localizedFaqs} />
      </DocumentPaper>
    );
  }

  return (
    <DocumentPaper
      docCategory="TECHNICAL FAQ & SUPPORT"
      docNumber="SC-FAQ-2026-06"
      title="자주 묻는 질문 (Frequently Asked Questions)"
      subtitle="SNAP CUT 파일 처리 방식, 약 1시간 자동 삭제 정책, 일일 무료 한도 및 이용 안내"
      lastUpdated="2026년 11월 23일"
    >
      {/* 1. Key Value Propositions Pills */}
      <section className="p-5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 space-y-3">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-[#FF4200]" />
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            SNAP CUT 이용 핵심 안내
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3 rounded-xl bg-white dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/5 space-y-1">
            <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">✓ 일일 무료 제공</span>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              기본 단일 작업은 일일 무료 한도 내에서 이용할 수 있으며, 대량 배치 시 패스를 선택할 수 있습니다.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-white dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/5 space-y-1">
            <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400">✓ 약 1시간 후 자동 삭제</span>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              서버로 전송된 업로드·결과 파일은 다운로드 제공을 위해 약 1시간 보관된 후 순차적으로 자동 삭제됩니다.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-white dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/5 space-y-1">
            <span className="text-[11px] font-bold text-[#FF4200]">✓ 다양한 미디어 포맷 지원</span>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              이미지, PDF, 오디오, 동영상, 압축 파일 변환을 웹에서 별도 설치 없이 실행할 수 있습니다.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Interactive FAQ Accordion */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center justify-between pb-2 border-b border-slate-200/80 dark:border-white/10">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            8대 기술 FAQ 전체 목록
          </h2>
          <span className="text-xs text-slate-400 font-mono">총 8개 문답 항목</span>
        </div>
        <FaqAccordion faqs={COMPREHENSIVE_FAQS} />
      </section>

      {/* 3. Category Capabilities Matrix */}
      <section className="space-y-3 pt-6 border-t border-slate-200/60 dark:border-white/10">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          5대 모달리티 도구 지원 범위
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/50 dark:bg-white/[0.02] space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              AI 이미지 (106개 도구)
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              AI 누끼따기, WebP 변환, 손실 없는 리사이즈, 투명 서명화, 메타데이터 삭제
            </p>
          </div>
          <div className="p-3.5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/50 dark:bg-white/[0.02] space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              울트라 비디오 (57개 도구)
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              MP4 정밀 컷편집, GIF 고화질 변환, 음원 분리, 해상도 변환, 비트레이트 조절
            </p>
          </div>
          <div className="p-3.5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/50 dark:bg-white/[0.02] space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              보안 PDF (29개 도구)
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              PDF 암호 해제, 페이지 병합 및 분할, 워터마크 삽입, 이미지 추출
            </p>
          </div>
          <div className="p-3.5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/50 dark:bg-white/[0.02] space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              하이엔드 오디오 (27개 도구)
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              MP3 변환, 음성 노이즈 캔슬링, 구간 자르기, 음량 노멀라이즈
            </p>
          </div>
          <div className="p-3.5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/50 dark:bg-white/[0.02] space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
              <span className="w-2 h-2 rounded-full bg-indigo-500" />
              파일 시스템 및 압축 (23개 도구)
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              대용량 ZIP 압축 해제, 파일 해시값 검증(MD5/SHA256), 바이너리 변환
            </p>
          </div>
          <div className="p-3.5 rounded-xl border border-dashed border-slate-300 dark:border-white/15 bg-white dark:bg-transparent flex flex-col justify-center text-center p-3">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">추가 질문이 있으신가요?</span>
            <p className="text-[11px] text-slate-400 mt-0.5">support@snapcut.io 로 문의주세요</p>
          </div>
        </div>
      </section>

      {/* 4. Support Contact Strip */}
      <section className="p-4 rounded-xl border border-blue-200/80 dark:border-blue-900/50 bg-blue-50/60 dark:bg-blue-950/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-blue-950 dark:text-blue-200">
        <div className="space-y-0.5">
          <p className="font-bold text-sm text-blue-900 dark:text-blue-100">원하는 답변을 찾지 못하셨나요?</p>
          <p className="text-blue-700 dark:text-blue-300">
            기술 지원팀이 업무일 기준 24시간 이내에 상세한 해결 방안을 안내해 드립니다.
          </p>
        </div>
        <a
          href="mailto:support@snapcut.io"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs whitespace-nowrap transition-colors shadow-xs"
        >
          <Mail className="w-3.5 h-3.5" />
          <span>기술 지원팀 문의</span>
        </a>
      </section>
    </DocumentPaper>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Inline Privacy View (개인정보 처리방침 - Google AdSense & Legal) */
/* ------------------------------------------------------------------ */
export function InlinePrivacyView() {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  return (
    <DocumentPaper
      docCategory="LEGAL & PRIVACY COMPLIANCE"
      docNumber="SC-LEG-2026-03"
      title={isKo ? "개인정보 처리방침 (Privacy Policy)" : "Privacy Policy"}
      subtitle={
        isKo
          ? "개인정보 보호 원칙, 서버 처리 및 약 1시간 자동 삭제 기준 안내"
          : "Privacy principles, server processing, and automatic file retention notice"
      }
      lastUpdated={isKo ? "2026년 11월 23일" : "2026-11-23"}
      legalDoc={PRIVACY_POLICY_DOC}
    />
  );
}

/* ------------------------------------------------------------------ */
/* 6. Inline Terms View (서비스 이용약관 - Legal Document)             */
/* ------------------------------------------------------------------ */
export function InlineTermsView() {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  return (
    <DocumentPaper
      docCategory="TERMS OF SERVICE"
      docNumber="SC-TOS-2026-04"
      title={isKo ? "서비스 이용약관 (Terms of Service)" : "Terms of Service"}
      subtitle={
        isKo
          ? "서비스 실행 환경, AGPLv3 오픈소스 고지 및 제휴 링크 안내"
          : "Service execution terms, AGPLv3 open-source notice, and affiliate disclosure"
      }
      lastUpdated={isKo ? "2026년 11월 23일" : "2026-11-23"}
      legalDoc={TERMS_OF_SERVICE_DOC}
    />
  );
}

/* ------------------------------------------------------------------ */
/* 7. Inline Cookies View (쿠키 정책 - Google AdSense & Cookie Rules)  */
/* ------------------------------------------------------------------ */
export function InlineCookiesView() {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  return (
    <DocumentPaper
      docCategory="STORAGE & COOKIE POLICY"
      docNumber="SC-CK-2026-05"
      title={isKo ? "쿠키 및 로컬 스토리지 정책 (Cookie Policy)" : "Cookie & Local Storage Policy"}
      subtitle={
        isKo
          ? "브라우저 저장소(localStorage/IndexedDB) 및 Google AdSense 광고 쿠키 안내"
          : "Browser storage (localStorage/IndexedDB) and Google AdSense advertising cookie notice"
      }
      lastUpdated={isKo ? "2026년 11월 23일" : "2026-11-23"}
      legalDoc={COOKIE_POLICY_DOC}
    />
  );
}
