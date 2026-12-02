// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/NupPdfViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR nup-pdf
// Injected by: Antigravity Universal PDF Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Grid, 
  FileText, 
  Layers, 
  Download, 
  CheckCircle2, 
  ShieldCheck, 
  Sliders, 
  Printer, 
  Sparkles, 
  FileCheck 
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] NupPdfSlideInspectViewer
 * - 텍스트: 대량 슬라이드 문서 보안 격리 마운트 및 낱장 인쇄 시 용지 낭비 분석.
 * - 시각화: 48페이지 발표자료(2026_신기술세미나_발표자료.pdf) 낱장 인쇄 시 48장 용지 소모 및 비효율 진단
 */
export const NupPdfSlideInspectViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutPdfMotionBackground mode="sandbox" />

      {/* 상단 1줄 컴팩트 툴바 */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Printer className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SINGLE-PAGE PRINT AUDITOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          48 SHEETS WASTEFUL
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-rose-400" />
              2026_신기술세미나_발표자료.pdf
            </span>
            <span className="font-mono text-[10px] text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/30">
              48 SLIDES
            </span>
          </div>

          {/* 낭비 분석 통계 */}
          <div className="space-y-1.5 my-auto">
            <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-[11px] text-slate-300 font-medium">1페이지 1장 인쇄 시</span>
              <span className="font-mono text-[10px] text-rose-400 font-bold bg-rose-500/20 px-2 py-0.5 rounded border border-rose-500/30">
                A4 용지 48장 소모
              </span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-[11px] text-slate-300 font-medium">유인물 휴대 편의성</span>
              <span className="font-mono text-[10px] text-amber-400 font-bold bg-amber-500/20 px-2 py-0.5 rounded border border-amber-500/30">
                두껍고 무거움 (비효율)
              </span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-[11px] text-slate-300 font-medium">권장 모아찍기 포맷</span>
              <span className="font-mono text-[10px] text-emerald-400 font-bold">
                4-in-1 (12장으로 압축)
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">종이 절감 잠재력</span>
            <span className="text-emerald-400 font-bold">75% PAPER SAVING POSSIBLE</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">총 슬라이드</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">48 PAGES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-rose-300">낱장 인쇄</div>
          <div className="text-xs font-black font-mono text-rose-400 mt-0.5">48 SHEETS</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">분석 속도</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">HTTPS · ~1H</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] NupPdfGridSelectorViewer
 * - 텍스트: N-up 레이아웃 그리드 선택 (2-up, 4-up, 9-up, 16-up).
 * - 시각화: 4-in-1 (2x2) 격자 배치 및 페이지 번호 순서(Z방향 / N방향) 선택 UI
 */
export const NupPdfGridSelectorViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutPdfMotionBackground mode="organize" />

      {/* 상단 1줄 컴팩트 툴바 */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Grid className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            N-UP GRID SELECTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          4-IN-1 (2x2) SELECTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              모아찍기 배치 프리뷰
            </span>
            <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              4 PAGES / SHEET
            </span>
          </div>

          {/* 4-in-1 그리드 시각화 */}
          <div className="grid grid-cols-2 gap-2 my-auto p-2 rounded-xl bg-white/5 border border-white/10">
            <div className="aspect-[16/9] bg-black/60 border border-amber-400/60 rounded flex items-center justify-center text-[10px] font-mono font-bold text-amber-300">
              Page 1
            </div>
            <div className="aspect-[16/9] bg-black/60 border border-amber-400/60 rounded flex items-center justify-center text-[10px] font-mono font-bold text-amber-300">
              Page 2
            </div>
            <div className="aspect-[16/9] bg-black/60 border border-amber-400/60 rounded flex items-center justify-center text-[10px] font-mono font-bold text-amber-300">
              Page 3
            </div>
            <div className="aspect-[16/9] bg-black/60 border border-amber-400/60 rounded flex items-center justify-center text-[10px] font-mono font-bold text-amber-300">
              Page 4
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">구분선(Border) 옵션</span>
            <span className="text-amber-300 font-bold">THIN BORDER LINE ON</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">배치 포맷</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">2x2 GRID</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-amber-300">배열 순서</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">Z-ORDER</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">출력 방향</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">LANDSCAPE A4</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] NupPdfMatrixTransformViewer
 * - 텍스트: PDF Form XObject 기반 아핀 변환 행렬(Affine Transform) 무손실 타일링.
 * - 시각화: cm 연산자(Scale: 0.48, Translate)를 사용한 100% 벡터 텍스트 보존 병합
 */
export const NupPdfMatrixTransformViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutPdfMotionBackground mode="seal" />

      {/* 상단 1줄 컴팩트 툴바 */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Layers className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            AFFINE MATRIX TILING
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          FORM XOBJECT CRISP
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              수학적 지오메트리 변환 행렬
            </span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
              SCALE: 0.485x
            </span>
          </div>

          {/* 행렬 변환 터미널 */}
          <div className="space-y-1.5 my-auto font-mono text-[10px]">
            <div className="p-2 rounded-xl bg-black/60 border border-white/5 space-y-1 text-slate-300">
              <div className="text-cyan-300 font-bold">Slot 1: q 0.485 0 0 0.485 24 430 cm /Page1 Do Q</div>
              <div className="text-cyan-300 font-bold">Slot 2: q 0.485 0 0 0.485 435 430 cm /Page2 Do Q</div>
              <div className="text-slate-400">Slot 3 & 4: 동일 축척 하단 슬롯 자동 배치</div>
            </div>

            <div className="flex items-center justify-between px-2 py-1 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-200">
              <span>화질 손실률:</span>
              <span className="font-bold text-emerald-400">0.00% (래스터화 없는 순수 벡터)</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">글리프 선명도</span>
            <span className="text-cyan-400 font-bold">ULTRA-SHARP VECTOR PRESERVED</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">축척 비율</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">48.5% FIT</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-cyan-300">마진 여백</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">12mm SAFE</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">변환 방식</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">XOBJECT</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] NupPdfPaperSavingViewer
 * - 텍스트: 48장 ➔ 12장 종이 75% 절감 및 인쇄 비용 다이어트.
 * - 시각화: 75% 용지 절약 게이지 및 친환경 에코 인쇄 지수
 */
export const NupPdfPaperSavingViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutPdfMotionBackground mode="compress" />

      {/* 상단 1줄 컴팩트 툴바 */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ECO PAPER ECONOMY PROJECTION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          36 SHEETS SAVED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              출력 용지 및 인쇄 비용 절감량
            </span>
            <span className="font-mono text-[10px] text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/30">
              ECO IMPACT
            </span>
          </div>

          {/* 절감 카드 */}
          <div className="grid grid-cols-2 gap-3 my-auto">
            <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
              <span className="text-[10px] text-slate-400 block font-mono">출력 용지 수량</span>
              <div className="text-xl font-black font-mono text-emerald-400 mt-1">48p ➔ 12장</div>
              <span className="text-[9px] text-slate-400 block">종이 75% 절약 (-36장)</span>
            </div>

            <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/30 space-y-1">
              <span className="text-[10px] text-purple-300 block font-mono">유인물 휴대성</span>
              <div className="text-xl font-black font-mono text-white mt-1">용지 절약</div>
              <span className="text-[9px] text-purple-300 block">한 손에 쏙 들어오는 부피</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">환경 보호 기여</span>
            <span className="text-purple-300 font-bold">CARBON FOOTPRINT REDUCED</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">용지 절감</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">75% 절약</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">최종 출력</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">12 SHEETS</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">처리 시간</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">HTTPS · ~1H</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] NupPdfInstantExportViewer
 * - 텍스트: 완벽 타일링된 4-in-1 모아찍기 인쇄용 PDF 즉시 사출.
 * - 시각화: 모아찍기 완결 인증 배지, 원클릭 사출 다운로드
 */
export const NupPdfInstantExportViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutPdfMotionBackground mode="export" />

      {/* 상단 1줄 컴팩트 툴바 */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <FileCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            N-UP TILED PDF READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          12 SHEETS (4-UP TILED)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Grid className="w-4 h-4 text-emerald-400" />
              신기술세미나_4up모아찍기_완료.pdf
            </span>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/40 font-bold">
              12 PAGES
            </span>
          </div>

          {/* 인증 배지 및 스펙 */}
          <div className="space-y-2 py-1">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                2x2 타일링 그리드 정밀 정렬
              </span>
              <span className="font-mono font-bold text-emerald-400">ALIGNED</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Layers className="w-3.5 h-3.5 text-cyan-400" />
                Form XObject 벡터 유지
              </span>
              <span className="font-mono font-bold text-cyan-400">VECTOR LAYOUT</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Printer className="w-3.5 h-3.5 text-emerald-400" />
                모든 프린터 양면/단면 인쇄 호환
              </span>
              <span className="font-mono font-bold text-emerald-400">PRINT READY</span>
            </div>
          </div>

          <div className="pt-2">
            <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs tracking-wider shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer">
              <Download className="w-4 h-4" />
              모아찍기 PDF 원클릭 다운로드
            </button>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">최종 매수</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">12 SHEETS</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">종이 절약</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">75% SAVE</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">처리 시간</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">HTTPS · ~1H</div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 🧱 ALIAS EXPORTS FOR RUNTIME RESILIENCE
// ============================================================================
export const NupPdfExportViewer = NupPdfInstantExportViewer;
export const NupPdfSlideViewer = NupPdfSlideInspectViewer;
export const NupPdfGridViewer = NupPdfGridSelectorViewer;
export const NupPdfMatrixViewer = NupPdfMatrixTransformViewer;
export const NupPdfSavingViewer = NupPdfPaperSavingViewer;
