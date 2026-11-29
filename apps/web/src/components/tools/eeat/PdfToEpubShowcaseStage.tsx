import React, { useState } from 'react';
import type { ToolPrecisionSpec } from '../../../lib/tools_spec_registry';
import { Tablet, FileText, CheckCircle2, Sparkles, Smartphone, Eye, BookOpen, Battery, Wifi } from 'lucide-react';

interface PdfToEpubShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

export const PdfToEpubShowcaseStage: React.FC<PdfToEpubShowcaseStageProps> = ({ spec }) => {
  const [activeView, setActiveView] = useState<'ereader' | 'document'>('ereader');
  const [fontSize, setFontSize] = useState<'sm' | 'md' | 'lg'>('md');

  return (
    <div className="relative w-full max-w-5xl mx-auto space-y-6">
      {/* Interactive Control Pill */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/80 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-500/10 dark:bg-amber-500/20 flex items-center justify-center text-amber-600 dark:text-amber-400">
            <Tablet className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                TO EPUB BUILDER (원고 문서 ➔ 반응형 e-Reader 전자책 빌더)
              </span>
              <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                REFLOWABLE E-BOOK
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              주요 전자책 리더기 호환 W3C 표준 EPUB 패키징
            </p>
          </div>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60">
          <button
            onClick={() => setActiveView('document')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeView === 'document'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5 text-slate-500" />
            고정 원고 문서
          </button>
          <button
            onClick={() => setActiveView('ereader')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeView === 'ereader'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            e-Reader 리플로우 뷰
          </button>
        </div>
      </div>

      {/* Main Showcase Stage */}
      <div className="relative rounded-3xl p-6 sm:p-8 bg-slate-900/5 dark:bg-slate-950/40 border border-slate-200/60 dark:border-slate-800/60 overflow-hidden backdrop-blur-xs">
        <div className="max-w-2xl mx-auto">
          {activeView === 'document' ? (
            /* Fixed Document (Raw Word/Text) View */
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden p-6 sm:p-8 space-y-4 animate-in fade-in duration-300">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-600 flex items-center justify-center font-bold text-xs">
                    DOC
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">original_manuscript.docx</div>
                    <div className="text-[10px] text-slate-400">A4 고정 규격 문서 (모바일 화면에서 글자가 너무 작음)</div>
                  </div>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 border border-rose-200 font-semibold">
                  고정 레이아웃 (열람 불편)
                </span>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800 text-xs text-slate-500 space-y-2">
                <div className="font-bold text-slate-700 dark:text-slate-300">문제점: 모바일/전자책 리더기에서 열람 시</div>
                <div className="flex items-center gap-2 text-[11px]">
                  • A4 용지 비율(210×297)이 고정되어 글자가 극도로 작아짐
                </div>
                <div className="flex items-center gap-2 text-[11px]">
                  • 텍스트를 읽으려면 좌우로 끝없이 가로 스크롤을 해야 함
                </div>
                <div className="flex items-center gap-2 text-[11px]">
                  • 단말기 글꼴 변경 및 줄간격 조절 불가
                </div>
              </div>
            </div>
          ) : (
            /* Reflowable e-Reader (Kindle/iPad Paper Style) Device Stage */
            <div className="relative rounded-3xl bg-slate-800 p-3 sm:p-4 shadow-2xl border-4 border-slate-700 max-w-md mx-auto animate-in fade-in duration-300">
              {/* Device Bezel & Header */}
              <div className="rounded-2xl bg-[#FAF7F0] dark:bg-[#1C1B1A] text-slate-800 dark:text-slate-200 p-5 sm:p-6 space-y-4 shadow-inner min-h-[460px] flex flex-col justify-between">
                <div>
                  {/* e-Reader Status Bar */}
                  <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400 border-b border-slate-300/60 dark:border-slate-800 pb-2 mb-4 font-mono">
                    <span className="font-bold">Snap e-Reader</span>
                    <div className="flex items-center gap-2">
                      <Wifi className="w-3 h-3" />
                      <Battery className="w-3.5 h-3.5" />
                      <span>98%</span>
                    </div>
                  </div>

                  {/* Reflowable Ebook Content */}
                  <div className="space-y-3 font-serif">
                    <div className="text-[10px] uppercase tracking-widest text-amber-700 dark:text-amber-400 font-bold font-sans">
                      제1장 · 새로운 패러다임
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold font-sans text-slate-900 dark:text-white leading-tight">
                      웹 기반 전자책 변환 가이드
                    </h3>

                    <p
                      className={`leading-relaxed indent-3 text-slate-700 dark:text-slate-300 transition-all ${
                        fontSize === 'sm'
                          ? 'text-xs'
                          : fontSize === 'lg'
                          ? 'text-base font-normal'
                          : 'text-sm'
                      }`}
                    >
                      별도 전자책 저작 도구를 설치하지 않아도 PDF 문서를 모바일 기기에 맞는 리플로우 EPUB 형식으로 변환할 수 있습니다. 서버로 전송된 파일은 약 1시간 보관 후 순차적으로 자동 삭제됩니다.
                    </p>

                    <blockquote className="p-3 bg-amber-500/10 dark:bg-amber-500/20 rounded-lg border-l-2 border-amber-600 text-xs italic text-slate-600 dark:text-slate-400">
                      "데이터는 이동하지 않을 때 가장 안전하다." — Snap Architecture
                    </blockquote>
                  </div>
                </div>

                {/* e-Reader Footer & Font Controller */}
                <div className="pt-4 border-t border-slate-300/60 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
                  <div className="flex items-center gap-1 font-sans">
                    <span className="text-[10px] text-slate-400 mr-1">글자 크기:</span>
                    <button
                      onClick={() => setFontSize('sm')}
                      className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                        fontSize === 'sm'
                          ? 'bg-amber-600 text-white'
                          : 'bg-slate-200 dark:bg-slate-800'
                      }`}
                    >
                      A-
                    </button>
                    <button
                      onClick={() => setFontSize('md')}
                      className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                        fontSize === 'md'
                          ? 'bg-amber-600 text-white'
                          : 'bg-slate-200 dark:bg-slate-800'
                      }`}
                    >
                      A
                    </button>
                    <button
                      onClick={() => setFontSize('lg')}
                      className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                        fontSize === 'lg'
                          ? 'bg-amber-600 text-white'
                          : 'bg-slate-200 dark:bg-slate-800'
                      }`}
                    >
                      A+
                    </button>
                  </div>
                  <div className="font-mono text-[10px] text-slate-400">
                    24 / 180 쪽 (13%)
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Dynamic Action Trigger Footer */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-200/60 dark:border-slate-800/60 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>IDPF / W3C EPUB 3.2 표준 메타데이터 및 NCX 목차 자동 주입 완료</span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
            <span>엔진: Server Reflowable EPUB Compiler</span>
          </div>
        </div>
      </div>
    </div>
  );
};
