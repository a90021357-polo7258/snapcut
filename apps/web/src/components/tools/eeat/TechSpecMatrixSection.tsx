// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [eeat/TechSpecMatrixSection.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: DO NOT MODIFY SKELETON MANUALLY
// Injected by: nexus_lego_composer guard_backfill | Timestamp: 2026-09-16T08:46:11.166499
// ============================================================================
import React, { useEffect, useRef } from "react";
import { CheckCircle2, Cpu, Eye, FileCheck, Layers, Lock, ShieldCheck, Terminal, XCircle } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function TechSpecMatrixSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 안전 페이드업 (백화 방지: opacity 0.88 -> 1.0)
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

      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll(".tech-word-popin");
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

  const specs = [
    { label: "처리 엔진", value: "미디어 변환 및 이미지 편집 파이프라인" },
    { label: "출력 품질", value: "원본 비율 유지 및 포맷별 품질 옵션 지원" },
    { label: "전송 보안", value: "HTTPS 암호화 전송" },
    { label: "파일 보관 정책", value: "업로드 및 결과 파일 약 1시간 보관 후 순차 자동 삭제" },
    { label: "지원 포맷", value: "이미지, PDF, 오디오, 동영상 주요 포맷 지원" },
  ];

  const comparison = [
    { feature: "출력 해상도", competitor: "무료 플랜 저해상도 제한", omni: "선택한 포맷·옵션에 맞춘 원본 비율 변환" },
    { feature: "워터마크 정책", competitor: "중앙 로고 삽입", omni: "결과 파일 워터마크 미삽입" },
    { feature: "파일 보관 기간", competitor: "장기 클라우드 보관", omni: "약 1시간 보관 후 순차 자동 삭제" },
    { feature: "이용 요금 및 구독", competitor: "월 1만원~3만원 정기 결제", omni: "일일 기본 무료 제공 (확장 패스 선택 가능)" },
    { feature: "작업 횟수 제한", competitor: "일 3회~5회 제한", omni: "일일 기본 무료 횟수 제공 (패스 이용 시 한도 해제)" },
  ];

  return (
    <section
      ref={sectionRef}
      data-module-id="omnisnap-techspec-v1"
      className="w-full relative py-16 sm:py-20 md:py-24 border-t border-slate-200/80"
      style={{ fontFamily: '"Geist", "Pretendard Variable", sans-serif' }}
    >
      {/* 1. Humbleops 헤더: 오렌지 Pill 뱃지 & Bricolage Grotesque */}
      <div className="flex flex-col items-center text-center mb-14 sm:mb-16">
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 transition-all duration-300 hover:scale-105"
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
            Technical Architecture Matrix
          </span>
        </div>

        <h3
          ref={headlineRef}
          className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight max-w-3xl"
          style={{
            fontFamily: '"Bricolage Grotesque", sans-serif',
            letterSpacing: "-0.035em",
          }}
        >
          <span className="tech-word-popin inline-block mr-1.5">AI</span>
          <span className="tech-word-popin inline-block mr-1.5">딥테크</span>
          <span className="tech-word-popin inline-block mr-1.5">아키텍처</span>
          <span className="tech-word-popin inline-block mr-1.5">vs</span>
          <span
            className="tech-word-popin inline-block mr-1.5"
            style={{ color: "rgb(255, 64, 0)" }}
          >
            기존 유료 솔루션
          </span>
          <span className="tech-word-popin inline-block">비교</span>
        </h3>

        <p className="mt-4 text-xs sm:text-sm md:text-base text-slate-500 max-w-xl leading-relaxed">
          최첨단 BiRefNet 딥러닝 기술과 경쟁사 대비 독보적 혜택을 수치로 투명하게 공개합니다.
        </p>
      </div>

      {/* 2. 2-Column Split: Left Technical Spec Sheet vs Right Comparison Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
        
        {/* Left (5-Col): Swiss Technical Monospace Spec Sheet */}
        <div
          className="lg:col-span-5 rounded-2xl bg-slate-950 p-7 text-white shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
          style={{ border: "1px solid rgba(255, 255, 255, 0.12)" }}
        >
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-mono tracking-wider text-emerald-400 font-bold">KERNEL ACTIVE</span>
              </div>
              <span className="text-[10px] font-mono text-slate-400">ENGINE v2.4</span>
            </div>

            <h4
              className="text-lg font-bold text-white mt-5 tracking-tight flex items-center gap-2 transition-colors duration-200"
              style={{
                fontFamily: '"Bricolage Grotesque", sans-serif',
                letterSpacing: "-0.02em",
              }}
            >
              <Cpu className="w-5 h-5 text-[rgb(255,64,0)] group-hover:scale-110 transition-transform" />
              알파 매팅 처리 엔진
            </h4>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed font-light">
              WebGPU 지원 시 브라우저에서 처리하고, 미지원 환경에서는 서버에서 처리하는 알파 매팅 파이프라인 명세입니다.
            </p>

            {/* Spec Items List */}
            <div className="mt-6 space-y-3 font-mono text-xs">
              {specs.map((spec) => (
                <div key={spec.label} className="flex items-center justify-between py-2 border-b border-slate-900 group-hover:border-slate-800 transition-colors duration-200">
                  <span className="text-slate-400">{spec.label}</span>
                  <span className="text-slate-200 font-medium text-right">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>WEBGPU / SERVER FALLBACK</span>
            <span className="text-emerald-400">HTTPS · AUTO-DELETE (~1H)</span>
          </div>
        </div>

        {/* Right (7-Col): High-Contrast Comparison Matrix Table */}
        <div
          className="lg:col-span-7 rounded-2xl bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
          style={{ border: "1px solid rgba(0, 0, 0, 0.12)" }}
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                FEATURE BENCHMARK
              </span>
              <span
                className="text-xs font-bold px-3 py-1 rounded-full font-mono"
                style={{
                  backgroundColor: "rgba(255, 64, 0, 0.07)",
                  color: "rgb(255, 64, 0)",
                  border: "1px solid rgba(255, 64, 0, 0.2)",
                }}
              >
                SNAP CUT 웹 엔진 vs 기존 솔루션
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 font-mono">
                    <th className="pb-3 font-semibold">비교 항목</th>
                    <th className="pb-3 font-semibold text-slate-500">기존 유료 사이트</th>
                    <th className="pb-3 font-bold" style={{ color: "rgb(255, 64, 0)" }}>SNAP CUT (Web)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {comparison.map((row) => (
                    <tr key={row.feature} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 font-bold text-slate-800">{row.feature}</td>
                      <td className="py-3.5 text-slate-500 flex items-center gap-1.5">
                        <XCircle className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{row.competitor}</span>
                      </td>
                      <td className="py-3.5 font-semibold">
                        <div
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-slate-900"
                          style={{
                            backgroundColor: "rgba(255, 64, 0, 0.06)",
                            border: "1px solid rgba(255, 64, 0, 0.15)",
                          }}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span>{row.omni}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div
            className="mt-6 pt-4 flex items-center justify-between text-xs text-slate-500"
            style={{ borderTop: "1px solid rgba(0, 0, 0, 0.07)" }}
          >
            <span>* 2026년 국내외 대표 유료 누끼 사이트 평균 스펙 기준</span>
            <span className="font-bold text-slate-800">무료 플랜 기본 지원</span>
          </div>
        </div>

      </div>
    </section>
  );
}
