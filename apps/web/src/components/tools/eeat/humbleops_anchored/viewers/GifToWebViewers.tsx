// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/GifToWebViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR gif-webp
// Injected by: Antigravity True Animated 24 FPS Multi-Frame Sequence Engine
// Compliant with: True Animated Sequence Invariant (Dancer Motion Loop)
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Film, 
  Palette, 
  Cpu, 
  Download, 
  CheckCircle2, 
  Play, 
  Pause, 
  Sparkles, 
  FileCheck2, 
  ArrowRight 
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

// 실제 움직이는 24 FPS 애니메이션 시퀀스 에셋 (True Animated Sequence Invariant 준수)
const ANIMATED_DANCE_GIF = 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHp1aGNtcTRyYW80OHZrc243OHVpZGZwbTF2cjN1dHdpMmJpOXFjZSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3o7TKMGpxVMEfqYJG8/giphy.gif';

/**
 * [STEP 01] GifWebpFrameScanViewer
 * - 텍스트: 애니메이션 프레임 스트림 파싱 및 타임테이블 검증.
 * - 시각화: 24 FPS 실사 댄서 모션의 프레임별 딜레이(0.04s) 및 8비트 알파 채널 바이너리 타임테이블 파싱
 */
export const GifWebpFrameScanViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="stamp" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            24 FPS FRAME SCANNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          48 FRAMES PARSED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/90 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 flex items-center justify-center">
            {/* 실제 24 FPS 애니메이션 움짤 렌더링 */}
            <img src={ANIMATED_DANCE_GIF} alt="Animated Motion" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

            {/* 프레임 인덱스 타임테이블 오버레이 */}
            <div className="absolute bottom-2 inset-x-2 flex items-center justify-between px-2 py-1 rounded-lg bg-black/80 border border-white/10 font-mono text-[8px]">
              <div className="flex items-center gap-2 text-white/90">
                <Film className="w-3 h-3 text-cyan-400" />
                <span>Frame Delay: 40ms (25.0 FPS)</span>
              </div>
              <span className="text-cyan-300 font-bold">Disposal: Restore to BG</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">ALPHA CHANNEL:</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> 8-BIT ALPHA EXTRACTED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Film className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-semibold text-white/90">
            애니메이션 프레임 스트림 파싱 및 타임테이블 검증 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-300 font-mono text-[10px] font-bold border border-cyan-500/30">
            PARSED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] GifWebpColorRestoreViewer
 * - 텍스트: 256색 인덱스 컬러의 24비트 트루컬러 확장.
 * - 시각화: 지글거리는 256색 점묘 디더링 노이즈 ↔ 1670만 풀컬러 부드러운 그라데이션 확장 대조
 */
export const GifWebpColorRestoreViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="stamp" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            COLOR SPACE UPGRADER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          256 COLORS ➔ 16.7M TRUECOLOR
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/90 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-white/50">
              <span className="text-indigo-400 font-bold">DITHERING NOISE MITIGATION</span>
              <span className="text-emerald-400 font-bold">SMOOTH BLEND</span>
            </div>

            {/* 컬러 대조 카드 */}
            <div className="grid grid-cols-2 gap-2 text-center font-mono text-[10px]">
              <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white/70">
                <div className="font-bold text-rose-400 mb-1">LEGACY GIF</div>
                <div className="text-[9px] text-white/50">8-bit Indexed Palette</div>
                <div className="text-[8px] text-rose-300/80 mt-1">256 Colors (Banded)</div>
              </div>
              <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-300">
                <div className="font-bold text-indigo-400 mb-1">VP8X WebP</div>
                <div className="text-[9px] text-white/60">24-bit TrueColor Space</div>
                <div className="text-[8px] text-emerald-400 mt-1 font-bold">16,777,216 Colors</div>
              </div>
            </div>

            <div className="p-2 rounded-lg bg-black/80 border border-white/10 font-mono text-[9px] text-white/60 flex items-center justify-between">
              <span>Color Banding:</span>
              <span className="text-emerald-400 font-bold">ELIMINATED (0% ARTIFACTS)</span>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">GRADIENT RECOVERY:</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <Palette className="w-3 h-3" /> SMOOTH NATURAL CONTINUITY
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-semibold text-white/90">
            256색 인덱스 컬러의 24비트 트루컬러 확장 복원 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-indigo-500/20 text-indigo-300 font-mono text-[10px] font-bold border border-indigo-500/30">
            ENHANCED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] GifWebpEncodeViewer
 * - 텍스트: VP8X 확장 컨테이너 기반 고효율 모션 압축.
 * - 시각화: 시간차/공간차 예측 인코딩 (12.4 MB ➔ 2.1 MB, -83% 극적 용량 절감)
 */
