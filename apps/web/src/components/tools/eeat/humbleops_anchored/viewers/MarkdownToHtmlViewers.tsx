import React, { useState } from 'react';
import { 
  FileCode, 
  Palette, 
  Copy, 
  ListTree, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  Code2, 
  Globe, 
  Check, 
  Layers 
} from 'lucide-react';

interface ViewerProps {
  toolId?: string;
}

// 탭 0: XSS 새니타이징 및 시맨틱 HTML5 컴파일
export const MarkdownToHtmlViewer0: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      {/* 단 1줄 컴팩트 제어 툴바 (상하 텍스트 중복 0%) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-500/10 text-orange-600">
            <FileCode className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700">시맨틱 HTML5 컴파일</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
            W3C SEMANTIC
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5" /> XSS 필터 적용
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-700">마크다운 입력</span>
              <span className="text-[11px] px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-mono">Input Stream</span>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-4 font-mono text-xs text-slate-700 h-44 overflow-y-auto space-y-1.5 leading-relaxed">
              <div className="text-orange-600 font-bold"># Antigravity Architecture Guide</div>
              <div>This document outlines the **high-performance** media engine.</div>
              <div className="text-rose-500 line-through text-[10px]">&lt;script&gt;alert('malicious')&lt;/script&gt;</div>
              <div className="text-slate-500">## Feature Grid</div>
              <div>- Zero-Downtime Deployment</div>
              <div>- Clean Semantic Markup</div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-200 text-[11px] text-slate-500 flex items-center justify-between">
            <span>위험 스크립트: <strong>1건 감지 ➔ 자동 정제</strong></span>
            <span className="text-emerald-600 font-bold">보안 안전</span>
          </div>
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-slate-900 text-slate-200 flex flex-col justify-between font-mono text-xs">
          <div>
            <div className="flex items-center justify-between mb-3 text-slate-400">
              <span className="font-semibold text-slate-300">컴파일된 순수 HTML5</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-orange-400">HTML Output</span>
            </div>
            <div className="space-y-1 bg-slate-950 p-3.5 rounded-lg border border-slate-800 text-slate-400 h-44 overflow-y-auto text-[11px]">
              <div className="text-amber-400">&lt;h1 class="text-3xl font-bold"&gt;Antigravity Architecture Guide&lt;/h1&gt;</div>
              <div className="text-slate-300">&lt;p&gt;This document outlines the &lt;strong&gt;high-performance&lt;/strong&gt; media engine.&lt;/p&gt;</div>
              <div className="text-amber-400">&lt;h2 class="text-2xl font-semibold"&gt;Feature Grid&lt;/h2&gt;</div>
              <div className="text-sky-300">&lt;ul class="list-disc pl-5"&gt;</div>
              <div className="pl-3 text-slate-300">&lt;li&gt;Zero-Downtime Deployment&lt;/li&gt;</div>
              <div className="pl-3 text-slate-300">&lt;li&gt;Clean Semantic Markup&lt;/li&gt;</div>
              <div className="text-sky-300">&lt;/ul&gt;</div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
            <span>시맨틱 유효성: <strong>W3C Valid</strong></span>
            <span className="text-emerald-400">오류 0개</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// 탭 1: 모던 웹 테마 프리뷰 (GitHub Light, Dark, Notion Minimal)
export const MarkdownToHtmlViewer1: React.FC<ViewerProps> = () => {
  const [theme, setTheme] = useState<'github-light' | 'github-dark' | 'notion'>('notion');

  return (
    <div className="space-y-6">
      {/* 단 1줄 컴팩트 제어 툴바 (상하 텍스트 중복 0%) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-500/10 text-violet-600">
            <Palette className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700">웹 테마 스타일러</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
            CSS THEME
          </span>
        </div>

        {/* 테마 스위처 */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
          <button
            onClick={() => setTheme('notion')}
            className={`px-3 py-1 rounded-lg text-[11px] font-semibold transition-all ${
              theme === 'notion' ? 'bg-white shadow text-slate-900' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Notion Minimal
          </button>
          <button
            onClick={() => setTheme('github-light')}
            className={`px-3 py-1 rounded-lg text-[11px] font-semibold transition-all ${
              theme === 'github-light' ? 'bg-white shadow text-slate-900' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            GitHub Light
          </button>
          <button
            onClick={() => setTheme('github-dark')}
            className={`px-3 py-1 rounded-lg text-[11px] font-semibold transition-all ${
              theme === 'github-dark' ? 'bg-white shadow text-slate-900' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            GitHub Dark
          </button>
        </div>
      </div>

      <div className="p-6 border border-slate-200 rounded-2xl bg-slate-100 flex justify-center">
        <div 
          className={`p-6 rounded-xl border shadow-lg max-w-xl w-full transition-all duration-300 ${
            theme === 'github-dark' 
              ? 'bg-[#0d1117] border-[#30363d] text-[#c9d1d9]' 
              : theme === 'github-light'
              ? 'bg-white border-slate-200 text-slate-800'
              : 'bg-[#fafafa] border-slate-200 text-slate-800 font-sans'
          }`}
        >
          <h1 className="text-xl font-bold mb-3 border-b pb-2 border-slate-200/50">
            Antigravity Architecture Guide
          </h1>
          <p className="text-xs leading-relaxed mb-3">
            This document outlines the high-performance media engine architecture.
          </p>
          <div className="p-3 bg-amber-500/10 border-l-4 border-amber-500 rounded text-xs">
            💡 Notion 스타일의 깔끔한 여백과 인터랙티브 본문 흐름이 적용되었습니다.
          </div>
        </div>
      </div>
    </div>
  );
};

// 탭 2: 코드 블록 복사 및 구문 강조
export const MarkdownToHtmlViewer2: React.FC<ViewerProps> = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* 단 1줄 컴팩트 제어 툴바 (상하 텍스트 중복 0%) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-800 text-emerald-400">
            <Code2 className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700">신택스 하이라이트</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
            PRISM.JS
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-mono bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-md font-semibold">
            Clipboard Ready
          </span>
        </div>
      </div>

      <div className="rounded-xl border border-slate-700 overflow-hidden bg-slate-950 font-mono text-xs shadow-md">
        <div className="flex items-center justify-between bg-slate-900 px-4 py-2 border-b border-slate-800 text-slate-300">
          <span className="text-[11px] text-slate-400">quick_start.js</span>
          <button 
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[11px] text-slate-200 transition-all"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? '복사됨' : '코드 복사'}
          </button>
        </div>
        <div className="p-4 space-y-1 text-slate-300">
          <div><span className="text-purple-400">import</span> {"{"} convertMarkdown {"}"} <span className="text-purple-400">from</span> <span className="text-emerald-400">'@humbleops/md-engine'</span>;</div>
          <div><span className="text-purple-400">const</span> html = <span className="text-blue-400">convertMarkdown</span>(source, {"{"} theme: <span className="text-emerald-400">'notion'</span> {"}"});</div>
        </div>
      </div>
    </div>
  );
};

// 탭 3: 자동 목차(TOC) 생성
export const MarkdownToHtmlViewer3: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      {/* 단 1줄 컴팩트 제어 툴바 (상하 텍스트 중복 0%) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/10 text-sky-600">
            <ListTree className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700">헤딩 앵커 목차</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
            SMOOTH TOC
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-semibold text-sky-700 bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">
            Anchor Links Mapped
          </span>
        </div>
      </div>

      <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50 space-y-3">
        <div className="text-xs font-bold text-slate-700">자동 생성된 사이드바 목차 계층</div>
        <div className="space-y-1.5 text-xs">
          <div className="text-indigo-600 font-semibold flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600"></span>
            <a href="#intro" className="hover:underline">1. Antigravity Architecture Guide</a>
          </div>
          <div className="pl-4 text-slate-600 flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-slate-400"></span>
            <a href="#features" className="hover:underline">1.1 Core Feature Grid</a>
          </div>
          <div className="pl-4 text-slate-600 flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-slate-400"></span>
            <a href="#benchmarks" className="hover:underline">1.2 Performance Benchmarks</a>
          </div>
        </div>
      </div>
    </div>
  );
};

// 탭 4: 최종 사출 및 클립보드 복사
export const MarkdownToHtmlViewer4: React.FC<ViewerProps> = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* 단 1줄 컴팩트 제어 툴바 (상하 텍스트 중복 0%) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-500/10 text-orange-600">
            <Globe className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700">HTML5 사출</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
            W3C VALID
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <Sparkles className="w-3.5 h-3.5" /> 사출 준비 완료
          </span>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center shadow-inner">
          <FileCode className="w-8 h-8" />
        </div>
        <div>
          <h5 className="text-base font-bold text-slate-900">article_export.html</h5>
          <p className="text-xs text-slate-500 mt-1">
            형식: 시맨틱 HTML5 (CSS 인라인 포함) • 규격: W3C Valid • 용량: 32 KB
          </p>
        </div>
        <div className="flex gap-3 w-full max-w-sm pt-2">
          <button 
            onClick={handleCopy}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-md"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            {copied ? '복사 완료!' : 'HTML 코드 복사'}
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-bold transition-all shadow-md">
            <Download className="w-4 h-4" /> .html 다운로드
          </button>
        </div>
      </div>
    </div>
  );
};
