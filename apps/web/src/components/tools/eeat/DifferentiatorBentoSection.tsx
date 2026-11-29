// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [eeat/DifferentiatorBentoSection.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: DO NOT MODIFY SKELETON MANUALLY
// Injected by: nexus_lego_composer guard_backfill | Timestamp: 2026-09-16T08:46:11.166499
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  ArrowUpRight, 
  Zap, 
  ShieldCheck, 
  Cpu, 
  CheckCircle2, 
  Layers, 
  Lock, 
  ChevronRight,
  Maximize2,
  Sliders,
  Eye,
  SlidersHorizontal,
  Image as ImageIcon
} from 'lucide-react';

export interface BentoItem {
  id: string;
  badge: string;
  title: string;
  subtitle?: string;
  description: string;
  kpi?: string;
  kpiLabel?: string;
  colSpan?: string;
}

export interface PureWhiteBentoSectionProps {
  title?: string;
  subtitle?: string;
}

export function DifferentiatorBentoSection({ 
  title = "압도적 퀄리티를 완성하는 4대 핵심 차별점",
  subtitle = "단순한 배경 삭제가 아닌, 상업용 디자인에 즉시 사용 가능한 프로급 디테일"
}: PureWhiteBentoSectionProps) {
  const [activeCard, setActiveCard] = useState<string | null>(null);

  return (
    <section 
      className="w-full py-20 px-6 md:px-12 relative overflow-hidden" 
      style={{ overflowX: "clip", overflowY: "visible" }}
      data-module-id="differentiator-bento-v1"
    >
      {/* 8pt Grid & Soft Glow Ambient Fields */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1080px] h-[500px] bg-gradient-to-b from-indigo-50/50 via-purple-50/30 to-transparent blur-3xl pointer-events-none rounded-full z-0" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-black/[0.04] border border-black/[0.08] rounded-full text-xs font-bold tracking-wider text-black/70 mb-4 uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#FF4200]" />
            PRECISION ADVANTAGE MATRIX
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-zinc-900 tracking-tight leading-tight">
            {title}
          </h2>
          <p className="text-zinc-500 text-base md:text-lg mt-3 font-normal">
            {subtitle}
          </p>
        </div>

        {/* 5-Node Masterpiece Bento Grid (8-Cols + 4-Cols + 4-Cols + 4-Cols + 4-Cols) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          
          {/* Card 1: 8-Cols Hero Archetype - 극세사 헤어 알파 엣지 분리 */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="md:col-span-8 bg-white/95 border border-black/[0.08] p-8 md:p-12 rounded-2xl shadow-[0_16px_40px_-12px_rgba(0,0,0,0.04)] flex flex-col justify-between cursor-pointer transition-all hover:border-black/20 hover:shadow-[0_24px_50px_-12px_rgba(0,0,0,0.08)]"
          >
            <div>
              <div className="flex justify-between items-center mb-8">
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#FF4200] bg-[#FF4200]/[0.08] border border-[#FF4200]/20 px-4 py-1.5 rounded-full">
                  01. SUB-PIXEL ALPHA ACCURACY
                </span>
                <span className="text-xs font-mono font-bold text-zinc-400">
                  ACCURACY: 99.4%
                </span>
              </div>
              <h3 className="text-3xl md:text-4xl font-black text-zinc-900 leading-tight">
                날리는 머리카락 경계까지 정밀 분리.<br />
                <span className="bg-gradient-to-r from-[#FF4200] to-purple-600 bg-clip-text text-transparent">
                  0-Fringe 극세사 엣지 추출 알고리즘
                </span>
              </h3>
              <p className="text-zinc-600 text-sm md:text-base mt-4 leading-relaxed max-w-2xl">
                배경과 피사체의 경계선에 지저분하게 남는 색 번짐(Fringe)을 AI가 실시간으로 소거합니다. 
                복잡한 인물 헤어라인, 동물 털, 반투명 레이스 의상까지 손으로 딴 듯 깨끗한 고화질 투명 PNG를 생성합니다.
              </p>
            </div>

            <div className="pt-8 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-100 mt-8">
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-500">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                수동 마스킹 대비 간편한 자동화 워크플로우
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono bg-zinc-100 px-3 py-1.5 rounded-xl font-bold text-zinc-700">
                  4K / 8K 무손실 PNG
                </span>
                <span className="text-xs font-mono bg-[#FF4200]/10 text-[#FF4200] px-3 py-1.5 rounded-xl font-bold">
                  ALPHA 8-BIT
                </span>
              </div>
            </div>
          </motion.div>

          {/* Card 2: 4-Cols Telemetry Card - 0.8초 실시간 초고속 연산 */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="md:col-span-4 bg-white/95 border border-black/[0.08] p-8 md:p-10 rounded-2xl shadow-[0_16px_40px_-12px_rgba(0,0,0,0.04)] flex flex-col justify-between cursor-pointer transition-all hover:border-black/20"
          >
            <div>
              <div className="flex justify-between items-center mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#FF4200]/10 border border-[#FF4200]/20 flex items-center justify-center text-[#FF4200]">
                  <Zap className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                  ● FAST PROCESSING
                </span>
              </div>
              <h3 className="text-2xl font-black text-zinc-900">
                빠른 자동 누끼
              </h3>
              <p className="text-zinc-500 text-xs mt-2">
                SNAP CUT 통합 웹 처리 엔진
              </p>
            </div>

            <div className="my-6">
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-5xl font-black text-zinc-900 tracking-tight">0.8<span className="text-2xl font-bold text-[#FF4200]">s</span></span>
                <span className="text-xs font-bold text-zinc-400">간편 원클릭 처리</span>
              </div>
              <div className="w-full h-2.5 bg-zinc-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#FF4200] to-orange-400 rounded-full" style={{ width: '92%' }} />
              </div>
            </div>

            <div className="text-xs text-zinc-400 font-mono border-t border-zinc-100 pt-4 flex justify-between">
              <span>HTTPS · AUTO-DELETE ~1H</span>
              <span className="font-bold text-zinc-700">SMOOTH PREVIEW</span>
            </div>
          </motion.div>

          {/* Card 3: 4-Cols Security Vault - 브라우저 우선 보안 (서버 업로드 0%) */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="md:col-span-4 bg-gradient-to-br from-zinc-900 to-black text-white p-8 md:p-10 rounded-2xl shadow-xl flex flex-col justify-between cursor-pointer"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-emerald-400 mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-3 py-1 rounded-full">
                SECURE HTTPS
              </span>
              <h3 className="text-2xl font-black mt-4">
                브라우저 우선 프라이버시
              </h3>
              <p className="text-zinc-400 text-xs mt-2 leading-relaxed">
                업로드된 파일은 HTTPS 암호화 전송을 통해 처리되며, 다운로드 제공을 위해 약 1시간 보관 후 순차적으로 자동 삭제됩니다.
              </p>
            </div>
            <div className="pt-6 border-t border-white/10 flex justify-between items-center text-xs font-mono text-emerald-400">
              <span>HTTPS · AUTO-DELETE (~1H)</span>
              <Lock className="w-4 h-4" />
            </div>
          </motion.div>

          {/* Card 4: 4-Cols Smart Shadow - 자연스러운 그림자 & AO 보존 */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="md:col-span-4 bg-white/95 border border-black/[0.08] p-8 md:p-10 rounded-2xl shadow-[0_16px_40px_-12px_rgba(0,0,0,0.04)] flex flex-col justify-between cursor-pointer transition-all hover:border-black/20"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-6">
                <Layers className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-indigo-600 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full">
                NATURAL CONTACT
              </span>
              <h3 className="text-2xl font-black text-zinc-900 mt-4">
                스마트 그림자 보존
              </h3>
              <p className="text-zinc-500 text-xs mt-2 leading-relaxed">
                인위적으로 공중에 붕 뜬 느낌을 없애기 위해 접촉면 자연 그림자와 앰비언트 오클루전을 99.8% 계산 보존합니다.
              </p>
            </div>
            <div className="pt-6 border-t border-zinc-100 flex justify-between items-center text-xs font-mono text-indigo-600 font-bold">
              <span>AMBIENT SHADOW SYNC</span>
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </motion.div>

          {/* Card 5: 4-Cols Batch Autopilot - 대량 배치 다운로드 */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="md:col-span-4 bg-white/95 border border-black/[0.08] p-8 md:p-10 rounded-2xl shadow-[0_16px_40px_-12px_rgba(0,0,0,0.04)] flex flex-col justify-between cursor-pointer transition-all hover:border-black/20"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-100 flex items-center justify-center text-[#FF4200] mb-6">
                <Cpu className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#FF4200] bg-orange-50 border border-orange-100 px-3 py-1 rounded-full">
                BATCH AUTOPILOT
              </span>
              <h3 className="text-2xl font-black text-zinc-900 mt-4">
                쿠팡/스마트스토어 간편 규격
              </h3>
              <p className="text-zinc-500 text-xs mt-2 leading-relaxed">
                수십 장을 한 번에 드래그하여 흰색 배경 패딩 및 1:1 정사각형 리사이징 후 일괄 ZIP 다운로드를 지원합니다.
              </p>
            </div>
            <div className="pt-6 border-t border-zinc-100 flex justify-between items-center text-xs font-mono text-[#FF4200] font-bold">
              <span>BATCH PIPELINE READY</span>
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
