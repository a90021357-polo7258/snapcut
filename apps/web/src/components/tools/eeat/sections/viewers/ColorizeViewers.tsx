// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/ColorizeViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR colorize
// Injected by: Antigravity CIELAB Neural Chromatic Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Palette, 
  Layers, 
  Sparkles, 
  Sliders, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  ShieldCheck, 
  Cpu, 
  Image as ImageIcon
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const SAMPLE_PHOTO = '/assets/showcase/portrait_senior_man.jpg';

/**
 * [STEP 01] ColorizeLumaDecomposeViewer
 * - 텍스트: 흑백 이미지 명도 L-채널 분리 및 정규화
 * - 시각화: CIELAB 색공간에서 흑백 원본의 섬세한 휘도(Luma) 계조를 완벽 분해하고 필름 그레인 보존
 */
export const ColorizeLumaDecomposeViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            CIELAB LUMA (L*) DECOMPOSITION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          LUMINANCE EXTRACTED: PRESERVED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 흑백 모노크롬 원본 */}
            <img 
              src={SAMPLE_PHOTO} 
              alt="Monochrome Luma" 
              className="w-full h-full object-cover filter grayscale contrast-110"
            />

            {/* 휘도 채널 스캐닝 레이저 */}
            <motion.div 
              className="absolute inset-0 bg-amber-500/10 pointer-events-none border-y-2 border-amber-400"
              animate={{ y: ['-100%', '100%'] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
            />

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-amber-400 text-amber-300 font-mono text-[8px] flex items-center gap-1">
              <Layers className="w-3 h-3 text-amber-400" />
              <span>L* CHANNEL: 0-100 NATIVE SCALE</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px]">
              ANALOG GRAIN PRESERVED
            </div>
          </div>

          {/* Luma 메트릭 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">COLORSPACE</span>
              <span className="font-black text-amber-400">CIELAB 1976</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">CHROMA TARGET</span>
              <span className="font-black text-cyan-400">a*, b* UNINITIALIZED</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">SPEED</span>
              <span className="font-black text-emerald-400">0.02s EXTRACTION</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-amber-400 animate-spin" style={{ animationDuration: '3s' }} />
          <span>명암 대비를 왜곡하지 않고 색상(a*, b*) 정보만 얹기 위한 기초 텐서 생성 완료</span>
        </div>
        <div className="font-mono text-[10px] text-amber-400 font-bold">LUMA PRESERVED ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] ColorizeSemanticParserViewer
 * - 텍스트: 인물·피부·의류·배경 시맨틱 영역 인식
 * - 시각화: 신경망 비전 모델이 피부, 머리카락, 의류, 배경의 경계를 구획하여 색 번짐 방지
 */
export const ColorizeSemanticParserViewer: React.FC = () => {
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
            SEMANTIC SEGMENTATION PARSER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          4 SEMANTIC CLASSES PARSED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 흑백 사진 */}
            <img 
              src={SAMPLE_PHOTO} 
              alt="Semantic Masking" 
              className="w-full h-full object-cover filter grayscale"
            />

            {/* 시맨틱 분할 컬러 마스크 오버레이 (피부: 핑크, 배경: 블루, 의류: 그린) */}
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/30 via-rose-500/40 to-blue-500/30 mix-blend-color pointer-events-none" />

            {/* 세그먼트 배지들 */}
            <div className="absolute top-2 left-2 z-20 px-1.5 py-0.5 rounded bg-rose-950/80 border border-rose-400 text-rose-300 font-mono text-[7px]">
              CLASS: SKIN (MELANIN a*, b*)
            </div>
            <div className="absolute top-2 right-2 z-20 px-1.5 py-0.5 rounded bg-blue-950/80 border border-blue-400 text-blue-300 font-mono text-[7px]">
              CLASS: BACKGROUND
            </div>
            <div className="absolute bottom-2 left-2 z-20 px-1.5 py-0.5 rounded bg-emerald-950/80 border border-emerald-400 text-emerald-300 font-mono text-[7px]">
              CLASS: TEXTILE
            </div>
          </div>

          {/* 파서 메트릭 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">BLEED SHIELD</span>
              <span className="font-black text-emerald-400">0.00 PX BLEED</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">PRECISION</span>
              <span className="font-black text-cyan-400">99.4% IoU</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">SPEED</span>
              <span className="font-black text-white">SMOOTH PREVIEW</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-emerald-400" />
          <span>하늘 색이 옷에 번지거나 살구색이 배경으로 튀는 현상을 정밀하게 방어</span>
        </div>
        <div className="font-mono text-[10px] text-emerald-400 font-bold">PARSER ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] ColorizeChromaTensorViewer
 * - 텍스트: ONNX 딥러닝 ab 채널 크로마 합성
 * - 시각화: 흑백 사진 위에 실시간 ab 채널 신경망 텐서가 풀컬러를 주입하는 A/B 스플릿 비교
 */
export const ColorizeChromaTensorViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SERVER AI CHROMA COLORIZATION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          FULL COLOR RECONSTRUCTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 흑백 원본 (베이스) */}
            <img 
              src={SAMPLE_PHOTO} 
              alt="Monochrome Base" 
              className="absolute inset-0 w-full h-full object-cover filter grayscale contrast-105"
            />

            {/* 풀컬러 복원 레이어 (스플릿 와이프) */}
            <motion.div 
              className="absolute inset-y-0 right-0 overflow-hidden border-l-2 border-rose-400 shadow-[-5px_0_15px_rgba(244,63,94,0.4)]"
              animate={{ width: ['20%', '85%', '20%'] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img 
                src={SAMPLE_PHOTO} 
                alt="Full Color Inferred" 
                className="absolute inset-y-0 right-0 max-w-none h-full object-cover filter contrast-105"
                style={{ width: '334px' }}
              />
              <div className="absolute left-2 top-2 px-1.5 py-0.5 rounded bg-black/80 font-mono text-[8px] text-rose-300">
                AI COLOR INFERRED
              </div>
            </motion.div>

            <div className="absolute left-2 top-2 px-1.5 py-0.5 rounded bg-black/80 font-mono text-[8px] text-slate-400">
              100% MONO
            </div>
          </div>

          {/* 추론 메트릭 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">TENSOR INFERENCE</span>
              <span className="font-black text-rose-400">SERVER AI</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">SERVER UPLOAD</span>
              <span className="font-black text-emerald-400">HTTPS · Auto-Delete (~1h)</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">COLOR DEPTH</span>
              <span className="font-black text-white">32-BIT sRGB</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Cpu className="w-3.5 h-3.5 text-rose-400" />
          <span>신경망 ab 채널 크로마 합성으로 시간대와 빛의 방향을 계산한 입체적 컬러 주입</span>
        </div>
        <div className="font-mono text-[10px] text-rose-400 font-bold">NEURAL CHROMA ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] ColorizeToneBalancerViewer
 * - 텍스트: 히스토그램 다이내믹 밸런스 및 채도 미세 조정
 * - 시각화: 빈티지 웜톤부터 모던 비비드톤까지 감성 조율 슬라이더 인터랙션
 */
export const ColorizeToneBalancerViewer: React.FC = () => {
  const [toneMode, setToneMode] = useState<'vintage' | 'natural' | 'vivid'>('natural');

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="alpha" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            COLOR TONE & TEMPERATURE BALANCER
          </span>
        </div>
        <div className="flex items-center gap-1">
          {(['vintage', 'natural', 'vivid'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setToneMode(mode)}
              className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold uppercase transition-all cursor-pointer ${
                toneMode === mode
                  ? 'bg-blue-500 text-white shadow-md'
                  : 'bg-black/60 text-slate-400 hover:text-white border border-white/10'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 톤 모드에 따라 필터 적용 */}
            <img 
              src={SAMPLE_PHOTO} 
              alt="Tone Balanced" 
              className="w-full h-full object-cover transition-all duration-300"
              style={{
                filter: 
                  toneMode === 'vintage'
                    ? 'sepia(0.25) saturate(1.1) contrast(1.05)'
                    : toneMode === 'vivid'
                    ? 'saturate(1.35) contrast(1.15)'
                    : 'saturate(1.05) contrast(1.08)'
              }}
            />

            <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/85 border border-blue-400 text-[8px] font-mono text-blue-300">
              MODE: {toneMode.toUpperCase()} TONE
            </div>
            <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-[8px] font-mono text-emerald-300">
              ✓ OVER-SATURATION SUPPRESSED
            </div>
          </div>

          {/* 톤 파라미터 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">MELANIN TONE</span>
              <span className="font-black text-rose-400">NATURAL WARM</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">WHITE BALANCE</span>
              <span className="font-black text-emerald-400">D65 6500K</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">LATENCY</span>
              <span className="font-black text-white">0ms INSTANT</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Palette className="w-3.5 h-3.5 text-blue-400" />
          <span>사용자 취향에 맞게 온화한 빈티지 톤부터 현대적인 비비드 컬러까지 자유롭게 튜닝</span>
        </div>
        <div className="font-mono text-[10px] text-blue-400 font-bold">BALANCER ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] ColorizeHiResExportViewer
 * - 텍스트: 원래 해상도 100% 보존 무손실 컬러본 저장
 * - 시각화: 흑백 원본 해상도 100% 무손실 복원 컬러 파일 즉시 다운로드
 */
export const ColorizeHiResExportViewer: React.FC = () => {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2000);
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
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            FULL COLOR RESTORATION EXPORT READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide flex items-center gap-1.5">
          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
          <span>32-BIT COLOR MASTER READY</span>
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 최종 완성된 생생한 컬러 사진 */}
            <img 
              src={SAMPLE_PHOTO} 
              alt="Final Colorized" 
              className="w-full h-full object-cover filter contrast-110"
            />

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400/50 flex items-center gap-1 text-[8px] font-mono text-emerald-300">
              <Sparkles className="w-2.5 h-2.5 text-amber-400" />
              <span>FULL COLOR 32-BIT · HIGH-RES</span>
            </div>
          </div>

          {/* 다운로드 버튼 */}
          <div className="w-full pt-1 flex items-center justify-between gap-2">
            <div className="flex flex-col font-mono text-[9px]">
              <span className="text-slate-400">RESOLUTION</span>
              <span className="font-bold text-white">ORIGINAL PRESERVED</span>
            </div>
            <button
              onClick={handleDownload}
              className={`flex-1 py-1.5 px-3 rounded-lg font-mono text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-lg cursor-pointer ${
                downloaded
                  ? 'bg-emerald-500 text-white'
                  : 'bg-gradient-to-r from-amber-500 to-rose-500 text-black hover:brightness-110'
              }`}
            >
              {downloaded ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>DOWNLOAD SAVED!</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span>DOWNLOAD COLORIZED</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          <span>가족 앨범 인화용 고화질 컬러 복원본을 안전하게 다운로드(서버 파일 약 1시간 후 자동 삭제)</span>
        </div>
        <div className="font-mono text-[10px] text-amber-400 font-bold">HTTPS · 1H DELETE</div>
      </div>
    </div>
  );
};
