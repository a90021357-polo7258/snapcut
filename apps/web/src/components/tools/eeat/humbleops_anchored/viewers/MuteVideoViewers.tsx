// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/MuteVideoViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR mute-video
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React from 'react';
import { motion } from 'framer-motion';
import { 
  VolumeX, 
  Volume2, 
  Film, 
  Scissors, 
  Zap, 
  CheckCircle2, 
  Download, 
  Sparkles,
  Activity,
  Layers,
  Globe
} from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] MuteVideoViewer0: 비디오 마운트 (LOCAL MOUNT)
 */
export const MuteVideoViewer0: React.FC<ViewerProps> = () => {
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
          <Film className="w-3.5 h-3.5 text-sky-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SERVER FFMPEG MOUNT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono text-[10px] font-black tracking-wide">
          HTTPS · 1H AUTO-DELETE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-sky-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-center gap-2.5">
            {/* 스트림 디먹스 인포 칩 */}
            <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-black/60 border border-white/10">
              <div className="flex items-center gap-2">
                <Film className="w-4 h-4 text-sky-400" />
                <div className="flex flex-col">
                  <span className="text-[11px] font-mono font-bold text-white">TRACK 01: VIDEO (H.264)</span>
                  <span className="text-[9px] font-mono text-white/50">3840×2160 · 59.94 FPS · 42.8 Mbps</span>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 text-[9px] font-mono font-bold">
                ACTIVE
              </span>
            </div>

            <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-black/60 border border-white/10">
              <div className="flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-rose-400 animate-pulse" />
                <div className="flex flex-col">
                  <span className="text-[11px] font-mono font-bold text-white">TRACK 02: AUDIO (AAC)</span>
                  <span className="text-[9px] font-mono text-white/50">48.0 kHz Stereo · 320 kbps</span>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[9px] font-mono font-bold">
                TARGET TO MUTE
              </span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">RAM BUFFER: 1.42 GB LOADED</span>
            <span className="text-sky-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> HTTPS · AUTO-DELETE ~1H
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Film className="w-4 h-4 text-sky-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            FFmpeg 서버에서 오디오 트랙 분리 완료 · 약 1시간 후 자동 삭제
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-sky-500/20 text-sky-300 font-mono text-[10px] font-bold border border-sky-500/30">
            STREAM READY
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] MuteVideoViewer1: 스트림 분리 (AUDIO DROP)
 */
export const MuteVideoViewer1: React.FC<ViewerProps> = () => {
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
          <VolumeX className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            AUDIO PACKET STRIPPER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          Drop Audio Stream
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            {/* 오디오 파형이 0으로 평탄화되는 애니메이션 */}
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">AAC AUDIO STREAM DEMUX</span>
              <span className="text-rose-400 font-bold">-∞ dB (MUTED)</span>
            </div>

            <div className="h-16 w-full flex items-center justify-center gap-1 px-2 bg-black/50 rounded-lg border border-white/5 relative overflow-hidden">
              {/* 24-Bar 오디오 파형 */}
              {Array.from({ length: 24 }).map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    height: ['40px', '2px'],
                    opacity: [0.8, 0.2],
                  }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    repeatDelay: 0.5,
                    ease: 'easeInOut',
                    delay: i * 0.03,
                  }}
                  className="flex-1 bg-gradient-to-t from-rose-500 via-rose-400 to-amber-300 rounded-full"
                />
              ))}

              <motion.div 
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[1px]"
              >
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-950/90 border border-rose-500/50 text-rose-300 font-mono text-[11px] font-bold shadow-lg">
                  <Scissors className="w-3.5 h-3.5 text-rose-400" />
                  <span>AUDIO TRACK DROPPED</span>
                </div>
              </motion.div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>AUDIO PACKETS: 0 / 12,480 REMAINING</span>
              <span className="text-emerald-400">VIDEO UNTOUCHED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SPEED: 0.02s DIRECT PURGE</span>
            <span className="text-rose-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> AUDIO TRACK FULLY REMOVED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <VolumeX className="w-4 h-4 text-rose-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            비디오 프레임 보존 및 오디오 패킷 핀포인트 메모리 폐기 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-rose-500/20 text-rose-300 font-mono text-[10px] font-bold border border-rose-500/30">
            MUTED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] MuteVideoViewer2: 비트스트림 카피 (STREAM COPY)
 */
