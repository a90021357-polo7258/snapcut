// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/ExcelToPdfViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR excel-to-pdf
// Injected by: Antigravity Universal Excel to PDF Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileSpreadsheet, 
  Maximize2, 
  Grid, 
  Repeat, 
  CheckCircle2, 
  ShieldCheck, 
  Download, 
  ArrowRightLeft,
  FileCheck
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] ExcelToPdfSheetParseViewer
 * - 텍스트: 인메모리 스프레드시트 구조 및 스타일 데이터베이스 파싱.
 * - 시각화: 2026_연간재무제표_결산보고서.xlsx (8 Sheets) 24개 열과 450개 행 수식 파싱
 */
export const ExcelToPdfSheetParseViewer: React.FC = () => {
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
          <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SPREADSHEET XML PARSER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          8 SHEETS · 24 COLS
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
              2026_연간재무제표_결산보고서.xlsx
            </span>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
              XLSX STRUCTURED
            </span>
          </div>

          {/* 스프레드시트 구조 파싱 시뮬레이션 */}
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 my-auto space-y-2">
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-slate-400">데이터 시트 매핑:</span>
              <span className="text-emerald-400 font-bold">24 Columns / 450 Rows</span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center font-mono text-[10px]">
              <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-400/30">
                <div className="text-emerald-300 font-bold">수식 계산값</div>
                <div className="text-white text-xs mt-0.5">SUM / VLOOKUP</div>
              </div>
              <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-400/30">
                <div className="text-blue-300 font-bold">셀 서식 규격</div>
                <div className="text-white text-xs mt-0.5">₩ 통화 / 날짜</div>
              </div>
              <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-400/30">
                <div className="text-purple-300 font-bold">시트 개수</div>
                <div className="text-white text-xs mt-0.5">총 8개 워크시트</div>
              </div>
            </div>

            <div className="text-[10px] font-mono text-slate-400 text-center">
              스프레드시트 구조 파싱 완료 · 인쇄 레이아웃 준비 완료
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">데이터 손실 위험</span>
            <span className="text-emerald-400 font-bold">DATA INTEGRITY CHECKED</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">파싱 열 개수</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">24 COLUMNS</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">수식 자동 계산</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">CACHED VALUES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">파싱 소요 시간</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">HTTPS · ~1H</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] ExcelToPdfFitPageScaleViewer
 * - 텍스트: 열 너비 합산 및 A4 인쇄 폭 자동 맞춤.
 * - 시각화: 가로로 긴 24개 열 ➔ A4 가로(Landscape) 1페이지 폭 자동 맞춤(Fit-to-Page)
 */
export const ExcelToPdfFitPageScaleViewer: React.FC = () => {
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
          <Maximize2 className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            FIT-TO-PAGE SMART SCALE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          A4 LANDSCAPE AUTO-ADAPT
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <ArrowRightLeft className="w-3.5 h-3.5 text-blue-400" />
              가로 열 잘림 방어 (Fit-to-Page 스마트 스케일링)
            </span>
            <span className="font-mono text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/30">
              FIT TO PAGE
            </span>
          </div>

          {/* 열 잘림 vs 자동 맞춤 비교 시뮬레이션 */}
          <div className="space-y-2 my-auto">
            {/* 일반 타 변환기 열 잘림 사고 */}
            <div className="p-2 rounded-lg bg-rose-950/20 border border-rose-500/30 font-mono text-[10px]">
              <div className="flex items-center justify-between text-rose-400 mb-0.5">
                <span>일반 변환기 (폭 초과로 우측 열 2페이지로 잘림)</span>
                <span className="font-bold">우측 8열 잘림 사고 발생</span>
              </div>
              <p className="text-rose-200/60 line-through">
                [A열 ~ P열만 인쇄됨] ... [Q열 ~ X열은 뒷장에 흉하게 분할 출력]
              </p>
            </div>

            {/* 스냅컷 스마트 Fit-to-Page 완벽 수용 */}
            <div className="p-2 rounded-lg bg-blue-500/15 border border-blue-400/50 font-mono text-[11px] shadow-inner">
              <div className="flex items-center justify-between text-blue-300 font-bold mb-0.5">
                <span>스냅컷 스마트 스케일링 (A4 가로 1페이지 폭 맞춤 수용)</span>
                <span className="text-emerald-400 font-bold">24열 한 화면 인쇄</span>
              </div>
              <p className="text-white font-bold">
                A열부터 X열까지 잘림을 줄여 A4 1페이지 폭에 맞춰 정렬.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">인쇄 방향 최적화</span>
            <span className="text-emerald-400 font-bold">AUTO LANDSCAPE 297mm</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">열 잘림 방어율</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">FIT TO WIDTH</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">인쇄 용지 규격</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">A4 LANDSCAPE</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">스케일 비율</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">85% OPTIMAL</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] ExcelToPdfGridlineRenderViewer
 * - 텍스트: 셀 테두리 선 및 회계 서식 서브픽셀 캔버스 인쇄.
 * - 시각화: 회계 통화(\), 천 단위 콤마, 셀 테두리 격자선 300 DPI 벡터 인쇄 조판
 */
