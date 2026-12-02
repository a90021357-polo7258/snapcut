// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/CsvExcelViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR csv-excel
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Table, 
  FileSpreadsheet, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Layers, 
  ArrowRightLeft,
  FileText,
  Zap,
  Code2
} from 'lucide-react';
import { SnapCutArchiveMotionBackground } from './SnapCutArchiveMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] CsvExcelViewer0: 대용량 CSV 인메모리 버퍼 로드 & UTF-8 BOM 감지 (PARSE)
 */
export const CsvExcelViewer0: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#06080d] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutArchiveMotionBackground mode="spreadsheet" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <FileText className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            CSV STREAM PARSER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          UTF-8 BOM (2,450 ROWS)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE: 2026_SALES_MASTER.CSV</span>
              <span className="text-emerald-400 font-bold">2,450 ROWS × 8 COLS</span>
            </div>

            {/* 원시 CSV 파싱 스트림 프리뷰 */}
            <div className="bg-black/60 rounded-lg p-2 border border-white/10 font-mono text-[9px] space-y-1 text-white/70 overflow-hidden">
              <div className="text-emerald-400/90 font-bold border-b border-white/10 pb-1 flex justify-between">
                <span>[HEADER] id, client, product, amount, date, status</span>
                <span className="text-white/40">DELIMITER: COMMA</span>
              </div>
              <div className="truncate text-white/80">1001,"Acme Corp","Enterprise Hub",14400,"2026-03-15","PAID"</div>
              <div className="truncate text-white/80">1002,"Nexus Lab","Data Suite",9600,"2026-03-16","PAID"</div>
              <div className="truncate text-white/80">1003,"HyperFlow","SDK License",3200,"2026-03-18","PENDING"</div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>ENCODING: UTF-8 WITH BOM</span>
              <span className="text-emerald-400 font-bold">KOREAN SAFE (자모분리 0%)</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">BUFFER STATUS: READY</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> PARSED IN 0.01s
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <Table className="w-3.5 h-3.5 text-emerald-400" />
          <span>AUTODETECT:</span>
          <span className="text-emerald-400 font-bold">COMMA SEPARATED</span>
        </div>
        <div className="text-[11px] font-mono text-emerald-400 font-bold">
          READY FOR SPREADSHEET
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] CsvExcelViewer1: MS Excel 스타일 그리드 및 수식줄 (GRID)
 */
