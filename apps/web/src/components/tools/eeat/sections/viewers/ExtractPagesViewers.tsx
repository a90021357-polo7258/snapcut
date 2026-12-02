// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/ExtractPagesViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR extract-pages
// Injected by: Antigravity Universal PDF Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Layers, 
  CheckCircle2, 
  Download, 
  Check, 
  Sparkles, 
  Cpu, 
  Bookmark, 
  ShieldCheck,
  MousePointerClick
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] ExtractPagesDocumentMountViewer
 * - 텍스트: 원본 문서 인메모리 파싱 & 전체 페이지 그리드 브라우징.
 * - 시각화: 60페이지 기술사양서(22.5 MB) 0.06s 로컬 보안 격리 언팩 & 페이지 그리드 스캔
 */
export const ExtractPagesDocumentMountViewer: React.FC = () => {
  const samplePages = Array.from({ length: 8 }, (_, i) => ({
    page: (i + 1) * 7,
    title: i === 0 ? '표지/사양' : i === 1 ? '회로 블록도' : i === 2 ? '결선도' : `기술 규격 P.${(i + 1) * 7}`,
    badge: i % 2 === 0 ? 'DIAGRAM' : 'SPECS',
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
          <Layers className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PAGE EXTRACTOR ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          60 PAGES DETECTED · 22.5 MB
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              2026_신제품_기술사양서_60Pages.pdf
            </span>
            <span className="font-mono text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/30">
              VECTOR INDEXED
            </span>
          </div>

          {/* 8장 대표 그리드 */}
          <div className="grid grid-cols-4 gap-2 py-1">
            {samplePages.map((item, idx) => (
              <motion.div
                key={item.page}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.03 * idx, duration: 0.2 }}
                className="p-1.5 rounded-lg border border-white/10 bg-white/5 flex flex-col items-center justify-between h-[64px]"
              >
                <div className="w-full flex items-center justify-between">
                  <span className="font-mono text-[8px] font-bold text-slate-400">P.{item.page}</span>
                  <span className="font-mono text-[7px] px-1 rounded bg-white/10 text-blue-300 font-semibold">{item.badge}</span>
                </div>
                <div className="w-full space-y-0.5 px-0.5">
                  <div className="h-1 rounded bg-white/20 w-4/5" />
                  <div className="h-1 rounded bg-white/10 w-full" />
                  <div className="h-1 rounded bg-white/15 w-2/3" />
                </div>
                <span className="text-[8px] text-slate-300 truncate w-full text-center">{item.title}</span>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>PDF 페이지 구조 분석 및 로드 완료</span>
            <span className="text-blue-400 font-bold">READY TO EXTRACT</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">총 페이지 수</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">60 PAGES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">인덱싱 속도</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">HTTPS · ~1H</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">보관 정책</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">HTTPS · ~1시간 후 삭제</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] ExtractPagesInteractivePickerViewer
 * - 텍스트: 인터랙티브 다중 페이지 선택 & 체크마크 락온.
 * - 시각화: [p.3], [p.7], [p.14], [p.28] 핵심 4개 페이지 선택 토글 및 실시간 락온
 */
export const ExtractPagesInteractivePickerViewer: React.FC = () => {
  const [selectedPages, setSelectedPages] = useState<number[]>([3, 7, 14, 28]);

  const candidatePages = [
    { page: 3, title: '제품 외형 및 치수도', size: '0.4 MB', tag: 'OUTLINE' },
    { page: 7, title: '메인보드 회로 블록도', size: '0.6 MB', tag: 'CIRCUIT' },
    { page: 14, title: 'I/O 포트 핀 결선도', size: '0.3 MB', tag: 'PINOUT' },
    { page: 28, title: 'KC/CE 안전 공인인증서', size: '0.5 MB', tag: 'CERTIFICATE' },
  ];

  const togglePage = (page: number) => {
    setSelectedPages(prev => 
      prev.includes(page) ? prev.filter(p => p !== page) : [...prev, page]
    );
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
          <MousePointerClick className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PAGE TARGET SELECTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          {selectedPages.length} PAGES SELECTED (1.8 MB)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <MousePointerClick className="w-3.5 h-3.5 text-amber-400" />
              추출할 페이지 클릭 토글
            </span>
            <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              INTERACTIVE SELECTION
            </span>
          </div>

          {/* 타겟 페이지 리스트 */}
          <div className="space-y-1.5 py-1">
            {candidatePages.map((item) => {
              const isSelected = selectedPages.includes(item.page);
              return (
                <div
                  key={item.page}
                  onClick={() => togglePage(item.page)}
                  className={`flex items-center justify-between p-2 rounded-xl border cursor-pointer transition-all ${
                    isSelected 
                      ? 'border-amber-500/50 bg-amber-500/15 shadow-md' 
                      : 'border-white/10 bg-white/5 opacity-60 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center border font-mono text-[10px] font-bold ${
                      isSelected ? 'bg-amber-400 text-black border-amber-400' : 'bg-white/10 text-slate-400 border-white/20'
                    }`}>
                      {isSelected ? <Check className="w-3.5 h-3.5" /> : `P.${item.page}`}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">{item.title}</div>
                      <span className="text-[9px] font-mono text-slate-400">P.{item.page} · {item.size} · {item.tag}</span>
                    </div>
                  </div>

                  <span className={`font-mono text-[9px] font-bold px-2 py-0.5 rounded ${
                    isSelected ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-white/5 text-slate-500'
                  }`}>
                    {isSelected ? 'LOCKED' : 'EXCLUDED'}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>선택된 페이지만 새 독립 문서로 안전 추출</span>
            <span className="text-amber-400 font-bold">READY TO ISOLATE</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">선택 페이지</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">{selectedPages.length} / 60</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">추출 예상 용량</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">1.80 MB</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">용량 절감율</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">-92.0% SLIM</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] ExtractPagesStreamIsolateViewer
 * - 텍스트: 선택된 페이지 독립 바이너리 스트림 분리 & 고화질 300 DPI 벡터 프리뷰.
 * - 시각화: 4개 선택 페이지 3D 부유 카드 배치 & 서체/벡터 다이어그램 300 DPI 락온
 */
export const ExtractPagesStreamIsolateViewer: React.FC = () => {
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
            300 DPI VECTOR STREAM ISOLATOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          4 SHEETS FLOATING IN MEMORY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Bookmark className="w-3.5 h-3.5 text-cyan-400" />
              A4 독립 시트 스트림 추출 프리뷰
            </span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
              300 DPI HIGH-RES
            </span>
          </div>

          {/* 4장 3D 페이퍼 갤러리 */}
          <div className="grid grid-cols-4 gap-2 py-1">
            {[
              { p: 3, label: '외형 치수도', accent: 'border-cyan-500/40' },
              { p: 7, label: '회로 블록도', accent: 'border-blue-500/40' },
              { p: 14, label: '핀 결선도', accent: 'border-amber-500/40' },
              { p: 28, label: '공인인증서', accent: 'border-emerald-500/40' },
            ].map((sheet, idx) => (
              <motion.div
                key={sheet.p}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * idx, duration: 0.3 }}
                className={`p-2 rounded-xl bg-slate-900 border ${sheet.accent} flex flex-col justify-between h-[85px] shadow-lg`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-mono text-[9px] font-bold text-cyan-300">P.{sheet.p}</span>
                  <CheckCircle2 className="w-3 h-3 text-cyan-400" />
                </div>
                <div className="space-y-1">
                  <div className="h-1 bg-white/20 rounded w-full" />
                  <div className="h-1 bg-white/10 rounded w-3/4" />
                </div>
                <span className="text-[8px] text-slate-300 truncate font-medium">{sheet.label}</span>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>서체 아웃라인 및 벡터 오브젝트 최대한 보존</span>
            <span className="text-cyan-400 font-bold">PDF/A VECTOR RETAINED</span>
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
          <div className="text-[9px] font-mono text-cyan-300">벡터 렌더링</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">VECTOR PRESERVED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">객체 무결성</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">PASS (0 ERR)</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] ExtractPagesFontDedupeViewer
 * - 텍스트: 잔여 불필요 페이지 객체 제거 & 폰트 서브셋 경량화.
 * - 시각화: 원본 22.5 MB ➔ 추출본 1.8 MB (-92.0% 절감) 폰트 가비지 컬렉션
 */
export const ExtractPagesFontDedupeViewer: React.FC = () => {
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
            FONT SUBSET & PURGE ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          -92.0% DIET (22.5 MB ➔ 1.8 MB)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-rose-400" />
              미사용 페이지 56장 바이너리 완전 소거
            </span>
            <span className="font-mono text-[10px] text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/30">
              PURGE COMPLETED
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 py-1">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-slate-400">원본 문서 (60p)</span>
                <div className="text-sm font-black font-mono text-slate-300 mt-1">22.50 MB</div>
              </div>
              <div className="text-[10px] text-rose-400/80 font-mono mt-2">
                미사용 폰트 42종<br />고해상도 래스터 88개
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-rose-300">추출본 (4p)</span>
                  <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-rose-500/30 text-rose-300 font-mono">-92%</span>
                </div>
                <div className="text-sm font-black font-mono text-rose-400 mt-1">1.80 MB</div>
              </div>
              <div className="text-[10px] text-emerald-300 font-mono mt-2">
                필수 폰트 4종 서브셋<br />타겟 객체만 경량 보존
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>불필요한 타 페이지 잔여 메타데이터 정리</span>
            <span className="text-rose-400 font-bold">CLEAN STREAM OK</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">절감 용량</div>
          <div className="text-xs font-black font-mono text-rose-400 mt-0.5">-20.70 MB</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">서브셋 폰트</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">4 FONTS (100%)</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">클린업 무결성</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">0 GHOST BYTES</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] ExtractPagesInstantExportViewer
 * - 텍스트: 추출된 맞춤형 새 PDF 사출 & 원클릭 다운로드.
 * - 시각화: 발췌_기술사양서_핵심요약.pdf (4p, 1.8MB) 즉시 사출
 */
export const ExtractPagesInstantExportViewer: React.FC = () => {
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
            EXTRACTION COMPLETE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          READY FOR IMMEDIATE EXPORT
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
                <span className="text-sm font-bold text-white tracking-tight">발췌_기술사양서_핵심요약.pdf</span>
                <div className="text-[10px] font-mono text-emerald-300">4 Pages · 1.80 MB · P.3, 7, 14, 28</div>
              </div>
            </div>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30 font-bold">
              HTTPS · 1H DELETE
            </span>
          </div>

          <div className="space-y-1.5 py-1">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                표준 PDF/A 벡터 사양 호환
              </span>
              <span className="font-mono font-bold text-emerald-400">VERIFIED</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                서체 폰트 서브세팅 완료
              </span>
              <span className="font-mono font-bold text-cyan-400">4 FONTS RETAINED</span>
            </div>
          </div>

          <div className="pt-2">
            <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs tracking-wider shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer">
              <Download className="w-4 h-4" />
              발췌 PDF 원클릭 다운로드
            </button>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">추출 소요</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">HTTPS · ~1H</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">보관 정책</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">~1시간 후 삭제</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">페이지 정합성</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">4/4 MATCH</div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 🧱 ALIAS EXPORTS FOR RUNTIME RESILIENCE
// ============================================================================
export const ExtractPagesExportViewer = ExtractPagesInstantExportViewer;
export const ExtractPagesMountViewer = ExtractPagesDocumentMountViewer;
export const ExtractPagesPickerViewer = ExtractPagesInteractivePickerViewer;
export const ExtractPagesStreamViewer = ExtractPagesStreamIsolateViewer;
export const ExtractPagesDedupeViewer = ExtractPagesFontDedupeViewer;
