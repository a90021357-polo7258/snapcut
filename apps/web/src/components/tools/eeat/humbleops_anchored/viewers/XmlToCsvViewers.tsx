// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/XmlToCsvViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR xml-to-csv
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileCode, 
  Table, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  ArrowRightLeft, 
  Network,
  Zap,
  Layers,
  FileSpreadsheet
} from 'lucide-react';
import { SnapCutArchiveMotionBackground } from './SnapCutArchiveMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] XmlToCsvViewer0: W3C XML 파일 인메모리 로드 & 태그 트리 스캔 (XML READ)
 */
export const XmlToCsvViewer0: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#06080d] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutArchiveMotionBackground mode="ast" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <FileCode className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            XML HIERARCHY SCANNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          3-LEVEL NESTED (450 NODES)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE: ENTERPRISE_ORDERS.XML</span>
              <span className="text-cyan-400 font-bold">W3C WELL-FORMED</span>
            </div>

            {/* 원시 XML 계층 구조 프리뷰 */}
            <div className="bg-black/60 rounded-lg p-2 border border-white/10 font-mono text-[9px] text-white/80 space-y-0.5 overflow-hidden">
              <span className="text-white/40">&lt;orders generated="2026-03-31"&gt;</span><br />
              <span className="pl-2 text-cyan-300">&lt;order id="ORD-881" status="SHIPPED"&gt;</span><br />
              <span className="pl-4 text-emerald-300">&lt;customer tier="VIP"&gt;Acme Corp&lt;/customer&gt;</span><br />
              <span className="pl-4 text-indigo-300">&lt;item sku="NX-90" qty="10" price="1400.00" /&gt;</span><br />
              <span className="pl-2 text-cyan-300">&lt;/order&gt;</span><br />
              <span className="text-white/40">&lt;/orders&gt;</span>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>SCAN RESULT: REPEATING NODES FOUND</span>
              <span className="text-cyan-400 font-bold">&lt;order&gt; TARGET RECORD</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">ENCODING: UTF-8 STRICT</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> PARSED IN 0.01s
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <Network className="w-3.5 h-3.5 text-cyan-400" />
          <span>FLATTEN TARGET:</span>
          <span className="text-cyan-400 font-bold">/orders/order</span>
        </div>
        <div className="text-[11px] font-mono text-cyan-400 font-bold">
          READY FOR 2D FLATTEN
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] XmlToCsvViewer1: 3-Level 중첩 XML ➔ 2D 평탄화 매핑 (FLATTEN ENGINE)
 */
export const XmlToCsvViewer1: React.FC<ViewerProps> = () => {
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
          <Layers className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            XML ➔ 2D FLATTEN MATRIX
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          6 COLUMNS EXTRACTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SCHEMA MAPPING: ATTRIBUTES & NODES</span>
              <span className="text-cyan-400 font-bold">1:1 FLATTENED</span>
            </div>

            {/* 평탄화 매핑 필드 목록 */}
            <div className="space-y-1 font-mono text-[9px]">
              <div className="p-1 rounded bg-black/60 border border-cyan-500/30 flex justify-between">
                <span className="text-cyan-300">order.@id ➔ id</span>
                <span className="text-white/60">String ("ORD-881")</span>
              </div>
              <div className="p-1 rounded bg-black/60 border border-cyan-500/30 flex justify-between">
                <span className="text-cyan-300">order.@status ➔ status</span>
                <span className="text-emerald-400 font-bold">"SHIPPED"</span>
              </div>
              <div className="p-1 rounded bg-black/60 border border-white/10 flex justify-between">
                <span className="text-white/80">customer.text() ➔ customer</span>
                <span className="text-white/60">"Acme Corp"</span>
              </div>
              <div className="p-1 rounded bg-black/60 border border-white/10 flex justify-between">
                <span className="text-white/80">item.@price ➔ amount</span>
                <span className="text-emerald-400 font-bold">1400.00</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>HIERARCHY COLLAPSE</span>
              <span className="text-cyan-400 font-bold">FIELDS PRESERVED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">FLATTEN STATUS: COMPLETE</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> SCHEMA BOUND
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <span>HEADER GENERATION:</span>
          <span className="text-cyan-400 font-bold">EXPLICIT CSV HEADERS</span>
        </div>
        <div className="text-[11px] font-mono text-cyan-400 font-bold">
          READY FOR DELIMITER
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] XmlToCsvViewer2: 구분자 및 널값 대치 옵션 설정 (DELIMITER & OPTS)
 */
