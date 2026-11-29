// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/WordToPdfViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR word-to-pdf
// Injected by: Antigravity Universal Word to PDF Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Code, 
  Type, 
  Printer, 
  Link2, 
  CheckCircle2, 
  ShieldCheck, 
  Download, 
  Sparkles,
  Bookmark
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] WordToPdfXmlParseViewer
 * - 텍스트: 인메모리 XML 패키지 및 스타일 시트 파싱.
 * - 시각화: 2026_기업투자설명서_최종본.docx (42 Pages) OpenXML word/document.xml 구조화 및 12개 복합 다중 병합 표 파싱
 */
export const WordToPdfXmlParseViewer: React.FC = () => {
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
          <Code className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            OPENXML DOM PARSER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          42 PAGES PARSED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              2026_기업투자설명서_최종본.docx
            </span>
            <span className="font-mono text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/30">
              DOCX XML PARSED
            </span>
          </div>

          {/* DOCX XML 파싱 시뮬레이션 */}
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 my-auto space-y-2">
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-slate-400">word/document.xml 분석:</span>
              <span className="text-emerald-400 font-bold">128 문단 / 12개 다중 표</span>
            </div>

            {/* XML 트리 스니펫 */}
            <div className="p-2 rounded-lg bg-black/60 border border-white/10 font-mono text-[10px] text-slate-300 space-y-1">
              <div className="text-blue-300">&lt;w:tbl&gt; /* 복합 재무제표 표 구조화 */</div>
              <div className="pl-3 text-slate-400">&lt;w:tr&gt; &lt;w:tcPr&gt;&lt;w:gridSpan val="3"/&gt; (3단 병합 보존)</div>
              <div className="pl-3 text-emerald-400">&lt;w:tc&gt; 매출액: ₩ 14,800,000,000 (완전 정합)</div>
            </div>

            <div className="text-[10px] font-mono text-slate-400">
              셀 병합 테두리 스타일 및 20mm 사방 여백 규칙 정밀 파싱
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">표 레이아웃 틀어짐 위험</span>
            <span className="text-emerald-400 font-bold">0% CELL MISALIGNMENT</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">파싱 페이지</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">42 PAGES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">표 셀 구조 보존</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">12 TABLES MAPPED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">파싱 소요 시간</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">SERVER PROCESSED</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] WordToPdfFontTypoViewer
 * - 텍스트: 글꼴 메트릭스 계산 및 시스템 대체 폰트 정합.
 * - 시각화: 한글/영문 폰트 메트릭스(자간, 장평, 커닝) 계산 및 시스템 대체 폰트 정합으로 줄바꿈 어긋남 방어
 */
export const WordToPdfFontTypoViewer: React.FC = () => {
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
          <Type className="w-3.5 h-3.5 text-indigo-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            FONT METRICS SYNC
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          LINE WRAP PRESERVED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Type className="w-3.5 h-3.5 text-indigo-400" />
              한글/영문 글꼴 메트릭스 & 커닝 정합
            </span>
            <span className="font-mono text-[10px] text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/30">
              TYPO LOCKED
            </span>
          </div>

          {/* 폰트 줄바꿈 보정 시뮬레이션 */}
          <div className="space-y-2 my-auto">
            {/* 일반 타 뷰어 폰트 누락 시 줄바꿈 밀림 현상 */}
            <div className="p-2 rounded-lg bg-rose-950/20 border border-rose-500/30">
              <div className="flex items-center justify-between text-[9px] font-mono text-rose-400 mb-0.5">
                <span>타 변환기 (글꼴 대체 실패로 줄바꿈 밀림)</span>
                <span className="text-rose-400 font-bold">다음 장으로 1줄 넘어감</span>
              </div>
              <p className="text-[10px] font-mono text-rose-200/70 line-through">
                본 계약은 양 당사자의 신의성실에 기초하여 체결되며... (초과 1줄 발생)
              </p>
            </div>

            {/* 스냅컷 정밀 메트릭스 정합 완료본 */}
            <div className="p-2 rounded-lg bg-indigo-500/15 border border-indigo-400/50 shadow-inner">
              <div className="flex items-center justify-between text-[9px] font-mono text-indigo-300 font-bold mb-0.5">
                <span>스냅컷 정밀 폰트 매핑 (Pretendard / Malgun Gothic 정합)</span>
                <span className="text-emerald-400 font-bold">1페이지 레이아웃 유지</span>
              </div>
              <p className="text-[11px] font-mono text-white font-bold tracking-tight">
                본 계약은 양 당사자의 신의성실에 기초하여 체결되며 본문 내 정렬 배치.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">단어 커닝 및 글꼴 자간 오차</span>
            <span className="text-emerald-400 font-bold">0.00% TYPOGRAPHY DRIFT</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">폰트 커닝 오차</div>
          <div className="text-xs font-black font-mono text-indigo-400 mt-0.5">ALIGNED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">줄바꿈 밀림 방어</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">LAYOUT PRESERVED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">지원 서체 라이브러리</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">1,200+ FONTS</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] WordToPdfVectorRenderViewer
 * - 텍스트: Skia/PDFkit 기반 서브픽셀 벡터 캔버스 인쇄.
 * - 시각화: Skia/PDFkit 엔진 기반 서브픽셀 벡터 캔버스 렌더링, 투명도/그라데이션 및 300DPI 인쇄 표준 래스터화
 */
