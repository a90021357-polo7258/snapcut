// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/PdfToWordViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR pdf-to-word
// Injected by: Antigravity Universal PDF to Word Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  FileCode2, 
  Table2, 
  Type, 
  Image as ImageIcon, 
  CheckCircle2, 
  ShieldCheck, 
  Download, 
  Edit3
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] PdfToWordObjectParseViewer
 * - 텍스트: PDF 객체 트리 분석 및 콘텐츠 분해.
 * - 시각화: 수정 불가 잠긴 계약서 PDF (12 Pages) 텍스트 런(Text Runs), 표, 이미지 벡터 트리 분해
 */
export const PdfToWordObjectParseViewer: React.FC = () => {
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
          <FileCode2 className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PDF OBJECT TREE DECOMPOSE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          12 PAGES DECONSTRUCTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              2026_업무위탁계약서_고정본.pdf
            </span>
            <span className="font-mono text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/30">
              LOCKED ➔ EDITABLE
            </span>
          </div>

          {/* 객체 트리 분해 시뮬레이션 */}
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 my-auto space-y-2">
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-slate-400">PDF 객체 스트림 분해:</span>
              <span className="text-emerald-400 font-bold">148 텍스트 런 / 6개 표 / 4개 이미지</span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center font-mono text-[10px]">
              <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-400/30">
                <div className="text-blue-300 font-bold">텍스트 런</div>
                <div className="text-white text-xs mt-0.5">148개 단락</div>
              </div>
              <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-400/30">
                <div className="text-emerald-300 font-bold">표 그리드</div>
                <div className="text-white text-xs mt-0.5">6개 테이블</div>
              </div>
              <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-400/30">
                <div className="text-purple-300 font-bold">벡터/이미지</div>
                <div className="text-white text-xs mt-0.5">4개 애셋</div>
              </div>
            </div>

            <div className="text-[10px] font-mono text-slate-400 text-center">
              워드프로세서 네이티브 단락 XML 스키마로 1:1 디코딩 완료
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">HTTPS 암호화 보호</span>
            <span className="text-emerald-400 font-bold">HTTPS · ~1H AUTO-DELETE</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">분해된 페이지</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">12 PAGES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">텍스트 블록 정밀도</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">RECOVERED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">처리 속도</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">SERVER PROCESSED</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] PdfToWordTableRebuildViewer
 * - 텍스트: 네이티브 워드 표(Table) 그리드 복원.
 * - 시각화: PDF 고정 선/텍스트 ➔ MS Word 편집 가능한 네이티브 표 그리드 100% 복원
 */
export const PdfToWordTableRebuildViewer: React.FC = () => {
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
          <Table2 className="w-3.5 h-3.5 text-indigo-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            NATIVE WORD TABLE RECONSTRUCT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          EDITABLE CELLS
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Table2 className="w-3.5 h-3.5 text-indigo-400" />
              워드 네이티브 표 그리드 변환
            </span>
            <span className="font-mono text-[10px] text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/30">
              6 TABLES RESTORED
            </span>
          </div>

          {/* 표 복원 시뮬레이션 */}
          <div className="space-y-1.5 my-auto">
            <div className="p-2 rounded-lg bg-black/60 border border-indigo-500/40 font-mono text-[10px]">
              <div className="grid grid-cols-3 gap-1 bg-indigo-500/20 p-1 rounded text-indigo-300 font-bold border-b border-indigo-500/30">
                <span>용역 항목</span>
                <span className="text-center">수량/기간</span>
                <span className="text-right">계약 금액</span>
              </div>
              <div className="grid grid-cols-3 gap-1 p-1 text-slate-200 border-b border-white/5">
                <span>클라우드 유지보수</span>
                <span className="text-center">12개월</span>
                <span className="text-right text-emerald-400">₩ 24,000,000</span>
              </div>
              <div className="grid grid-cols-3 gap-1 p-1 text-slate-200">
                <span>보안 관제 서비스</span>
                <span className="text-center">연중무휴</span>
                <span className="text-right text-emerald-400">₩ 12,000,000</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>테두리 스타일 & 셀 음영 1:1 보존</span>
              <span className="text-indigo-400 font-bold">마우스 커서 타이핑 지원</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">셀 깨짐 위험</span>
            <span className="text-emerald-400 font-bold">0% BROKEN CELLS</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">복원된 표 개수</div>
          <div className="text-xs font-black font-mono text-indigo-400 mt-0.5">6 TABLES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">셀 편집 가능성</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">EDITABLE</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">정렬 규칙</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">WORD XML COMPAT</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] PdfToWordParagraphFlowViewer
 * - 텍스트: 문맥 기반 단락(Paragraph) 텍스트 흐름 복원.
 * - 시각화: 줄마다 뚝뚝 끊기던 PDF 텍스트 ➔ 자연스럽게 이어지는 워드 단락 문맥 정돈
 */
