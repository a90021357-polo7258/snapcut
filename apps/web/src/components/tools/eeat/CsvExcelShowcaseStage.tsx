import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileSpreadsheet,
  FileText,
  Download,
  Sparkles,
  CheckCircle2,
  RefreshCw,
  ArrowRightLeft,
  Filter,
  ShieldCheck,
  Code2,
  Eye,
  Plus,
  Table as TableIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SnapCutArchiveMotionBackground } from './humbleops_anchored/viewers/SnapCutArchiveMotionBackground';

interface CsvExcelShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

interface CellData {
  id: string;
  name: string;
  revenue: string;
  date: string;
  status: '결제완료' | '승인대기' | '정산완료';
  vat: string;
}

const SAMPLE_ROWS: CellData[] = [
  { id: '001', name: '(주)안티그래비티', revenue: '₩14,850,000', date: '2026-10-18', status: '결제완료', vat: '₩1,485,000' },
  { id: '002', name: '넥서스 미디어 랩', revenue: '₩28,400,000', date: '2026-10-17', status: '정산완료', vat: '₩2,840,000' },
  { id: '003', name: '네오 사운드 스튜디오', revenue: '₩9,200,000', date: '2026-10-16', status: '결제완료', vat: '₩920,000' },
  { id: '004', name: '알파 디자인 그룹', revenue: '₩18,750,000', date: '2026-10-15', status: '승인대기', vat: '₩1,875,000' },
  { id: '005', name: '사이버 호라이즌', revenue: '₩32,100,000', date: '2026-10-14', status: '정산완료', vat: '₩3,210,000' },
  { id: '006', name: '딥마인드 크리에이티브', revenue: '₩21,500,000', date: '2026-10-13', status: '결제완료', vat: '₩2,150,000' },
];

const RAW_CSV_TEXT = `ID,고객사명,매출액,결제일시,처리상태,부가세
"001","(주)안티그래비티","14850000","2026-10-18","결제완료","1485000"
"002","넥서스 미디어 랩","28400000","2026-10-17","정산완료","2840000"
"003","네오 사운드 스튜디오","9200000","2026-10-16","결제완료","920000"
"004","알파 디자인 그룹","18750000","2026-10-15","승인대기","1875000"
"005","사이버 호라이즌","32100000","2026-10-14","정산완료","3210000"
"006","딥마인드 크리에이티브","21500000","2026-10-13","결제완료","2150000"`;

