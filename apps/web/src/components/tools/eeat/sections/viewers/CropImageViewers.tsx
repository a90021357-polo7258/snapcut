// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/CropImageViewers.tsx]
// ⚠️ FROZEN LAYOUT BLOCK: VISUAL DEMO FOR crop-image
// Injected by: Antigravity Image Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Crop, 
  Maximize2, 
  Grid3X3, 
  Compass, 
  Layers, 
  Download, 
  ShieldCheck, 
  Sparkles,
  Lock,
  Smartphone,
  Monitor,
  CheckCircle2
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

/**
 * [STEP 01] CropRatioSnapViewer
 * - 텍스트: 비율 프리셋(1:1, 4:3, 16:9 등) 및 사용자 지정 비율(W:H), 가로·세로 반전 지원
 * - 시각화: 중앙 고화질 사진 위 뷰파인더 크롭 박스와 3대 플랫폼 프리셋 칩 연동 및 1:1 정방형 락온
 */
export const CropRatioSnapViewer: React.FC = () => {
  const [activePreset, setActivePreset] = useState<'1:1' | '9:16' | '16:9'>('1:1');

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
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            RATIO SNAP ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/40 font-mono text-[10px] font-black tracking-wide">
          ASPECT LOCK: {activePreset} ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/60 shadow-2xl">
          {/* 기저 원본 사진 */}
          <img 
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80" 
            alt="Source Portrait" 
            className="w-full h-full object-cover opacity-45"
          />

          {/* 플랫폼 프리셋 선택 칩 바 */}
          <div className="absolute top-2 inset-x-2 flex items-center justify-center gap-1.5 z-20">
            {(['1:1', '9:16', '16:9'] as const).map((ratio) => (
              <span 
                key={ratio}
                className={`px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold transition-all shadow-md ${
                  activePreset === ratio 
                    ? 'bg-orange-500 text-white shadow-orange-500/30' 
                    : 'bg-black/70 text-zinc-400 border border-white/10'
                }`}
              >
                {ratio === '1:1' ? '1:1 인스타·스토어' : ratio === '9:16' ? '9:16 릴스·쇼츠' : '16:9 유튜브'}
              </span>
            ))}
          </div>

          {/* 중앙 1:1 정방형 활성 크롭 박스 */}
          <motion.div 
            animate={{ scale: [0.98, 1, 0.98] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            className="absolute inset-y-5 left-1/2 -translate-x-1/2 aspect-square border-2 border-orange-500 bg-orange-500/10 shadow-[0_0_20px_rgba(249,115,22,0.35)] rounded-lg flex flex-col justify-between p-2"
          >
            {/* 4방위 정밀 락온 코너 핸들 */}
            <div className="flex justify-between">
              <span className="w-2.5 h-2.5 border-t-2 border-l-2 border-white" />
              <span className="w-2.5 h-2.5 border-t-2 border-r-2 border-white" />
            </div>

            {/* 중앙 수치 뱃지 */}
            <div className="self-center px-2 py-0.5 rounded bg-black/85 border border-orange-400/50 text-orange-400 font-mono text-[9px] font-black tracking-wider">
              1080 × 1080 (1:1)
            </div>

            <div className="flex justify-between">
              <span className="w-2.5 h-2.5 border-b-2 border-l-2 border-white" />
              <span className="w-2.5 h-2.5 border-b-2 border-r-2 border-white" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* 하단 인터랙티브 드로어 */}
      <div className="absolute inset-x-3.5 bottom-3.5 z-30 pointer-events-none">
        <div className="w-full rounded-xl bg-black/90 backdrop-blur-xl border border-white/15 p-2.5 px-3.5 flex items-center justify-between shadow-2xl">
          <div className="flex items-center gap-2.5">
            <span className="px-1.5 py-0.5 rounded bg-orange-500/20 text-orange-400 border border-orange-500/40 text-[9px] font-mono font-bold">
              RATIO SNAP
            </span>
            <span className="text-xs font-semibold text-white">플랫폼 규격 원클릭 락</span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-400 font-bold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            ASPECT RATIO LOCK
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] CropRuleOfThirdsViewer
 * - 텍스트: 클릭율을 극대화하는 시각적 앵커링 삼분할 황금 구도 가이드 / 황금분할 3x3 인터랙티브 격자 & 스마트 중앙점 스냅
 * - 시각화: 3x3 삼분할 그리드와 4개 교차점(Power Points) 펄스 앵커 및 모델 피벗 락온
 */
export const CropRuleOfThirdsViewer: React.FC = () => {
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
            RULE OF THIRDS 3×3
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          GOLDEN PIVOT SNAP ✓
        </div>
      </div>

      {/* 중앙 3x3 황금분할 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[210px] rounded-xl overflow-hidden border border-cyan-500/30 bg-black/70 shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80" 
            alt="Rule of thirds model" 
            className="w-full h-full object-cover opacity-60"
          />

          {/* 3x3 삼분할 그리드 라인 */}
          <div className="absolute inset-0 pointer-events-none">
            {/* 수직선 2개 */}
            <div className="absolute left-1/3 top-0 bottom-0 w-[1px] bg-cyan-400/60 shadow-[0_0_8px_#22d3ee]" />
            <div className="absolute left-2/3 top-0 bottom-0 w-[1px] bg-cyan-400/60 shadow-[0_0_8px_#22d3ee]" />
            {/* 수평선 2개 */}
            <div className="absolute top-1/3 inset-x-0 h-[1px] bg-cyan-400/60 shadow-[0_0_8px_#22d3ee]" />
            <div className="absolute top-2/3 inset-x-0 h-[1px] bg-cyan-400/60 shadow-[0_0_8px_#22d3ee]" />
          </div>

          {/* 4대 황금 교차점 (Power Points) 펄스 마커 */}
          {[
            { top: '33.3%', left: '33.3%' },
            { top: '33.3%', left: '66.6%' },
            { top: '66.6%', left: '33.3%' },
            { top: '66.6%', left: '66.6%' },
          ].map((pos, idx) => (
            <div 
              key={idx}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none"
              style={{ top: pos.top, left: pos.left }}
            >
              <span className="w-4 h-4 rounded-full border border-cyan-400 animate-ping opacity-75" />
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
            </div>
          ))}

          {/* 인물 시선 락온 뱃지 */}
          <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-black/80 border border-cyan-400/40 text-cyan-300 font-mono text-[9px] font-bold">
            FOCUS ANCHOR: EYE-LEVEL
          </div>
        </div>
      </div>

      {/* 하단 인터랙티브 드로어 */}
      <div className="absolute inset-x-3.5 bottom-3.5 z-30 pointer-events-none">
        <div className="w-full rounded-xl bg-black/90 backdrop-blur-xl border border-white/15 p-2.5 px-3.5 flex items-center justify-between shadow-2xl">
          <div className="flex items-center gap-2.5">
            <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-[9px] font-mono font-bold">
              GRID OVERLAY
            </span>
            <span className="text-xs font-semibold text-white">황금분할 시선 교차점 앵커링</span>
          </div>
          <span className="font-mono text-[10px] text-cyan-400 font-bold">CTR +42% BOOST</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] CropStraightenViewer
 * - 텍스트: X·Y 시작 좌표 및 너비·높이(W·H) 픽셀 수치 직접 입력 지원
 * - 시각화: 자이로 아날로그 수평계와 실시간 0.0° 지평선 레벨 라인 및 슬라이더 틱
 */
export const CropStraightenViewer: React.FC = () => {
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
            GYRO HORIZON SENSOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          HORIZON: 0.0° LEVEL ✓
        </div>
      </div>

      {/* 중앙 자이로 수평 정렬 뷰포트 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[210px] rounded-xl overflow-hidden border border-emerald-500/30 bg-black/70 shadow-2xl flex flex-col justify-between p-3">
          {/* 기울어진 풍경 시뮬레이션 */}
          <div className="relative h-28 rounded-lg overflow-hidden border border-white/10 flex items-center justify-center">
            <img 
              src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80" 
              alt="Landscape" 
              className="w-full h-full object-cover opacity-50"
            />
            {/* 0.0° 레이저 수평선 */}
            <div className="absolute inset-x-0 h-0.5 bg-emerald-400 shadow-[0_0_10px_#34d399]" />
            {/* 중앙 크로스헤어 */}
            <div className="absolute w-8 h-8 rounded-full border border-emerald-400/60 flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            </div>
          </div>

          {/* 하단 0.1도 정밀 슬라이더 틱 */}
          <div className="space-y-1.5 font-mono">
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-zinc-400 flex items-center gap-1">
                <Compass className="w-3 h-3 text-emerald-400" />
                AUTO TILT CORRECTION
              </span>
              <span className="text-emerald-400 font-extrabold">0.0° (CORRECTED -2.4°)</span>
            </div>
            {/* 눈금자 게이지 */}
            <div className="h-2 rounded-full bg-white/10 relative overflow-hidden flex items-center justify-center">
              <div className="w-1.5 h-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            </div>
          </div>
        </div>
      </div>

      {/* 하단 인터랙티브 드로어 */}
      <div className="absolute inset-x-3.5 bottom-3.5 z-30 pointer-events-none">
        <div className="w-full rounded-xl bg-black/90 backdrop-blur-xl border border-white/15 p-2.5 px-3.5 flex items-center justify-between shadow-2xl">
          <div className="flex items-center gap-2.5">
            <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[9px] font-mono font-bold">
              STRAIGHTEN
            </span>
            <span className="text-xs font-semibold text-white">0.1도 단위 자이로 수평 보정</span>
          </div>
          <span className="font-mono text-[10px] text-emerald-400 font-bold">LIVE CROP PREVIEW</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] CropLosslessCutViewer
 * - 텍스트: 서버 Sharp 엔진 영역 추출 및 다중 이미지 일괄 자르기
 * - 시각화: 2.5X 마이크로 루페로 원본 텍스처 1:1 보존 증명 & 다이렉트 슬라이스 버퍼
 */
export const CropLosslessCutViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            NON-DESTRUCTIVE SLICE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/40 font-mono text-[10px] font-black tracking-wide">
          SHARP SERVER EXTRACT
        </div>
      </div>

      {/* 중앙 영역 추출 예시 뷰포트 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[210px] rounded-xl overflow-hidden border border-violet-500/30 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono border-b border-white/10 pb-2">
            <span className="text-zinc-400 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-violet-400" />
              DIRECT MEMORY BUFFER
            </span>
            <span className="text-violet-400 font-bold">PIXEL COORDINATE CROP</span>
          </div>

          {/* 중앙 마이크로 2.5X 인스펙터 */}
          <div className="relative h-24 rounded-lg bg-[#0e121a] border border-white/10 overflow-hidden flex items-center justify-center">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80" 
              alt="Texture Preview" 
              className="w-full h-full object-cover scale-150 opacity-70"
            />
            {/* 2.5X 루페 링 */}
            <div className="absolute w-20 h-20 rounded-full border-2 border-violet-400 shadow-[0_0_15px_rgba(167,139,250,0.5)] flex items-center justify-center">
              <span className="px-1.5 py-0.5 rounded bg-black/85 text-violet-300 font-mono text-[9px] font-black">
                2.5X PIXEL
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-300 bg-white/5 px-2.5 py-1 rounded">
            <span>BITSTREAM PASS-THROUGH</span>
            <span className="text-emerald-400 font-bold">EXACT REGION EXTRACT</span>
          </div>
        </div>
      </div>

      {/* 하단 인터랙티브 드로어 */}
      <div className="absolute inset-x-3.5 bottom-3.5 z-30 pointer-events-none">
        <div className="w-full rounded-xl bg-black/90 backdrop-blur-xl border border-white/15 p-2.5 px-3.5 flex items-center justify-between shadow-2xl">
          <div className="flex items-center gap-2.5">
            <span className="px-1.5 py-0.5 rounded bg-violet-500/20 text-violet-300 border border-violet-500/40 text-[9px] font-mono font-bold">
              SHARP EXTRACT
            </span>
            <span className="text-xs font-semibold text-white">지정한 픽셀 좌표(X·Y·W·H) 영역 추출</span>
          </div>
          <span className="font-mono text-[10px] text-violet-400 font-bold">SHARP ENGINE</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] CropInstantExportViewer
 * - 텍스트: 잘라낸 이미지 다운로드 및 서버 약 1시간 후 자동 삭제
 * - 시각화: 1080×1080 정방형 완성작과 WebP/PNG 원클릭 사출 준비 완료 상태
 */
