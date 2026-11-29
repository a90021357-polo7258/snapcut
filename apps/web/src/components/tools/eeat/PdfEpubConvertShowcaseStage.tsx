import React, { useState } from 'react';
import type { ToolPrecisionSpec } from '../../../lib/tools_spec_registry';
import { BookOpen, FileText, CheckCircle2, Layers, Download, Sparkles, Eye, ArrowRight, Bookmark } from 'lucide-react';

interface PdfEpubConvertShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

export const PdfEpubConvertShowcaseStage: React.FC<PdfEpubConvertShowcaseStageProps> = ({ spec }) => {
  const [activeMode, setActiveMode] = useState<'epub' | 'pdf'>('pdf');

  return (
    <div className="relative w-full max-w-5xl mx-auto space-y-6">
      {/* Interactive Control Pill */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/80 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-violet-500/10 dark:bg-violet-500/20 flex items-center justify-center text-violet-600 dark:text-violet-400">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                EPUB TO PRINT-READY PDF (전자책 EPUB ➔ A4 인쇄 PDF 조판)
              </span>
              <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-violet-100 dark:bg-violet-950 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-800">
                TOC & CHAPTERS PRESERVED
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              NCX 챕터 계층 구조 보존 · 내장 벡터 폰트 임베딩 · A4 표준 여백 20mm 레이아웃
            </p>
          </div>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60">
          <button
            onClick={() => setActiveMode('epub')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeMode === 'epub'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-violet-500" />
            EPUB 원본 패키지
          </button>
          <button
            onClick={() => setActiveMode('pdf')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeMode === 'pdf'
                ? 'bg-violet-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            인쇄용 A4 PDF 뷰
          </button>
        </div>
      </div>

      {/* Main Showcase Stage */}
      <div className="relative rounded-3xl p-6 sm:p-8 bg-slate-900/5 dark:bg-slate-950/40 border border-slate-200/60 dark:border-slate-800/60 overflow-hidden backdrop-blur-xs">
        <div className="max-w-3xl mx-auto">
          {activeMode === 'epub' ? (
            /* EPUB Package Architecture View */
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden p-6 sm:p-7 space-y-5 animate-in fade-in duration-300">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold text-xs">
                    EPUB
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      modern_engineering_handbook.epub
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500">
                        IDPF 3.2 Container
                      </span>
                    </h4>
                    <p className="text-[11px] text-slate-500">전용 이북 리더기 전용 바이너리 패키지 (4.2 MB)</p>
                  </div>
                </div>
                <div className="text-right text-[11px] text-slate-400 font-mono">
                  OEBPS / content.opf
                </div>
              </div>

              {/* Book Metadata & Chapter Breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                  <div className="text-[11px] text-slate-400 mb-1">도서 메타데이터</div>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200">고성능 시스템 설계 백서</div>
                  <div className="text-[10px] text-slate-500">저자: Snap Architecture Lab</div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                  <div className="text-[11px] text-slate-400 mb-1">내장 챕터 구성</div>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200">총 12개 장 / 48개 절</div>
                  <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">NCX 네비게이션 매핑됨</div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                  <div className="text-[11px] text-slate-400 mb-1">내장 미디어 에셋</div>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200">SVG 도표 16개 · 고화질 8개</div>
                  <div className="text-[10px] text-violet-600 dark:text-violet-400 font-semibold">CSS3 스타일시트 동봉</div>
                </div>
              </div>

              {/* Chapter Hierarchy Preview */}
              <div className="p-4 rounded-xl bg-slate-900 text-slate-300 font-mono text-[11px] space-y-1.5 leading-relaxed">
                <div className="text-violet-400 font-bold mb-2"># EPUB 내부 네비게이션 구조 (toc.ncx)</div>
                <div className="flex items-center gap-2 text-slate-400">
                  <Bookmark className="w-3 h-3 text-amber-400" /> [Chapter 01] 웹 문서 변환 엔진의 구조
                </div>
                <div className="flex items-center gap-2 pl-4 text-slate-500">
                  • 1.1 SIMD 병렬 벡터 가속의 기초
                </div>
                <div className="flex items-center gap-2 pl-4 text-slate-500">
                  • 1.2 서버리스 제로-비용 인프라 설계
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <Bookmark className="w-3 h-3 text-amber-400" /> [Chapter 02] 암호화 및 메모리 무결성 방어
                </div>
              </div>
            </div>
          ) : (
            /* Converted A4 Print-Ready PDF View */
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden p-6 sm:p-8 space-y-6 animate-in fade-in duration-300">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  변환 완료: <span className="font-bold text-slate-800 dark:text-slate-200">modern_engineering_handbook.pdf</span>
                </div>
                <div className="flex items-center gap-2 text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-semibold">
                  A4 표준 (210 × 297 mm) · 300 DPI 인쇄 품질
                </div>
              </div>

              {/* Rendered Book Page in PDF */}
              <div className="p-6 sm:p-8 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200/80 dark:border-slate-800 font-serif space-y-4 shadow-inner">
                <div className="flex items-center justify-between border-b border-slate-300 dark:border-slate-800 pb-2 text-[10px] text-slate-400 font-sans tracking-widest uppercase">
                  <span>Part 1. Architecture Fundamentals</span>
                  <span>Chapter 01 · Page 14</span>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold font-sans text-slate-900 dark:text-white tracking-tight pt-2">
                  1. 웹 문서 변환 엔진의 구조
                </h2>

                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed indent-4">
                  별도 전자책 변환 프로그램 설치 없이 웹 브라우저에서 EPUB 문서를 PDF로 변환할 수 있습니다. 서버로 전송된 파일은 HTTPS로 암호화되며 다운로드 제공을 위해 약 1시간 보관 후 순차적으로 자동 삭제됩니다.
                </p>

                <div className="p-4 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 font-mono text-[11px] text-slate-600 dark:text-slate-400 space-y-1">
                  <div className="text-violet-600 dark:text-violet-400 font-bold">// SIMD 병렬 128비트 벡터 가속 루프</div>
                  <div>const buffer = await epubArchive.decompressParallel();</div>
                  <div>const pdfDocument = await renderToPdfVector(buffer);</div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800 text-[10px] text-slate-400 font-sans">
                  <span>Snap Architecture Lab 발행</span>
                  <span className="font-bold text-slate-600 dark:text-slate-400">14</span>
                </div>
              </div>

              {/* Performance & Fidelity Specs */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="p-3 rounded-xl bg-slate-100/70 dark:bg-slate-800/40 text-center">
                  <div className="text-[10px] text-slate-500 mb-0.5">변환 처리 소요 시간</div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">0.038s</div>
                  <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">HTTPS · ~1시간 후 삭제</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-100/70 dark:bg-slate-800/40 text-center">
                  <div className="text-[10px] text-slate-500 mb-0.5">목차(NCX) 하이퍼링크</div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">구조 매핑</div>
                  <div className="text-[10px] text-violet-600 dark:text-violet-400 font-semibold">북마크 네비게이션 작동</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Dynamic Action Trigger Footer */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-200/60 dark:border-slate-800/60 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>EPUB 2.0 / 3.0+ 주요 전자책 규격 및 내장 CSS 서식 유지</span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
            <span>엔진: Server EPUB Unpacker & PDF Renderer</span>
          </div>
        </div>
      </div>
    </div>
  );
};