export const PdfToWordParagraphFlowViewer: React.FC = () => {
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
          <Type className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PARAGRAPH FLOW RESTORATION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          NO UNWANTED LINE BREAKS
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Type className="w-3.5 h-3.5 text-cyan-400" />
              문맥 단락(Paragraph) 자동 연결
            </span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
              SMART REFLOW
            </span>
          </div>

          {/* 줄바꿈 연결 전후 비교 */}
          <div className="space-y-2 my-auto">
            {/* 끊어진 원본 PDF 텍스트 */}
            <div className="p-2 rounded-lg bg-white/5 border border-white/10 font-mono text-[10px]">
              <span className="text-rose-400 block mb-0.5">단순 복사 시 줄마다 강제 개행 발생 (편집 불편)</span>
              <p className="text-slate-400 line-through">
                본 계약의 유효기간은 체결일로부터 1년간으로<br />
                하며, 만료 1개월 전 서면 통지가 없는 한<br />
                동일한 조건으로 자동 연장된다.
              </p>
            </div>

            {/* 자연스럽게 연결된 워드 단락 */}
            <div className="p-2 rounded-lg bg-cyan-500/15 border border-cyan-400/50 font-mono text-[11px] shadow-inner">
              <span className="text-cyan-300 font-bold block mb-0.5">워드 네이티브 단락 (단일 P 태그 연결)</span>
              <p className="text-white font-bold leading-relaxed">
                본 계약의 유효기간은 체결일로부터 1년간으로 하며, 만료 1개월 전 서면 통지가 없는 한 동일한 조건으로 자동 연장된다.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">글꼴 크기·굵기 1:1 보존</span>
            <span className="text-emerald-400 font-bold">STYLE PRESERVED</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">정리된 강제 개행</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">84 BREAKS REMOVED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">단락 연결 완성도</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">NATURAL FLOW</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">타이포그래피 동기화</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">WORD STYLE MAPPED</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] PdfToWordImageAnchorViewer
 * - 텍스트: 원본 이미지 및 인라인 그래픽 레이아웃 앵커링.
 * - 시각화: 삽입된 로고, 인장, 다이어그램 워드 인라인 이미지 앵커링 및 여백 동기화
 */
export const PdfToWordImageAnchorViewer: React.FC = () => {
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
          <ImageIcon className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            IMAGE & GRAPHIC ANCHORING
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          INLINE ANCHORED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <ImageIcon className="w-3.5 h-3.5 text-amber-400" />
              로고 및 그래픽 인라인 앵커링
            </span>
            <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              POSITION ALIGNED
            </span>
          </div>

          {/* 인라인 이미지 앵커링 시뮬레이션 */}
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 my-auto flex items-center justify-between">
            <div className="space-y-1">
              <div className="text-[11px] font-bold text-white flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                회사 로고 및 도장 이미지 위치 정렬
              </div>
              <p className="text-[10px] font-mono text-slate-300">
                본문 텍스트 수정 시에도 이미지가 엉뚱한 페이지로 튕겨 나가지 않도록 Word 인라인 앵커(/wp:inline)로 결속
              </p>
              <div className="text-[9px] font-mono text-amber-300">
                PNG 이미지 비트맵 최대한 보존
              </div>
            </div>
            <div className="px-3 py-2 rounded-lg bg-amber-500/20 border border-amber-400/40 text-center font-mono shrink-0">
              <div className="text-[9px] text-amber-300 font-bold">앵커링 애셋</div>
              <div className="text-xs font-black text-white mt-0.5">4 ASSETS</div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">텍스트 감싸기 규칙</span>
            <span className="text-emerald-400 font-bold">INLINE TEXT WRAPPING</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">앵커링 이미지</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">4 IMAGES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">이미지 품질</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">HIGH QUALITY</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">레이아웃 안정성</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">ANCHORED</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] PdfToWordInstantExportViewer
 * - 텍스트: 편집 가능한 순수 MS Word (.docx) 즉시 사출.
 * - 시각화: 커서 타이핑 및 재편집 100% 보장되는 완성형 MS Word (.docx) 파일 즉시 사출
 */
export const PdfToWordInstantExportViewer: React.FC = () => {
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
            DOCX EXPORT READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          DOCX EDITABLE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/90 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Download className="w-3.5 h-3.5 text-emerald-400" />
              2026_업무위탁계약서_수정가능.docx
            </span>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
              DOCX PACKAGED
            </span>
          </div>

          {/* 사출 완료 카드 */}
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 my-auto flex items-center justify-between">
            <div className="space-y-1">
              <div className="text-[11px] font-bold text-white flex items-center gap-1.5">
                <Edit3 className="w-3.5 h-3.5 text-emerald-400" />
                완전 편집 가능한 MS Word 문서 변환 완료
              </div>
              <p className="text-[10px] font-mono text-slate-300">
                12페이지 고정 PDF ➔ 문단, 표, 서체가 분해되어 자유롭게 타이핑 수정 가능
              </p>
              <div className="text-[9px] font-mono text-emerald-400">
                주요 문서 편집 프로그램 폭넓은 호환
              </div>
            </div>
            <div className="px-3 py-2 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-center font-mono shrink-0">
              <div className="text-[9px] text-emerald-300 font-bold">호환성</div>
              <div className="text-xs font-black text-white mt-0.5">OPENXML</div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">사내 기밀 데이터 보호</span>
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
          <div className="text-[9px] font-mono text-slate-400">변환 페이지</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">12 PAGES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">편집 가능률</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">EDITABLE</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">변환 소요 시간</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">0.05s INSTANT</div>
        </div>
      </div>
    </div>
  );
};
