// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/LqipPlaceholderViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR lqip-placeholder
// Injected by: Antigravity 384-Byte Nano Data URI Blur-up Generator Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Layers, 
  Code2, 
  Check, 
  Copy, 
  CheckCircle2, 
  ShieldCheck, 
  Eye, 
  Zap, 
  Download,
  Gauge,
  Minimize2
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const SAMPLE_LQIP_IMG = 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=80';

/**
 * [STEP 01] LqipAspectAnalyzeViewer
 * - 텍스트: 이미지 종횡비 및 주요 색상 팔레트 추출
 * - 시각화: 16:9 비율 락 & 3대 지배적 기저 색상(Forest Green, Sky Mist, Earth Brown) 추출
 */
export const LqipAspectAnalyzeViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="alpha" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ASPECT & DOMINANT COLOR EXTRACTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          16:9 LOCKED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 종횡비 측정 & 기저 색상 덱 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 flex items-center justify-center bg-slate-900">
            <img src={SAMPLE_LQIP_IMG} alt="Source" className="w-full h-full object-cover" />
            
            {/* 16:9 가이드 프레임 오버레이 */}
            <div className="absolute inset-2 border-2 border-dashed border-emerald-400/60 rounded-lg pointer-events-none flex items-center justify-center">
              <span className="px-2 py-0.5 rounded bg-black/70 font-mono text-[9px] text-emerald-300 font-bold">
                16:9 LANDSCAPE (1.78:1)
              </span>
            </div>
          </div>

          {/* 3대 기저 색상 칩 */}
          <div className="mt-2 p-1.5 rounded-xl bg-slate-950 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">Dominant Base Palette:</span>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2D5A27] border border-white/20" /> #2D5A27
              </span>
              <span className="flex items-center gap-1 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-[#7CA982] border border-white/20" /> #7CA982
              </span>
              <span className="flex items-center gap-1 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E0DDCF] border border-white/20" /> #E0DDCF
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">ASPECT RATIO</span>
          <span className="font-mono text-xs font-bold text-white">16:9 (1.777)</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">CLS DEFENSE</span>
          <span className="font-mono text-xs font-bold text-emerald-400">0.000 SHIFT SHIELD</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">SCAN LATENCY</span>
          <span className="font-mono text-xs font-bold text-cyan-400">0.002 SEC</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] LqipNanoDownsampleViewer
 * - 텍스트: 16px~32px 극소형 나노 해상도 다운샘플링
 * - 시각화: 원본 4000x2250 ➔ 16x9 (144개) 나노 픽셀 모자이크 줌 뷰파인더
 */
export const LqipNanoDownsampleViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="alpha" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            16×9 NANO PIXEL DOWNSAMPLER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          144 PIXELS TOTAL
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 나노 픽셀 모자이크 확대 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex items-center justify-between backdrop-blur-md gap-3">
          
          {/* 좌측: 원본 고용량 (4.2 MB) */}
          <div className="flex-1 h-full rounded-xl overflow-hidden border border-white/15 bg-slate-900 flex flex-col relative">
            <img src={SAMPLE_LQIP_IMG} alt="Raw" className="w-full h-full object-cover" />
            <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-black/80 font-mono text-[7px] text-slate-300">
              ORIGINAL: 4.2 MB
            </div>
            <div className="absolute bottom-1 inset-x-1 text-center font-mono text-[7px] text-white/90 bg-black/60 rounded">
              4000 × 2250 px
            </div>
          </div>

          {/* 중앙 화살표 구분자 */}
          <div className="flex flex-col items-center gap-1 font-mono text-[7px] text-slate-400">
            <span className="text-cyan-400 font-bold">-99.9%</span>
            <span className="w-px h-8 bg-cyan-500/40" />
            <Minimize2 className="w-3.5 h-3.5 text-cyan-400" />
          </div>

          {/* 우측: 16x9 극소형 나노 픽셀 (384 Bytes) */}
          <div className="flex-1 h-full rounded-xl overflow-hidden border-2 border-cyan-500/60 bg-slate-950 flex flex-col items-center justify-center relative p-2">
            {/* 확대된 16x9 픽셀 모자이크 */}
            <div className="w-24 h-14 border border-cyan-400/40 rounded overflow-hidden relative shadow-lg">
              <img
                src={SAMPLE_LQIP_IMG}
                alt="Nano"
                className="w-full h-full object-cover filter blur-[1px] contrast-125"
                style={{ imageRendering: 'pixelated' }}
              />
              {/* 픽셀 그리드 격자 */}
              <div className="absolute inset-0 grid grid-cols-8 grid-rows-4 border border-cyan-500/30 opacity-40 pointer-events-none" />
            </div>

            <div className="mt-2 text-center font-mono text-[8px] space-y-0.5">
              <div className="text-cyan-300 font-bold">16 × 9 Nano Matrix</div>
              <div className="text-emerald-400 font-black">384 BYTES</div>
            </div>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">NANO RESOLUTION</span>
          <span className="font-mono text-xs font-bold text-white">16 × 9 PIXELS</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">SIZE DIET</span>
          <span className="font-mono text-xs font-bold text-emerald-400">384 BYTES (&lt; 0.4KB)</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">ALGORITHM</span>
          <span className="font-mono text-xs font-bold text-cyan-400">LANCZOS-3 SUBSAMPLE</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] LqipGaussianSmoothViewer
 * - 텍스트: 픽셀화 방지 및 부드러운 그러데이션 스무딩
 * - 시각화: 20px 가우시안 블러업(Blur-up) 점진적 스무딩 시뮬레이터
 */
