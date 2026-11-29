import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Braces,
  FileText,
  Download,
  Copy,
  Check,
  Sparkles,
  ChevronRight,
  ChevronDown,
  Layers,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Table,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface CsvJsonShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

const SAMPLE_CSV = `id,name,role,department,isActive,projects.count,stats.score
1,김철수,Lead Architect,AI Engineering,true,12,98.5
2,이영희,Product Manager,Platform SaaS,true,8,94.2
3,박민수,Frontend Dev,Design Systems,false,5,88.0
4,최지은,Data Scientist,Neural Models,true,14,99.1`;

export function CsvJsonShowcaseStage({ spec }: CsvJsonShowcaseStageProps) {
  const [useDotNotation, setUseDotNotation] = useState<boolean>(true);
  const [outputMode, setOutputMode] = useState<'array' | 'object'>('array');
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportSuccess, setExportSuccess] = useState<boolean>(false);
  const [collapsedKeys, setCollapsedKeys] = useState<Record<string, boolean>>({});

  const toggleCollapse = (key: string) => {
    setCollapsedKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleCopy = () => {
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 3000);
    }, 1000);
  };

  return (
    <div className="w-full bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xl overflow-hidden p-5 sm:p-7 space-y-6">
      {/* 1. 단 1줄 컴팩트 툴바 (오렌지 테두리 스마트 바 규격) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-orange-50/50 dark:bg-orange-950/20 border border-[#FF4200]/40 ring-1 ring-[#FF4200]/25 shadow-[0_2px_12px_rgba(255,66,0,0.12)]">
        {/* 좌측: 아이콘 + 도구 뱃지 */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#FF4200] text-white flex items-center justify-center shadow-sm">
            <Braces className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-black tracking-wider text-slate-800 dark:text-slate-100 uppercase font-mono">
              CSV ➔ JSON STRUCTURIZER
            </span>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#FF4200]/15 text-[#FF4200] border border-[#FF4200]/30 font-mono">
              Strict Type-Casting
            </span>
          </div>
        </div>

        {/* 중앙: 파싱 모드 옵션 */}
        <div className="flex items-center gap-2">
          {/* 배열 vs 오브젝트 맵 */}
          <div className="flex items-center bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-0.5">
            <button
              onClick={() => setOutputMode('array')}
              className={cn(
                'px-2.5 py-1 text-[11px] font-bold rounded transition-all',
                outputMode === 'array'
                  ? 'bg-[#FF4200] text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              )}
            >
              배열 (Array)
            </button>
            <button
              onClick={() => setOutputMode('object')}
              className={cn(
                'px-2.5 py-1 text-[11px] font-bold rounded transition-all',
                outputMode === 'object'
                  ? 'bg-[#FF4200] text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              )}
            >
              키 맵 (Map)
            </button>
          </div>

          {/* 중첩 객체(Dot Notation) 토글 */}
          <button
            onClick={() => setUseDotNotation(!useDotNotation)}
            className={cn(
              'px-2.5 py-1 text-[11px] font-bold rounded-lg border transition-all flex items-center gap-1.5 cursor-pointer',
              useDotNotation
                ? 'bg-orange-500/10 text-[#FF4200] border-[#FF4200]/40'
                : 'bg-white dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700'
            )}
          >
            <Layers className="w-3 h-3" />
            <span>중첩 구조화 (a.b)</span>
          </button>
        </div>

        {/* 우측: 복사 + 다운로드 버튼 */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:text-[#FF4200] transition-all shadow-xs cursor-pointer"
          >
            {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{isCopied ? '복사됨!' : 'JSON 복사'}</span>
          </button>

          <button
            onClick={handleExport}
            disabled={isExporting}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#FF4200] text-white hover:bg-[#E03A00] transition-all shadow-sm disabled:opacity-60 cursor-pointer"
          >
            {isExporting ? (
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
            ) : exportSuccess ? (
              <CheckCircle2 className="w-3.5 h-3.5" />
            ) : (
              <Download className="w-3.5 h-3.5" />
            )}
            <span>{isExporting ? '생성 중...' : exportSuccess ? '저장 완료!' : 'JSON (.json) 저장'}</span>
          </button>
        </div>
      </div>

      {/* 2. 중앙 듀얼 스플릿 뷰포트 (입력 CSV ➔ 구조화 JSON 트리) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* 좌측 (5 cols): 원본 플랫 CSV 테이블/텍스트 */}
        <div className="lg:col-span-5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4 flex flex-col justify-between space-y-3">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300 font-mono">
              <span className="flex items-center gap-1.5">
                <Table className="w-3.5 h-3.5 text-orange-500" />
                <span>INPUT: RAW CSV (4 ROWS)</span>
              </span>
              <span className="text-[10px] text-slate-400">Comma Delimited</span>
            </div>

            <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed overflow-x-auto">
              <pre>{SAMPLE_CSV}</pre>
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-orange-50/70 dark:bg-orange-950/30 border border-orange-200/50 dark:border-orange-800/40 text-[11px] text-slate-600 dark:text-slate-300 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-[#FF4200]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>지능형 파서 텔레메트리</span>
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">
              'true/false' ➔ boolean, '12/98.5' ➔ number 자동 캐스팅 및 'projects.count' 점 표기법 중첩 트리 객체 자동 구성
            </p>
          </div>
        </div>

        {/* 중앙 화살표 인디케이터 (데스크탑) */}
        <div className="hidden lg:flex lg:col-span-1 items-center justify-center">
          <div className="w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-950/50 text-[#FF4200] flex items-center justify-center border border-orange-300 dark:border-orange-800 shadow-xs">
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>

        {/* 우측 (6 cols): 구조화된 인터랙티브 JSON 트리 뷰어 */}
        <div className="lg:col-span-6 rounded-xl border border-slate-700 bg-[#0B0F19] p-4 text-xs font-mono text-slate-200 overflow-hidden flex flex-col justify-between shadow-2xl">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 pb-2 border-b border-slate-800">
              <span className="flex items-center gap-1.5 text-sky-400">
                <Braces className="w-3.5 h-3.5" />
                <span>OUTPUT: STRUCTURED JSON AST</span>
              </span>
              <span className="text-[10px] text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/60">
                Valid JSON
              </span>
            </div>

            {/* 인터랙티브 접기/펼치기 JSON 트리 */}
            <div className="space-y-1 py-1 overflow-x-auto max-h-[300px] scrollbar-thin scrollbar-thumb-slate-700">
              <div className="text-slate-400">[</div>

              {[
                {
                  id: 1,
                  name: '김철수',
                  role: 'Lead Architect',
                  department: 'AI Engineering',
                  isActive: true,
                  projects: { count: 12 },
                  stats: { score: 98.5 },
                },
                {
                  id: 2,
                  name: '이영희',
                  role: 'Product Manager',
                  department: 'Platform SaaS',
                  isActive: true,
                  projects: { count: 8 },
                  stats: { score: 94.2 },
                },
              ].map((item, idx) => {
                const isCollapsed = collapsedKeys[`item-${idx}`];
                return (
                  <div key={idx} className="pl-4 space-y-0.5">
                    <div className="flex items-center gap-1 cursor-pointer select-none" onClick={() => toggleCollapse(`item-${idx}`)}>
                      {isCollapsed ? (
                        <ChevronRight className="w-3 h-3 text-slate-500" />
                      ) : (
                        <ChevronDown className="w-3 h-3 text-slate-500" />
                      )}
                      <span className="text-slate-400">&#123;</span>
                      {isCollapsed && (
                        <span className="text-slate-500 text-[11px] bg-slate-800/60 px-1.5 py-0.2 rounded">
                          id: {item.id}, name: "{item.name}" ... &#125;,
                        </span>
                      )}
                    </div>

                    {!isCollapsed && (
                      <div className="pl-4 space-y-0.5 border-l border-slate-800">
                        <div>
                          <span className="text-sky-400">"id"</span>: <span className="text-orange-400">{item.id}</span>,
                        </div>
                        <div>
                          <span className="text-sky-400">"name"</span>: <span className="text-emerald-400">"{item.name}"</span>,
                        </div>
                        <div>
                          <span className="text-sky-400">"role"</span>: <span className="text-emerald-400">"{item.role}"</span>,
                        </div>
                        <div>
                          <span className="text-sky-400">"isActive"</span>: <span className="text-purple-400">{item.isActive.toString()}</span>,
                        </div>
                        {useDotNotation ? (
                          <>
                            <div>
                              <span className="text-sky-400">"projects"</span>: &#123; <span className="text-sky-400">"count"</span>: <span className="text-orange-400">{item.projects.count}</span> &#125;,
                            </div>
                            <div>
                              <span className="text-sky-400">"stats"</span>: &#123; <span className="text-sky-400">"score"</span>: <span className="text-orange-400">{item.stats.score}</span> &#125;
                            </div>
                          </>
                        ) : (
                          <>
                            <div>
                              <span className="text-sky-400">"projects.count"</span>: <span className="text-orange-400">{item.projects.count}</span>,
                            </div>
                            <div>
                              <span className="text-sky-400">"stats.score"</span>: <span className="text-orange-400">{item.stats.score}</span>
                            </div>
                          </>
                        )}
                      </div>
                    )}

                    {!isCollapsed && <div className="text-slate-400">&#125;,</div>}
                  </div>
                );
              })}

              <div className="pl-4 text-slate-500 text-[11px] italic">
                ... 2개의 아이템이 더 포함되어 있습니다.
              </div>
              <div className="text-slate-400">]</div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-400 flex items-center justify-between">
            <span>인코딩: UTF-8</span>
            <span>4개 객체 파싱 완료</span>
          </div>
        </div>
      </div>

      {/* 3. 하단 텔레메트리 스마트 바 (단일 오렌지 테두리 토큰) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-[#FF4200]/30 text-xs text-slate-600 dark:text-slate-300">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>
            데이터베이스 및 API 규격: <strong>MongoDB, PostgreSQL JSONB, RESTful Payload 폭넓은 호환</strong>
          </span>
        </div>
        <div className="flex items-center gap-4 text-[11px] font-mono text-slate-500">
          <span>출력 검증: <strong>표준 JSON</strong></span>
          <span>보안: <strong>브라우저 우선</strong></span>
        </div>
      </div>
    </div>
  );
}
