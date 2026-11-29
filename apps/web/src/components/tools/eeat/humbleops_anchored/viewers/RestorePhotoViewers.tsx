// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/RestorePhotoViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR restore-photo
// Injected by: Antigravity Photo Damage Neural Restoration Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Scissors, 
  Layers, 
  Sliders, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  ShieldCheck, 
  SunMedium, 
  Archive
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const SAMPLE_PORTRAIT = '/assets/showcase/portrait_urban_man.jpg';

/**
 * [STEP 01] RestoreDamageDetectViewer
 * - 텍스트: 스크래치·찢김·먼지 고주파 결함 엣지 마스킹
 * - 시각화: 오랜 세월로 생긴 하얀 스크래치 선 14개소 및 접힌 자국 자동 감지 마스킹
 */
export const RestoreDamageDetectViewer: React.FC = () => {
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
            MORPHOLOGICAL DEFECT SCANNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          14 SCRATCHES & CREASES FOUND
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 세피아 황변 빈티지 원본 */}
            <img 
              src={SAMPLE_PORTRAIT} 
              alt="Vintage Damaged" 
              className="w-full h-full object-cover filter sepia(0.6) contrast(0.9)"
            />

            {/* 스크래치 물리 감지선 오버레이 (대각선 흠집 라인들) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-rose-400 stroke-2 opacity-80">
              <line x1="20%" y1="10%" x2="45%" y2="55%" strokeDasharray="3 3" />
              <line x1="60%" y1="20%" x2="80%" y2="85%" strokeDasharray="4 2" />
              <line x1="10%" y1="70%" x2="35%" y2="90%" strokeDasharray="2 2" />
            </svg>

            {/* 스캔 레이저 바 */}
            <motion.div 
              className="absolute inset-0 bg-rose-500/10 border-b-2 border-rose-400 pointer-events-none"
              animate={{ y: ['-100%', '100%'] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
            />

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-rose-400 text-rose-300 font-mono text-[8px] flex items-center gap-1">
              <Scissors className="w-3 h-3 text-rose-400" />
              <span>HIGH-FREQ SCRATCH MASK ACTIVE</span>
            </div>
          </div>

          {/* 결함 스캔 지표 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">SCRATCH COUNT</span>
              <span className="font-black text-rose-400">14 LOCATIONS</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">MOLD DETECTION</span>
              <span className="font-black text-amber-400">ISOLATED</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">SCAN SPEED</span>
              <span className="font-black text-emerald-400">0.02s COMPLETED</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-rose-400 animate-spin" style={{ animationDuration: '3s' }} />
          <span>육안으로 찾기 힘든 미세 스크래치와 접힌 자국을 자동으로 찾아내 타겟 마스킹</span>
        </div>
        <div className="font-mono text-[10px] text-rose-400 font-bold">DAMAGE SCAN ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] RestorePatchInpaintViewer
 * - 텍스트: 주변 정상 텍스처 패치 확산 복원
 * - 시각화: 인접 정상 픽셀 결을 분석하여 스크래치가 있었던 자국을 무봉제(Seamless)로 치유
 */
export const RestorePatchInpaintViewer: React.FC = () => {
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
            NEURAL PATCH DIFFUSION INPAINTING
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          DEFECT RESTORED: 99.4%
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 훼손된 원본 베이스 레이어 */}
            <div className="absolute inset-0 overflow-hidden">
              <img 
                src={SAMPLE_PORTRAIT} 
                alt="Damaged Base" 
                className="w-full h-full object-cover filter sepia(0.6)"
              />
              <svg className="absolute inset-0 w-full h-full stroke-white/80 stroke-2">
                <line x1="25%" y1="15%" x2="50%" y2="60%" />
                <line x1="65%" y1="25%" x2="85%" y2="90%" />
              </svg>
            </div>

            {/* 인페인팅 복원본 레이어 (스플릿 와이프) */}
            <motion.div 
              className="absolute inset-y-0 right-0 overflow-hidden border-l-2 border-emerald-400 shadow-[-5px_0_15px_rgba(52,211,153,0.4)]"
              animate={{ width: ['20%', '85%', '20%'] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img 
                src={SAMPLE_PORTRAIT} 
                alt="Inpainted Clean" 
                className="absolute inset-y-0 right-0 max-w-none h-full object-cover filter sepia(0.2)"
                style={{ width: '334px' }}
              />
              <div className="absolute left-2 top-2 px-1.5 py-0.5 rounded bg-black/80 font-mono text-[8px] text-emerald-300">
                SCRATCHES HEALED
              </div>
            </motion.div>

            <div className="absolute left-2 top-2 px-1.5 py-0.5 rounded bg-black/80 font-mono text-[8px] text-slate-400">
              SCRATCHED RAW
            </div>
          </div>

          {/* 인페인팅 메트릭 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">SEAMLESS BLEND</span>
              <span className="font-black text-emerald-400">0.00 PX VISIBLE</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">FACE SHIELD</span>
              <span className="font-black text-cyan-400">DETAIL PRESERVED</span>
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
          <span>단순 색상 덧칠이 아닌 사진 특유의 종이 결을 유지하며 상처 주변부를 무봉제 복구</span>
        </div>
        <div className="font-mono text-[10px] text-emerald-400 font-bold">PATCH INPAINT ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] RestoreDeYellowingViewer
 * - 텍스트: 인화지 산화 노란색 변색 뉴트럴라이징
 * - 시각화: 수십 년간 산화되어 누렇게 뜬 황변 화이트밸런스 중화 전/후
 */
export const RestoreDeYellowingViewer: React.FC = () => {
  const [deyellowVal, setDeyellowVal] = useState<number>(80);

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
            WHITE-BALANCE DE-YELLOWING ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          OXIDATION PURGED: {deyellowVal}%
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 황변 제거 슬라이더 연동 이미지 */}
            <img 
              src={SAMPLE_PORTRAIT} 
              alt="De-yellowed Preview" 
              className="w-full h-full object-cover transition-all duration-300"
              style={{
                filter: `sepia(${(100 - deyellowVal) / 100 * 0.7}) contrast(${1 + deyellowVal / 500})`
              }}
            />

            <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/85 border border-rose-400 text-[8px] font-mono text-rose-300 flex items-center gap-1">
              <SunMedium className="w-3 h-3 text-amber-400" />
              <span>PAPER YELLOWING: -{deyellowVal}% NEUTRALIZED</span>
            </div>
            <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-[8px] font-mono text-emerald-300">
              PURE WHITE POINT RESTORED
            </div>
          </div>

          {/* 슬라이더 컨트롤러 */}
          <div className="w-full pt-1 flex items-center gap-3">
            <span className="font-mono text-[9px] text-slate-400 whitespace-nowrap">DE-YELLOW</span>
            <input 
              type="range" 
              min={0} 
              max={100} 
              value={deyellowVal}
              onChange={(e) => setDeyellowVal(Number(e.target.value))}
              className="flex-1 accent-rose-500 cursor-pointer"
            />
            <span className="font-mono text-[10px] font-black text-rose-400 w-10 text-right">{deyellowVal}%</span>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <SunMedium className="w-3.5 h-3.5 text-rose-400" />
          <span>본래 흰색이었어야 할 기준점을 탐색하여 수십 년간 누렇게 뜬 때를 말끔히 중화</span>
        </div>
        <div className="font-mono text-[10px] text-rose-400 font-bold">DE-YELLOW ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] RestoreGrainControlViewer
 * - 텍스트: 필름 그레인 정돈 및 마이크로 샤프닝
 * - 시각화: 거친 먼지 노이즈는 걷어내고 피사체 엣지와 클래식 필름 감성 무드 정밀 조율
 */
export const RestoreGrainControlViewer: React.FC = () => {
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
            FILM GRAIN & MICRO-EDGE SHARPENER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          EDGE CRISP: +32% BOOSTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 정돈된 선명본 이미지 */}
            <img 
              src={SAMPLE_PORTRAIT} 
              alt="Clean Grain" 
              className="w-full h-full object-cover filter contrast-110 brightness-105"
            />

            {/* 디노이즈 & 샤프닝 스캔 바 */}
            <motion.div 
              className="absolute inset-y-0 w-8 bg-blue-400/20 border-x border-blue-400 pointer-events-none"
              animate={{ left: ['10%', '80%', '10%'] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            />

            <div className="absolute bottom-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-blue-400 text-blue-300 font-mono text-[8px] flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-blue-400" />
              <span>BILATERAL DENOISE + UNSHARP</span>
            </div>
          </div>

          {/* 그레인 메트릭 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">DUST NOISE</span>
              <span className="font-black text-rose-400">-92% PURGED</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">FILM MOOD</span>
              <span className="font-black text-emerald-400">CLASSIC HELD</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">PROCESSING</span>
              <span className="font-black text-white">0.01s FINISHED</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          <span>배경의 거친 노이즈는 지우고 옷감과 머리카락 윤곽선은 단단히 세워 선명도 확보</span>
        </div>
        <div className="font-mono text-[10px] text-blue-400 font-bold">GRAIN CONTROL ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] RestoreArchiveExportViewer
 * - 텍스트: 디지털 아카이브용 무손실 아카이빙 저장
 * - 시각화: 소중한 가족사진 영구 보존용 무손실 4K 마스터 파일 즉시 사출
 */
export const RestoreArchiveExportViewer: React.FC = () => {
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
            DIGITAL ARCHIVE EXPORT READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide flex items-center gap-1.5">
          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
          <span>PERMANENT ARCHIVE READY</span>
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 완벽 복원된 마스터 사진 */}
            <img 
              src={SAMPLE_PORTRAIT} 
              alt="Archival Master" 
              className="w-full h-full object-cover filter contrast-110"
            />

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400/50 flex items-center gap-1 text-[8px] font-mono text-emerald-300">
              <Archive className="w-3 h-3 text-emerald-400" />
              <span>PERPETUAL PRESERVATION SPEC · 300 DPI</span>
            </div>
          </div>

          {/* 다운로드 버튼 */}
          <div className="w-full pt-1 flex items-center justify-between gap-2">
            <div className="flex flex-col font-mono text-[9px]">
              <span className="text-slate-400">ARCHIVE SPEC</span>
              <span className="font-bold text-white">HIGH-RES TIFF/PNG/JPG</span>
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
                  <span>SAVED TO ARCHIVE!</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span>EXPORT ARCHIVE</span>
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
          <span>소중한 추억을 소장할 수 있도록 고화질로 안전하게 저장</span>
        </div>
        <div className="font-mono text-[10px] text-amber-400 font-bold">HTTPS · 1H DELETE</div>
      </div>
    </div>
  );
};
