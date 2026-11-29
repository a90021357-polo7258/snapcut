// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/PdfToExcelViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR pdf-to-excel
// Injected by: Antigravity Universal PDF to Excel Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileSpreadsheet, 
  FileText, 
  Grid, 
  Layers, 
  Calculator, 
  CheckCircle2, 
  ShieldCheck, 
  Download, 
  Binary
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] PdfToExcelBorderDetectViewer
 * - 텍스트: 표 경계선 및 교차점 좌표 감지.
 * - 시각화: PDF 문서 내 수평선과 수직선 벡터 교차점을 정밀 감지하여 표 격자선 1:1 인식
 */
export const PdfToExcelBorderDetectViewer: React.FC = () => {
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
          <Grid className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            VECTOR GRIDLINE INTERSECTION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          48 INTERSECTIONS LOCKED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              2026_법인세금계산서_목록.pdf
            </span>
            <span className="font-mono text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/30">
              GRID DETECTED
            </span>
          </div>

          {/* 벡터 격자선 분석 시뮬레이션 */}
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 my-auto space-y-2">
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-slate-400">수평/수직 벡터 선 교차점 분석:</span>
              <span className="text-emerald-400 font-bold">48개 꼭짓점(Nodes) 검출</span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center font-mono text-[10px]">
              <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-400/30">
                <div className="text-blue-300 font-bold">수평 벡터 선</div>
                <div className="text-white text-xs mt-0.5">14 LINES</div>
              </div>
              <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-400/30">
                <div className="text-emerald-300 font-bold">수직 벡터 선</div>
                <div className="text-white text-xs mt-0.5">8 LINES</div>
              </div>
              <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-400/30">
                <div className="text-purple-300 font-bold">인식된 셀 개수</div>
                <div className="text-white text-xs mt-0.5">35 CELLS</div>
              </div>
            </div>

            <div className="text-[10px] font-mono text-slate-400 text-center">
              단순 텍스트 뭉치가 아닌 정확한 2D 행/열 격자 매트릭스로 변환 준비 완료
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">테두리 없는 투명 표 감지</span>
            <span className="text-emerald-400 font-bold">WHITESPACE HEURISTIC ACTIVE</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">검출된 셀 개수</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">35 CELLS</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">격자선 인식률</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">100.0% EXACT</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">분석 속도</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">HTTPS · ~1H</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] PdfToExcelTextBindViewer
 * - 텍스트: 2D 바운딩 박스 기반 셀 텍스트 매핑.
 * - 시각화: PDF 텍스트 조각들을 정확한 Row/Column 셀 내부 좌표로 1:1 바인딩
 */
export const PdfToExcelTextBindViewer: React.FC = () => {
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
          <Layers className="w-3.5 h-3.5 text-indigo-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            CELL COORDINATE TEXT BINDING
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          ROW/COL SYNCED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-indigo-400" />
              셀 좌표별 텍스트 바운딩 박스 정합
            </span>
            <span className="font-mono text-[10px] text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/30">
              CLEAN CELL GRID
            </span>
          </div>

          {/* 셀 바인딩 시뮬레이션 */}
          <div className="space-y-1.5 my-auto font-mono text-[10px]">
            <div className="p-2 rounded-lg bg-black/60 border border-indigo-500/40">
              <div className="grid grid-cols-3 gap-1 bg-indigo-500/20 p-1 rounded text-indigo-300 font-bold border-b border-indigo-500/30">
                <span>[A열] 품목코드</span>
                <span>[B열] 공급가액</span>
                <span className="text-right">[C열] 세액(10%)</span>
              </div>
              <div className="grid grid-cols-3 gap-1 p-1 text-slate-200 border-b border-white/5">
                <span className="text-blue-300">ITEM-2026-A1</span>
                <span>₩ 10,000,000</span>
                <span className="text-right text-emerald-400">₩ 1,000,000</span>
              </div>
              <div className="grid grid-cols-3 gap-1 p-1 text-slate-200">
                <span className="text-blue-300">ITEM-2026-B2</span>
                <span>₩ 25,000,000</span>
                <span className="text-right text-emerald-400">₩ 2,500,000</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>표 경계와 셀 열 구조를 깔끔하게 분리</span>
              <span className="text-emerald-400 font-bold">1:1 좌표 매핑</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">다국어 글자 인코딩</span>
            <span className="text-indigo-400 font-bold">UTF-8 UNICODE PRESERVED</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">바인딩된 텍스트</div>
          <div className="text-xs font-black font-mono text-indigo-400 mt-0.5">35 ENTRIES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">옆 셀 침범 방어</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">GRID ALIGNED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">위치 정합도</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">0.1px SUB-PIXEL</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] PdfToExcelMergeRebuildViewer
 * - 텍스트: 셀 병합(Merge Cells) 및 계층 구조 복원.
 * - 시각화: 다중 행/열에 걸친 병합 셀(Merge Cells) 규칙을 XLSX 네이티브 mergeCells 스키마로 복원
 */