export const CsvExcelViewer1: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#06080d] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutArchiveMotionBackground mode="spreadsheet" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Table className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            EXCEL 2D GRID RENDERER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          AUTO CELL FORMATTING
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-2.5 flex flex-col justify-between">
            {/* 수식 표시줄 fx */}
            <div className="flex items-center gap-2 bg-black/60 border border-white/10 px-2 py-1 rounded font-mono text-[10px] text-white/80 mb-1.5">
              <span className="text-emerald-400 font-bold">fx</span>
              <span className="text-white/30">|</span>
              <span className="text-emerald-300">=SUM(D2:D4) ➔ $27,200.00</span>
            </div>

            {/* 정밀 엑셀 테이블 */}
            <div className="flex-1 overflow-hidden rounded border border-white/10 bg-black/40">
              <table className="w-full text-left font-mono text-[9px]">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5 text-white/40 text-[8px]">
                    <th className="py-1 px-1.5 font-bold">#</th>
                    <th className="py-1 px-1.5">A: ID</th>
                    <th className="py-1 px-1.5">B: CLIENT</th>
                    <th className="py-1 px-1.5 text-right">D: AMOUNT</th>
                    <th className="py-1 px-1.5 text-center">F: STATUS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  <tr className="bg-emerald-500/10">
                    <td className="py-1 px-1.5 text-white/40">1</td>
                    <td className="py-1 px-1.5 font-bold text-emerald-300">1001</td>
                    <td className="py-1 px-1.5">Acme Corp</td>
                    <td className="py-1 px-1.5 text-right font-bold text-white">$14,400</td>
                    <td className="py-1 px-1.5 text-center text-emerald-400 font-bold">PAID</td>
                  </tr>
                  <tr>
                    <td className="py-1 px-1.5 text-white/40">2</td>
                    <td className="py-1 px-1.5 font-bold text-emerald-300">1002</td>
                    <td className="py-1 px-1.5">Nexus Lab</td>
                    <td className="py-1 px-1.5 text-right font-bold text-white">$9,600</td>
                    <td className="py-1 px-1.5 text-center text-emerald-400 font-bold">PAID</td>
                  </tr>
                  <tr>
                    <td className="py-1 px-1.5 text-white/40">3</td>
                    <td className="py-1 px-1.5 font-bold text-emerald-300">1003</td>
                    <td className="py-1 px-1.5">HyperFlow</td>
                    <td className="py-1 px-1.5 text-right font-bold text-white">$3,200</td>
                    <td className="py-1 px-1.5 text-center text-amber-400 font-bold">PEND</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50 mt-1">
              <span>LEADING ZERO: PRESERVED ('001')</span>
              <span className="text-emerald-400 font-bold">NUMERIC DETECTED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">GRID STATUS: ALIGNED</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> FORMULAS BOUND
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <span>ACTIVE CELL:</span>
          <span className="text-emerald-400 font-bold">D2 ($14,400)</span>
        </div>
        <div className="text-[11px] font-mono text-emerald-400 font-bold">
          EXCEL COMPLIANT
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] CsvExcelViewer2: 다중 시트 및 탭 네비게이터 (SHEET MATRIX)
 */
export const CsvExcelViewer2: React.FC<ViewerProps> = () => {
  const [activeSheet, setActiveSheet] = useState<number>(0);
  const sheets = ['매출원장', '부가세신고', '거래처통계'];

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#06080d] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutArchiveMotionBackground mode="spreadsheet" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Layers className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            MULTI-SHEET WORKBOOK
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          3 SHEETS PACKED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-2.5 flex flex-col justify-between">
            {/* 시트 탭 선택 바 */}
            <div className="flex items-center gap-1 border-b border-white/10 pb-1.5">
              {sheets.map((sheet, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSheet(idx)}
                  className={`px-2.5 py-1 rounded text-[9px] font-mono font-bold transition-all ${
                    activeSheet === idx
                      ? 'bg-emerald-500 text-black shadow-xs'
                      : 'bg-black/40 text-white/60 hover:text-white border border-white/10'
                  }`}
                >
                  {sheet}
                </button>
              ))}
            </div>

            {/* 현재 시트 내용 요약 박스 */}
            <div className="p-2 rounded bg-black/60 border border-emerald-500/20 space-y-1 font-mono text-[9px]">
              <div className="flex justify-between text-white/60">
                <span>ACTIVE SHEET NAME:</span>
                <span className="text-emerald-400 font-bold">{sheets[activeSheet]}</span>
              </div>
              <div className="flex justify-between text-white/60">
                <span>DATA CELL RANGE:</span>
                <span className="text-white font-bold">A1:H{activeSheet === 0 ? '2450' : '820'}</span>
              </div>
              <div className="flex justify-between text-white/60">
                <span>STYLE & COLUMN WIDTHS:</span>
                <span className="text-emerald-400 font-bold">AUTO FITTED</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>WORKBOOK XML STRUCTURE</span>
              <span className="text-emerald-400 font-bold">EXCEL COMPATIBLE</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SCHEMA INTEGRITY: STRICT</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> SHEETS BOUND
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <Layers className="w-3.5 h-3.5 text-emerald-400" />
          <span>SHEETS:</span>
          <span className="text-emerald-400 font-bold">3 TABS LINKED</span>
        </div>
        <div className="text-[11px] font-mono text-emerald-400 font-bold">
          READY FOR OPENXML
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] CsvExcelViewer3: SheetJS WASM 바이너리 XLSX 빌더 (OPENXML CONVERT)
 */
