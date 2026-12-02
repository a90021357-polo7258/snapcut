// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/RotateVideoViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR rotate-video
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  RotateCw, 
  RotateCcw, 
  FlipHorizontal, 
  FlipVertical, 
  CheckCircle2, 
  Sparkles,
  Layers,
  Compass,
  Film,
  Smartphone,
  Zap,
  Download
} from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] RotateVideoViewer0: 방향 파싱 (MATRIX PARSE)
 */
export const RotateVideoViewer0: React.FC<ViewerProps> = () => {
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
          <Compass className="w-3.5 h-3.5 text-sky-400 animate-spin" style={{ animationDuration: '6s' }} />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ORIENTATION MATRIX PARSE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono text-[10px] font-black tracking-wide">
          자이로 메타데이터 파싱
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-sky-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 flex items-center justify-center">
            {/* 원본 이미지에 90도 기울어진 스마트폰 각도기 오버레이 */}
            <div className="relative w-28 h-40 rounded-xl border-2 border-dashed border-sky-400/80 bg-sky-950/40 p-2 flex flex-col items-center justify-between shadow-[0_0_25px_rgba(56,189,248,0.25)]">
              <div className="w-6 h-1 rounded-full bg-sky-400/60" />
              
              <motion.div 
                animate={{ rotate: [0, 90, 90, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center gap-1"
              >
                <Smartphone className="w-10 h-10 text-sky-300" />
                <span className="font-mono text-[10px] font-black text-sky-300 bg-sky-950/80 px-1.5 py-0.5 rounded border border-sky-500/40">
                  90° CCW DETECTED
                </span>
              </motion.div>

              <div className="w-3 h-3 rounded-full border border-sky-400/60" />
            </div>

            {/* 자이로 회전 매트릭스 태그 칩 */}
            <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5">
              <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-black/80 border border-sky-500/40 text-[10px] font-mono text-sky-300 backdrop-blur-sm">
                <Compass className="w-3 h-3 text-sky-400" />
                <span>ROTATION: [0, 1; -1, 0]</span>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-black/80 border border-emerald-500/40 text-[10px] font-mono text-emerald-300 backdrop-blur-sm">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                <span>DISPLAY MATRIX PARSED</span>
              </div>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SOURCE: 3840×2160 (SIDEWAYS)</span>
            <span className="text-sky-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> GYRO SENSOR CORRECTION
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <RotateCw className="w-4 h-4 text-sky-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            현재 회전 각도 정밀 진단 및 자이로 매트릭스 메타데이터 추출 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-sky-500/20 text-sky-300 font-mono text-[10px] font-bold border border-sky-500/30">
            MATRIX SCANNED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] RotateVideoViewer1: 각도 설정 (ANGLE SELECT)
 */
export const RotateVideoViewer1: React.FC<ViewerProps> = () => {
  const [selectedAngle, setSelectedAngle] = useState<number>(90);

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
          <RotateCw className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ANGLE & MIRROR SELECTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          Quick Select
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 flex items-center justify-center">
            {/* 4방위 각도 회전 휠 뷰어 */}
            <div className="relative flex items-center justify-center w-full h-full">
              <motion.div 
                animate={{ rotate: selectedAngle }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className="w-24 h-36 rounded-lg border-2 border-amber-400 bg-gradient-to-tr from-amber-950/60 to-slate-900 flex flex-col items-center justify-center shadow-[0_0_30px_rgba(245,158,11,0.3)] relative"
              >
                <Film className="w-8 h-8 text-amber-300 mb-1" />
                <span className="font-mono text-[11px] font-black text-amber-300">
                  {selectedAngle}°
                </span>
                <span className="text-[9px] text-white/70 font-semibold">
                  {selectedAngle === 90 ? '90° CW' : selectedAngle === 180 ? '180° FLIP' : selectedAngle === 270 ? '270° CCW' : 'ORIGINAL'}
                </span>
              </motion.div>

              {/* 프리셋 버튼 덱 */}
              <div className="absolute right-3 flex flex-col gap-1.5 z-10">
                {[
                  { label: '90° CW', val: 90, icon: RotateCw },
                  { label: '180°', val: 180, icon: RotateCw },
                  { label: '90° CCW', val: 270, icon: RotateCcw },
                  { label: '0° 원본', val: 0, icon: Compass },
                ].map((item) => (
                  <button
                    key={item.label}
                    onClick={() => setSelectedAngle(item.val)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition-all ${
                      selectedAngle === item.val
                        ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30'
                        : 'bg-black/60 text-white/80 hover:bg-white/10 border border-white/15'
                    }`}
                  >
                    <item.icon className="w-3 h-3" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">MIRROR: OFF · ROTATION: {selectedAngle}°</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> ONE-CLICK SWIFT SNAP
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <RotateCw className="w-4 h-4 text-amber-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            90도 단위 시계/반시계 회전 및 상하좌우 반전 각도 원클릭 설정 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold border border-amber-500/30">
            {selectedAngle}° SELECTED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] RotateVideoViewer2: 비트스트림 락 (ZERO-ENCODE)
 */
export const RotateVideoViewer2: React.FC<ViewerProps> = () => {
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
          <Zap className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            DIRECT BITSTREAM PASS
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          Stream Copy · Fast
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 p-3 flex flex-col justify-center gap-2">
            {/* 스트림 카피 파이프라인 다이어그램 */}
            <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-black/60 border border-white/10">
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-white/50">VIDEO BITSTREAM</span>
                <span className="text-[12px] font-mono font-bold text-white">H.264 / HEVC 4K</span>
              </div>
              <div className="flex items-center gap-1 text-emerald-400 font-mono text-[11px] font-black">
                <span>0% RE-ENCODING</span>
                <Zap className="w-3.5 h-3.5" />
              </div>
              <div className="flex flex-col text-right">
                <span className="text-[10px] font-mono text-white/50">OUTPUT MATRIX</span>
                <span className="text-[12px] font-mono font-bold text-emerald-400">90° CW LOCKED</span>
              </div>
            </div>

            {/* 메타데이터 헤더 패치 HUD */}
            <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-500/30 flex flex-col gap-1">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-emerald-300">MOOV ATOM / TKHD MATRIX</span>
                <span className="text-emerald-400 font-bold">PATCHED IN 0.05s</span>
              </div>
              <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-full bg-emerald-400 shadow-[0_0_10px_#34d399]"
                />
              </div>
              <span className="text-[9px] text-white/60">
                회전 메타데이터 갱신으로 화질 손실을 줄여 빠르게 처리
              </span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">PIXEL LOSS: 0.00%</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> STREAM COPY ACCELERATION
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            화질 저하 0% 무재인코딩 메타데이터 락 및 초고속 비트스트림 패스스루
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold border border-emerald-500/30">
            ROTATION READY
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] RotateVideoViewer3: 화면비 보정 (RATIO PACK)
 */
export const RotateVideoViewer3: React.FC<ViewerProps> = () => {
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
          <Layers className="w-3.5 h-3.5 text-purple-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ASPECT RATIO OPTIMIZER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          Ratio Aligned
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 flex items-center justify-around px-4">
            {/* 가로 16:9 유튜브 표준 */}
            <div className="flex flex-col items-center gap-1.5">
              <div className="w-28 h-16 rounded border border-white/20 bg-slate-800 flex items-center justify-center relative shadow-md">
                <span className="font-mono text-[10px] font-bold text-white/80">16:9 (1920×1080)</span>
                <div className="absolute top-1 left-1 px-1 rounded bg-black/60 text-[8px] font-mono text-white/50">YT</div>
              </div>
              <span className="text-[10px] font-mono text-purple-300 font-bold">가로 웹 표준</span>
            </div>

            <div className="flex flex-col items-center justify-center">
              <RotateCw className="w-5 h-5 text-purple-400 animate-spin" style={{ animationDuration: '4s' }} />
              <span className="text-[9px] font-mono text-white/50 mt-1">AUTO FIT</span>
            </div>

            {/* 세로 9:16 쇼츠/릴스 규격 */}
            <div className="flex flex-col items-center gap-1.5">
              <div className="w-16 h-28 rounded-lg border-2 border-purple-400 bg-purple-950/40 flex items-center justify-center relative shadow-[0_0_20px_rgba(168,85,247,0.3)]">
                <span className="font-mono text-[10px] font-bold text-purple-200 rotate-90 whitespace-nowrap">9:16 SHORTS</span>
                <div className="absolute top-1.5 left-1.5 px-1 rounded bg-purple-500/30 text-[8px] font-mono text-purple-300">SNS</div>
              </div>
              <span className="text-[10px] font-mono text-purple-300 font-bold">쇼츠·릴스 규격</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">COMPLIANCE: YOUTUBE & TIKTOK</span>
            <span className="text-purple-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> ASPECT RATIO LOCKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-purple-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            유튜브 16:9 가로 및 쇼츠/릴스 9:16 세로 비율 자동 최적화 완결
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-purple-500/20 text-purple-300 font-mono text-[10px] font-bold border border-purple-500/30">
            9:16 / 16:9 OK
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] RotateVideoViewer4: 원클릭 저장 (INSTANT EXPORT)
 */
export const RotateVideoViewer4: React.FC<ViewerProps> = () => {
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
            ROTATION COMPLETED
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
                ROTATED_4K_VIDEO.MP4
              </span>
              <span className="text-[10px] font-mono text-emerald-400 mt-0.5">
                3840×2160 · STREAM COPY
              </span>
            </div>

            <div className="flex items-center gap-2 mt-1">
              <span className="px-2 py-0.5 rounded bg-white/10 text-white/80 font-mono text-[9px] border border-white/10">
                90° CW FIXED
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[9px] border border-emerald-500/40">
                DIRECT BITSTREAM COPY
              </span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">EXPORT SPEED: 0.05s</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> FAST STREAM SAVE READY
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            회전 완료 고화질 비디오 즉각 다운로드 및 다음 작업 파이프라인 연계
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

