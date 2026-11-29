// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/HtmlToPdfViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR html-to-pdf
// Injected by: Antigravity Universal HTML to PDF Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Globe, 
  Code2, 
  Printer, 
  Link2, 
  CheckCircle2, 
  ShieldCheck, 
  Download, 
  Sparkles,
  FileCheck
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] HtmlToPdfDomParseViewer
 * - 텍스트: 인메모리 HTML5 시맨틱 트리 및 인라인 CSS 파싱.
 * - 시각화: 랜딩페이지 및 영수증 웹 페이지 (HTML/CSS) 파싱 및 XSS 악성 스크립트 격리
 */
export const HtmlToPdfDomParseViewer: React.FC = () => {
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
          <Code2 className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            HTML5 DOM & CSS TREE PARSER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          SEMANTIC DOM PARSED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-blue-400" />
              index.html 및 인라인 CSS 파싱
            </span>
            <span className="font-mono text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/30">
              SAFE DOM TREE
            </span>
          </div>

          {/* DOM 트리 파싱 시뮬레이션 */}
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 my-auto space-y-2">
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-slate-400">W3C 시맨틱 구조 해석:</span>
              <span className="text-emerald-400 font-bold">&lt;article&gt;, &lt;table&gt;, &lt;header&gt;</span>
            </div>

            <div className="p-2 rounded-lg bg-black/60 border border-white/10 font-mono text-[10px] space-y-1">
              <div className="text-blue-300">&lt;div class="invoice-container"&gt; (Flexbox 감지)</div>
              <div className="pl-3 text-slate-300">&lt;h1 class="title"&gt;공인 전자세금계산서&lt;/h1&gt;</div>
              <div className="pl-3 text-emerald-400">&lt;table class="w-full border"&gt; (CSS Grid 매핑)</div>
            </div>

            <div className="text-[10px] font-mono text-slate-400 text-center">
              악성 자바스크립트(XSS) 실행 효과적 예방 · 순수 스타일 및 마크업만 안전 추출
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">안전 렌더링 처리</span>
            <span className="text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">파싱 소요 시간</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">HTTPS · ~1H</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">스크립트 차단</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">SCRIPTS BLOCKED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">DOM 노드 개수</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">148 NODES</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] HtmlToPdfMediaPrintViewer
 * - 텍스트: @media print 스타일 조판 및 Flex/Grid 레이아웃 A4 분할.
 * - 시각화: 웹 화면 반응형 Flexbox/Grid 레이아웃을 A4 인쇄 용지 규격에 맞춰 단 분할 조판
 */
export const HtmlToPdfMediaPrintViewer: React.FC = () => {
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
          <Printer className="w-3.5 h-3.5 text-indigo-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            @MEDIA PRINT ADAPTATION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          A4 PAGE BREAK READY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Printer className="w-3.5 h-3.5 text-indigo-400" />
              인쇄 미디어 쿼리(@media print) 스타일 적응
            </span>
            <span className="font-mono text-[10px] text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/30">
              PAGE BREAK SYNC
            </span>
          </div>

          {/* A4 인쇄 분할 시뮬레이션 */}
          <div className="space-y-2 my-auto font-mono text-[10px]">
            <div className="p-2.5 rounded-xl bg-indigo-500/15 border border-indigo-400/50 shadow-inner space-y-1">
              <div className="flex items-center justify-between text-indigo-300 font-bold">
                <span>A4 인쇄 자동 페이지 분할 규칙 적용:</span>
                <span className="text-emerald-400">break-inside: avoid</span>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1 text-slate-200">
                <div className="p-1.5 rounded bg-black/60 border border-white/10">
                  <div className="text-[9px] text-slate-400">본문 카드 잘림 방어</div>
                  <div className="text-emerald-300 font-bold mt-0.5">다음 장으로 자동 이월</div>
                </div>
                <div className="p-1.5 rounded bg-black/60 border border-white/10">
                  <div className="text-[9px] text-slate-400">배경 그래픽 인쇄</div>
                  <div className="text-cyan-300 font-bold mt-0.5">color-adjust: exact</div>
                </div>
              </div>
            </div>

            <div className="text-[10px] text-slate-400 text-center">
              웹 화면의 스크롤바와 무관하게 정돈된 A4 문서로 자동 리플로우
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">인쇄 영역 최적화</span>
            <span className="text-emerald-400 font-bold">CLEAN A4 PAGINATION</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">적용된 인쇄 미디어</div>
          <div className="text-xs font-black font-mono text-indigo-400 mt-0.5">@MEDIA PRINT</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">카드 절단 방어</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">BREAK PROTECTED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">인쇄 용지 규격</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">210 × 297 mm</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] HtmlToPdfVectorPrintViewer
 * - 텍스트: 서브픽셀 벡터 인쇄 래스터화.
 * - 시각화: SVG 아이콘, 웹 폰트(WebFont), CSS 그라데이션 300 DPI 무손실 벡터 PDF 렌더링
 */
export const HtmlToPdfVectorPrintViewer: React.FC = () => {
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
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            300 DPI VECTOR PRINT ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          SVG & WEBFONT PRESERVED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              서브픽셀 벡터 캔버스 인쇄
            </span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
              300 DPI SHARP
            </span>
          </div>

          {/* 벡터 래스터 시뮬레이션 */}
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 my-auto flex items-center justify-between">
            <div className="space-y-1">
              <div className="text-[11px] font-bold text-white flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                SVG 벡터 아이콘 및 웹 글꼴 임베딩
              </div>
              <p className="text-[10px] font-mono text-slate-300">
                스크린 픽셀 캡처(72 DPI)가 아닌 고품질 인쇄용 벡터 그래픽(300 DPI)으로 PDF 생성
              </p>
              <div className="text-[9px] font-mono text-cyan-300">
                CSS box-shadow 및 border-radius 미려한 앤티에일리어싱 적용
              </div>
            </div>
            <div className="px-3 py-2 rounded-lg bg-cyan-500/20 border border-cyan-400/40 text-center font-mono shrink-0">
              <div className="text-[9px] text-cyan-300 font-bold">인쇄 해상도</div>
              <div className="text-xs font-black text-white mt-0.5">300 DPI</div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">인쇄 출력 품질</span>
            <span className="text-emerald-400 font-bold">COMMERCIAL PRINT QUALITY</span>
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
          <div className="text-[9px] font-mono text-emerald-300">SVG 보존도</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">VECTOR SCALABLE</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">웹폰트 정합</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">WOFF2 EMBEDDED</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] HtmlToPdfHyperlinkAnchorViewer
 * - 텍스트: 웹 하이퍼링크(<a>) 및 앵커 1:1 보존.
 * - 시각화: 웹 문서 속 클릭 가능한 링크를 PDF 링크 주석(/Link)으로 1:1 변환
 */
export const HtmlToPdfHyperlinkAnchorViewer: React.FC = () => {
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
            HTML HYPERLINK ANNOTATION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          1:1 URI LINK PRESERVED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Link2 className="w-3.5 h-3.5 text-amber-400" />
              웹 링크 ➔ PDF 하이퍼링크 어노테이션
            </span>
            <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              18 LINKS MAPPED
            </span>
          </div>

          {/* 링크 매핑 시뮬레이션 */}
          <div className="space-y-2 my-auto font-mono text-[10px]">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="text-[10px] text-slate-400">HTML &lt;a href="..."&gt; 태그</div>
                <div className="text-[11px] font-bold text-blue-400 flex items-center gap-1">
                  <Link2 className="w-3 h-3" />
                  https://antigravity.io/docs/api
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-blue-500/20 text-[9px] text-blue-300 font-bold">
                PDF /URI 액션 변환
              </span>
            </div>

            <div className="text-[10px] text-slate-400 text-center">
              인쇄된 PDF 문서에서도 클릭 한 번으로 원본 웹페이지 및 API 문서로 즉시 이동 지원
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">내부 앵커(#id) 이동 지원</span>
            <span className="text-emerald-400 font-bold">IN-PAGE NAVIGATION READY</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">보존된 하이퍼링크</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">18 LINKS</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">내부 앵커 지원</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">#HASH TARGETS</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">링크 프로토콜</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">HTTPS / MAILTO</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] HtmlToPdfInstantExportViewer
 * - 텍스트: 웹 화면 그대로 A4 규격에 인쇄된 무결점 벡터 PDF 즉시 사출.
 * - 시각화: 웹 퍼블리싱 화면이 완벽한 A4 벡터 PDF로 인쇄 완성된 파일 즉시 사출
 */
export const HtmlToPdfInstantExportViewer: React.FC = () => {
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
            HTML TO PDF EXPORT READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          A4 PRINT COMPLIANT
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/90 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Download className="w-3.5 h-3.5 text-emerald-400" />
              웹페이지_인쇄표준_출력본.pdf
            </span>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
              A4 VECTOR PRINT
            </span>
          </div>

          {/* 사출 완료 카드 */}
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 my-auto flex items-center justify-between">
            <div className="space-y-1">
              <div className="text-[11px] font-bold text-white flex items-center gap-1.5">
                <FileCheck className="w-3.5 h-3.5 text-emerald-400" />
                웹 DOM ➔ A4 인쇄 표준 PDF 변환 완결
              </div>
              <p className="text-[10px] font-mono text-slate-300">
                CSS Grid/Flex 레이아웃이 깨짐 없이 A4 용지에 정렬되고 링크가 살아있는 벡터 PDF 사출
              </p>
              <div className="text-[9px] font-mono text-emerald-400">
                워터마크 없음 · 브라우저 인쇄 화면 기준 선명한 출력
              </div>
            </div>
            <div className="px-3 py-2 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-center font-mono shrink-0">
              <div className="text-[9px] text-emerald-300 font-bold">인쇄 적합성</div>
              <div className="text-xs font-black text-white mt-0.5">GRADE A</div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">HTTPS 암호화 전송</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              HTTPS 암호화 전송 · 약 1시간 후 자동 삭제
            </span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">출력 용지 규격</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">A4 210×297mm</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">레이아웃 일치율</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">100.0% EXACT</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">변환 소요 시간</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">HTTPS · ~1H</div>
        </div>
      </div>
    </div>
  );
};
