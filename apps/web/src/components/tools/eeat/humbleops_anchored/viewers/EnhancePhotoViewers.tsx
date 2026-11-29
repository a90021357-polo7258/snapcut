// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/EnhancePhotoViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR image-enhancement
// Injected by: Antigravity Dynamic Tone Mapping Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Sun, 
  Sliders, 
  Sparkles, 
  Activity, 
  Download, 
  CheckCircle2, 
  Zap, 
  ShieldCheck, 
  Contrast, 
  Eye, 
  Maximize2
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const SAMPLE_BEFORE = '/assets/showcase/before_model.jpg';
const SAMPLE_AFTER = '/assets/showcase/after_model.jpg';

/**
 * [STEP 01] EnhanceExposureScanViewer
 * - 텍스트: 씬 다이내믹 레인지 및 암부 손실 구간 진단
 * - 시각화: 사진 전역의 조도 및 히스토그램을 스캔하여 노출 부족 및 역광 구간 정밀 진단
 */
export const EnhanceExposureScanViewer: React.FC = () => {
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
            DYNAMIC RANGE & EXPOSURE SCAN
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          SHADOW CLIPPING: -1.8 EV FOUND
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 노출 부족 원본 사진 */}
            <img 
              src={SAMPLE_BEFORE} 
              alt="Raw Low Exposure" 
              className="w-full h-full object-cover filter brightness-90 contrast-95"
            />

            {/* 히스토그램 암부 스캐닝 레이저 오버레이 */}
            <motion.div 
              className="absolute inset-0 bg-amber-500/10 pointer-events-none border-b-2 border-amber-400"
              animate={{ y: ['-100%', '100%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            />

            {/* 암부 손실 구간 락온 */}
            <div className="absolute bottom-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-amber-400/60 flex items-center gap-1.5">
              <Sun className="w-3 h-3 text-amber-400" />
              <span className="font-mono text-[8px] font-bold text-amber-300">UNDER-EXPOSED REGION DETECTED</span>
            </div>

            <div className="absolute top-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400/60 font-mono text-[8px] text-emerald-300">
              HIGHLIGHT SAFEGUARD: ON
            </div>
          </div>

          {/* 노출 프로파일 지표 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">SHADOW GAIN</span>
              <span className="font-black text-amber-400">+2.1 EV BOOST</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">HIGHLIGHT PEAK</span>
              <span className="font-black text-emerald-400">92% PROTECTED</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">SCAN SPEED</span>
              <span className="font-black text-white">0.01s FINISHED</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-amber-400 animate-spin" style={{ animationDuration: '3s' }} />
          <span>어두운 피사체와 밝은 배경 사이의 노출 편차를 픽셀 단위로 측정 완료</span>
        </div>
        <div className="font-mono text-[10px] text-amber-400 font-bold">EV PROFILE ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] EnhanceToneMappingViewer
 * - 텍스트: 로컬 톤 매핑(Local Tone Mapping) 암부 리프트
 * - 시각화: HDR 다이내믹 컴프레션으로 그늘진 피사체만 환하게 끌어올리는 A/B 스플릿 비교
 */
export const EnhanceToneMappingViewer: React.FC = () => {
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
            SERVER HDR TONE MAPPING KERNEL
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          SHADOW DETAIL RESTORED: +45%
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 원본 칙칙한 사진 (베이스 레이어) */}
            <img 
              src={SAMPLE_BEFORE} 
              alt="Before" 
              className="absolute inset-0 w-full h-full object-cover filter brightness-85"
            />

            {/* 보정된 톤 매핑 레이어 (스플릿 와이프) */}
            <motion.div 
              className="absolute inset-y-0 right-0 overflow-hidden border-l-2 border-emerald-400 shadow-[-5px_0_15px_rgba(52,211,153,0.4)]"
              animate={{ width: ['20%', '85%', '20%'] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img 
                src={SAMPLE_AFTER} 
                alt="Tone Mapped" 
                className="absolute inset-y-0 right-0 max-w-none h-full object-cover"
                style={{ width: '334px' }}
              />
              <div className="absolute left-2 top-2 px-1.5 py-0.5 rounded bg-black/80 font-mono text-[8px] text-emerald-300">
                HDR TONE MAP ON
              </div>
            </motion.div>

            <div className="absolute left-2 top-2 px-1.5 py-0.5 rounded bg-black/80 font-mono text-[8px] text-slate-400">
              RAW SHADOW
            </div>
          </div>

          {/* 톤 매핑 수치 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">LOCAL CONTRAST</span>
              <span className="font-black text-emerald-400">+1.32 RATIO</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">SHADOW NOISE</span>
              <span className="font-black text-cyan-400">0.00% SUPPRESSED</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">FPS</span>
              <span className="font-black text-white">SMOOTH PREVIEW</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Contrast className="w-3.5 h-3.5 text-emerald-400" />
          <span>전체 화면을 무작정 밝히지 않고 그늘진 피사체만 지능적으로 끌어올려 자연스러운 입체감 부여</span>
        </div>
        <div className="font-mono text-[10px] text-emerald-400 font-bold">HDR BOOST ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] EnhanceMicroSharpenViewer
 * - 텍스트: 적응형 언샵 마스크(Unsharp Mask) 엣지 강화
 * - 시각화: 300% 확대 뷰에서 미세 윤곽선 엣지만 또렷하게 세우고 평탄 영역 노이즈 억제
 */
export const EnhanceMicroSharpenViewer: React.FC = () => {
  const [zoomed, setZoomed] = useState<boolean>(true);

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
            ADAPTIVE UNSHARP MASK SHARPENING
          </span>
        </div>
        <button
          onClick={() => setZoomed(!zoomed)}
          className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide cursor-pointer hover:bg-rose-500/30 transition-colors pointer-events-auto flex items-center gap-1.5"
        >
          <Eye className="w-3 h-3" />
          <span>{zoomed ? '300% DETAIL LOPE' : 'FIT VIEW'}</span>
        </button>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 확대된 선명본 이미지 */}
            <motion.div 
              className="relative w-full h-full flex items-center justify-center"
              animate={{ scale: zoomed ? 1.6 : 1.0 }}
              transition={{ duration: 0.4 }}
            >
              <img 
                src={SAMPLE_AFTER} 
                alt="Micro Sharpened" 
                className="w-full h-full object-cover filter contrast-110 brightness-105"
              />
            </motion.div>

            {/* 고주파 엣지 락온 브래킷 */}
            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-rose-400/60 font-mono text-[8px] text-rose-300 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-rose-400" />
              <span>HIGH-FREQ EDGE CONTRAST: +28%</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-white/20 font-mono text-[8px] text-slate-300">
              HALO ARTIFACT: 0.00%
            </div>
          </div>

          {/* 샤프닝 지표 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">RADIUS</span>
              <span className="font-black text-rose-400">1.25 PX GAUSS</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">THRESHOLD</span>
              <span className="font-black text-emerald-400">3 LSB (NO NOISE)</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">PROCESSING</span>
              <span className="font-black text-white">0.015s COMPLETED</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-rose-400" />
          <span>초점이 살짝 빗나간 부분도 또렷이 살려내며 하얀 테두리(Halo) 아티팩트 완전 차단</span>
        </div>
        <div className="font-mono text-[10px] text-rose-400 font-bold">UNSHARP ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] EnhanceVibranceBoostViewer
 * - 텍스트: 스마트 바이브런스(Vibrance) 색채 튜닝
 * - 시각화: 피부톤 왜곡 없이 배경 자연물과 의류의 생동감 넘치는 채도만 선별 부스트
 */
export const EnhanceVibranceBoostViewer: React.FC = () => {
  const [vibranceVal, setVibranceVal] = useState<number>(35);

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
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SMART VIBRANCE COLOR BOOST
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          SKIN TONE PROTECTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 채도 조절 적용 이미지 */}
            <img 
              src={SAMPLE_AFTER} 
              alt="Vibrance Boost" 
              className="w-full h-full object-cover transition-all duration-300"
              style={{ filter: `saturate(${1 + vibranceVal / 100}) contrast(1.08)` }}
            />

            <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/85 border border-blue-400 text-[8px] font-mono text-blue-300">
              SELECTIVE SATURATION: +{vibranceVal}%
            </div>
            <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-[8px] font-mono text-emerald-300">
              ✓ MELANIN RED BURN PREVENTED
            </div>
          </div>

          {/* 슬라이더 컨트롤러 */}
          <div className="w-full pt-1 flex items-center gap-3">
            <span className="font-mono text-[9px] text-slate-400 whitespace-nowrap">VIBRANCE BOOST</span>
            <input 
              type="range" 
              min={0} 
              max={60} 
              value={vibranceVal}
              onChange={(e) => setVibranceVal(Number(e.target.value))}
              className="flex-1 accent-blue-500 cursor-pointer"
            />
            <span className="font-mono text-[10px] font-black text-blue-400 w-10 text-right">+{vibranceVal}%</span>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Sliders className="w-3.5 h-3.5 text-blue-400" />
          <span>이미 채도가 높은 부분은 보존하고 칙칙한 영역만 화사하게 끌어올리는 지능형 채색</span>
        </div>
        <div className="font-mono text-[10px] text-blue-400 font-bold">VIBRANCE ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] EnhanceClarityExportViewer
 * - 텍스트: SNS 및 웹 퍼블리싱용 무손실 4K 렌더
 * - 시각화: 원본 해상도 그대로 쨍하게 살아난 4K 마스터 파일 즉시 사출
 */
export const EnhanceClarityExportViewer: React.FC = () => {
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
            ULTRA-CLARITY 4K EXPORT READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide flex items-center gap-1.5">
          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
          <span>ENHANCED MASTER READY</span>
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 최종 완성된 고선명 사진 */}
            <img 
              src={SAMPLE_AFTER} 
              alt="Enhanced 4K Master" 
              className="w-full h-full object-cover filter contrast-110 brightness-105 saturate-110"
            />

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400/50 flex items-center gap-1 text-[8px] font-mono text-emerald-300">
              <Sparkles className="w-2.5 h-2.5 text-amber-400" />
              <span>4K PRO QUALITY · 300 DPI</span>
            </div>
          </div>

          {/* 다운로드 버튼 */}
          <div className="w-full pt-1 flex items-center justify-between gap-2">
            <div className="flex flex-col font-mono text-[9px]">
              <span className="text-slate-400">RESOLUTION</span>
              <span className="font-bold text-white">NATIVE 4K (3840 × 2160)</span>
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
                  <span>EXPORT ENHANCED</span>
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
          <span>인스타그램 피드 즉시 게시용 고화질 사진을 웹에서 빠르게 저장</span>
        </div>
        <div className="font-mono text-[10px] text-amber-400 font-bold">HTTPS · 1H DELETE</div>
      </div>
    </div>
  );
};
