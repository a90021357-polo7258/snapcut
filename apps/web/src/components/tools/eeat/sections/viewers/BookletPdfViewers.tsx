// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/BookletPdfViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR booklet-pdf
// Injected by: Antigravity Universal PDF Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  FileText, 
  BookMarked, 
  Download, 
  CheckCircle2, 
  ShieldCheck, 
  Layers, 
  Printer, 
  Scissors, 
  FileCheck 
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] BookletPdfSequentialInspectViewer
 * - 텍스트: 순차 페이지 원고 보안 격리 마운트 및 소책자 중철 배장 분석.
 * - 시각화: 16페이지 사보/매뉴얼(2026_회사소개서_소책자_원고.pdf) 순차 페이지 ➔ 중철 제본 변환 필요성 감지
 */
export const BookletPdfSequentialInspectViewer: React.FC = () => {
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
          <BookOpen className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            BOOKLET MANUSCRIPT SCANNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          16 PAGES (4-PAGE MULTIPLE OK)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              2026_회사소개서_소책자_원고.pdf
            </span>
            <span className="font-mono text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/30">
              SEQUENTIAL 1~16p
            </span>
          </div>

          {/* 원고 검증 리스트 */}
          <div className="space-y-1.5 my-auto">
            <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-[11px] text-slate-300 font-medium">총 페이지 수량 (4의 배수 여부)</span>
              <span className="font-mono text-[10px] text-emerald-400 font-bold bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/30">
                16 Pages (4의 배수 규격)
              </span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-[11px] text-slate-300 font-medium">필요 A4 양면 인쇄 용지</span>
              <span className="font-mono text-[10px] text-blue-400 font-bold">
                단 4장 (A4 4장 ➔ 16p 책자)
              </span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-[11px] text-slate-300 font-medium">제본 형태</span>
              <span className="font-mono text-[10px] text-amber-400 font-bold bg-amber-500/20 px-2 py-0.5 rounded border border-amber-500/30">
                중철 제본 (Saddle Stitch)
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">배장 엔진 상태</span>
            <span className="text-emerald-400 font-bold">IMPOSITION CALCULATION READY</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">총 페이지</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">16 PAGES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">필요 용지</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">4 SHEETS</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">페이지 적합도</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">4x MULTIPLE OK</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] BookletPdfSpreadImpositionViewer
 * - 텍스트: 마주보는 스프레드 배장(Imposition) 매핑.
 * - 시각화: [16p + 1p] (겉표지), [2p + 15p] (안쪽 표지), [14p + 3p] 스프레드 페어링 알고리즘
 */
export const BookletPdfSpreadImpositionViewer: React.FC = () => {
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
          <BookMarked className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SPREAD IMPOSITION MAPPING
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          8 SPREADS PAIRED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              시트 1 (겉표지) 배장 레이아웃
            </span>
            <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              SHEET 1 : [16p + 1p]
            </span>
          </div>

          {/* 스프레드 페어 시각화 */}
          <div className="relative bg-white/5 border border-white/10 rounded-xl p-2.5 my-auto flex items-center justify-center gap-2">
            {/* 좌측 (16p 뒤표지) */}
            <div className="flex-1 aspect-[3/4] max-h-20 bg-black/60 border border-amber-400/60 rounded flex flex-col items-center justify-center">
              <span className="text-[11px] font-mono font-black text-amber-300">Page 16</span>
              <span className="text-[9px] text-slate-400">뒤표지 (Back Cover)</span>
            </div>

            {/* 중앙 접지선 점선 */}
            <div className="h-20 border-r-2 border-dashed border-rose-500/80 mx-1 flex items-center justify-center">
              <span className="text-[8px] font-mono text-rose-400 bg-black/80 px-1 py-0.5 rounded -rotate-90">
                FOLD
              </span>
            </div>

            {/* 우측 (1p 앞표지) */}
            <div className="flex-1 aspect-[3/4] max-h-20 bg-black/60 border border-amber-400/60 rounded flex flex-col items-center justify-center">
              <span className="text-[11px] font-mono font-black text-amber-300">Page 1</span>
              <span className="text-[9px] text-slate-400">앞표지 (Front Cover)</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">뒷면 자동 매칭</span>
            <span className="text-amber-300 font-bold">Sheet 1 Back ➔ [2p + 15p]</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">스프레드 쌍</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">8 PAIRS</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-amber-300">인쇄 모드</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">DUPLEX FLIP</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">중철 규격</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">SADDLE STITCH</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] BookletPdfFoldCreaseViewer
 * - 텍스트: 중앙 접지선(Spine Crease) 및 크립(Creep) 여백 보정.
 * - 시각화: 여러 장 겹쳤을 때 안쪽 페이지가 밖으로 밀려나는 현상을 방지하는 자동 크립 보정
 */
