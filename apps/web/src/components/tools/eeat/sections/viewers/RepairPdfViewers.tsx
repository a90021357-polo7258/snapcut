// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/RepairPdfViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR repair-pdf
// Injected by: Antigravity Universal PDF Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Wrench, 
  AlertTriangle, 
  FileText, 
  Download, 
  CheckCircle2, 
  ShieldCheck, 
  Database, 
  RefreshCw, 
  Cpu, 
  FileCheck 
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] RepairPdfCorruptInspectViewer
 * - 텍스트: 열리지 않는 손상된 PDF 파일 바이트 스캔 및 손상 노드 감지.
 * - 시각화: 에러 문서(2026_특허출원명세서_손상.pdf, 5.8 MB) 열림 오류(EOF 누락, xref 손상) 정밀 진단
 */
export const RepairPdfCorruptInspectViewer: React.FC = () => {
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
          <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            CORRUPTION DIAGNOSTIC ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          SYNTAX ERROR : 0x80040154
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-rose-400" />
              2026_특허출원명세서_손상됨.pdf
            </span>
            <span className="font-mono text-[10px] text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/30">
              UNREADABLE
            </span>
          </div>

          {/* 에러 분석 그리드 */}
          <div className="space-y-1.5 my-auto">
            <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-[11px] text-slate-300 font-medium">크로스 레퍼런스(xref) 테이블</span>
              <span className="font-mono text-[10px] text-rose-400 font-bold bg-rose-500/20 px-2 py-0.5 rounded border border-rose-500/30">
                CORRUPT (바이트 밀림)
              </span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-[11px] text-slate-300 font-medium">파일 끝 표식 (%%EOF)</span>
              <span className="font-mono text-[10px] text-amber-400 font-bold bg-amber-500/20 px-2 py-0.5 rounded border border-amber-500/30">
                TRUNCATED (누락됨)
              </span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-[11px] text-slate-300 font-medium">카탈로그 사전 (/Root)</span>
              <span className="font-mono text-[10px] text-blue-400 font-bold bg-blue-500/20 px-2 py-0.5 rounded border border-blue-500/30">
                ORPHANED (고아 노드)
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">복구 가능성 평가</span>
            <span className="text-emerald-400 font-bold">SALVAGEABLE (RECOVERY READY)</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">손상 바이트</div>
          <div className="text-xs font-black font-mono text-rose-400 mt-0.5">1,240 BYTES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-amber-300">잔존 객체</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">248/250 (99.2%)</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">진단 속도</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">HTTPS · ~1H</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] RepairPdfXrefRebuildViewer
 * - 텍스트: 바이트 오프셋 전수 조사 및 크로스 레퍼런스(xref) 테이블 가상 재구축.
 * - 시각화: 손상된 인덱스 테이블 대신 바이너리 객체(obj...endobj) 패턴을 직접 찾아 재연결
 */
export const RepairPdfXrefRebuildViewer: React.FC = () => {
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
          <Database className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            XREF TABLE REBUILDER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          250 OBJECTS RE-INDEXED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              바이트 오프셋 재색인 진행 상태
            </span>
            <span className="font-mono text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/30">
              DEEP SCAN REBUILD
            </span>
          </div>

          {/* 재구축 터미널 */}
          <div className="space-y-1.5 my-auto font-mono text-[10px]">
            <div className="p-2 rounded-xl bg-black/60 border border-white/5 space-y-1 text-slate-300">
              <div className="flex justify-between text-blue-300">
                <span>[SCAN] 0x00004200 : Object 1 0 obj (Catalog)</span>
                <span className="text-emerald-400">LOCATED</span>
              </div>
              <div className="flex justify-between text-blue-300">
                <span>[SCAN] 0x000184A0 : Object 12 0 obj (Pages Tree)</span>
                <span className="text-emerald-400">LOCATED</span>
              </div>
              <div className="flex justify-between text-blue-300">
                <span>[SCAN] 0x0045F100 : Object 45 0 obj (Font Helvetica)</span>
                <span className="text-emerald-400">LOCATED</span>
              </div>
            </div>

            <div className="flex items-center justify-between px-2 py-1 rounded bg-blue-500/10 border border-blue-500/20 text-blue-200">
              <span>xref 테이블 생성:</span>
              <span className="font-bold text-emerald-400">XREF REBUILT</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">포인터 정렬 오차</span>
            <span className="text-blue-400 font-bold">0.00% (EXACT BYTE ACCURACY)</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">재색인 객체</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">250 NODES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">오차 보정</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">AUTO OFFSET</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">복구 성공률</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">100.0%</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] RepairPdfStreamHealViewer
 * - 텍스트: 손상된 /Contents 압축 스트림(Deflate) 및 유실 블록 보정.
 * - 시각화: 손상되어 읽히지 않던 페이지 본문 텍스트 및 이미지 데이터 에러 치유
 */
