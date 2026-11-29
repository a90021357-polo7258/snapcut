import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Scissors,
  FileSpreadsheet,
  Download,
  Sparkles,
  Archive,
  CheckCircle2,
  ShieldCheck,
  Layers,
  FileText,
  Check,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface CsvSplitShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

interface CsvChunk {
  id: string;
  filename: string;
  rowsRange: string;
  rowCount: string;
  sizeLabel: string;
  color: string;
}

export function CsvSplitShowcaseStage({ spec }: CsvSplitShowcaseStageProps) {
  const [chunkSize, setChunkSize] = useState<number>(10000); // 10,000행 기준
  const [includeHeader, setIncludeHeader] = useState<boolean>(true);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportSuccess, setExportSuccess] = useState<boolean>(false);

  const totalRows = 100000;
  const chunkCount = Math.ceil(totalRows / chunkSize);

  const sampleChunks: CsvChunk[] = [
    { id: 'c-1', filename: 'orders_2026_part_01.csv', rowsRange: '1 ~ 10,000행', rowCount: '10,000행', sizeLabel: '4.85 MB', color: '#FF4200' },
    { id: 'c-2', filename: 'orders_2026_part_02.csv', rowsRange: '10,001 ~ 20,000행', rowCount: '10,000행', sizeLabel: '4.84 MB', color: '#3B82F6' },
    { id: 'c-3', filename: 'orders_2026_part_03.csv', rowsRange: '20,001 ~ 30,000행', rowCount: '10,000행', sizeLabel: '4.86 MB', color: '#10B981' },
    { id: 'c-4', filename: 'orders_2026_part_04.csv', rowsRange: '30,001 ~ 40,000행', rowCount: '10,000행', sizeLabel: '4.85 MB', color: '#8B5CF6' },
  ];

  const handleExportZip = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 3000);
    }, 1200);
  };

  return (
    <div className="w-full bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xl overflow-hidden p-5 sm:p-7 space-y-6">
      {/* 1. 단 1줄 컴팩트 툴바 (오렌지 테두리 스마트 바 규격) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-orange-50/50 dark:bg-orange-950/20 border border-[#FF4200]/40 ring-1 ring-[#FF4200]/25 shadow-[0_2px_12px_rgba(255,66,0,0.12)]">
        {/* 좌측: 아이콘 + 도구 뱃지 */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#FF4200] text-white flex items-center justify-center shadow-sm">
            <Scissors className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-black tracking-wider text-slate-800 dark:text-slate-100 uppercase font-mono">
              CSV CHUNK SLICER
            </span>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#FF4200]/15 text-[#FF4200] border border-[#FF4200]/30 font-mono">
              대용량 10만 행 분할
            </span>
          </div>
        </div>

        {/* 중앙: 분할 크기 선택 */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-0.5">
            {[
              { size: 10000, label: '10,000행' },
              { size: 25000, label: '25,000행' },
              { size: 50000, label: '50,000행' },
            ].map((item) => (
              <button
                key={item.size}
                onClick={() => setChunkSize(item.size)}
                className={cn(
                  'px-2.5 py-1 text-[11px] font-bold rounded transition-all',
                  chunkSize === item.size
                    ? 'bg-[#FF4200] text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                )}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* 헤더 복제 토글 */}
          <button
            onClick={() => setIncludeHeader(!includeHeader)}
            className={cn(
              'px-2.5 py-1 text-[11px] font-bold rounded-lg border transition-all flex items-center gap-1.5 cursor-pointer',
              includeHeader
                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/40'
                : 'bg-white dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700'
            )}
          >
            <Check className="w-3 h-3" />
            <span>헤더 행 자동 복제</span>
          </button>
        </div>

        {/* 우측: ZIP 일괄 다운로드 */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleExportZip}
            disabled={isExporting}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#FF4200] text-white hover:bg-[#E03A00] transition-all shadow-sm disabled:opacity-60 cursor-pointer"
          >
            {isExporting ? (
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
            ) : exportSuccess ? (
              <CheckCircle2 className="w-3.5 h-3.5" />
            ) : (
              <Archive className="w-3.5 h-3.5" />
            )}
            <span>{isExporting ? '청크 분할 중...' : exportSuccess ? 'ZIP 다운로드 완료!' : `전체 ${chunkCount}개 청크 ZIP 저장`}</span>
          </button>
        </div>
      </div>

      {/* 2. 중앙 원본 파일 인포 및 분할 청크 덱 */}
      <div className="space-y-4">
        {/* 원본 파일 스펙 바 */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-orange-100 dark:bg-orange-950/40 text-[#FF4200] flex items-center justify-center font-bold">
              CSV
            </div>
            <div>
              <h5 className="text-xs font-bold text-slate-800 dark:text-slate-100">
                ecommerce_orders_2026_100k.csv
              </h5>
              <p className="text-[10px] font-mono text-slate-400 mt-0.5">
                총 100,000행 • 14개 컬럼 • 48.5 MB • UTF-8 인코딩
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-slate-500">분할 예정:</span>
            <span className="font-bold text-[#FF4200] bg-orange-50 dark:bg-orange-950/40 px-2 py-0.5 rounded border border-orange-200 dark:border-orange-800">
              {chunkCount}개 파일 ({chunkSize.toLocaleString()}행씩)
            </span>
          </div>
        </div>

        {/* 생성될 분할 청크 카드 그리드 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {sampleChunks.map((chunk, idx) => (
            <div
              key={chunk.id}
              className="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-950/70 hover:border-orange-500/50 transition-all flex flex-col justify-between gap-3 shadow-xs"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span
                    style={{ backgroundColor: chunk.color }}
                    className="w-2 h-2 rounded-full"
                  />
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">
                    PART 0{idx + 1}
                  </span>
                </div>
                <h6 className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                  {chunk.filename}
                </h6>
                <div className="text-[10px] font-mono text-slate-500 space-y-0.5">
                  <div>범위: <strong>{chunk.rowsRange}</strong></div>
                  <div>용량: <strong>{chunk.sizeLabel}</strong></div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                  ✓ 헤더 주입됨
                </span>
                <button
                  onClick={handleExportZip}
                  className="p-1 rounded text-slate-400 hover:text-slate-800 dark:hover:text-white transition-all cursor-pointer"
                  title="이 파일만 개별 다운로드"
                >
                  <Download className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. 하단 텔레메트리 스마트 바 (단일 오렌지 테두리 토큰) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-[#FF4200]/30 text-xs text-slate-600 dark:text-slate-300">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>
            대용량 스트리밍 분할: <strong>대용량 파일 분할 및 엑셀 행 수 제한 대응</strong>
          </span>
        </div>
        <div className="flex items-center gap-4 text-[11px] font-mono text-slate-500">
          <span>분할 방식: <strong>대용량 행 분할</strong></span>
          <span>보안: <strong>브라우저 우선</strong></span>
        </div>
      </div>
    </div>
  );
}
