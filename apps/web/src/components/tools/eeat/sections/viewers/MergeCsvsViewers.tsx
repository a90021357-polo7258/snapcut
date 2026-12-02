// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/MergeCsvsViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR merge-csvs
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Layers, 
  Table, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Merge, 
  Filter,
  Zap,
  FileSpreadsheet
} from 'lucide-react';
import { SnapCutArchiveMotionBackground } from './SnapCutArchiveMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] MergeCsvsViewer0: 다중 CSV 파일 인메모리 버퍼 로드 (MULTI LOAD)
 */
export const MergeCsvsViewer0: React.FC<ViewerProps> = () => {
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
            MULTI-CSV QUEUE MOUNT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          3 FILES (5,380 ROWS)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE QUEUE: 3 DATASETS</span>
              <span className="text-emerald-400 font-bold">5,380 TOTAL RECORDS</span>
            </div>

            {/* 3개 파일 큐 리스트 */}
            <div className="space-y-1.5 font-mono text-[9px]">
              <div className="p-1.5 rounded bg-black/60 border border-emerald-500/30 flex items-center justify-between">
                <span className="text-emerald-300 font-bold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  01_Q1_JANUARY.CSV
                </span>
                <span className="text-white/50">1,820 Rows · 6 Cols</span>
              </div>
              <div className="p-1.5 rounded bg-black/60 border border-cyan-500/30 flex items-center justify-between">
                <span className="text-cyan-300 font-bold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  02_Q1_FEBRUARY.CSV
                </span>
                <span className="text-white/50">1,740 Rows · 6 Cols</span>
              </div>
              <div className="p-1.5 rounded bg-black/60 border border-amber-500/30 flex items-center justify-between">
                <span className="text-amber-300 font-bold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  03_Q1_MARCH.CSV
                </span>
                <span className="text-white/50">1,820 Rows · 6 Cols</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>BUFFER STATUS: STREAM READY</span>
              <span className="text-emerald-400 font-bold">READY TO UNIFY SCHEMA</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">ENCODING: UTF-8 BOM DETECTED</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> ALL FILES MOUNTED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <Merge className="w-3.5 h-3.5 text-emerald-400" />
          <span>INPUT FILES:</span>
          <span className="text-emerald-400 font-bold">3 CSV FILES (5,380 ROWS)</span>
        </div>
        <div className="text-[11px] font-mono text-emerald-400 font-bold">
          READY FOR MERGE
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] MergeCsvsViewer1: 공통 스키마 컬럼 자동 매칭 (SCHEMA MATCH)
 */
export const MergeCsvsViewer1: React.FC<ViewerProps> = () => {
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
          <Merge className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SCHEMA COLUMN MATCHING
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          6/6 MATCHED (100%)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">UNIFIED COLUMNS: 6 CORE FIELDS</span>
              <span className="text-emerald-400 font-bold">STRICT COMPATIBLE</span>
            </div>

            {/* 스키마 매칭 매트릭스 그리드 */}
            <div className="grid grid-cols-2 gap-1.5 font-mono text-[9px]">
              <div className="p-1 rounded bg-black/60 border border-emerald-500/30 flex justify-between">
                <span className="text-white/70">order_id:</span>
                <span className="text-emerald-400 font-bold">100% (3/3 Files)</span>
              </div>
              <div className="p-1 rounded bg-black/60 border border-emerald-500/30 flex justify-between">
                <span className="text-white/70">client_name:</span>
                <span className="text-emerald-400 font-bold">100% (3/3 Files)</span>
              </div>
              <div className="p-1 rounded bg-black/60 border border-emerald-500/30 flex justify-between">
                <span className="text-white/70">amount:</span>
                <span className="text-emerald-400 font-bold">100% (Numeric)</span>
              </div>
              <div className="p-1 rounded bg-black/60 border border-emerald-500/30 flex justify-between">
                <span className="text-white/70">timestamp:</span>
                <span className="text-emerald-400 font-bold">100% (ISO Date)</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>COLUMN SCHEMA: ALIGNED</span>
              <span className="text-emerald-400 font-bold">ORDER PRESERVED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SCHEMA INTEGRITY: VERIFIED</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> READY TO DEDUPLICATE
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <span>PRIMARY KEY:</span>
          <span className="text-emerald-400 font-bold">order_id (AUTO-DETECTED)</span>
        </div>
        <div className="text-[11px] font-mono text-emerald-400 font-bold">
          SCHEMA LOCKED
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] MergeCsvsViewer2: 중복 행 탐지 및 원클릭 소거 (DEDUPLICATE)
 */