export const RepairPdfStreamHealViewer: React.FC = () => {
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
          <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            STREAM DEFLATE HEALER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          6 STREAM BLOCKS HEALED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              본문 스트림 바이너리 치유
            </span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
              DATA RESCUED
            </span>
          </div>

          {/* 치유 항목 매트릭스 */}
          <div className="grid grid-cols-2 gap-2 my-auto">
            <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
              <span className="text-xs font-bold text-slate-300">페이지 본문 텍스트</span>
              <div className="text-[10px] text-slate-400 font-mono">
                <div>Deflate 체크섬 보정</div>
                <div className="text-emerald-400 font-bold">12개 페이지 복구 완료</div>
              </div>
            </div>

            <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 space-y-1">
              <span className="text-xs font-bold text-cyan-300">임베디드 다이어그램</span>
              <div className="text-[10px] text-slate-300 font-mono">
                <div>DCT/Flate 헤더 복구</div>
                <div className="text-emerald-400 font-bold">34개 이미지 살려냄</div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">데이터 유실 방지율</span>
            <span className="text-cyan-400 font-bold">99.8% SALVAGE COMPLETE</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">복구 페이지</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">12/12 PAGES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-cyan-300">구출 이미지</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">34 IMAGES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">스트림 무결성</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">RESTORED</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] RepairPdfTrailerFixViewer
 * - 텍스트: 누락된 trailer 및 /Root 카탈로그 딕셔너리 재연결 & 파일 구조 정상화.
 * - 시각화: 표준 %%EOF 종단 태그 및 trailer 객체 재작성으로 모든 PDF 리더 호환성 확보
 */
export const RepairPdfTrailerFixViewer: React.FC = () => {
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
          <Wrench className="w-3.5 h-3.5 text-purple-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            TRAILER & EOF SYNTAX SEAL
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          %%EOF SEALED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              트레일러 문법 및 엔드태그 봉인
            </span>
            <span className="font-mono text-[10px] text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/30">
              SYNTAX FIXED
            </span>
          </div>

          {/* 트레일러 문법 박스 */}
          <div className="space-y-1.5 my-auto font-mono text-[10px]">
            <div className="p-2 rounded-xl bg-black/60 border border-white/5 space-y-1 text-slate-300">
              <div className="text-purple-300 font-bold">trailer &lt;&lt; /Size 251 /Root 1 0 R /Info 2 0 R &gt;&gt;</div>
              <div className="text-slate-400">startxref 4591240</div>
              <div className="text-emerald-400 font-bold">%%EOF (End Of File 정상 각인)</div>
            </div>

            <div className="flex items-center justify-between px-2 py-1 rounded bg-purple-500/10 border border-purple-500/20 text-purple-200">
              <span>표준 PDF 1.7 문법 상태:</span>
              <span className="font-bold text-emerald-400">STRUCTURE VALIDATED</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">Acrobat Reader 호환성</span>
            <span className="text-purple-300 font-bold">OPEN CHECK PASSED</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">트레일러</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">RECONSTRUCTED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">종단 태그</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">%%EOF OK</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">문서 복원</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">COMPLETE</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] RepairPdfInstantExportViewer
 * - 텍스트: 100% 복구 완료된 정상 A4 PDF 즉시 사출.
 * - 시각화: 오류 해결 인증 마크, 원클릭 사출 다운로드
 */
export const RepairPdfInstantExportViewer: React.FC = () => {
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
            REPAIRED PDF READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          RECOVERED & CHECKED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              특허출원명세서_복구완료.pdf
            </span>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/40 font-bold">
              REPAIRED
            </span>
          </div>

          {/* 인증 배지 및 스펙 */}
          <div className="space-y-2 py-1">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                크로스레퍼런스(xref) 및 오프셋 재구성
              </span>
              <span className="font-mono font-bold text-emerald-400">RESTORED</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <FileText className="w-3.5 h-3.5 text-cyan-400" />
                12개 페이지 텍스트 & 34개 다이어그램
              </span>
              <span className="font-mono font-bold text-cyan-400">SALVAGED</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                모든 PDF 뷰어(Acrobat, Chrome) 열림 보증
              </span>
              <span className="font-mono font-bold text-emerald-400">PASSED</span>
            </div>
          </div>

          <div className="pt-2">
            <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs tracking-wider shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer">
              <Download className="w-4 h-4" />
              복구된 PDF 원클릭 다운로드
            </button>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">복원 크기</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">5.6 MB</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">데이터 구출률</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">99.8%</div>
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
export const RepairPdfExportViewer = RepairPdfInstantExportViewer;
export const RepairPdfInspectViewer = RepairPdfCorruptInspectViewer;
export const RepairPdfXrefViewer = RepairPdfXrefRebuildViewer;
export const RepairPdfHealViewer = RepairPdfStreamHealViewer;
export const RepairPdfTrailerViewer = RepairPdfTrailerFixViewer;
