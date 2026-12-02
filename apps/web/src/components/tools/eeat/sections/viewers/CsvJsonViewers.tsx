// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/CsvJsonViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR csv-json
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, 
  FileCode2, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Network, 
  Braces,
  Copy,
  Zap,
  FileSpreadsheet
} from 'lucide-react';
import { SnapCutArchiveMotionBackground } from './SnapCutArchiveMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] CsvJsonViewer0: 2D 평탄 CSV 테이블 스트림 로드 & 구분자 감지 (READ)
 */
export const CsvJsonViewer0: React.FC<ViewerProps> = () => {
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
          <FileSpreadsheet className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            CSV TABLE INGESTION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono text-[10px] font-black tracking-wide">
          1,280 RECORDS PARSED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-sky-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE: USERS_DATASET.CSV</span>
              <span className="text-sky-400 font-bold">1,280 ROWS · 6 FIELDS</span>
            </div>

            {/* 평탄 2D 테이블 스트림 */}
            <div className="bg-black/60 rounded-lg p-2 border border-white/10 font-mono text-[9px] space-y-1 text-white/70 overflow-hidden">
              <div className="text-sky-400 font-bold border-b border-white/10 pb-1 flex justify-between">
                <span>[HEADER] id, user.name, user.role, active, score</span>
                <span className="text-white/40">DELIMITER: COMMA</span>
              </div>
              <div className="truncate text-white/80">1,"Alex Mercer","Admin",true,98.5</div>
              <div className="truncate text-white/80">2,"Elena Rostova","Lead Dev",true,94.2</div>
              <div className="truncate text-white/80">3,"Jin-Woo Park","DevOps",false,88.0</div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>DELIMITER: AUTO-DETECTED (,)</span>
              <span className="text-sky-400 font-bold">READY TO MAP SCHEMA</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">PARSER: PAPAPARSE FAST STREAM</span>
            <span className="text-sky-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> BUFFER MOUNTED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <Braces className="w-3.5 h-3.5 text-sky-400" />
          <span>OUTPUT TARGET:</span>
          <span className="text-sky-400 font-bold">JSON OBJECT ARRAY</span>
        </div>
        <div className="text-[11px] font-mono text-sky-400 font-bold">
          PARSED
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] CsvJsonViewer1: 필드 타입 인퍼런스 & 엄격 형변환 (SCHEMA TYPE CASTING)
 */
export const CsvJsonViewer1: React.FC<ViewerProps> = () => {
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
          <Code2 className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            STRICT TYPE INFERENCE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono text-[10px] font-black tracking-wide">
          TYPES PRESERVED (NO QUOTED NUMS)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-sky-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SCHEMA MAPPING: 5 PRIMITIVE TYPES</span>
              <span className="text-sky-400 font-bold">STRICT CAST</span>
            </div>

            {/* 필드 타입 매핑 그리드 */}
            <div className="grid grid-cols-2 gap-1.5 font-mono text-[9px]">
              <div className="p-1.5 rounded bg-black/60 border border-sky-500/30 flex justify-between">
                <span className="text-white/60">id:</span>
                <span className="text-sky-300 font-bold">Integer (1001)</span>
              </div>
              <div className="p-1.5 rounded bg-black/60 border border-white/10 flex justify-between">
                <span className="text-white/60">name:</span>
                <span className="text-emerald-300 font-bold">String ("Alex")</span>
              </div>
              <div className="p-1.5 rounded bg-black/60 border border-white/10 flex justify-between">
                <span className="text-white/60">active:</span>
                <span className="text-amber-300 font-bold">Boolean (true)</span>
              </div>
              <div className="p-1.5 rounded bg-black/60 border border-sky-500/30 flex justify-between">
                <span className="text-white/60">score:</span>
                <span className="text-rose-300 font-bold">Float (98.5)</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>NULL / UNDEFINED HANDLING</span>
              <span className="text-sky-400 font-bold">CLEAN SANITIZATION</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">PRIMITIVES: NATIVE JAVASCRIPT</span>
            <span className="text-sky-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> TYPE MAPPED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <span>PARSING OPTION:</span>
          <span className="text-sky-400 font-bold">DYNAMIC TYPING ENABLED</span>
        </div>
        <div className="text-[11px] font-mono text-sky-400 font-bold">
          NO STRING WRAPPING
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] CsvJsonViewer2: Dot-Notation 기반 중첩 계층형 AST 트리 구조화 (NEST)
 */
