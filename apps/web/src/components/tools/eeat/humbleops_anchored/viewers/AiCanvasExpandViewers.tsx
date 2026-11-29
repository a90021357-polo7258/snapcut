// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/AiCanvasExpandViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR ai-canvas-expand
// Injected by: Antigravity AI Outpainting Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Scan, 
  Maximize, 
  Sparkles, 
  Layers, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  SunMedium, 
  Expand, 
  Ratio
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const PORTRAIT_TIGHT = '/assets/showcase/portrait_asian_female.jpg';

/**
 * [STEP 01] CanvasExpandScanViewer
 * - 텍스트: 이미지 모서리 및 주변 픽셀 맥락 스캔
 * - 시각화: 상하좌우 가장자리 4방위 텍스처, 그라데이션, 광원 방향 지능형 맥락 스캐닝
 */
export const CanvasExpandScanViewer: React.FC = () => {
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
            4-AXIS BOUNDARY CONTEXT SCANNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          EDGE GRADIENT ANALYZED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 원본 타이트한 인물 사진 (중앙에 위치) */}
            <div className="relative w-[130px] h-full border border-cyan-400/60 rounded overflow-hidden shadow-2xl">
              <img 
                src={PORTRAIT_TIGHT} 
                alt="Tight Portrait" 
                className="w-full h-full object-cover"
              />

              {/* 4방위 스캐닝 레이저 라인 */}
              <motion.div 
                className="absolute inset-0 border-2 border-cyan-400 pointer-events-none"
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />

              <div className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-black/80 text-[7px] font-mono text-cyan-300">
                ORIGINAL FRAME
              </div>
            </div>

            {/* 좌우 외곽 확장 방향 화살표 */}
            <div className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1 text-cyan-400 font-mono text-[8px]">
              <Expand className="w-4 h-4 rotate-180" />
              <span>LEFT EXT</span>
            </div>
            <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1 text-cyan-400 font-mono text-[8px]">
              <Expand className="w-4 h-4" />
              <span>RIGHT EXT</span>
            </div>
          </div>

          {/* 스캔 메트릭 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">LIGHT ANGLE</span>
              <span className="font-black text-amber-400">45° KEY LIGHT</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">TEXTURE CONTINUITY</span>
              <span className="font-black text-cyan-400">99.2% DETECTED</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">SCAN SPEED</span>
              <span className="font-black text-emerald-400">0.01s SCAN</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Scan className="w-3.5 h-3.5 text-cyan-400" />
          <span>상하좌우 가장자리 색조, 그라데이션, 질감 패턴을 서버 AI 엔진으로 분석</span>
        </div>
        <div className="font-mono text-[10px] text-cyan-400 font-bold">4-AXIS SCAN ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] CanvasExpandPaddingViewer
 * - 텍스트: 확장 가상 영역 생성 및 텍스처 마스킹
 * - 시각화: 확장될 타겟 해상도(16:9 와이드 등)에 맞춰 사방 여백 버퍼링 및 알파 점선 마스크 레이아웃
 */
export const CanvasExpandPaddingViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            TARGET CANVAS PADDING BUFFER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          TARGET: 16:9 WIDE CANVAS
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 와이드 확장 캔버스 테두리 (점선 박스) */}
            <div className="relative w-[300px] h-[110px] border-2 border-dashed border-purple-400/60 rounded flex items-center justify-center bg-purple-950/20">
              {/* 좌측 패딩 영역 */}
              <div className="flex-1 h-full flex items-center justify-center border-r border-dashed border-purple-400/40 font-mono text-[8px] text-purple-300">
                +85 PX BUFFER
              </div>

              {/* 중앙 원본 */}
              <div className="w-[110px] h-full overflow-hidden border border-white/20 shadow-xl">
                <img 
                  src={PORTRAIT_TIGHT} 
                  alt="Original Centered" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* 우측 패딩 영역 */}
              <div className="flex-1 h-full flex items-center justify-center border-l border-dashed border-purple-400/40 font-mono text-[8px] text-purple-300">
                +85 PX BUFFER
              </div>
            </div>

            <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-black/85 border border-purple-400 text-[8px] font-mono text-purple-300">
              SERVER ENGINE BUFFERING
            </div>
          </div>

          {/* 패딩 버퍼 메트릭 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">INITIAL SIZE</span>
              <span className="font-black text-slate-300">1080 × 1080 (1:1)</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">TARGET SIZE</span>
              <span className="font-black text-purple-400">1920 × 1080 (16:9)</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">PADDING TIME</span>
              <span className="font-black text-emerald-400">0.005s BUFFER</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Maximize className="w-3.5 h-3.5 text-purple-400" />
          <span>중앙 정렬 방식을 통해 좌우 확장 공간을 정교하게 할당하고 확장 캔버스 버퍼 준비</span>
        </div>
        <div className="font-mono text-[10px] text-purple-400 font-bold">PADDING ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] CanvasExpandPatternSynthViewer
 * - 텍스트: 심리스 인페인팅 및 주변 질감 복제 합성
 * - 시각화: 배경 고유 텍스처(실내 스튜디오 벽면, 조명 그라데이션)를 끊김 없이 연속성 있게 생성 합성
 */
export const CanvasExpandPatternSynthViewer: React.FC = () => {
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
            SEAMLESS OUTPAINT PATTERN SYNTHESIS
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          TEXTURE COHERENCE: 99.8%
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 확장된 와이드 배경과 인물이 합성된 화면 */}
            <div className="relative w-[300px] h-[110px] rounded overflow-hidden flex items-center justify-center">
              {/* 좌측 생성 배경 */}
              <div className="w-[95px] h-full bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700 flex items-center justify-center">
                <span className="font-mono text-[7px] text-emerald-400/80 bg-black/50 px-1 rounded">SYNTHESIZED</span>
              </div>

              {/* 중앙 원본 */}
              <div className="w-[110px] h-full overflow-hidden border-x border-emerald-400/50">
                <img 
                  src={PORTRAIT_TIGHT} 
                  alt="Original" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* 우측 생성 배경 */}
              <div className="w-[95px] h-full bg-gradient-to-r from-slate-700 via-slate-800 to-slate-900 flex items-center justify-center">
                <span className="font-mono text-[7px] text-emerald-400/80 bg-black/50 px-1 rounded">SYNTHESIZED</span>
              </div>

              {/* 합성 펄스 레이저 */}
              <motion.div 
                className="absolute inset-y-0 w-1 bg-emerald-400 shadow-[0_0_10px_#34d399]"
                animate={{ left: ['0%', '100%', '0%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              />
            </div>

            <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-[8px] font-mono text-emerald-300">
              GRAIN MATCHED
            </div>
          </div>

          {/* 질감 합성 메트릭 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">LIGHT MATCH</span>
              <span className="font-black text-amber-400">UNIFORM KEY LIGHT</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">NOISE GRAIN</span>
              <span className="font-black text-emerald-400">SENSOR PROFILE MATCH</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">SYNTH TIME</span>
              <span className="font-black text-white">0.02s COMPLETED</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 Telemetry 피드백 바 */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          <span>원본 카메라 센서 고유의 노이즈 구조를 합성 영역에 동일하게 입혀 위화감 완전 배제</span>
        </div>
        <div className="font-mono text-[10px] text-emerald-400 font-bold">SYNTHESIS ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] CanvasExpandBlendingViewer
 * - 텍스트: 원본과 확장 영역 간 경계선 스무딩 & 켈빈 색온도 동기화
 * - 시각화: 원본 경계의 엣지 디텍션을 통해 흐린 배경과 선명한 피사체를 매끄럽게 그라데이션 블렌딩
 */
export const CanvasExpandBlendingViewer: React.FC = () => {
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
            KELVIN TEMPERATURE & SEAM SMOOTHING
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          SEAMLESS MERGE PREVIEW
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 완벽히 블렌딩된 와이드 인물 사진 */}
            <div className="relative w-[300px] h-[110px] rounded overflow-hidden flex items-center justify-center">
              <img 
                src={PORTRAIT_TIGHT} 
                alt="Seamless Blend" 
                className="w-full h-full object-cover filter contrast-105"
              />

              {/* 블렌딩 융합 스캔 바 */}
              <motion.div 
                className="absolute inset-y-0 w-12 bg-blue-400/20 border-x border-blue-400 pointer-events-none"
                animate={{ left: ['10%', '80%', '10%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>

            <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-black/85 border border-blue-400 text-[8px] font-mono text-blue-300 flex items-center gap-1">
              <SunMedium className="w-3 h-3 text-amber-400" />
              <span>5600K TEMPERATURE SYNC</span>
            </div>
          </div>

          {/* 블렌딩 파라미터 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">SEAM ARTIFACT</span>
              <span className="font-black text-emerald-400">0.00% UNDETECTED</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">CONTRAST MATCH</span>
              <span className="font-black text-cyan-400">1:1 EQUALIZED</span>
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
          <Layers className="w-3.5 h-3.5 text-blue-400" />
          <span>새로 형성된 외곽 영역의 명암비와 켈빈 색온도를 원본 프로파일과 1:1 일치</span>
        </div>
        <div className="font-mono text-[10px] text-blue-400 font-bold">SMOOTHING ✓</div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] CanvasExpandExportViewer
 * - 텍스트: 확장된 고해상도 마스터 파일 렌더링
 * - 시각화: 확장된 16:9 와이드 고해상도 파일 즉시 렌더링 및 무손실 다운로드
 */
export const CanvasExpandExportViewer: React.FC = () => {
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
            MASTER OUTPAINT EXPORT READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide flex items-center gap-1.5">
          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
          <span>WIDE MASTER READY</span>
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 와이드 마스터 결과물 */}
            <div className="relative w-[300px] h-[110px] rounded overflow-hidden shadow-2xl">
              <img 
                src={PORTRAIT_TIGHT} 
                alt="Master Outpainted" 
                className="w-full h-full object-cover filter contrast-105"
              />
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400/50 flex items-center gap-1 text-[8px] font-mono text-emerald-300">
              <Sparkles className="w-2.5 h-2.5 text-amber-400" />
              <span>1920 × 1080 · HIGH-RES MASTER</span>
            </div>
          </div>

          {/* 다운로드 버튼 */}
          <div className="w-full pt-1 flex items-center justify-between gap-2">
            <div className="flex flex-col font-mono text-[9px]">
              <span className="text-slate-400">RESOLUTION</span>
              <span className="font-bold text-white">16:9 WIDE 4K READY</span>
            </div>
            <button
              onClick={handleDownload}
              className={`flex-1 py-1.5 px-3 rounded-lg font-mono text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-lg cursor-pointer ${
                downloaded
                  ? 'bg-emerald-500 text-white'
                  : 'bg-gradient-to-r from-amber-500 to-emerald-500 text-black hover:brightness-110'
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
                  <span>DOWNLOAD OUTPAINT</span>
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
          <span>HTTPS 암호화 전송으로 처리되며, 확장된 결과 파일은 약 1시간 내 자동 삭제됩니다</span>
        </div>
        <div className="font-mono text-[10px] text-amber-400 font-bold">HTTPS · 1H DELETE</div>
      </div>
    </div>
  );
};
