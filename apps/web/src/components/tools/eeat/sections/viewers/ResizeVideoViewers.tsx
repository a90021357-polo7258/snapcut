// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/ResizeVideoViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR resize-video
// Standardized to match tool=strip-metadata modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Maximize2, 
  Sliders, 
  Sparkles, 
  HardDrive, 
  Download, 
  CheckCircle2, 
  Film, 
  TrendingDown,
  Layers,
  Activity,
  Cpu
} from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] ResizeVideoViewer0
 * - 텍스트: 인메모리 원본 4K 해상도 & 비트레이트 스캔
 * - 표준: tool=strip-metadata와 100% 동일한 상/하단 모달 형태 및 간격
 */
export const ResizeVideoViewer0: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutVideoMotionBackground mode="mount" />

      {/* 상단 Telemetry HUD (strip-metadata 표준 형태 & 간격) */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            RESOLUTION SCANNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/40 font-mono text-[10px] font-black tracking-wide">
          3840×2160 4K UHD DETECTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-teal-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900">
            <img 
              src="/assets/video_studio/video_master_mount.jpg" 
              alt="4K Source" 
              className="w-full h-full object-cover" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />

            {/* 레이더 스캐닝 오버레이 */}
            <motion.div
              animate={{ y: ['-100%', '100%'] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-teal-400 to-transparent shadow-[0_0_12px_#14b8a6]"
            />

            {/* 감지된 비디오 메타데이터 태그 칩 */}
            <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5">
              <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-black/80 border border-teal-500/40 text-[10px] font-mono text-teal-300 backdrop-blur-sm">
                <Maximize2 className="w-3 h-3 text-teal-400" />
                <span>DIMENSIONS: 3840 × 2160 (16:9 4K UHD)</span>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-black/80 border border-teal-500/40 text-[10px] font-mono text-teal-300 backdrop-blur-sm">
                <Activity className="w-3 h-3 text-amber-400" />
                <span>BITRATE: 48.2 Mbps · 59.940 FPS CFR</span>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-black/80 border border-teal-500/40 text-[10px] font-mono text-teal-300 backdrop-blur-sm">
                <Cpu className="w-3 h-3 text-emerald-400" />
                <span>CODEC: H.264 / AVC High@L5.2 · yuv420p</span>
              </div>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">COLOR SPACE: BT.709 sRGB</span>
            <span className="text-teal-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> VIDEO STREAM HEADER SCAN
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 (strip-metadata 표준 형태 & 간격) */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Maximize2 className="w-4 h-4 text-teal-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            원본 4K 해상도 및 비트레이트(48.2 Mbps) 분석 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-teal-500/20 text-teal-300 font-mono text-[10px] font-bold border border-teal-500/30">
            READY TO RESCALE
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] ResizeVideoViewer1
 * - 텍스트: 4K ➔ 1080p / 720p 5대 해상도 프리셋 선택기
 */
export const ResizeVideoViewer1: React.FC<ViewerProps> = () => {
  const [resolution, setResolution] = useState<'1080p' | '720p' | '480p' | '1440p'>('1080p');

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutVideoMotionBackground mode="keyframe" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            DOWNSCALE TARGET
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          1080P FHD RECOMMENDED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md space-y-3.5">
          {/* 해상도 선택 탭 */}
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono text-zinc-400">TARGET PRESETS</span>
            <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10">
              {(['1440p', '1080p', '720p', '480p'] as const).map((res) => (
                <button
                  key={res}
                  onClick={() => setResolution(res)}
                  className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold transition-all ${
                    resolution === res 
                      ? 'bg-indigo-600 text-white shadow-md' 
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {res}
                </button>
              ))}
            </div>
          </div>

          {/* 스펙 비교 카드 그리드 */}
          <div className="grid grid-cols-2 gap-2.5 text-xs font-mono">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <span className="text-[9px] text-zinc-400 block">PIXEL RESOLUTION</span>
              <span className="text-sm font-extrabold text-white">
                {resolution === '1440p' ? '2560 × 1440' : resolution === '1080p' ? '1920 × 1080' : resolution === '720p' ? '1280 × 720' : '854 × 480'}
              </span>
              <span className="text-[9px] text-indigo-400 block font-semibold">16:9 PROPORTIONAL LOCK</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <span className="text-[9px] text-zinc-400 block">ESTIMATED SIZE</span>
              <span className="text-sm font-extrabold text-emerald-400">
                {resolution === '1440p' ? '54.2 MB' : resolution === '1080p' ? '24.8 MB' : resolution === '720p' ? '12.4 MB' : '5.8 MB'}
              </span>
              <span className="text-[9px] text-emerald-300 block font-semibold">
                {resolution === '1440p' ? '-56% SAVED' : resolution === '1080p' ? '-80% SAVED' : resolution === '720p' ? '-90% SAVED' : '-95% SAVED'}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/5 text-zinc-300">
            <span>BITRATE ADAPTATION:</span>
            <span className="text-indigo-400 font-bold">8.0 Mbps OPTIMAL FOR WEB</span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-indigo-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            1080p FHD (1920×1080) 웹/유튜브 표준 규격 락온
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-indigo-500/20 text-indigo-300 font-mono text-[10px] font-bold border border-indigo-500/30">
            16:9 PROPORTIONAL
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] ResizeVideoViewer2
 * - 텍스트: Lanczos-3 3차 싱크 커널 안티에일리어싱 보간 필터
 */
export const ResizeVideoViewer2: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutVideoMotionBackground mode="scrubber" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            LANCZOS-3 SINC KERNEL
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          ANTI-ALIASING: 99.4% ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-3.5 flex flex-col justify-between backdrop-blur-md space-y-3">
          <div className="flex items-center justify-between text-[11px] font-mono border-b border-white/10 pb-2">
            <span className="text-zinc-400">3-LOBED SINC RESAMPLING</span>
            <span className="text-emerald-400 font-bold">ANTI-MOIRE FILTER</span>
          </div>

          {/* 비교 스플릿 뷰 */}
          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center space-y-1">
              <span className="text-[10px] text-zinc-400 block">BILINEAR BLUR</span>
              <span className="text-xs font-bold text-rose-400">가로선 흐림 발생</span>
              <span className="text-[9px] text-zinc-500 block">PSNR: 32.4 dB</span>
            </div>
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-1">
              <span className="text-[10px] text-emerald-400 block">LANCZOS-3 SHARP</span>
              <span className="text-xs font-bold text-emerald-300">선예도 99.4% 유지</span>
              <span className="text-[9px] text-emerald-400/80 block">PSNR: 44.8 dB</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/5 text-zinc-300">
            <span>KERNEL BANDWIDTH:</span>
            <span className="text-emerald-400 font-bold">a = 3 RADIUS OPTIMAL</span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            3차 싱크 안티에일리어싱 보간으로 다운스케일 후에도 선명도 99.4% 유지
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold border border-emerald-500/30">
            HD CLARITY
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] ResizeVideoViewer3
 * - 텍스트: 용량 절감 텔레메트리 HUD (-80.1% 다이어트)
 */
export const ResizeVideoViewer3: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutVideoMotionBackground mode="stream" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SIZE DIET TELEMETRY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          SAVING: -80.1% (-99.7 MB)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md space-y-3.5">
          <div className="flex items-center justify-between text-xs font-mono text-zinc-300">
            <span>4K 원본 (124.5 MB) ➔ 1080p 최적화 (24.8 MB)</span>
            <span className="text-emerald-400 font-bold">용량 절감</span>
          </div>

          {/* 듀얼 게이지 프로그레스 바 */}
          <div className="space-y-1.5">
            <div className="h-4 bg-white/5 rounded-full overflow-hidden flex border border-white/10 p-0.5">
              <div className="h-full bg-emerald-500 rounded-full transition-all duration-500" style={{ width: '19.9%' }} />
              <div className="h-full bg-rose-500/40 rounded-full transition-all duration-500 ml-1" style={{ width: '79%' }} />
            </div>
            <div className="flex justify-between text-[10px] text-zinc-400 font-mono px-1">
              <span className="text-emerald-400">최종 파일: 24.8 MB (19.9%)</span>
              <span className="text-rose-400">소거된 잉여 데이터: 99.7 MB (80.1%)</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/5 text-zinc-300">
            <span>COMPRESSION RATIO:</span>
            <span className="text-rose-400 font-bold">4.98 : 1 ULTRA-LEAN</span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <HardDrive className="w-4 h-4 text-rose-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            4K ➔ 1080p 변환으로 99.7 MB 초경량 다이어트 달성
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-rose-500/20 text-rose-300 font-mono text-[10px] font-bold border border-rose-500/30">
            DIET COMPLETED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] ResizeVideoViewer4
 * - 텍스트: 최종 사출 및 다운로드
 */
export const ResizeVideoViewer4: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutVideoMotionBackground mode="export" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            HARDWARE ENCODER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/40 font-mono text-[10px] font-black tracking-wide">
          1080P 60FPS READY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] rounded-2xl overflow-hidden border border-teal-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md text-center space-y-3">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-teal-500/10 text-teal-400 flex items-center justify-center border border-teal-500/20">
            <Film className="w-7 h-7" />
          </div>
          <div>
            <h5 className="text-sm font-bold text-white font-mono">resized_video_1080p.mp4</h5>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              1920×1080 (FHD) • 8.0 Mbps • 60 FPS • 24.8 MB
            </p>
          </div>
          <div className="flex justify-center pt-1">
            <button className="flex items-center justify-center gap-2 py-2 px-5 bg-teal-600 hover:bg-teal-500 text-white rounded-xl text-xs font-bold transition-all shadow-lg font-mono">
              <Download className="w-3.5 h-3.5" /> DOWNLOAD 1080P MP4
            </button>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Download className="w-4 h-4 text-teal-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            리사이즈된 1080p MP4 파일 다운로드 준비 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-teal-500/20 text-teal-300 font-mono text-[10px] font-bold border border-teal-500/30">
            READY TO DOWNLOAD
          </span>
        </div>
      </div>
    </div>
  );
};
