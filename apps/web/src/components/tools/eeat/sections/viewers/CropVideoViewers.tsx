// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/CropVideoViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR crop-video
// Standardized to match tool=strip-metadata modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Crop, 
  Move, 
  Grid, 
  Cpu, 
  Smartphone, 
  Download, 
  CheckCircle2, 
  Sparkles,
  Layers
} from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] CropVideoViewer0: 비율 스냅 뷰파인더
 */
export const CropVideoViewer0: React.FC<ViewerProps> = () => {
  const [ratio, setRatio] = useState<'9:16' | '1:1' | '4:5' | '16:9'>('9:16');

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutVideoMotionBackground mode="mount" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-pink-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            RATIO SNAP VIEWFINDER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/40 font-mono text-[10px] font-black tracking-wide">
          9:16 SHORTS ACTIVE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] rounded-2xl overflow-hidden border border-pink-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono text-zinc-400">SNAP PRESETS</span>
            <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10">
              {(['9:16', '1:1', '4:5', '16:9'] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setRatio(r)}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold transition-all ${
                    ratio === r 
                      ? 'bg-pink-600 text-white shadow' 
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {/* 비디오 캔버스 속 크롭 윈도우 */}
          <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900 border border-white/10 flex items-center justify-center">
            <img 
              src="/assets/video_studio/video_master_mount.jpg" 
              alt="Crop Canvas" 
              className="w-full h-full object-cover opacity-70"
            />
            <div 
              className={`absolute border-2 border-pink-400 bg-pink-500/10 shadow-[0_0_0_9999px_rgba(0,0,0,0.65)] transition-all duration-300 flex items-center justify-center ${
                ratio === '9:16' ? 'w-[100px] h-full' : ratio === '1:1' ? 'w-[140px] h-[140px]' : ratio === '4:5' ? 'w-[120px] h-[150px]' : 'w-full h-full'
              }`}
            >
              <span className="text-[9px] font-mono font-bold bg-pink-600 text-white px-1.5 py-0.5 rounded shadow">
                {ratio === '9:16' ? '1080×1920' : ratio === '1:1' ? '1080×1080' : ratio === '4:5' ? '1080×1350' : '1920×1080'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Crop className="w-4 h-4 text-pink-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            9:16 숏폼 · 1:1 정방형 · 4:5 피드 원클릭 황금 종횡비 스냅
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-pink-500/20 text-pink-300 font-mono text-[10px] font-bold border border-pink-500/30">
            SNS PRESETS
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] CropVideoViewer1: 피사체 락온 크롭
 */
export const CropVideoViewer1: React.FC<ViewerProps> = () => {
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
            SMART SUBJECT TRACKING
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          CENTER AXIS X: 52%
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            <div className="p-2 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <span className="text-[9px] text-zinc-400 block">SOURCE 16:9 WIDE</span>
              <div className="relative aspect-video rounded-lg overflow-hidden bg-slate-900 border border-white/10">
                <img 
                  src="/assets/video_studio/video_master_mount.jpg" 
                  alt="Wide Source" 
                  className="w-full h-full object-cover" 
                />
                <div className="absolute inset-y-0 left-[35%] w-[30%] border-2 border-emerald-400 bg-emerald-500/20" />
              </div>
              <span className="text-[9px] text-zinc-500 block">인물 포커스 추적</span>
            </div>
            <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/30 space-y-1">
              <span className="text-[9px] text-indigo-400 block">TARGET 9:16 SHORTS</span>
              <div className="flex justify-center">
                <div className="relative w-[70px] aspect-[9/16] rounded-lg overflow-hidden border-2 border-indigo-400 shadow">
                  <img 
                    src="/assets/video_studio/video_master_keyframe.jpg" 
                    alt="Target Shorts" 
                    className="w-full h-full object-cover" 
                  />
                </div>
              </div>
              <span className="text-[9px] text-emerald-400 block text-center font-bold">100% 풀스크린</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Move className="w-4 h-4 text-indigo-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            가로 16:9 ➔ 세로 9:16 인물 중심 피사체 락온 리프레이밍
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-indigo-500/20 text-indigo-300 font-mono text-[10px] font-bold border border-indigo-500/30">
            AUTO CENTERING
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] CropVideoViewer2: 숏폼 안전 가이드 (Safe Zone)
 */
export const CropVideoViewer2: React.FC<ViewerProps> = () => {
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
            REELS / SHORTS SAFE ZONE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          RULE OF THIRDS 3x3
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-[130px] aspect-[9/16] rounded-2xl overflow-hidden border-2 border-slate-700 shadow-2xl bg-black">
          <img 
            src="/assets/video_studio/video_master_scrubber.jpg" 
            alt="Safe Zone" 
            className="w-full h-full object-cover opacity-80" 
          />
          {/* 3x3 그리드 */}
          <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 pointer-events-none">
            <div className="border-r border-b border-white/20" />
            <div className="border-r border-b border-white/20" />
            <div className="border-b border-white/20" />
            <div className="border-r border-b border-white/20" />
            <div className="border-r border-b border-white/20" />
            <div className="border-b border-white/20" />
            <div className="border-r border-b border-white/20" />
            <div className="border-r border-b border-white/20" />
            <div />
          </div>
          <div className="absolute bottom-1.5 left-1.5 right-6 p-1 rounded bg-emerald-500/30 border border-emerald-400 text-[8px] text-emerald-300 font-mono text-center">
            자막 안전 영역
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Grid className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            3x3 황금분할 룰러 & SNS 릴스/쇼츠 UI 침범 방지 안전영역
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold border border-emerald-500/30">
            REELS SAFE
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] CropVideoViewer3: GPU 가속 크롭
 */
export const CropVideoViewer3: React.FC<ViewerProps> = () => {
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
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            FFMPEG CROP FILTER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          SMOOTH PREVIEW
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md font-mono text-xs space-y-2.5">
          <div className="text-zinc-400 border-b border-white/10 pb-1.5 flex justify-between">
            <span>FFMPEG PIXEL CROP FILTER</span>
            <span className="text-purple-400">Compute Stage</span>
          </div>
          <div className="space-y-1 text-[11px] bg-slate-950 p-3 rounded-xl border border-slate-800 text-slate-400">
            <div className="text-emerald-400">// Fast Bounding Box Slicing</div>
            <div>fn crop(coord: vec2&lt;f32&gt;) -&gt; vec4&lt;f32&gt; &#123;</div>
            <div className="pl-3 text-amber-300">let uv = offset + coord * crop_scale;</div>
            <div className="pl-3 text-sky-300">return textureSample(tex, smp, uv);</div>
            <div>&#125;</div>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-purple-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            FFmpeg 서버 크롭 필터 기반 고화질 비디오 프레임 출력
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-purple-500/20 text-purple-300 font-mono text-[10px] font-bold border border-purple-500/30">
            FFMPEG CROP
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] CropVideoViewer4: 숏폼 사출
 */
export const CropVideoViewer4: React.FC<ViewerProps> = () => {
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
          <span className="w-2 h-2 rounded-full bg-pink-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SHORTS EXPORT ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/40 font-mono text-[10px] font-black tracking-wide">
          1080×1920 FORMAT READY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] rounded-2xl overflow-hidden border border-pink-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md text-center space-y-3">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-pink-500/10 text-pink-400 flex items-center justify-center border border-pink-500/20">
            <Smartphone className="w-7 h-7" />
          </div>
          <div>
            <h5 className="text-sm font-bold text-white font-mono">shorts_cropped_1080x1920.mp4</h5>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              9:16 세로형 • 1080×1920 • 60 FPS • 12 Mbps
            </p>
          </div>
          <div className="flex justify-center pt-1">
            <button className="flex items-center justify-center gap-2 py-2 px-5 bg-pink-600 hover:bg-pink-500 text-white rounded-xl text-xs font-bold transition-all shadow-lg font-mono">
              <Download className="w-3.5 h-3.5" /> DOWNLOAD SHORTS MP4
            </button>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Download className="w-4 h-4 text-pink-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            모바일 풀스크린 숏폼 세로형 MP4 (1080×1920) 즉시 사출 준비 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-pink-500/20 text-pink-300 font-mono text-[10px] font-bold border border-pink-500/30">
            1080x1920 60FPS
          </span>
        </div>
      </div>
    </div>
  );
};
