// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/GifToolsViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR gif-tools
// Injected by: Antigravity True Animated 24 FPS Multi-Frame Sequence Engine
// Compliant with: True Animated Sequence Invariant (Option 1: Dancer, Option 2: 3D, Option 3: Cat)
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Film, 
  FastForward, 
  RotateCw, 
  Palette, 
  Download, 
  CheckCircle2, 
  Play, 
  Pause, 
  Sparkles, 
  Crop, 
  FileCheck2,
  Layers,
  Activity,
  Image as ImageIcon
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

// 실제 움직이는 24 FPS 애니메이션 시퀀스 에셋 (True Animated Sequence Invariant - 로컬 초고속 무손실 서빙)
// 옵션 1: 스튜디오 비보이 고화질 댄스 모션 움짤 (jpg-to-gif, gif-to-jpg에 배정)
const ANIMATED_DANCER_GIF = '/assets/showcase/dancer_bboy.gif';

// 옵션 2: 글로벌 메신저 인기 애니메이션 짤방 (webp-to-gif에 배정)
const ANIMATED_3D_CHAR_GIF = '/assets/showcase/cat_vibing.gif';

// 옵션 3: 귀여운 고양이 댄스 & 워킹 사이클 움짤 (png-to-gif, gif-to-png 및 gif-tools에 배정)
const ANIMATED_CAT_GIF = '/assets/showcase/cat_bongo.gif';

interface GifViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] GifToolsFrameDecodeViewer
 * - 텍스트: GIF 바이너리 및 프레임 딜레이 테이블 분해 / JPG 시퀀싱 / PNG 알파 스캔
 * - 시각화: 24 FPS 움짤의 전 프레임(16 Frame Strip) 인메모리 분해 및 0.04s 딜레이 타임테이블 파싱
 */