export const XmlToCsvViewer2: React.FC<ViewerProps> = () => {
  const [delimiter, setDelimiter] = useState<string>(',');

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
          <Table className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            CSV DELIMITER & FORMAT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          COMMA (RFC 4180)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">CSV FORMAT OPTIONS</span>
              <span className="text-cyan-400 font-bold">RFC 4180 COMPLIANT</span>
            </div>

            {/* 구분자 3-버튼 선택 */}
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setDelimiter(',')}
                className={`p-2 rounded-lg border text-center font-mono text-[10px] font-bold transition-all ${
                  delimiter === ','
                    ? 'border-cyan-500 bg-cyan-500/20 text-cyan-300'
                    : 'border-white/10 bg-black/40 text-white/60 hover:border-white/20'
                }`}
              >
                <div>COMMA ( , )</div>
                <div className="text-[8px] font-normal text-white/40">Standard CSV</div>
              </button>

              <button
                onClick={() => setDelimiter('\t')}
                className={`p-2 rounded-lg border text-center font-mono text-[10px] font-bold transition-all ${
                  delimiter === '\t'
                    ? 'border-cyan-500 bg-cyan-500/20 text-cyan-300'
                    : 'border-white/10 bg-black/40 text-white/60 hover:border-white/20'
                }`}
              >
                <div>TAB ( \t )</div>
                <div className="text-[8px] font-normal text-white/40">TSV / Excel</div>
              </button>

              <button
                onClick={() => setDelimiter(';')}
                className={`p-2 rounded-lg border text-center font-mono text-[10px] font-bold transition-all ${
                  delimiter === ';'
                    ? 'border-cyan-500 bg-cyan-500/20 text-cyan-300'
                    : 'border-white/10 bg-black/40 text-white/60 hover:border-white/20'
                }`}
              >
                <div>SEMICOLON ( ; )</div>
                <div className="text-[8px] font-normal text-white/40">European CSV</div>
              </button>
            </div>

            {/* 인용부호 및 널 대치 옵션 */}
            <div className="bg-black/60 rounded p-1.5 border border-white/10 flex justify-between font-mono text-[9px] text-white/70">
              <span>QUOTE ESCAPING: "Double Quotes"</span>
              <span className="text-cyan-400 font-bold">UTF-8 BOM: ENABLED</span>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>EXCEL AUTODETECT COMPATIBLE</span>
              <span className="text-cyan-400 font-bold">READY TO COMPILE</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SYNTAX: RFC 4180 VERIFIED</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> CONFIG LOCKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <span>ACTIVE DELIMITER:</span>
          <span className="text-cyan-400 font-bold">{delimiter === '\t' ? 'TAB' : delimiter}</span>
        </div>
        <div className="text-[11px] font-mono text-cyan-400 font-bold">
          EXCEL FRIENDLY
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] XmlToCsvViewer3: 2D 스프레드시트 테이블 프리뷰 & UTF-8 검증 (GRID PREVIEW)
 */