export function CsvExcelShowcaseStage({ spec }: CsvExcelShowcaseStageProps) {
  const [direction, setDirection] = useState<'csv-to-excel' | 'excel-to-csv'>('csv-to-excel');
  const [activeTab, setActiveTab] = useState<'sheet' | 'raw-csv'>('sheet');
  const [selectedCell, setSelectedCell] = useState<{ row: number; col: string; val: string }>({
    row: 1,
    col: 'B',
    val: '(주)안티그래비티',
  });
  const [formulaValue, setFormulaValue] = useState<string>('(주)안티그래비티');
  const [activeSheet, setActiveSheet] = useState<number>(1);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportSuccess, setExportSuccess] = useState<boolean>(false);

  const handleCellClick = (rowIdx: number, colKey: string, value: string) => {
    setSelectedCell({ row: rowIdx + 1, col: colKey, val: value });
    setFormulaValue(value);
  };

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 3000);
    }, 1000);
  };

  const toggleDirection = () => {
    setDirection((prev) => (prev === 'csv-to-excel' ? 'excel-to-csv' : 'csv-to-excel'));
  };

  return (
    <div className="w-full bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xl overflow-hidden p-5 sm:p-7 space-y-6">
      {/* 1. 단 1줄 컴팩트 툴바 (오렌지 테두리 스마트 바 규격) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-orange-50/50 dark:bg-orange-950/20 border border-[#FF4200]/40 ring-1 ring-[#FF4200]/25 shadow-[0_2px_12px_rgba(255,66,0,0.12)]">
        {/* 좌측: 아이콘 + 도구 뱃지 */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#107C41] text-white flex items-center justify-center shadow-sm">
            <FileSpreadsheet className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-black tracking-wider text-slate-800 dark:text-slate-100 uppercase font-mono">
              CSV ↔ EXCEL STUDIO
            </span>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#107C41]/15 text-[#107C41] dark:text-emerald-400 border border-[#107C41]/30 font-mono">
              SheetJS v0.20 양방향 엔진
            </span>
          </div>
        </div>

        {/* 중앙: 변환 방향 토글 알약 */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleDirection}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-[#107C41] transition-all shadow-xs cursor-pointer"
          >
            <span className={cn(direction === 'csv-to-excel' ? 'text-[#107C41] dark:text-emerald-400 font-black' : 'text-slate-500')}>
              CSV
            </span>
            <ArrowRightLeft className="w-3.5 h-3.5 text-slate-400" />
            <span className={cn(direction === 'excel-to-csv' ? 'text-[#107C41] dark:text-emerald-400 font-black' : 'text-slate-500')}>
              Excel (.xlsx)
            </span>
          </button>

          {/* 스프레드시트 vs Raw CSV 뷰 토글 */}
          <div className="flex items-center bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-0.5">
            <button
              onClick={() => setActiveTab('sheet')}
              className={cn(
                'flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold rounded transition-all',
                activeTab === 'sheet'
                  ? 'bg-[#107C41] text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              )}
            >
              <TableIcon className="w-3 h-3" />
              <span>엑셀 그리드 뷰</span>
            </button>
            <button
              onClick={() => setActiveTab('raw-csv')}
              className={cn(
                'flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold rounded transition-all',
                activeTab === 'raw-csv'
                  ? 'bg-[#107C41] text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              )}
            >
              <Code2 className="w-3 h-3" />
              <span>Raw CSV 소스</span>
            </button>
          </div>
        </div>

        {/* 우측: UTF-8 뱃지 + 다운로드 버튼 */}
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
            <ShieldCheck className="w-3 h-3 text-emerald-600" />
            <span>UTF-8 with BOM 한글 안심</span>
          </span>

          <button
            onClick={handleExport}
            disabled={isExporting}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#107C41] text-white hover:bg-[#0E6835] transition-all shadow-sm disabled:opacity-60 cursor-pointer"
          >
            {isExporting ? (
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
            ) : exportSuccess ? (
              <CheckCircle2 className="w-3.5 h-3.5" />
            ) : (
              <Download className="w-3.5 h-3.5" />
            )}
            <span>
              {isExporting
                ? '변환 중...'
                : exportSuccess
                ? '다운로드 완료!'
                : direction === 'csv-to-excel'
                ? '엑셀 (.xlsx) 저장'
                : 'CSV (.csv) 저장'}
            </span>
          </button>
        </div>
      </div>

      {/* 2. 중앙 엑셀 스프레드시트 워크벤치 뷰포트 */}
      <div className="relative rounded-xl border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-950/90 overflow-hidden shadow-lg select-none">
        {/* 🏛️ 스위스 인더스트리얼 파일·압축 테크니컬 마스터 배경 엔진 상속 */}
        <SnapCutArchiveMotionBackground mode="spreadsheet" className="opacity-20 pointer-events-none" />
        {/* A. 엑셀 수식 입력줄 (Formula Bar) */}
        <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-xs font-mono">
          {/* 셀 주소 네임박스 */}
          <div className="w-16 px-2 py-0.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded text-center font-bold text-slate-800 dark:text-slate-200">
            {selectedCell.col}
            {selectedCell.row}
          </div>
          {/* 수식 기호 fx */}
          <span className="font-bold font-serif italic text-emerald-600 dark:text-emerald-400 px-1 text-sm">
            fx
          </span>
          {/* 수식/값 입력 필드 */}
          <input
            type="text"
            value={formulaValue}
            onChange={(e) => setFormulaValue(e.target.value)}
            className="flex-1 px-2 py-0.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-slate-800 dark:text-slate-200 focus:outline-none focus:border-[#107C41]"
          />
        </div>

        {/* B. 메인 뷰: 스프레드시트 그리드 vs Raw CSV */}
        {activeTab === 'sheet' ? (
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              {/* 열 헤더 (A, B, C, D, E, F) */}
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono">
                  {/* 행 번호 컬럼 코너 */}
                  <th className="w-10 border-r border-b border-slate-300 dark:border-slate-700 p-1.5 text-center font-normal text-slate-400 bg-slate-200/70 dark:bg-slate-800/90">
                    #
                  </th>
                  {[
                    { col: 'A', name: 'ID (앞자리 0 보존)', width: 'w-24' },
                    { col: 'B', name: '고객사명 (한글 인코딩)', width: 'w-44' },
                    { col: 'C', name: '매출액 (통화 서식)', width: 'w-36' },
                    { col: 'D', name: '결제일시 (날짜 포맷)', width: 'w-32' },
                    { col: 'E', name: '처리상태', width: 'w-28' },
                    { col: 'F', name: '부가세 (수식)', width: 'w-32' },
                  ].map((h) => (
                    <th
                      key={h.col}
                      className={cn(
                        'border-r border-b border-slate-300 dark:border-slate-700 px-3 py-1.5 text-left font-bold',
                        h.width,
                        selectedCell.col === h.col
                          ? 'bg-emerald-100/70 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
                          : ''
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span>
                          {h.col} • {h.name}
                        </span>
                        <Filter className="w-3 h-3 text-slate-400 opacity-60 hover:opacity-100 cursor-pointer" />
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              {/* 데이터 행들 */}
              <tbody>
                {SAMPLE_ROWS.map((row, idx) => {
                  const rowNum = idx + 1;
                  const isCurrentRow = selectedCell.row === rowNum;

                  return (
                    <tr
                      key={row.id}
                      className="hover:bg-slate-50/80 dark:hover:bg-slate-900/50 transition-colors"
                    >
                      {/* 행 번호 헤더 */}
                      <td
                        className={cn(
                          'border-r border-b border-slate-300 dark:border-slate-700 p-1 text-center font-mono text-[11px]',
                          isCurrentRow
                            ? 'bg-emerald-100/70 dark:bg-emerald-950/40 font-bold text-emerald-800 dark:text-emerald-300'
                            : 'bg-slate-100/70 dark:bg-slate-800/50 text-slate-400'
                        )}
                      >
                        {rowNum}
                      </td>

                      {/* A열: ID (001 등 앞자리 0 텍스트 보존) */}
                      <td
                        onClick={() => handleCellClick(idx, 'A', row.id)}
                        className={cn(
                          'border-r border-b border-slate-200 dark:border-slate-800 px-3 py-2 font-mono font-bold text-slate-700 dark:text-slate-200 cursor-pointer relative',
                          selectedCell.row === rowNum && selectedCell.col === 'A'
                            ? 'ring-2 ring-[#107C41] ring-inset bg-emerald-50/40 dark:bg-emerald-950/20'
                            : ''
                        )}
                      >
                        <span className="text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-1.5 py-0.5 rounded text-[11px]">
                          '{row.id}
                        </span>
                      </td>

                      {/* B열: 고객사명 */}
                      <td
                        onClick={() => handleCellClick(idx, 'B', row.name)}
                        className={cn(
                          'border-r border-b border-slate-200 dark:border-slate-800 px-3 py-2 font-medium text-slate-800 dark:text-slate-100 cursor-pointer',
                          selectedCell.row === rowNum && selectedCell.col === 'B'
                            ? 'ring-2 ring-[#107C41] ring-inset bg-emerald-50/40 dark:bg-emerald-950/20'
                            : ''
                        )}
                      >
                        {row.name}
                      </td>

                      {/* C열: 매출액 */}
                      <td
                        onClick={() => handleCellClick(idx, 'C', row.revenue)}
                        className={cn(
                          'border-r border-b border-slate-200 dark:border-slate-800 px-3 py-2 text-right font-mono font-bold text-slate-800 dark:text-slate-100 cursor-pointer',
                          selectedCell.row === rowNum && selectedCell.col === 'C'
                            ? 'ring-2 ring-[#107C41] ring-inset bg-emerald-50/40 dark:bg-emerald-950/20'
                            : ''
                        )}
                      >
                        {row.revenue}
                      </td>

                      {/* D열: 결제일시 */}
                      <td
                        onClick={() => handleCellClick(idx, 'D', row.date)}
                        className={cn(
                          'border-r border-b border-slate-200 dark:border-slate-800 px-3 py-2 font-mono text-slate-600 dark:text-slate-300 cursor-pointer',
                          selectedCell.row === rowNum && selectedCell.col === 'D'
                            ? 'ring-2 ring-[#107C41] ring-inset bg-emerald-50/40 dark:bg-emerald-950/20'
                            : ''
                        )}
                      >
                        {row.date}
                      </td>

                      {/* E열: 처리상태 */}
                      <td
                        onClick={() => handleCellClick(idx, 'E', row.status)}
                        className={cn(
                          'border-r border-b border-slate-200 dark:border-slate-800 px-3 py-2 cursor-pointer',
                          selectedCell.row === rowNum && selectedCell.col === 'E'
                            ? 'ring-2 ring-[#107C41] ring-inset bg-emerald-50/40 dark:bg-emerald-950/20'
                            : ''
                        )}
                      >
                        <span
                          className={cn(
                            'px-2 py-0.5 rounded-full text-[10px] font-bold font-mono',
                            row.status === '결제완료'
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700'
                              : row.status === '정산완료'
                              ? 'bg-blue-100 text-blue-800 dark:bg-blue-950/50 dark:text-blue-300 border border-blue-300 dark:border-blue-700'
                              : 'bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300 border border-amber-300 dark:border-amber-700'
                          )}
                        >
                          {row.status}
                        </span>
                      </td>

                      {/* F열: 부가세 */}
                      <td
                        onClick={() => handleCellClick(idx, 'F', row.vat)}
                        className={cn(
                          'border-r border-b border-slate-200 dark:border-slate-800 px-3 py-2 text-right font-mono text-slate-500 dark:text-slate-400 cursor-pointer',
                          selectedCell.row === rowNum && selectedCell.col === 'F'
                            ? 'ring-2 ring-[#107C41] ring-inset bg-emerald-50/40 dark:bg-emerald-950/20'
                            : ''
                        )}
                      >
                        {row.vat}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          /* Raw CSV 뷰 */
          <div className="p-4 bg-slate-900 text-emerald-400 font-mono text-xs overflow-x-auto leading-relaxed">
            <pre>{RAW_CSV_TEXT}</pre>
          </div>
        )}

        {/* C. 엑셀 하단 다중 시트 탭 바 (Sheets Bar) */}
        <div className="flex items-center justify-between px-3 py-1.5 bg-slate-100 dark:bg-slate-900 border-t border-slate-300 dark:border-slate-800 text-xs">
          <div className="flex items-center gap-1">
            {[
              { id: 1, name: '2026_매출정산' },
              { id: 2, name: '고객사_원장' },
              { id: 3, name: '부가세_신고용' },
            ].map((sheet) => (
              <button
                key={sheet.id}
                onClick={() => setActiveSheet(sheet.id)}
                className={cn(
                  'px-3 py-1 rounded-t border-t border-l border-r text-xs font-bold font-mono transition-all cursor-pointer',
                  activeSheet === sheet.id
                    ? 'bg-white dark:bg-slate-800 text-[#107C41] dark:text-emerald-400 border-slate-300 dark:border-slate-700 border-b-2 border-b-[#107C41] shadow-xs'
                    : 'bg-slate-200/70 dark:bg-slate-900 text-slate-500 border-transparent hover:text-slate-800 dark:hover:text-slate-200'
                )}
              >
                {sheet.name}
              </button>
            ))}
            <button className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200">
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-3 text-[11px] font-mono text-slate-500">
            <span>6개 행 • 6개 열 로드됨</span>
            <span>합계(매출액): <strong>₩124,900,000</strong></span>
          </div>
        </div>
      </div>

      {/* 3. 하단 텔레메트리 스마트 바 (단일 오렌지 테두리 토큰) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-[#FF4200]/30 text-xs text-slate-600 dark:text-slate-300">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#FF4200]" />
          <span>
            데이터 형식 보존: <strong>앞자리 0 ('001'), 날짜 포맷, UTF-8 BOM 한글 데이터 정밀 변환 지원</strong>
          </span>
        </div>
        <div className="flex items-center gap-4 text-[11px] font-mono text-slate-500">
          <span>변환 방식: <strong>대용량 스트림 처리</strong></span>
          <span>메모리 보안: <strong>브라우저 우선</strong></span>
        </div>
      </div>
    </div>
  );
}
