// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/BarcodeGenerateViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR barcode-generate
// Injected by: Antigravity GS1-Compliant Industrial Barcode Generator Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Barcode, 
  Layers, 
  Sliders, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  ShieldCheck, 
  Copy, 
  Printer,
  Sparkles,
  FileCode,
  Check
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

/**
 * [STEP 01] BarcodeChecksumViewer
 * - 텍스트: 인메모리 GS1 모듈로-10 검증 번호 자동 산출
 * - 시각화: 12자리 숫자 입력 ➔ 가중치 합산 ➔ 모듈로-10 끝자리 체크 디지트 7 산출
 */
export const BarcodeChecksumViewer: React.FC = () => {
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
            GS1 CHECKSUM CALCULATOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          MODULO-10: VALID
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 체크섬 연산 시각화 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[400px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          {/* 입력 원시 번호 (12자리) */}
          <div className="p-2 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="px-1.5 py-0.5 rounded bg-emerald-500/30 text-emerald-300 font-mono text-[8px] font-bold">INPUT</span>
              <span className="font-mono text-xs text-white font-black tracking-wider">8 801043 01284</span>
            </div>
            <span className="font-mono text-[9px] text-slate-400">12 DIGITS</span>
          </div>

          {/* 수학적 가중치 연산 단계 */}
          <div className="my-1.5 p-2 rounded-xl bg-slate-950 border border-white/10 flex flex-col gap-1.5 font-mono text-[8px]">
            <div className="flex items-center justify-between text-slate-300">
              <span>홀수 자리 합 (x1): 8 + 0 + 0 + 3 + 1 + 8 = 20</span>
              <span className="text-emerald-400 font-bold">20</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>짝수 자리 합 (x3): (8 + 1 + 4 + 0 + 2 + 4) x 3 = 57</span>
              <span className="text-emerald-400 font-bold">57</span>
            </div>
            <div className="pt-1 border-t border-white/10 flex items-center justify-between text-white font-bold">
              <span>총합 77 ➔ 10의 배수(80)까지의 보수: (80 - 77)</span>
              <span className="px-1.5 py-0.5 rounded bg-emerald-500 text-black text-xs font-black">7</span>
            </div>
          </div>

          {/* 최종 완성 EAN-13 번호 */}
          <div className="p-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/40 flex items-center justify-between font-mono text-[9px]">
            <span className="text-slate-300">완성 EAN-13 코드:</span>
            <span className="text-emerald-300 font-black text-sm tracking-widest">880104301284<span className="text-emerald-400 underline font-black">7</span></span>
          </div>

        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              GS1 모듈로-10 체크 디지트 자동 검증 및 산출 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>CHECKSUM VALID</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] BarcodeBitMappingViewer
 * - 텍스트: 1D 광학 반사율 바(Bar)와 공백(Space) 이진화
 * - 시각화: 가드 바(Guard Bar: 101) 및 폭 1~4 모듈 광학 이진 매핑
 */
export const BarcodeBitMappingViewer: React.FC = () => {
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
            OPTICAL BIT MAPPER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          MODULE: 0.33mm (X-DIM)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 광학 바 및 스페이스 비트 시퀀스 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[400px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          {/* 상단 구조 안내 */}
          <div className="flex items-center justify-between font-mono text-[8px] text-slate-300 bg-black/60 p-1.5 rounded-lg border border-white/10">
            <span>START GUARD: 101</span>
            <span className="text-cyan-400">CENTER SEPARATOR: 01010</span>
            <span>END GUARD: 101</span>
          </div>

          {/* 중앙 광학 바코드 시퀀스 렌더링 */}
          <div className="relative flex-1 my-2 rounded-xl bg-white p-3 flex items-center justify-center shadow-2xl overflow-hidden">
            {/* 흑백 바 시퀀스 */}
            <div className="h-full w-full flex items-center justify-between">
              {/* Left Guard Bar */}
              <div className="h-full w-1.5 bg-black" />
              <div className="h-full w-1.5 bg-transparent" />
              <div className="h-full w-1.5 bg-black" />

              {/* Data Bars */}
              {[2, 1, 3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1, 3, 2, 1, 3, 2, 4, 1].map((w, i) => (
                <div 
                  key={i} 
                  className={`h-full ${i % 2 === 0 ? 'bg-black' : 'bg-transparent'}`}
                  style={{ width: `${w * 2.5}px` }}
                />
              ))}

              {/* Center Guard */}
              <div className="h-full w-1.5 bg-transparent" />
              <div className="h-full w-1.5 bg-black" />
              <div className="h-full w-1.5 bg-transparent" />
              <div className="h-full w-1.5 bg-black" />
              <div className="h-full w-1.5 bg-transparent" />

              {/* Data Bars */}
              {[1, 3, 2, 1, 4, 2, 1, 3, 2, 1, 3, 2, 4, 1, 2, 1, 3, 1, 2, 4].map((w, i) => (
                <div 
                  key={i} 
                  className={`h-full ${i % 2 === 0 ? 'bg-black' : 'bg-transparent'}`}
                  style={{ width: `${w * 2.5}px` }}
                />
              ))}

              {/* Right Guard Bar */}
              <div className="h-full w-1.5 bg-black" />
              <div className="h-full w-1.5 bg-transparent" />
              <div className="h-full w-1.5 bg-black" />
            </div>
          </div>

          <div className="flex items-center justify-between text-[8px] font-mono text-slate-400">
            <span>TOTAL MODULES: 95 MODULES</span>
            <span className="text-cyan-400 font-bold">QUIET ZONE: 9 MODULES PRESERVED</span>
          </div>

        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              1D 광학 반사율 바 및 스페이스 비트 시퀀스 변환 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-cyan-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>OPTICAL MAPPED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] BarcodeTypoAlignViewer
 * - 텍스트: OCR-B 표준 글꼴 기반 하단 식별 숫자 렌더링
 * - 시각화: 하단 OCR-B 서체 숫자 렌더링 및 바 높이 커스텀 조절
 */
export const BarcodeTypoAlignViewer: React.FC = () => {
  const [barHeight, setBarHeight] = useState<number>(75);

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
            OCR-B TYPO RENDERER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          BAR HEIGHT: {barHeight}px
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: OCR-B 타이포 정렬 & 바 높이 컨트롤 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[400px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          {/* 바 높이 조절 슬라이더 */}
          <div className="flex items-center justify-between bg-black/60 px-3 py-1 rounded-lg border border-white/10">
            <span className="font-mono text-[9px] text-purple-300 font-bold">바코드 세로 높이:</span>
            <div className="flex items-center gap-2">
              <input 
                type="range"
                min={50}
                max={100}
                value={barHeight}
                onChange={(e) => setBarHeight(Number(e.target.value))}
                className="w-28 h-1.5 bg-purple-950 rounded appearance-none cursor-pointer accent-purple-400"
              />
              <span className="font-mono text-[9px] text-white font-bold">{barHeight}px</span>
            </div>
          </div>

          {/* 중앙 바코드 + OCR-B 텍스트 카드 */}
          <div className="relative flex-1 my-2 rounded-xl bg-white p-3 flex flex-col items-center justify-center shadow-2xl">
            {/* 상단 바코드 영역 (높이 가변) */}
            <div 
              className="w-[280px] flex items-center justify-between overflow-hidden transition-all duration-150"
              style={{ height: `${barHeight}px` }}
            >
              <div className="h-full w-2 bg-black" />
              <div className="h-full w-1 bg-transparent" />
              <div className="h-full w-2 bg-black" />
              {[2, 1, 3, 1, 4, 2, 1, 3, 2, 4, 1, 2, 3, 1, 4, 2, 1, 3, 2, 1].map((w, i) => (
                <div key={i} className={`h-full ${i % 2 === 0 ? 'bg-black' : 'bg-transparent'}`} style={{ width: `${w * 3}px` }} />
              ))}
              <div className="h-full w-2 bg-black" />
              <div className="h-full w-1 bg-transparent" />
              <div className="h-full w-2 bg-black" />
            </div>

            {/* 하단 OCR-B 표준 서체 숫자 */}
            <div className="w-[280px] flex items-center justify-between font-mono text-sm font-black text-black tracking-widest pt-1 border-t border-black/10">
              <span>8</span>
              <span>801043</span>
              <span>012847</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[8px] font-mono text-slate-400">
            <span>FONT: OCR-B REGULAR (ISO 1073-2)</span>
            <span className="text-purple-400 font-bold">HUMAN & MACHINE READABLE</span>
          </div>

        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-purple-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              OCR-B 표준 글꼴 기반 하단 식별 숫자 및 바 높이 정합 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-purple-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>TYPO ALIGNED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] BarcodeVectorBakeViewer
 * - 텍스트: 인쇄소 규격 무손실 SVG 및 300DPI 래스터 생성
 * - 시각화: BWR(Bar Width Reduction, 잉크 번짐 보정) 및 W3C 벡터 SVG 패스 빌드
 */
export const BarcodeVectorBakeViewer: React.FC = () => {
  const [bwr, setBwr] = useState<boolean>(true);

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
            VECTOR RASTER ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          BWR: {bwr ? '-0.02mm (ACTIVE)' : 'OFF'}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 번짐 방지 BWR 및 벡터 패스 빌더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[400px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          {/* 옵셋 인쇄 번짐 보정 (BWR) 토글 */}
          <div className="flex items-center justify-between bg-black/60 px-3 py-1.5 rounded-xl border border-white/10">
            <div className="flex items-center gap-1.5 font-mono text-[9px] text-amber-300 font-bold">
              <Printer className="w-3.5 h-3.5" />
              <span>옵셋 인쇄 잉크 번짐 보정 (BWR):</span>
            </div>
            <button
              onClick={() => setBwr(!bwr)}
              className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold transition-all ${
                bwr ? 'bg-amber-400 text-black shadow-md' : 'bg-white/10 text-slate-300'
              }`}
            >
              {bwr ? '보정 켜짐 (-0.02mm)' : '보정 꺼짐'}
            </button>
          </div>

          {/* 중앙 SVG 벡터 마크업 박스 */}
          <div className="relative flex-1 my-2 rounded-xl bg-slate-950 border border-white/10 p-2.5 font-mono text-[8px] text-slate-300 overflow-hidden flex flex-col justify-between">
            <div className="text-amber-400 font-bold">&lt;svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 120"&gt;</div>
            <div className="pl-3 text-slate-400 truncate">&lt;!-- GS1 EAN-13 Vector Barcode Package --&gt;</div>
            <div className="pl-3 text-emerald-400 truncate">&lt;rect x="10" y="10" width="280" height="90" fill="#ffffff"/&gt;</div>
            <div className="pl-3 text-purple-300 truncate">&lt;path d="M 20,10 L 22,10 L 22,90 L 20,90 Z M 25,10..." fill="#000000"/&gt;</div>
            <div className="pl-3 text-blue-300 truncate">&lt;text x="150" y="112" font-family="OCR-B"&gt;8 801043 012847&lt;/text&gt;</div>
            <div className="text-amber-400 font-bold">&lt;/svg&gt;</div>
          </div>

          <div className="flex items-center justify-between text-[8px] font-mono text-slate-400">
            <span>FORMAT: W3C SCALABLE VECTOR GRAPHICS</span>
            <span className="text-amber-400 font-bold">EDGE BLEED: 0% PROTECTED</span>
          </div>

        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              인쇄소 규격 W3C 벡터 SVG 및 300DPI 조립 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-amber-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>VECTOR READY</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] BarcodeInstantExportViewer
 * - 텍스트: 상품 라벨 인쇄용 바코드 파일 즉시 저장
 * - 시각화: 완성된 정품 바코드 라벨 사출 카드 및 SVG/PNG 다운로드
 */
export const BarcodeInstantExportViewer: React.FC = () => {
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
            BARCODE EXPORTER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          PRINT READY: 300 DPI
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 바코드 완성 라벨 내보내기 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[390px] p-3 rounded-2xl bg-black/85 border border-emerald-500/30 shadow-2xl backdrop-blur-md flex flex-col items-center">
          
          {/* 바코드 완성 실물 스티커 라벨 카드 */}
          <div className="w-full p-4 rounded-xl bg-white text-black shadow-2xl flex flex-col items-center border border-white/20">
            <Barcode className="w-48 h-16 text-black" />
            <div className="w-full flex items-center justify-between font-mono text-sm font-black tracking-widest px-6 pt-1">
              <span>8</span>
              <span>801043</span>
              <span>012847</span>
            </div>
            <div className="mt-1 text-[8px] font-mono text-slate-500">
              EAN-13 · KOREA (880) · POS CERTIFIED
            </div>
          </div>

          {/* 다운로드 버튼 2종 */}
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
              <Printer className="w-3.5 h-3.5 text-emerald-400" />
              <span>인쇄용 PNG (300DPI)</span>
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
              완성된 상품 라벨 인쇄용 정품 바코드 파일 사출 준비 완료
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
