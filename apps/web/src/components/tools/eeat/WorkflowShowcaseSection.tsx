// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [eeat/WorkflowShowcaseSection.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: DO NOT MODIFY SKELETON MANUALLY
// Injected by: nexus_lego_composer guard_backfill | Timestamp: 2026-09-16T08:46:11.166499
// ============================================================================
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, ArrowUpRight, CheckCircle2, ShieldCheck, Zap, Layers } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export interface WorkflowTabItem {
  id: number;
  name: string;
  headline: string;
  subtitle: string;
  row1Title: string;
  row1Desc: string;
  row2Title: string;
  row2Desc: string;
  mediaType: string;
}

const DEFAULT_WORKFLOW_TABS: WorkflowTabItem[] = [
  {
    id: 0,
    name: '이커머스 셀러 / 쇼핑몰',
    headline: '쿠팡·스마트스토어 상품 컷을 간편하게 1:1 누끼 추출',
    subtitle: '수백 개의 상품 등록을 단 하루 만에 끝내는 자동화',
    row1Title: '클릭 한 번으로 투명 배경 완성',
    row1Desc: '복잡한 누끼 펜툴 작업 없이, 제품 사진을 드래그하면 즉시 깔끔한 무손실 투명 PNG로 분리됩니다. 흰색 배경 패딩 및 정사각형 1:1 규격 리사이징을 한 번에 지원합니다.',
    row2Title: '대량 일괄 처리 (Batch ZIP)',
    row2Desc: '수십 장의 신상품 사진을 한 번에 드래그하여 배치로 처리하고, 일괄 압축 파일로 다운로드하여 오픈마켓 상품 등록 시간을 크게 줄여줍니다.',
    mediaType: 'video'
  },
  {
    id: 1,
    name: '전문 디자이너 / 에이전시',
    headline: '머리카락 한 올까지 날카롭게 살려내는 서브픽셀 엣지',
    subtitle: '경계 번짐을 줄이는 정교한 알파 매팅 알고리즘',
    row1Title: '극세사 헤어 & 반투명 패브릭 분리',
    row1Desc: '인물 헤어라인, 동물 털, 레이스 의상, 유리병의 반투명 굴절까지 머리카락과 반투명 경계까지 정밀한 8비트 알파 채널로 추출합니다.',
    row2Title: '원본 비율·고화질 포맷 출력',
    row2Desc: 'PNG, WebP 등 용도에 맞는 포맷과 품질 옵션을 선택해 선명한 결과물을 저장합니다.',
    mediaType: 'mockup-2'
  },
  {
    id: 2,
    name: 'SNS 마케터 / 크리에이터',
    headline: '인스타 릴스·유튜브 썸네일 합성의 시작점',
    subtitle: '썸네일용 오브젝트 분리 및 배경 편집을 웹에서 간편하게',
    row1Title: '자연스러운 경계 처리',
    row1Desc: '피사체 경계를 깔끔하게 정리하여 합성 시 자연스러운 결과물을 얻을 수 있습니다.',
    row2Title: '원클릭 캔버스 & 배경 합성',
    row2Desc: '투명 배경뿐만 아니라 단색 배경, 그래디언트 배경으로 손쉽게 교체하여 콘텐츠를 제작합니다.',
    mediaType: 'mockup-3'
  },
  {
    id: 3,
    name: '파일 보안 / 자동 삭제',
    headline: 'HTTPS 암호화 전송 및 약 1시간 보관 후 순차 자동 삭제',
    subtitle: '다운로드 제공을 위한 최소 기간만 보관 후 자동 정리',
    row1Title: 'HTTPS 암호화 전송 처리',
    row1Desc: '변환을 위해 전송된 파일은 암호화(HTTPS) 구간을 통해 처리되며, 일부 도구는 브라우저 내에서 실행됩니다.',
    row2Title: '자동 삭제 정책 적용',
    row2Desc: '업로드 및 결과 파일은 다운로드 제공을 위해 약 1시간 보관된 후 순차적으로 자동 삭제됩니다.',
    mediaType: 'mockup-4'
  },
  {
    id: 4,
    name: '팀 / 반복 워크플로우',
    headline: '여러 변환 단계를 하나로 묶는 파이프라인 자동화',
    subtitle: '반복적인 이미지·문서 가공 작업을 프리셋으로 단축',
    row1Title: '다단계 파이프라인 프리셋',
    row1Desc: '크기 조정, 포맷 변환, 압축 등 자주 쓰는 작업 순서를 파이프라인으로 저장해 재실행할 수 있습니다.',
    row2Title: '일괄 처리 및 ZIP 다운로드',
    row2Desc: '여러 파일을 한 번에 올려 동일한 설정으로 처리하고 ZIP 파일로 일괄 다운로드할 수 있습니다.',
    mediaType: 'mockup-5'
  }
];

