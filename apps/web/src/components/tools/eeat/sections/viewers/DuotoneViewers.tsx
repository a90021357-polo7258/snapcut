// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/DuotoneViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR duotone
// Injected by: Antigravity Image Precision Engine
// ============================================================================
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Palette, 
  Layers, 
  Sparkles, 
  Sliders, 
  Download, 
  ShieldCheck, 
  CheckCircle2, 
  Activity, 
  Zap,
  Sun,
  Moon
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

/**
 * [STEP 01] DuotoneLumaExtractViewer
 * - 텍스트: Rec.709 휘도 그레이 추출 / 피부 톤 밝기 균형 유지 / 로컬 메모리 단독 처리
 * - 시각화: 색상을 버리고 Rec.709 공식에 맞춘 고화질 흑백 휘도(Luma) 뼈대 맵 추출 뷰
 */
export const DuotoneLumaExtractViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            REC.709 LUMA EXTRACTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/40 font-mono text-[10px] font-black tracking-wide">
          SKIN-TONE BALANCED ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/70 shadow-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-mono">
            <span className="text-zinc-300 font-bold flex items-center gap-1.5">
              <Sun className="w-3.5 h-3.5 text-orange-400" />
              LUMINANCE SKELETON EXTRACTION
            </span>
            <span className="text-orange-400 font-bold">0.02s FAST</span>
          </div>

          {/* 중앙 흑백 휘도 맵 시연 */}
          <div className="relative h-24 rounded-lg overflow-hidden border border-white/10 bg-black/80 flex items-center justify-between p-3">
            <img 
              src="https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80" 
              alt="Luma Grayscale" 
              className="absolute inset-0 w-full h-full object-cover filter grayscale contrast-125 opacity-70"
            />
            <div className="relative z-10 flex flex-col gap-1 font-mono text-[9px] bg-black/80 p-2 rounded border border-white/10">
              <span className="text-orange-300 font-bold">Rec.709 가중치:</span>
              <span className="text-zinc-300">Y = 0.2126 R + 0.7152 G + 0.0722 B</span>
              <span className="text-emerald-400 font-extrabold mt-0.5">안면 입체감 최대한 보존</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 bg-white/5 p-1.5 rounded">
            <span>ISOLATED LUMINANCE CHANNEL</span>
            <span className="text-white font-bold">READY FOR COLOR PAIR</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-orange-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            REC.709 LUMINANCE CHANNEL SKELETON
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-orange-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          BALANCED TONE
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] DuotonePalettePairViewer
 * - 텍스트: 그림자와 하이라이트 색상 쌍 / 추천 팔레트 원클릭 적용 / HEX 직접 입력
 * - 시각화: Shadow(어두운 영역) vs Highlight(밝은 영역) 듀오 팔레트 매칭 카드
 */
export const DuotonePalettePairViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            DUO-COLOR PALETTE PAIR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          NAVY & AMBER POSTER PAIR ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-emerald-500/30 bg-black/75 shadow-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-mono">
            <span className="text-zinc-300 font-bold flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-emerald-400" />
              SHADOW & HIGHLIGHT COLOR SPEC
            </span>
            <span className="text-emerald-400 font-bold">PRESET ACTIVE</span>
          </div>

          {/* 듀오 팔레트 2색 분할 카드 */}
          <div className="grid grid-cols-2 gap-3 my-1">
            <div className="p-3 rounded-lg border border-blue-500/40 bg-blue-500/10 flex flex-col justify-between">
              <div className="flex items-center gap-1.5 text-blue-400 font-mono text-[9px] font-bold">
                <Moon className="w-3 h-3" />
                <span>SHADOW (그림자)</span>
              </div>
              <div className="my-2 h-8 rounded bg-[#0A192F] border border-blue-400/40 flex items-center justify-center font-mono text-[9px] text-white font-bold shadow-md">
                #0A192F (DEEP NAVY)
              </div>
              <span className="font-mono text-[8px] text-zinc-400">암부 영역 0..128 매핑</span>
            </div>

            <div className="p-3 rounded-lg border border-amber-500/40 bg-amber-500/10 flex flex-col justify-between">
              <div className="flex items-center gap-1.5 text-amber-400 font-mono text-[9px] font-bold">
                <Sun className="w-3 h-3" />
                <span>HIGHLIGHT (명부)</span>
              </div>
              <div className="my-2 h-8 rounded bg-[#F59E0B] border border-amber-400/40 flex items-center justify-center font-mono text-[9px] text-black font-black shadow-md">
                #F59E0B (WARM AMBER)
              </div>
              <span className="font-mono text-[8px] text-zinc-400">명부 영역 129..255 매핑</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 bg-white/5 p-1.5 rounded">
            <span>SPOTIFY & MAGAZINE COVER STYLE</span>
            <span className="text-amber-400 font-bold">HARMONIC RATIO</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Palette className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            SHADOW & HIGHLIGHT 2-COLOR DESIGN
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          HEX CUSTOMIZABLE
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] DuotoneGradientMapViewer
 * - 텍스트: 256단계 그라디언트 룩업 보간 / 밴딩 없는 부드러운 계조 / 대비 구조 그대로 보존
 * - 시각화: 0에서 255까지 256단계 선형 보간 룩업 테이블(LUT) 그라데이션 및 밴딩 방지 곡선
 */