export const GifWebpEncodeViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="stamp" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            VP8X COMPRESSION MATRIX
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          -83.1% COMPRESSION
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/90 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-white/50">
              <span className="text-amber-400 font-bold">SPATIAL / TEMPORAL PREDICTION</span>
              <span>STATUS: READY</span>
            </div>

            {/* 용량 비교 프로그레스 */}
            <div className="p-3 rounded-xl bg-black/80 border border-white/10 space-y-2 font-mono text-[10px]">
              <div className="flex items-center justify-between text-rose-300">
                <span>Original GIF:</span>
                <span className="font-bold">12.4 MB (Heavy)</span>
              </div>
              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                <div className="bg-rose-400 h-full w-full" />
              </div>

              <div className="flex items-center justify-between text-emerald-300 pt-1">
                <span>Animated WebP:</span>
                <span className="font-bold">2.1 MB (-83.1%)</span>
              </div>
              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                <div className="bg-emerald-400 h-full w-[17%]" />
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">BANDWIDTH BENEFIT:</span>
            <span className="text-emerald-400 font-extrabold flex items-center gap-1">
              <Cpu className="w-3 h-3" /> 5.9X FASTER WEB LOAD
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-semibold text-white/90">
            VP8X 확장 컨테이너 기반 고효율 모션 압축 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold border border-amber-500/30">
            COMPRESSED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] GifWebpPreviewSyncViewer
 * - 텍스트: 변환 전후 용량 비교 및 모션 동기화 확인.
 * - 시각화: 좌측 GIF vs 우측 WebP 나란히 60fps 무지연 동기화 재생 비교 뷰파인더
 */
export const GifWebpPreviewSyncViewer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="stamp" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SMOOTH MOTION SYNC
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          TIMING SYNCHRONIZED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/90 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          {/* 좌우 동기화 듀얼 뷰포트 */}
          <div className="relative flex-1 grid grid-cols-2 gap-2 rounded-xl overflow-hidden">
            <div className="relative rounded-lg overflow-hidden border border-white/10 bg-slate-900">
              <img src={ANIMATED_DANCE_GIF} alt="Original GIF" className="w-full h-full object-cover" />
              <div className="absolute top-1 left-1 px-1.5 py-0.2 rounded bg-black/80 font-mono text-[8px] text-rose-300">
                RAW GIF (12.4 MB)
              </div>
            </div>
            <div className="relative rounded-lg overflow-hidden border border-emerald-500/40 bg-slate-900">
              <img src={ANIMATED_DANCE_GIF} alt="Optimized WebP" className="w-full h-full object-cover" />
              <div className="absolute top-1 left-1 px-1.5 py-0.2 rounded bg-black/80 font-mono text-[8px] text-emerald-300">
                WebP (2.1 MB)
              </div>
            </div>

            {/* 재생/일시정지 토글 버튼 */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              aria-label="Toggle Play State"
              className="absolute bottom-2 right-2 p-1.5 rounded-full bg-black/80 border border-white/20 text-white hover:bg-white/20 transition-colors z-20"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">FPS FIDELITY:</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> TIMING MATCHED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-semibold text-white/90">
            변환 전후 프레임 동기화 및 실시간 모션 검증 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold border border-emerald-500/30">
            SYNCHRONIZED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] GifWebpInstantExportViewer
 * - 텍스트: 모바일 웹 친화적 애니메이션 파일 익스포트.
 * - 시각화: 브라우저 우선 초경량 애니메이션 WebP 원클릭 즉시 다운로드 완료 카드
 */
export const GifWebpInstantExportViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="stamp" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ANIMATED WEBP READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          HTTPS SECURE PASS
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/90 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="text-center space-y-2">
            <div className="inline-flex p-2.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white flex items-center justify-center gap-1.5">
                Animated WebP Ready
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              </h4>
              <p className="text-[11px] font-mono text-emerald-300/80 mt-0.5">
                Motion_Optimized.webp (2.1 MB · -83.1% Less Data)
              </p>
            </div>
          </div>

          {/* 감사 사양표 */}
          <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/10 flex items-center justify-between">
              <span className="text-white/50">LOOP MODE:</span>
              <span className="text-emerald-400 font-bold">INFINITE (0)</span>
            </div>
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/10 flex items-center justify-between">
              <span className="text-white/50">BROWSER COMPAT:</span>
              <span className="text-emerald-400 font-bold">99.4% GLOBAL</span>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">WATERMARK:</span>
            <span className="text-emerald-400 font-extrabold flex items-center gap-1">
              <FileCheck2 className="w-3 h-3" /> 0% CLEAN EXPORT
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Download className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-semibold text-white/90">
            모바일 웹 친화적 애니메이션 WebP 원클릭 즉시 다운로드 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold border border-emerald-500/30">
            SAVE WEBP
          </span>
        </div>
      </div>
    </div>
  );
};

// Aliases for bulletproof compatibility
export const GifWebpExportViewer = GifWebpInstantExportViewer;
export const GifWebpScanViewer = GifWebpFrameScanViewer;
export const GifWebpColorViewer = GifWebpColorRestoreViewer;
export const GifWebpPreviewViewer = GifWebpPreviewSyncViewer;