export interface WorkflowShowcaseSectionProps {
  tabs?: WorkflowTabItem[];
  title?: string;
  badge?: string;
}

export function WorkflowShowcaseSection({
  tabs = DEFAULT_WORKFLOW_TABS,
  title = "다양한 전문가를 위한 맞춤형 5대 누끼 워크플로우",
  badge = "SNAP CUT WORKFLOW MATRIX"
}: WorkflowShowcaseSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (sectionRef.current) {
        gsap.fromTo(
          sectionRef.current,
          { opacity: 0.88, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 88%',
              toggleActions: 'play none none none'
            }
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentRole = tabs[activeTab] || tabs[0];

  return (
    <div 
      ref={sectionRef} 
      className="w-full bg-[#FAFAFC] py-20 px-4 sm:px-6 md:px-12 relative overflow-hidden"
      style={{ overflowX: 'clip', overflowY: 'visible' }}
      data-module-id="workflow-showcase-v1"
    >
      <section className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-black/[0.04] border border-black/[0.08] rounded-full text-xs font-bold tracking-wider text-black/80 mb-4 uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#FF4200]" />
            {badge}
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-900 tracking-tight leading-tight">
            {title}
          </h2>
          <p className="text-zinc-500 text-base md:text-lg mt-3 font-normal">
            누끼따기 작업에 소요되던 시간의 95%를 줄여, 더 가치 있는 창작과 비즈니스에 집중하세요.
          </p>
        </div>

        {/* 1080px Interactive Tab Bar */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex flex-wrap justify-center gap-2 p-1.5 bg-zinc-100 rounded-2xl border border-black/[0.06] max-w-4xl w-full">
            {tabs.map((tab, idx) => {
              const isActive = activeTab === idx;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(idx)}
                  className={`px-5 py-3 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? 'bg-white text-zinc-900 shadow-sm border border-black/[0.06]'
                      : 'text-zinc-500 hover:text-zinc-900 hover:bg-white/50'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${isActive ? 'bg-[#FF4200]' : 'bg-zinc-300'}`} />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content Card (Role Preview) */}
        <div className="bg-white rounded-2xl border border-black/[0.08] p-8 md:p-14 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.04)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Text & Features */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#FF4200] bg-orange-50 px-3.5 py-1.5 rounded-full border border-orange-100">
                <span>0{activeTab + 1}. WORKFLOW SCENARIO</span>
              </div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-900 leading-tight">
                {currentRole.headline}
              </h3>
              <p className="text-zinc-600 text-sm md:text-base leading-relaxed">
                {currentRole.subtitle}
              </p>

              <div className="space-y-4 pt-4 border-t border-zinc-100">
                <div className="p-4 rounded-2xl bg-zinc-50 border border-black/[0.04]">
                  <h4 className="text-xs sm:text-sm font-black text-zinc-900 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    {currentRole.row1Title}
                  </h4>
                  <p className="text-xs text-zinc-500 mt-1 pl-6 leading-relaxed">
                    {currentRole.row1Desc}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-zinc-50 border border-black/[0.04]">
                  <h4 className="text-xs sm:text-sm font-black text-zinc-900 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    {currentRole.row2Title}
                  </h4>
                  <p className="text-xs text-zinc-500 mt-1 pl-6 leading-relaxed">
                    {currentRole.row2Desc}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Live Interactive Telemetry Card */}
            <div className="lg:col-span-5 bg-gradient-to-br from-zinc-900 to-black text-white p-8 rounded-2xl shadow-xl flex flex-col justify-between min-h-[380px]">
              <div>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#FF4200] bg-orange-950/60 border border-orange-500/30 px-3 py-1 rounded-full">
                    LIVE WEB PIPELINE
                  </span>
                  <span className="text-xs font-mono font-bold text-emerald-400">
                    ● AUTO MATTING
                  </span>
                </div>
                <h4 className="text-2xl font-black mt-4">
                  자동화 배경 제거
                </h4>
                <p className="text-zinc-400 text-xs mt-2 leading-relaxed">
                  최적화된 웹 처리 파이프라인을 통해 별도 프로그램 설치 없이 고해상도 미디어와 문서를 안정적으로 처리합니다.
                </p>
              </div>

              <div className="pt-6 border-t border-white/10 mt-8 space-y-3">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-zinc-400">PROCESSING LATENCY</span>
                  <span className="font-bold text-emerald-400">0.8 SECONDS</span>
                </div>
                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#FF4200] to-orange-400 rounded-full" style={{ width: '92%' }} />
                </div>
                <div className="flex justify-between text-[10px] text-zinc-500 font-mono pt-1">
                  <span>no permanent server storage</span>
                  <span>HTTPS · AUTO-DELETE ~1H</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default WorkflowShowcaseSection;
