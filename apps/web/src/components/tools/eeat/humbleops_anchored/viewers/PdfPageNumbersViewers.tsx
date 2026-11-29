// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/PdfPageNumbersViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR pdf-page-numbers
// Injected by: Antigravity Universal PDF Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Hash, 
  FileText, 
  Layers, 
  CheckCircle2, 
  Download, 
  Sliders, 
  Sparkles, 
  AlignVerticalJustifyCenter,
  Printer
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] PdfPageNumbersInspectViewer
 * - 텍스트: 문서 페이지 레이아웃 스캔 & 여백(Margin) 여유도 계측.
 * - 시각화: 24페이지 사업제안서(9.2 MB) 0.04s 스캔 및 하단 20mm 세이프존 확보
 */
export const PdfPageNumbersInspectViewer: React.FC = () => {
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
          <Hash className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PAGE MARGIN & NUMERATOR SCANNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          24 PAGES · SAFE MARGIN: 20mm
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              2026_사업제안서_무번호_24Pages.pdf
            </span>
            <span className="font-mono text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/30">
              LAYOUT DETECTED
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 py-1">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-slate-400">문서 넘버링 상태</span>
                <div className="text-sm font-black font-mono text-rose-400 mt-1">NO NUMBERS</div>
              </div>
              <div className="text-[10px] text-slate-300 font-mono mt-2">
                페이지 번호 부재<br />총 24면 인덱싱 필요
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/30 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-blue-300">하단 여백 세이프존</span>
                <div className="text-sm font-black font-mono text-blue-400 mt-1">20.0 mm 확보</div>
              </div>
              <div className="text-[10px] text-emerald-300 font-mono mt-2">
                본문 겹침 충돌 0px<br />ISO 216 인쇄 규격
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>여백 자동 분석으로 본문 침범 없는 최적 넘버링 슬롯 계산</span>
            <span className="text-blue-400 font-bold">READY TO NUMBER</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">총 페이지 수</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">24 PAGES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">하단 여백</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">20.0 mm (SAFE)</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">본문 충돌율</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">0.00% COLLISION</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] PdfPageNumbersFormatPickerViewer
 * - 텍스트: 6대 번호 표기 포맷 & 위치 9방위 선택.
 * - 시각화: [ - 1 - ], [ Page 1 of 24 ], [ 1 / n ] 포맷 및 하단 중앙 배치 선택
 */
