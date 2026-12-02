// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/SignPdfViewers.tsx]
// ⚠️ FROZEN LAYOUT BLOCK: VISUAL DEMO FOR sign-pdf
// Injected by: Antigravity Universal PDF Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  PenTool, 
  Stamp, 
  ShieldCheck, 
  FileText, 
  Download, 
  CheckCircle2, 
  Lock, 
  KeyRound, 
  Sparkles,
  QrCode,
  FileCheck
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] SignPdfCanvasMountViewer
 * - 텍스트: 표준 계약서 서명 앵커 슬롯 자동 감지 및 캔버스 마운트.
 * - 시각화: 2026_표준근로계약서.pdf (3 Pages) 보안 격리 파싱 및 서명 영역(Page 3, X: 420, Y: 710) 자동 락온
 */
export const SignPdfCanvasMountViewer: React.FC = () => {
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
          <PenTool className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SIGNATURE ANCHOR RADAR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          PAGE 3 : ANCHOR DETECTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              2026_업무확인서_예시.pdf
            </span>
            <span className="font-mono text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/30">
              PDF CANVAS READY
            </span>
          </div>

          {/* 가상 서명란 앵커 프리뷰 */}
          <div className="relative bg-white/5 border border-white/10 rounded-xl p-3 my-auto space-y-2">
            <div className="text-[11px] text-slate-300 leading-relaxed">
              예시 문서: 브라우저 캔버스에서 페이지를 이동하며 서명 또는 도장 이미지를 배치합니다.
            </div>

            <div className="flex items-center justify-between pt-1">
              <div className="text-[10px] text-slate-400 font-mono">
                작성자: 홍길동 (예시 서명란)
              </div>
              <div className="relative border-2 border-dashed border-blue-400/80 bg-blue-500/10 rounded-lg px-3 py-1.5 flex items-center gap-1.5 animate-pulse">
                <PenTool className="w-3 h-3 text-blue-400" />
                <span className="text-[10px] font-mono font-bold text-blue-300">
                  드래그·크기 조절 배치
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">페이지 좌표 (예시)</span>
            <span className="text-blue-400 font-bold">X: 420 pt, Y: 712 pt</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">처리 위치</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">BROWSER ONLY</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">렌더링 엔진</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">PDF.JS + KONVA</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">업로드 방식</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">IN-BROWSER</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] SignPdfStampVectorGenViewer
 * - 텍스트: 300 DPI 붉은 인감 도장 및 부드러운 베지에 자필 서명 벡터 생성.
 * - 시각화: 전통 원형 한자/한글 인감 직인과 태블릿 감압 대응 디지털 자필 서명 획 동시 시뮬레이션
 */
export const SignPdfStampVectorGenViewer: React.FC = () => {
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
          <Stamp className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SIGNATURE & STAMP PAD
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          DRAW · IMAGE · TEXT
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              서명·도장 이미지 준비
            </span>
            <span className="font-mono text-[10px] text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/30">
              PNG EMBED
            </span>
          </div>

          {/* 듀얼 프리뷰 (도장 이미지 + 자필 서명) */}
          <div className="grid grid-cols-2 gap-3 my-auto">
            {/* 도장 이미지 */}
            <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-white/[0.03] border border-white/10 relative overflow-hidden">
              <div className="relative w-16 h-16 rounded-full border-2 border-rose-500 flex items-center justify-center bg-rose-950/20 shadow-[0_0_15px_rgba(244,63,94,0.3)]">
                <div className="w-14 h-14 rounded-full border border-dashed border-rose-400/60 flex flex-col items-center justify-center text-rose-400 font-serif font-black text-xs leading-none tracking-widest">
                  <span>洪吉</span>
                  <span className="mt-0.5">東印</span>
                </div>
              </div>
              <span className="mt-2 text-[10px] font-bold text-slate-300 font-mono">
                투명 도장 이미지 (예시)
              </span>
            </div>

            {/* 자필 디지털 서명 */}
            <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-white/[0.03] border border-white/10 relative overflow-hidden">
              <div className="w-full h-16 rounded-lg bg-black/50 border border-white/5 flex items-center justify-center relative">
                <svg className="w-28 h-12 text-blue-400" viewBox="0 0 120 40" fill="none">
                  <path 
                    d="M10 25 C20 10, 30 35, 45 15 C60 -5, 75 38, 90 20 C100 10, 110 30, 115 15" 
                    stroke="currentColor" 
                    strokeWidth="2.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="mt-2 text-[10px] font-bold text-slate-300 font-mono">
                직접 그린 자필 서명 (예시)
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">서명 저장 목록 지원</span>
            <span className="text-rose-400 font-bold">REUSABLE SIGNATURE</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">출력 형식</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">PNG IMAGE</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-rose-300">배치 조작</div>
          <div className="text-xs font-black font-mono text-rose-400 mt-0.5">DRAG · RESIZE</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">배경 처리</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">ALPHA TRANSPARENT</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] SignPdfHashSealViewer
 * - 텍스트: 다중 페이지 좌표 매핑 및 서명 위치·크기·회전 관리
 * - 시각화: 페이지별 정규화 좌표 및 일반 이미지 서명 배치 예시
 */
