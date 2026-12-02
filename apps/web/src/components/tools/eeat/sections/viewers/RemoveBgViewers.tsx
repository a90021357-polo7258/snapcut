// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/RemoveBgViewers.tsx]
// ⚠️ FROZEN LAYOUT BLOCK: VISUAL DEMO FOR remove-bg
// Injected by: Antigravity Image Precision Engine
// ============================================================================
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Scan, 
  Scissors, 
  Sparkles, 
  Layers, 
  Download, 
  ShieldCheck, 
  CheckCircle2,
  Maximize2,
  Cpu
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

/**
 * [STEP 01] RemoveBgLoadViewer
 * - 텍스트: WebGPU 지원 브라우저 우선 처리 및 미지원 시 서버 폴백 입력 안내
 * - 시각화: 이미지 로드 및 하이브리드 처리 경로 카드
 */
export const RemoveBgLoadViewer: React.FC = () => {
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
            HYBRID IMAGE INPUT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          WEBGPU · SERVER FALLBACK
        </div>
      </div>

      {/* 중앙 시각 증명 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="w-full max-w-[340px] rounded-xl bg-black/85 backdrop-blur-xl border border-cyan-500/30 p-3.5 shadow-2xl text-white space-y-3">
          {/* 보안 상태 바 */}
          <div className="flex items-center justify-between text-[11px] pb-2 border-b border-white/10 font-mono">
            <span className="text-zinc-400 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              HYBRID PIPELINE
            </span>
            <span className="text-emerald-400 font-bold">WEBGPU 우선 · 서버 폴백</span>
          </div>

          {/* 중앙 이미지 언팩 뷰파인더 */}
          <div className="relative h-28 rounded-lg bg-[#0c1017] border border-white/10 overflow-hidden flex items-center justify-center">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" 
              alt="Raw Portrait" 
              className="w-full h-full object-cover opacity-60"
            />
            {/* 레이저 스캔선 */}
            <motion.div 
              animate={{ y: [-50, 50, -50] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_10px_#22d3ee]"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <span className="px-2.5 py-1 rounded bg-black/75 border border-cyan-400/40 text-cyan-300 font-mono text-[10px] font-extrabold tracking-wider shadow-lg">
                JPG · PNG · WebP · HEIC
              </span>
            </div>
          </div>

          {/* 하단 메타데이터 */}
          <div className="flex items-center justify-between text-[10px] font-mono bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/5">
            <span className="text-zinc-300 font-medium truncate">SAMPLE_PORTRAIT.JPG</span>
            <span className="text-cyan-300 font-bold shrink-0">예시 · 서버 시 1시간 삭제</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] RemoveBgDetectViewer
 * - 텍스트: AI 피사체 윤곽 분리(WebGPU 우선, 실패 시 서버 rembg 폴백)
 * - 시각화: 인물·상품 피사체 경계 영역 분리 예시 카드
 */
export const RemoveBgDetectViewer: React.FC = () => {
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
            AI SUBJECT SEGMENTATION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          PEOPLE · PRODUCT · GENERAL
        </div>
      </div>

      {/* 중앙 시각 증명 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="w-full max-w-[340px] rounded-xl bg-black/85 backdrop-blur-xl border border-emerald-500/30 p-3.5 shadow-2xl text-white space-y-3">
          <div className="flex items-center justify-between text-[11px] pb-2 border-b border-white/10 font-mono">
            <span className="text-zinc-400 flex items-center gap-1.5">
              <Scan className="w-3.5 h-3.5 text-emerald-400" />
              SUBJECT MODEL
            </span>
            <span className="text-emerald-400 font-bold">WEBGPU / SERVER REMBG</span>
          </div>

          {/* 중앙 네온 그린 세그멘테이션 뷰포트 */}
          <div className="relative h-28 rounded-lg bg-[#0c1017] border border-white/10 overflow-hidden flex items-center justify-center">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" 
              alt="Subject Detection" 
              className="w-full h-full object-cover filter contrast-125"
            />
            {/* 네온 그린 윤곽선 트래킹 오버레이 */}
            <motion.div 
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
              className="absolute inset-2 border-2 border-dashed border-emerald-400 rounded-lg shadow-[0_0_15px_#10b981]"
            >
              <span className="absolute top-1 left-1 bg-emerald-500 text-black font-mono text-[8px] font-black px-1 rounded">
                SUBJECT MASK (SAMPLE)
              </span>
            </motion.div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/5">
            <span className="text-zinc-300">INFERENCE PATH:</span>
            <span className="text-emerald-300 font-bold">WebGPU → Server Fallback</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] RemoveBgMattingViewer
 * - 텍스트: 경계선 다듬기 및 색상 오염 보정(Color Decontamination)
 * - 시각화: 투명 체커보드 위 경계선 확대 예시
 */
export const RemoveBgMattingViewer: React.FC = () => {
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
            SUBPIXEL ALPHA MATTING
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          COLOR DECONTAMINATION
        </div>
      </div>

      {/* 중앙 서브픽셀 루페 뷰포트 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="w-full max-w-[340px] rounded-xl bg-black/85 backdrop-blur-xl border border-rose-500/30 p-3.5 shadow-2xl text-white space-y-3">
          {/* 투명 체커보드 + 잔머리 돋보기 */}
          <div className="relative h-28 rounded-lg overflow-hidden flex items-center justify-center border border-white/10">
            {/* 16px 체커보드 */}
            <div 
              className="absolute inset-0"
              style={{
                backgroundImage: 'linear-gradient(45deg, #181a1f 25%, transparent 25%), linear-gradient(-45deg, #181a1f 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #181a1f 75%), linear-gradient(-45deg, transparent 75%, #181a1f 75%)',
                backgroundSize: '16px 16px',
                backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0px',
                backgroundColor: '#0f1013'
              }}
            />

            {/* 머리카락 실사 돋보기 원형 HUD */}
            <motion.div 
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              className="relative z-10 w-24 h-24 rounded-full border-2 border-rose-400 shadow-[0_0_20px_#fb7185] overflow-hidden flex items-center justify-center bg-black/50"
            >
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" 
                alt="Hair Detail" 
                className="w-36 h-36 object-cover object-top scale-150"
              />
              <span className="absolute bottom-1 bg-rose-500 text-white font-mono text-[7px] font-black px-1 rounded">
                EDGE DETAIL (SAMPLE)
              </span>
            </motion.div>
          </div>

          {/* 하단 사양 */}
          <div className="flex items-center justify-between text-[10px] font-mono bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/5">
            <span className="text-zinc-300">EDGE REFINEMENT:</span>
            <span className="text-rose-400 font-bold">ALPHA MASK + COLOR FIX</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] RemoveBgPackingViewer
 * - 텍스트: 투명·단색·그라데이션·이미지 배경 선택 및 PNG/WebP/AVIF 출력
 * - 시각화: 투명 배경과 단색 배경 전환 예시 뷰어
 */
export const RemoveBgPackingViewer: React.FC = () => {
  const [bgMode, setBgMode] = useState<'transparent' | 'white'>('transparent');

  useEffect(() => {
    const interval = setInterval(() => {
      setBgMode((prev) => (prev === 'transparent' ? 'white' : 'transparent'));
    }, 2800);
    return () => clearInterval(interval);
  }, []);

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
            BACKGROUND & FORMAT OPTIONS
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          PNG · WebP · AVIF
        </div>
      </div>

      {/* 중앙 투명 ↔ 순백색 스위칭 뷰포트 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="w-full max-w-[340px] rounded-xl bg-black/85 backdrop-blur-xl border border-blue-500/30 p-3.5 shadow-2xl text-white space-y-3">
          <div className="flex items-center justify-between text-[11px] pb-2 border-b border-white/10 font-mono">
            <span className="text-zinc-400 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-blue-400" />
              BACKGROUND FILL
            </span>
            <span className="text-blue-300 font-bold">
              {bgMode === 'transparent' ? 'TRANSPARENT PNG' : 'SOLID WHITE FILL'}
            </span>
          </div>

          <motion.div 
            animate={{
              backgroundColor: bgMode === 'white' ? '#ffffff' : '#0c1017'
            }}
            transition={{ duration: 0.4 }}
            className="relative h-28 rounded-lg overflow-hidden flex items-center justify-center border border-white/15"
          >
            {bgMode === 'transparent' && (
              <div 
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: 'linear-gradient(45deg, #fff 25%, transparent 25%), linear-gradient(-45deg, #fff 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #fff 75%), linear-gradient(-45deg, transparent 75%, #fff 75%)',
                  backgroundSize: '16px 16px'
                }}
              />
            )}
            <div className="relative z-10 text-center">
              <span className={`font-mono text-[11px] font-black block ${bgMode === 'white' ? 'text-black' : 'text-white'}`}>
                TRANSPARENT · COLOR · GRADIENT
              </span>
              <span className="font-mono text-[9px] text-blue-400 font-bold">
                CUSTOM BACKGROUND IMAGE SUPPORT
              </span>
            </div>
          </motion.div>

          <div className="flex items-center justify-between text-[10px] font-mono bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/5">
            <span className="text-zinc-300">OUTPUT FORMAT:</span>
            <span className="text-blue-400 font-bold">PNG · WebP · AVIF</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] RemoveBgExportViewer
 * - 텍스트: 비로그인 다운로드 및 서버 폴백 시 약 1시간 후 자동 삭제 안내
 * - 시각화: 완성된 투명 PNG 예시 다운로드 카드
 */
export const RemoveBgExportViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="product" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            INSTANT HD EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          PNG · WebP · AVIF EXPORT
        </div>
      </div>

      {/* 중앙 파일 사출 카드 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="w-full max-w-[340px] rounded-xl bg-black/85 backdrop-blur-xl border border-amber-500/40 p-3.5 shadow-2xl text-white space-y-3">
          <div className="flex items-center gap-3 bg-amber-950/30 rounded-lg p-2.5 border border-amber-500/30">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
              <Download className="w-5 h-5 animate-bounce" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="block font-mono text-[11px] font-black text-white truncate">
                sample_nobg.png
              </span>
              <span className="block font-mono text-[9px] text-amber-400 font-bold">
                예시 결과 파일 · 바로 다운로드
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between bg-zinc-900/90 rounded-lg p-2 border border-white/10 font-mono text-[10px]">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="font-bold text-zinc-200">NO LOGIN REQUIRED · NO WATERMARK</span>
            </div>
            <span className="text-emerald-400 font-black">FREE TOOL</span>
          </div>

          <div className="flex items-center justify-between text-[9px] font-mono text-zinc-400 px-1">
            <span>SERVER FALLBACK: AUTO DELETE (~1H)</span>
            <span className="text-amber-400 font-bold">PNG / WebP / AVIF</span>
          </div>
        </div>
      </div>
    </div>
  );
};
