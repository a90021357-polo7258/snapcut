// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/BlurBackgroundViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR blur-background
// Injected by: Antigravity Optical Bokeh Simulator Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Camera, 
  Layers, 
  Sparkles, 
  Sliders, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  ShieldCheck, 
  CircleDot, 
  Aperture
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const WIDE_RAW = '/assets/showcase/portrait_wide_before.jpg';
const CUTOUT_SUBJECT = '/assets/showcase/portrait_wide_after.png';
const BOKEH_BG = '/assets/showcase/portrait_wide_bokeh_bg.jpg';

/**
 * [STEP 01] BlurBgMountBufferViewer
 * - 텍스트: 고해상도 이미지 디코딩 및 RGB 버퍼 마운트
 * - 시각화: 복잡한 카페 배경까지 팬포커스로 선명한 스마트폰 원본 사진을 0.02초 만에 인메모리 버퍼에 마운트
 */
export const BlurBgMountBufferViewer: React.FC = () => {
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
            SERVER IMAGE RGB BUFFER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          1920×1080 DECODED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 팬포커스 원본 사진 */}
            <img 
              src={WIDE_RAW} 
              alt="Pan-focus Raw" 
              className="w-full h-full object-cover filter contrast-105"
            />

            {/* 마운트 스캐닝 레이저 오버레이 */}
            <motion.div 
              className="absolute inset-0 border-2 border-cyan-400/80 pointer-events-none"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            />

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-cyan-400 text-cyan-300 font-mono text-[8px] flex items-center gap-1">
              <Camera className="w-3 h-3 text-cyan-400" />
              <span>SMARTPHONE PAN-FOCUS RAW</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px]">
              HTTPS · 1H AUTO-DELETE
            </div>
          </div>

          {/* 버퍼 메트릭 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">FRAME SPEC</span>
              <span className="font-black text-cyan-400">1920 × 1080 FULL HD</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">BUFFER TYPE</span>
              <span className="font-black text-white">Uint8ClampedArray</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">MOUNT TIME</span>
              <span className="font-black text-emerald-400">0.02s COMPLETED</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: '3s' }} />
          <span>업로드된 사진은 HTTPS로 암호화 전송되며 다운로드 제공 후 약 1시간 뒤 순차적으로 자동 삭제됩니다</span>
        </div>
        <div className="font-mono text-[10px] text-cyan-400 font-bold">MOUNT ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] BlurBgDepthSegmentViewer
 * - 텍스트: 온디바이스 AI 기반 피사체 윤곽 및 거리 심도 추출
 * - 시각화: 피사체(인물)와 배경의 거리를 계산하여 정밀한 심도(Depth Map) 분리 및 머리카락 락온
 */
export const BlurBgDepthSegmentViewer: React.FC = () => {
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
            NEURAL DEPTH ESTIMATION MAP
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          SUBJECT ISOLATION: 99.8%
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 심도 맵 (배경은 어둡고 피사체는 밝은 Depth Map) */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
              <img 
                src={CUTOUT_SUBJECT} 
                alt="Subject Mask" 
                className="h-full object-contain filter drop-shadow-[0_0_15px_rgba(52,211,153,0.6)]"
              />
            </div>

            {/* 거리 심도 레벨 등고선 */}
            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px] flex items-center gap-1">
              <Layers className="w-3 h-3 text-emerald-400" />
              <span>FOREGROUND: 0.8m (LOCKED)</span>
            </div>
            <div className="absolute top-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-cyan-400 text-cyan-300 font-mono text-[8px]">
              BACKGROUND: 4.5m (BLUR TARGET)
            </div>
          </div>

          {/* 심도 메트릭 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">HAIR MATTING</span>
              <span className="font-black text-emerald-400">0.1 PX SUBPIXEL</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">DEPTH LAYERS</span>
              <span className="font-black text-cyan-400">256 PLANES</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">SPEED</span>
              <span className="font-black text-white">SMOOTH PREVIEW</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-emerald-400" />
          <span>서버 AI 모델이 인물과 배경의 경계를 분석해 자연스러운 심도(Depth) 블러를 적용합니다</span>
        </div>
        <div className="font-mono text-[10px] text-emerald-400 font-bold">DEPTH MAP ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] BlurBgOpticBokehViewer
 * - 텍스트: 조리개 F1.4~F2.8 가상 보케(Bokeh) 광학 시뮬레이션
 * - 시각화: 대구경 렌즈 조리개 F/1.4 개방 시 발생하는 몽환적인 원형 빛망울(Bokeh) 시뮬레이션
 */
export const BlurBgOpticBokehViewer: React.FC = () => {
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
            DSLR F/1.4 LARGE APERTURE OPTICS
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          BOKEH DISC: 24 BLADES
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 보케 배경 (블러 처리된 배경) */}
            <img 
              src={BOKEH_BG} 
              alt="Bokeh Background" 
              className="absolute inset-0 w-full h-full object-cover filter blur-[4px] contrast-105"
            />

            {/* 원형 빛망울 보케 파티클 애니메이션 */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-4 left-8 w-6 h-6 rounded-full bg-amber-300/40 blur-[1px] border border-amber-300/60" />
              <div className="absolute top-8 right-12 w-8 h-8 rounded-full bg-rose-300/40 blur-[1px] border border-rose-300/60" />
              <div className="absolute bottom-6 left-16 w-5 h-5 rounded-full bg-cyan-300/40 blur-[1px] border border-cyan-300/60" />
            </div>

            {/* 선명한 주인공 피사체 */}
            <img 
              src={CUTOUT_SUBJECT} 
              alt="Crisp Subject" 
              className="relative z-10 h-full object-contain filter contrast-105"
            />

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-amber-400 text-amber-300 font-mono text-[8px] flex items-center gap-1">
              <Aperture className="w-3 h-3 text-amber-400" />
              <span>APERTURE F/1.4 CIEMATIC BOKEH</span>
            </div>
          </div>

          {/* 광학 보케 메트릭 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">APERTURE</span>
              <span className="font-black text-amber-400">F/1.4 LARGE BLUR</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">BOKEH SHAPE</span>
              <span className="font-black text-white">CIRCULAR DISC</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">PERSPECTIVE</span>
              <span className="font-black text-emerald-400">GRADUAL DEPTH</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Aperture className="w-3.5 h-3.5 text-amber-400" />
          <span>단순 뭉개기가 아닌 야경 불빛이 몽환적인 원형 빛망울(보케)로 맺히는 광학 시뮬레이션</span>
        </div>
        <div className="font-mono text-[10px] text-amber-400 font-bold">F/1.4 BOKEH ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] BlurBgPreviewInteractiveViewer
 * - 텍스트: 블러 강도 조절 시 16ms 이내 무지연 반응
 * - 시각화: 조리개 슬라이더 인터랙션으로 실시간 60fps 배경 심도 조율
 */
export const BlurBgPreviewInteractiveViewer: React.FC = () => {
  const [apertureVal, setApertureVal] = useState<number>(60);

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="alpha" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            REALTIME DEPTH MIXER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          BLUR RADIUS: {(apertureVal / 10).toFixed(1)} PX
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 가변 블러 배경 */}
            <img 
              src={BOKEH_BG} 
              alt="Dynamic Bokeh" 
              className="absolute inset-0 w-full h-full object-cover transition-all duration-150"
              style={{ filter: `blur(${apertureVal / 8}px)` }}
            />

            {/* 피사체는 100% 또렷함 유지 */}
            <img 
              src={CUTOUT_SUBJECT} 
              alt="Crisp Subject" 
              className="relative z-10 h-full object-contain filter drop-shadow-md"
            />

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-rose-400 text-[8px] font-mono text-rose-300">
              SIMULATED APERTURE: F/{(1.4 + (100 - apertureVal) / 25).toFixed(1)}
            </div>
            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-[8px] font-mono text-emerald-300">
              HALO 0% · SEAMLESS BLEND
            </div>
          </div>

          {/* 슬라이더 컨트롤러 */}
          <div className="w-full pt-1 flex items-center gap-3">
            <span className="font-mono text-[9px] text-slate-400 whitespace-nowrap">BOKEH DEPTH</span>
            <input 
              type="range" 
              min={10} 
              max={100} 
              value={apertureVal}
              onChange={(e) => setApertureVal(Number(e.target.value))}
              className="flex-1 accent-rose-500 cursor-pointer"
            />
            <span className="font-mono text-[10px] font-black text-rose-400 w-10 text-right">{apertureVal}%</span>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Sliders className="w-3.5 h-3.5 text-rose-400" />
          <span>렌더링 대기 없이 슬라이더를 움직이는 즉시 60fps로 배경이 부드럽게 흐려짐</span>
        </div>
        <div className="font-mono text-[10px] text-rose-400 font-bold">16ms REALTIME ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] BlurBgInstantExportViewer
 * - 텍스트: 스튜디오 아웃포커스 완성본 이미지 즉시 다운로드
 * - 시각화: 지저분한 배경을 감성으로 바꾼 시네마틱 인생샷 무손실 사출
 */
export const BlurBgInstantExportViewer: React.FC = () => {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2000);
  };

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
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            DSLR PORTRAIT EXPORT READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide flex items-center gap-1.5">
          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
          <span>CINEMATIC PORTRAIT READY</span>
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 완성된 아웃포커스 마스터 사진 */}
            <img 
              src={BOKEH_BG} 
              alt="Bokeh Final BG" 
              className="absolute inset-0 w-full h-full object-cover filter blur-[6px]"
            />
            <img 
              src={CUTOUT_SUBJECT} 
              alt="Sharp Subject" 
              className="relative z-10 h-full object-contain filter contrast-105"
            />

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400/50 flex items-center gap-1 text-[8px] font-mono text-emerald-300">
              <Sparkles className="w-2.5 h-2.5 text-amber-400" />
              <span>DSLR F/1.4 QUALITY · 300 DPI</span>
            </div>
          </div>

          {/* 다운로드 버튼 */}
          <div className="w-full pt-1 flex items-center justify-between gap-2">
            <div className="flex flex-col font-mono text-[9px]">
              <span className="text-slate-400">OUTPUT SPEC</span>
              <span className="font-bold text-white">NATIVE 4K HIGH-RES</span>
            </div>
            <button
              onClick={handleDownload}
              className={`flex-1 py-1.5 px-3 rounded-lg font-mono text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-lg cursor-pointer ${
                downloaded
                  ? 'bg-emerald-500 text-white'
                  : 'bg-gradient-to-r from-amber-500 to-rose-500 text-black hover:brightness-110'
              }`}
            >
              {downloaded ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>DOWNLOAD SAVED!</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span>EXPORT PORTRAIT</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          <span>지저분한 배경을 감성 아웃포커스로 바꾼 스튜디오 아웃포커스 이미지를 안전하게 저장</span>
        </div>
        <div className="font-mono text-[10px] text-amber-400 font-bold">HTTPS · 1H DELETE</div>
      </div>
    </div>
  );
};
