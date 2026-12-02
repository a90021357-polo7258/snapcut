// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/CompressVideoViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR compress-video
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Minimize2, 
  Cpu, 
  Activity, 
  Volume2, 
  CheckCircle2, 
  Download, 
  Sparkles, 
  Layers,
  Zap,
  Sliders
} from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] CompressVideoViewer0: HTTPS 서버 전송 준비
 */
export const CompressVideoViewer0: React.FC<ViewerProps> = () => {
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
          <Minimize2 className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SERVER FFMPEG STREAM MOUNT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono text-[10px] font-black tracking-wide">
          HTTPS · 1H AUTO-DELETE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-sky-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">RAW INPUT VIDEO</span>
              <span className="text-rose-400 font-bold">540.2 MB (TOO LARGE)</span>
            </div>

            {/* 원본 용량 텔레메트리 뷰 */}
            <div className="p-2.5 rounded-xl bg-black/60 border border-white/10 flex flex-col gap-2">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-white/70">RESOLUTION: 3840×2160 (4K UHD)</span>
                <span className="text-sky-300">BITRATE: 48.5 Mbps</span>
              </div>

              <div className="h-3 w-full bg-slate-800 rounded-sm overflow-hidden relative">
                <div className="h-full bg-rose-500/70 rounded-sm" style={{ width: '100%' }} />
              </div>

              <div className="flex items-center justify-between text-[9px] font-mono text-white/50">
                <span>BUFFER: STREAM READY</span>
                <span className="text-emerald-400">RETENTION: AUTO-DELETE ~1H</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>SECURITY: HTTPS · 1H DELETE</span>
              <span className="text-sky-400">READY FOR CRF PASS</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">RAM ALLOCATION: 540 MB</span>
            <span className="text-sky-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> STREAM MOUNT COMPLETED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Minimize2 className="w-4 h-4 text-sky-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            HTTPS 암호화 전송으로 대용량 비디오 스트림 로드 및 압축 준비
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-sky-500/20 text-sky-300 font-mono text-[10px] font-bold border border-sky-500/30">
            MOUNTED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] CompressVideoViewer1: CRF 복합 분석 (CRF ANALYSIS)
 */
