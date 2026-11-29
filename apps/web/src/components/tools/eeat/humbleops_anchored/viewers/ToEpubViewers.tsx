import React, { useState } from 'react';
import { 
  BookOpen, 
  Smartphone, 
  Layers, 
  Settings2, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  Tablet, 
  Monitor, 
  FileCheck, 
  Tag, 
  Check 
} from 'lucide-react';

interface ViewerProps {
  toolId?: string;
}

// 탭 0: 고정 PDF 객체 분해 및 챕터 감지
export const ToEpubViewer0: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      {/* 단 1줄 컴팩트 제어 툴바 (상하 텍스트 중복 0%) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600">
            <Layers className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700">레이아웃 디컴파일</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
            REFLOW STREAM
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5" /> 챕터 8개 자동 식별
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-700">고정 PDF 원고 (Fixed Layout)</span>
              <span className="text-[11px] px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-mono">48 Pages • 2단 배열</span>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-4 font-sans text-xs text-slate-700 h-44 overflow-y-auto space-y-2 leading-relaxed">
              <h5 className="font-bold text-slate-900">[원고: 클라우드 네이티브 아키텍처 개론]</h5>
              <div className="text-[11px] text-slate-500">2열 다단 레이아웃 및 삽화 포함</div>
              <p className="text-slate-600">
                컨테이너 오케스트레이션과 서비스 메시는 현대 분산 시스템의 신뢰성을 극대화하는 핵심 기반입니다.
              </p>
              <div className="p-2 bg-slate-100 rounded text-[10px] text-slate-500 font-mono">
                [그림 2-1] 쿠버네티스 파드 스케줄링 흐름도
              </div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-200 text-[11px] text-slate-500 flex items-center justify-between">
            <span>단락 결합: <strong>142개 문장 복원</strong></span>
            <span>이미지 추출: <strong>12개 에셋</strong></span>
          </div>
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-slate-900 text-slate-200 flex flex-col justify-between font-mono text-xs">
          <div>
            <div className="flex items-center justify-between mb-3 text-slate-400">
              <span className="font-semibold text-slate-300">리플로우 스트림 변환</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-emerald-400">Reflow Stream</span>
            </div>
            <div className="space-y-1.5 bg-slate-950 p-3.5 rounded-lg border border-slate-800 text-slate-400 h-44 overflow-y-auto text-[11px]">
              <div className="text-emerald-400">&lt;section epub:type="chapter" id="chap1"&gt;</div>
              <div className="pl-3 text-amber-400">&lt;h2&gt;제1장. 분산 시스템의 기초&lt;/h2&gt;</div>
              <div className="pl-3 text-slate-300">&lt;p&gt;컨테이너 오케스트레이션과 서비스 메시는...&lt;/p&gt;</div>
              <div className="pl-3 text-sky-400">&lt;figure&gt;&lt;img src="images/fig2-1.jpg" alt="..."/&gt;&lt;/figure&gt;</div>
              <div className="text-emerald-400">&lt;/section&gt;</div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
            <span>2단 분할 ➔ <strong>단일 흐름 정렬</strong></span>
            <span className="text-emerald-400">모바일 리플로우 지원</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// 탭 1: EPUB 3.0 시맨틱 XHTML 패키징
export const ToEpubViewer1: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      {/* 단 1줄 컴팩트 제어 툴바 (상하 텍스트 중복 0%) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600">
            <BookOpen className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700">EPUB 3.0 구조화</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
            EPUB 3.2 STRICT
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-mono bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-1 rounded-md font-semibold">
            W3C Validated
          </span>
        </div>
      </div>

      <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50 space-y-3 text-xs">
        <div className="font-bold text-slate-700">생성된 EPUB 3.0 패키지 파일 구성표</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-sm space-y-1">
            <div className="font-bold text-blue-600">mimetype</div>
            <div className="text-slate-600 font-mono text-[11px]">application/epub+zip</div>
            <div className="text-[10px] text-slate-400">압축 없는 0번 바이트 저장</div>
          </div>
          <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-sm space-y-1">
            <div className="font-bold text-indigo-600">nav.xhtml</div>
            <div className="text-slate-600 font-mono text-[11px]">&lt;nav epub:type="toc"&gt;</div>
            <div className="text-[10px] text-slate-400">스크린 리더 지원 목차</div>
          </div>
          <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-sm space-y-1">
            <div className="font-bold text-emerald-600">content.opf</div>
            <div className="text-slate-600 font-mono text-[11px]">Metadata &amp; Spine</div>
            <div className="text-[10px] text-slate-400">더블린 코어 명세 연동</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 탭 2: Dublin Core 메타데이터 빌더 (ISBN, 저자, 출판사)
export const ToEpubViewer2: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      {/* 단 1줄 컴팩트 제어 툴바 (상하 텍스트 중복 0%) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-500/10 text-purple-600">
            <Tag className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700">도서 메타데이터</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
            DUBLIN CORE
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-semibold text-purple-700 bg-purple-50 border border-purple-200 px-3 py-1 rounded-full">
            15개 표준 항목
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm space-y-2">
          <label className="font-bold text-slate-700 block">도서 제목 (dc:title)</label>
          <input 
            type="text" 
            readOnly 
            value="클라우드 네이티브 아키텍처 개론" 
            className="w-full p-2 bg-slate-50 border border-slate-200 rounded font-medium text-slate-900"
          />
          <label className="font-bold text-slate-700 block pt-1">저자 (dc:creator)</label>
          <input 
            type="text" 
            readOnly 
            value="HumbleOps 엔지니어링팀" 
            className="w-full p-2 bg-slate-50 border border-slate-200 rounded font-medium text-slate-900"
          />
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm space-y-2">
          <label className="font-bold text-slate-700 block">국제 표준 식별자 (dc:identifier)</label>
          <input 
            type="text" 
            readOnly 
            value="urn:uuid:7b91d28e-4a6f-4211-8e99-e910248a3190" 
            className="w-full p-2 bg-slate-50 border border-slate-200 rounded font-mono text-slate-700 text-[11px]"
          />
          <label className="font-bold text-slate-700 block pt-1">기본 언어 (dc:language)</label>
          <input 
            type="text" 
            readOnly 
            value="ko-KR (한국어)" 
            className="w-full p-2 bg-slate-50 border border-slate-200 rounded font-medium text-slate-900"
          />
        </div>
      </div>
    </div>
  );
};

// 탭 3: e-Reader 리더 디바이스 시뮬레이터 (킨들, 아이패드, 크레마)
export const ToEpubViewer3: React.FC<ViewerProps> = () => {
  const [device, setDevice] = useState<'kindle' | 'ipad'>('kindle');

  return (
    <div className="space-y-6">
      {/* 단 1줄 컴팩트 제어 툴바 (상하 텍스트 중복 0%) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-800 text-amber-400">
            <Tablet className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700">리더기 시뮬레이터</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
            DEVICE VIEW
          </span>
        </div>

        {/* 디바이스 토글 */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
          <button
            onClick={() => setDevice('kindle')}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all ${
              device === 'kindle' ? 'bg-white shadow text-slate-900' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            전자잉크 (E-Ink 300 PPI)
          </button>
          <button
            onClick={() => setDevice('ipad')}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all ${
              device === 'ipad' ? 'bg-white shadow text-slate-900' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Apple Books (아이패드)
          </button>
        </div>
      </div>

      <div className="p-6 border border-slate-200 rounded-2xl bg-slate-100 flex justify-center">
        <div 
          className={`rounded-2xl shadow-xl p-7 transition-all duration-300 ${
            device === 'kindle' 
              ? 'w-[360px] bg-[#f5f5f0] border-4 border-slate-800 text-slate-900 font-serif' 
              : 'w-[480px] bg-white border border-slate-300 text-slate-800 font-sans'
          }`}
        >
          <div className="text-[10px] text-slate-400 text-center mb-3">
            {device === 'kindle' ? 'Kindle Paperwhite Simulation' : 'Apple Books Retina Display'}
          </div>
          <h3 className="text-base font-bold mb-3 text-center">제1장. 분산 시스템의 기초</h3>
          <p className="text-xs leading-relaxed text-justify indent-3">
            컨테이너 오케스트레이션과 서비스 메시는 현대 분산 시스템의 신뢰성을 극대화하는 핵심 기반입니다. 화면 폭이 좁은 6인치 전자책 단말기에서도 글자가 화면 폭에 맞춰 자연스럽게 리플로우됩니다.
          </p>
          <div className="mt-8 text-center text-[10px] text-slate-400">
            진행률: 14% • 남은 시간: 12분
          </div>
        </div>
      </div>
    </div>
  );
};

// 탭 4: 최종 사출 및 다운로드
export const ToEpubViewer4: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      {/* 단 1줄 컴팩트 제어 툴바 (상하 텍스트 중복 0%) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600">
            <FileCheck className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700">전자책 .epub 사출</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
            EPUBCHECK READY
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <Sparkles className="w-3.5 h-3.5" /> EpubCheck 기준 구성
          </span>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-inner">
          <BookOpen className="w-8 h-8" />
        </div>
        <div>
          <h5 className="text-base font-bold text-slate-900">클라우드_네이티브_아키텍처_개론.epub</h5>
          <p className="text-xs text-slate-500 mt-1">
            규격: EPUB 3.2 • 챕터: 8개 • 리플로우 지원: 활성 • 용량: 1.2 MB
          </p>
        </div>
        <div className="flex gap-3 w-full max-w-sm pt-2">
          <button className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-md">
            <Download className="w-4 h-4" /> .epub 전자책 다운로드
          </button>
        </div>
      </div>
    </div>
  );
};
