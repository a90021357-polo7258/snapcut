// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/MergePdfViewers.tsx]
// ⚠️ FROZEN LAYOUT BLOCK: VISUAL DEMO FOR merge-pdf
// Injected by: Antigravity Universal PDF Precision Engine
// ============================================================================
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Layers, 
  FileText, 
  ArrowDownUp, 
  Bookmark, 
  CheckCircle2, 
  Download, 
  ShieldCheck, 
  Cpu, 
  Sparkles, 
  GripVertical,
  Plus
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] MergePdfMultiMountViewer
 * - 텍스트: 다중 독립 PDF 파일 로컬 보안 격리 샌드박스 즉각 마운트.
 * - 시각화: 3개 독립 PDF(재무보고서, 사업계획서, 감사의견서) 0.04s 인메모리 언팩 & 총 24p 8.1MB 파싱
 */
export const MergePdfMultiMountViewer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 150);
    return () => clearTimeout(timer);
  }, []);

  const files = [
    { name: '2026_재무보고서.pdf', pages: 12, size: '4.2 MB', color: 'from-blue-500/20 to-indigo-500/10', border: 'border-blue-500/40', badge: 'FINANCE' },
    { name: '사업계획서_최종.pdf', pages: 8, size: '2.8 MB', color: 'from-amber-500/20 to-orange-500/10', border: 'border-amber-500/40', badge: 'BIZ PLAN' },
    { name: '감사의견서_날인본.pdf', pages: 4, size: '1.1 MB', color: 'from-emerald-500/20 to-teal-500/10', border: 'border-emerald-500/40', badge: 'AUDIT' },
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
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PDF MULTI-STACK DETECTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          예시: 3 FILES · 24 PAGES
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-bold text-white tracking-wide">다중 PDF 작업 대기열 등록</span>
            </div>
            <span className="font-mono text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/30 font-bold">
              2~20 FILES
            </span>
          </div>

          <div className="space-y-2 py-1">
            {files.map((file, idx) => (
              <motion.div
                key={file.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * idx, duration: 0.3 }}
                onClick={() => setActiveTab(idx)}
                className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer transition-all ${
                  activeTab === idx 
                    ? `${file.border} bg-white/10 shadow-lg scale-[1.01]` 
                    : 'border-white/10 bg-white/5 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-8 rounded bg-gradient-to-br from-white/10 to-white/5 border border-white/20 flex flex-col items-center justify-center shadow-inner">
                    <FileText className="w-3.5 h-3.5 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white tracking-tight flex items-center gap-1.5">
                      {file.name}
                      <span className="font-mono text-[9px] px-1.5 py-0.2 rounded bg-white/10 text-blue-300 font-semibold">
                        {file.badge}
                      </span>
                    </div>
                    <div className="text-[10px] font-mono text-slate-400">
                      {file.pages} Pages · {file.size}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="font-mono text-[10px] text-emerald-400 font-bold">PARSED</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>BROWSER pdf-lib · SERVER FALLBACK</span>
            <span className="text-blue-400 font-bold">READY TO MERGE</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">예시 페이지</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">24 PAGES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">지원 개수</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">2~20 FILES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">처리 경로</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">HYBRID MODE</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] MergePdfSequenceSortViewer
 * - 텍스트: 인터랙티브 문서 순서 드래그 앤 드롭 정렬.
 * - 시각화: [문서 1] ➔ [문서 2] ➔ [문서 3] 실시간 순서 스왑 및 순차 바인딩 큐 시각화
 */
export const MergePdfSequenceSortViewer: React.FC = () => {
  const [docOrder, setDocOrder] = useState<number[]>([0, 1, 2]);

  const docs = [
    { title: '01. 재무보고서 (1~12p)', color: 'border-blue-500/40 bg-blue-500/10 text-blue-300' },
    { title: '02. 사업계획서 (13~20p)', color: 'border-amber-500/40 bg-amber-500/10 text-amber-300' },
    { title: '03. 감사의견서 (21~24p)', color: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300' },
  ];

  const handleSwap = () => {
    setDocOrder(prev => [prev[1], prev[0], prev[2]]);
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
            BINDING SEQUENCE CONTROLLER
          </span>
        </div>
        <button
          onClick={handleSwap}
          className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide transition-colors cursor-pointer flex items-center gap-1 shadow-lg"
        >
          <ArrowDownUp className="w-3 h-3" />
          순서 스왑 테스트
        </button>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <GripVertical className="w-3.5 h-3.5 text-amber-400" />
              문서 병합 순서 드래그 큐
            </span>
            <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              LINEAR BINDING
            </span>
          </div>

          {/* 3D 스택 시퀀스 뷰 */}
          <div className="space-y-2 py-1">
            {docOrder.map((idx, pos) => {
              const doc = docs[idx];
              return (
                <motion.div
                  key={doc.title}
                  layout
                  transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                  className={`flex items-center justify-between p-2.5 rounded-xl border ${doc.color} shadow-md`}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-black w-5 h-5 rounded-full bg-white/10 flex items-center justify-center text-white border border-white/20">
                      {pos + 1}
                    </span>
                    <span className="text-xs font-bold text-white">{doc.title}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-slate-300">
                      {pos === 0 ? 'START: P.1' : pos === 1 ? 'OFFSET: +12P' : 'OFFSET: +20P'}
                    </span>
                    <GripVertical className="w-3.5 h-3.5 text-slate-400 cursor-grab" />
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>순서 변경 시 목차 페이지 번호 자동 재계산</span>
            <span className="text-amber-400 font-bold">OFFSET 동기화 완료</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">순서 검증</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">3/3 VALID</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-amber-300">바인딩 모드</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">STRICT FIFO</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">정렬 상태</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">ORDER READY</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] MergePdfTocConsolidateViewer
 * - 텍스트: 지정한 파일 순서대로 페이지 이어 붙이기(예시)
 * - 시각화: 병합된 문서 섹션 순서 예시 카드
 */
export const MergePdfTocConsolidateViewer: React.FC = () => {
  const [selectedToc, setSelectedToc] = useState<number>(0);

  const tocList = [
    { title: '제1장. 2026 회계연도 재무현황', page: 'p. 1', doc: '재무보고서', indent: 0 },
    { title: '1.1 요약 대차대조표 및 손익계산서', page: 'p. 4', doc: '재무보고서', indent: 1 },
    { title: '제2장. 차세대 미디어 테크 사업전략', page: 'p. 13', doc: '사업계획서', indent: 0 },
    { title: '2.1 서비스 운영 및 자동화 파이프라인', page: 'p. 16', doc: '사업계획서', indent: 1 },
    { title: '제3장. 독립 감사인의 감사의견서', page: 'p. 21', doc: '감사의견서', indent: 0 },
  ];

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
          <Bookmark className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            TOC BOOKMARK CONSOLIDATOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          HIERARCHICAL OUTLINE PRESERVED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Bookmark className="w-3.5 h-3.5 text-cyan-400" />
              통합 문서 북마크 아웃라인 트리
            </span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
              5 ENTRIES LINKED
            </span>
          </div>

          {/* 목차 리스트 */}
          <div className="space-y-1.5 py-1 overflow-y-auto max-h-[125px] pr-1">
            {tocList.map((item, idx) => (
              <div
                key={item.title}
                onClick={() => setSelectedToc(idx)}
                className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-all ${
                  selectedToc === idx 
                    ? 'bg-cyan-500/20 border border-cyan-500/40' 
                    : 'bg-white/5 border border-white/10 hover:bg-white/10'
                } ${item.indent === 1 ? 'ml-4' : ''}`}
              >
                <div className="flex items-center gap-2">
                  <span className={`w-1.5 h-1.5 rounded-full ${item.indent === 1 ? 'bg-cyan-300' : 'bg-blue-400'}`} />
                  <span className="text-xs text-white font-medium truncate max-w-[240px]">
                    {item.title}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-cyan-300 font-bold">{item.page}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>지정한 파일 순서대로 페이지 이어 붙이기 (예시)</span>
            <span className="text-cyan-400 font-bold">PAGE ORDER KEPT</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">예시 항목</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">5 SECTIONS</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-cyan-300">페이지 구성</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">SEQUENTIAL</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">최대 파일 수</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">UP TO 20 PDF</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] MergePdfCrossrefRebuildViewer
 * - 텍스트: 브라우저 pdf-lib 우선 처리 및 실패 시 서버 qpdf 폴백
 * - 시각화: 2단계 하이브리드 병합 처리 경로 카드
 */
export const MergePdfCrossrefRebuildViewer: React.FC = () => {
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
          <Cpu className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            HYBRID MERGE PIPELINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          PDF-LIB + QPDF FALLBACK
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-rose-400" />
              브라우저 우선 · 실패 시 서버 폴백
            </span>
            <span className="font-mono text-[10px] text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/30">
              DUAL ENGINE
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 py-1">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-slate-400">1차: 브라우저 처리</span>
                <div className="text-sm font-black font-mono text-slate-300 mt-1">pdf-lib</div>
              </div>
              <div className="text-[10px] text-rose-400/80 font-mono mt-2">
                일반 PDF 즉시 결합<br />브라우저 안에서 먼저 시도
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-rose-300">2차: 서버 폴백</span>
                  <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-rose-500/30 text-rose-300 font-mono">HTTPS</span>
                </div>
                <div className="text-sm font-black font-mono text-rose-400 mt-1">qpdf</div>
              </div>
              <div className="text-[10px] text-emerald-300 font-mono mt-2">
                실패 시 서버 병합 전환<br />약 1시간 후 자동 삭제
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>최소 2개 ~ 최대 20개 PDF 동시 병합</span>
            <span className="text-rose-400 font-bold">AUTO FALLBACK</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">1차 엔진</div>
          <div className="text-xs font-black font-mono text-rose-400 mt-0.5">BROWSER pdf-lib</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">폴백 엔진</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">SERVER qpdf</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">서버 보관</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">~1H AUTO DELETE</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] MergePdfInstantExportViewer
 * - 텍스트: 통합 단일 A4 PDF 바인딩 사출.
 * - 시각화: 24페이지 단일 PDF 즉각 생성 및 원클릭 사출
 */
export const MergePdfInstantExportViewer: React.FC = () => {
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
            MERGE PIPELINE COMPLETE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          READY FOR INSTANT DOWNLOAD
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
                <span className="text-sm font-bold text-white tracking-tight">통합_경영보고서_2026.pdf</span>
                <div className="text-[10px] font-mono text-emerald-300">예시: 24 Pages · 5.30 MB · PDF</div>
              </div>
            </div>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30 font-bold">
              MERGED PDF
            </span>
          </div>

          <div className="space-y-1.5 py-1">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                브라우저 우선 · 실패 시 서버 폴백
              </span>
              <span className="font-mono font-bold text-emerald-400">HYBRID</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Bookmark className="w-3.5 h-3.5 text-cyan-400" />
                단일 PDF 파일 병합 출력
              </span>
              <span className="font-mono font-bold text-cyan-400">2~20 PDF</span>
            </div>
          </div>

          <div className="pt-2">
            <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs tracking-wider shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer">
              <Download className="w-4 h-4" />
              통합 PDF 원클릭 다운로드
            </button>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">최대 파일</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">20 FILES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">서버 보관</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">1시간 후 삭제</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">출력 형식</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">STANDARD PDF</div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 🧱 ALIAS EXPORTS FOR RUNTIME RESILIENCE
// ============================================================================
export const MergePdfExportViewer = MergePdfInstantExportViewer;
export const MergePdfMountViewer = MergePdfMultiMountViewer;
export const MergePdfSortViewer = MergePdfSequenceSortViewer;
export const MergePdfTocViewer = MergePdfTocConsolidateViewer;
export const MergePdfRebuildViewer = MergePdfCrossrefRebuildViewer;
