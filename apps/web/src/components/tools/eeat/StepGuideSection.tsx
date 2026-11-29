// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [eeat/StepGuideSection.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: DO NOT MODIFY SKELETON MANUALLY
// Injected by: nexus_lego_composer guard_backfill | Timestamp: 2026-09-16T08:46:11.166499
// ============================================================================
import React, { useEffect, useRef } from "react";
import { Upload, Sparkles, CheckCircle2, ArrowRight, ShieldCheck, Zap } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface StepGuideSectionProps {
  toolName: string;
}

export function StepGuideSection({ toolName }: StepGuideSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. 전체 섹션 안전 페이드업 (백화 현상 0% 보장: opacity 0.88 -> 1.0)
      if (sectionRef.current) {
        gsap.fromTo(
          sectionRef.current,
          { opacity: 0.88, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // 2. Bricolage 단어 팝인 모션
      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll(".step-word-popin");
        if (words.length > 0) {
          gsap.fromTo(
            words,
            { opacity: 0, y: 14 },
            {
              opacity: 1,
              y: 0,
              duration: 0.45,
              stagger: 0.04,
              ease: "back.out(1.3)",
              scrollTrigger: {
                trigger: headlineRef.current,
                start: "top 85%",
                toggleActions: "play none none none",
              },
            }
          );
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const steps = [
    {
      step: "01",
      blipPosition: "15%",
      label: "Step 01",
      tag: "간편 준비",
      title: "4-Way 스마트 업로드",
      desc: "내 컴퓨터 파일 드래그, 클립보드(Ctrl+V) 즉시 붙여넣기, 웹 이미지 URL 입력, 내 보관함 중 가장 편리한 방법으로 사진을 등록합니다.",
      icon: Upload,
      highlight: "Ctrl+V 즉시 지원",
      meta: "드래그 & 드롭 지원",
    },
    {
      step: "02",
      blipPosition: "50%",
      label: "Step 02",
      tag: "원본 영구 저장 없음",
      title: "SNAP CUT 자동 변환·분리",
      desc: "선택한 도구 설정에 따라 HTTPS 암호화 전송으로 서버 또는 지원 브라우저 엔진에서 정밀하게 작업을 처리합니다.",
      icon: Sparkles,
      highlight: "고화질 투명 배경 분리",
      meta: "HTTPS · Auto-Delete (~1h)",
    },
    {
      step: "03",
      blipPosition: "85%",
      label: "Step 03",
      tag: "워터마크 없음",
      title: "고화질 투명 배경 다운로드",
      desc: "고해상도 투명 PNG 또는 경량 WebP 포맷으로 내 기기에 저장하거나, 에디터에서 바로 이어서 편집합니다.",
      icon: CheckCircle2,
      highlight: "무료 플랜·상업용 지원",
      meta: "고해상도 투명 PNG",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="w-full relative py-16 sm:py-20 md:py-24 border-t border-slate-200/80"
      style={{ fontFamily: '"Geist", "Pretendard Variable", sans-serif' }}
    >
      {/* 1. Humbleops 헤더: 오렌지 Pill 뱃지 & Bricolage 대형 타이포그래피 */}
      <div className="flex flex-col items-center text-center mb-14 sm:mb-16">
        {/* Humbleops Signature Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 transition-all duration-300 hover:scale-105"
          style={{
            backgroundColor: "rgba(255, 64, 0, 0.07)",
            border: "1px solid rgba(255, 64, 0, 0.18)",
          }}
        >
          <span
            className="w-2 h-2 rounded-full animate-ping"
            style={{ backgroundColor: "rgb(255, 64, 0)" }}
          />
          <span
            className="text-[12px] font-mono font-semibold tracking-wider uppercase"
            style={{ color: "rgb(255, 64, 0)" }}
          >
            3-Step Live Workflow
          </span>
        </div>

        {/* H3 Heading with Bricolage Grotesque Pop-in */}
        <h3
          ref={headlineRef}
          className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight max-w-3xl"
          style={{
            fontFamily: '"Bricolage Grotesque", sans-serif',
            letterSpacing: "-0.035em",
          }}
        >
          <span className="step-word-popin inline-block mr-1.5">복잡한</span>
          <span className="step-word-popin inline-block mr-1.5">설치나</span>
          <span className="step-word-popin inline-block mr-1.5">가입</span>
          <span className="step-word-popin inline-block mr-1.5">없이,</span>
          <span
            className="step-word-popin inline-block mr-1.5"
            style={{ color: "rgb(255, 64, 0)" }}
          >
            간편하게
          </span>
          <span className="step-word-popin inline-block mr-1.5">완성되는</span>
          <span className="step-word-popin inline-block mr-1.5">누끼</span>
          <span className="step-word-popin inline-block">워크플로우</span>
        </h3>

        <p className="mt-4 text-xs sm:text-sm md:text-base text-slate-500 max-w-xl leading-relaxed">
          복잡한 편집 도구 없이도 정밀한 알파 매팅과 배경 합성을 간편하게 진행할 수 있는 3단계 프로세스입니다.
        </p>
      </div>

      {/* 2. Humbleops 3-Step Timeline Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 relative max-w-6xl mx-auto">
        {steps.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={item.step}
              className="relative group flex flex-col justify-between rounded-2xl bg-white p-7 transition-all duration-300 hover:-translate-y-1"
              style={{
                border: "1px solid rgba(0, 0, 0, 0.12)",
                boxShadow: "0 4px 20px -4px rgba(0, 0, 0, 0.05)",
              }}
            >
              {/* 스텝 연결 화살표 (데스크탑 카드 사이) */}
              {idx < 2 && (
                <div
                  className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white items-center justify-center text-slate-400 group-hover:text-[rgb(255,64,0)] group-hover:border-[rgba(255,64,0,0.4)] group-hover:scale-110 transition-all duration-300"
                  style={{
                    border: "1px solid rgba(0, 0, 0, 0.12)",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                  }}
                >
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              )}

              <div>
                {/* Humbleops Signature Timeline Track & Blip */}
                <div className="mb-6">
                  <div
                    className="relative w-full h-8 flex items-center px-2 rounded-lg"
                    style={{ backgroundColor: "rgba(0, 0, 0, 0.03)" }}
                  >
                    {/* 10 Vertical Track Lines */}
                    <div className="w-full flex justify-between items-center opacity-25">
                      {[...Array(10)].map((_, i) => (
                        <div
                          key={i}
                          className="w-[1px] h-3"
                          style={{ backgroundColor: "rgb(0, 0, 0)" }}
                        />
                      ))}
                    </div>

                    {/* Humbleops Signature Glowing Orange Blip */}
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full flex items-center justify-center transition-all duration-500 group-hover:scale-125"
                      style={{
                        left: item.blipPosition,
                        transform: "translate(-50%, -50%)",
                        backgroundColor: "rgba(255, 64, 0, 0.18)",
                      }}
                    >
                      <div
                        className="w-2.5 h-2.5 rounded-full shadow-sm"
                        style={{ backgroundColor: "rgb(255, 64, 0)" }}
                      />
                    </div>
                  </div>
                </div>

                {/* Step Header: Bricolage Step Label & Tag */}
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="text-base font-bold tracking-tight"
                    style={{
                      fontFamily: '"Bricolage Grotesque", sans-serif',
                      color: "rgb(255, 64, 0)",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {item.label}
                  </span>

                  <span
                    className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                    style={{
                      backgroundColor: "rgba(0, 0, 0, 0.05)",
                      color: "rgb(71, 85, 105)",
                    }}
                  >
                    {item.tag}
                  </span>
                </div>

                {/* Card Title */}
                <h4
                  className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-[rgb(255,64,0)] transition-colors duration-200 tracking-tight mb-2.5"
                  style={{
                    fontFamily: '"Bricolage Grotesque", sans-serif',
                    letterSpacing: "-0.02em",
                  }}
                >
                  {item.title}
                </h4>

                {/* Card Desc */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              {/* Card Footer: Status Bar & Meta */}
              <div
                className="mt-6 pt-4 flex items-center justify-between text-xs"
                style={{ borderTop: "1px solid rgba(0, 0, 0, 0.07)" }}
              >
                <div className="flex items-center gap-1.5 text-slate-400 font-mono text-[11px]">
                  <Icon className="w-3.5 h-3.5 text-slate-500 group-hover:text-[rgb(255,64,0)] transition-colors" />
                  <span>{item.meta}</span>
                </div>

                <span
                  className="font-semibold text-[11px] px-2.5 py-0.5 rounded-md transition-colors"
                  style={{
                    backgroundColor: "rgba(255, 64, 0, 0.07)",
                    color: "rgb(255, 64, 0)",
                  }}
                >
                  ✓ {item.highlight}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
