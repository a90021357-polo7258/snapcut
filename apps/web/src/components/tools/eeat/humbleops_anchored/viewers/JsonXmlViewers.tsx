// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/JsonXmlViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR json-xml
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileCode, 
  Code2, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  ArrowRightLeft, 
  Braces,
  Zap,
  Layers,
  FileCheck2
} from 'lucide-react';
import { SnapCutArchiveMotionBackground } from './SnapCutArchiveMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] JsonXmlViewer0: 중첩 JSON AST 페이로드 인메모리 로드 (AST LOAD)
 */
export const JsonXmlViewer0: React.FC<ViewerProps> = () => {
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
          <Braces className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            JSON AST STREAM LOAD
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          RFC 8259 PARSED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE: INVOICE_PAYLOAD.JSON</span>
              <span className="text-indigo-400 font-bold">5-LEVEL NESTED</span>
            </div>

            {/* 원본 JSON 스니펫 */}
            <div className="bg-black/60 rounded-lg p-2 border border-white/10 font-mono text-[9px] text-white/80 space-y-0.5 overflow-hidden">
              <span className="text-indigo-400">{"{"}</span><br />
              <span className="pl-2 text-cyan-300">"invoice"</span>: <span className="text-indigo-300">{"{"}</span><br />
              <span className="pl-4 text-emerald-300">"@id"</span>: <span className="text-amber-300">"INV-2026-99"</span>,<br />
              <span className="pl-4 text-cyan-300">"client"</span>: <span className="text-amber-300">"Global Corp"</span>,<br />
              <span className="pl-4 text-cyan-300">"amount"</span>: <span className="text-rose-300">24500.00</span><br />
              <span className="pl-2 text-indigo-300">{"}"}</span><br />
              <span className="text-indigo-400">{"}"}</span>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>TAG ATTRIBUTES: DETECTED (@id)</span>
              <span className="text-indigo-400 font-bold">READY TO MAP XML</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SYNTAX: VALID JSON</span>
            <span className="text-indigo-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> BUFFER READY
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <Code2 className="w-3.5 h-3.5 text-indigo-400" />
          <span>PARSING ENGINE:</span>
          <span className="text-indigo-400 font-bold">FAST-XML-PARSER v4</span>
        </div>
        <div className="text-[11px] font-mono text-indigo-400 font-bold">
          AST PARSED
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] JsonXmlViewer1: XML 태그 & 속성(@attr) 매핑 규칙 설정 (MAPPING)
 */
export const JsonXmlViewer1: React.FC<ViewerProps> = () => {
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
          <Layers className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            TAG & ATTRIBUTE SCHEMA MAPPER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          PREFIX '@' ➔ XML ATTRIBUTE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SCHEMA CONFIGURATION</span>
              <span className="text-indigo-400 font-bold">W3C XML STRICT</span>
            </div>

            {/* 변환 규칙 3대 매트릭스 */}
            <div className="space-y-1.5 font-mono text-[9px]">
              <div className="p-1.5 rounded bg-black/60 border border-indigo-500/30 flex items-center justify-between">
                <span className="text-indigo-300 font-bold">ROOT ELEMENT WRAPPER</span>
                <span className="text-white/80">&lt;Document&gt; ... &lt;/Document&gt;</span>
              </div>
              <div className="p-1.5 rounded bg-black/60 border border-cyan-500/30 flex items-center justify-between">
                <span className="text-cyan-300 font-bold">ATTRIBUTE PREFIX RULE</span>
                <span className="text-white/80">{"'@attr'"} ➔ attr="..."</span>
              </div>
              <div className="p-1.5 rounded bg-black/60 border border-emerald-500/30 flex items-center justify-between">
                <span className="text-emerald-300 font-bold">ARRAY ELEMENT WRAPPER</span>
                <span className="text-white/80">&lt;items&gt;&lt;item&gt;...&lt;/item&gt;&lt;/items&gt;</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>SPECIAL CHARACTERS ESCAPING</span>
              <span className="text-indigo-400 font-bold">&amp; &lt; &gt; &quot; &apos; ESCAPED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">VALIDATION: XML 1.0 DTD</span>
            <span className="text-indigo-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> SCHEMA LOCKED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <span>XML DECLARATION:</span>
          <span className="text-indigo-400 font-bold">&lt;?xml version="1.0" encoding="UTF-8"?&gt;</span>
        </div>
        <div className="text-[11px] font-mono text-indigo-400 font-bold">
          READY TO COMPILE
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] JsonXmlViewer2: Fast-XML-Parser 기반 시맨틱 W3C XML 태그 컴파일 (XML GEN)
 */
