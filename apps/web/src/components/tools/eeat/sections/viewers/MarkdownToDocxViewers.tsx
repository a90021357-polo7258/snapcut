import React, { useState } from 'react';
import { 
  FileText, 
  ListTree, 
  Table, 
  ListOrdered, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  Layers, 
  FileCode, 
  BookmarkCheck, 
  Check 
} from 'lucide-react';

interface ViewerProps {
  toolId?: string;
}

// 탭 0: OpenXML WordprocessingML 노드 변환 파서
export const MarkdownToDocxViewer0: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      {/* 단 1줄 컴팩트 제어 툴바 (상하 텍스트 중복 0%) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600">
            <FileCode className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700">OpenXML 스키마 파서</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
            WORDPROCESSINGML
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5" /> OpenXML 구조화 완료
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-700">입력 마크다운 (.md)</span>
              <span className="text-[11px] px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-mono">1,920 자</span>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-4 font-mono text-xs text-slate-700 h-44 overflow-y-auto space-y-1.5 leading-relaxed">
              <div className="text-blue-600 font-bold"># 분기별 프로젝트 실적 보고서</div>
              <div className="text-slate-600">## 1. 주요 지표 요약</div>
              <div>- **매출 달성률**: 118% 초과 달성</div>
              <div>- **신규 고객 유치**: 42개 엔터프라이즈 사</div>
              <div className="text-slate-600">### 1.1 부서별 세부 통계</div>
              <div>아래 표는 각 본부의 3분기 목표 달성 현황입니다.</div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-200 text-[11px] text-slate-500 flex items-center justify-between">
            <span>워드 단락(&lt;w:p&gt;): <strong>32개</strong></span>
            <span>런(&lt;w:r&gt;): <strong>78개 생성</strong></span>
          </div>
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-slate-900 text-slate-200 flex flex-col justify-between font-mono text-xs">
          <div>
            <div className="flex items-center justify-between mb-3 text-slate-400">
              <span className="font-semibold text-slate-300">OpenXML XML 직렬화 스트림</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-blue-400">WordprocessingML</span>
            </div>
            <div className="space-y-1 bg-slate-950 p-3.5 rounded-lg border border-slate-800 text-slate-400 h-44 overflow-y-auto text-[11px]">
              <div className="text-slate-500">&lt;w:p&gt;</div>
              <div className="pl-3 text-amber-400">&lt;w:pPr&gt;&lt;w:pStyle w:val="Heading1"/&gt;&lt;/w:pPr&gt;</div>
              <div className="pl-3 text-emerald-400">&lt;w:r&gt;&lt;w:t&gt;분기별 프로젝트 실적 보고서&lt;/w:t&gt;&lt;/w:r&gt;</div>
              <div className="text-slate-500">&lt;/w:p&gt;</div>
              <div className="text-slate-500">&lt;w:p&gt;</div>
              <div className="pl-3 text-amber-400">&lt;w:pPr&gt;&lt;w:pStyle w:val="Heading2"/&gt;&lt;/w:pPr&gt;</div>
              <div className="pl-3 text-emerald-400">&lt;w:r&gt;&lt;w:t&gt;1. 주요 지표 요약&lt;/w:t&gt;&lt;/w:r&gt;</div>
              <div className="text-slate-500">&lt;/w:p&gt;</div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
            <span>스키마 검증: <strong>ISO/IEC 29500</strong></span>
            <span className="text-emerald-400">OOXML 규격 준수</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// 탭 1: 워드 네이티브 개요(Outline) 및 탐색 목차 매핑
export const MarkdownToDocxViewer1: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      {/* 단 1줄 컴팩트 제어 툴바 (상하 텍스트 중복 0%) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600">
            <ListTree className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700">Word 개요 목차</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
            STYLES.XML
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full">
            Word 탐색 창 연동
          </span>
        </div>
      </div>

      <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50 space-y-3">
        <div className="text-xs font-bold text-slate-700">MS Word 네이티브 스타일시트(styles.xml) 매핑 현황</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-sm space-y-1">
            <div className="font-bold text-blue-600"># Heading 1</div>
            <div className="text-slate-600 font-medium">➔ 제목 1 (Heading 1)</div>
            <div className="text-[11px] text-slate-400">맑은 고딕 16pt • 볼드 • 파란색 강조</div>
          </div>
          <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-sm space-y-1">
            <div className="font-bold text-indigo-600">## Heading 2</div>
            <div className="text-slate-600 font-medium">➔ 제목 2 (Heading 2)</div>
            <div className="text-[11px] text-slate-400">맑은 고딕 13pt • 볼드 • 진회색</div>
          </div>
          <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-sm space-y-1">
            <div className="font-bold text-slate-700">### Heading 3</div>
            <div className="text-slate-600 font-medium">➔ 제목 3 (Heading 3)</div>
            <div className="text-[11px] text-slate-400">맑은 고딕 11pt • 세미볼드</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 탭 2: 워드 그리드 테이블(Table) 복원
export const MarkdownToDocxViewer2: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      {/* 단 1줄 컴팩트 제어 툴바 (상하 텍스트 중복 0%) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600">
            <Table className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700">워드 네이티브 표</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
            NATIVE &lt;W:TBL&gt;
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-mono bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-md font-semibold">
            Cell Shading Applied
          </span>
        </div>
      </div>

      <div className="border border-slate-200 rounded-xl overflow-hidden shadow-sm bg-white text-xs">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-100 border-b border-slate-200 font-bold text-slate-700">
            <tr>
              <th className="p-3 border-r border-slate-200">부서명</th>
              <th className="p-3 border-r border-slate-200">목표 매출액</th>
              <th className="p-3 border-r border-slate-200">실제 달성액</th>
              <th className="p-3">진행 상태</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-600">
            <tr>
              <td className="p-3 border-r border-slate-100 font-medium text-slate-900">미디어엔진개발팀</td>
              <td className="p-3 border-r border-slate-100">450,000,000 원</td>
              <td className="p-3 border-r border-slate-100 text-emerald-600 font-semibold">520,000,000 원</td>
              <td className="p-3"><span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-bold">115.5% 초과</span></td>
            </tr>
            <tr>
              <td className="p-3 border-r border-slate-100 font-medium text-slate-900">클라우드인프라팀</td>
              <td className="p-3 border-r border-slate-100">250,000,000 원</td>
              <td className="p-3 border-r border-slate-100 text-emerald-600 font-semibold">290,000,000 원</td>
              <td className="p-3"><span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-bold">116.0% 초과</span></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="text-[11px] text-slate-500">
        💡 워드에서 표를 선택하면 상단에 '표 디자인' 및 '레이아웃' 탭이 활성화되어 열 너비와 행 추가가 자유롭습니다.
      </div>
    </div>
  );
};

// 탭 3: 목록 및 불릿 들여쓰기
export const MarkdownToDocxViewer3: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      {/* 단 1줄 컴팩트 제어 툴바 (상하 텍스트 중복 0%) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600">
            <ListOrdered className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700">글머리 기호 목록</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
            NUMBERING.XML
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
            계층적 들여쓰기
          </span>
        </div>
      </div>

      <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm space-y-3 text-xs">
        <div className="font-bold text-slate-800">워드 네이티브 글머리 기호 렌더링</div>
        <div className="space-y-2 text-slate-700">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-800"></span>
            <span>첫 번째 핵심 프로젝트 마일스톤</span>
          </div>
          <div className="flex items-center gap-2 pl-4">
            <span className="w-1.5 h-1.5 rounded-full border border-slate-600"></span>
            <span>하위 세부 실행 계획 및 담당자 배정</span>
          </div>
          <div className="flex items-center gap-2 pl-8">
            <span className="w-1.5 h-1.5 bg-slate-400"></span>
            <span>주간 단위 코드 리뷰 및 무결성 테스트 실행</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// 탭 4: 최종 사출 및 다운로드
export const MarkdownToDocxViewer4: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      {/* 단 1줄 컴팩트 제어 툴바 (상하 텍스트 중복 0%) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600">
            <BookmarkCheck className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700">MS Word 사출</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
            DOCX READY
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <Sparkles className="w-3.5 h-3.5" /> 사출 준비 완료
          </span>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shadow-inner">
          <FileText className="w-8 h-8" />
        </div>
        <div>
          <h5 className="text-base font-bold text-slate-900">분기별_프로젝트_실적_보고서.docx</h5>
          <p className="text-xs text-slate-500 mt-1">
            규격: MS Word 2016+ (.docx) • 스타일: 표준 개요 1~3 • 용량: 46 KB
          </p>
        </div>
        <div className="flex gap-3 w-full max-w-sm pt-2">
          <button className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-md">
            <Download className="w-4 h-4" /> Word (.docx) 다운로드
          </button>
        </div>
      </div>
    </div>
  );
};
