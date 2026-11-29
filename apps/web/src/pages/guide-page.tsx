/**
 * SnapCut Official Web Media Tools Guide Page
 * ---------------------------------------------------------------------------
 * 1. Single H1 + Service Overview
 * 2. TL;DR Capsule (Fact-based processing & ~1h retention summary)
 * 3. 5 Modalities Overview Table
 * 4. 4-Step Chaining Pipeline Guide
 * 5. Technical FAQ Accordion
 * 6. Schema.org JSON-LD Structured Data (SoftwareApplication, Article, FAQPage)
 * ---------------------------------------------------------------------------
 */

import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronRight,
  Cpu,
  FileCheck,
  Globe2,
  HardDrive,
  HelpCircle,
  Layers,
  Lock,
  Play,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { useMemo } from "react";
import { Link } from "react-router-dom";
import { FaqAccordion, type FaqItem } from "@/components/common/faq-accordion";
import { AdSlot } from "@/components/monetization/ad-slot";
import { TrustFooter } from "@/components/layout/trust-footer";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { isKoreanLocale } from "@/lib/community/community-i18n";

export function GuidePage() {
  const { locale } = useTranslation();
  const dict = useCommonDict();
  const isKo = isKoreanLocale(locale);
  const sp = dict.subpages;
  const gd = sp?.guide;
  const faqs: FaqItem[] = [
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

  const jsonLdData = useMemo(() => {
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "SoftwareApplication",
          name: "SNAP CUT Web Media Suite",
          operatingSystem: "Web Browser (Chrome, Safari, Edge, Firefox)",
          applicationCategory: "MultimediaApplication",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "KRW",
          },
          description:
            "사진, 동영상, 오디오, PDF, 파일 변환 및 편집을 지원하는 웹 미디어 유틸리티. 서버로 전송된 업로드·결과 파일은 약 1시간 보관 후 순차적으로 자동 삭제됩니다.",
          featureList:
            "배경 제거, 리사이즈, 포맷 변환, 비디오 컷편집, 오디오 편집, PDF 병합·분할·암호 해제, ZIP 압축",
        },
        {
          "@type": "Article",
          headline:
            "스냅컷 웹 사진·동영상·PDF 변환 및 편집 도구 종합 가이드",
          description:
            "스냅컷의 이미지·동영상·오디오·PDF·파일 변환 도구 사용법과 암호화 전송 및 약 1시간 자동 삭제 정책을 안내합니다.",
          author: {
            "@type": "Organization",
            name: "SNAP CUT",
          },
          publisher: {
            "@type": "Organization",
            name: "SNAP CUT",
          },
        },
        {
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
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
  }, [faqs]);

  if (!isKo && gd) {
    const localizedFaqs: FaqItem[] = (gd.faqs || []).map((f: { q: string; a: string }) => ({
      question: f.q,
      answer: f.a,
    }));
    return (
      <div className="min-h-screen bg-slate-50/60 text-slate-900 flex flex-col justify-between">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 md:py-12 w-full">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-200">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#FF4000] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              {sp?.backToHome ?? "Back to Home"}
            </Link>
          </div>

          <section className="mb-12 text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200/70 text-[#FF4200] text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{gd.badge}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">{gd.h1}</h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{gd.lead}</p>
            <div className="pt-2">
              <Link
                to="/tools"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-[#FF4200] text-white text-xs font-bold transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                <span>{gd.ctaBrowse}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>

          <section className="mb-12 space-y-4">
            <h2 className="text-xl font-bold text-slate-900">{gd.pillarsTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(gd.pillars || []).map((p: { title: string; desc: string }, i: number) => (
                <div key={i} className="bg-white rounded-2xl border border-slate-200/80 p-5 space-y-2 shadow-2xs">
                  <div className="text-xs font-mono font-bold text-[#FF4200]">0{i + 1}</div>
                  <h3 className="text-sm font-bold text-slate-900">{p.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-12 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs space-y-4">
            <h2 className="text-xl font-bold text-slate-900">{gd.matrixTitle}</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="p-3">{gd.colMetric}</th>
                    <th className="p-3 text-rose-600">{gd.colCloud}</th>
                    <th className="p-3 text-[#FF4200]">{gd.colSnap}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {(gd.matrixRows || []).map((row: string[], i: number) => (
                    <tr key={i}>
                      <td className="p-3 font-bold text-slate-800">{row[0]}</td>
                      <td className="p-3 text-slate-500">{row[1]}</td>
                      <td className="p-3 font-semibold text-slate-900 bg-orange-50/40">{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mb-12 space-y-4">
            <h2 className="text-xl font-bold text-slate-900">{gd.workflowTitle}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {(gd.workflowSteps || []).map((st: { title: string; desc: string }, i: number) => (
                <div key={i} className="bg-white rounded-2xl border border-slate-200/80 p-5 space-y-2 shadow-2xs">
                  <span className="inline-flex w-6 h-6 rounded-lg bg-slate-900 text-white text-xs font-mono font-bold items-center justify-center">
                    {i + 1}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900">{st.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{st.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-12 space-y-4">
            <h2 className="text-xl font-bold text-slate-900">{gd.faqTitle}</h2>
            <FaqAccordion faqs={localizedFaqs} />
          </section>

          <section className="bg-slate-900 text-white rounded-3xl p-8 text-center space-y-4">
            <h3 className="text-2xl font-black tracking-tight">{gd.bottomCtaTitle}</h3>
            <p className="text-sm text-slate-300">{gd.bottomCtaDesc}</p>
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FF4200] text-white text-xs font-bold hover:brightness-110 transition-all"
            >
              <span>{gd.bottomCtaBtn}</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </section>
        </div>
        <TrustFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 flex flex-col justify-between">
      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData).replace(/</g, "\\u003c") }}
      />

      {/* Main Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 md:py-12 w-full">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-200">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#FF4000] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            스냅컷 메인 홈으로 돌아가기
          </Link>
          <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
            <span>홈</span>
            <span>/</span>
            <span className="text-[#FF4000] font-bold">254+ 종합 가이드</span>
          </div>
        </div>

        {/* Top AdSense Banner Placement */}
        <div className="mb-10">
          <AdSlot size="728x90" slot="guide-top-leaderboard" />
        </div>

        {/* Article Body Container */}
        <article className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 sm:p-10 md:p-12 space-y-12">
          {/* Header Title Section */}
          <header className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#FF4000] text-xs font-bold font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              <span>SNAP CUT 254+ MEDIA GUIDE</span>
            </div>
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              스냅컷 웹 사진·동영상·PDF 변환 및 편집 도구 종합 가이드
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 font-normal">
              작성: <strong>SNAP CUT</strong> • 최종 업데이트: 2026년 11월
            </p>
          </header>

          {/* TL;DR Capsule */}
          <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-orange-50/80 via-white to-orange-50/30 border-l-4 border-[#FF4000] border border-orange-200/60 shadow-2xs space-y-3">
            <p className="text-sm sm:text-base font-bold text-slate-900">
              💡 <strong>한 줄 요약:</strong> 스냅컷(SNAP CUT)은 별도 프로그램 설치 없이 웹 브라우저에서 이미지·동영상·오디오·PDF·파일 변환 및 편집을 지원하는 웹 미디어 도구입니다.
            </p>
            <div className="text-xs sm:text-sm text-slate-700 space-y-1.5 pt-2 border-t border-orange-100">
              <p className="font-semibold text-slate-800">핵심 안내:</p>
              <ul className="list-disc list-inside space-y-1 text-slate-600">
                <li><strong>암호화 전송 및 자동 삭제:</strong> 서버로 전송된 업로드 및 결과 파일은 다운로드 제공을 위해 약 1시간 보관된 후 순차적으로 자동 삭제됩니다.</li>
                <li><strong>일일 무료 제공 및 확장 패스:</strong> 기본 단일 작업은 일일 무료 횟수 내에서 이용할 수 있으며, 여러 파일 일괄 처리가 필요한 경우 패스를 선택할 수 있습니다.</li>
                <li><strong>파이프라인 연속 작업:</strong> 배경 제거, 리사이즈, 워터마크, 포맷 변환 등 여러 단계를 파이프라인(/automate)으로 연결해 실행할 수 있습니다.</li>
              </ul>
            </div>
          </div>

          {/* Introduction Paragraphs */}
          <section className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p>
              디지털 콘텐츠 제작과 쇼핑몰 상품 등록 과정에서는 이미지 리사이즈, 배경 제거, 포맷 변환, PDF 정리 등 반복적인 미디어 가공 작업이 자주 발생합니다.
              SNAP CUT은 별도 데스크톱 프로그램을 설치하지 않고 웹 브라우저에서 필요한 도구를 바로 실행할 수 있도록 구성했습니다.
            </p>
            <p>
              대부분의 도구는 암호화(HTTPS) 전송을 통해 SNAP CUT 서버에서 파일을 처리하며, 업로드 및 결과 파일은 다운로드 제공을 위해 약 1시간 보관된 후 순차적으로 자동 삭제됩니다.
              일부 도구(원근 보정·QR 생성·PDF 서명)는 브라우저 내부에서 직접 처리됩니다.
            </p>
          </section>

          {/* Section 1: 5 Modalities & 24 Categories */}
          <section className="space-y-6 pt-6 border-t border-slate-100">
            <div>
              <span className="text-[11px] font-mono font-bold text-[#FF4000] uppercase tracking-wider">ECOSYSTEM OVERVIEW</span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                5대 모달리티 & 24개 카테고리 핵심 도구 생태계 심층 명세
              </h2>
            </div>

            {/* Modality Table */}
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-xs sm:text-sm text-left">
                <thead className="bg-slate-50 text-slate-800 font-bold border-b border-slate-200">
                  <tr>
                    <th className="p-3">모달리티 (Modality)</th>
                    <th className="p-3">카테고리 규모</th>
                    <th className="p-3">핵심 세부 기능군</th>
                    <th className="p-3">연산 가속 엔진</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  <tr className="hover:bg-slate-50/50">
                    <td className="p-3 font-bold text-slate-900">Image (이미지)</td>
                    <td className="p-3">8개 카테고리 (84개 도구)</td>
                    <td className="p-3">누끼제거(BiRefNet), 리사이즈, 포맷 변환, 사진 복원, 워터마크</td>
                    <td className="p-3 font-mono font-semibold text-emerald-600">Sharp / Hybrid AI</td>
                  </tr>
                  <tr className="hover:bg-slate-50/50">
                    <td className="p-3 font-bold text-slate-900">Video (동영상)</td>
                    <td className="p-3">5개 카테고리 (48개 도구)</td>
                    <td className="p-3">FFmpeg 컷편집, MP4/WebM/GIF 변환, 자막 추출, EXIF 삭제</td>
                    <td className="p-3 font-mono font-semibold text-emerald-600">FFmpeg Server Core</td>
                  </tr>
                  <tr className="hover:bg-slate-50/50">
                    <td className="p-3 font-bold text-slate-900">Audio (오디오)</td>
                    <td className="p-3">4개 카테고리 (36개 도구)</td>
                    <td className="p-3">파형 시각화, 노이즈 캔슬링, MP3/WAV/FLAC 변환, 볼륨 정규화</td>
                    <td className="p-3 font-mono font-semibold text-emerald-600">서버 오디오 처리 (FFmpeg)</td>
                  </tr>
                  <tr className="hover:bg-slate-50/50">
                    <td className="p-3 font-bold text-slate-900">PDF & Documents</td>
                    <td className="p-3">5개 카테고리 (52개 도구)</td>
                    <td className="p-3">암호 잠금/해제, 다중 병합/분할, 전자서명 날인, 이미지 변환</td>
                    <td className="p-3 font-mono font-semibold text-emerald-600">서버 PDF 처리 (서명은 브라우저)</td>
                  </tr>
                  <tr className="hover:bg-slate-50/50">
                    <td className="p-3 font-bold text-slate-900">Files & Archives</td>
                    <td className="p-3">2개 카테고리 (22개 도구)</td>
                    <td className="p-3">MD5/SHA-256 해시 검증, ZIP/7z 압축 및 풀기</td>
                    <td className="p-3 font-mono font-semibold text-emerald-600">서버 파일·압축 처리</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 3: 4-Step Chaining Workflow */}
          <section className="space-y-6 pt-6 border-t border-slate-100">
            <div>
              <span className="text-[11px] font-mono font-bold text-emerald-600 uppercase tracking-wider">SEAMLESS WORKFLOW</span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                4단계 연속 도구 체이닝(Chaining) 실전 워크플로우
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                <span className="text-xs font-mono font-bold text-[#FF4000]">STEP 01</span>
                <h4 className="text-base font-bold text-slate-900">초정밀 AI 누끼 분리</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  AI 세그멘테이션 모델을 통해 인물·반려동물·상품의 외곽선을 투명 배경 PNG로 분리합니다.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                <span className="text-xs font-mono font-bold text-[#FF4000]">STEP 02</span>
                <h4 className="text-base font-bold text-slate-900">스마트스토어 표준 규격 리사이즈</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  쿠팡·스마트스토어 권장 해상도(1000x1000px 등)에 맞춰 픽셀 깨짐 없이 종횡비 고정 리사이즈를 즉시 연동합니다.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                <span className="text-xs font-mono font-bold text-[#FF4000]">STEP 03</span>
                <h4 className="text-base font-bold text-slate-900">브랜드 도장 및 서명 날인</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  자사 로고나 투명 직인을 드래그하여 적정 투명도로 합성함으로써 상세페이지 이미지 무단 도용을 효과적으로 예방합니다.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                <span className="text-xs font-mono font-bold text-[#FF4000]">STEP 04</span>
                <h4 className="text-base font-bold text-slate-900">차세대 WebP 고효율 용량 압축</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  PNG 대비 용량을 70% 이상 다이어트하여 모바일 로딩 속도를 극대화하는 WebP 포맷으로 최종 내보내기를 완료합니다.
                </p>
              </div>
            </div>
          </section>

          {/* In-Article AdSense Native Placement */}
          <div className="my-8">
            <AdSlot size="336x280" slot="guide-in-article-native" />
          </div>

          {/* Section 5: FAQs */}
          <section className="space-y-6 pt-6 border-t border-slate-100">
            <div>
              <span className="text-[11px] font-mono font-bold text-purple-600 uppercase tracking-wider">FREQUENTLY ASKED QUESTIONS</span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                SNAP CUT 자주 묻는 질문 (FAQ)
              </h2>
            </div>
            <FaqAccordion faqs={faqs} />
          </section>

          {/* Action Callout */}
          <div className="p-8 rounded-3xl bg-slate-900 text-white text-center space-y-4">
            <h3 className="text-2xl font-black tracking-tight">지금 바로 254+ 도구를 브라우저에서 무료로 실행해 보세요</h3>
            <p className="text-sm text-slate-300 max-w-xl mx-auto">
              회원가입과 별도 설치 없이 웹에서 바로 미디어 도구를 시작할 수 있으며, 서버 처리 파일은 약 1시간 후 순차 자동 삭제됩니다.
            </p>
            <div className="pt-2">
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF4000] hover:bg-[#E03800] text-white font-bold text-sm transition-all shadow-md"
              >
                <span>전체 254+ 도구 카탈로그 탐색하기</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </article>
      </div>

      <TrustFooter />
    </div>
  );
}

export default GuidePage;
