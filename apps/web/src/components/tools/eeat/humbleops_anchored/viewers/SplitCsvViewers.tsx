// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/SplitCsvViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR split-csv
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Scissors, 
  Layers, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  FileSpreadsheet, 
  FileArchive,
  Zap,
  Table,
  Cpu
} from 'lucide-react';
import { SnapCutArchiveMotionBackground } from './SnapCutArchiveMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] SplitCsvViewer0: 대용량 CSV 인메모리 스트림 버퍼 로드 (STREAM BUFFER)
 */
export const SplitCsvViewer0: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#06080d] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutArchiveMotionBackground mode="chunk" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <FileSpreadsheet className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            BIG DATA STREAM BUFFER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          100,000 ROWS (48.5 MB)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE FILE: BIGDATA_TRANSACTIONS.CSV</span>
              <span className="text-amber-400 font-bold">100,000 RECORDS</span>
            </div>

            {/* 대용량 파일 스트림 매트릭스 카드 */}
            <div className="bg-black/60 rounded-lg p-2.5 border border-white/10 font-mono text-[9px] space-y-1.5">
              <div className="flex justify-between border-b border-white/10 pb-1">
                <span className="text-white/60">FILE SIZE:</span>
                <span className="text-amber-300 font-bold">48.5 MB STREAMED</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-1">
                <span className="text-white/60">COLUMNS:</span>
                <span className="text-white font-bold">16 COLUMNS (INDEXED)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">DELIMITER:</span>
                <span className="text-emerald-400 font-bold">COMMA (AUTODETECTED)</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>STREAM SPLIT READY</span>
              <span className="text-amber-400 font-bold">READY TO CHUNK</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">BUFFER STATUS: READY</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> STREAM MOUNTED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <Layers className="w-3.5 h-3.5 text-amber-400" />
          <span>ESTIMATED CHUNKS:</span>
          <span className="text-amber-400 font-bold">10 PARTS (AT 10K ROWS)</span>
        </div>
        <div className="text-[11px] font-mono text-amber-400 font-bold">
          PARSED
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] SplitCsvViewer1: 분할 청크 단위 설정 (CHUNK CONFIG)
 */
export const SplitCsvViewer1: React.FC<ViewerProps> = () => {
  const [chunkRows, setChunkRows] = useState<number>(10000);

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#06080d] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutArchiveMotionBackground mode="chunk" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Scissors className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            CHUNK INTERVAL SELECTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          10,000 ROWS PER FILE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">CHUNKING STRATEGY</span>
              <span className="text-amber-400 font-bold">10 SLICES (PART 01~10)</span>
            </div>

            {/* 청크 분할 단위 3-Button 선택 */}
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setChunkRows(10000)}
                className={`p-2 rounded-lg border text-center font-mono text-[10px] font-bold transition-all ${
                  chunkRows === 10000
                    ? 'border-amber-500 bg-amber-500/20 text-amber-300'
                    : 'border-white/10 bg-black/40 text-white/60 hover:border-white/20'
                }`}
              >
                <div>10,000 ROWS</div>
                <div className="text-[8px] font-normal text-white/40">10 Files (~4.8MB)</div>
              </button>

              <button
                onClick={() => setChunkRows(25000)}
                className={`p-2 rounded-lg border text-center font-mono text-[10px] font-bold transition-all ${
                  chunkRows === 25000
                    ? 'border-amber-500 bg-amber-500/20 text-amber-300'
                    : 'border-white/10 bg-black/40 text-white/60 hover:border-white/20'
                }`}
              >
                <div>25,000 ROWS</div>
                <div className="text-[8px] font-normal text-white/40">4 Files (~12.1MB)</div>
              </button>

              <button
                onClick={() => setChunkRows(50000)}
                className={`p-2 rounded-lg border text-center font-mono text-[10px] font-bold transition-all ${
                  chunkRows === 50000
                    ? 'border-amber-500 bg-amber-500/20 text-amber-300'
                    : 'border-white/10 bg-black/40 text-white/60 hover:border-white/20'
                }`}
              >
                <div>50,000 ROWS</div>
                <div className="text-[8px] font-normal text-white/40">2 Files (~24.2MB)</div>
              </button>
            </div>

            {/* 슬라이스 시각화 바 */}
            <div className="space-y-1">
              <div className="flex justify-between text-[9px] font-mono text-white/60">
                <span>ESTIMATED SLICES: 10 PARTS</span>
                <span className="text-amber-400 font-bold">EVEN ROW SPLIT</span>
              </div>
              <div className="h-3 w-full bg-black/60 rounded border border-white/10 flex overflow-hidden gap-[1px]">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={i} className="flex-1 bg-amber-500/60 hover:bg-amber-400 transition-colors" />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">CONFIG LOCKED: 10K CHUNKS</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> READY TO INJECT HEADER
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <span>TARGET ROW COUNT:</span>
          <span className="text-amber-400 font-bold">{chunkRows.toLocaleString()} ROWS/CHUNK</span>
        </div>
        <div className="text-[11px] font-mono text-amber-400 font-bold">
          10 PARTS
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] SplitCsvViewer2: 1행 헤더(Header Row) 100% 자동 복제 주입 (HEADER INJECT)
 */