export const CsvExcelViewer3: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#06080d] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutArchiveMotionBackground mode="spreadsheet" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Zap className="w-3.5 h-3.5 text-emerald-400 animate-spin" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SERVER OPENXML CONVERTER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          92% PACKED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">ZIP CONTAINER: OpenXML XLSX</span>
              <span className="text-emerald-400 font-bold">DEFLATE COMPRESSED</span>
            </div>

            {/* OpenXML 패키징 구조도 */}
            <div className="space-y-1.5 font-mono text-[9px]">
              <div className="p-1.5 rounded bg-black/60 border border-emerald-500/30 flex items-center justify-between">
                <span className="text-emerald-300 font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  xl/worksheets/sheet1.xml
                </span>
                <span className="text-emerald-400">COMPILED</span>
              </div>
              <div className="p-1.5 rounded bg-black/60 border border-emerald-500/30 flex items-center justify-between">
                <span className="text-emerald-300 font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  xl/sharedStrings.xml & styles.xml
                </span>
                <span className="text-emerald-400">INDEXED</span>
              </div>
              <div className="p-1.5 rounded bg-black/60 border border-white/10 flex items-center justify-between">
                <span className="text-white/80 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  [Content_Types].xml & _rels
                </span>
                <span className="text-emerald-300">ASSEMBLING</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>HTTPS ENCRYPTED STREAM</span>
              <span className="text-emerald-400 font-bold">SECURE HTTPS · ~1H</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SPEED: 180,000 CELLS/SEC</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <Zap className="w-3 h-3 text-emerald-400" /> ULTRA-FAST
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>BINARY COMPRESSION:</span>
          <span className="text-emerald-400 font-bold">MS-OFFICE CERTIFIED</span>
        </div>
        <div className="text-[11px] font-mono text-emerald-400 font-bold">
          NEAR FINISH
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] CsvExcelViewer4: 정품 Excel (.xlsx) 파일 및 역변환 CSV 사출 (EXPORT)
 */
export const CsvExcelViewer4: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#06080d] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutArchiveMotionBackground mode="spreadsheet" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Download className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            EXCEL MASTER EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          .XLSX READY (1.2 MB)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">OUTPUT: 2026_SALES_MASTER.XLSX</span>
              <span className="text-emerald-400 font-bold">ORIGINAL DATA PRESERVED</span>
            </div>

            {/* 완성된 파일 카드 */}
            <div className="p-2.5 rounded-lg bg-black/60 border border-emerald-500/30 flex items-center gap-3">
              <div className="w-14 h-14 rounded-lg bg-emerald-950/40 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <FileSpreadsheet className="w-7 h-7" />
              </div>
              <div className="flex-1 font-mono text-[9px] space-y-1">
                <div className="text-white font-bold">2026_SALES_MASTER.XLSX</div>
                <div className="text-white/50">Size: 1.2 MB · 2,450 Rows · 3 Sheets</div>
                <div className="text-emerald-400 flex items-center gap-1 font-bold">
                  <CheckCircle2 className="w-3 h-3" /> EXCEL 2016-2026 / GOOGLE SHEETS
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>BIDIRECTIONAL CONVERT</span>
              <span className="text-emerald-400 font-bold">CSV ⇄ EXCEL SEAMLESS</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">CRC-32 VERIFIED: PASS</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> READY TO DOWNLOAD
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <Download className="w-3.5 h-3.5 text-emerald-400" />
          <span>FORMAT:</span>
          <span className="text-emerald-400 font-bold">EXCEL WORKBOOK (.XLSX)</span>
        </div>
        <div className="text-[11px] font-mono text-emerald-400 font-bold flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          <span>INSTANT EXPORT</span>
        </div>
      </div>
    </div>
  );
};