export const CropInstantExportViewer: React.FC = () => {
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
            CLIENT DOWNLOAD READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          HTTPS · AUTO DELETE (~1H)
        </div>
      </div>

      {/* 중앙 원클릭 사출 카드 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] rounded-xl overflow-hidden border border-emerald-500/40 bg-black/85 shadow-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                <Crop className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white font-mono">CROPPED_1080X1080.WEBP</p>
                <p className="text-[10px] text-zinc-400 font-mono">1.2 MB · 1080×1080 · 1:1 FIT</p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-[9px] font-extrabold border border-emerald-500/40">
              READY
            </span>
          </div>

          {/* 사출 규격 메트릭 바 */}
          <div className="grid grid-cols-3 gap-2 text-center font-mono">
            <div className="p-2 rounded-lg bg-white/5 border border-white/5">
              <span className="text-[9px] text-zinc-400 block">ASPECT</span>
              <span className="text-xs font-bold text-orange-400">1:1 SQUARE</span>
            </div>
            <div className="p-2 rounded-lg bg-white/5 border border-white/5">
              <span className="text-[9px] text-zinc-400 block">LOSS</span>
              <span className="text-xs font-bold text-emerald-400">SHARP</span>
            </div>
            <div className="p-2 rounded-lg bg-white/5 border border-white/5">
              <span className="text-[9px] text-zinc-400 block">SPEED</span>
              <span className="text-xs font-bold text-cyan-400">~1H DEL</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 인터랙티브 드로어 */}
      <div className="absolute inset-x-3.5 bottom-3.5 z-30 pointer-events-none">
        <div className="w-full rounded-xl bg-black/90 backdrop-blur-xl border border-white/15 p-2.5 px-3.5 flex items-center justify-between shadow-2xl">
          <div className="flex items-center gap-2.5">
            <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[9px] font-mono font-bold">
              INSTANT EXPORT
            </span>
            <span className="text-xs font-semibold text-white">지정 규격으로 잘라낸 이미지 바로 다운로드</span>
          </div>
          <span className="font-mono text-[10px] text-emerald-400 font-bold">1-CLICK SAVE</span>
        </div>
      </div>
    </div>
  );
};