export const JsonXmlViewer2: React.FC<ViewerProps> = () => {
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
          <Zap className="w-3.5 h-3.5 text-indigo-400 animate-spin" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            W3C XML COMPILATION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          96% COMPILED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">ACTIVE PARSER: Fast-XML-Builder</span>
              <span className="text-indigo-400 font-bold">140,000 NODES/SEC</span>
            </div>

            {/* 생성된 XML 태그 트리 */}
            <div className="bg-black/60 rounded-lg p-2 border border-white/10 font-mono text-[9px] text-white/80 space-y-0.5 overflow-hidden">
              <span className="text-white/40">&lt;?xml version="1.0" encoding="UTF-8"?&gt;</span><br />
              <span className="text-indigo-400">&lt;Document&gt;</span><br />
              <span className="pl-2 text-indigo-300">&lt;invoice <span className="text-cyan-300">id</span>=<span className="text-amber-300">"INV-2026-99"</span>&gt;</span><br />
              <span className="pl-4 text-indigo-200">&lt;client&gt;<span className="text-white">Global Corp</span>&lt;/client&gt;</span><br />
              <span className="pl-4 text-indigo-200">&lt;amount&gt;<span className="text-emerald-300">24500.00</span>&lt;/amount&gt;</span><br />
              <span className="pl-2 text-indigo-300">&lt;/invoice&gt;</span><br />
              <span className="text-indigo-400">&lt;/Document&gt;</span>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>INDENTATION: 2-SPACES BEAUTIFIED</span>
              <span className="text-indigo-400 font-bold">ALL CLOSING TAGS VERIFIED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SYNTAX WELL-FORMED: YES</span>
            <span className="text-indigo-400 font-bold flex items-center gap-1">
              <Zap className="w-3 h-3 text-indigo-400" /> ULTRA-FAST
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
          <span>W3C STANDARD:</span>
          <span className="text-indigo-400 font-bold">XML 1.0 (Fifth Edition)</span>
        </div>
        <div className="text-[11px] font-mono text-indigo-400 font-bold">
          WELL FORMED
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] JsonXmlViewer3: JSON ⇄ XML 듀얼 스플릿 상호 대조 뷰어 (DUAL PREVIEW)
 */