export const GifToolsFrameDecodeViewer: React.FC<GifViewerProps> = ({ toolId }) => {
  const isJpgGif = toolId === 'jpg-to-gif';
  const isPngGif = toolId === 'png-to-gif';
  const isGifJpg = toolId === 'gif-to-jpg';
  const isGifPng = toolId === 'gif-to-png';
  const isWebpGif = toolId === 'webp-to-gif';

  const activeGif = (isJpgGif || isGifJpg) ? ANIMATED_DANCER_GIF :
                   isWebpGif ? ANIMATED_3D_CHAR_GIF :
                   ANIMATED_CAT_GIF;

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
          <span className={`w-2 h-2 rounded-full animate-pulse ${
            isJpgGif ? 'bg-rose-400' : 
            isGifJpg ? 'bg-amber-400' : 
            isGifPng ? 'bg-emerald-400' : 
            isWebpGif ? 'bg-violet-400' : 'bg-cyan-400'
          }`} />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            {isJpgGif ? 'JPG ➔ 24 FPS FRAME SEQUENCER' : 
             isPngGif ? 'PNG ALPHA ➔ FRAME DECOMPOSER' : 
             isGifJpg ? 'GIF ➔ JPG FRAME EXTRACTOR' :
             isGifPng ? 'GIF ➔ 32-BIT PNG EXTRACTOR' :
             isWebpGif ? 'WEBP VP8X ➔ 24 FPS GIF' :
             'GIF FRAME DECOMPOSER'}
          </span>
        </div>
        <div className={`px-2.5 py-1 rounded-full font-mono text-[10px] font-black tracking-wide border ${
          isJpgGif ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' :
          isGifJpg ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' :
          isGifPng ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' :
          isWebpGif ? 'bg-violet-500/20 text-violet-300 border-violet-500/40' :
          'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
        }`}>
          {isJpgGif ? '24 FPS · 40ms TIMETABLE' : 
           isPngGif ? '32-BIT RGBA · ALPHA MASK' : 
           isGifJpg ? '24 FRAMES · KEYFRAME SEEK' :
           isGifPng ? '32-BIT RGBA · ALPHA RECOVER' :
           isWebpGif ? 'VP8X CHUNKS · 40ms TIMETABLE' :
           '16 FRAMES · PARSED'}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className={`relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border bg-black/90 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md ${
          isJpgGif ? 'border-rose-500/30' : 
          isGifJpg ? 'border-amber-500/30' :
          isGifPng ? 'border-emerald-500/30' :
          isWebpGif ? 'border-violet-500/30' : 'border-cyan-500/30'
        }`}>
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 flex items-center justify-center">
            {/* 실제 24 FPS 움직이는 애니메이션 시퀀스 */}
            <img src={activeGif} alt="Animated Sequence" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

            {/* 필름 스트립 프레임 뱃지 목록 */}
            <div className="absolute bottom-2 inset-x-2 flex items-center gap-1.5 overflow-x-auto py-1">
              {[1, 2, 3, 4, 5, 6].map((fn) => (
                <div key={fn} className={`px-2 py-0.5 rounded bg-black/80 border text-[8px] font-mono shrink-0 ${
                  isJpgGif ? 'border-rose-500/40 text-rose-300' : 
                  isGifJpg ? 'border-amber-500/40 text-amber-300' :
                  isGifPng ? 'border-emerald-500/40 text-emerald-300' :
                  isWebpGif ? 'border-violet-500/40 text-violet-300' :
                  'border-cyan-500/40 text-cyan-300'
                }`}>
                  F{fn < 10 ? `0${fn}` : fn} · 40ms
                </div>
              ))}
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">
              {isJpgGif ? 'SEQUENCE ANALYSIS:' : 
               isPngGif ? 'ALPHA SCAN:' : 
               isGifJpg ? 'KEYFRAME ANALYSIS:' :
               isGifPng ? 'ALPHA RECONSTRUCTION:' :
               isWebpGif ? 'VP8X CONTAINER:' :
               'LUT ANALYSIS:'}
            </span>
            <span className={`font-bold flex items-center gap-1 ${
              isJpgGif ? 'text-rose-400' : 
              isGifJpg ? 'text-amber-400' : 
              isGifPng ? 'text-emerald-400' : 
              isWebpGif ? 'text-violet-400' : 'text-cyan-400'
            }`}>
              <CheckCircle2 className="w-3 h-3" /> 
              {isJpgGif ? '24 FPS MOTION FRAMES SYNCHRONIZED' :
               isPngGif ? '32-BIT ALPHA CHANNEL ISOLATED' :
               isGifJpg ? '24 FRAMES BUFFERED (KEYFRAME DETECTED)' :
               isGifPng ? '1-BIT TO 32-BIT ALPHA EXPANDED' :
               isWebpGif ? 'VP8X CHUNKS MAPPED TO GIF GCE' :
               'GLOBAL COLOR TABLE 256 RECOVERED'}
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Film className={`w-4 h-4 ${
            isJpgGif ? 'text-rose-400' : 
            isGifJpg ? 'text-amber-400' : 
            isGifPng ? 'text-emerald-400' : 
            isWebpGif ? 'text-violet-400' : 'text-cyan-400'
          }`} />
          <span className="text-xs font-semibold text-white/90">
            {isJpgGif ? 'JPG 래스터 버퍼 마운트 & 24 FPS 타임라인 시퀀서 적재 완료' :
             isPngGif ? 'PNG 32-bit RGBA 투명 알파 채널 스캔 & 프레임 버퍼 적재 완료' :
             isGifJpg ? 'GIF 24 FPS 프레임 분해 및 대표 컷 키프레임 인덱싱 완료' :
             isGifPng ? 'GIF 1-bit 투명 마스크 감지 및 32-bit RGBA 채널 복원 완료' :
             isWebpGif ? 'WebP 애니메이션 프레임 디코딩 및 GCE 동기화 완료' :
             'GIF 바이너리 및 프레임 딜레이 테이블 분해 완료'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className={`px-2 py-1 rounded font-mono text-[10px] font-bold border ${
            isJpgGif ? 'bg-rose-500/20 text-rose-300 border-rose-500/30' :
            isGifJpg ? 'bg-amber-500/20 text-amber-300 border-amber-500/30' :
            isGifPng ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' :
            isWebpGif ? 'bg-violet-500/20 text-violet-300 border-violet-500/30' :
            'bg-cyan-500/20 text-cyan-300 border-cyan-500/30'
          }`}>
            {isJpgGif ? 'SEQUENCED' : 
             isPngGif ? 'SCANNED' : 
             isGifJpg ? 'INDEXED' :
             isGifPng ? 'RECOVERED' :
             isWebpGif ? 'DECODED' : 'DECODED'}
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] GifToolsTimelineEditViewer
 * - 텍스트: 재생 속도 변경, 역재생, 구간 자르기.
 * - 시각화: 0.5x, 1.0x, 2.0x 배속 콘솔 및 핑퐁(Bounce) 리버스 루프 인터랙티브 제어
 */
export const GifToolsTimelineEditViewer: React.FC<GifViewerProps> = ({ toolId }) => {
  const [speed, setSpeed] = useState<number>(1.5);
  const [isReverse, setIsReverse] = useState(false);
  const isJpgGif = toolId === 'jpg-to-gif';
  const isPngGif = toolId === 'png-to-gif';
  const isGifJpg = toolId === 'gif-to-jpg';
  const isGifPng = toolId === 'gif-to-png';
  const isWebpGif = toolId === 'webp-to-gif';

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
          <span className={`w-2 h-2 rounded-full animate-pulse ${
            isJpgGif ? 'bg-purple-400' : 
            isGifJpg ? 'bg-amber-400' : 
            isGifPng ? 'bg-emerald-400' : 
            isWebpGif ? 'bg-violet-400' : 'bg-indigo-400'
          }`} />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            {isJpgGif ? 'MOTION TEMPO & REVERSE BOUNCE' : 
             isPngGif ? 'TRANSPARENCY & LOOP CONTROLLER' : 
             isGifJpg ? 'BEST KEYFRAME SCRUBBER' :
             isGifPng ? 'ALPHA RESTORATION ENGINE' :
             isWebpGif ? 'TEMPO & GCE SYNCHRONIZER' :
             'TIMELINE SPEED CONTROLLER'}
          </span>
        </div>
        <div className={`px-2.5 py-1 rounded-full font-mono text-[10px] font-black tracking-wide border ${
          isJpgGif ? 'bg-purple-500/20 text-purple-300 border-purple-500/40' : 
          isGifJpg ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' :
          isGifPng ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' :
          isWebpGif ? 'bg-violet-500/20 text-violet-300 border-violet-500/40' :
          'bg-indigo-500/20 text-indigo-300 border-indigo-500/40'
        }`}>
          {isGifJpg ? 'FRAME #04 · TIMESTAMP 0.16s' :
           isGifPng ? '0~255 ALPHA · HALO STRIP' :
           `${speed}X TEMPO ${isReverse ? '· REVERSED' : '· FORWARD'}`}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className={`relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border bg-black/90 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md ${
          isJpgGif ? 'border-purple-500/30' : 
          isGifJpg ? 'border-amber-500/30' :
          isGifPng ? 'border-emerald-500/30' :
          isWebpGif ? 'border-violet-500/30' : 'border-indigo-500/30'
        }`}>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-white/50">
              <span className={
                isJpgGif ? 'text-purple-400 font-bold' : 
                isGifJpg ? 'text-amber-400 font-bold' :
                isGifPng ? 'text-emerald-400 font-bold' :
                isWebpGif ? 'text-violet-400 font-bold' : 'text-indigo-400 font-bold'
              }>
                {isGifJpg ? 'KEYFRAME SELECTION CONSOLE' : 'PLAYBACK DYNAMICS'}
              </span>
              <span>DELAY: {(40 / speed).toFixed(0)} ms/frame</span>
            </div>

            {/* 배속 선택 칩 */}
            <div className="grid grid-cols-4 gap-2 font-mono text-[10px]">
              {[0.5, 1.0, 1.5, 2.0].map((s) => (
                <button
                  key={s}
                  onClick={() => setSpeed(s)}
                  className={`py-2 rounded-xl flex items-center justify-center font-bold transition-all ${
                    speed === s
                      ? isJpgGif
                        ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/30 border border-purple-400'
                        : isGifJpg
                        ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30 border border-amber-400'
                        : isGifPng
                        ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 border border-emerald-400'
                        : isWebpGif
                        ? 'bg-violet-500 text-white shadow-lg shadow-violet-500/30 border border-violet-400'
                        : 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30 border border-indigo-400'
                      : 'bg-white/[0.04] text-white/60 border border-white/10 hover:bg-white/[0.08]'
                  }`}
                >
                  {s}X
                </button>
              ))}
            </div>

            {/* 리버스/바운스 토글 */}
            <div className="p-2.5 rounded-xl bg-black/80 border border-white/10 flex items-center justify-between text-[10px] font-mono">
              <span className="text-white/70">
                {isGifJpg ? 'Select Sharpest Frame (Keyframe):' : 'Boomerang (Ping-Pong) Loop:'}
              </span>
              <button
                onClick={() => setIsReverse(!isReverse)}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                  isReverse 
                    ? isJpgGif ? 'bg-purple-500 text-white' : 
                      isGifJpg ? 'bg-amber-500 text-white' :
                      isGifPng ? 'bg-emerald-500 text-white' :
                      isWebpGif ? 'bg-violet-500 text-white' : 'bg-indigo-500 text-white' 
                    : 'bg-white/10 text-white/50'
                }`}
              >
                {isGifJpg ? (isReverse ? 'FRAME #04 ✓' : 'FRAME #01') : (isReverse ? 'ENABLED ✓' : 'DISABLED')}
              </button>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">FRAME INTERPOLATION:</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> SMOOTH FRAME CADENCE
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <FastForward className={`w-4 h-4 ${
            isJpgGif ? 'text-purple-400' : 
            isGifJpg ? 'text-amber-400' : 
            isGifPng ? 'text-emerald-400' : 
            isWebpGif ? 'text-violet-400' : 'text-indigo-400'
          }`} />
          <span className="text-xs font-semibold text-white/90">
            {isJpgGif ? '프레임 간격(FPS) 및 재생 순서(정방향/핑퐁 루프) 정밀 제어 완료' :
             isPngGif ? '투명 마스크 컷오프 임계값 및 루프 템포 정밀 조율 완료' :
             isGifJpg ? '타겟 대표 키프레임 선택 및 타임라인 스크러빙 완료' :
             isGifPng ? '투명 마스크 32-bit 부동소수점 알파 채널 복원 완료' :
             isWebpGif ? '프레임 딜레이 타임테이블(ms) 동기화 및 핑퐁 루프 설정 완료' :
             '재생 속도 변경, 역재생 및 구간 정밀 편집 완료'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className={`px-2 py-1 rounded font-mono text-[10px] font-bold border ${
            isJpgGif ? 'bg-purple-500/20 text-purple-300 border-purple-500/30' : 
            isGifJpg ? 'bg-amber-500/20 text-amber-300 border-amber-500/30' :
            isGifPng ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' :
            isWebpGif ? 'bg-violet-500/20 text-violet-300 border-violet-500/30' :
            'bg-indigo-500/20 text-indigo-300 border-indigo-500/30'
          }`}>
            {isGifJpg ? 'KEYFRAME' : `${speed}X SET`}
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] GifToolsCanvasTransformViewer
 * - 텍스트: 고품질 리사이즈, 크롭 및 회전.
 * - 시각화: Lanczos-3 필터 기반 선명한 캔버스 리샘플링, 90° 회전 및 크롭 프레임
 */
export const GifToolsCanvasTransformViewer: React.FC<GifViewerProps> = ({ toolId }) => {
  const [rotation, setRotation] = useState(0);
  const isJpgGif = toolId === 'jpg-to-gif';
  const isPngGif = toolId === 'png-to-gif';
  const isGifJpg = toolId === 'gif-to-jpg';
  const isGifPng = toolId === 'gif-to-png';
  const isWebpGif = toolId === 'webp-to-gif';

  const activeGif = (isJpgGif || isGifJpg) ? ANIMATED_DANCER_GIF :
                   isWebpGif ? ANIMATED_3D_CHAR_GIF :
                   ANIMATED_CAT_GIF;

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
            {isJpgGif ? 'LANCZOS-3 RESAMPLE ENGINE' : 
             isPngGif ? 'BOUNDING BOX & PIXEL FIT' : 
             isGifJpg ? 'STUDIO BACKDROP BAKING' :
             isGifPng ? 'LANCZOS-3 ANTI-ALIASING' :
             isWebpGif ? 'CANVAS RESAMPLE & ALIGN' :
             'CANVAS TRANSFORM CORE'}
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          {isGifJpg ? 'RGB 24-BIT · PURE WHITE' :
           isGifPng ? 'SUBPIXEL EDGE · HALO FREE' :
           `ROTATION: ${rotation}°`}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/90 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 flex items-center justify-center">
            {/* 회전 트랜스폼 적용된 실제 움짤 */}
            <div 
              className={`w-[160px] h-[120px] rounded-lg overflow-hidden border shadow-xl transition-transform duration-300 ${
                isGifJpg ? 'bg-white border-amber-400' :
                isGifPng ? 'border-emerald-400 bg-transparent' : 'border-amber-400'
              }`}
              style={{ transform: `rotate(${rotation}deg)` }}
            >
              <img src={activeGif} alt="Transformed Asset" className="w-full h-full object-cover" />
            </div>

            {/* 회전 조작 버튼 */}
            <button
              onClick={() => setRotation((prev) => (prev + 90) % 360)}
              className="absolute top-2 right-2 px-2 py-1 rounded-lg bg-black/80 border border-white/20 text-amber-300 hover:bg-black font-mono text-[9px] flex items-center gap-1 font-bold z-20"
            >
              <RotateCw className="w-3 h-3" /> 90° 회전
            </button>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">
              {isGifJpg ? 'BACKDROP FUSION:' : isGifPng ? 'EDGE POLISH:' : 'CROP ALIGNMENT:'}
            </span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <Crop className="w-3 h-3" /> 
              {isGifJpg ? 'PURE WHITE (#FFFFFF) COMPOSITED' :
               isGifPng ? 'ANTI-ALIASING HALO REMOVED' :
               'LANCZOS-3 ANTI-ALIASING BIND'}
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Crop className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-semibold text-white/90">
            {isJpgGif ? '캔버스 해상도 서브픽셀 리샘플링 및 경계 안티에일리어싱 완료' :
             isPngGif ? '프레임별 바운딩 박스 정렬 및 서브픽셀 엣지 다듬기 완료' :
             isGifJpg ? '32-bit RGBA 디코딩 및 순백색(#FFFFFF) 스튜디오 백드롭 융합 완료' :
             isGifPng ? 'Lanczos-3 서브픽셀 엣지 안티에일리어싱 및 헤일로 소거 완료' :
             isWebpGif ? '캔버스 해상도 정규화 및 Lanczos-3 서브픽셀 보정 완료' :
             '고품질 리사이즈, 크롭 및 90도 회전 변환 완료'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold border border-amber-500/30">
            TRANSFORMED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] GifToolsDitherCompressViewer
 * - 텍스트: Floyd-Steinberg 디더링 및 컬러 양자화.
 * - 시각화: 256색 적응형 팔레트 최적화 및 중복 픽셀 투명 치환으로 용량 -54% 다이어트
 */
export const GifToolsDitherCompressViewer: React.FC<GifViewerProps> = ({ toolId }) => {
  const isJpgGif = toolId === 'jpg-to-gif';
  const isPngGif = toolId === 'png-to-gif';
  const isGifJpg = toolId === 'gif-to-jpg';
  const isGifPng = toolId === 'gif-to-png';
  const isWebpGif = toolId === 'webp-to-gif';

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
            {isJpgGif ? 'FLOYD-STEINBERG QUANTIZER' : 
             isPngGif ? 'ALPHA INDEXED QUANTIZER' : 
             isGifJpg ? 'MOZJPEG Q98 RASTER ENGINE' :
             isGifPng ? 'W3C PNG 32-BIT ENCODER' :
             isWebpGif ? 'FLOYD-STEINBERG QUANTIZER' :
             'DITHER COMPRESSION ENGINE'}
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          {isJpgGif ? '-58.4% ADAPTIVE DIET' : 
           isPngGif ? '-62.1% TRANSPARENT DIET' : 
           isGifJpg ? '-72.4% HIGH FIDELITY' :
           isGifPng ? 'CLEAN RGBA PNG OUTPUT' :
           isWebpGif ? '-56.8% ADAPTIVE DIET' :
           'SIZE REDUCED'}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/90 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-white/50">
              <span className="text-emerald-400 font-bold">
                {isGifJpg ? 'MOZJPEG ARTIFACT FILTERING' :
                 isGifPng ? '32-BIT RGBA PRESERVATION' :
                 isPngGif ? '32-BIT ALPHA PRESERVATION' : 'FLOYD-STEINBERG QUANTIZATION'}
              </span>
              <span>
                {isGifJpg ? 'QUALITY: 98 (STUDIO GRADE)' :
                 isGifPng ? 'FORMAT: PNG-32 (RGBA)' : 'PALETTE: 256 ADAPTIVE'}
              </span>
            </div>

            {/* 차분 압축 스펙 카드 */}
            <div className="p-3 rounded-xl bg-black/80 border border-white/10 space-y-1.5 font-mono text-[10px]">
              <div className="flex items-center justify-between">
                <span className="text-white/50">ORIGINAL SIZE:</span>
                <span className="text-rose-400 font-bold">12.4 MB (Raw Frames)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/50">COMPRESSED SIZE:</span>
                <span className="text-emerald-400 font-bold">
                  {isJpgGif ? '5.1 MB (-58.4%)' : 
                   isPngGif ? '4.7 MB (-62.1%)' : 
                   isGifJpg ? '3.4 MB (-72.4%)' :
                   isGifPng ? '4.2 MB (Lossless PNG)' :
                   isWebpGif ? '5.3 MB (-56.8%)' : '5.6 MB (-54.2%)'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/50">INTER-FRAME DELTA:</span>
                <span className="text-cyan-400 font-bold">
                  {isGifJpg ? 'CHROMA SUBSAMPLING 4:4:4' :
                   isGifPng ? 'TRUECOLOR + ALPHA COMPRESSED' :
                   isPngGif ? 'TRANSPARENT INDEX PRESERVED' : '78% REDUNDANT PIXELS PRUNED'}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">COLOR FIDELITY:</span>
            <span className="text-emerald-400 font-extrabold flex items-center gap-1">
              <Palette className="w-3 h-3" /> SMOOTH GRADIENT
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-semibold text-white/90">
            {isJpgGif ? 'Floyd-Steinberg 오차 확산 적응형 256색 컬러 양자화 압축 완료' :
             isPngGif ? '투명 인덱스 컬러 보존 및 적응형 256색 고효율 양자화 압축 완료' :
             isGifJpg ? 'MozJPEG Q98 서브픽셀 래스터 베이크 및 모아레 노이즈 제거 완료' :
             isGifPng ? 'W3C PNG 32-bit RGBA 무손실 인코딩 완료' :
             isWebpGif ? 'Floyd-Steinberg 적응형 256색 컬러 양자화 및 차분 압축 완료' :
             'Floyd-Steinberg 디더링 및 고효율 컬러 양자화 압축 완료'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold border border-emerald-500/30">
            OPTIMIZED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] GifToolsInstantExportViewer
 * - 텍스트: 최적화된 애니메이션 GIF 파일 로컬 빌드.
 * - 시각화: 웹 커뮤니티 표준 호환 100% 최적화 GIF 원클릭 즉시 다운로드 완료 카드
 */
export const GifToolsInstantExportViewer: React.FC<GifViewerProps> = ({ toolId }) => {
  const isJpgGif = toolId === 'jpg-to-gif';
  const isPngGif = toolId === 'png-to-gif';
  const isGifJpg = toolId === 'gif-to-jpg';
  const isGifPng = toolId === 'gif-to-png';
  const isWebpGif = toolId === 'webp-to-gif';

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
            {isJpgGif ? '24 FPS DANCE GIF READY' : 
             isPngGif ? 'TRANSPARENT LOOP GIF READY' : 
             isGifJpg ? 'STUDIO JPG READY' :
             isGifPng ? '32-BIT PNG READY' :
             isWebpGif ? 'UNIVERSAL GIF READY' :
             'OPTIMIZED GIF READY'}
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          STANDARD READY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/90 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="text-center space-y-2">
            <div className="inline-flex p-2.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <Film className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white flex items-center justify-center gap-1.5">
                {isJpgGif ? 'Dynamic Dancer Animation Ready' :
                 isPngGif ? 'Transparent Walk Cycle Ready' :
                 isGifJpg ? 'Best Keyframe JPG Ready' :
                 isGifPng ? 'Transparent PNG Frame Ready' :
                 isWebpGif ? 'Compatible 24 FPS GIF Ready' :
                 'Edited Animation Ready'}
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              </h4>
              <p className="text-[11px] font-mono text-emerald-300/80 mt-0.5">
                {isJpgGif ? 'dancer_motion_24fps.gif (4.8 MB · 1.5X Speed · 256 Colors)' :
                 isPngGif ? 'cat_walk_transparent.gif (3.2 MB · 1.5X Speed · Alpha Preserved)' :
                 isGifJpg ? 'best_keyframe_studio.jpg (3.4 MB · Q98 High Quality)' :
                 isGifPng ? 'transparent_frame.png (4.2 MB · 32-bit RGBA)' :
                 isWebpGif ? 'universal_motion.gif (5.3 MB · 24 FPS Loop)' :
                 'cat_motion_edited.gif (5.6 MB · 1.5X Speed · 256 Colors)'}
              </p>
            </div>
          </div>

          {/* 사양표 */}
          <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/10 flex items-center justify-between">
              <span className="text-white/50">
                {isGifJpg ? 'BACKDROP:' : isGifPng ? 'ALPHA:' : 'LOOP TYPE:'}
              </span>
              <span className="text-emerald-400 font-bold">
                {isGifJpg ? 'PURE WHITE #FFFFFF' : 
                 isGifPng ? '32-BIT RGBA ALPHA' : 'INFINITE BOOMERANG'}
              </span>
            </div>
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/10 flex items-center justify-between">
              <span className="text-white/50">SERVER TRACE:</span>
              <span className="text-emerald-400 font-bold">NO PERMANENT STORAGE</span>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">
              {isGifJpg ? 'WEB / PRINT READY:' : 
               isGifPng ? 'DESIGN TOOL READY:' :
               'DISCORD / SLACK READY:'}
            </span>
            <span className="text-emerald-400 font-extrabold flex items-center gap-1">
              <FileCheck2 className="w-3 h-3" /> 
              {isGifJpg ? 'sRGB COLOR COMPLIANT' :
               isGifPng ? 'ALPHA PRESERVED COMPLIANT' :
               'UNDER 8MB COMPLIANT'}
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Download className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-semibold text-white/90">
            {isJpgGif ? '웹 표준 호환 루핑 애니메이션 GIF 원클릭 출력 완료' :
             isPngGif ? '투명 배경 보존 고효율 애니메이션 GIF 원클릭 사출 완료' :
             isGifJpg ? '고화질 JPG 단일 컷 및 전 프레임 ZIP 일괄 출력 완료' :
             isGifPng ? '디자인 툴 호환 투명 PNG 단일 컷 및 ZIP 출력 완료' :
             isWebpGif ? '주요 메신저 폭넓은 호환 루핑 애니메이션 GIF 출력 완료' :
             '최적화된 애니메이션 GIF 파일 원클릭 즉시 다운로드 완료'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold border border-emerald-500/30">
            DOWNLOAD
          </span>
        </div>
      </div>
    </div>
  );
};

// Aliases for bulletproof compatibility
export const GifToolsExportViewer = GifToolsInstantExportViewer;
export const GifToolsDecodeViewer = GifToolsFrameDecodeViewer;
export const GifToolsTimelineViewer = GifToolsTimelineEditViewer;
export const GifToolsCanvasViewer = GifToolsCanvasTransformViewer;
export const GifToolsDitherViewer = GifToolsDitherCompressViewer;
