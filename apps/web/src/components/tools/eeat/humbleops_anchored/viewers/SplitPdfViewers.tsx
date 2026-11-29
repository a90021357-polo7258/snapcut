// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/SplitPdfViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR split-pdf
// Injected by: Antigravity Universal PDF Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Scissors, 
  FileText, 
  Layers, 
  CheckCircle2, 
  Download, 
  Sparkles, 
  Eye, 
  Filter,
  Grid,
  FileCheck2,
  Package
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] SplitPdfDocumentInspectViewer
 * - 텍스트: 대용량 단일 PDF 다중 페이지 그리드 스캔.
 * - 시각화: 50페이지 종합감사보고서(18.4MB) 0.05s 메모리 인덱싱 및 썸네일 그리드 뷰어
 */
export const SplitPdfDocumentInspectViewer: React.FC = () => {
  const [selectedGrid, setSelectedGrid] = useState<number>(0);

  const samplePages = Array.from({ length: 8 }, (_, i) => ({
    page: i + 1,
    title: i === 0 ? '표지' : i === 1 ? '목차' : i === 2 ? '총괄 요약' : `감사 보고 P.${i + 1}`,
    badge: i === 0 ? 'COVER' : i < 3 ? 'INDEX' : 'BODY',
  }));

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
          <Grid className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PAGE MATRIX SCANNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          50 PAGES DETECTED · 18.4 MB
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              2026_종합감사보고서_50Pages.pdf
            </span>
            <span className="font-mono text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/30">
              A4 VECTOR GRID
            </span>
          </div>

          {/* 8장 대표 썸네일 그리드 */}
          <div className="grid grid-cols-4 gap-2 py-1">
            {samplePages.map((item, idx) => (
              <motion.div
                key={item.page}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.04 * idx, duration: 0.2 }}
                onClick={() => setSelectedGrid(idx)}
                className={`p-1.5 rounded-lg border cursor-pointer transition-all flex flex-col items-center justify-between h-[64px] ${
                  selectedGrid === idx 
                    ? 'border-blue-400 bg-blue-500/20 shadow-md scale-[1.04]' 
                    : 'border-white/10 bg-white/5 hover:bg-white/10'
                }`}
              >
                <div className="w-full flex items-center justify-between">
                  <span className="font-mono text-[8px] font-bold text-slate-400">P.{item.page}</span>
                  <span className="font-mono text-[7px] px-1 rounded bg-white/10 text-blue-300 font-semibold">{item.badge}</span>
                </div>
                <div className="w-full space-y-0.5 px-0.5">
                  <div className="h-1 rounded bg-white/20 w-3/4" />
                  <div className="h-1 rounded bg-white/10 w-full" />
                  <div className="h-1 rounded bg-white/15 w-1/2" />
                </div>
                <span className="text-[8px] text-slate-300 truncate w-full text-center">{item.title}</span>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>50개 페이지 썸네일 빠르게 렌더링</span>
            <span className="text-blue-400 font-bold">GRID SYNC OK</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">총 페이지 수</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">50 PAGES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">인덱싱 속도</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">HTTPS · ~1H</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">렌더링 엔진</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">PDF.js NATIVE</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] SplitPdfRangeSelectorViewer
 * - 텍스트: 가위 절취선(Scissor Cut) 범위 지정 & 스마트 프리셋.
 * - 시각화: [1-10p 재무], [11-25p 사업], [26-50p 감사] 시각적 절취선 분할
 */
export const SplitPdfRangeSelectorViewer: React.FC = () => {
  const [activePreset, setActivePreset] = useState<string>('range');

  const splitRanges = [
    { name: '파트 1 (재무 결산)', range: '1 ~ 10p', pages: '10p', color: 'border-blue-500/40 bg-blue-500/10 text-blue-300' },
    { name: '파트 2 (사업 현황)', range: '11 ~ 25p', pages: '15p', color: 'border-amber-500/40 bg-amber-500/10 text-amber-300' },
    { name: '파트 3 (감사 전문)', range: '26 ~ 50p', pages: '25p', color: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300' },
  ];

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
          <Scissors className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SCISSOR RANGE CUTTER
          </span>
        </div>
        <div className="flex items-center gap-1">
          {['range', 'evenodd', 'single'].map(mode => (
            <button
              key={mode}
              onClick={() => setActivePreset(mode)}
              className={`px-2 py-0.8 rounded-full font-mono text-[9px] font-black border transition-colors cursor-pointer ${
                activePreset === mode 
                  ? 'bg-amber-500/30 text-amber-300 border-amber-500/50' 
                  : 'bg-black/60 text-slate-400 border-white/10 hover:bg-white/10'
              }`}
            >
              {mode === 'range' ? '범위 분할' : mode === 'evenodd' ? '홀/짝 분리' : '1p씩 낱장'}
            </button>
          ))}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Scissors className="w-3.5 h-3.5 text-amber-400" />
              절취선 기준 3개 독립 PDF 슬라이스
            </span>
            <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              3 PARTITIONS
            </span>
          </div>

          {/* 슬라이스 카드 리스트 */}
          <div className="space-y-2 py-1">
            {splitRanges.map((part, idx) => (
              <motion.div
                key={part.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * idx, duration: 0.25 }}
                className={`flex items-center justify-between p-2.5 rounded-xl border ${part.color}`}
              >
                <div className="flex items-center gap-2">
                  <Scissors className="w-3.5 h-3.5 text-amber-400" />
                  <div>
                    <div className="text-xs font-bold text-white">{part.name}</div>
                    <div className="text-[10px] font-mono text-slate-300">{part.range}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-white/10 text-white">
                    {part.pages}
                  </span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>절취선 사이 텍스트·벡터 요소 유지</span>
            <span className="text-amber-400 font-bold">CONTENT PRESERVED</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">분할 결과물</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">3 FILES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-amber-300">분할 정밀도</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">RANGE VERIFIED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">누락 페이지</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">0 PAGES (PASS)</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] SplitPdfPageExtractViewer
 * - 텍스트: 타겟 페이지 락온 & 실시간 고해상도 A4 프리뷰.
 * - 시각화: 특정 핵심 페이지(P.12 재무제표 결산표) 300 DPI 벡터 프리뷰 & 선택 추출
 */
export const SplitPdfPageExtractViewer: React.FC = () => {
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
          <Eye className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            TARGET PAGE INSPECTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          PAGE 12 SELECTED · 300 DPI PREVIEW
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-cyan-400" />
              타겟 페이지 실시간 선명한 벡터 확대
            </span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
              TARGET LOCKON
            </span>
          </div>

          {/* 중앙 가상 A4 문서 렌더링 카드 */}
          <div className="flex-1 my-1 p-3 rounded-xl bg-slate-900/90 border border-white/15 flex flex-col justify-between shadow-inner">
            <div className="flex items-center justify-between border-b border-white/10 pb-1">
              <div className="text-[11px] font-bold text-white">제12면: 2026 손익계산서 요약 (단위: 억원)</div>
              <span className="font-mono text-[9px] text-cyan-300">P.12 / 50</span>
            </div>

            <div className="space-y-1.5 py-1 text-[10px] font-mono">
              <div className="flex justify-between text-slate-300 border-b border-white/5 pb-0.5">
                <span>매출액 (Gross Revenue)</span>
                <span className="text-cyan-400 font-bold">1,482.5 억</span>
              </div>
              <div className="flex justify-between text-slate-300 border-b border-white/5 pb-0.5">
                <span>영업이익 (Operating Income)</span>
                <span className="text-emerald-400 font-bold">428.1 억</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>당기순이익 (Net Profit)</span>
                <span className="text-blue-400 font-bold">352.8 억</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[9px] font-mono text-slate-400">
              <span>서체 벡터 아웃라인 최대한 보존</span>
              <span className="text-emerald-400 font-bold">EXTRACT READY</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>선택된 페이지만 별도 단일 PDF로 추출 가능</span>
            <span className="text-cyan-400 font-bold">1-CLICK EXCERPT</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">추출 해상도</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">300 DPI</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-cyan-300">벡터 폰트</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">EMBEDDED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">프리뷰 지연</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">0.01s REALTIME</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] SplitPdfLosslessSliceViewer
 * - 텍스트: 무손실 스트림 슬라이싱 & 폰트 서브세팅.
 * - 시각화: 원본 18.4MB ➔ 섹션별 3.2MB, 5.1MB, 6.8MB 무손실 경량 분할
 */
export const SplitPdfLosslessSliceViewer: React.FC = () => {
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
          <Layers className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PDF STREAM SLICER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          FONT SUBSET ISOLATION
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-rose-400" />
              독립 객체 트리 분리 및 슬라이싱
            </span>
            <span className="font-mono text-[10px] text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/30">
              STRUCTURE CHECKED
            </span>
          </div>

          <div className="space-y-2 py-1">
            <div className="flex items-center justify-between p-2 rounded-xl bg-white/5 border border-white/10">
              <div>
                <span className="text-xs font-bold text-white">파트 1 (1~10p)</span>
                <div className="text-[10px] font-mono text-slate-400">폰트 4종 서브셋 · XREF 240 OBJ</div>
              </div>
              <span className="font-mono text-xs font-bold text-blue-400">3.2 MB</span>
            </div>

            <div className="flex items-center justify-between p-2 rounded-xl bg-white/5 border border-white/10">
              <div>
                <span className="text-xs font-bold text-white">파트 2 (11~25p)</span>
                <div className="text-[10px] font-mono text-slate-400">폰트 6종 서브셋 · XREF 410 OBJ</div>
              </div>
              <span className="font-mono text-xs font-bold text-amber-400">5.1 MB</span>
            </div>

            <div className="flex items-center justify-between p-2 rounded-xl bg-white/5 border border-white/10">
              <div>
                <span className="text-xs font-bold text-white">파트 3 (26~50p)</span>
                <div className="text-[10px] font-mono text-slate-400">폰트 8종 서브셋 · XREF 620 OBJ</div>
              </div>
              <span className="font-mono text-xs font-bold text-emerald-400">6.8 MB</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>불필요한 타 페이지 잔여 리소스 정리</span>
            <span className="text-rose-400 font-bold">CLEAN BINARY SLICE</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">슬라이스 속도</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">HTTPS · ~1H</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-rose-300">용량 다이어트</div>
          <div className="text-xs font-black font-mono text-rose-400 mt-0.5">-3.3 MB (합산)</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">구조 무결성</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">CHECK PASSED</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] SplitPdfInstantExportViewer
 * - 텍스트: 분할된 독립 PDF 개별 다운로드 및 ZIP 일괄 사출.
 * - 시각화: 분할된 3종 파일 카드 및 [ZIP 일괄 다운로드] 사출 버튼
 */
export const SplitPdfInstantExportViewer: React.FC = () => {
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
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SPLIT PIPELINE COMPLETE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          3 FILES READY · HTTPS
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-9 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex flex-col items-center justify-center shadow-inner">
                <Package className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <span className="text-sm font-bold text-white tracking-tight">분할_보고서_패키지.zip</span>
                <div className="text-[10px] font-mono text-emerald-300">3 Individual PDFs · 15.1 MB Total</div>
              </div>
            </div>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30 font-bold">
              READY
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 py-1">
            <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-center">
              <div className="text-[9px] font-mono text-slate-400">파트 1 (1~10p)</div>
              <div className="text-[10px] font-mono font-bold text-white mt-0.5">3.2 MB</div>
            </div>
            <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-center">
              <div className="text-[9px] font-mono text-slate-400">파트 2 (11~25p)</div>
              <div className="text-[10px] font-mono font-bold text-white mt-0.5">5.1 MB</div>
            </div>
            <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-center">
              <div className="text-[9px] font-mono text-slate-400">파트 3 (26~50p)</div>
              <div className="text-[10px] font-mono font-bold text-white mt-0.5">6.8 MB</div>
            </div>
          </div>

          <div className="pt-2">
            <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs tracking-wider shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer">
              <Download className="w-4 h-4" />
              분할된 3개 PDF (ZIP 일괄 다운로드)
            </button>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">다운로드 모드</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">ZIP & INDIVIDUAL</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">보관 정책</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">~1시간 후 삭제</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">생성 소요</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">0.12s COMPLETE</div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 🧱 ALIAS EXPORTS FOR RUNTIME RESILIENCE
// ============================================================================
export const SplitPdfExportViewer = SplitPdfInstantExportViewer;
export const SplitPdfInspectViewer = SplitPdfDocumentInspectViewer;
export const SplitPdfRangeViewer = SplitPdfRangeSelectorViewer;
export const SplitPdfExtractViewer = SplitPdfPageExtractViewer;
export const SplitPdfSliceViewer = SplitPdfLosslessSliceViewer;