export const MuteVideoViewer2: React.FC<ViewerProps> = () => {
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
          <Zap className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            DIRECT STREAM COPY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          Direct Copy · Fast
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-center gap-2.5">
            {/* 무손실 패스스루 스트림 그래픽 */}
            <div className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-black/60 border border-emerald-500/30">
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-white/50">SOURCE BITSTREAM</span>
                <span className="text-[12px] font-mono font-bold text-white">RAW H.264 / HEVC</span>
              </div>

              <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[11px] font-bold">
                <motion.div
                  animate={{ x: [0, 8, 0] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex items-center"
                >
                  <Zap className="w-4 h-4 text-emerald-400" />
                  <span>DIRECT COPY</span>
                </motion.div>
              </div>

              <div className="flex flex-col text-right">
                <span className="text-[10px] font-mono text-white/50">DESTINATION</span>
                <span className="text-[12px] font-mono font-bold text-emerald-400">MUTED_OUTPUT.MP4</span>
              </div>
            </div>

            <div className="p-2 rounded-lg bg-emerald-950/30 border border-emerald-500/20 flex items-center justify-between text-[11px] font-mono text-emerald-300">
              <span>ENCODING ARTIFACTS: 0%</span>
              <span>BITRATE LOSS: 0.00%</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">THROUGHPUT: 1.2 GB/s</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> DIRECT STREAM SPEED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            비디오 비트스트림 직접 복사로 화질 손실을 줄여 빠르게 저장
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold border border-emerald-500/30">
            FAST STREAM COPY
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] MuteVideoViewer3: 표준 MP4 결속 (AUTOPLAY READY)
 */
export const MuteVideoViewer3: React.FC<ViewerProps> = () => {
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
          <Globe className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            AUTOPLAY COMPLIANT CONTAINER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          Web Clean
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-center gap-2">
            {/* 브라우저 자동재생 호환성 카드 */}
            <div className="p-2.5 rounded-lg bg-black/60 border border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-cyan-400" />
                <span className="text-[11px] font-mono text-white font-bold">CHROME & SAFARI POLICY</span>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold">
                AUTOPLAY POLICY READY
              </span>
            </div>

            <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-cyan-950/30 border border-cyan-500/30 text-[10px] font-mono">
              <span className="text-cyan-200">CONTAINER FLAGS</span>
              <span className="text-cyan-400 font-bold">FAST-START (MOOV AT HEAD) ENABLED</span>
            </div>

            <p className="text-[10px] text-white/60 leading-relaxed px-1">
              음소거 태그가 헤더에 각인되어 웹사이트 및 쇼핑몰 배너에서 자동 재생 정책에 맞춰 재생할 수 있습니다.
            </p>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">BROWSER AUTOPLAY: READY</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> FAST-START STREAMING READY
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            웹 브라우저 자동재생(Autoplay) 친화적 컨테이너 패킹 및 헤더 정렬 완결
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-300 font-mono text-[10px] font-bold border border-cyan-500/30">
            WEB COMPLIANT
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] MuteVideoViewer4: 원클릭 다운로드 (INSTANT EXPORT)
 */
export const MuteVideoViewer4: React.FC<ViewerProps> = () => {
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
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            MUTED VIDEO READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          Direct Export
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 flex flex-col items-center justify-center gap-2 p-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.3)]">
              <Download className="w-6 h-6 animate-bounce" />
            </div>

            <div className="flex flex-col items-center text-center">
              <span className="text-[13px] font-bold text-white">
                MUTED_CLEAN_VIDEO.MP4
              </span>
              <span className="text-[10px] font-mono text-emerald-400 mt-0.5">
                AUDIO TRACK DROPPED · EXPORT READY
              </span>
            </div>

            <div className="flex items-center gap-2 mt-1">
              <span className="px-2 py-0.5 rounded bg-white/10 text-white/80 font-mono text-[9px] border border-white/10">
                0% QUALITY LOSS
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[9px] border border-emerald-500/40">
                AUTOPLAY VERIFIED
              </span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">AUDIO TRACK: REMOVED</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> DIRECT DISK SAVE READY
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            완성된 무음 고화질 비디오 즉각 다운로드 및 배경음악 합성 도구 연계
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold border border-emerald-500/30">
            DOWNLOAD READY
          </span>
        </div>
      </div>
    </div>
  );
};

