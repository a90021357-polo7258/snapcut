// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/RemoveGifBackgroundViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR remove-gif-background
// Injected by: Antigravity Motion Matting AI Engine
// ============================================================================
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Film, 
  Sparkles, 
  Layers, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  Target, 
  Repeat, 
  Scissors,
  Eye
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const GIF_BEFORE = '/assets/showcase/mascot_dance_before.webp';
const GIF_AFTER = '/assets/showcase/mascot_dance_after.webp';

/**
 * [STEP 01] RemoveGifUnpackViewer
 * - 텍스트: 애니메이션 비디오 프레임 버퍼 전개 / 다양한 포맷 지원 (GIF, WebP, APNG) / FPS 유지
 * - 시각화: 24 FPS 다중 프레임 시퀀스 전개 및 타임코드 버퍼 매핑 텔레메트리
 */
export const RemoveGifUnpackViewer: React.FC = () => {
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
            24 FPS SEQUENCE UNPACKER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          36 FRAMES MAPPED ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 실제 24 FPS 다중 프레임 애니메이션 에셋 (3D 마스코트 댄스) */}
            <img 
              src={GIF_BEFORE} 
              alt="Mascot Dance Sequence" 
              className="h-full object-contain filter contrast-105"
            />

            {/* 수평 필름스트립 타임코드 오버레이 */}
            <div className="absolute bottom-1 inset-x-2 flex items-center justify-between gap-1 px-2 py-1 rounded bg-black/85 border border-white/15 font-mono text-[8px] text-zinc-300 backdrop-blur-md">
              <span className="text-rose-400 font-bold flex items-center gap-1">
                <Film className="w-2.5 h-2.5" />
                FRAME [01..36]
              </span>
              <span className="text-zinc-400">FPS: 24.0 (0 Dropped)</span>
              <span className="text-emerald-400 font-bold">14.8 MB RAM</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-300 bg-white/5 p-2 rounded">
            <span className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-rose-400" />
              GIF / Animated WebP / APNG 멀티프레임 디코딩
            </span>
            <span className="text-rose-400 font-bold">0.02s UNPACK</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Film className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            MOTION SEQUENCE LOADED
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-rose-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          READY FOR TEMPORAL TRACKING
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] RemoveGifTrackViewer
 * - 텍스트: 시간적 연속성 기반 움직이는 오브젝트 마스킹 / 깜빡임(Flicker) 차단 / 미세 윤곽 보정
 * - 시각화: 움직이는 피사체 관절 및 바운딩 박스 실시간 연속 추적 (Zero-Flicker HUD)
 */
