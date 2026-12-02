// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/ContentAwareResizeViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR content-aware-resize
// Injected by: Antigravity Seam Carving Vision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Activity, 
  GitCommit, 
  Minimize2, 
  Sliders, 
  Download, 
  CheckCircle2, 
  Zap, 
  ShieldCheck, 
  Maximize2,
  Crop,
  Layers
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const WIDE_SAMPLE = '/assets/showcase/portrait_wide_before.jpg';

/**
 * [STEP 01] ContentAwareEnergyMapViewer
 * - 텍스트: 소벨(Sobel) 그래디언트 에너지 맵 산출
 * - 시각화: 피사체(인물/오브젝트)는 붉은색 고에너지로 철벽 보호 락온하고, 평탄한 배경은 푸른색 저에너지로 분석
 */
export const ContentAwareEnergyMapViewer: React.FC = () => {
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
            SOBEL GRADIENT ENERGY DENSITY MAP
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          HIGH ENERGY PROTECTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 원본 사진 */}
            <img 
              src={WIDE_SAMPLE} 
              alt="Raw Landscape" 
              className="w-full h-full object-cover filter contrast-110"
            />

            {/* 소벨 에너지 맵 히트맵 오버레이 (가운데 피사체는 붉은색 보호, 좌우 배경은 푸른색) */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/50 via-rose-500/60 to-blue-600/50 mix-blend-color-dodge pointer-events-none" />

            {/* 피사체 중심 보호 가이드라인 */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-black/85 border border-rose-400 text-rose-300 font-mono text-[8px] font-bold flex items-center gap-1 z-20">
              <ShieldCheck className="w-3 h-3 text-rose-400" />
              <span>SUBJECT REGION · ENERGY = ∞ (LOCKED)</span>
            </div>

            {/* 에너지 스캔 펄스 애니메이션 */}
            <motion.div 
              className="absolute inset-0 border-x-2 border-rose-500/60 pointer-events-none"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>

          {/* 에너지 맵 메트릭 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">SUBJECT ENERGY</span>
              <span className="font-black text-rose-400">MAX (PROTECTED)</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">BG ENERGY</span>
              <span className="font-black text-blue-400">MIN (CARVABLE)</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">COMPUTE SPEED</span>
              <span className="font-black text-emerald-400">0.02s SOBEL</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-rose-400" />
          <span>인물의 얼굴 및 주요 제품 윤곽선 에너지를 무한대로 고정하여 1픽셀도 손상 방지</span>
        </div>
        <div className="font-mono text-[10px] text-rose-400 font-bold">SOBEL 2D ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] ContentAwareSeamPathViewer
 * - 텍스트: 동적 계획법(Dynamic Programming) 최소 에너지 심 탐색
 * - 시각화: 상단에서 하단으로 이어지는 1픽셀 지그재그 네온 최소 에너지 심(Seam) 궤적 실시간 탐색
 */
export const ContentAwareSeamPathViewer: React.FC = () => {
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
            DYNAMIC PROGRAMMING SEAM PATH TRACER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          OPTIMAL SEAM FOUND: COST 0.04
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 원본 사진 */}
            <img 
              src={WIDE_SAMPLE} 
              alt="Seam Tracing" 
              className="w-full h-full object-cover filter brightness-90"
            />

            {/* 배경 좌측을 가로지르는 최소 에너지 수직 심 (지그재그 선 시각화) */}
            <motion.div 
              className="absolute top-0 bottom-0 left-[22%] w-0.5 bg-emerald-400 shadow-[0_0_8px_#34d399]"
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            />

            {/* 배경 우측을 가로지르는 최소 에너지 수직 심 */}
            <motion.div 
              className="absolute top-0 bottom-0 right-[20%] w-0.5 bg-emerald-400 shadow-[0_0_8px_#34d399]"
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 1.2, delay: 0.3, repeat: Infinity }}
            />

            {/* 활성 심 경로 표식 */}
            <div className="absolute bottom-2 left-3 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px] font-bold flex items-center gap-1">
              <GitCommit className="w-3 h-3 text-emerald-400" />
              <span>SEAM #1: X=22% (COST=0.04)</span>
            </div>
            <div className="absolute bottom-2 right-3 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px] font-bold flex items-center gap-1">
              <GitCommit className="w-3 h-3 text-emerald-400" />
              <span>SEAM #2: X=80% (COST=0.06)</span>
            </div>
          </div>

          {/* 누적 에너지 테이블 분석 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">DP MATRIX</span>
              <span className="font-black text-white">1920 × 1080 CELLS</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">BACKTRACK</span>
              <span className="font-black text-emerald-400">SMOOTH 1PX TRAIL</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">PATH COUNT</span>
              <span className="font-black text-cyan-400">SMOOTH PREVIEW</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <GitCommit className="w-3.5 h-3.5 text-emerald-400" />
          <span>동적 계획법으로 평탄한 배경 영역을 관통하는 최적 1픽셀 지그재그 경로 탐색</span>
        </div>
        <div className="font-mono text-[10px] text-emerald-400 font-bold">DP SEARCH ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] ContentAwareCarvingViewer
 * - 텍스트: 비중요 배경 심(Seam) 순차적 제거 및 융합
 * - 시각화: 인터랙티브 슬라이더로 너비 축소 시 피사체 크기 100% 보존되며 배경 폭만 스마트 단축
 */
export const ContentAwareCarvingViewer: React.FC = () => {
  const [carveRatio, setCarveRatio] = useState<number>(75);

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
            SEAM CARVING ITERATIVE REDUCTION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          WIDTH: {carveRatio}% (ASPECT SQUEEZE 0%)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 가변 캔버스 컨테이너 (슬라이더에 따라 너비 축소) */}
            <motion.div 
              className="relative h-full overflow-hidden border border-rose-400/40 rounded flex items-center justify-center"
              style={{ width: `${carveRatio}%` }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            >
              {/* 피사체는 1:1 원래 스케일을 그대로 유지 */}
              <img 
                src={WIDE_SAMPLE} 
                alt="Carved Preview" 
                className="h-full max-w-none object-cover"
                style={{ width: '360px' }} // 원본 너비 고정하여 피사체 찌그러짐 0%
              />

              {/* 피사체 보존 인증 배지 */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px] font-bold z-20 whitespace-nowrap">
                ✓ SUBJECT SCALE 1:1 HELD
              </div>
            </motion.div>
          </div>

          {/* 슬라이더 컨트롤러 */}
          <div className="w-full pt-1 flex items-center gap-3">
            <span className="font-mono text-[9px] text-slate-400 whitespace-nowrap">WIDTH CARVE</span>
            <input 
              type="range" 
              min={50} 
              max={100} 
              value={carveRatio}
              onChange={(e) => setCarveRatio(Number(e.target.value))}
              className="flex-1 accent-rose-500 cursor-pointer"
            />
            <span className="font-mono text-[10px] font-black text-rose-400 w-10 text-right">{carveRatio}%</span>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Minimize2 className="w-3.5 h-3.5 text-rose-400" />
          <span>신체 비율과 제품 외형은 전혀 찌그러지지 않고 주변 배경만 마술처럼 압축</span>
        </div>
        <div className="font-mono text-[10px] text-rose-400 font-bold">0.04s CARVING ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] ContentAwareBlendingViewer
 * - 텍스트: 경계선 블렌딩 및 픽셀 텍스처 무결성 보정
 * - 시각화: 심이 제거된 접합부의 단차를 서브픽셀 텍스처 보간하여 매끄럽게 융합
 */
export const ContentAwareBlendingViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SEAM BLENDING & TEXTURE INTERPOLATION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          JAGGED ARTIFACT: 0.00%
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 융합된 결과물 */}
            <img 
              src={WIDE_SAMPLE} 
              alt="Seam Blended" 
              className="w-[270px] h-full object-cover filter contrast-105"
            />

            {/* 접합선 융합 부드러움 스캐닝 바 */}
            <motion.div 
              className="absolute inset-y-0 w-8 bg-blue-400/20 border-x border-blue-400 pointer-events-none"
              animate={{ left: ['20%', '80%', '20%'] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            />

            <div className="absolute top-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-blue-400/50 flex items-center gap-1.5">
              <Layers className="w-3 h-3 text-blue-400" />
              <span className="font-mono text-[9px] font-bold text-blue-300">SUBPIXEL ANTI-ALIASING</span>
            </div>
          </div>

          {/* 텍스처 보간 지표 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">DISCONTINUITY</span>
              <span className="font-black text-emerald-400">0.00 PX (SEAMLESS)</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">HORIZON LOCK</span>
              <span className="font-black text-cyan-400">PARALLEL ENGINE</span>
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
          <Layers className="w-3.5 h-3.5 text-blue-400" />
          <span>도려낸 양옆 픽셀의 색조를 서브픽셀 단위로 블렌딩하여 제거 흔적 완전 소거</span>
        </div>
        <div className="font-mono text-[10px] text-blue-400 font-bold">BLENDING ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] ContentAwareExportViewer
 * - 텍스트: SNS 숏폼/피드 맞춤 규격 무손실 저장
 * - 시각화: 인스타 릴스(9:16), 피드(1:1, 4:5), 썸네일(16:9) 프리셋 선택 및 즉시 다운로드
 */
export const ContentAwareExportViewer: React.FC = () => {
  const [targetPreset, setTargetPreset] = useState<'9:16' | '1:1' | '4:5'>('9:16');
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
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SNS RATIO EXPORT ENGINE
          </span>
        </div>
        <div className="flex items-center gap-1">
          {(['9:16', '1:1', '4:5'] as const).map((preset) => (
            <button
              key={preset}
              onClick={() => setTargetPreset(preset)}
              className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold transition-all cursor-pointer ${
                targetPreset === preset
                  ? 'bg-amber-500 text-black shadow-md'
                  : 'bg-black/60 text-slate-400 hover:text-white border border-white/10'
              }`}
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 선택된 비율 컨테이너 */}
            <motion.div 
              className={`h-full overflow-hidden border border-amber-400/50 rounded flex items-center justify-center shadow-2xl ${
                targetPreset === '9:16' ? 'w-[70px]' : targetPreset === '1:1' ? 'w-[125px]' : 'w-[100px]'
              }`}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
            >
              <img 
                src={WIDE_SAMPLE} 
                alt="SNS Optimized" 
                className="h-full max-w-none object-cover"
                style={{ width: '250px' }}
              />
            </motion.div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-amber-400 text-[8px] font-mono text-amber-300">
              TARGET: {targetPreset} REELS/FEED
            </div>
          </div>

          {/* 다운로드 버튼 */}
          <div className="w-full pt-1 flex items-center justify-between gap-2">
            <div className="flex flex-col font-mono text-[9px]">
              <span className="text-slate-400">OUTPUT SPEC</span>
              <span className="font-bold text-white">{targetPreset} · HIGH-RES JPG/PNG</span>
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
                  <span>DOWNLOAD {targetPreset}</span>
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
          <span>인물이 잘리거나 찌그러지지 않은 완성도 높은 결과물을 빠르게 저장</span>
        </div>
        <div className="font-mono text-[10px] text-amber-400 font-bold">HIGH QUALITY</div>
      </div>
    </div>
  );
};
