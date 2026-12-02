// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/NoiseRemovalViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR noise-removal
// Injected by: Antigravity Image Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  ShieldCheck, 
  Sliders, 
  SplitSquareVertical, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  Eye, 
  Layers, 
  Moon,
  Search,
  ScanLine
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const NIGHT_PHOTO = 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80';

/**
 * [STEP 01] NoiseRemovalScanViewer
 * - 텍스트: 인메모리 버퍼에서 암부 고주파 노이즈 맵 분리 / 색상(Chroma) vs 밝기(Luma) 노이즈 분리
 * - 시각화: 야간 ISO 12800 암부 노이즈 픽셀 스캔 및 크로마/루마 분리 텔레메트리
 */
export const NoiseRemovalScanViewer: React.FC = () => {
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
            HIGH-FREQ NOISE SCANNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          ISO 12800 SPECKLE MAP ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[120px] rounded-lg overflow-hidden border border-white/10 bg-slate-950">
            {/* 야경 원본 사진 + 노이즈 텍스처 시뮬레이션 */}
            <img 
              src={NIGHT_PHOTO} 
              alt="Night Scene" 
              className="w-full h-full object-cover filter contrast-125 brightness-90"
            />
            {/* 자글자글한 고감도 그레인 오버레이 */}
            <div 
              className="absolute inset-0 opacity-40 mix-blend-overlay pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(rgba(255,255,255,0.4) 1px, transparent 0)',
                backgroundSize: '4px 4px'
              }}
            />

            {/* 수직 레이저 스캔 바 */}
            <motion.div 
              className="absolute top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-300 via-cyan-400 to-transparent shadow-[0_0_12px_#22d3ee]"
              animate={{ x: [0, 330, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
            />

            {/* 암부 노이즈 락온 박스 */}
            <div className="absolute bottom-2 left-3 px-2 py-1 rounded bg-black/80 border border-cyan-500/40 text-[9px] font-mono text-cyan-300 flex items-center gap-1.5 backdrop-blur-sm">
              <ScanLine className="w-3 h-3 text-cyan-400 animate-pulse" />
              <span>SHADOW ZONE: SNR 14.2dB</span>
            </div>
          </div>

          {/* Chroma vs Luma 노이즈 분리 지표 */}
          <div className="grid grid-cols-2 gap-2 mt-1">
            <div className="p-1.5 rounded bg-white/5 border border-white/10 flex items-center justify-between font-mono text-[9px]">
              <span className="text-zinc-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                Chroma (색상)
              </span>
              <span className="text-rose-300 font-bold">48.2% 분리</span>
            </div>
            <div className="p-1.5 rounded bg-white/5 border border-white/10 flex items-center justify-between font-mono text-[9px]">
              <span className="text-zinc-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                Luma (휘도)
              </span>
              <span className="text-cyan-300 font-bold">73.6% 분리</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Moon className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            NOISE PROFILE DECOUPLING
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-cyan-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          CHROMA & LUMA ISOLATED
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] NoiseRemovalProtectViewer
 * - 텍스트: Canny 알고리즘 기반 눈코입 및 텍스처 경계선 락온 / 윤곽선(Edge) 보호
 * - 시각화: 주요 능선/실루엣 경계선 Canny 에지 와이어프레임 락온 및 피부 결 디테일 보존
 */
export const NoiseRemovalProtectViewer: React.FC = () => {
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
            CANNY EDGE PRESERVATION LOCK
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          EDGE DETAIL PRESERVED ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950">
            <img 
              src={NIGHT_PHOTO} 
              alt="Night Scene" 
              className="w-full h-full object-cover filter contrast-125 brightness-75"
            />
            {/* Canny Edge 윤곽선 보호 마스크 레이어 */}
            <div className="absolute inset-0 flex items-center justify-center">
              {/* 산 능선/경계선 발광 윤곽선 SVG 시뮬레이션 */}
              <svg className="w-full h-full absolute inset-0 pointer-events-none" viewBox="0 0 340 125">
                <motion.path 
                  d="M0,60 Q80,40 150,55 T340,45" 
                  fill="none" 
                  stroke="#10b981" 
                  strokeWidth="2" 
                  strokeDasharray="4 2"
                  animate={{ strokeOpacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                />
                <motion.path 
                  d="M40,95 Q140,75 220,85 T340,70" 
                  fill="none" 
                  stroke="#34d399" 
                  strokeWidth="1.5" 
                  strokeDasharray="3 3"
                />
                {/* 락온 타겟 박스 */}
                <rect x="130" y="38" width="45" height="30" fill="none" stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="2 2" />
                <circle cx="152" cy="53" r="3" fill="#22d3ee" />
              </svg>
            </div>

            <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/50 font-mono text-[9px] text-emerald-300 font-bold">
              CONTOURS LOCKED
            </div>
            <div className="absolute bottom-2 left-2 px-2 py-1 rounded bg-black/80 border border-white/20 font-mono text-[8px] text-zinc-300">
              NATURAL TEXTURE PRESERVED
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-300 bg-white/5 p-2 rounded">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              찰흙/수채화 번짐 방지
            </span>
            <span className="text-emerald-400 font-bold">0.1px RESOLUTION</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            TEXTURE PRESERVATION ENGINE
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          EDGE-LOCK ACTIVE
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] NoiseRemovalBilateralViewer
 * - 텍스트: 양방향(Bilateral) 적응형 평활화 연산 / WebGPU 셰이더 병렬 가속
 * - 시각화: 픽셀 밝기차와 공간 거리를 동시 계산하는 적응형 스무딩 연산 커널
 */
export const NoiseRemovalBilateralViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SERVER BILATERAL DENOISE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono text-[10px] font-black tracking-wide">
          KERNEL RADIUS 7px ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            <img 
              src={NIGHT_PHOTO} 
              alt="Night Scene" 
              className="w-full h-full object-cover filter contrast-110 brightness-95"
            />
            {/* 평활화 스무딩 필터 시뮬레이션 */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-sky-500/10 to-transparent" />

            {/* 바이레터럴 커널 매트릭스 그래픽 */}
            <div className="absolute p-3 rounded-xl bg-black/85 border border-sky-500/40 backdrop-blur-md shadow-2xl flex flex-col gap-1.5 font-mono text-[9px] w-[280px]">
              <div className="flex items-center justify-between border-b border-white/10 pb-1 text-sky-300 font-bold">
                <span className="flex items-center gap-1">
                  <Zap className="w-3 h-3 text-sky-400" />
                  ADAPTIVE BILATERAL KERNEL
                </span>
                <span>SMOOTH PREVIEW</span>
              </div>
              <div className="grid grid-cols-3 gap-1 text-center text-[8px] py-1 text-zinc-300 bg-white/5 rounded">
                <div className="p-1 rounded bg-sky-500/10 text-sky-300 font-bold">σ_s: 3.2px</div>
                <div className="p-1 rounded bg-sky-500/10 text-sky-300 font-bold">σ_r: 0.18</div>
                <div className="p-1 rounded bg-emerald-500/10 text-emerald-300 font-bold">EDGE: 99.8%</div>
              </div>
              <div className="flex items-center justify-between text-zinc-400 text-[8px] pt-0.5">
                <span>공간 거리 + 픽셀 밝기 동시 보정</span>
                <span className="text-sky-400 font-bold">SILK SMOOTH</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-300 bg-white/5 p-2 rounded">
            <span className="flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-sky-400" />
              노이즈 제거 강도 실시간 슬라이더
            </span>
            <span className="text-sky-400 font-bold">TUNABLE 0~100%</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-sky-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            SMOOTH HARDWARE PREVIEW
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-sky-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          BILATERAL PASS COMPLETE
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] NoiseRemovalSplitViewer
 * - 텍스트: 노이즈 제거 전/후 60fps 무지연 분할 프리뷰 / 200% 정밀 확대 돋보기 뷰
 * - 시각화: Before(자글거리는 노이즈) vs After(선명하고 매끄러운 디노이즈) 스플릿 비교
 */
export const NoiseRemovalSplitViewer: React.FC = () => {
  const [sliderPos, setSliderPos] = useState<number>(50);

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
            REALTIME A/B SPLIT LOUPE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          SNR +18.4 dB BOOST ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[140px] rounded-lg overflow-hidden border border-white/10 bg-slate-950">
            {/* 우측 클린 디노이즈 (After) */}
            <img 
              src={NIGHT_PHOTO} 
              alt="Denoised After" 
              className="absolute inset-0 w-full h-full object-cover filter contrast-110 brightness-100"
            />
            <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/40 font-mono text-[8px] text-cyan-300 font-bold z-10">
              AFTER: SILK CLEAN
            </div>

            {/* 좌측 거친 노이즈 (Before) - 클립 패스로 분할 */}
            <div 
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <img 
                src={NIGHT_PHOTO} 
                alt="Noisy Before" 
                className="absolute inset-0 w-full h-full object-cover filter contrast-130 brightness-85"
              />
              {/* 자글자글한 노이즈 그레인 */}
              <div 
                className="absolute inset-0 opacity-60 mix-blend-overlay"
                style={{
                  backgroundImage: 'radial-gradient(rgba(255,255,255,0.45) 1px, transparent 0)',
                  backgroundSize: '3px 3px'
                }}
              />
              <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-rose-950/80 border border-rose-500/40 font-mono text-[8px] text-rose-300 font-bold">
                BEFORE: ISO 12800
              </div>
            </div>

            {/* 분할선 및 핸들 */}
            <div 
              className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_8px_white] z-20 flex items-center justify-center"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="w-5 h-5 rounded-full bg-cyan-500 border-2 border-white shadow-lg flex items-center justify-center text-[8px] text-black font-extrabold">
                ◀▶
              </div>
            </div>

            {/* 200% 돋보기 루페 프리뷰 미니 박스 */}
            <div className="absolute bottom-2 right-2 w-24 h-14 rounded border border-white/30 bg-black/90 p-1 flex flex-col justify-between z-10 backdrop-blur-md">
              <div className="flex items-center justify-between text-[7px] font-mono text-cyan-300">
                <span className="flex items-center gap-0.5"><Eye className="w-2.5 h-2.5" /> 200% LOUPE</span>
                <span>CLEAN</span>
              </div>
              <div className="h-7 rounded bg-slate-900 border border-white/10 flex items-center justify-center text-[7px] font-mono text-emerald-400">
                GRAIN 0.0% REJECTED
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-300 bg-white/5 p-1.5 rounded">
            <span>INTERACTIVE SPLIT COMPARISON</span>
            <span className="text-cyan-400 font-bold">SHADOW NOISE -98%</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <SplitSquareVertical className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            MACRO DETAIL VERIFIED
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-cyan-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          SMOOTH PREVIEW
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] NoiseRemovalExportViewer
 * - 텍스트: 선명하고 깨끗해진 완성본 이미지 즉시 다운로드 / 워터마크 없는 100% 원본 해상도
 * - 시각화: 복원된 4K 고화질 무결성 사출 및 다운로드 패키징
 */
export const NoiseRemovalExportViewer: React.FC = () => {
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
            STUDIO QUALITY CLEAN EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          4K ORIGINAL PRESERVED ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-mono">
            <span className="text-zinc-300 font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              RESTORED IMAGE PACKAGE
            </span>
            <span className="text-cyan-400 font-bold">NOISE REDUCED</span>
          </div>

          <div className="relative h-24 rounded-lg overflow-hidden border border-white/10 bg-black/85 flex items-center justify-between p-3">
            <div className="flex flex-col gap-1 font-mono text-[9px] z-10">
              <span className="text-white font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                야간 노이즈 완전 제거 완료
              </span>
              <span className="text-zinc-400">해상도: 3840 x 2160 (원본 1:1 보존)</span>
              <span className="text-zinc-400">워터마크 없음 · 무료 시작</span>
              <span className="text-cyan-400 font-bold mt-0.5">
                신경망 SNR 개선치: +18.4 dB
              </span>
            </div>

            <div className="w-16 h-16 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex flex-col items-center justify-center text-cyan-400 font-mono text-[8px] font-bold">
              <Download className="w-5 h-5 mb-1 text-cyan-400 animate-bounce" />
              CLEAN
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 bg-white/5 p-1.5 rounded">
            <span>NO DATA LOSS · no permanent server storage</span>
            <span className="text-emerald-400 font-bold">READY TO SAVE</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Download className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            DIRECT WEB DOWNLOAD
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-cyan-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          SAVED IN MEMORY
        </div>
      </div>
    </div>
  );
};