export const CompressVideoViewer1: React.FC<ViewerProps> = () => {
  const [crf, setCrf] = useState<number>(23);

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
          <Activity className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            INTELLIGENT CRF RATE-CONTROL
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          SSIM 0.98 · CRF {crf}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">MOTION COMPLEXITY ANALYSIS</span>
              <span className="text-amber-400 font-bold">ESTIMATED: -88% SIZE</span>
            </div>

            {/* CRF 조절 슬라이더 및 프리셋 */}
            <div className="flex flex-col gap-2 bg-black/60 p-2.5 rounded-xl border border-white/10">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-white/70">CRF QUALITY FACTOR</span>
                <span className="text-amber-300 font-bold">CRF {crf} (HIGH QUALITY)</span>
              </div>

              {/* 3대 압축 프리셋 */}
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { val: 18, label: '최고 화질', size: '~120MB (-78%)' },
                  { val: 23, label: '스마트 추천', size: '~58MB (-89%)' },
                  { val: 28, label: '극대 압축', size: '~24MB (-95%)' },
                ].map((p) => (
                  <button
                    key={p.val}
                    onClick={() => setCrf(p.val)}
                    className={`p-1.5 rounded-lg border text-center transition-all ${
                      crf === p.val
                        ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.3)] scale-105'
                        : 'bg-black/60 border-white/10 text-white/60 hover:bg-white/10'
                    }`}
                  >
                    <span className="font-bold text-[10px] block">{p.label}</span>
                    <span className="font-mono text-[8px] text-white/50">{p.size}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>PSYCHOVISUAL METRIC: SSIM 0.98</span>
              <span className="text-emerald-400">ARTIFACTS: INVISIBLE</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">ANALYSIS SPEED: 0.08s</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> CRF OPTIMIZATION LOCKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-amber-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            영상의 모션 복잡도 픽셀 단위 분석 및 시각 인지 한계선 최적화 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold border border-amber-500/30">
            CRF {crf} OK
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] CompressVideoViewer2: 멀티스레드 압축 (WASM 8-CORE)
 */
export const CompressVideoViewer2: React.FC<ViewerProps> = () => {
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
          <Cpu className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            8-CORE SIMD HARDWARE ACCELERATION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          MULTI-CORE · ENCODE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">FFMPEG SERVER WORKERS</span>
              <span className="text-purple-400 font-bold">8 THREADS ACTIVE</span>
            </div>

            {/* 8코어 멀티스레드 큐 시각화 */}
            <div className="grid grid-cols-4 gap-1.5 bg-black/60 p-2 rounded-xl border border-white/10">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div key={idx} className="p-1 rounded bg-slate-800/80 border border-purple-500/20 flex flex-col items-center">
                  <span className="text-[8px] font-mono text-purple-300 font-bold">CORE #{idx + 1}</span>
                  <div className="h-1.5 w-full bg-slate-700 rounded-full mt-1 overflow-hidden">
                    <motion.div
                      animate={{ width: ['20%', '100%', '40%'] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: idx * 0.1 }}
                      className="h-full bg-gradient-to-r from-purple-500 to-cyan-400"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>ENCODING FPS: 59.94 FPS</span>
              <span className="text-emerald-400">NO THERMAL THROTTLING</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SIMD: 128-BIT AVX ENABLED</span>
            <span className="text-purple-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> HARDWARE ACCELERATED SPEED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-purple-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            FFmpeg 서버 멀티스레드 인코딩 파이프라인 압축 가동
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-purple-500/20 text-purple-300 font-mono text-[10px] font-bold border border-purple-500/30">
            8-CORE OK
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] CompressVideoViewer3: 오디오 최적화 (AAC COMPACT)
 */
export const CompressVideoViewer3: React.FC<ViewerProps> = () => {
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
          <Volume2 className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            LC-AAC AUDIO STREAM COMPACTION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          128k AAC · 고음질
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">PSYCHOACOUSTIC MODEL</span>
              <span className="text-cyan-400 font-bold">VOICE ENHANCED</span>
            </div>

            {/* 오디오 스트림 압축 비교 카드 */}
            <div className="flex flex-col gap-1.5 bg-black/60 p-2.5 rounded-xl border border-white/10">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-white/60">RAW AUDIO: 320 kbps (48MB)</span>
                <span className="text-rose-400">UNCOMPRESSED</span>
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-cyan-300 font-bold">LC-AAC: 128 kbps (9.6MB)</span>
                <span className="text-emerald-400 font-bold">-80% AUDIO DIET</span>
              </div>

              <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden mt-1">
                <div className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full" style={{ width: '20%' }} />
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>FREQUENCY: 20Hz ~ 20kHz</span>
              <span className="text-emerald-400">CRISP STEREO</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">HIGH-PASS NOISE CUT: 22kHz</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> AUDIO CLARITY PRESERVED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Volume2 className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            음성 대역폭 선별 보존 및 불필요한 고주파 정리로 음질 무결점 보호
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-300 font-mono text-[10px] font-bold border border-cyan-500/30">
            128k AAC
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] CompressVideoViewer4: 원클릭 익스포트 (INSTANT SAVE)
 */
export const CompressVideoViewer4: React.FC<ViewerProps> = () => {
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
            COMPRESSION COMPLETE (-89.2%)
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
                COMPRESSED_VIDEO_4K.MP4
              </span>
              <span className="text-[10px] font-mono text-emerald-400 mt-0.5">
                540.2 MB ➔ 58.4 MB (-89.2% DIET) · SSIM 0.98
              </span>
            </div>

            <div className="flex items-center gap-2 mt-1">
              <span className="px-2 py-0.5 rounded bg-white/10 text-white/80 font-mono text-[9px] border border-white/10">
                DISCORD / KAKAO ATTACH OK
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[9px] border border-emerald-500/40">
                HIGH VISUAL QUALITY
              </span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SAVED SPACE: 481.8 MB</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> READY FOR INSTANT DOWNLOAD
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            디스코드·카카오톡·이메일 첨부 한도에 맞춘 최적화 압축 MP4 즉시 다운로드 완결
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

