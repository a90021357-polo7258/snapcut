// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/UnzipFilesViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR unzip-files / extract-zip
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FolderOpen, 
  FileArchive, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Eye, 
  FileText,
  Zap,
  FolderTree,
  FileCheck2
} from 'lucide-react';
import { SnapCutArchiveMotionBackground } from './SnapCutArchiveMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] UnzipFilesViewer0: ZIP 아카이브 인메모리 스캔 & 중앙 디렉토리 파싱 (ARCHIVE SCAN)
 */
export const UnzipFilesViewer0: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#06080d] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutArchiveMotionBackground mode="deflate" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <FileArchive className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ZIP-64 HEADER SCANNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          18.6 MB (6 FILES)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-2.5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">ARCHIVE: PROJECT_RELEASE_V2.4.ZIP</span>
              <span className="text-purple-400 font-bold">CENTRAL DIRECTORY 0.01s</span>
            </div>

            {/* 아카이브 헤더 정보 카드 */}
            <div className="p-2 rounded bg-black/60 border border-purple-500/30 font-mono text-[9px] space-y-1">
              <div className="flex justify-between text-white/70">
                <span>TOTAL COMPRESSED SIZE:</span>
                <span className="text-white font-bold">18.6 MB</span>
              </div>
              <div className="flex justify-between text-white/70">
                <span>UNCOMPRESSED ESTIMATE:</span>
                <span className="text-emerald-400 font-bold">34.2 MB</span>
              </div>
              <div className="flex justify-between text-white/70">
                <span>ENCODING DETECTED:</span>
                <span className="text-purple-300 font-bold">CP949 / UTF-8 AUTO</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>DIRECT ARCHIVE PREVIEW</span>
              <span className="text-purple-400 font-bold">SERVER ARCHIVE ENGINE</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SCAN STATUS: COMPLETE</span>
            <span className="text-purple-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> ARCHIVE PARSED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <FolderOpen className="w-3.5 h-3.5 text-purple-400" />
          <span>ZIP STRUCTURE:</span>
          <span className="text-purple-400 font-bold">3 FOLDERS · 6 FILES</span>
        </div>
        <div className="text-[11px] font-mono text-purple-400 font-bold">
          READY FOR EXPLORER
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] UnzipFilesViewer1: 내부 3대 폴더 계층 트리 탐색기 (TREE EXPLORER)
 */
export const UnzipFilesViewer1: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#06080d] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutArchiveMotionBackground mode="deflate" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <FolderTree className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ARCHIVE HIERARCHY EXPLORER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          CP949 KOREAN RESTORED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-2.5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">EXPLORER: ROOT/</span>
              <span className="text-purple-400 font-bold">6 FILES DETECTED</span>
            </div>

            {/* 아카이브 내부 파일 트리 */}
            <div className="bg-black/60 rounded p-2 border border-white/10 font-mono text-[9px] text-white/80 space-y-1 overflow-hidden">
              <div className="flex items-center justify-between text-purple-300 font-bold">
                <span className="flex items-center gap-1.5">📁 docs/</span>
                <span className="text-white/40">2 files</span>
              </div>
              <div className="pl-4 flex items-center justify-between text-white/70">
                <span>📄 서비스소개서_v2.4.pdf</span>
                <span className="text-purple-300">4.2 MB</span>
              </div>
              <div className="flex items-center justify-between text-cyan-300 font-bold">
                <span className="flex items-center gap-1.5">📁 assets/</span>
                <span className="text-white/40">3 files</span>
              </div>
              <div className="pl-4 flex items-center justify-between text-white/70">
                <span>🖼️ hero_graphic.png</span>
                <span className="text-cyan-300">12.4 MB</span>
              </div>
              <div className="flex items-center justify-between text-amber-300">
                <span className="flex items-center gap-1.5">📄 config.json</span>
                <span className="text-amber-300">48 KB</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>FILENAME ENCODING: HEURISTIC DETECT</span>
              <span className="text-emerald-400 font-bold">0% CORRUPTION</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">NAVIGATION: INTERACTIVE CLICK</span>
            <span className="text-purple-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> TREE EXPANDED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>KOREAN RECOVERY:</span>
          <span className="text-emerald-400 font-bold">CP949 ➔ UTF-8 MAPPED</span>
        </div>
        <div className="text-[11px] font-mono text-emerald-400 font-bold">
          SAFE BROWSE
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] UnzipFilesViewer2: 선택 파일 상세 인스펙터 (FILE INSPECTOR)
 */