export const MergeCsvsViewer2: React.FC<ViewerProps> = () => {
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
          <Filter className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            DEDUPLICATION & PURGE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          -180 DUPLICATES REMOVED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">DEDUPLICATION ENGINE: HASH SET</span>
              <span className="text-amber-400 font-bold">180 CONFLICTS PURGED</span>
            </div>

            {/* 중복 제거 통계 카드 */}
            <div className="space-y-1.5 font-mono text-[9px]">
              <div className="p-1.5 rounded bg-black/60 border border-white/10 flex justify-between">
                <span className="text-white/60">RAW INPUT ROWS:</span>
                <span className="text-white font-bold">5,380 ROWS</span>
              </div>
              <div className="p-1.5 rounded bg-red-950/20 border border-red-500/30 flex justify-between text-red-300">
                <span>IDENTICAL DUPLICATES PURGED:</span>
                <span className="font-bold">-180 ROWS</span>
              </div>
              <div className="p-1.5 rounded bg-emerald-950/30 border border-emerald-500/40 flex justify-between text-emerald-300">
                <span className="font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  CLEAN MASTER DATASET:
                </span>
                <span className="font-bold text-white">5,200 UNIQUE ROWS</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>INTEGRITY CHECK: PASSED</span>
              <span className="text-emerald-400 font-bold">DUPLICATES FILTERED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">MEMORY USAGE: 18 MB</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> DE-DUPLICATED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>RESULT RECORD COUNT:</span>
          <span className="text-emerald-400 font-bold">5,200 ROWS CLEAN</span>
        </div>
        <div className="text-[11px] font-mono text-emerald-400 font-bold">
          READY FOR MASTER
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] MergeCsvsViewer3: 출처 뱃지 태깅된 통합 마스터 테이블 (MASTER MATRIX)
 */
export const MergeCsvsViewer3: React.FC<ViewerProps> = () => {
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
            MASTER CSV WITH SOURCE TAGS
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          SOURCE TRACEABLE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-2.5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono mb-1">
              <span className="text-white/60">UNIFIED MASTER TABLE: 5,200 ROWS</span>
              <span className="text-emerald-400 font-bold">FULL PREVIEW</span>
            </div>

            {/* 통합 마스터 데이터 테이블 (출처 뱃지 포함) */}
            <div className="flex-1 overflow-hidden rounded border border-white/10 bg-black/40">
              <table className="w-full text-left font-mono text-[8.5px]">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5 text-white/40 text-[7.5px]">
                    <th className="py-1 px-1.5">SRC</th>
                    <th className="py-1 px-1.5">ORDER ID</th>
                    <th className="py-1 px-1.5">CLIENT</th>
                    <th className="py-1 px-1.5 text-right">AMOUNT</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  <tr>
                    <td className="py-1 px-1.5"><span className="px-1 rounded bg-emerald-500/20 text-emerald-300 text-[7px] font-bold">JAN</span></td>
                    <td className="py-1 px-1.5 font-bold text-white">ORD-101</td>
                    <td className="py-1 px-1.5">Acme Corp</td>
                    <td className="py-1 px-1.5 text-right font-bold text-emerald-300">$14,400</td>
                  </tr>
                  <tr>
                    <td className="py-1 px-1.5"><span className="px-1 rounded bg-cyan-500/20 text-cyan-300 text-[7px] font-bold">FEB</span></td>
                    <td className="py-1 px-1.5 font-bold text-white">ORD-204</td>
                    <td className="py-1 px-1.5">Nexus AI</td>
                    <td className="py-1 px-1.5 text-right font-bold text-emerald-300">$9,600</td>
                  </tr>
                  <tr>
                    <td className="py-1 px-1.5"><span className="px-1 rounded bg-amber-500/20 text-amber-300 text-[7px] font-bold">MAR</span></td>
                    <td className="py-1 px-1.5 font-bold text-white">ORD-308</td>
                    <td className="py-1 px-1.5">HyperFlow</td>
                    <td className="py-1 px-1.5 text-right font-bold text-emerald-300">$18,200</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50 mt-1">
              <span>SOURCE TRACE: `_source_file` FIELD ATTACHED</span>
              <span className="text-emerald-400 font-bold">AUDIT READY</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SYNTHESIS: COMPLETED</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> MASTER COMPILED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <span>ORIGIN TRACE:</span>
          <span className="text-emerald-400 font-bold">OPTIONAL SOURCE COLUMN</span>
        </div>
        <div className="text-[11px] font-mono text-emerald-400 font-bold">
          READY TO EXPORT
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] MergeCsvsViewer4: 통합 마스터 CSV 파일 즉시 다운로드 (EXPORT)
 */
export const MergeCsvsViewer4: React.FC<ViewerProps> = () => {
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
            MASTER DATASET EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          .CSV READY (2.4 MB)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SAVED FILE: Q1_2026_MASTER_UNIFIED.CSV</span>
              <span className="text-emerald-400 font-bold">UTF-8 WITH BOM</span>
            </div>

            {/* 완성된 통합 파일 카드 */}
            <div className="p-2.5 rounded-lg bg-black/60 border border-emerald-500/30 flex items-center gap-3">
              <div className="w-14 h-14 rounded-lg bg-emerald-950/40 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <FileSpreadsheet className="w-7 h-7" />
              </div>
              <div className="flex-1 font-mono text-[9px] space-y-1">
                <div className="text-white font-bold">Q1_2026_MASTER_UNIFIED.CSV</div>
                <div className="text-white/50">Size: 2.4 MB · 5,200 Rows · 3 Datasets Merged</div>
                <div className="text-emerald-400 flex items-center gap-1 font-bold">
                  <CheckCircle2 className="w-3 h-3" /> EXCEL & POWER BI DIRECT IMPORT
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>SCHEMA PRESERVED</span>
              <span className="text-emerald-400 font-bold">DATA PRESERVED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">CRC-32 CHECKSUM: PASS</span>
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
          <span className="text-emerald-400 font-bold">CSV (UTF-8 BOM WITH SOURCE)</span>
        </div>
        <div className="text-[11px] font-mono text-emerald-400 font-bold flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          <span>INSTANT EXPORT</span>
        </div>
      </div>
    </div>
  );
};