export const PdfToExcelMergeRebuildViewer: React.FC = () => {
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
            XLSX MERGE CELLS RESTORATION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          COMPLEX MERGE PRESERVED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Grid className="w-3.5 h-3.5 text-cyan-400" />
              복합 셀 병합 구조 복원
            </span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
              MERGE RULE SYNC
            </span>
          </div>

          {/* 셀 병합 시뮬레이션 */}
          <div className="space-y-2 my-auto font-mono text-[10px]">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <div className="p-1 rounded bg-cyan-500/20 border border-cyan-400/40 text-center font-bold text-cyan-200">
                [A1:C1 병합 헤더] 2026년도 상반기 법인 총매출 결산표
              </div>
              <div className="grid grid-cols-3 gap-1 text-center text-slate-300 pt-1">
                <span className="p-1 rounded bg-black/40 border border-white/10">1분기: ₩120M</span>
                <span className="p-1 rounded bg-black/40 border border-white/10">2분기: ₩145M</span>
                <span className="p-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold">합계: ₩265M</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>병합 해제 시 데이터 누락을 줄이는 스키마 변환</span>
              <span className="text-cyan-400 font-bold">OpenXML Compliant</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">다중 병합 셀 오차율</span>
            <span className="text-emerald-400 font-bold">CLEAN CELL MERGE</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">복원된 병합 셀</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">8 MERGES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">계층 구조 정합</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">CELL MATCHED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">스프레드시트 규격</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">EXCEL 365</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] PdfToExcelNumericCastViewer
 * - 텍스트: 수치 데이터 자동 타입 캐스팅.
 * - 시각화: 단순 문자열로 굳어 있던 통화/숫자 데이터를 엑셀 수치(Number) 타입으로 자동 캐스팅
 */
export const PdfToExcelNumericCastViewer: React.FC = () => {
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
          <Calculator className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            NUMERIC TYPE CASTING & FORMULA
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          READY FOR =SUM()
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Calculator className="w-3.5 h-3.5 text-amber-400" />
              문자열 ➔ 숫자(Numeric) 자동 변환
            </span>
            <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              TYPE-SAFE CAST
            </span>
          </div>

          {/* 수치 캐스팅 전후 비교 시뮬레이션 */}
          <div className="space-y-2 my-auto">
            {/* 일반 타 뷰어 단순 텍스트 긁기 (수식 불가) */}
            <div className="p-2 rounded-lg bg-white/5 border border-white/10 font-mono text-[10px]">
              <div className="flex items-center justify-between text-rose-400 mb-0.5">
                <span>단순 텍스트 추출 (수식 불가 에러)</span>
                <span className="font-bold">#VALUE! 계산 불가</span>
              </div>
              <p className="text-slate-400 line-through">
                셀 값: "'12,500,000" (문자열 취급되어 덧셈 불가)
              </p>
            </div>

            {/* 스냅컷 순수 수치 캐스팅 (실시간 수식 가능) */}
            <div className="p-2 rounded-lg bg-amber-500/15 border border-amber-400/50 font-mono text-[11px] shadow-inner">
              <div className="flex items-center justify-between text-amber-300 font-bold mb-0.5">
                <span>스냅컷 수치 캐스팅 (Number 타입 + ₩ 통화 서식)</span>
                <span className="text-emerald-400 font-bold">=SUM(B2:B10) 연산 지원</span>
              </div>
              <p className="text-white font-bold">
                셀 값: 12500000 (순수 숫자 데이터) ➔ 화면 표시: ₩12,500,000
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">엑셀 수식 연산 준비</span>
            <span className="text-emerald-400 font-bold">READY FOR EXCEL CALCULATIONS</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">캐스팅된 수치</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">NUMERIC CELL</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">수식 계산 지원</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">SUM / AVERAGE</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">통화 서식 동기화</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">KRW / USD / EUR</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] PdfToExcelInstantExportViewer
 * - 텍스트: `=SUM` 등 실시간 수식 연산 가능한 네이티브 XLSX 스프레드시트 즉시 사출.
 * - 시각화: 수치와 표 서식이 살아있는 완벽한 MS Excel (.xlsx) 파일 즉시 사출
 */
export const PdfToExcelInstantExportViewer: React.FC = () => {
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
            XLSX SPREADSHEET READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          EXCEL NATIVE SPREADSHEET
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/90 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Download className="w-3.5 h-3.5 text-emerald-400" />
              2026_법인세금계산서_목록_스프레드시트.xlsx
            </span>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
              XLSX PACKAGED
            </span>
          </div>

          {/* 사출 완료 카드 */}
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 my-auto flex items-center justify-between">
            <div className="space-y-1">
              <div className="text-[11px] font-bold text-white flex items-center gap-1.5">
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
                수식 연산 가능한 네이티브 Excel 파일 완성
              </div>
              <p className="text-[10px] font-mono text-slate-300">
                PDF 고정 표 ➔ 셀별 행/열 분리 및 =SUM 실시간 수식 연산 지원 XLSX 복원
              </p>
              <div className="text-[9px] font-mono text-emerald-400">
                워터마크 없음 · 주요 스프레드시트 폭넓은 호환
              </div>
            </div>
            <div className="px-3 py-2 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-center font-mono shrink-0">
              <div className="text-[9px] text-emerald-300 font-bold">호환성</div>
              <div className="text-xs font-black text-white mt-0.5">XLSX READY</div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">HTTPS 암호화 보호</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              HTTPS 암호화 · 약 1시간 후 삭제
            </span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">변환된 셀 개수</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">35 CELLS</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">수식 연산 지원</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">EDITABLE</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">변환 속도</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">0.05s INSTANT</div>
        </div>
      </div>
    </div>
  );
};