export const UnzipFilesViewer2: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#06080d] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutArchiveMotionBackground mode="deflate" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <FileCheck2 className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            FILE CRC-32 INSPECTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          HERO_GRAPHIC.PNG SELECTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-2.5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SELECTED: assets/hero_graphic.png</span>
              <span className="text-purple-400 font-bold">12.4 MB RAW</span>
            </div>

            {/* 파일 메타데이터 인스펙터 그리드 */}
            <div className="grid grid-cols-2 gap-1.5 font-mono text-[9px]">
              <div className="p-1.5 rounded bg-black/60 border border-purple-500/30">
                <span className="text-white/40 block text-[8px]">UNCOMPRESSED SIZE</span>
                <span className="text-white font-bold">12,418,290 Bytes</span>
              </div>
              <div className="p-1.5 rounded bg-black/60 border border-purple-500/30">
                <span className="text-white/40 block text-[8px]">COMPRESSED IN ZIP</span>
                <span className="text-purple-300 font-bold">4,120,400 Bytes (-66.8%)</span>
              </div>
              <div className="p-1.5 rounded bg-black/60 border border-white/10">
                <span className="text-white/40 block text-[8px]">CRC-32 CHECKSUM</span>
                <span className="text-emerald-400 font-bold">0x7B9C4F12</span>
              </div>
              <div className="p-1.5 rounded bg-black/60 border border-white/10">
                <span className="text-white/40 block text-[8px]">MODIFIED TIMESTAMP</span>
                <span className="text-white/80">2026-03-31 14:22:08</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>COMPRESSION: DEFLATE (METHOD 8)</span>
              <span className="text-emerald-400 font-bold">ARCHIVE HEALTHY</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">INSPECTION: VERIFIED</span>
            <span className="text-purple-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> READY TO PREVIEW
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <span>COMPRESSION RATIO:</span>
          <span className="text-purple-400 font-bold">33.2% OF ORIGINAL</span>
        </div>
        <div className="text-[11px] font-mono text-purple-400 font-bold">
          INTEGRITY PASS
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] UnzipFilesViewer3: 인라인 텍스트/이미지 퀵 뷰어 (QUICK PREVIEW)
 */
export const UnzipFilesViewer3: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#06080d] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutArchiveMotionBackground mode="deflate" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Eye className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            INSTANT ARCHIVE PREVIEW
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          DECOMPRESSED READY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-2.5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">PREVIEWING: config.json</span>
              <span className="text-purple-400 font-bold">SYNTAX COLORIZED</span>
            </div>

            {/* 인라인 코드/텍스트 퀵 프리뷰 */}
            <div className="bg-black/60 rounded p-2 border border-white/10 font-mono text-[9px] text-white/80 space-y-0.5 overflow-hidden">
              <span className="text-purple-400">{"{"}</span><br />
              <span className="pl-3 text-cyan-300">"version"</span>: <span className="text-amber-300">"2.4.0"</span>,<br />
              <span className="pl-3 text-cyan-300">"features"</span>: <span className="text-purple-300">{"["}</span><span className="text-emerald-300">"HTTPS"</span>, <span className="text-emerald-300">"AUTO-DELETE"</span>, <span className="text-emerald-300">"STREAM"</span><span className="text-purple-300">{"]"}</span>,<br />
              <span className="pl-3 text-cyan-300">"securityLevel"</span>: <span className="text-rose-300">"AES-256"</span><br />
              <span className="text-purple-400">{"}"}</span>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>HTTPS · 1H AUTO-DELETE</span>
              <span className="text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">PREVIEW ENGINE: WEB WORKER</span>
            <span className="text-purple-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> RENDER READY
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <Eye className="w-3.5 h-3.5 text-purple-400" />
          <span>PREVIEW TYPE:</span>
          <span className="text-purple-400 font-bold">JSON CODE HIGHLIGHT</span>
        </div>
        <div className="text-[11px] font-mono text-purple-400 font-bold">
          STREAM READ
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] UnzipFilesViewer4: 단독 파일 추출 및 전체 압축 해제 (EXPORT ALL)
 */
export const UnzipFilesViewer4: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#06080d] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutArchiveMotionBackground mode="deflate" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Download className="w-3.5 h-3.5 text-purple-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            EXTRACTION COMPLETE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          6/6 FILES EXTRACTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">DESTINATION: EXTRACTED DIRECTORY</span>
              <span className="text-purple-400 font-bold">ORIGINAL 34.2 MB</span>
            </div>

            {/* 추출 완료 카드 */}
            <div className="p-2.5 rounded-lg bg-black/60 border border-purple-500/30 flex items-center gap-3">
              <div className="w-14 h-14 rounded-lg bg-purple-950/40 border border-purple-500/30 flex items-center justify-center text-purple-400">
                <FolderOpen className="w-7 h-7" />
              </div>
              <div className="flex-1 font-mono text-[9px] space-y-1">
                <div className="text-white font-bold">ALL 6 FILES DECOMPRESSED</div>
                <div className="text-white/50">Size: 34.2 MB · Deflate Decompressed · 0.04s</div>
                <div className="text-emerald-400 flex items-center gap-1 font-bold">
                  <CheckCircle2 className="w-3 h-3" /> INDIVIDUAL OR BATCH SAVE READY
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>ALL CRC-32 CHECKS PASS</span>
              <span className="text-purple-400 font-bold">CRC VERIFIED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">INTEGRITY: CRC VERIFIED</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> READY TO DOWNLOAD
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <Download className="w-3.5 h-3.5 text-purple-400" />
          <span>DOWNLOAD MODE:</span>
          <span className="text-purple-400 font-bold">INDIVIDUAL / ALL-IN-ONE</span>
        </div>
        <div className="text-[11px] font-mono text-purple-400 font-bold flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          <span>INSTANT EXPORT</span>
        </div>
      </div>
    </div>
  );
};

