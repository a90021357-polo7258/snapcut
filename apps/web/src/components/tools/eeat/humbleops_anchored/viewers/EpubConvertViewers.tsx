import React, { useState } from 'react';
import { 
  BookOpen, 
  Layers, 
  ListTree, 
  Image as ImageIcon, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  Type, 
  Printer, 
  FileCheck, 
  Bookmark 
} from 'lucide-react';

interface ViewerProps {
  toolId?: string;
}

// 탭 0: EPUB OEBPS 컨테이너 및 매니페스트 파서
export const EpubConvertViewer0: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      {/* 단 1줄 컴팩트 제어 툴바 (상하 텍스트 중복 0%) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600">
            <BookOpen className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700">EPUB 패키지 파서</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
            OEBPS 3.0
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5" /> EPUB 3.0 검증 완료
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-700">전자책 원본 (.epub)</span>
              <span className="text-[11px] px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-mono">1.8 MB • 14 챕터</span>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-4 font-sans text-xs text-slate-700 h-44 overflow-y-auto space-y-2 leading-relaxed">
              <div className="font-bold text-sm text-amber-900">[도서명: 디지털 출판과 전자책 레이아웃 가이드]</div>
              <div className="text-[11px] text-slate-500">저자: HumbleOps 연구소 • 언어: ko-KR</div>
              <div className="text-slate-400 border-t border-slate-100 pt-2">----------------------------------------</div>
              <div className="font-semibold text-slate-800">제1장. 브라우저 기반 고성능 컴퓨팅의 태동</div>
              <p className="text-slate-600">전자책 포맷(EPUB)은 다양한 화면 크기에 맞춰 글자와 단락을 자동으로 재배치합니다. PDF로 변환할 때는 인쇄 규격에 맞춰 여백과 페이지 나눔을 정돈하는 과정이 중요합니다.</p>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-200 text-[11px] text-slate-500 flex items-center justify-between">
            <span>스파인 항목: <strong>14개 XHTML 파일</strong></span>
            <span>임베딩 이미지: <strong>8개</strong></span>
          </div>
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-slate-900 text-slate-200 flex flex-col justify-between font-mono text-xs">
          <div>
            <div className="flex items-center justify-between mb-3 text-slate-400">
              <span className="font-semibold text-slate-300">OEBPS 패키지 트리</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-amber-400">Manifest Tree</span>
            </div>
            <div className="space-y-1 bg-slate-950 p-3.5 rounded-lg border border-slate-800 text-slate-400 h-44 overflow-y-auto text-[11px]">
              <div className="text-indigo-400">OEBPS/</div>
              <div className="pl-3 text-amber-400">├── content.opf (패키지 정의)</div>
              <div className="pl-3 text-amber-400">├── toc.ncx (내비게이션 목차)</div>
              <div className="pl-3 text-emerald-400">├── Text/</div>
              <div className="pl-6 text-slate-300">├── cover.xhtml</div>
              <div className="pl-6 text-slate-300">├── chapter01.xhtml</div>
              <div className="pl-6 text-slate-300">└── chapter02.xhtml</div>
              <div className="pl-3 text-sky-400">└── Images/</div>
              <div className="pl-6 text-slate-300">└── cover.jpg (1200x1600)</div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
            <span>MIMETYPE 검사: <strong>application/epub+zip</strong></span>
            <span className="text-emerald-400">구조 검증 완료</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// 탭 1: NCX / NAV 목차 트리 및 챕터별 페이지 분할
export const EpubConvertViewer1: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      {/* 단 1줄 컴팩트 제어 툴바 (상하 텍스트 중복 0%) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600">
            <ListTree className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700">챕터 목차 분할</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
            PAGE-BREAK
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full">
            14개 챕터 분할 적용
          </span>
        </div>
      </div>

      <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50 space-y-3 text-xs">
        <div className="font-bold text-slate-700">추출된 북마크 목차 및 PDF 페이지 매핑</div>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-2.5 bg-white rounded-lg border border-slate-200 shadow-sm">
            <span className="font-semibold text-slate-800">표지 (Cover Page)</span>
            <span className="text-indigo-600 font-mono">Page 1</span>
          </div>
          <div className="flex items-center justify-between p-2.5 bg-white rounded-lg border border-slate-200 shadow-sm">
            <span className="font-semibold text-slate-800">제1장. 브라우저 기반 고성능 컴퓨팅의 태동</span>
            <span className="text-indigo-600 font-mono">Page 3</span>
          </div>
          <div className="flex items-center justify-between p-2.5 bg-white rounded-lg border border-slate-200 shadow-sm">
            <span className="font-semibold text-slate-800">제2장. 리플로우 레이아웃과 페이지 규격 변환</span>
            <span className="text-indigo-600 font-mono">Page 18</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// 탭 2: 단행본 출판 조판 엔진 (A4 / 신국판 선택)
export const EpubConvertViewer2: React.FC<ViewerProps> = () => {
  const [format, setFormat] = useState<'a4' | 'book'>('book');

  return (
    <div className="space-y-6">
      {/* 단 1줄 컴팩트 제어 툴바 (상하 텍스트 중복 0%) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-500/10 text-purple-600">
            <Type className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700">도서 출판 조판</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
            BOOK TYPOGRAPHY
          </span>
        </div>

        {/* 규격 선택 */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
          <button
            onClick={() => setFormat('book')}
            className={`px-3 py-1 rounded-lg text-[11px] font-semibold transition-all ${
              format === 'book' ? 'bg-white shadow text-slate-900' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            단행본 신국판 (152x225mm)
          </button>
          <button
            onClick={() => setFormat('a4')}
            className={`px-3 py-1 rounded-lg text-[11px] font-semibold transition-all ${
              format === 'a4' ? 'bg-white shadow text-slate-900' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            표준 A4 (210x297mm)
          </button>
        </div>
      </div>

      <div className="p-6 border border-slate-200 rounded-2xl bg-slate-100 flex justify-center">
        <div 
          className={`bg-white border border-slate-300 rounded-xl shadow-lg p-8 transition-all duration-300 ${
            format === 'book' ? 'w-[420px] min-h-[360px]' : 'w-full max-w-xl min-h-[360px]'
          }`}
        >
          <div className="text-[10px] text-slate-400 font-mono uppercase tracking-widest text-center border-b pb-2 mb-4">
            {format === 'book' ? '신국판 출판 규격 (여백 18mm)' : 'A4 표준 문서 규격 (여백 25mm)'}
          </div>
          <h2 className="text-lg font-bold text-slate-900 mb-3 text-center">제1장. 브라우저 기반 고성능 컴퓨팅의 태동</h2>
          <p className="text-xs text-slate-700 leading-relaxed indent-3 font-serif">
            전자책 포맷(EPUB)은 다양한 화면 크기에 맞춰 글자와 단락을 자동으로 재배치합니다. PDF로 변환할 때는 인쇄 규격에 맞춰 여백과 페이지 나눔을 정돈하는 과정이 중요합니다.
          </p>
          <div className="mt-8 text-center text-[10px] text-slate-400 font-mono">
            - 3 -
          </div>
        </div>
      </div>
    </div>
  );
};

// 탭 3: 표지 및 삽화 300 DPI 벡터 인쇄 래스터화
export const EpubConvertViewer3: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      {/* 단 1줄 컴팩트 제어 툴바 (상하 텍스트 중복 0%) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/10 text-sky-600">
            <ImageIcon className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700">표지·삽화 래스터</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
            300 DPI RASTER
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-mono bg-sky-50 text-sky-800 border border-sky-200 px-2.5 py-1 rounded-md font-semibold">
            Print 300 DPI
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm flex items-center gap-4">
          <div className="w-20 h-28 bg-gradient-to-br from-amber-600 to-amber-900 rounded-lg shadow flex items-center justify-center text-white font-bold text-[10px] text-center p-2">
            도서 표지 (Cover)
          </div>
          <div className="space-y-1">
            <div className="font-bold text-slate-800">풀페이지 표지 자동 배치</div>
            <div className="text-slate-500">1페이지 전체를 꽉 채우는 무선 제본 표지 렌더링</div>
            <div className="text-[11px] text-emerald-600 font-mono font-semibold">해상도: 1800x2400 (300 DPI)</div>
          </div>
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm flex items-center gap-4">
          <div className="w-20 h-28 bg-slate-100 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400">
            <ImageIcon className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <div className="font-bold text-slate-800">본문 삽화 스마트 앵커링</div>
            <div className="text-slate-500">문단 아래 캡션과 함께 페이지 넘김 어긋남 방지</div>
            <div className="text-[11px] text-indigo-600 font-mono font-semibold">삽화 8개 인라인 보존 완료</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 탭 4: 최종 사출 및 다운로드
export const EpubConvertViewer4: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      {/* 단 1줄 컴팩트 제어 툴바 (상하 텍스트 중복 0%) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600">
            <Printer className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700">도서 PDF 사출</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
            PUBLICATION READY
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <Sparkles className="w-3.5 h-3.5" /> 사출 준비 완료
          </span>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shadow-inner">
          <BookOpen className="w-8 h-8" />
        </div>
        <div>
          <h5 className="text-base font-bold text-slate-900">디지털_미디어의_미래_단행본.pdf</h5>
          <p className="text-xs text-slate-500 mt-1">
            규격: 신국판 (152x225mm) • 분량: 142 페이지 • 북마크: 14 챕터 • 용량: 3.4 MB
          </p>
        </div>
        <div className="flex gap-3 w-full max-w-sm pt-2">
          <button className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold transition-all shadow-md">
            <Download className="w-4 h-4" /> 도서 PDF 다운로드
          </button>
        </div>
      </div>
    </div>
  );
};