export const SplitCsvViewer2: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#06080d] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutArchiveMotionBackground mode="chunk" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            HEADER ROW MULTIPLEXER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          HEADER PRESERVED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">HEADER ROW DUPLICATION: 10 SLICES</span>
              <span className="text-emerald-400 font-bold">16 COLUMNS</span>
            </div>

            {/* 헤더 주입 매트릭스 다이어그램 */}
            <div className="space-y-1.5 font-mono text-[9px]">
              <div className="p-1.5 rounded bg-black/60 border border-emerald-500/40 flex items-center justify-between">
                <span className="text-emerald-300 font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  ORIGINAL HEADER ROW CAPTURED
                </span>
                <span className="text-emerald-400">128 BYTES</span>
              </div>
              <div className="p-1.5 rounded bg-black/60 border border-white/10 flex items-center justify-between text-white/70">
                <span>INJECTED TO: PART 01 ~ PART 10</span>
                <span className="text-amber-400 font-bold">10 / 10 COPIED</span>
              </div>
              <div className="p-1.5 rounded bg-emerald-950/20 border border-emerald-500/30 flex items-center justify-between text-emerald-300">
                <span>EXCEL / DATABASE IMPORT TEST</span>
                <span className="font-bold">ALL PASS (0 ERRORS)</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>ORPHAN RECORD PREVENTION</span>
              <span className="text-emerald-400 font-bold">CLEAN STANDALONE FILES</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">INTEGRITY: VERIFIED</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> HEADERS BOUND
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>HEADER STATUS:</span>
          <span className="text-emerald-400 font-bold">AUTOMATICALLY DUPLICATED</span>
        </div>
        <div className="text-[11px] font-mono text-emerald-400 font-bold">
          STANDALONE READY
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] SplitCsvViewer3: Web Worker 기반 병렬 인메모리 슬라이싱 (PARALLEL SLICING)
 */
export const SplitCsvViewer3: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#06080d] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutArchiveMotionBackground mode="chunk" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Cpu className="w-3.5 h-3.5 text-amber-400 animate-spin" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PARALLEL SLICE IN PROGRESS
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          8 / 10 CHUNKS
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">ACTIVE WORKERS: 4 THREADS</span>
              <span className="text-amber-400 font-bold">250,000 ROWS/SEC</span>
            </div>

            {/* 청크 슬라이스 진행 상태 매트릭스 */}
            <div className="grid grid-cols-2 gap-1.5 font-mono text-[8.5px]">
              <div className="p-1 rounded bg-black/60 border border-emerald-500/40 flex justify-between">
                <span className="text-emerald-300">part_01.csv (10k)</span>
                <span className="text-emerald-400 font-bold">DONE</span>
              </div>
              <div className="p-1 rounded bg-black/60 border border-emerald-500/40 flex justify-between">
                <span className="text-emerald-300">part_02.csv (10k)</span>
                <span className="text-emerald-400 font-bold">DONE</span>
              </div>
              <div className="p-1 rounded bg-black/60 border border-amber-500/40 flex justify-between">
                <span className="text-amber-300">part_08.csv (10k)</span>
                <span className="text-amber-400 font-bold animate-pulse">88%</span>
              </div>
              <div className="p-1 rounded bg-black/60 border border-white/10 flex justify-between text-white/40">
                <span>part_10.csv (10k)</span>
                <span>QUEUED</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>MODE: CHUNKED STREAMING</span>
              <span className="text-amber-400 font-bold">STREAM WRITING</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">WORKER MEMORY: 64MB LIMIT</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <Zap className="w-3 h-3 text-amber-400" /> ULTRA-FAST
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <span>TIME REMAINING:</span>
          <span className="text-amber-400 font-bold">0.01 SEC</span>
        </div>
        <div className="text-[11px] font-mono text-amber-400 font-bold">
          NEAR COMPLETE
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] SplitCsvViewer4: All-in-One ZIP 아카이브 및 개별 다운로드 (ZIP PACKAGE)
 */
export const SplitCsvViewer4: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#06080d] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutArchiveMotionBackground mode="chunk" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <FileArchive className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SPLIT PACKAGE READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          10 CHUNKS (ZIP 42.1 MB)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SAVED ARCHIVE: BIGDATA_SPLIT_10K.ZIP</span>
              <span className="text-amber-400 font-bold">DEFLATE COMPRESSED</span>
            </div>

            {/* 완성된 아카이브 카드 */}
            <div className="p-2.5 rounded-lg bg-black/60 border border-amber-500/30 flex items-center gap-3">
              <div className="w-14 h-14 rounded-lg bg-amber-950/40 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <FileArchive className="w-7 h-7" />
              </div>
              <div className="flex-1 font-mono text-[9px] space-y-1">
                <div className="text-white font-bold">BIGDATA_SPLIT_10K.ZIP</div>
                <div className="text-white/50">Size: 42.1 MB · 10 Files · 100,000 Rows</div>
                <div className="text-emerald-400 flex items-center gap-1 font-bold">
                  <CheckCircle2 className="w-3 h-3" /> ALL 10 FILES INCLUDE 1ST ROW HEADER
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>ROW BOUNDARIES CHECKED</span>
              <span className="text-amber-400 font-bold">READY TO DOWNLOAD</span>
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
          <Download className="w-3.5 h-3.5 text-amber-400" />
          <span>FORMAT:</span>
          <span className="text-amber-400 font-bold">ZIP ARCHIVE (10 CSV FILES)</span>
        </div>
        <div className="text-[11px] font-mono text-amber-400 font-bold flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          <span>INSTANT EXPORT</span>
        </div>
      </div>
    </div>
  );
};

