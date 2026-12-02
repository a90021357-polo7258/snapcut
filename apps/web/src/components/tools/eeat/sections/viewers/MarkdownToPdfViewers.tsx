import React, { useState } from 'react';
import { 
  FileText, 
  Code2, 
  Palette, 
  CheckSquare, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  BookOpen, 
  Layout, 
  Type, 
  Printer 
} from 'lucide-react';

interface ViewerProps {
  toolId?: string;
}

// 탭 0: CommonMark / GFM AST 파서 및 헤딩 위계 분석
export const MarkdownToPdfViewer0: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      {/* 단 1줄 컴팩트 제어 툴바 (상하 텍스트 중복 0%) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-500/10 text-purple-600">
            <Layout className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700">AST 구조 파서</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
            GFM TREE
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5" /> AST 빌드 완료
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-700">마크다운 원문 (.md)</span>
              <span className="text-[11px] px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-mono">2,410 자</span>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-4 font-mono text-xs text-slate-700 h-44 overflow-y-auto space-y-1.5 leading-relaxed">
              <div className="text-indigo-600 font-bold"># AI 미디어 마이크로 SaaS 백서</div>
              <div className="text-slate-500">## 1. 개요 및 시장 배경</div>
              <div>본 문서는 **Markdown** 형식을 깔끔한 PDF로 변환하는 예시입니다.</div>
              <div className="text-slate-500">### 1.1 주요 기능</div>
              <div>- 깔끔한 문서 레이아웃 변환</div>
              <div>- 제목 계층과 코드 블록 스타일 유지</div>
              <div className="text-slate-500">```typescript</div>
              <div className="text-emerald-600">const engine = new MediaEngine();</div>
              <div className="text-slate-500">```</div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-200 text-[11px] text-slate-500 flex items-center justify-between">
            <span>헤딩 깊이: <strong>H1 ~ H3 (3레벨)</strong></span>
            <span>블록 수: <strong>18개 노드</strong></span>
          </div>
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-slate-900 text-slate-200 flex flex-col justify-between font-mono text-xs">
          <div>
            <div className="flex items-center justify-between mb-3 text-slate-400">
              <span className="font-semibold text-slate-300">AST 구조 인스펙터</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-purple-400">Syntax Tree</span>
            </div>
            <div className="space-y-1.5 bg-slate-950 p-3.5 rounded-lg border border-slate-800 text-slate-400 h-44 overflow-y-auto">
              <div className="text-indigo-400">Root</div>
              <div className="pl-3 text-amber-400">├── Heading (depth: 1) "AI 미디어 마이크로 SaaS 백서"</div>
              <div className="pl-3 text-emerald-400">├── Heading (depth: 2) "1. 개요 및 시장 배경"</div>
              <div className="pl-6 text-slate-300">├── Paragraph</div>
              <div className="pl-9 text-slate-400">├── Text "본 프로젝트는 "</div>
              <div className="pl-9 text-rose-400">├── Strong "Web Pipeline"</div>
              <div className="pl-3 text-emerald-400">├── Heading (depth: 3) "1.1 기술적 특징"</div>
              <div className="pl-6 text-sky-400">├── List (bullet) [2 items]</div>
              <div className="pl-6 text-purple-400">└── CodeBlock (lang: typescript)</div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
            <span>토큰 트리 파싱: <strong>완료</strong></span>
            <span className="text-emerald-400">파싱 오류 0건</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// 탭 1: 스위스 타이포그래피 A4 조판
export const MarkdownToPdfViewer1: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      {/* 단 1줄 컴팩트 제어 툴바 (상하 텍스트 중복 0%) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600">
            <Type className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700">스위스 A4 조판</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
            SWISS 8PT
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-mono bg-indigo-50 text-indigo-700 border border-indigo-200 px-2.5 py-1 rounded-md font-semibold">
            A4 210×297mm · 300 DPI
          </span>
        </div>
      </div>

      <div className="p-6 border border-slate-200 rounded-2xl bg-slate-100 flex justify-center">
        <div className="bg-white border border-slate-200 rounded-xl shadow-lg p-8 max-w-xl w-full font-sans space-y-4">
          <div className="border-b-2 border-slate-900 pb-3">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block mb-1">Architecture Whitepaper</span>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">AI 미디어 마이크로 SaaS 백서</h1>
          </div>
          <div className="space-y-2">
            <h2 className="text-base font-bold text-slate-800 pt-2 border-b border-slate-100 pb-1">1. 개요 및 시장 배경</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              본 문서는 <strong className="text-slate-900 font-semibold">SNAP CUT</strong> 웹 기반 문서 변환 파이프라인 예시입니다. 별도 프로그램 설치 없이 마크다운을 인쇄용 PDF 문서로 깔끔하게 변환할 수 있습니다.
            </p>
          </div>
          <div className="p-3 bg-slate-50 border-l-4 border-indigo-600 rounded-r text-xs text-slate-700 italic">
            "복잡한 데스크탑 설치 없이 브라우저 탭 하나로 완결되는 고성능 미디어 워크스테이션"
          </div>
        </div>
      </div>
    </div>
  );
};

// 탭 2: 코드 블록 신택스 하이라이팅
export const MarkdownToPdfViewer2: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      {/* 단 1줄 컴팩트 제어 툴바 (상하 텍스트 중복 0%) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-800 text-indigo-400">
            <Code2 className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700">신택스 하이라이트</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
            ONE DARK PRO
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-mono bg-slate-800 text-indigo-300 px-2.5 py-1 rounded-md font-semibold">
            Prism.js Vector Token
          </span>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 overflow-hidden bg-[#1e1e1e] font-mono text-xs shadow-md">
        <div className="flex items-center justify-between bg-[#2d2d2d] px-4 py-2 border-b border-[#3e3e3e] text-slate-300">
          <span className="font-semibold text-[11px] text-slate-300">src/engine/pipeline.ts</span>
          <span className="text-[10px] text-emerald-400">TypeScript Highlighting</span>
        </div>
        <div className="p-4 space-y-1 text-slate-300 leading-relaxed">
          <div><span className="text-[#c678dd]">import</span> {"{"} <span className="text-[#e5c07b]">DocModule</span> {"}"} <span className="text-[#c678dd]">from</span> <span className="text-[#98c379]">'@snapcut/core'</span>;</div>
          <div className="text-slate-500">// 고성능 비디오 인스턴트 트랜스코더 초기화</div>
          <div><span className="text-[#c678dd]">export async function</span> <span className="text-[#61afef]">initializePipeline</span>(): <span className="text-[#e5c07b]">Promise</span>&lt;<span className="text-[#e5c07b]">void</span>&gt; {"{"}</div>
          <div className="pl-4"><span className="text-[#c678dd]">const</span> <span className="text-[#e06c75]">core</span> = <span className="text-[#c678dd]">await</span> <span className="text-[#e5c07b]">DocModule</span>.<span className="text-[#61afef]">load</span>();</div>
          <div className="pl-4"><span className="text-[#e06c75]">console</span>.<span className="text-[#61afef]">log</span>(<span className="text-[#98c379]">`Engine mounted with 0 server dependency`</span>);</div>
          <div>{"}"}</div>
        </div>
      </div>
    </div>
  );
};

// 탭 3: 표, 체크박스 및 인용구 렌더링
export const MarkdownToPdfViewer3: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      {/* 단 1줄 컴팩트 제어 툴바 (상하 텍스트 중복 0%) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600">
            <CheckSquare className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700">GFM 확장 조판</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
            TABLE &amp; CHECK
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
            GFM Spec Ready
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        {/* 체크리스트 */}
        <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm space-y-3">
          <div className="font-bold text-slate-800">인터랙티브 체크리스트 조판</div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-emerald-700 font-medium">
              <span className="w-4 h-4 rounded bg-emerald-500 text-white flex items-center justify-center text-[10px]">✓</span>
              <span className="line-through text-slate-400">PDF 텍스트 레이어 파싱 엔진 구현</span>
            </div>
            <div className="flex items-center gap-2 text-emerald-700 font-medium">
              <span className="w-4 h-4 rounded bg-emerald-500 text-white flex items-center justify-center text-[10px]">✓</span>
              <span className="line-through text-slate-400">스위스 타이포그래피 A4 마진 25mm 적용</span>
            </div>
            <div className="flex items-center gap-2 text-slate-700 font-medium">
              <span className="w-4 h-4 rounded border border-slate-300 flex items-center justify-center"></span>
              <span>배포 파이프라인 무결성 최종 검수</span>
            </div>
          </div>
        </div>

        {/* GFM 표 조판 */}
        <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm space-y-3">
          <div className="font-bold text-slate-800">그리드 테이블 벡터 렌더링</div>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 text-[11px]">
                <th className="py-1">기능</th>
                <th className="py-1">속도</th>
                <th className="py-1">메모리</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr>
                <td className="py-1.5 font-medium">마크다운 파서</td>
                <td className="py-1.5 text-emerald-600 font-mono">1.2ms</td>
                <td className="py-1.5 font-mono">14MB</td>
              </tr>
              <tr>
                <td className="py-1.5 font-medium">PDFkit 빌더</td>
                <td className="py-1.5 text-emerald-600 font-mono">4.8ms</td>
                <td className="py-1.5 font-mono">22MB</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// 탭 4: 최종 사출 및 다운로드
export const MarkdownToPdfViewer4: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      {/* 단 1줄 컴팩트 제어 툴바 (상하 텍스트 중복 0%) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-500/10 text-purple-600">
            <Printer className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700">A4 벡터 사출</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
            PRINT READY
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <Sparkles className="w-3.5 h-3.5" /> PDF 빌드 완료
          </span>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center shadow-inner">
          <FileText className="w-8 h-8" />
        </div>
        <div>
          <h5 className="text-base font-bold text-slate-900">AI_미디어_마이크로_SaaS_백서.pdf</h5>
          <p className="text-xs text-slate-500 mt-1">
            규격: A4 출판 조판 • 폰트: Pretendard 임베딩 • 용량: 118 KB
          </p>
        </div>
        <div className="flex gap-3 w-full max-w-sm pt-2">
          <button className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold transition-all shadow-md">
            <Download className="w-4 h-4" /> PDF 다운로드
          </button>
        </div>
      </div>
    </div>
  );
};
