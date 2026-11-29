import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Layers,
  FileSpreadsheet,
  Download,
  Copy,
  Check,
  Sparkles,
  ArrowDown,
  ShieldCheck,
  CheckCircle2,
  Trash2,
  Plus,
  Filter,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface CsvMergeShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

interface SourceCsvFile {
  id: string;
  name: string;
  rows: number;
  size: string;
  badge: string;
  color: string;
}

export function CsvMergeShowcaseStage({ spec }: CsvMergeShowcaseStageProps) {
  const [dedup, setDedup] = useState<boolean>(true);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportSuccess, setExportSuccess] = useState<boolean>(false);

  const files: SourceCsvFile[] = [
    { id: 'f1', name: '2026_01_Q1_sales.csv', rows: 1250, size: '480 KB', badge: '1월 결제', color: '#FF4200' },
    { id: 'f2', name: '2026_02_Q1_sales.csv', rows: 1840, size: '690 KB', badge: '2월 결제', color: '#3B82F6' },
    { id: 'f3', name: '2026_03_Q1_sales.csv', rows: 2110, size: '810 KB', badge: '3월 결제', color: '#10B981' },
  ];

  const mergedRows = [
    { source: '1월', color: '#FF4200', id: 'ORD-1001', date: '2026-01-15', client: '(주)안티그래비티', amount: '₩14,850,000' },
    { source: '1월', color: '#FF4200', id: 'ORD-1002', date: '2026-01-28', client: '넥서스 미디어', amount: '₩28,400,000' },
    { source: '2월', color: '#3B82F6', id: 'ORD-2001', date: '2026-02-10', client: '네오 사운드 랩', amount: '₩9,200,000' },
    { source: '2월', color: '#3B82F6', id: 'ORD-2002', date: '2026-02-24', client: '알파 디자인 그룹', amount: '₩18,750,000' },
    { source: '3월', color: '#10B981', id: 'ORD-3001', date: '2026-03-05', client: '사이버 호라이즌', amount: '₩32,100,000' },
    { source: '3월', color: '#10B981', id: 'ORD-3002', date: '2026-03-22', client: '딥마인드 코어', amount: '₩21,500,000' },
  ];

  const totalRawRows = 5200;
  const dedupCount = dedup ? 180 : 0;
  const finalRowCount = totalRawRows - dedupCount;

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
            <Layers className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-black tracking-wider text-slate-800 dark:text-slate-100 uppercase font-mono">
              MERGE CSVS
            </span>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#FF4200]/15 text-[#FF4200] border border-[#FF4200]/30 font-mono">
              3개 파일 스키마 병합
            </span>
          </div>
        </div>

        {/* 중앙: 옵션 (중복 제거 토글) */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setDedup(!dedup)}
            className={cn(
              'px-2.5 py-1 text-[11px] font-bold rounded-lg border transition-all flex items-center gap-1.5 cursor-pointer',
              dedup
                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/40'
                : 'bg-white dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700'
            )}
          >
            <Check className="w-3 h-3" />
            <span>중복 행 자동 제거 (-180행)</span>
          </button>

          <span className="text-[11px] font-mono text-slate-500 hidden sm:inline-block">
            공통 헤더 5개 자동 정렬됨
          </span>
        </div>

        {/* 우측: 다운로드 버튼 */}
        <div className="flex items-center gap-2">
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
            <span>{isExporting ? '병합 중...' : exportSuccess ? '저장 완료!' : `통합 CSV 저장 (${finalRowCount.toLocaleString()}행)`}</span>
          </button>
        </div>
      </div>

      {/* 2. 중앙 뷰포트: 결합 파일 덱 ➔ 통합 마스터 스프레드시트 */}
      <div className="space-y-4">
        {/* 상단: 3개 입력 파일 덱 */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {files.map((file, idx) => (
            <div
              key={file.id}
              className="p-3 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 flex items-center justify-between shadow-xs"
            >
              <div className="flex items-center gap-2.5">
                <span
                  style={{ backgroundColor: file.color }}
                  className="w-2 h-7 rounded-full"
                />
                <div>
                  <h6 className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate max-w-[130px]">
                    {file.name}
                  </h6>
                  <p className="text-[10px] font-mono text-slate-400">
                    {file.rows.toLocaleString()}행 • {file.size}
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                {file.badge}
              </span>
            </div>
          ))}
        </div>

        {/* 결합 화살표 인디케이터 */}
        <div className="flex items-center justify-center -my-1">
          <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-orange-100 dark:bg-orange-950/40 text-[#FF4200] text-[11px] font-mono font-bold border border-orange-200 dark:border-orange-800 shadow-xs">
            <ArrowDown className="w-3 h-3" />
            <span>공통 스키마(ID, Date, Client, Amount) 자동 결합</span>
          </div>
        </div>

        {/* 하단: 병합된 마스터 CSV 스프레드시트 뷰 */}
        <div className="rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-950 p-4 shadow-lg overflow-hidden space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300 pb-2 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
              <span>OUTPUT: MASTER CONSOLIDATED CSV (총 {finalRowCount.toLocaleString()}행)</span>
            </div>
            <span className="text-[11px] font-mono text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded font-bold">
              중복 {dedupCount}행 필터링 완료
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800/80 text-[11px] font-mono text-slate-600 dark:text-slate-300">
                  <th className="p-2 border-b border-slate-200 dark:border-slate-700">출처</th>
                  <th className="p-2 border-b border-slate-200 dark:border-slate-700">order_id</th>
                  <th className="p-2 border-b border-slate-200 dark:border-slate-700">date</th>
                  <th className="p-2 border-b border-slate-200 dark:border-slate-700">client_name</th>
                  <th className="p-2 border-b border-slate-200 dark:border-slate-700 text-right">amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-medium">
                {mergedRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-900/60">
                    <td className="p-2">
                      <span
                        style={{ color: row.color, backgroundColor: `${row.color}15`, borderColor: `${row.color}30` }}
                        className="px-1.5 py-0.5 rounded text-[10px] font-bold font-mono border"
                      >
                        {row.source}
                      </span>
                    </td>
                    <td className="p-2 font-mono text-slate-600 dark:text-slate-300">{row.id}</td>
                    <td className="p-2 font-mono text-slate-500">{row.date}</td>
                    <td className="p-2 text-slate-800 dark:text-slate-200 font-bold">{row.client}</td>
                    <td className="p-2 font-mono text-right text-slate-800 dark:text-slate-100 font-bold">{row.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-[10px] font-mono text-slate-400 flex items-center justify-between">
            <span>인코딩: UTF-8 with BOM</span>
            <span>메모리 누수 0% 스트림 병합</span>
          </div>
        </div>
      </div>

      {/* 3. 하단 텔레메트리 스마트 바 (단일 오렌지 테두리 토큰) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-[#FF4200]/30 text-xs text-slate-600 dark:text-slate-300">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>
            멀티 CSV 스키마 병합: <strong>헤더 순서 불일치 자동 정렬 및 중복 데이터(Deduplication) 자동 필터링</strong>
          </span>
        </div>
        <div className="flex items-center gap-4 text-[11px] font-mono text-slate-500">
          <span>처리 방식: <strong>일괄 병합</strong></span>
          <span>보안: <strong>브라우저 우선</strong></span>
        </div>
      </div>
    </div>
  );
}
