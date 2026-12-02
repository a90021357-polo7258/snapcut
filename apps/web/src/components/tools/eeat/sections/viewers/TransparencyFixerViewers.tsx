// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/TransparencyFixerViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR transparency-fixer
// Injected by: Antigravity Alpha-Matte Reconstruction Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Grid, 
  Layers, 
  Scissors, 
  Feather, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  ShieldCheck, 
  Eye, 
  Sparkles
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const SNEAKER_TRANSPARENT = '/assets/showcase/sneaker_product_after.png';

/**
 * [STEP 01] TransparencyGridDetectViewer
 * - 텍스트: 바둑판 체커보드(Checkerboard) 주기성 패턴 탐지
 * - 시각화: 가짜 투명 PNG 뒤에 박혀있는 16px 체커보드 그리드 주파수 및 명암비 프로파일링 탐지
 */
export const TransparencyGridDetectViewer: React.FC = () => {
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
            2D FOURIER CHECKERBOARD SCAN
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          FAKE GRID DETECTED: 16px PERIODICITY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-900 flex items-center justify-center">
            {/* 가짜 체커보드 배경 패턴 (하얗고 회색인 가짜 바둑판 타일) */}
            <div 
              className="absolute inset-0" 
              style={{
                backgroundImage: `
                  linear-gradient(45deg, #cbd5e1 25%, transparent 25%), 
                  linear-gradient(-45deg, #cbd5e1 25%, transparent 25%), 
                  linear-gradient(45deg, transparent 75%, #cbd5e1 75%), 
                  linear-gradient(-45deg, transparent 75%, #cbd5e1 75%)
                `,
                backgroundSize: '16px 16px',
                backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0px',
                backgroundColor: '#ffffff'
              }}
            />

            {/* 피사체 (스니커즈) */}
            <img 
              src={SNEAKER_TRANSPARENT} 
              alt="Fake PNG Sneaker" 
              className="relative z-10 max-h-[105px] object-contain drop-shadow-md"
            />

            {/* 주기성 패턴 감지 스캐닝 레이저 오버레이 */}
            <motion.div 
              className="absolute inset-0 z-20 bg-amber-500/10 pointer-events-none border-y-2 border-amber-400"
              animate={{ y: ['-100%', '100%'] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
            />

            {/* 그리드 락온 브래킷 배지 */}
            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-amber-400/50 flex items-center gap-1.5">
              <Grid className="w-3 h-3 text-amber-400" />
              <span className="font-mono text-[9px] font-bold text-amber-300">#CCCCCC / #FFFFFF TILES FOUND</span>
            </div>
          </div>

          {/* 주파수 스펙트럼 분석 지표 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">TILE SIZE</span>
              <span className="font-black text-amber-400">16 × 16 PX</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">FREQUENCY</span>
              <span className="font-black text-white">0.0625 cycles/px</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">PROBABILITY</span>
              <span className="font-black text-emerald-400">99.9% FAKE</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-amber-400 animate-spin" style={{ animationDuration: '3s' }} />
          <span>공간 주파수 푸리에 분석을 통해 위장된 16px 바둑판 타일 전역 감지</span>
        </div>
        <div className="font-mono text-[10px] text-amber-400 font-bold">0.01s SCAN</div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] TransparencyAlphaMaskViewer
 * - 텍스트: 격자 영역 알파 채널 0(완전 투명)으로 소거
 * - 시각화: 피사체 내부 화이트 픽셀은 100% 보존하고, 배경 바둑판만 알파 0 투명화 실시간 소거
 */
export const TransparencyAlphaMaskViewer: React.FC = () => {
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
            ALPHA 0 ZERO-MASKING KERNEL
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          INNER WHITE PROTECTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 진짜 다크 투명 바둑판 (진짜 32-bit 알파 캔버스) */}
            <div 
              className="absolute inset-0" 
              style={{
                backgroundImage: `
                  linear-gradient(45deg, #1e293b 25%, transparent 25%), 
                  linear-gradient(-45deg, #1e293b 25%, transparent 25%), 
                  linear-gradient(45deg, transparent 75%, #1e293b 75%), 
                  linear-gradient(-45deg, transparent 75%, #1e293b 75%)
                `,
                backgroundSize: '12px 12px',
                backgroundPosition: '0 0, 0 6px, 6px -6px, -6px 0px',
                backgroundColor: '#0f172a'
              }}
            />

            {/* 피사체 (스니커즈) */}
            <img 
              src={SNEAKER_TRANSPARENT} 
              alt="Alpha Masked Sneaker" 
              className="relative z-10 max-h-[105px] object-contain drop-shadow-xl"
            />

            {/* 내부 화이트 보호 락온 마스크 시각화 (신발 끈/솔 락온) */}
            <div className="absolute top-6 left-1/3 z-20 px-2 py-0.5 rounded bg-emerald-950/90 border border-emerald-400 text-emerald-300 font-mono text-[8px] font-bold flex items-center gap-1 shadow-md">
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
              <span>SHOE LACE WHITE SAFEGUARD</span>
            </div>

            {/* 좌우 A/B 스플릿 와이프 효과 */}
            <motion.div 
              className="absolute inset-y-0 left-0 bg-white/5 border-r border-emerald-400/80 z-20 pointer-events-none"
              animate={{ width: ['20%', '90%', '20%'] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="absolute right-1 bottom-1 px-1.5 py-0.5 rounded bg-black/80 text-[7px] font-mono text-emerald-300">
                ALPHA = 0.00
              </div>
            </motion.div>
          </div>

          {/* 알파 채널 히스토그램 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">BG OPACITY</span>
              <span className="font-black text-emerald-400">0.00% (A=0)</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">SUBJECT WHITE</span>
              <span className="font-black text-cyan-400">255/255 HELD</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">MASK RATE</span>
              <span className="font-black text-white">SMOOTH PREVIEW</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-emerald-400" />
          <span>폐곡선 내부 정상 화이트 픽셀은 온전히 보존하고 가짜 체커보드만 완전 투명화</span>
        </div>
        <div className="font-mono text-[10px] text-emerald-400 font-bold">ALPHA KERNEL ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] TransparencyDefringeViewer
 * - 텍스트: 피사체 외곽 화이트/그레이 헤일로(테두리) 클린업
 * - 시각화: 테두리 1~2px에 잔류하는 가짜 격자 번짐 흰색/회색 찌꺼기 디프린지 소거
 */
export const TransparencyDefringeViewer: React.FC = () => {
  const [zoomLevel, setZoomLevel] = useState<'normal' | 'zoom'>('zoom');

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
            1-2PX DEFRINGE & MATTE CLEANUP
          </span>
        </div>
        <button
          onClick={() => setZoomLevel(zoomLevel === 'normal' ? 'zoom' : 'normal')}
          className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide cursor-pointer hover:bg-rose-500/30 transition-colors pointer-events-auto flex items-center gap-1.5"
        >
          <Eye className="w-3 h-3" />
          <span>{zoomLevel === 'zoom' ? '300% EDGE LOPE' : 'FIT VIEW'}</span>
        </button>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 어두운 단색 배경 (헤일로 유무를 확인하기 가장 좋은 다크 백드롭) */}
            <div className="absolute inset-0 bg-[#090d16]" />

            {/* 피사체 (스니커즈 확대 엣지) */}
            <motion.div
              className="relative z-10 w-full h-full flex items-center justify-center"
              animate={{ scale: zoomLevel === 'zoom' ? 1.6 : 1.0 }}
              transition={{ duration: 0.4 }}
            >
              <img 
                src={SNEAKER_TRANSPARENT} 
                alt="Defringed Edge" 
                className="max-h-[110px] object-contain drop-shadow-2xl"
              />
            </motion.div>

            {/* 디프린지 감지 엣지 하이라이트 링 */}
            <div className="absolute top-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-rose-400/50 flex items-center gap-1.5">
              <Scissors className="w-3 h-3 text-rose-400" />
              <span className="font-mono text-[9px] font-bold text-rose-300">HALO FRINGE: 0.00 PX</span>
            </div>

            {/* 서브픽셀 엣지 가이드라인 */}
            <div className="absolute bottom-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-white/20 font-mono text-[8px] text-slate-300">
              ANTI-ALIASING CONTAMINANT REMOVED
            </div>
          </div>

          {/* 디프린지 보정 수치 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">FRINGE BLEED</span>
              <span className="font-black text-rose-400">-1.85 PX PURGED</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">EDGE PURITY</span>
              <span className="font-black text-emerald-400">CLEAN ALPHA</span>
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
          <Scissors className="w-3.5 h-3.5 text-rose-400" />
          <span>어두운 배경에 올려도 티가 나지 않도록 외곽 1~2픽셀 흰색/회색 찌꺼기 박멸</span>
        </div>
        <div className="font-mono text-[10px] text-rose-400 font-bold">DEFRINGE ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] TransparencyEdgeFeatherViewer
 * - 텍스트: 자연스러운 가장자리 알파 그라데이션 복구
 * - 시각화: 칼로 오려낸 듯한 거친 계단 현상을 제거하고 0.8px 서브픽셀 부드러운 에지 페더링 복원
 */
export const TransparencyEdgeFeatherViewer: React.FC = () => {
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
            SUBPIXEL FEATHER INTERPOLATION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          FEATHER RADIUS: 0.85 PX
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-900 flex items-center justify-center">
            {/* 세련된 그라데이션 쇼케이스 배경 (페더링 자연스러움 테스트) */}
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-950 via-slate-900 to-sky-950" />

            {/* 피사체 (스니커즈) */}
            <img 
              src={SNEAKER_TRANSPARENT} 
              alt="Feathered Sneaker" 
              className="relative z-10 max-h-[105px] object-contain drop-shadow-xl"
            />

            {/* 에지 곡률 서브픽셀 가이드 오버레이 */}
            <motion.div 
              className="absolute inset-x-12 inset-y-6 border border-blue-400/40 rounded-full pointer-events-none"
              animate={{ opacity: [0.3, 0.7, 0.3], scale: [0.98, 1.02, 0.98] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-blue-400/50 flex items-center gap-1.5">
              <Feather className="w-3 h-3 text-blue-400" />
              <span className="font-mono text-[9px] font-bold text-blue-300">JAGGED 0% · FEATHERED</span>
            </div>
          </div>

          {/* 에지 곡률 프로파일 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">FEATHER</span>
              <span className="font-black text-blue-400">0.85 PX BLEND</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">AA METHOD</span>
              <span className="font-black text-white">BICUBIC WEIGHT</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">INTEGRATION</span>
              <span className="font-black text-emerald-400">DESIGN TOOL READY</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Feather className="w-3.5 h-3.5 text-blue-400" />
          <span>어떤 디자인 배경이나 PPT 슬라이드에 얹어도 원래 고품질 투명 파일처럼 결합</span>
        </div>
        <div className="font-mono text-[10px] text-blue-400 font-bold">FEATHER ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] TransparencyExportViewer
 * - 텍스트: 32비트 RGBA 진짜 투명 PNG 파일 로컬 저장
 * - 시각화: 바둑판이 박혀있지 않은 진짜 32비트 RGBA 투명 PNG 파일 원클릭 로컬 사출
 */
export const TransparencyExportViewer: React.FC = () => {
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
            32-BIT TRUE PNG EXPORT READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide flex items-center gap-1.5">
          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
          <span>REAL PNG CONFIRMED</span>
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 진짜 투명 체커보드 패턴 (배경이 뚫려있음을 상징) */}
            <div 
              className="absolute inset-0" 
              style={{
                backgroundImage: `
                  linear-gradient(45deg, #1e293b 25%, transparent 25%), 
                  linear-gradient(-45deg, #1e293b 25%, transparent 25%), 
                  linear-gradient(45deg, transparent 75%, #1e293b 75%), 
                  linear-gradient(-45deg, transparent 75%, #1e293b 75%)
                `,
                backgroundSize: '12px 12px',
                backgroundPosition: '0 0, 0 6px, 6px -6px, -6px 0px',
                backgroundColor: '#0f172a'
              }}
            />

            {/* 최종 완성된 진짜 투명 스니커즈 */}
            <img 
              src={SNEAKER_TRANSPARENT} 
              alt="Clean True PNG" 
              className="relative z-10 max-h-[105px] object-contain drop-shadow-2xl"
            />

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400/50 flex items-center gap-1 text-[8px] font-mono text-emerald-300">
              <Sparkles className="w-2.5 h-2.5 text-amber-400" />
              <span>32-BIT RGBA · HIGH-RES</span>
            </div>
          </div>

          {/* 다운로드 트리거 버튼 */}
          <div className="w-full pt-1 flex items-center justify-between gap-2">
            <div className="flex flex-col font-mono text-[9px]">
              <span className="text-slate-400">FILE TYPE</span>
              <span className="font-bold text-white">PNG (RGBA 32-BIT)</span>
            </div>
            <button
              onClick={handleDownload}
              className={`flex-1 py-1.5 px-3 rounded-lg font-mono text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-lg cursor-pointer ${
                downloaded
                  ? 'bg-emerald-500 text-white'
                  : 'bg-gradient-to-r from-amber-500 to-orange-500 text-black hover:brightness-110'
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
                  <span>EXPORT TRUE PNG</span>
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
          <span>HTTPS 암호화 전송으로 32비트 투명 PNG를 출력하며 약 1시간 후 자동 삭제됩니다</span>
        </div>
        <div className="font-mono text-[10px] text-amber-400 font-bold">HTTPS · 1H DELETE</div>
      </div>
    </div>
  );
};