export const JsonXmlViewer3: React.FC<ViewerProps> = () => {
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
          <ArrowRightLeft className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            DUAL SPLIT WORKBENCH
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          1:1 BIDIRECTIONAL SYNC
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-2.5 flex flex-col justify-between">
            {/* 듀얼 스플릿 에디터 컨테이너 */}
            <div className="grid grid-cols-2 gap-2 h-[140px]">
              {/* 좌측 JSON 에디터 */}
              <div className="rounded-lg bg-black/60 border border-indigo-500/30 p-2 font-mono text-[8.5px] overflow-hidden flex flex-col justify-between">
                <div className="text-indigo-400 font-bold border-b border-white/10 pb-1 flex justify-between">
                  <span>INPUT: JSON</span>
                  <span className="text-white/40">RFC 8259</span>
                </div>
                <div className="space-y-0.5 text-white/70 py-1">
                  <div>{"{"}</div>
                  <div className="pl-1.5"><span className="text-cyan-300">"@id"</span>: <span className="text-amber-300">"99"</span>,</div>
                  <div className="pl-1.5"><span className="text-cyan-300">"client"</span>: <span className="text-amber-300">"Global"</span>,</div>
                  <div className="pl-1.5"><span className="text-cyan-300">"amount"</span>: <span className="text-emerald-300">24500</span></div>
                  <div>{"}"}</div>
                </div>
                <div className="text-[7.5px] text-white/40">4 Fields Validated</div>
              </div>

              {/* 우측 XML 에디터 */}
              <div className="rounded-lg bg-black/60 border border-cyan-500/30 p-2 font-mono text-[8.5px] overflow-hidden flex flex-col justify-between">
                <div className="text-cyan-400 font-bold border-b border-white/10 pb-1 flex justify-between">
                  <span>OUTPUT: XML</span>
                  <span className="text-white/40">W3C SPEC</span>
                </div>
                <div className="space-y-0.5 text-white/70 py-1">
                  <div className="text-indigo-300">&lt;invoice <span className="text-cyan-300">id</span>=<span className="text-amber-300">"99"</span>&gt;</div>
                  <div className="pl-1.5 text-indigo-200">&lt;client&gt;Global&lt;/client&gt;</div>
                  <div className="pl-1.5 text-indigo-200">&lt;amount&gt;24500&lt;/amount&gt;</div>
                  <div className="text-indigo-300">&lt;/invoice&gt;</div>
                </div>
                <div className="text-[7.5px] text-emerald-400 font-bold">1:1 Node Synced</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>INTERACTIVE TOGGLE ENABLED</span>
              <span className="text-indigo-400 font-bold">SCHEMA PRESERVED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SCHEMA PARITY: MATCHED</span>
            <span className="text-indigo-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> VERIFIED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <ArrowRightLeft className="w-3.5 h-3.5 text-indigo-400" />
          <span>BIDIRECTIONAL:</span>
          <span className="text-indigo-400 font-bold">JSON ⇄ XML CONVERT</span>
        </div>
        <div className="text-[11px] font-mono text-indigo-400 font-bold">
          SYNTAX HIGHLIGHTED
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] JsonXmlViewer4: W3C XML (.xml) 파일 사출 & 클립보드 복사 (EXPORT)
 */
export const JsonXmlViewer4: React.FC<ViewerProps> = () => {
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
          <Download className="w-3.5 h-3.5 text-indigo-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            XML MASTER EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          .XML FILE (320 KB)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SAVED FILE: INVOICE_PAYLOAD.XML</span>
              <span className="text-indigo-400 font-bold">W3C COMPLIANT</span>
            </div>

            {/* 완성된 XML 카드 */}
            <div className="p-2.5 rounded-lg bg-black/60 border border-indigo-500/30 flex items-center gap-3">
              <div className="w-14 h-14 rounded-lg bg-indigo-950/40 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                <FileCode className="w-7 h-7" />
              </div>
              <div className="flex-1 font-mono text-[9px] space-y-1">
                <div className="text-white font-bold">INVOICE_PAYLOAD.XML</div>
                <div className="text-white/50">Size: 320 KB · UTF-8 XML 1.0</div>
                <div className="text-emerald-400 flex items-center gap-1 font-bold">
                  <CheckCircle2 className="w-3 h-3" /> SOAP / REST API PAYLOAD READY
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>ENTERPRISE BACKEND READY</span>
              <span className="text-indigo-400 font-bold">READY TO DOWNLOAD</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">XML DTD AUDIT: PASS</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> READY TO DOWNLOAD
            </span>
          </div>
        </div>
      </div>

      {/* 하단 툴바 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2 text-[11px] font-mono text-white/70">
          <Download className="w-3.5 h-3.5 text-indigo-400" />
          <span>FORMAT:</span>
          <span className="text-indigo-400 font-bold">W3C XML (.XML / CLIPBOARD)</span>
        </div>
        <div className="text-[11px] font-mono text-indigo-400 font-bold flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          <span>INSTANT EXPORT</span>
        </div>
      </div>
    </div>
  );
};