export const BookletPdfFoldCreaseViewer: React.FC = () => {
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
          <Scissors className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            CREEP & SPINE COMPENSATOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          AUTO-CREEP: 0.15mm / SHEET
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              중앙 접지선 및 크립 보정 시뮬레이션
            </span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
              CENTER ALIGNED
            </span>
          </div>

          {/* 크립 보정 다이어그램 */}
          <div className="space-y-1.5 my-auto font-mono text-[10px]">
            <div className="p-2 rounded-xl bg-black/60 border border-white/5 space-y-1 text-slate-300">
              <div className="flex justify-between text-cyan-300">
                <span>안쪽 페이지 밀림 현상 (Creep):</span>
                <span className="text-emerald-400 font-bold">보정 활성화</span>
              </div>
              <div className="text-slate-400 text-[9px]">
                용지 4장 중첩에 따른 안쪽 8/9페이지 내측 마진 0.6mm 미세 이동
              </div>
            </div>

            <div className="flex items-center justify-between px-2 py-1 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-200">
              <span>제본 후 절단선 정렬:</span>
              <span className="font-bold text-emerald-400">EDGE FLUSH ALIGNED</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">스테이플러 가이드라인</span>
            <span className="text-cyan-400 font-bold">2-POINT STITCH MARKERS ON</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">크립 보정량</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">0.60 mm</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-cyan-300">단면 정렬</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">FLUSH EDGE</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">인쇄 정밀도</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">0.1 pt</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] BookletPdfDuplexBakeViewer
 * - 텍스트: A4 용지 1장에 4개 페이지(앞면 2p, 뒷면 2p) 단축 중철 바이트 스트림 패키징.
 * - 시각화: 일반 프린터의 "양면 인쇄 (짧은 쪽으로 넘김 / Flip on Short Edge)" 표준 완벽 호환 베이킹
 */
export const BookletPdfDuplexBakeViewer: React.FC = () => {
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
          <Layers className="w-3.5 h-3.5 text-purple-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            DUPLEX SHORT-EDGE BAKER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          4 SHEETS (8 DUPLEX SIDES)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              양면 인쇄 바이트 스트림 합성
            </span>
            <span className="font-mono text-[10px] text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/30">
              SHORT-EDGE FLIP
            </span>
          </div>

          {/* 양면 인쇄 순서 안내 */}
          <div className="space-y-1.5 my-auto font-mono text-[10px]">
            <div className="p-2 rounded-xl bg-black/60 border border-white/5 space-y-1 text-slate-300">
              <div className="flex justify-between text-purple-300">
                <span>시트 1: 앞면 [16p + 1p]</span>
                <span className="text-emerald-400">뒷면 [2p + 15p]</span>
              </div>
              <div className="flex justify-between text-purple-300">
                <span>시트 2: 앞면 [14p + 3p]</span>
                <span className="text-emerald-400">뒷면 [4p + 13p]</span>
              </div>
              <div className="text-slate-400 text-[9px]">
                일반 가정/사무용 복합기 양면 인쇄 표준 지원
              </div>
            </div>

            <div className="flex items-center justify-between px-2 py-1 rounded bg-purple-500/10 border border-purple-500/20 text-purple-200">
              <span>용지 넘김 규격:</span>
              <span className="font-bold text-emerald-400">FLIP ON SHORT EDGE</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">소책자 제본 편의성</span>
            <span className="text-purple-300 font-bold">인쇄 후 반으로 접기만 하면 끝</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">최종 시트</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">4 SHEETS</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">양면 페이지</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">8 SPREADS</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">프린터 호환</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">UNIVERSAL</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] BookletPdfInstantExportViewer
 * - 텍스트: 접어서 가운데 철심만 박으면 즉시 책이 되는 중철 소책자 완결 PDF 즉시 사출.
 * - 시각화: 중철 소책자 완결 인증 배지, 원클릭 사출 다운로드
 */
export const BookletPdfInstantExportViewer: React.FC = () => {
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
            BOOKLET READY FOR BINDING
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          16P ➔ 4 SHEETS DUPLEX
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-emerald-400" />
              회사소개서_중철소책자_완료.pdf
            </span>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/40 font-bold">
              PRINT & FOLD
            </span>
          </div>

          {/* 인증 배지 및 스펙 */}
          <div className="space-y-2 py-1">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                마주보는 스프레드(16p+1p 등) 자동 배장
              </span>
              <span className="font-mono font-bold text-emerald-400">IMPOSED</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Scissors className="w-3.5 h-3.5 text-cyan-400" />
                자동 크립(0.6mm) 및 중앙 접지선 정렬
              </span>
              <span className="font-mono font-bold text-cyan-400">COMPENSATED</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Printer className="w-3.5 h-3.5 text-purple-400" />
                A4 양면 인쇄 후 즉시 중철 제본 가능
              </span>
              <span className="font-mono font-bold text-purple-400">READY</span>
            </div>
          </div>

          <div className="pt-2">
            <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs tracking-wider shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer">
              <Download className="w-4 h-4" />
              소책자 PDF 원클릭 다운로드
            </button>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">최종 용지</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">4장 (A4)</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">제본 형태</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">중철 (STITCH)</div>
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
export const BookletPdfExportViewer = BookletPdfInstantExportViewer;
export const BookletPdfInspectViewer = BookletPdfSequentialInspectViewer;
export const BookletPdfSpreadViewer = BookletPdfSpreadImpositionViewer;
export const BookletPdfFoldViewer = BookletPdfFoldCreaseViewer;
export const BookletPdfBakeViewer = BookletPdfDuplexBakeViewer;