export const PdfPageNumbersFormatPickerViewer: React.FC = () => {
  const [format, setFormat] = useState<string>('hyphen');

  const presets = [
    { id: 'hyphen', label: '- 1 -', desc: '표준 공문서 하이픈' },
    { id: 'of', label: '1 / 24', desc: '전체 페이지 병기' },
    { id: 'page', label: 'Page 1 of 24', desc: '영문 공식 규격' },
    { id: 'bracket', label: '[ 01 ]', desc: '디지털 브래킷' },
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
          <Sliders className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            NUMBER FORMAT & PLACEMENT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          BOTTOM CENTER ALIGNED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-amber-400" />
              페이지 번호 서식 템플릿 선택
            </span>
            <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              6 STYLES AVAILABLE
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 py-1">
            {presets.map((item) => (
              <div
                key={item.id}
                onClick={() => setFormat(item.id)}
                className={`p-2.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                  format === item.id 
                    ? 'border-amber-400 bg-amber-500/20 shadow-md' 
                    : 'border-white/10 bg-white/5 hover:bg-white/10'
                }`}
              >
                <div>
                  <span className="text-xs font-bold font-mono text-white">{item.label}</span>
                  <div className="text-[9px] font-mono text-slate-400 mt-0.5">{item.desc}</div>
                </div>
                <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                  format === item.id ? 'border-amber-400 bg-amber-400' : 'border-white/20'
                }`}>
                  {format === item.id && <div className="w-1.5 h-1.5 rounded-full bg-black" />}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>하단 중앙 / 하단 우측 / 상단 중앙 자유 배치</span>
            <span className="text-amber-400 font-bold">PRESET APPLIED</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">선택 서식</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">
            {format === 'hyphen' ? '- 1 -' : format === 'of' ? '1 / 24' : format === 'page' ? 'Page 1' : '[ 01 ]'}
          </div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">정렬 위치</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">BOTTOM CENTER</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">시작 번호</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">START AT 1</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] PdfPageNumbersTypoRenderViewer
 * - 텍스트: 300 DPI 헬베티카/프리텐다드 벡터 폰트 각인 프리뷰.
 * - 시각화: 듀얼 스프레드 A4 시트 하단에 [- 01 -], [- 02 -] 정밀 배치 락온
 */
export const PdfPageNumbersTypoRenderViewer: React.FC = () => {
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
          <Printer className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            300 DPI VECTOR FONT EMBEDDER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          HELVETICA-BOLD EMBEDDED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Printer className="w-3.5 h-3.5 text-cyan-400" />
              A4 듀얼 스프레드 하단 넘버링 시각 증명
            </span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
              300 DPI VECTOR
            </span>
          </div>

          {/* 듀얼 스프레드 시트 */}
          <div className="grid grid-cols-2 gap-3 my-1">
            <div className="p-2.5 rounded-xl bg-slate-900 border border-cyan-500/40 flex flex-col justify-between h-[105px] shadow-lg">
              <div className="space-y-1 opacity-40">
                <div className="h-1 bg-white rounded w-full" />
                <div className="h-1 bg-white rounded w-4/5" />
                <div className="h-1 bg-white rounded w-2/3" />
              </div>
              <div className="text-center border-t border-cyan-500/30 pt-1">
                <span className="font-mono text-[10px] font-black text-cyan-300 bg-cyan-500/20 px-2 py-0.5 rounded border border-cyan-500/40">
                  - 01 -
                </span>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-900 border border-cyan-500/40 flex flex-col justify-between h-[105px] shadow-lg">
              <div className="space-y-1 opacity-40">
                <div className="h-1 bg-white rounded w-full" />
                <div className="h-1 bg-white rounded w-5/6" />
                <div className="h-1 bg-white rounded w-3/4" />
              </div>
              <div className="text-center border-t border-cyan-500/30 pt-1">
                <span className="font-mono text-[10px] font-black text-cyan-300 bg-cyan-500/20 px-2 py-0.5 rounded border border-cyan-500/40">
                  - 02 -
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>확대 시에도 깨짐 없는 순수 Type1 / TrueType 벡터 서체 각인</span>
            <span className="text-cyan-400 font-bold">CRYSTAL CLEAR</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">각인 서체</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">HELVETICA 300DPI</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-cyan-300">위치 정밀도</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">±0.1 pt PIXEL</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">인쇄 표준</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">A4 STRICT PASS</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] PdfPageNumbersLosslessOverlayViewer
 * - 텍스트: 기존 본문 손상 0% 순수 상위 어노테이션 레이어 병합.
 * - 시각화: 기존 페이지 스트림 100% 무손실 보존 + 페이지 번호 전용 컨텐츠 스트림 오버레이
 */
export const PdfPageNumbersLosslessOverlayViewer: React.FC = () => {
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
          <Sparkles className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            CONTENT STREAM MERGER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          ORIGINAL STREAM PRESERVED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-rose-400" />
              독립 스트림 어펜드 (Append-Only)
            </span>
            <span className="font-mono text-[10px] text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/30">
              NON-DESTRUCTIVE
            </span>
          </div>

          <div className="space-y-2 py-1">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-white">기존 본문 데이터 손실률</span>
                <div className="text-[10px] font-mono text-slate-400">기존 PDF 텍스트 및 서식을 직접 수정하지 않고 레이어 결합</div>
              </div>
              <span className="font-mono text-xs font-bold text-emerald-400">0.00% LOSS</span>
            </div>

            <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-white">용량 오버헤드</span>
                <div className="text-[10px] font-mono text-rose-300">24페이지 전역 번호 삽입 시 총 용량 증가 단 +12 KB</div>
              </div>
              <span className="font-mono text-xs font-bold text-rose-400">+12 KB ONLY</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>페이지 인덱스 번호 검색 및 클립보드 복사 지원</span>
            <span className="text-rose-400 font-bold">CLEAN COMPILATION</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">용량 오버헤드</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">+12 KB (0.1%)</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-rose-300">병합 속도</div>
          <div className="text-xs font-black font-mono text-rose-400 mt-0.5">HTTPS · ~1H</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">본문 보존율</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">100.0% INTACT</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] PdfPageNumbersInstantExportViewer
 * - 텍스트: 페이지 번호 인덱싱 완결 문서 즉시 사출.
 * - 시각화: 넘버링완료_사업제안서_24Pages.pdf (9.2 MB) 원클릭 사출
 */
export const PdfPageNumbersInstantExportViewer: React.FC = () => {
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
            NUMBERING COMPLETE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          24 PAGES NUMBERED · READY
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
                <span className="text-sm font-bold text-white tracking-tight">넘버링완료_사업제안서_24Pages.pdf</span>
                <div className="text-[10px] font-mono text-emerald-300">24 Pages · 9.21 MB · - 01 - to - 24 -</div>
              </div>
            </div>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30 font-bold">
              ALIGNED
            </span>
          </div>

          <div className="space-y-1.5 py-1">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Hash className="w-3.5 h-3.5 text-emerald-400" />
                적용 서식
              </span>
              <span className="font-mono font-bold text-emerald-400">- 01 - to - 24 - (하단 중앙)</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                여백 안전 보증
              </span>
              <span className="font-mono font-bold text-cyan-400">0px 충돌 없음</span>
            </div>
          </div>

          <div className="pt-2">
            <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs tracking-wider shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer">
              <Download className="w-4 h-4" />
              넘버링 PDF 원클릭 다운로드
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
          <div className="text-[9px] font-mono text-blue-300">표준 적합성</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">ISO 32000 PASS</div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 🧱 ALIAS EXPORTS FOR RUNTIME RESILIENCE
// ============================================================================
export const PdfPageNumbersExportViewer = PdfPageNumbersInstantExportViewer;
export const PdfPageNumbersInspectViewerAlias = PdfPageNumbersInspectViewer;
export const PdfPageNumbersPickerViewer = PdfPageNumbersFormatPickerViewer;
export const PdfPageNumbersTypoViewer = PdfPageNumbersTypoRenderViewer;
export const PdfPageNumbersOverlayViewer = PdfPageNumbersLosslessOverlayViewer;