export const ExcelToPdfGridlineRenderViewer: React.FC = () => {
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
          <Grid className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ACCOUNTING GRIDLINE RENDER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          300 DPI CRISP LINES
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Grid className="w-3.5 h-3.5 text-cyan-400" />
              회계 격자선 및 통화 기호 벡터 렌더링
            </span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
              VECTOR GRID
            </span>
          </div>

          {/* 회계 격자선 렌더링 시뮬레이션 */}
          <div className="space-y-1.5 my-auto">
            <div className="p-2 rounded-lg bg-black/60 border border-cyan-500/40 font-mono text-[10px]">
              <div className="grid grid-cols-4 gap-1 bg-cyan-500/20 p-1 rounded text-cyan-300 font-bold border-b border-cyan-500/30">
                <span>계정과목</span>
                <span className="text-right">전기 실적</span>
                <span className="text-right">당기 실적</span>
                <span className="text-right">증감율</span>
              </div>
              <div className="grid grid-cols-4 gap-1 p-1 text-slate-200 border-b border-white/5">
                <span>영업이익</span>
                <span className="text-right">₩ 1,240,000,000</span>
                <span className="text-right text-emerald-400 font-bold">₩ 1,890,000,000</span>
                <span className="text-right text-cyan-300">+52.4%</span>
              </div>
              <div className="grid grid-cols-4 gap-1 p-1 text-slate-200">
                <span>당기순이익</span>
                <span className="text-right">₩ 980,000,000</span>
                <span className="text-right text-emerald-400 font-bold">₩ 1,510,000,000</span>
                <span className="text-right text-cyan-300">+54.1%</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>통화 기호(\) 및 천 단위 구분 쉼표 최대한 보존</span>
              <span className="text-emerald-400 font-bold">인쇄 번짐 0%</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">선명도 규격</span>
            <span className="text-emerald-400 font-bold">300 DPI COMMERCIAL AUDIT READY</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">격자선 두께</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">0.5pt HAIRLINE</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">통화 서식 보존</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">FORMAT MATCHED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">인쇄 적합성</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">FINANCIAL GRADE</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] ExcelToPdfHeaderRepeatViewer
 * - 텍스트: 시트 분할 및 헤더 반복 인쇄 고정.
 * - 시각화: 10페이지에 달하는 대형 시트 인쇄 시 매 페이지마다 1행 타이틀 헤더 자동 반복
 */
export const ExcelToPdfHeaderRepeatViewer: React.FC = () => {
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
          <Repeat className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            HEADER ROW AUTO REPEAT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          REPEAT ON EVERY PAGE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Repeat className="w-3.5 h-3.5 text-amber-400" />
              다중 페이지 인쇄 시 헤더 행 고정 인쇄
            </span>
            <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              PINNED ROW 1
            </span>
          </div>

          {/* 헤더 반복 인쇄 시뮬레이션 */}
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 my-auto flex items-center justify-between">
            <div className="space-y-1">
              <div className="text-[11px] font-bold text-white flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                2페이지 이후에도 표 제목줄(Header) 자동 유지
              </div>
              <p className="text-[10px] font-mono text-slate-300">
                수백 줄의 거래 내역서를 출력해도 어떤 열이 무슨 데이터인지 즉시 식별 가능
              </p>
              <div className="text-[9px] font-mono text-amber-300">
                A4 하단 쪽 번호(Page Numbers, 1/8) 자동 인쇄
              </div>
            </div>
            <div className="px-3 py-2 rounded-lg bg-amber-500/20 border border-amber-400/40 text-center font-mono shrink-0">
              <div className="text-[9px] text-amber-300 font-bold">헤더 반복</div>
              <div className="text-xs font-black text-white mt-0.5">8 PAGES OK</div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">보고서 가독성 품질</span>
            <span className="text-emerald-400 font-bold">EXECUTIVE REPORT READY</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">고정된 헤더 행</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">ROW 1 LOCKED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">페이지 번호 삽입</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">AUTO PAGINATION</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">분할 무결성</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">CLEAN ROW BREAK</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] ExcelToPdfInstantExportViewer
 * - 텍스트: 열 잘림 0% A4 맞춤형 클린 벡터 PDF 즉시 사출.
 * - 시각화: 완벽하게 여백과 열이 정돈된 인쇄용 표준 PDF 문서 즉시 사출
 */
export const ExcelToPdfInstantExportViewer: React.FC = () => {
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
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            EXCEL PDF EXPORT READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          COLUMNS FIT TO PAGE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/90 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Download className="w-3.5 h-3.5 text-emerald-400" />
              2026_연간재무제표_결산보고서_인쇄완결.pdf
            </span>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
              A4 LANDSCAPE READY
            </span>
          </div>

          {/* 사출 완료 카드 */}
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 my-auto flex items-center justify-between">
            <div className="space-y-1">
              <div className="text-[11px] font-bold text-white flex items-center gap-1.5">
                <FileCheck className="w-3.5 h-3.5 text-emerald-400" />
                A4 가로 1페이지 맞춤형 인쇄 표준 PDF 사출
              </div>
              <p className="text-[10px] font-mono text-slate-300">
                24개 열 전체가 가로 1페이지 폭에 맞춤 출력되어 분할 인쇄 위험 완전 차단
              </p>
              <div className="text-[9px] font-mono text-emerald-400">
                워터마크 0% · 광고 0% · 회계감사 및 주주총회 보고용 최고 등급
              </div>
            </div>
            <div className="px-3 py-2 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-center font-mono shrink-0">
              <div className="text-[9px] text-emerald-300 font-bold">인쇄 적합성</div>
              <div className="text-xs font-black text-white mt-0.5">GRADE A+</div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">서버 변환 처리</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              변환 완료 (HTTPS 암호화 · 약 1시간 후 자동 삭제)
            </span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">변환 페이지</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">8 PAGES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">열 잘림 방어율</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">100.0% COMPLETE</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">보안 등급</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">HTTPS · 1H DELETE</div>
        </div>
      </div>
    </div>
  );
};
