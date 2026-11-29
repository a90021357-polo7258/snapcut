// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/LinearizePdfViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR linearize-pdf
// Injected by: Antigravity Universal PDF Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  FileText, 
  Globe, 
  Download, 
  CheckCircle2, 
  ShieldCheck, 
  Server, 
  Radio, 
  Layers, 
  FileCheck 
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] LinearizePdfStreamInspectViewer
 * - 텍스트: 일반 비선형화 대용량 PDF 구조 분석 및 웹 스트리밍 지연 감지.
 * - 시각화: 32.0 MB 문서가 웹에서 전체 다운로드(4.8초 대기) 전까지 첫 페이지를 열 수 없는 병목 구조 스캔
 */
export const LinearizePdfStreamInspectViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutPdfMotionBackground mode="sandbox" />

      {/* 상단 1줄 컴팩트 툴바 */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Globe className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            WEB STREAMING PROFILER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          NON-LINEARISED (DELAY: 4.8s)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-rose-400" />
              2026_지속가능경영보고서_전권.pdf
            </span>
            <span className="font-mono text-[10px] text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/30">
              32.0 MB (RANDOM ACCESS)
            </span>
          </div>

          {/* 스트리밍 지연 분석 */}
          <div className="space-y-1.5 my-auto">
            <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-[11px] text-slate-300 font-medium">Fast Web View 지원 여부</span>
              <span className="font-mono text-[10px] text-rose-400 font-bold bg-rose-500/20 px-2 py-0.5 rounded border border-rose-500/30">
                미지원 (NO /Linearized)
              </span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-[11px] text-slate-300 font-medium">첫 페이지 렌더링 소요</span>
              <span className="font-mono text-[10px] text-amber-400 font-bold bg-amber-500/20 px-2 py-0.5 rounded border border-amber-500/30">
                전체 다운로드 후 오픈 (4.8초)
              </span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-[11px] text-slate-300 font-medium">HTTP 206 Range 가속</span>
              <span className="font-mono text-[10px] text-slate-400 bg-black/50 px-2 py-0.5 rounded border border-white/10">
                힌트 테이블 누락으로 불가
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">웹 스트리밍 적합도</span>
            <span className="text-rose-400 font-bold">POOR (LINEARIZE REQUIRED)</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">문서 크기</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">32.0 MB</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-rose-300">첫 페이지 로딩</div>
          <div className="text-xs font-black font-mono text-rose-400 mt-0.5">4.80s SLOW</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">선형화 목표</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">&lt; 0.05s READY</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] LinearizePdfPrimaryHintTableViewer
 * - 텍스트: 힌트 테이블(Primary Hint Table) 생성 및 첫 페이지 객체 선두 재배치.
 * - 시각화: 파일 맨 앞에 1페이지 렌더링에 필요한 모든 폰트/이미지/텍스트 객체를 우선 정렬
 */
export const LinearizePdfPrimaryHintTableViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutPdfMotionBackground mode="organize" />

      {/* 상단 1줄 컴팩트 툴바 */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Layers className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PRIMARY HINT TABLE BUILDER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          PAGE 1 OBJECTS FRONT-LOADED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              선형화 바이트 스트림 재정렬
            </span>
            <span className="font-mono text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/30">
              FIRST-PAGE CLUSTER
            </span>
          </div>

          {/* 바이트 스트림 정렬 다이어그램 */}
          <div className="space-y-2 my-auto">
            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-1.5">
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-300 font-bold">1페이지 전용 선두 클러스터</span>
                <span className="font-mono text-emerald-400 font-bold">0 ~ 64 KB (최초 요청)</span>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden flex">
                <div className="w-[12%] h-full bg-emerald-500" title="Linearized Header & Page 1" />
                <div className="w-[88%] h-full bg-slate-700" title="Remaining Pages" />
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono px-1">
              <span className="text-slate-400">Primary Hint Stream</span>
              <span className="text-blue-400 font-bold">HINT TABLE INJECTED</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">브라우저 요구 바이트</span>
            <span className="text-emerald-400 font-bold">단 64 KB 다운로드 즉시 1페이지 렌더</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">선두 클러스터</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">64 KB</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">힌트 스트림</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">GENERATED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">초기 지연시간</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">0.05s</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] LinearizePdfByteRangeServeViewer
 * - 텍스트: HTTP Range Requests (206 Partial Content) 바이트 레인지 스트리밍 가속.
 * - 시각화: 사용자가 45페이지로 점프할 때 전체를 받지 않고 필요한 45페이지 바이트만 즉시 끌어오는 시뮬레이션
 */
export const LinearizePdfByteRangeServeViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutPdfMotionBackground mode="seal" />

      {/* 상단 1줄 컴팩트 툴바 */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Server className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            HTTP 206 BYTE RANGE STREAM
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          PARTIAL CONTENT ACCEL
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              바이트 레인지 요청 시뮬레이션
            </span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
              HTTP/1.1 206
            </span>
          </div>

          {/* 스트리밍 터미널 */}
          <div className="space-y-1.5 my-auto font-mono text-[10px]">
            <div className="p-2 rounded-xl bg-black/60 border border-white/5 space-y-1 text-slate-300">
              <div className="flex justify-between text-cyan-300">
                <span>GET /report.pdf (Range: bytes=0-65535)</span>
                <span className="text-emerald-400">206 OK (Page 1)</span>
              </div>
              <div className="flex justify-between text-cyan-300">
                <span>GET /report.pdf (Range: bytes=145020-210555)</span>
                <span className="text-emerald-400">206 OK (Page 45 Jump)</span>
              </div>
            </div>

            <div className="flex items-center justify-between px-2 py-1 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-200">
              <span>네트워크 트래픽 절감:</span>
              <span className="font-bold text-emerald-400">98.5% SAVED (필요 페이지만 수신)</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">온디맨드 페이지 점프 지연</span>
            <span className="text-cyan-400 font-bold">0.02s INSTANT SEEK</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">점프 응답</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">0.02s</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-cyan-300">대역폭 절감</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">98.5%</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">HTTP 표준</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">RFC 7233</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] LinearizePdfFastWebViewViewer
 * - 텍스트: Fast Web View 표준 플래그(/Linearized 1.0) 주입 및 스트리밍 바이트 재정렬.
 * - 시각화: Acrobat 및 모든 웹 브라우저에서 Fast Web View: Yes 상태 확인
 */
export const LinearizePdfFastWebViewViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutPdfMotionBackground mode="compress" />

      {/* 상단 1줄 컴팩트 툴바 */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Radio className="w-3.5 h-3.5 text-purple-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            FAST WEB VIEW FLAG INJECTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          /Linearized 1.0 ACTIVE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              Fast Web View 표준 메타데이터
            </span>
            <span className="font-mono text-[10px] text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/30">
              ISO 32000-1 ANNEX F
            </span>
          </div>

          {/* 선형화 딕셔너리 구조 */}
          <div className="space-y-1.5 my-auto font-mono text-[10px]">
            <div className="p-2 rounded-xl bg-black/60 border border-white/5 space-y-1 text-slate-300">
              <div className="text-purple-300 font-bold">&lt;&lt; /Linearized 1.0 /L 33554432 /H [ 842 240 ] /O 42 /E 65536 /N 60 /T 33501240 &gt;&gt;</div>
              <div className="text-emerald-400 font-bold">Fast Web View: Yes (Acrobat 인증)</div>
            </div>

            <div className="flex items-center justify-between px-2 py-1 rounded bg-purple-500/10 border border-purple-500/20 text-purple-200">
              <span>바이트 재배치 상태:</span>
              <span className="font-bold text-emerald-400">LINEARIZED READY</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">웹 뷰어 지원율</span>
            <span className="text-purple-300 font-bold">WIDELY SUPPORTED VIEWERS</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">플래그 주입</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">LINEARISED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">표준 규격</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">ANNEX F</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">처리 시간</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">HTTPS · ~1H</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] LinearizePdfInstantExportViewer
 * - 텍스트: 웹 스트리밍 초고속 선형화 완결 PDF 즉시 사출.
 * - 시각화: Fast Web View 인증 마크, 원클릭 사출 다운로드
 */
export const LinearizePdfInstantExportViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutPdfMotionBackground mode="export" />

      {/* 상단 1줄 컴팩트 툴바 */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <FileCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            LINEARISED PDF READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          FAST WEB VIEW: YES
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-emerald-400" />
              지속가능경영보고서_웹선형화_완료.pdf
            </span>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/40 font-bold">
              FAST FIRST PAGE
            </span>
          </div>

          {/* 인증 배지 및 스펙 */}
          <div className="space-y-2 py-1">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                웹 브라우저 첫 페이지 즉시 표시
              </span>
              <span className="font-mono font-bold text-emerald-400">0.05s INSTANT</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Server className="w-3.5 h-3.5 text-cyan-400" />
                HTTP 206 Partial Range 스트리밍 지원
              </span>
              <span className="font-mono font-bold text-cyan-400">READY</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                원본 화질 및 텍스트 최대한 보존
              </span>
              <span className="font-mono font-bold text-emerald-400">QUALITY PRESERVED</span>
            </div>
          </div>

          <div className="pt-2">
            <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs tracking-wider shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer">
              <Download className="w-4 h-4" />
              선형화 PDF 즉시 다운로드
            </button>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">열람 가속도</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">96x FASTER</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-cyan-300">대역폭 절감</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">98.5%</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">처리 시간</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">HTTPS · ~1H</div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 🧱 ALIAS EXPORTS FOR RUNTIME RESILIENCE
// ============================================================================
export const LinearizePdfExportViewer = LinearizePdfInstantExportViewer;
export const LinearizePdfInspectViewer = LinearizePdfStreamInspectViewer;
export const LinearizePdfHintViewer = LinearizePdfPrimaryHintTableViewer;
export const LinearizePdfRangeViewer = LinearizePdfByteRangeServeViewer;
export const LinearizePdfWebViewer = LinearizePdfFastWebViewViewer;