export const LqipGaussianSmoothViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="alpha" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            GAUSSIAN BLUR-UP SIMULATOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          20PX SMOOTH RADIUS
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 블러업 시뮬레이터 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 flex items-center justify-center">
            {/* 부드러운 가우시안 블러 프리뷰 */}
            <img
              src={SAMPLE_LQIP_IMG}
              alt="Blurred"
              className="w-full h-full object-cover filter blur-[20px] scale-110"
            />

            {/* 중앙 블러업 인디케이터 배지 */}
            <div className="absolute px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-blue-400/50 font-mono text-[9px] text-blue-200 font-bold shadow-xl flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-cyan-300" />
              <span>SILKY BLUR-UP ACTIVE</span>
            </div>

            {/* 좌하단 픽셀 계단 현상 제로 배지 */}
            <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/70 font-mono text-[7px] text-slate-300">
              Anti-Aliasing: Smooth
            </div>
          </div>

          <div className="mt-2 px-2 py-1 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">CSS Filter Equivalent:</span>
            <span className="text-blue-300 font-bold">filter: blur(20px); transform: scale(1.1);</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">BLUR RADIUS</span>
          <span className="font-mono text-xs font-bold text-white">20PX GAUSSIAN</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">PIXELATION</span>
          <span className="font-mono text-xs font-bold text-emerald-400">0% ELIMINATED</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">TRANSITION</span>
          <span className="font-mono text-xs font-bold text-blue-400">0.3S CROSSFADE</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] LqipBase64EncodeViewer
 * - 텍스트: 인라인 Data URI 및 Next.js blurDataURL 생성
 * - 시각화: 384 Bytes 초경량 Base64 Data URI 문자열 및 Next.js 스펙 바인딩
 */
export const LqipBase64EncodeViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="alpha" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            NEXT.JS BLURDATAURL BINDER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          INLINE DATA URI
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: Next.js 컴포넌트 바인딩 뷰 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="p-2.5 rounded-xl bg-slate-950 border border-white/10 font-mono text-[8px] space-y-1.5">
            <div className="flex items-center justify-between text-slate-400 border-b border-white/5 pb-1">
              <span className="text-indigo-300 font-bold flex items-center gap-1">
                <Code2 className="w-3 h-3" />
                <span>Next.js Image Specification</span>
              </span>
              <span className="text-emerald-400 font-bold">READY</span>
            </div>

            {/* 코드 스니펫 */}
            <div className="text-slate-300 leading-relaxed bg-black/50 p-2 rounded border border-white/5 space-y-0.5">
              <div>&lt;<span className="text-indigo-400">Image</span></div>
              <div className="pl-3 text-cyan-300">src=&quot;/hero.jpg&quot; width=&#123;1920&#125; height=&#123;1080&#125;</div>
              <div className="pl-3 text-emerald-300">placeholder=&quot;blur&quot;</div>
              <div className="pl-3 text-amber-300">
                blurDataURL=&quot;<span className="text-slate-400">data:image/webp;base64,UklGRmYAAABXRU...</span>&quot;
              </div>
              <div>/&gt;</div>
            </div>
          </div>

          <div className="p-2 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">HTML Payload Weight:</span>
            <span className="text-emerald-400 font-bold">Only 384 Bytes (&lt; 0.05% of HTML)</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">FRAMEWORK SPEC</span>
          <span className="font-mono text-xs font-bold text-white">NEXT.JS / NUXT / SVELTE</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">INLINE PAYLOAD</span>
          <span className="font-mono text-xs font-bold text-indigo-400">384 BYTES EXACT</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">NETWORK OVERHEAD</span>
          <span className="font-mono text-xs font-bold text-emerald-400">FAST INITIAL PAINT</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] LqipInstantExportViewer
 * - 텍스트: 웹 프레임워크별 최적화 코드 원클릭 클립보드 복사
 * - 시각화: Next.js / HTML / CSS 3대 코드 원클릭 복사 & CLS 0점 완전 방어 HUD
 */
export const LqipInstantExportViewer: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="alpha" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            LQIP EXPORT COMPLETE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          CLS: MINIMIZED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 원클릭 복사 및 다운로드 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          {/* 완료 인포 헤더 */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <span>384 Bytes 초경량 LQIP 생성 완료</span>
                <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[8px] font-bold">
                  SEO 100
                </span>
              </div>
              <p className="font-mono text-[9px] text-slate-400">
                Core Web Vitals: <span className="text-emerald-400 font-bold">CLS 0.000 달성</span> · LCP 체감 단축: <span className="text-cyan-400 font-bold">-0.8s</span>
              </p>
            </div>
          </div>

          {/* 코드 프리셋 인디케이터 */}
          <div className="p-2.5 rounded-xl bg-slate-900 border border-white/10 font-mono text-[8px] flex items-center justify-between text-slate-300">
            <span className="flex items-center gap-1.5">
              <Code2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>Next.js blurDataURL & HTML 인라인 코드</span>
            </span>
            <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
              384 BYTES
            </span>
          </div>

          {/* 사출 조작 버튼군 */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex-1 py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-mono text-xs font-black flex items-center justify-center gap-1.5 transition-colors shadow-lg shadow-emerald-500/20"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? '스니펫 복사됨!' : 'Next.js 스니펫 복사'}</span>
            </button>
            <button className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-mono text-[10px] font-bold border border-white/10 flex items-center gap-1 transition-colors">
              <Download className="w-3.5 h-3.5 text-cyan-400" />
              <span>Data URI 저장</span>
            </button>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">CORE WEB VITALS</span>
          <span className="font-mono text-xs font-bold text-emerald-400">LOW CLS</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">SIZE DIET</span>
          <span className="font-mono text-xs font-bold text-white">384 BYTES</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">BROWSER COMPAT</span>
          <span className="font-mono text-xs font-bold text-cyan-400">WIDELY COMPATIBLE</span>
        </div>
      </div>
    </div>
  );
};