export const CsvJsonViewer2: React.FC<ViewerProps> = () => {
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
          <Network className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            DOT NOTATION ➔ NESTED AST
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono text-[10px] font-black tracking-wide">
          HIERARCHICAL TREE EXPANDED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-sky-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-2.5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">EXPANSION: 'user.profile.city' ➔ {'{ user: { profile } }'}</span>
              <span className="text-sky-400 font-bold">3-LEVEL NEST</span>
            </div>

            {/* AST 계층형 트리 렌더러 */}
            <div className="bg-black/70 rounded p-2 border border-white/10 font-mono text-[9px] text-white/80 space-y-0.5">
              <div className="text-sky-400">▾ {"["}</div>
              <div className="pl-2 text-white/70">▾ {"{"}</div>
              <div className="pl-4 text-emerald-400">"id": <span className="text-sky-300">1</span>,</div>
              <div className="pl-4 text-sky-300">▾ "user": {"{"}</div>
              <div className="pl-6 text-emerald-400">"name": <span className="text-amber-300">"Alex Mercer"</span>,</div>
              <div className="pl-6 text-emerald-400">"role": <span className="text-amber-300">"Admin"</span></div>
              <div className="pl-4 text-sky-300">{"}"}</div>
              <div className="pl-2 text-white/70">{"}"}</div>
              <div className="text-sky-400">{"]"}</div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>UNFLATTEN PIPELINE: READY</span>
              <span className="text-sky-400 font-bold">CLEAN AST</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">PARSER: RFC 8259 COMPLIANT</span>
            <span className="text-sky-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> TREE ASSEMBLED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <Network className="w-3.5 h-3.5 text-sky-400" />
          <span>KEY SEPARATOR:</span>
          <span className="text-sky-400 font-bold">DOT NOTATION (.)</span>
        </div>
        <div className="text-[11px] font-mono text-sky-400 font-bold">
          DEEP NESTED
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] CsvJsonViewer3: VS Code 스타일 다크 구문 강조 JSON 프리뷰 (SYNTAX)
 */
export const CsvJsonViewer3: React.FC<ViewerProps> = () => {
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
          <Braces className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            VS CODE DARK SYNTAX VIEWER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono text-[10px] font-black tracking-wide">
          2-SPACES INDENTATION
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-sky-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-[#0d1117] p-2.5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SYNTAX THEME: MONOKAI DARK</span>
              <span className="text-sky-400 font-bold">FOLD / EXPAND READY</span>
            </div>

            {/* 고해상도 JSON 에디터 */}
            <div className="bg-black/50 rounded border border-white/10 p-2 font-mono text-[9px] leading-relaxed overflow-hidden">
              <span className="text-white/40 select-none mr-2">1</span><span className="text-sky-300">{"["}</span><br />
              <span className="text-white/40 select-none mr-2">2</span>&nbsp;&nbsp;<span className="text-sky-300">{"{"}</span><br />
              <span className="text-white/40 select-none mr-2">3</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-cyan-400">"id"</span>: <span className="text-emerald-400">1001</span>,<br />
              <span className="text-white/40 select-none mr-2">4</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-cyan-400">"client"</span>: <span className="text-amber-300">"Acme Corp"</span>,<br />
              <span className="text-white/40 select-none mr-2">5</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-cyan-400">"verified"</span>: <span className="text-purple-400">true</span><br />
              <span className="text-white/40 select-none mr-2">6</span>&nbsp;&nbsp;<span className="text-sky-300">{"}"}</span>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>VALIDATOR: 0 SYNTAX ERRORS</span>
              <span className="text-emerald-400 font-bold">VALID JSON</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">FORMAT: PRETTIFIED</span>
            <span className="text-sky-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> READY TO EXPORT
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <span>INDENT:</span>
          <span className="text-sky-400 font-bold">2 SPACES (COMPACT TOGGLE)</span>
        </div>
        <div className="text-[11px] font-mono text-sky-400 font-bold">
          UTF-8 ENCODED
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] CsvJsonViewer4: RFC 8259 표준 JSON 파일 사출 & 원클릭 복사 (EXPORT)
 */
export const CsvJsonViewer4: React.FC<ViewerProps> = () => {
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
          <Download className="w-3.5 h-3.5 text-sky-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            JSON MASTER EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          .JSON FILE (480 KB)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-sky-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SAVED FILE: USERS_DATASET.JSON</span>
              <span className="text-sky-400 font-bold">RFC 8259 COMPLIANT</span>
            </div>

            {/* 완성된 JSON 카드 */}
            <div className="p-2.5 rounded-lg bg-black/60 border border-sky-500/30 flex items-center gap-3">
              <div className="w-14 h-14 rounded-lg bg-sky-950/40 border border-sky-500/30 flex items-center justify-center text-sky-400">
                <FileCode2 className="w-7 h-7" />
              </div>
              <div className="flex-1 font-mono text-[9px] space-y-1">
                <div className="text-white font-bold">USERS_DATASET.JSON</div>
                <div className="text-white/50">Size: 480 KB · 1,280 Objects</div>
                <div className="text-emerald-400 flex items-center gap-1 font-bold">
                  <CheckCircle2 className="w-3 h-3" /> ONE-CLICK CLIPBOARD READY
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>POSTMAN / REST API READY</span>
              <span className="text-sky-400 font-bold">FAST EXPORT</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">INTEGRITY CHECK: PASS</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> READY TO DOWNLOAD
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <Download className="w-3.5 h-3.5 text-sky-400" />
          <span>FORMAT:</span>
          <span className="text-sky-400 font-bold">JSON (.JSON / CLIPBOARD)</span>
        </div>
        <div className="text-[11px] font-mono text-sky-400 font-bold flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          <span>INSTANT EXPORT</span>
        </div>
      </div>
    </div>
  );
};

