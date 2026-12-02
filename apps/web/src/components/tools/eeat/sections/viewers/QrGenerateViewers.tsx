// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/QrGenerateViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR qr-generate
// Injected by: Antigravity Ultra-HD Custom QR Code Generation Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  QrCode, 
  Layers, 
  Sparkles, 
  Sliders, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  ShieldCheck, 
  Palette, 
  Image as ImageIcon,
  Check,
  FileCode,
  Maximize2
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

/**
 * [STEP 01] QrPayloadEncodeViewer
 * - 텍스트: URL 및 텍스트 데이터의 바이트 인메모리 인코딩
 * - 시각화: 텍스트/URL 입력 ➔ 8비트 바이너리 비트스트림 ➔ 33x33 매트릭스 변환
 */
export const QrPayloadEncodeViewer: React.FC = () => {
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
            BYTE STREAM ENCODER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          MATRIX: 33x33 (VER 4)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 데이터 바이트 인코딩 흐름 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[390px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          {/* 입력 URL 인포 박스 */}
          <div className="p-2 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="px-1.5 py-0.5 rounded bg-emerald-500/30 text-emerald-300 font-mono text-[8px] font-bold">URL</span>
              <span className="font-mono text-xs text-white font-medium">https://snapcut.app/pass/vip</span>
            </div>
            <span className="font-mono text-[9px] text-emerald-400 font-bold">28 BYTES</span>
          </div>

          {/* 중앙 인코딩 매트릭스 애니메이션 */}
          <div className="relative flex-1 my-2 rounded-lg bg-slate-950 border border-white/10 p-2 flex items-center justify-around overflow-hidden">
            {/* 바이너리 비트 열 */}
            <div className="flex flex-col gap-1 font-mono text-[7px] text-emerald-400/80 leading-none">
              <div>01001000 01110100 01110100</div>
              <div>01110000 01110011 00111010</div>
              <div>00101111 00101111 01110011</div>
              <div>01101110 01100001 01110000</div>
              <div>01100011 01110101 01110100</div>
            </div>

            {/* 화살표 */}
            <div className="flex items-center text-emerald-400">
              <Zap className="w-4 h-4 animate-bounce" />
            </div>

            {/* 초미니 33x33 QR 매트릭스 그리드 */}
            <div className="w-20 h-20 rounded-md border border-emerald-400/40 bg-white p-1.5 flex items-center justify-center shadow-lg">
              <QrCode className="w-full h-full text-black" />
            </div>
          </div>

          {/* 하단 스펙 요약 */}
          <div className="flex items-center justify-between text-[8px] font-mono text-slate-400">
            <span>MODE: BYTE (8-BIT)</span>
            <span className="text-emerald-400 font-bold">TOTAL BITS: 224 BITS</span>
          </div>

        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              URL 및 텍스트 데이터 8비트 바이너리 매트릭스 인코딩 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>BYTE LOCKED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] QrErrorCorrectionViewer
 * - 텍스트: 리드 솔로몬(Reed-Solomon) 오류 복원 레벨(L/M/Q/H) 적용
 * - 시각화: 4대 오류 복원 레벨 선택 및 30% 훼손 복원(Level H) 패리티 시각화
 */
export const QrErrorCorrectionViewer: React.FC = () => {
  const [level, setLevel] = useState<'L' | 'M' | 'Q' | 'H'>('H');

  const recoveryMap = {
    L: { pct: '7%', label: '저용량 (Level L)', desc: '단순 URL, 깨끗한 환경' },
    M: { pct: '15%', label: '표준 (Level M)', desc: '일반 인쇄물 표준' },
    Q: { pct: '25%', label: '고품질 (Level Q)', desc: '외부 노출 포스터' },
    H: { pct: '30%', label: '초고내구성 (Level H)', desc: '로고 합성 및 30% 훼손 복구' },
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
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            REED-SOLOMON ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          LEVEL {level} ({recoveryMap[level].pct})
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 리드 솔로몬 레벨 선택 & 복원 시뮬레이터 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[400px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          {/* 레벨 스위치 버튼 4종 */}
          <div className="grid grid-cols-4 gap-1.5 bg-black/60 p-1.5 rounded-xl border border-white/10">
            {(['L', 'M', 'Q', 'H'] as const).map((lvl) => (
              <button
                key={lvl}
                onClick={() => setLevel(lvl)}
                className={`py-1 rounded-lg font-mono text-[10px] font-bold transition-all flex flex-col items-center ${
                  level === lvl
                    ? 'bg-blue-500 text-white shadow-lg'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                <span>LEVEL {lvl}</span>
                <span className="text-[8px] opacity-80">{recoveryMap[lvl].pct}</span>
              </button>
            ))}
          </div>

          {/* 중앙 시뮬레이션: QR 손상 복원 뷰 */}
          <div className="flex items-center gap-4 my-1 p-2 rounded-xl bg-slate-950 border border-white/10">
            <div className="relative w-20 h-20 rounded-lg bg-white p-1.5 flex items-center justify-center shadow-md">
              <QrCode className="w-full h-full text-black" />
              {/* 손상 오버레이 (Scratch) */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded bg-red-500/50 backdrop-blur-[1px] border border-red-500 flex items-center justify-center">
                <span className="font-mono text-[7px] text-white font-black">DAMAGED</span>
              </div>
            </div>

            <div className="flex-1 flex flex-col gap-1 text-left">
              <div className="flex items-center gap-1.5 text-blue-300 font-mono text-xs font-bold">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                <span>{recoveryMap[level].label}</span>
              </div>
              <p className="font-mono text-[9px] text-slate-400">
                {recoveryMap[level].desc}
              </p>
              <div className="mt-1 px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono text-[8px] font-bold flex items-center gap-1 w-fit">
                <Check className="w-3 h-3" />
                <span>높은 오류 복구율 지원</span>
              </div>
            </div>
          </div>

          {/* 하단 패리티 정보 */}
          <div className="flex items-center justify-between text-[8px] font-mono text-slate-400">
            <span>PARITY BLOCKS: {level === 'H' ? '56 BLOCKS' : '28 BLOCKS'}</span>
            <span className="text-blue-400 font-bold">FAULT TOLERANCE ACTIVE</span>
          </div>

        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-blue-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              리드 솔로몬 30% 고내구성(Level H) 오류 복원 패리티 바인딩
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-blue-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>LEVEL H READY</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] QrModuleCustomViewer
 * - 텍스트: 도트/라운드/다이아몬드 모듈 및 그라데이션 커스텀 스타일링
 * - 시각화: 스퀘어 / 라운디드 / 도트 형태와 네온 그라데이션 인터랙티브 커스텀
 */
export const QrModuleCustomViewer: React.FC = () => {
  const [styleMode, setStyleMode] = useState<'square' | 'rounded' | 'dots'>('rounded');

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
            STYLE CUSTOMIZER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          SHAPE: {styleMode.toUpperCase()}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 스타일 커스텀 조작 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[400px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          {/* 모듈 형태 선택 탭 */}
          <div className="flex items-center justify-between bg-black/60 px-2 py-1.5 rounded-xl border border-white/10">
            <span className="font-mono text-[9px] text-purple-300 font-bold">모듈 형태:</span>
            <div className="flex items-center gap-1.5">
              {[
                { id: 'square', label: '클래식 스퀘어' },
                { id: 'rounded', label: '소프트 라운디드' },
                { id: 'dots', label: '감성 도트' }
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => setStyleMode(m.id as any)}
                  className={`px-2 py-1 rounded-lg text-[9px] font-mono font-bold transition-all ${
                    styleMode === m.id
                      ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-md'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* 중앙 커스텀 QR 렌더링 프리뷰 */}
          <div className="relative flex-1 my-2 rounded-xl bg-slate-950 border border-white/10 flex items-center justify-center p-3 overflow-hidden">
            <div className="relative w-28 h-28 rounded-xl bg-white p-2 shadow-2xl flex items-center justify-center">
              {/* 그라데이션 SVG QR 모듈 */}
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <defs>
                  <linearGradient id="qrGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
                {/* 3대 파인더 패턴 */}
                <rect x="5" y="5" width="26" height="26" rx={styleMode === 'rounded' ? 6 : styleMode === 'dots' ? 13 : 0} fill="none" stroke="url(#qrGrad)" strokeWidth="4" />
                <rect x="12" y="12" width="12" height="12" rx={styleMode === 'rounded' ? 3 : styleMode === 'dots' ? 6 : 0} fill="url(#qrGrad)" />

                <rect x="69" y="5" width="26" height="26" rx={styleMode === 'rounded' ? 6 : styleMode === 'dots' ? 13 : 0} fill="none" stroke="url(#qrGrad)" strokeWidth="4" />
                <rect x="76" y="12" width="12" height="12" rx={styleMode === 'rounded' ? 3 : styleMode === 'dots' ? 6 : 0} fill="url(#qrGrad)" />

                <rect x="5" y="69" width="26" height="26" rx={styleMode === 'rounded' ? 6 : styleMode === 'dots' ? 13 : 0} fill="none" stroke="url(#qrGrad)" strokeWidth="4" />
                <rect x="12" y="76" width="12" height="12" rx={styleMode === 'rounded' ? 3 : styleMode === 'dots' ? 6 : 0} fill="url(#qrGrad)" />

                {/* 중앙 분산 모듈 패턴 */}
                <circle cx="45" cy="20" r={styleMode === 'dots' ? 3 : 2.5} fill="url(#qrGrad)" />
                <circle cx="55" cy="20" r={styleMode === 'dots' ? 3 : 2.5} fill="url(#qrGrad)" />
                <circle cx="40" cy="45" r={styleMode === 'dots' ? 3 : 2.5} fill="url(#qrGrad)" />
                <circle cx="50" cy="45" r={styleMode === 'dots' ? 3 : 2.5} fill="url(#qrGrad)" />
                <circle cx="60" cy="45" r={styleMode === 'dots' ? 3 : 2.5} fill="url(#qrGrad)" />
                <circle cx="45" cy="65" r={styleMode === 'dots' ? 3 : 2.5} fill="url(#qrGrad)" />
                <circle cx="55" cy="65" r={styleMode === 'dots' ? 3 : 2.5} fill="url(#qrGrad)" />
                <circle cx="75" cy="65" r={styleMode === 'dots' ? 3 : 2.5} fill="url(#qrGrad)" />
                <circle cx="85" cy="75" r={styleMode === 'dots' ? 3 : 2.5} fill="url(#qrGrad)" />
                <circle cx="45" cy="85" r={styleMode === 'dots' ? 3 : 2.5} fill="url(#qrGrad)" />
              </svg>
            </div>

            <div className="absolute right-4 flex flex-col gap-1 font-mono text-[8px] text-slate-300">
              <span className="text-purple-300 font-bold">GRADIENT: VIOLET ➔ BLUE</span>
              <span>EYE BORDER: {styleMode === 'dots' ? 'CIRCLE' : 'ROUNDED 6px'}</span>
              <span>RESOLUTION: 1024x1024 HD</span>
            </div>
          </div>

        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-purple-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              커스텀 라운디드 모듈 및 듀얼 그라데이션 벡터 스타일링 적용
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-purple-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>STYLE APPLIED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] QrLogoInjectViewer
 * - 텍스트: 중앙 로고 임베딩 및 마진 안전 영역(Quiet Zone) 보호
 * - 시각화: QR 코드 정중앙에 고해상도 브랜드 로고 삽입 및 콰이어트 존 검증
 */
export const QrLogoInjectViewer: React.FC = () => {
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
            CENTER LOGO EMBED
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          QUIET ZONE: 4 MODULES
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 중앙 로고 합성 & 콰이어트 존 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[390px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-3 flex flex-col items-center justify-between backdrop-blur-md">
          
          {/* 상단 마진 안전선 안내 */}
          <div className="w-full flex items-center justify-between px-2 py-1 rounded bg-black/60 border border-white/10 text-[9px] font-mono text-slate-300">
            <span>QUIET ZONE: 4 MODULE PADDING</span>
            <span className="text-amber-400 font-bold">SCAN TEST: PASSED</span>
          </div>

          {/* 중앙 로고 결속 QR 코드 */}
          <div className="relative w-28 h-28 rounded-xl bg-white p-2 shadow-2xl flex items-center justify-center">
            {/* 기본 QR 코드 */}
            <QrCode className="w-full h-full text-indigo-900" />

            {/* 중앙 임베드 브랜드 로고 */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-xl border-2 border-amber-400 flex items-center justify-center p-1">
              <div className="w-full h-full rounded-full bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white fill-white" />
              </div>
            </div>

            {/* 콰이어트 존 외곽 가이드라인 (점선) */}
            <div className="absolute inset-0 border border-dashed border-amber-400/60 pointer-events-none rounded-xl" />
          </div>

          {/* 하단 스펙 */}
          <div className="w-full flex items-center justify-between text-[8px] font-mono text-slate-400">
            <span>LOGO OVERLAY: 22% AREA</span>
            <span className="text-emerald-400 font-bold">LEVEL H REED-SOLOMON PROTECTED</span>
          </div>

        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              중앙 브랜드 로고 선명하게 합성 및 콰이어트 존 규격 충족
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-amber-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>LOGO LOCKED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] QrInstantExportViewer
 * - 텍스트: 인쇄용 무손실 벡터 SVG 및 초고해상도 4K PNG 즉시 사출
 * - 시각화: W3C 벡터 SVG 및 4K PNG 다운로드 액션 패널
 */
export const QrInstantExportViewer: React.FC = () => {
  const [downloaded, setDownloaded] = useState<boolean>(false);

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
            VECTOR & 4K EXPORTER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          PRINT READY: 300 DPI
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 다운로드 액션 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[390px] p-3 rounded-2xl bg-black/85 border border-emerald-500/30 shadow-2xl backdrop-blur-md flex flex-col items-center">
          
          {/* 완성 QR 카드 썸네일 */}
          <div className="relative w-32 h-32 rounded-xl bg-white p-2 shadow-2xl flex items-center justify-center border border-white/20">
            <QrCode className="w-full h-full text-indigo-950" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-orange-500 border-2 border-white flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
          </div>

          {/* 사출 다운로드 버튼 2종 */}
          <div className="w-full mt-3 grid grid-cols-2 gap-2">
            <button
              onClick={() => setDownloaded(true)}
              className="py-2 px-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-mono text-[10px] font-bold shadow-lg hover:from-emerald-400 hover:to-teal-500 transition-all flex items-center justify-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{downloaded ? '다운로드 완료' : '벡터 SVG 다운로드'}</span>
            </button>
            <button
              onClick={() => setDownloaded(true)}
              className="py-2 px-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-slate-200 font-mono text-[10px] font-semibold transition-all flex items-center justify-center gap-1.5"
            >
              <FileCode className="w-3.5 h-3.5 text-emerald-400" />
              <span>4K PNG (300DPI)</span>
            </button>
          </div>

        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              300 DPI 인쇄 규격 W3C 벡터 SVG 및 4K PNG 사출 준비 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>EXPORT READY</span>
          </div>
        </div>
      </div>
    </div>
  );
};
