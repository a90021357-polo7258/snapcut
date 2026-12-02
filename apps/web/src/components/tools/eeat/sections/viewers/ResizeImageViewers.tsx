// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/ResizeImageViewers.tsx]
// ⚠️ FROZEN LAYOUT BLOCK: VISUAL DEMO FOR resize-image
// Injected by: Antigravity Image Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Scaling, 
  Lock, 
  Unlock, 
  Sparkles, 
  Printer, 
  Download, 
  ShieldCheck, 
  CheckCircle2,
  Layers,
  Activity
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

/**
 * [STEP 01] ResizeRatioLockViewer
 * - 텍스트: 비율 잠금(Lock Aspect) 및 SNS 프리셋·픽셀·퍼센트·피사체 유지 리사이즈
 * - 시각화: 가로 W와 세로 H의 잠금(Lock) 링크와 1920×1080 ➔ 1080×608 자동 계산
 */
export const ResizeRatioLockViewer: React.FC = () => {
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
            ASPECT-RATIO LOCKON
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          ASPECT RATIO LOCK
        </div>
      </div>

      {/* 중앙 종횡비 수학적 계산 워크벤치 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] rounded-xl overflow-hidden border border-blue-500/30 bg-black/80 shadow-2xl p-4 space-y-3.5">
          {/* 가로 / 세로 비율 연동 컨트롤러 */}
          <div className="space-y-2 font-mono">
            <div className="flex items-center justify-between text-[11px] text-zinc-400">
              <span>TARGET RESOLUTION</span>
              <span className="text-blue-400 font-bold flex items-center gap-1">
                <Lock className="w-3 h-3 text-blue-400" />
                16:9 PROPORTIONAL
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 relative">
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-center">
                <span className="text-[9px] text-zinc-400 block">WIDTH (W)</span>
                <span className="text-sm font-extrabold text-white">1080 px</span>
              </div>
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-center">
                <span className="text-[9px] text-zinc-400 block">HEIGHT (H)</span>
                <span className="text-sm font-extrabold text-blue-400">608 px</span>
              </div>
              {/* 중앙 결속 자물쇠 링크 링 */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-blue-600 border border-blue-300 flex items-center justify-center shadow-lg">
                <Lock className="w-3 h-3 text-white" />
              </div>
            </div>
          </div>

          {/* 퍼센트 퀵 스케일 프리셋 */}
          <div className="flex items-center justify-between gap-1.5 pt-1 font-mono text-[10px]">
            {['25%', '50%', '75%', '원본'].map((pct) => (
              <span 
                key={pct}
                className={`flex-1 py-1 text-center rounded border transition-all ${
                  pct === '50%' 
                    ? 'bg-blue-500 text-white font-bold border-blue-400' 
                    : 'bg-white/5 text-zinc-400 border-white/5'
                }`}
              >
                {pct}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 하단 인터랙티브 드로어 */}
      <div className="absolute inset-x-3.5 bottom-3.5 z-30 pointer-events-none">
        <div className="w-full rounded-xl bg-black/90 backdrop-blur-xl border border-white/15 p-2.5 px-3.5 flex items-center justify-between shadow-2xl">
          <div className="flex items-center gap-2.5">
            <span className="px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/40 text-[9px] font-mono font-bold">
              RATIO LOCK
            </span>
            <span className="text-xs font-semibold text-white">가로세로 비율 연동 자물쇠 시스템</span>
          </div>
          <span className="font-mono text-[10px] text-blue-400 font-bold">RATIO LOCK</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] ResizeLanczos3Viewer
 * - 텍스트: 글자가 뭉개지지 않고 또렷하게 살아있는 하이엔드 안티에일리어싱 / 3차 싱크 커널 안티에일리어싱 보간 필터
 * - 시각화: Bilinear vs Lanczos-3 서브픽셀 보간 스플릿과 3-Lobed Sinc 웨이브폼
 */
export const ResizeLanczos3Viewer: React.FC = () => {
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
            LANCZOS-3 SINC KERNEL
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          COVER · CONTAIN · FILL
        </div>
      </div>

      {/* 중앙 리샘플링 커널 비교 뷰 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[210px] rounded-xl overflow-hidden border border-emerald-500/30 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono border-b border-white/10 pb-2">
            <span className="text-zinc-400">3-LOBED SINC WEIGHTING</span>
            <span className="text-emerald-400 font-bold">WITHOUT ENLARGEMENT</span>
          </div>

          {/* 중앙 비교 뷰파인더 */}
          <div className="relative h-24 rounded-lg bg-[#0c1017] border border-white/10 overflow-hidden grid grid-cols-2">
            {/* 좌측: 저가형 Bilinear (블러) */}
            <div className="relative border-r border-white/10 flex flex-col items-center justify-center p-2 bg-black/40">
              <span className="text-[10px] text-zinc-400 font-bold blur-[0.6px]">BILINEAR BLUR</span>
              <span className="text-[8px] text-red-400/80 font-mono mt-1">계단 현상 발생</span>
            </div>
            {/* 우측: Lanczos-3 (선명) */}
            <div className="relative flex flex-col items-center justify-center p-2 bg-emerald-950/20">
              <span className="text-[10px] text-emerald-300 font-black tracking-wider">LANCZOS-3 SHARP</span>
              <span className="text-[8px] text-emerald-400 font-mono mt-1">선명한 엣지 복원</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono bg-white/5 px-2.5 py-1 rounded">
            <span className="text-zinc-300">KERNEL BANDWIDTH</span>
            <span className="text-emerald-400 font-bold">a = 3 RADIUS OPTIMAL</span>
          </div>
        </div>
      </div>

      {/* 하단 인터랙티브 드로어 */}
      <div className="absolute inset-x-3.5 bottom-3.5 z-30 pointer-events-none">
        <div className="w-full rounded-xl bg-black/90 backdrop-blur-xl border border-white/15 p-2.5 px-3.5 flex items-center justify-between shadow-2xl">
          <div className="flex items-center gap-2.5">
            <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[9px] font-mono font-bold">
              RESAMPLING
            </span>
            <span className="text-xs font-semibold text-white">3차 싱크 안티에일리어싱 보간 필터</span>
          </div>
          <span className="font-mono text-[10px] text-emerald-400 font-bold">HD CLARITY</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] ResizeSharpeningViewer
 * - 텍스트: 축소 후에도 흐려지지 않는 선명한 에지 / 마이크로 언샵 마스크 디테일 보존
 * - 시각화: 마이크로 콘트라스트 에지 마스크와 언샵 마스크 부스트
 */
export const ResizeSharpeningViewer: React.FC = () => {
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
            UNSHARP MASK ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          CONTENT-AWARE OPTION
        </div>
      </div>

      {/* 중앙 에지 마이크로 콘트라스트 뷰 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[210px] rounded-xl overflow-hidden border border-amber-500/30 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono border-b border-white/10 pb-2">
            <span className="text-zinc-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              MICRO-CONTRAST RESTORE
            </span>
            <span className="text-amber-400 font-bold">RADIUS 0.8PX</span>
          </div>

          {/* 에지 추출 네온 뷰파인더 */}
          <div className="relative h-24 rounded-lg bg-[#0c1017] border border-white/10 overflow-hidden flex items-center justify-center">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" 
              alt="Portrait Details" 
              className="w-full h-full object-cover contrast-125 opacity-70"
            />
            {/* 엣지 샤프닝 오버레이 배지 */}
            <div className="absolute inset-0 bg-amber-500/10 flex items-center justify-center">
              <span className="px-2.5 py-1 rounded bg-black/85 border border-amber-400/40 text-amber-300 font-mono text-[10px] font-extrabold tracking-wider">
                RAZOR-SHARP TEXT & EDGES
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono bg-white/5 px-2.5 py-1 rounded">
            <span className="text-zinc-300">HALO ARTIFACT SUPPRESSION</span>
            <span className="text-emerald-400 font-bold">THRESHOLD: 2 LVL</span>
          </div>
        </div>
      </div>

      {/* 하단 인터랙티브 드로어 */}
      <div className="absolute inset-x-3.5 bottom-3.5 z-30 pointer-events-none">
        <div className="w-full rounded-xl bg-black/90 backdrop-blur-xl border border-white/15 p-2.5 px-3.5 flex items-center justify-between shadow-2xl">
          <div className="flex items-center gap-2.5">
            <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[9px] font-mono font-bold">
              SHARPEN BOOST
            </span>
            <span className="text-xs font-semibold text-white">마이크로 엣지 콘트라스트 복원</span>
          </div>
          <span className="font-mono text-[10px] text-amber-400 font-bold">4 MODES</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] ResizeDpiPrintViewer
 * - 텍스트: 웹용 72 DPI부터 인쇄용 300 DPI까지 / 출력 용도에 맞춘 정밀 메타데이터 DPI 보정
 * - 시각화: 72 DPI 스크린 vs 300 DPI 인쇄 규격 전환 다이어그램
 */
export const ResizeDpiPrintViewer: React.FC = () => {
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
            DPI PRINT STANDARDIZATION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          PRINT COMPLIANT: 300 DPI ✓
        </div>
      </div>

      {/* 중앙 300 DPI 인쇄 규격 매핑 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] rounded-xl overflow-hidden border border-cyan-500/30 bg-black/80 shadow-2xl p-4 space-y-3">
          <div className="flex items-center justify-between text-[11px] font-mono border-b border-white/10 pb-2">
            <span className="text-zinc-400 flex items-center gap-1.5">
              <Printer className="w-3.5 h-3.5 text-cyan-400" />
              PHYSICAL PRINT SIZE
            </span>
            <span className="text-cyan-400 font-bold">16.2cm × 9.1cm</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 font-mono">
            <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-center">
              <span className="text-[9px] text-zinc-400 block">WEB SCREEN</span>
              <span className="text-xs font-bold text-zinc-300">72 DPI</span>
            </div>
            <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/40 text-center">
              <span className="text-[9px] text-cyan-300 block">COMMERCIAL PRINT</span>
              <span className="text-xs font-extrabold text-cyan-400">300 DPI (HQ)</span>
            </div>
          </div>

          <div className="p-2 rounded bg-white/5 text-[9.5px] font-mono text-zinc-300 flex items-center justify-between">
            <span>EXIF / TIFF DPI HEADER</span>
            <span className="text-emerald-400 font-bold">EMBEDDED 300</span>
          </div>
        </div>
      </div>

      {/* 하단 인터랙티브 드로어 */}
      <div className="absolute inset-x-3.5 bottom-3.5 z-30 pointer-events-none">
        <div className="w-full rounded-xl bg-black/90 backdrop-blur-xl border border-white/15 p-2.5 px-3.5 flex items-center justify-between shadow-2xl">
          <div className="flex items-center gap-2.5">
            <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-[9px] font-mono font-bold">
              PRINT DPI
            </span>
            <span className="text-xs font-semibold text-white">상업용 인쇄 300 DPI 규격 보정</span>
          </div>
          <span className="font-mono text-[10px] text-cyan-400 font-bold">EXIF EMBED</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] ResizeLosslessExportViewer
 * - 텍스트: 서버 Sharp 리사이즈 결과 다운로드 및 약 1시간 후 자동 삭제
 * - 시각화: 18.4MB ➔ 1.8MB 용량 -90.2% 절감 게이지 및 즉시 사출 준비 완료
 */
export const ResizeLosslessExportViewer: React.FC = () => {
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
            CLIENT OPTIMIZED EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          SAVE: -90.2% LIGHTWEIGHT ✓
        </div>
      </div>

      {/* 중앙 원클릭 사출 카드 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] rounded-xl overflow-hidden border border-emerald-500/40 bg-black/85 shadow-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                <Scaling className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white font-mono">RESIZED_FHD_1080P.JPG</p>
                <p className="text-[10px] text-zinc-400 font-mono">1.8 MB · 1920×1080 · 300 DPI</p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-[9px] font-extrabold border border-emerald-500/40">
              OPTIMIZED
            </span>
          </div>

          {/* 용량 절감 게이지 */}
          <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 space-y-1.5 font-mono">
            <div className="flex justify-between text-[10px]">
              <span className="text-zinc-400">18.4 MB (4K)</span>
              <span className="text-emerald-400 font-extrabold">1.8 MB (-90.2%)</span>
            </div>
            <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full bg-emerald-400 rounded-full w-[9.8%]" />
            </div>
          </div>
        </div>
      </div>

      {/* 하단 인터랙티브 드로어 */}
      <div className="absolute inset-x-3.5 bottom-3.5 z-30 pointer-events-none">
        <div className="w-full rounded-xl bg-black/90 backdrop-blur-xl border border-white/15 p-2.5 px-3.5 flex items-center justify-between shadow-2xl">
          <div className="flex items-center gap-2.5">
            <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[9px] font-mono font-bold">
              HTTPS EXPORT
            </span>
            <span className="text-xs font-semibold text-white">고선명 규격 최적화 파일 원클릭 사출</span>
          </div>
          <span className="font-mono text-[10px] text-emerald-400 font-bold">READY</span>
        </div>
      </div>
    </div>
  );
};
