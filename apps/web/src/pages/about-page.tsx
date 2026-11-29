/**
 * SNAP CUT About Page
 * ---------------------------------------------------------------------------
 * Google AdSense E-E-A-T Brand Story & Architecture:
 * 1. Brand Mission: Speed, Privacy, & Visual Comfort
 * 2. Why On-Device WebAssembly? (Zero Server Storage Principle)
 * 3. 254+ Tool Suite & Swiss White Bento Design System
 * 4. Global 18-Language Localization
 * ---------------------------------------------------------------------------
 */

import { ArrowLeft, Cpu, Globe2, Layers, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { TrustFooter } from "@/components/layout/trust-footer";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { isKoreanLocale } from "@/lib/community/community-i18n";

export function AboutPage() {
  const { locale } = useTranslation();
  const dict = useCommonDict();
  const isKo = isKoreanLocale(locale);
  const sp = dict.subpages;
  const ab = sp?.about;

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 flex flex-col justify-between">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16 w-full">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          {isKo ? "메인 홈으로 돌아가기" : (sp?.backToHome ?? "Back to Home")}
        </Link>

        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/60 text-blue-700 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{ab?.badge ?? "ABOUT SNAP CUT"}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {isKo ? "미디어 작업의 새로운 기준," : (ab?.titlePrefix ?? "The New Standard in Media Workflows,")}
            <br className="hidden sm:inline" />
            <span className="text-blue-600">
              {isKo ? "설치 없는 올인원 웹 미디어 도구" : (ab?.titleHighlight ?? "All-in-One Online Media Suite")}
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            {isKo
              ? "SNAP CUT은 복잡한 설치나 값비싼 구독료 없이, 웹 브라우저에서 누구나 고품질의 미디어 변환 및 그래픽 편집을 수행할 수 있도록 탄생한 차세대 생산성 플랫폼입니다."
              : ab?.subtitle}
          </p>
        </div>

        {/* Bento Grid Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* Card 1 */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-8 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200/60 flex items-center justify-center text-emerald-600 mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {isKo ? "HTTPS · 1시간 자동 삭제" : ab?.card1Title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {isKo
                  ? "대부분의 도구는 파일을 HTTPS로 암호화 전송해 서버에서 처리하며, 업로드·결과 파일은 약 1시간 후 순차적으로 자동 삭제됩니다. 원근 보정·QR 생성·PDF 서명은 브라우저 안에서만 처리됩니다."
                  : ab?.card1Desc}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-emerald-600">
              <span>{isKo ? "HTTPS 암호화 전송 • 약 1시간 후 자동 삭제" : ab?.card1Footer}</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-8 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200/60 flex items-center justify-center text-blue-600 mb-6">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {isKo ? "설치 없는 빠른 작업 흐름" : ab?.card2Title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {isKo
                  ? "별도 프로그램 설치 없이 웹 브라우저에서 고해상도 이미지, PDF, 영상·오디오 파일을 간편하게 변환하고 편집할 수 있습니다."
                  : ab?.card2Desc}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-blue-600">
              <span>{isKo ? "최적화 파이프라인 • 쾌적한 미리보기" : ab?.card2Footer}</span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-8 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200/60 flex items-center justify-center text-indigo-600 mb-6">
                <Globe2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {isKo ? "18개국 글로벌 현지화" : ab?.card3Title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {isKo
                  ? "한국어를 필두로 영어, 일본어, 독일어, 프랑스어, 스페인어 등 전 세계 18개 언어를 자연스럽게 지원하여 글로벌 사용자 누구나 모국어로 쾌적하게 이용할 수 있습니다."
                  : ab?.card3Desc}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-indigo-600">
              <span>{isKo ? "70,623줄 정밀 다국어 사전 탑재" : ab?.card3Footer}</span>
            </div>
          </div>
        </div>

        {/* Architecture & Tech Stack Card */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-8 sm:p-12 mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-2xl bg-slate-100 text-slate-800">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                {isKo ? "엔지니어링 아키텍처" : ab?.archTitle}
              </h2>
              <p className="text-xs text-slate-500">
                {isKo ? "C++ 고성능 코어와 웹 표준의 결합" : ab?.archSub}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-slate-600 leading-relaxed">
            <p>
              {isKo
                ? "SNAP CUT은 단순한 웹 UI 래퍼가 아닙니다. C++ 기반 고성능 네이티브 라이브러리를 웹어셈블리로 직접 컴파일하여 브라우저 가상 머신에서 구동하는 독자적인 하이브리드 엔진 아키텍처를 보유하고 있습니다."
                : ab?.archP1}
            </p>
            <p>
              {isKo
                ? "동시에 대규모 일괄 처리가 필요한 전문가를 위해 Fastify 백엔드와의 안정적인 통신 파이프라인을 구축하여, 모바일 단말기부터 데스크탑 환경까지 일관된 작업 흐름을 지원합니다."
                : ab?.archP2}
            </p>
          </div>
        </div>
      </div>

      <TrustFooter />
    </div>
  );
}
