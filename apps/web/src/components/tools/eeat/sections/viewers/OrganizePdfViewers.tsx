// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/OrganizePdfViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR organize-pdf
// Injected by: Antigravity Universal PDF Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowDownUp, 
  FileText, 
  RotateCw, 
  Bookmark, 
  CheckCircle2, 
  Download, 
  GripVertical, 
  Sparkles,
  Layers,
  RefreshCw
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] OrganizePdfDocumentMountViewer
 * - 텍스트: 뒤섞인 다중 페이지 문서 샌드박스 인덱싱.
 * - 시각화: 8페이지 회의록(5.6 MB) 0.04s 보안 격리 로드 및 [P.3, P.1, P.4, P.2...] 순서 오류 감지
 */
export const OrganizePdfDocumentMountViewer: React.FC = () => {
  const disorderedPages = [
    { currentPos: 1, originalPage: 3, label: '회의 안건 요약', defect: 'ORDER MISMATCH' },
    { currentPos: 2, originalPage: 1, label: '표지 및 참석자 명단', defect: 'SHOULD BE P.1' },
    { currentPos: 3, originalPage: 4, label: '가로 도표 차트', defect: 'TILTED 90°' },
    { currentPos: 4, originalPage: 2, label: '전차 회의록 승인', defect: 'ORDER MISMATCH' },
  ];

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
          <Layers className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PAGE ORDER ANALYZER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          DISORDER DETECTED · 8 PAGES
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              스캔_순서뒤섞임_회의록_8Pages.pdf
            </span>
            <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              REORDER REQUIRED
            </span>
          </div>

          {/* 뒤섞인 페이지 타일 리스트 */}
          <div className="grid grid-cols-4 gap-2 py-1">
            {disorderedPages.map((item, idx) => (
              <motion.div
                key={item.currentPos}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.05 * idx, duration: 0.2 }}
                className="p-1.5 rounded-lg border border-rose-500/40 bg-rose-500/10 flex flex-col items-center justify-between h-[68px]"
              >
                <div className="w-full flex items-center justify-between">
                  <span className="font-mono text-[8px] font-bold text-slate-400">슬롯 {item.currentPos}</span>
                  <span className="font-mono text-[7px] px-1 rounded bg-rose-500/30 text-rose-300 font-bold">
                    P.{item.originalPage}
                  </span>
                </div>

                <div className="w-full space-y-0.5 px-0.5">
                  <div className="h-1 rounded bg-white/20 w-full" />
                  <div className="h-1 rounded bg-white/10 w-2/3" />
                </div>

                <span className="text-[7.5px] text-rose-300 truncate w-full text-center font-semibold">
                  {item.defect}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>스캔 과정에서 뒤섞인 4개 페이지 순서 식별</span>
            <span className="text-blue-400 font-bold">DRAG & DROP TO SORT</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">총 페이지 수</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">8 PAGES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">인덱싱 속도</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">HTTPS · ~1H</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">네트워크 보안</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">HTTPS · 1H DELETE</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] OrganizePdfInteractiveSortViewer
 * - 텍스트: 시각적 드래그 앤 드롭 재정렬 & 스왑 애니메이션.
 * - 시각화: [P.3]과 [P.1] 마우스 드래그 실시간 위치 스왑 및 순차 정렬 큐
 */
export const OrganizePdfInteractiveSortViewer: React.FC = () => {
  const [pageOrder, setPageOrder] = useState<number[]>([1, 2, 3, 4]);

  const pageDefs: Record<number, { title: string; color: string }> = {
    1: { title: 'P.1 표지 및 참석자 명단', color: 'border-blue-500/50 bg-blue-500/10 text-blue-300' },
    2: { title: 'P.2 전차 회의록 승인 건', color: 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300' },
    3: { title: 'P.3 회의 안건 총괄 요약', color: 'border-amber-500/50 bg-amber-500/10 text-amber-300' },
    4: { title: 'P.4 가로 실적 통계 차트', color: 'border-purple-500/50 bg-purple-500/10 text-purple-300' },
  };

  const handleShuffle = () => {
    setPageOrder(prev => [prev[1], prev[0], prev[3], prev[2]]);
  };

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutPdfMotionBackground mode="organize" />

      {/* 상단 1줄 컴팩트 툴바 */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <ArrowDownUp className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            DRAG-DROP SEQUENCER
          </span>
        </div>
        <button
          onClick={handleShuffle}
          className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide transition-colors cursor-pointer flex items-center gap-1 shadow-lg"
        >
          <RefreshCw className="w-3 h-3" />
          정렬 스왑 테스트
        </button>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <GripVertical className="w-3.5 h-3.5 text-amber-400" />
              마우스 드래그로 순서 간편 정렬
            </span>
            <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              SPRING PHYSICS
            </span>
          </div>

          {/* 4장 순서 정렬 카드 */}
          <div className="space-y-1.5 py-1">
            {pageOrder.map((pageId, idx) => {
              const def = pageDefs[pageId];
              return (
                <motion.div
                  key={pageId}
                  layout
                  transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                  className={`flex items-center justify-between p-2 rounded-xl border ${def.color} shadow-sm`}
                >
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center font-mono text-[10px] font-black text-white">
                      {idx + 1}
                    </span>
                    <span className="text-xs font-bold text-white">{def.title}</span>
                  </div>

                  <div className="flex items-center gap-1.5 text-slate-400">
                    <span className="font-mono text-[9px]">SLOT {idx + 1}</span>
                    <GripVertical className="w-3.5 h-3.5 cursor-grab" />
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>마우스 놓는 순간 자석처럼 실시간 스냅 정렬</span>
            <span className="text-amber-400 font-bold">ORDER 1-2-3-4 VALID</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">정렬 상태</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">SORTED (PASS)</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">스냅 반응속도</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">16ms (60FPS)</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">바인딩 무결성</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">PRESERVED</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] OrganizePdfPageRotateViewer
 * - 텍스트: 가로/세로 삐딱한 페이지 90° 원클릭 보정 락온.
 * - 시각화: P.4(가로 실적 차트) 90° 시계방향 회전 및 종횡비 정렬
 */
export const OrganizePdfPageRotateViewer: React.FC = () => {
  const [rotation, setRotation] = useState<number>(90);

  const handleRotate = () => {
    setRotation(prev => (prev + 90) % 360);
  };

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutPdfMotionBackground mode="seal" />

      {/* 상단 1줄 컴팩트 툴바 */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <RotateCw className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ORIENTATION RECTIFIER
          </span>
        </div>
        <button
          onClick={handleRotate}
          className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide transition-colors cursor-pointer flex items-center gap-1 shadow-lg"
        >
          <RotateCw className="w-3 h-3" />
          90° 회전 ({rotation}°)
        </button>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <RotateCw className="w-3.5 h-3.5 text-cyan-400" />
              P.4 가로 도표 A4 정방향 수평 보정
            </span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
              ROTATION: {rotation}°
            </span>
          </div>

          {/* 중앙 회전 프리뷰 시트 */}
          <div className="flex-1 my-1 flex items-center justify-center">
            <motion.div
              animate={{ rotate: rotation }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="w-[120px] h-[80px] rounded-lg bg-slate-900 border border-cyan-500/50 p-2 flex flex-col justify-between shadow-2xl"
            >
              <div className="flex justify-between items-center">
                <span className="font-mono text-[8px] text-cyan-300 font-bold">P.4 실적 차트</span>
                <CheckCircle2 className="w-3 h-3 text-cyan-400" />
              </div>
              <div className="space-y-1">
                <div className="h-1 bg-white/20 rounded w-full" />
                <div className="h-1 bg-white/10 rounded w-2/3" />
              </div>
              <span className="text-[7.5px] font-mono text-slate-400 text-center">300 DPI VECTOR</span>
            </motion.div>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>시계방향 90°/180°/270° 개별 및 일괄 회전 보정</span>
            <span className="text-cyan-400 font-bold">HORIZON ALIGNED</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">회전 각도</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">{rotation}° CW</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">종횡비</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">A4 LANDSCAPE</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">화질 손실</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">METADATA ROTATE</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] OrganizePdfTocReindexViewer
 * - 텍스트: 재배열된 순서 기반 목차 및 북마크 자동 오프셋 재계산.
 * - 시각화: 페이지 순서 변경에 따른 목차 하이퍼링크 1:1 자동 리인덱싱
 */
export const OrganizePdfTocReindexViewer: React.FC = () => {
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
          <Bookmark className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            TOC RE-INDEXING CORE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          AUTO-SYNCED TO NEW SEQUENCE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Bookmark className="w-3.5 h-3.5 text-rose-400" />
              목차 북마크 링크 오프셋 자동 갱신
            </span>
            <span className="font-mono text-[10px] text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/30">
              RE-INDEXED
            </span>
          </div>

          <div className="space-y-1.5 py-1">
            <div className="flex items-center justify-between p-2 rounded-xl bg-white/5 border border-white/10">
              <span className="text-xs text-white">01. 표지 및 참석자 명단</span>
              <span className="font-mono text-[10px] font-bold text-emerald-400">P.1 (정상 확정)</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-xl bg-white/5 border border-white/10">
              <span className="text-xs text-white">02. 전차 회의록 승인 건</span>
              <span className="font-mono text-[10px] font-bold text-emerald-400">P.2 (정상 확정)</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-xl bg-white/5 border border-white/10">
              <span className="text-xs text-white">03. 회의 안건 총괄 요약</span>
              <span className="font-mono text-[10px] font-bold text-emerald-400">P.3 (정상 확정)</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>순서 변경 후에도 문서 내 링크와 목차 유지</span>
            <span className="text-rose-400 font-bold">ALL LINKS ALIVE</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">목차 정합성</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">INDEX SYNCED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-rose-300">오프셋 오차</div>
          <div className="text-xs font-black font-mono text-rose-400 mt-0.5">±0 DRIFT</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">표준 호환성</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">PDF/A PASS</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] OrganizePdfInstantExportViewer
 * - 텍스트: 정순 재배열 완결 단일 A4 PDF 즉시 사출.
 * - 시각화: 정제본_회의록_정순정렬_8Pages.pdf 원클릭 다운로드
 */
export const OrganizePdfInstantExportViewer: React.FC = () => {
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
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            REORGANIZATION COMPLETE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          READY FOR DOWNLOAD
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-9 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex flex-col items-center justify-center shadow-inner">
                <FileText className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <span className="text-sm font-bold text-white tracking-tight">정제본_회의록_정순정렬_8Pages.pdf</span>
                <div className="text-[10px] font-mono text-emerald-300">8 Pages · 5.60 MB · Sequential 1 to 8</div>
              </div>
            </div>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30 font-bold">
              VALID PDF
            </span>
          </div>

          <div className="space-y-1.5 py-1">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                정순 페이지 재배열 완결
              </span>
              <span className="font-mono font-bold text-emerald-400">P.1 ~ P.8 정합</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <RotateCw className="w-3.5 h-3.5 text-cyan-400" />
                가로 도표 90° 회전 수평 보정
              </span>
              <span className="font-mono font-bold text-cyan-400">ALIGNED</span>
            </div>
          </div>

          <div className="pt-2">
            <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs tracking-wider shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer">
              <Download className="w-4 h-4" />
              재배열 PDF 원클릭 다운로드
            </button>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">처리 속도</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">HTTPS · ~1H</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">보관 정책</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">~1시간 후 삭제</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">바인딩 무결성</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">PRESERVED</div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 🧱 ALIAS EXPORTS FOR RUNTIME RESILIENCE
// ============================================================================
export const OrganizePdfExportViewer = OrganizePdfInstantExportViewer;
export const OrganizePdfMountViewer = OrganizePdfDocumentMountViewer;
export const OrganizePdfSortViewer = OrganizePdfInteractiveSortViewer;
export const OrganizePdfRotateViewer = OrganizePdfPageRotateViewer;
export const OrganizePdfTocViewer = OrganizePdfTocReindexViewer;