export const RemoveGifTrackViewer: React.FC = () => {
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
            TEMPORAL CONTINUITY TRACKER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          TEMPORAL SMOOTH ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 움직이는 피사체 에셋 */}
            <img 
              src={GIF_BEFORE} 
              alt="Mascot Dance Tracking" 
              className="h-full object-contain filter contrast-105"
            />

            {/* 실시간 모션 바운딩 락온 브래킷 */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <motion.div 
                className="w-28 h-28 border-2 border-cyan-400 rounded-lg shadow-[0_0_15px_#22d3ee] relative flex flex-col justify-between p-1"
                animate={{ scale: [0.97, 1.03, 0.97] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              >
                <div className="flex items-center justify-between text-[7px] font-mono text-cyan-300 bg-black/70 px-1 rounded">
                  <span>TEMPORAL LOCK</span>
                  <span>MOTION Δ</span>
                </div>
                <div className="text-[7px] font-mono text-emerald-300 bg-black/70 px-1 rounded text-center">
                  VECTOR STABLE (0 FLICKER)
                </div>
              </motion.div>
            </div>

            <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/40 font-mono text-[8px] text-cyan-300 font-bold">
              MOTION MATTING AI
            </div>
            <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 border border-white/20 font-mono text-[8px] text-zinc-300">
              FRAME-TO-FRAME COHERENCE
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-300 bg-white/5 p-2 rounded">
            <span className="flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-cyan-400" />
              프레임 간 깜빡임 및 잔상 효과적 예방
            </span>
            <span className="text-cyan-400 font-bold">SMOOTH PREVIEW</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            TEMPORAL MASK PROPAGATION
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-cyan-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          TRACKING COMPLETE
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] RemoveGifAlphaViewer
 * - 텍스트: 배경 픽셀 소거 및 알파 투명 채널 합성 / 녹색/흰색 헤일로 제거 / 60 FPS
 * - 시각화: 32비트 투명 바둑판(Checkerboard) 위에서 춤추는 피사체 및 배경 완전 제거
 */
export const RemoveGifAlphaViewer: React.FC = () => {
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
            32-BIT ALPHA MATTING
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          TRANSPARENT ALPHA ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div 
            className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 flex items-center justify-center"
            style={{
              backgroundImage: 'linear-gradient(45deg, #181c26 25%, transparent 25%), linear-gradient(-45deg, #181c26 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #181c26 75%), linear-gradient(-45deg, transparent 75%, #181c26 75%)',
              backgroundSize: '16px 16px',
              backgroundColor: '#0c0f17'
            }}
          >
            {/* 배경이 완전히 제거된 투명 애니메이션 에셋 */}
            <img 
              src={GIF_AFTER} 
              alt="Mascot Dance Transparent" 
              className="h-full object-contain filter contrast-110 drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)]"
            />

            <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/40 font-mono text-[8px] text-emerald-300 font-bold">
              TRUE ALPHA CHECKERBOARD
            </div>
            <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 border border-white/20 font-mono text-[8px] text-zinc-300">
              DEFRINGE: 0 HALO
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-300 bg-white/5 p-2 rounded">
            <span className="flex items-center gap-1.5">
              <Scissors className="w-3.5 h-3.5 text-emerald-400" />
              복잡한 배경 도려내기 & 잔여 색상 소거
            </span>
            <span className="text-emerald-400 font-bold">PURE STICKER</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            BACKGROUND MASK ELIMINATED
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          ALPHA COMPOSITED
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] RemoveGifLoopViewer
 * - 텍스트: GIF 투명 팔레트 인코딩 및 디더링 제어 / 무한 루프 검증 / WebP 투명 스티커
 * - 시각화: 256색 투명 팔레트 양자화 칩 및 무한 핑퐁 루프 무결성 검증
 */
export const RemoveGifLoopViewer: React.FC = () => {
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
            PALETTE QUANTIZER & LOOP VERIFY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          256-COLOR DITHER OPTIMIZED ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div 
            className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 flex items-center justify-center"
            style={{
              backgroundImage: 'linear-gradient(45deg, #181c26 25%, transparent 25%), linear-gradient(-45deg, #181c26 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #181c26 75%), linear-gradient(-45deg, transparent 75%, #181c26 75%)',
              backgroundSize: '16px 16px',
              backgroundColor: '#0c0f17'
            }}
          >
            <img 
              src={GIF_AFTER} 
              alt="Mascot Dance Loop" 
              className="h-full object-contain filter contrast-110"
            />

            {/* 팔레트 양자화 칩 HUD */}
            <div className="absolute top-2 right-2 flex flex-col items-end gap-1 font-mono text-[8px]">
              <div className="px-1.5 py-0.5 rounded bg-black/85 border border-amber-500/40 text-amber-300 font-bold">
                PALETTE: 256 + TRANSPARENT INDEX
              </div>
              <div className="flex gap-0.5">
                <span className="w-2 h-2 rounded-sm bg-rose-500" />
                <span className="w-2 h-2 rounded-sm bg-amber-400" />
                <span className="w-2 h-2 rounded-sm bg-emerald-400" />
                <span className="w-2 h-2 rounded-sm bg-cyan-400" />
                <span className="w-2 h-2 rounded-sm bg-transparent border border-white/40" />
              </div>
            </div>

            <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/85 border border-white/20 font-mono text-[8px] text-zinc-300 flex items-center gap-1">
              <Repeat className="w-2.5 h-2.5 text-amber-400 animate-spin" />
              <span>INFINITE SEAMLESS LOOP</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-300 bg-white/5 p-2 rounded">
            <span className="flex items-center gap-1.5">
              <Repeat className="w-3.5 h-3.5 text-amber-400" />
              첫 프레임과 끝 프레임 무이음 연결
            </span>
            <span className="text-amber-400 font-bold">0 JUMP ERROR</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Repeat className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            WEBP & GIF PALETTE SYNTHESIZED
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-amber-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          LOOP READY
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] RemoveGifSaveViewer
 * - 텍스트: 투명 스티커 움짤 파일 로컬 익스포트 / 투명 WebP 듀얼 저장 / 워터마크 제로
 * - 시각화: 완성된 32비트 투명 모션 스티커 초고속 로컬 사출 패키징
 */
export const RemoveGifSaveViewer: React.FC = () => {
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
            TRANSPARENT MOTION STICKER EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          HTTPS · NO-WATERMARK ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-mono">
            <span className="text-zinc-300 font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-rose-400" />
              TRANSPARENT ANIMATED STICKER
            </span>
            <span className="text-rose-400 font-bold">READY TO USE</span>
          </div>

          <div className="relative h-24 rounded-lg overflow-hidden border border-white/10 bg-black/85 flex items-center justify-between p-3">
            <div className="flex flex-col gap-1 font-mono text-[9px] z-10">
              <span className="text-white font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                전 프레임 누끼 분리 완료
              </span>
              <span className="text-zinc-400">포맷: 투명 Animated WebP + GIF 듀얼 지원</span>
              <span className="text-zinc-400">용량: 523 KB (용량 -54% 경량화)</span>
              <span className="text-rose-400 font-bold mt-0.5">
                디스코드 / 슬랙 / 웹사이트 즉시 활용 가능
              </span>
            </div>

            <div className="w-16 h-16 rounded-lg bg-rose-500/10 border border-rose-500/30 flex flex-col items-center justify-center text-rose-400 font-mono text-[8px] font-bold">
              <Download className="w-5 h-5 mb-1 text-rose-400 animate-bounce" />
              STICKER
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 bg-white/5 p-1.5 rounded">
            <span>COMMERCIAL USE READY</span>
            <span className="text-emerald-400 font-bold">DOWNLOAD READY</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Download className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            DIRECT WEB DOWNLOAD
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-rose-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          SAVED IN MEMORY
        </div>
      </div>
    </div>
  );
};
