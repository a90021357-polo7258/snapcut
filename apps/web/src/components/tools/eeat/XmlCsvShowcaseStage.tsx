import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileSpreadsheet,
  Code2,
  Table,
  Download,
  Copy,
  Check,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Layers,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface XmlCsvShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

const SAMPLE_XML_SOURCE = `<invoices>
  <invoice id="INV-2026-001">
    <client>
      <name>(주)안티그래비티</name>
      <taxNo>123-45-67890</taxNo>
    </client>
    <amount currency="KRW">15000000</amount>
    <date>2026-10-18</date>
    <status>승인완료</status>
  </invoice>
  <invoice id="INV-2026-002">
    <client>
      <name>넥서스 미디어</name>
      <taxNo>987-65-43210</taxNo>
    </client>
    <amount currency="KRW">24500000</amount>
    <date>2026-10-17</date>
    <status>정산대기</status>
  </invoice>
  <invoice id="INV-2026-003">
    <client>
      <name>네오 테크놀로지</name>
      <taxNo>456-78-12345</taxNo>
    </client>
    <amount currency="KRW">8900000</amount>
    <date>2026-10-16</date>
    <status>승인완료</status>
  </invoice>
</invoices>`;

const FLATTENED_ROWS = [
  { id: 'INV-2026-001', name: '(주)안티그래비티', taxNo: '123-45-67890', amount: '₩15,000,000', date: '2026-10-18', status: '승인완료' },
  { id: 'INV-2026-002', name: '넥서스 미디어', taxNo: '987-65-43210', amount: '₩24,500,000', date: '2026-10-17', status: '정산대기' },
  { id: 'INV-2026-003', name: '네오 테크놀로지', taxNo: '456-78-12345', amount: '₩8,900,000', date: '2026-10-16', status: '승인완료' },
];

export function XmlCsvShowcaseStage({ spec }: XmlCsvShowcaseStageProps) {
  const [delimiter, setDelimiter] = useState<',' | '\t'>(',');
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportSuccess, setExportSuccess] = useState<boolean>(false);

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
            <FileSpreadsheet className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-black tracking-wider text-slate-800 dark:text-slate-100 uppercase font-mono">
              XML ➔ CSV FLATTENER
            </span>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#FF4200]/15 text-[#FF4200] border border-[#FF4200]/30 font-mono">
              계층형 트리 평탄화
            </span>
          </div>
        </div>

        {/* 중앙: 반복 노드 및 구분자 설정 */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-mono text-slate-600 dark:text-slate-300">
            <span className="text-slate-400">반복 태그:</span>
            <span className="text-[#FF4200] font-bold">&lt;invoice&gt;</span>
          </div>

          <div className="flex items-center bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-0.5">
            <button
              onClick={() => setDelimiter(',')}
              className={cn(
                'px-2 py-1 text-[11px] font-bold rounded transition-all',
                delimiter === ','
                  ? 'bg-[#FF4200] text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              )}
            >
              CSV (쉼표)
            </button>
            <button
              onClick={() => setDelimiter('\t')}
              className={cn(
                'px-2 py-1 text-[11px] font-bold rounded transition-all',
                delimiter === '\t'
                  ? 'bg-[#FF4200] text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              )}
            >
              TSV (탭)
            </button>
          </div>
        </div>

        {/* 우측: 복사 + 다운로드 버튼 */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:text-[#FF4200] transition-all shadow-xs cursor-pointer"
          >
            {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{isCopied ? '복사됨!' : 'CSV 복사'}</span>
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
            <span>{isExporting ? '평탄화 중...' : exportSuccess ? '저장 완료!' : 'CSV (.csv) 저장'}</span>
          </button>
        </div>
      </div>

      {/* 2. 중앙 듀얼 스플릿 뷰포트 (XML 계층 ➔ CSV 테이블 평탄화) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* 좌측 (5 cols): 원본 계층형 XML 트리 */}
        <div className="lg:col-span-5 rounded-xl border border-slate-700 bg-[#0B0F19] p-4 text-xs font-mono text-slate-200 flex flex-col justify-between shadow-xl">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 pb-2 border-b border-slate-800">
              <span className="flex items-center gap-1.5 text-rose-400">
                <Code2 className="w-3.5 h-3.5" />
                <span>INPUT: NESTED XML TREE</span>
              </span>
              <span className="text-[10px] text-slate-400">Depth: 3 레벨 중첩</span>
            </div>

            <div className="p-2 rounded bg-slate-950/70 text-emerald-300 overflow-x-auto max-h-[300px] scrollbar-thin scrollbar-thumb-slate-700 leading-relaxed text-[11px]">
              <pre>{SAMPLE_XML_SOURCE}</pre>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-400 flex items-center justify-between">
            <span>&lt;client&gt; 하위 노드 자동 병합</span>
            <span>속성 @id ➔ 컬럼 매핑</span>
          </div>
        </div>

        {/* 중앙 화살표 인디케이터 (데스크탑) */}
        <div className="hidden lg:flex lg:col-span-1 items-center justify-center">
          <div className="w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-950/50 text-[#FF4200] flex items-center justify-center border border-orange-300 dark:border-orange-800 shadow-xs">
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>

        {/* 우측 (6 cols): 평탄화된 CSV 2D 스프레드시트 테이블 */}
        <div className="lg:col-span-6 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-950 p-4 flex flex-col justify-between shadow-lg">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300 pb-2 border-b border-slate-200 dark:border-slate-800">
              <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-mono">
                <Table className="w-3.5 h-3.5" />
                <span>OUTPUT: FLATTENED 2D TABLE</span>
              </span>
              <span className="text-[10px] text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded font-mono font-bold">
                3개 레코드 평탄화
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800/80 text-[11px] font-mono text-slate-600 dark:text-slate-300">
                    <th className="p-2 border-b border-slate-200 dark:border-slate-700">invoice.id</th>
                    <th className="p-2 border-b border-slate-200 dark:border-slate-700">client.name</th>
                    <th className="p-2 border-b border-slate-200 dark:border-slate-700">amount</th>
                    <th className="p-2 border-b border-slate-200 dark:border-slate-700">status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-medium">
                  {FLATTENED_ROWS.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/60">
                      <td className="p-2 font-mono text-slate-500 dark:text-slate-400">{row.id}</td>
                      <td className="p-2 text-slate-800 dark:text-slate-200 font-bold">{row.name}</td>
                      <td className="p-2 font-mono text-slate-700 dark:text-slate-300">{row.amount}</td>
                      <td className="p-2">
                        <span
                          className={cn(
                            'px-1.5 py-0.5 rounded text-[10px] font-bold font-mono',
                            row.status === '승인완료'
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                              : 'bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300'
                          )}
                        >
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 text-[10px] text-slate-500 flex items-center justify-between">
            <span>엑셀 호환 UTF-8 with BOM 인코딩</span>
            <span>헤더 열 구조 자동 정렬</span>
          </div>
        </div>
      </div>

      {/* 3. 하단 텔레메트리 스마트 바 (단일 오렌지 테두리 토큰) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-[#FF4200]/30 text-xs text-slate-600 dark:text-slate-300">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>
            전자세금계산서, ERP, 관세청 XML <strong>자동 필드 평탄화 및 CSV 내보내기 지원</strong>
          </span>
        </div>
        <div className="flex items-center gap-4 text-[11px] font-mono text-slate-500">
          <span>변환 방식: <strong>표준 스키마 파싱</strong></span>
          <span>보안: <strong>브라우저 우선</strong></span>
        </div>
      </div>
    </div>
  );
}