export const SignPdfHashSealViewer: React.FC = () => {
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
          <KeyRound className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            MULTI-PAGE PLACEMENT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          CANVAS COORDINATE MAP
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              페이지별 서명 위치·크기·회전 관리
            </span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
              VISUAL SIGN
            </span>
          </div>

          {/* 좌표 매핑 정보 박스 */}
          <div className="space-y-1.5 my-auto">
            <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
              <div className="flex justify-between text-[10px]">
                <span className="text-slate-400">페이지별 정규화 좌표 (예시):</span>
                <span className="text-cyan-400 font-mono font-bold">MAPPED</span>
              </div>
              <div className="font-mono text-[9px] text-slate-300 bg-black/60 p-1 rounded break-all border border-white/5">
                page: 3, x: 0.62, y: 0.81, width: 0.20, height: 0.08
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5">
                <span className="text-slate-400 block">페이지 이동 시 유지:</span>
                <span className="font-mono text-emerald-400 font-bold">배치된 서명 그대로 보관</span>
              </div>
              <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5">
                <span className="text-slate-400 block">용도 안내:</span>
                <span className="font-mono text-cyan-300 font-bold">일반 이미지 서명 배치</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">PDF 좌표 변환 (top-left → bottom-left)</span>
            <span className="text-cyan-400 font-bold">pdf-lib drawImage</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">배치 편집</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">MOVE · ROTATE</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-cyan-300">페이지 지원</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">MULTI PAGE</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">처리 방식</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">이미지 서명 삽입</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] SignPdfIncrementalEmbedViewer
 * - 텍스트: 원본 본문 손상 0% /ByteRange 무결성 보존 및 증분 저장(Incremental Save).
 * - 시각화: 기존 바이너리 오프셋을 일절 건드리지 않고 파일 말미에 서명 스트림만 안전하게 덧붙이는 구조
 */
export const SignPdfIncrementalEmbedViewer: React.FC = () => {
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
          <Lock className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PDF-LIB IMAGE EMBEDDER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          BROWSER PDF SAVE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              브라우저 내 PDF 서명 이미지 합성
            </span>
            <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              PDF-LIB SAVE
            </span>
          </div>

          {/* 바이트 스트림 시각화 */}
          <div className="space-y-2 my-auto">
            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10">
              <div className="flex justify-between text-[11px] mb-1.5">
                <span className="text-slate-300 font-bold">원본 PDF 페이지 + 서명 PNG 합성</span>
                <span className="font-mono text-emerald-400 font-bold">예시: 856 KB</span>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden flex">
                <div className="w-[85%] h-full bg-blue-500/80" title="Original Body" />
                <div className="w-[15%] h-full bg-amber-500/90 animate-pulse" title="Signature Layer" />
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono px-1">
              <span className="text-slate-400">pdfDoc.embedPng() → targetPage.drawImage()</span>
              <span className="text-amber-400 font-bold">PNG EMBEDDED</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">PDF 뷰어 열람 호환</span>
            <span className="text-amber-300 font-bold">일반 PDF 문서로 즉시 열람</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">합성 엔진</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">PDF-LIB</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-amber-300">서명 해상도</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">2X PNG EXPORT</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">저장 방식</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">BLOB DOWNLOAD</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] SignPdfInstantExportViewer
 * - 텍스트: 브라우저 내 pdf-lib 서명 이미지 삽입 후 *_signed.pdf 다운로드
 * - 시각화: 일반 이미지 서명 완료 예시 카드 (인증서 기반 서명 아님)
 */
export const SignPdfInstantExportViewer: React.FC = () => {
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
            SIGNED PDF READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          BROWSER EXPORT READY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              업무확인서_signed.pdf (예시)
            </span>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/40 font-bold">
              SIGNED PDF
            </span>
          </div>

          {/* 출력 스펙 */}
          <div className="space-y-2 py-1">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                브라우저 내 처리 · 파일 서버 미전송
              </span>
              <span className="font-mono font-bold text-emerald-400">BROWSER ONLY</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Stamp className="w-3.5 h-3.5 text-rose-400" />
                서명·도장 PNG 이미지 PDF 페이지 삽입
              </span>
              <span className="font-mono font-bold text-rose-400">EMBEDDED</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Lock className="w-3.5 h-3.5 text-cyan-400" />
                일반 이미지 서명 (인증서 기반 서명 아님)
              </span>
              <span className="font-mono font-bold text-cyan-400">VISUAL SIGN</span>
            </div>
          </div>

          <div className="pt-2">
            <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs tracking-wider shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer">
              <Download className="w-4 h-4" />
              서명 완료 PDF 다운로드
            </button>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">처리 경로</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">BROWSER ONLY</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">출력 파일명</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">*_signed.pdf</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">서명 유형</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">IMAGE SIGN</div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 🧱 ALIAS EXPORTS FOR RUNTIME RESILIENCE
// ============================================================================
export const SignPdfExportViewer = SignPdfInstantExportViewer;
export const SignPdfMountViewer = SignPdfCanvasMountViewer;
export const SignPdfVectorViewer = SignPdfStampVectorGenViewer;
export const SignPdfHashViewer = SignPdfHashSealViewer;
export const SignPdfEmbedViewer = SignPdfIncrementalEmbedViewer;
