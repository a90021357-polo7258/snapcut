// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/ZipFilesViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR zip-files / create-zip
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileArchive, 
  FolderTree, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Lock, 
  FileText,
  Zap,
  Layers,
  Archive
} from 'lucide-react';
import { SnapCutArchiveMotionBackground } from './SnapCutArchiveMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] ZipFilesViewer0: 다중 파일/폴더 계층 트리 인메모리 마운트 (DIR MOUNT)
 */
export const ZipFilesViewer0: React.FC<ViewerProps> = () => {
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
            DIRECTORY TREE MOUNT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          5 ITEMS (24.5 MB)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-2.5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">TARGET: PROJECT_ASSETS/</span>
              <span className="text-purple-400 font-bold">24.5 MB RAW</span>
            </div>

            {/* 디렉토리 계층 트리 뷰 */}
            <div className="bg-black/60 rounded p-2 border border-white/10 font-mono text-[9px] text-white/80 space-y-1 overflow-hidden">
              <div className="text-purple-400 font-bold flex items-center gap-1.5">
                <FolderTree className="w-3 h-3" />
                <span>project_release/</span>
              </div>
              <div className="pl-3 flex items-center justify-between text-white/70">
                <span>📁 assets/ (3 images)</span>
                <span className="text-white/40">18.2 MB</span>
              </div>
              <div className="pl-3 flex items-center justify-between text-white/70">
                <span>📁 docs/ (2 pdfs)</span>
                <span className="text-white/40">4.8 MB</span>
              </div>
              <div className="pl-3 flex items-center justify-between text-white/70">
                <span>📄 README.md</span>
                <span className="text-white/40">1.5 MB</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>UNICODE NFC: NORMALIZED</span>
              <span className="text-purple-400 font-bold">MAC-WIN COMPATIBLE</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">BUFFER STATUS: READY</span>
            <span className="text-purple-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> MOUNTED IN 0.01s
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <Archive className="w-3.5 h-3.5 text-purple-400" />
          <span>FORMAT SPEC:</span>
          <span className="text-purple-400 font-bold">ZIP-64 SERVER ENGINE</span>
        </div>
        <div className="text-[11px] font-mono text-purple-400 font-bold">
          READY FOR COMPRESS
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] ZipFilesViewer1: Deflate 3단계 압축 레벨 선택 (DEFLATE LEVEL)
 */
export const ZipFilesViewer1: React.FC<ViewerProps> = () => {
  const [level, setLevel] = useState<'store' | 'fast' | 'max'>('max');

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
          <Layers className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            COMPRESSION RATIO CONFIG
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          -66.5% REDUCTION
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-2.5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">ALGORITHM: DEFLATE LZMA</span>
              <span className="text-purple-400 font-bold uppercase">{level} LEVEL</span>
            </div>

            {/* 3단계 압축 레벨 선택 버튼 */}
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setLevel('store')}
                className={`p-2 rounded-lg border text-center font-mono text-[10px] font-bold transition-all ${
                  level === 'store'
                    ? 'border-purple-500 bg-purple-500/20 text-purple-300'
                    : 'border-white/10 bg-black/40 text-white/60 hover:border-white/20'
                }`}
              >
                <div>STORE (0%)</div>
                <div className="text-[8px] font-normal text-white/40">Archive Only</div>
              </button>

              <button
                onClick={() => setLevel('fast')}
                className={`p-2 rounded-lg border text-center font-mono text-[10px] font-bold transition-all ${
                  level === 'fast'
                    ? 'border-purple-500 bg-purple-500/20 text-purple-300'
                    : 'border-white/10 bg-black/40 text-white/60 hover:border-white/20'
                }`}
              >
                <div>FAST (-50%)</div>
                <div className="text-[8px] font-normal text-white/40">Balanced</div>
              </button>

              <button
                onClick={() => setLevel('max')}
                className={`p-2 rounded-lg border text-center font-mono text-[10px] font-bold transition-all ${
                  level === 'max'
                    ? 'border-purple-500 bg-purple-500/20 text-purple-300'
                    : 'border-white/10 bg-black/40 text-white/60 hover:border-white/20'
                }`}
              >
                <div>MAX (-66.5%)</div>
                <div className="text-[8px] font-normal text-white/40">Smallest Size</div>
              </button>
            </div>

            {/* 절감 게이지 바 */}
            <div className="space-y-1">
              <div className="flex justify-between text-[9px] font-mono text-white/60">
                <span>RAW 24.5 MB ➔ ZIP 8.2 MB</span>
                <span className="text-purple-400 font-bold">-66.5% SAVED</span>
              </div>
              <div className="h-3 w-full bg-black/60 rounded border border-white/10 flex overflow-hidden">
                <div className="w-[33.5%] bg-purple-500 text-[8px] font-mono text-black font-bold flex items-center justify-center">
                  8.2MB
                </div>
                <div className="w-[66.5%] bg-white/10 text-[8px] font-mono text-white/40 flex items-center justify-center">
                  -16.3MB REDUCED
                </div>
              </div>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">ESTIMATED SIZE: 8.2 MB</span>
            <span className="text-purple-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> PRESET LOCKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <span>COMPRESSION EFFICIENCY:</span>
          <span className="text-purple-400 font-bold">HIGH DEFLATE RATIO</span>
        </div>
        <div className="text-[11px] font-mono text-purple-400 font-bold">
          MAX EFFICIENCY
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] ZipFilesViewer2: AES-256 군사급 암호화 자물쇠 & 한글 정규화 (AES ENCRYPT)
 */