export const XmlToCsvViewer3: React.FC<ViewerProps> = () => {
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
          <FileSpreadsheet className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            FLATTENED TABLE PREVIEW
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          450 ROWS GENERATED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-2.5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono mb-1">
              <span className="text-white/60">LIVE 2D GRID: 450 RECORDS</span>
              <span className="text-cyan-400 font-bold">SERVER PROCESSED</span>
            </div>

            {/* 평탄화된 스프레드시트 테이블 */}
            <div className="flex-1 overflow-hidden rounded border border-white/10 bg-black/40">
              <table className="w-full text-left font-mono text-[8.5px]">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5 text-white/40 text-[7.5px]">
                    <th className="py-1 px-1.5">ID</th>
                    <th className="py-1 px-1.5">STATUS</th>
                    <th className="py-1 px-1.5">CUSTOMER</th>
                    <th className="py-1 px-1.5 text-right">AMOUNT</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  <tr className="bg-cyan-500/10">
                    <td className="py-1 px-1.5 font-bold text-cyan-300">ORD-881</td>
                    <td className="py-1 px-1.5 text-emerald-400 font-bold">SHIPPED</td>
                    <td className="py-1 px-1.5">Acme Corp</td>
                    <td className="py-1 px-1.5 text-right font-bold text-white">$14,000</td>
                  </tr>
                  <tr>
                    <td className="py-1 px-1.5 font-bold text-cyan-300">ORD-882</td>
                    <td className="py-1 px-1.5 text-amber-400 font-bold">PENDING</td>
                    <td className="py-1 px-1.5">Nexus Lab</td>
                    <td className="py-1 px-1.5 text-right font-bold text-white">$9,600</td>
                  </tr>
                  <tr>
                    <td className="py-1 px-1.5 font-bold text-cyan-300">ORD-883</td>
                    <td className="py-1 px-1.5 text-emerald-400 font-bold">SHIPPED</td>
                    <td className="py-1 px-1.5">HyperFlow</td>
                    <td className="py-1 px-1.5 text-right font-bold text-white">$3,200</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50 mt-1">
              <span>FULL TEXT KEPT</span>
              <span className="text-cyan-400 font-bold">CLEAN UTF-8 BOM</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">AUDIT: RFC 4180 VERIFIED</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> COMPILED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
          <span>VALIDATION:</span>
          <span className="text-cyan-400 font-bold">0 BROKEN ROWS</span>
        </div>
        <div className="text-[11px] font-mono text-cyan-400 font-bold">
          READY TO EXPORT
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] XmlToCsvViewer4: UTF-8 CSV 파일 즉시 다운로드 (EXPORT)
 */
export const XmlToCsvViewer4: React.FC<ViewerProps> = () => {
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
          <Download className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            CSV FILE EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          .CSV READY (210 KB)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SAVED FILE: ENTERPRISE_ORDERS.CSV</span>
              <span className="text-cyan-400 font-bold">UTF-8 WITH BOM</span>
            </div>

            {/* 완성된 CSV 카드 */}
            <div className="p-2.5 rounded-lg bg-black/60 border border-cyan-500/30 flex items-center gap-3">
              <div className="w-14 h-14 rounded-lg bg-cyan-950/40 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <FileSpreadsheet className="w-7 h-7" />
              </div>
              <div className="flex-1 font-mono text-[9px] space-y-1">
                <div className="text-white font-bold">ENTERPRISE_ORDERS.CSV</div>
                <div className="text-white/50">Size: 210 KB · 450 Rows · 6 Columns</div>
                <div className="text-emerald-400 flex items-center gap-1 font-bold">
                  <CheckCircle2 className="w-3 h-3" /> SPREADSHEET STANDARD COMPATIBLE
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>UTF-8 BOM APPLIED</span>
              <span className="text-cyan-400 font-bold">FAST DOWNLOAD</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">INTEGRITY: SHA-256 PASS</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> READY TO DOWNLOAD
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <Download className="w-3.5 h-3.5 text-cyan-400" />
          <span>FORMAT:</span>
          <span className="text-cyan-400 font-bold">CSV (UTF-8 BOM)</span>
        </div>
        <div className="text-[11px] font-mono text-cyan-400 font-bold flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          <span>INSTANT EXPORT</span>
        </div>
      </div>
    </div>
  );
};