export const DuotoneGradientMapViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            256-STEP GRADIENT LUT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          SMOOTH INTERPOLATION ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-rose-500/30 bg-black/75 shadow-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-mono">
            <span className="text-zinc-300 font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-rose-400" />
              LOOKUP TABLE (LUT) MAPPING
            </span>
            <span className="text-rose-400 font-bold">256 STEPS</span>
          </div>

          {/* 256단계 그라디언트 바 시연 */}
          <div className="space-y-2 my-1">
            <div className="h-10 rounded-lg bg-gradient-to-r from-[#0A192F] via-[#7C2D12] to-[#F59E0B] border border-white/20 shadow-inner flex items-center justify-between px-3 font-mono text-[8.5px] text-white">
              <span className="font-bold">0 (BLACK)</span>
              <span className="font-black px-1.5 py-0.5 rounded bg-black/60">LUT LINEAR BLEND</span>
              <span className="font-bold">255 (WHITE)</span>
            </div>

            <div className="flex justify-between text-[8px] font-mono text-zinc-400 px-1">
              <span>#0A192F (NAVY)</span>
              <span>부드러운 중간조 계조</span>
              <span>#F59E0B (AMBER)</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 bg-white/5 p-1.5 rounded">
            <span>ORIGINAL CONTRAST STRUCTURE</span>
            <span className="text-white font-bold">PRESERVED</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            256-STEP LOOKUP TABLE INTERPOLATION
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-rose-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          NO BANDING
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] DuotoneIntensityBlendViewer
 * - 텍스트: 원본 컬러 믹스 비율 슬라이더 / 은은한 틴트부터 완전 듀오톤까지 / 60fps 실시간 확인
 * - 시각화: Intensity(강도) 슬라이더 (0% ~ 100%) 및 실시간 듀오톤 틴트 블렌딩 뷰포트
 */
export const DuotoneIntensityBlendViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            INTENSITY BLEND CONSOLE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          SMOOTH · REAL-TIME MIX ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-blue-500/30 bg-black/75 shadow-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-mono">
            <span className="text-zinc-300 font-bold flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-blue-400" />
              ORIGINAL COLOR & DUOTONE MIX
            </span>
            <span className="text-blue-400 font-bold">INTENSITY: 85%</span>
          </div>

          {/* 강도 슬라이더 게이지 */}
          <div className="space-y-2 bg-black/80 p-3 rounded-lg border border-white/10">
            <div className="flex justify-between text-[10px] font-mono">
              <span className="text-zinc-300">듀오톤 효과 강도</span>
              <span className="text-blue-400 font-black">85% (CINEMATIC)</span>
            </div>
            <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden relative">
              <div className="h-full bg-gradient-to-r from-blue-500 to-amber-500 rounded-full w-[85%]" />
            </div>
            <div className="flex justify-between text-[8px] font-mono text-zinc-500">
              <span>0% (은은한 틴트)</span>
              <span>50% (내추럴 믹스)</span>
              <span>100% (완전 포스터)</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 bg-white/5 p-1.5 rounded">
            <span>INSTANT FEEDBACK</span>
            <span className="text-white font-bold">RESPONSIVE PREVIEW</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Sliders className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            REALTIME VARIABLE INTENSITY MIXER
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-blue-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          SMOOTH TRANSITION
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] DuotoneInstantExportViewer
 * - 텍스트: 고해상도 듀오톤 이미지 저장 / 포스터와 커버로 바로 쓰는 원본 해상도 출력
 * - 시각화: 완성된 감각적 듀오톤 포스터 및 원클릭 사출 준비
 */
export const DuotoneInstantExportViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            DUOTONE EXPORT READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          HTTPS · AUTO-DELETE ~1H ✓
        </div>
      </div>

      {/* 중앙 원클릭 사출 카드 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] rounded-xl overflow-hidden border border-amber-500/40 bg-black/85 shadow-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                <Palette className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white font-mono">DUOTONE_POSTER.PNG</p>
                <p className="text-[10px] text-zinc-400 font-mono">3840 × 2160 · 4K COVER READY</p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-mono text-[9px] font-extrabold border border-amber-500/40">
              NO WATERMARK
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
            <div className="p-2 rounded bg-white/5 border border-white/5 text-zinc-300">
              <span className="text-zinc-400 block text-[9px]">COLOR PROFILE</span>
              <span className="font-bold text-amber-400">NAVY & AMBER</span>
            </div>
            <div className="p-2 rounded bg-white/5 border border-white/5 text-zinc-300">
              <span className="text-zinc-400 block text-[9px]">EXPORT SPEED</span>
              <span className="font-bold text-white">0.05s INSTANT</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Download className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            1-CLICK HIGH-RES DUOTONE EXPORT
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-amber-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          ORIGINAL RES KEPT
        </div>
      </div>
    </div>
  );
};