export const WordToPdfVectorRenderViewer: React.FC = () => {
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
          <Printer className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SKIA VECTOR RASTER ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          300 DPI VECTOR
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Printer className="w-3.5 h-3.5 text-cyan-400" />
              서브픽셀 벡터 인쇄 캔버스 조판
            </span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
              SHARP EDGES
            </span>
          </div>

          {/* 벡터 렌더링 시뮬레이션 */}
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 my-auto flex items-center justify-between">
            <div className="space-y-1">
              <div className="text-[11px] font-bold text-white flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                확대해도 선명한 벡터 그래픽
              </div>
              <p className="text-[10px] font-mono text-slate-300">
                문서에 삽입된 회사 로고, 차트, 도형 그래픽 벡터 보존
              </p>
              <div className="text-[9px] font-mono text-cyan-300">
                A4 규격 인쇄 안전선 (Print Bleed) 3mm 오차 보정 완료
              </div>
            </div>
            <div className="px-3 py-2 rounded-lg bg-cyan-500/20 border border-cyan-400/40 text-center font-mono shrink-0">
              <div className="text-[9px] text-cyan-300 font-bold">인쇄 해상도</div>
              <div className="text-xs font-black text-white mt-0.5">300 DPI</div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">인쇄소 상업용 출력 규격</span>
            <span className="text-emerald-400 font-bold">COMMERCIAL PRINT READY</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">인쇄 해상도</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">300 DPI VECTOR</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">도형 투명도 보존</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">ALPHA KEPT</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">렌더링 파이프라인</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">SKIA / PDFKIT</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] WordToPdfLinkAnchorViewer
 * - 텍스트: URL 링크 및 책갈피(Bookmark) 목차 생성.
 * - 시각화: 본문 웹 URL 하이퍼링크 및 목차 페이지 번호 상호 참조 책갈피(Bookmark) 앵커 활성화
 */
export const WordToPdfLinkAnchorViewer: React.FC = () => {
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
          <Link2 className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            BOOKMARK & HYPERLINK ANCHOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          28 LINKS ACTIVE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Bookmark className="w-3.5 h-3.5 text-amber-400" />
              목차 앵커 & 웹 링크 상호 참조 맵
            </span>
            <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              CROSS-REF OK
            </span>
          </div>

          {/* 하이퍼링크 및 책갈피 매핑 시뮬레이션 */}
          <div className="space-y-2 my-auto">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="text-[10px] font-mono text-slate-400">목차 ➔ 페이지 이동 앵커</div>
                <div className="text-[12px] font-bold text-white font-mono flex items-center gap-1.5">
                  <Bookmark className="w-3 h-3 text-amber-400" />
                  제3장 재무현황 및 사업계획 <span className="text-amber-400">➔ P.18 직결</span>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-[9px] font-mono text-amber-300 font-bold">
                1:1 매핑
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="text-[10px] font-mono text-slate-400">외부 웹 URL 하이퍼링크</div>
                <div className="text-[12px] font-bold text-blue-400 font-mono flex items-center gap-1.5">
                  <Link2 className="w-3 h-3" />
                  https://antigravity.io/investor
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-blue-500/20 text-[9px] font-mono text-blue-300 font-bold">
                CLICKABLE
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">각주 및 상호 참조 링크 보존</span>
            <span className="text-emerald-400 font-bold">BOOKMARK NAV READY</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">활성화된 링크수</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">28 LINKS</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">목차 북마크 트리</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">AUTO TREE</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">내비게이션 모드</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">ACROBAT SYNC</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] WordToPdfInstantExportViewer
 * - 텍스트: 인쇄용 표준 PDF 문서 즉시 다운로드.
 * - 시각화: 뷰어별 서식 변형 위험 0%의 무결점 인쇄용 벡터 PDF 즉시 사출
 */
export const WordToPdfInstantExportViewer: React.FC = () => {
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
            VECTOR PDF READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          FORMAT PRESERVED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/90 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Download className="w-3.5 h-3.5 text-emerald-400" />
              2026_기업투자설명서_최종본_인쇄표준.pdf
            </span>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
              VECTOR 300 DPI
            </span>
          </div>

          {/* 사출 완료 카드 */}
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 my-auto flex items-center justify-between">
            <div className="space-y-1">
              <div className="text-[11px] font-bold text-white flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                서식 동결 벡터 PDF 변환 완결
              </div>
              <p className="text-[10px] font-mono text-slate-300">
                Word 문서 42페이지 ➔ 폰트 및 표 서식 유지 인쇄 표준 PDF 변환
              </p>
              <div className="text-[9px] font-mono text-emerald-400">
                워터마크 없음 · 표준 PDF 리더기 서식 호환
              </div>
            </div>
            <div className="px-3 py-2 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-center font-mono shrink-0">
              <div className="text-[9px] text-emerald-300 font-bold">인쇄 적합도</div>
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
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">42 PAGES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">서식 일치율</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">100.0% EXACT</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">보안 등급</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">HTTPS · 1H DELETE</div>
        </div>
      </div>
    </div>
  );
};