export const ZipFilesViewer2: React.FC<ViewerProps> = () => {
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
          <Lock className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            AES-256 VAULT ENCRYPTION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          AES-256 · HTTPS · 1H DELETE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-2.5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">CIPHER: AES-256 CTR MODE</span>
              <span className="text-emerald-400 font-bold">PBKDF2 KEY STRETCH</span>
            </div>

            {/* 보안 암호화 다이어그램 */}
            <div className="space-y-1.5 font-mono text-[9px]">
              <div className="p-1.5 rounded bg-black/60 border border-emerald-500/40 flex items-center justify-between">
                <span className="text-emerald-300 font-bold flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  AES-256 HEADER & PAYLOAD ENCRYPTION
                </span>
                <span className="text-emerald-400 font-bold">ACTIVE</span>
              </div>
              <div className="p-1.5 rounded bg-black/60 border border-white/10 flex items-center justify-between text-white/70">
                <span>PASSWORD STRENGTH: 128-BIT ENTROPY</span>
                <span className="text-purple-400 font-bold">SECURED</span>
              </div>
              <div className="p-1.5 rounded bg-black/60 border border-purple-500/30 flex items-center justify-between text-white/70">
                <span>MAC-WINDOWS NFC NORMALIZATION</span>
                <span className="text-emerald-400 font-bold">UTF-8 자모분리 방지</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>ENCRYPTED HTTPS TRANSFER</span>
              <span className="text-purple-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">ENCRYPTION ENGINE: SERVER ZIP</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> VAULT ARMED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>VAULT PROTECTION:</span>
          <span className="text-emerald-400 font-bold">AES-256 BIT KEY</span>
        </div>
        <div className="text-[11px] font-mono text-emerald-400 font-bold">
          HTTPS · 1H AUTO-DELETE
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] ZipFilesViewer3: ZIP-64 WASM 인메모리 압축 엔진 가동 (COMPRESS RUN)
 */
export const ZipFilesViewer3: React.FC<ViewerProps> = () => {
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
          <Zap className="w-3.5 h-3.5 text-purple-400 animate-spin" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ZIP-64 STREAM COMPRESSOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          94% COMPRESSED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">ACTIVE STREAM: DEFLATE LZMA</span>
              <span className="text-purple-400 font-bold">45 MB/SEC SPEED</span>
            </div>

            {/* 압축 실시간 스트림 매트릭스 */}
            <div className="space-y-1.5 font-mono text-[9px]">
              <div className="p-1.5 rounded bg-black/60 border border-emerald-500/40 flex items-center justify-between">
                <span className="text-emerald-300 font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  assets/banner_4k.png (14.2 MB ➔ 4.5 MB)
                </span>
                <span className="text-emerald-400 font-bold">DONE</span>
              </div>
              <div className="p-1.5 rounded bg-black/60 border border-emerald-500/40 flex items-center justify-between">
                <span className="text-emerald-300 font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  docs/whitepaper.pdf (4.8 MB ➔ 2.1 MB)
                </span>
                <span className="text-emerald-400 font-bold">DONE</span>
              </div>
              <div className="p-1.5 rounded bg-black/60 border border-purple-500/40 flex items-center justify-between">
                <span className="text-purple-300 font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
                  assets/logo_vector.svg (5.5 MB ➔ 1.6 MB)
                </span>
                <span className="text-purple-400 font-bold">94%</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>PROGRESS: 5 / 5 FILES</span>
              <span className="text-purple-400 font-bold">FINALIZING CENTRAL DIRECTORY</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">INTEGRITY: CRC-32 CONTINUOUS HASH</span>
            <span className="text-purple-400 font-bold flex items-center gap-1">
              <Zap className="w-3 h-3 text-purple-400" /> ULTRA-FAST
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <span>THROUGHPUT:</span>
          <span className="text-purple-400 font-bold">45.0 MB/S NON-BLOCKING</span>
        </div>
        <div className="text-[11px] font-mono text-purple-400 font-bold">
          ZIP COMPLETED
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] ZipFilesViewer4: 무손실 정품 .zip 아카이브 즉시 다운로드 (PACKAGE EXPORT)
 */
export const ZipFilesViewer4: React.FC<ViewerProps> = () => {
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
            ZIP ARCHIVE EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          .ZIP READY (8.2 MB)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">OUTPUT: PROJECT_RELEASE_2026.ZIP</span>
              <span className="text-purple-400 font-bold">-66.5% COMPACT</span>
            </div>

            {/* 완성된 아카이브 카드 */}
            <div className="p-2.5 rounded-lg bg-black/60 border border-purple-500/30 flex items-center gap-3">
              <div className="w-14 h-14 rounded-lg bg-purple-950/40 border border-purple-500/30 flex items-center justify-center text-purple-400">
                <FileArchive className="w-7 h-7" />
              </div>
              <div className="flex-1 font-mono text-[9px] space-y-1">
                <div className="text-white font-bold">PROJECT_RELEASE_2026.ZIP</div>
                <div className="text-white/50">Size: 8.2 MB (From 24.5 MB) · 5 Files · Deflate</div>
                <div className="text-emerald-400 flex items-center gap-1 font-bold">
                  <CheckCircle2 className="w-3 h-3" /> MAC/WIN/LINUX UNIVERSAL COMPATIBLE
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>AES-256 VAULT SEALED</span>
              <span className="text-purple-400 font-bold">READY TO DOWNLOAD</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">CRC-32: PASS</span>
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
          <span>FORMAT:</span>
          <span className="text-purple-400 font-bold">ZIP-64 ARCHIVE (.ZIP)</span>
        </div>
        <div className="text-[11px] font-mono text-purple-400 font-bold flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          <span>INSTANT EXPORT</span>
        </div>
      </div>
    </div>
  );
};

