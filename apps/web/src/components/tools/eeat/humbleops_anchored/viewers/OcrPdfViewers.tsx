// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/OcrPdfViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR ocr-pdf
// Injected by: Antigravity Universal Searchable PDF Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Search, 
  Layers, 
  Cpu, 
  CheckCircle2, 
  ShieldCheck, 
  Filter, 
  SplitSquareVertical, 
  Download,
  MousePointer2
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] OcrPdfDeskewInspectViewer
 * - 텍스트: 인메모리 기울기 보정(Deskew) 및 노이즈 이진화(Binarization).
 * - 시각화: 복사 불가능한 먹통 스캔본 PDF (18 Pages) 보안 격리 감사, 기울기 1.8° 자동 보정 및 그레이스케일 대비 증폭
 */
export const OcrPdfDeskewInspectViewer: React.FC = () => {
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
          <Filter className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PDF SCAN CONTRAST BOOST
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          DESKEW AUTO 1.8°
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              2026_법원제출용_스캔판결문.pdf
            </span>
            <span className="font-mono text-[10px] text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/30">
              NON-SEARCHABLE
            </span>
          </div>

          {/* 스캔본 감사 및 대비 증폭 시뮬레이션 */}
          <div className="relative bg-white/5 border border-white/10 rounded-xl p-3 my-auto flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-slate-400">문서 복사 상태 감사</span>
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                텍스트 레이어 누락 (순수 래스터 비트맵 100%)
              </div>
              <p className="text-[10px] font-mono text-blue-300">
                수평 각도 오차 1.8° 자동 교정 및 글리프 획 선명도 +45% 증폭
              </p>
            </div>
            <div className="px-3 py-2 rounded-lg bg-blue-500/20 border border-blue-400/40 text-center font-mono shrink-0">
              <div className="text-[9px] text-blue-300 font-bold">인식 준비율</div>
              <div className="text-xs font-black text-white mt-0.5">READY</div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">HTTPS 암호화 전처리</span>
            <span className="text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">수평 오차 보정</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">1.8° ➔ 0.0°</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">글씨 명암비</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">+45% CONTRAST</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">처리 속도</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">HTTPS · ~1H</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] OcrPdfNeuralInferViewer
 * - 텍스트: WebAssembly Tesseract 신경망 엔진 다국어 글리프 추론.
 * - 시각화: WebAssembly Tesseract 신경망 다국어(한글/영문/숫자/기호) 글리프 초고속 추론 (초당 수백 자 활자 인식)
 */
export const OcrPdfNeuralInferViewer: React.FC = () => {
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
          <Cpu className="w-3.5 h-3.5 text-indigo-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            NEURAL GLYPH INFERENCE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          ACCURACY 99.2%
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-indigo-400" />
              서버 Tesseract OCR 문자 인식 분석
            </span>
            <span className="font-mono text-[10px] text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/30">
              640 GLYPHS / S
            </span>
          </div>

          {/* 신경망 글리프 바운딩 박스 추론 시뮬레이션 */}
          <div className="space-y-2 my-auto">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="text-[10px] font-mono text-slate-400">한글 완성형 추론 스트림</div>
                <div className="text-[12px] font-bold text-white font-mono">
                  [주문] 피고는 원고에게 금 <span className="text-emerald-400">45,000,000원</span> 및
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-[9px] font-mono text-emerald-300 font-bold">
                99.6% 확신
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="text-[10px] font-mono text-slate-400">법률 특수 서식 및 조항 번호</div>
                <div className="text-[12px] font-bold text-white font-mono">
                  제1조(손해배상 의무)에 관한 <span className="text-indigo-400">이행 판결</span>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-[9px] font-mono text-indigo-300 font-bold">
                99.1% 확신
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">복합 기호 오인 방지</span>
            <span className="text-emerald-400 font-bold">LEXICAL CHECKED</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">초당 판독 글자</div>
          <div className="text-xs font-black font-mono text-indigo-400 mt-0.5">640 GLYPHS/S</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">평균 인식률</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">99.2% NEURAL</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">다국어 모델</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">KOR + ENG + NUM</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] OcrPdfLayerSynthesisViewer
 * - 텍스트: 원본 스캔 이미지 위에 검색 가능한 투명 텍스트 레이어 합성.
 * - 시각화: 원본 스캔본 픽셀 좌표 위에 정확히 일치하는 비가시성(Invisible) 투명 벡터 텍스트 레이어 합성 (Ctrl+F 검색 및 드래그 복사 활성화)
 */
export const OcrPdfLayerSynthesisViewer: React.FC = () => {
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
          <Layers className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            INVISIBLE TEXT LAYER MAPPING
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          CTRL+F & SELECT ACTIVE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-cyan-400" />
              원본 래스터 위 투명 텍스트 레이어 듀얼 스택
            </span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
              BOUNDING BOX SYNC
            </span>
          </div>

          {/* 투명 레이어 합성 시뮬레이션 */}
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 my-auto space-y-2">
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-300">
              <span className="flex items-center gap-1">
                <MousePointer2 className="w-3 h-3 text-cyan-400" />
                마우스 드래그 선택 테스트:
              </span>
              <span className="text-emerald-400 font-bold">1:1 좌표 정합 적용</span>
            </div>

            {/* 마우스 하이라이트 텍스트 흉내 */}
            <div className="p-2 rounded-lg bg-black/60 border border-cyan-500/40 font-mono text-[11px] leading-relaxed relative">
              <span>주문: 피고는 </span>
              <span className="bg-cyan-500/30 text-cyan-200 px-1 py-0.5 rounded border border-cyan-400/60 font-bold">
                원고에게 금 45,000,000원
              </span>
              <span>을 지급하라.</span>
              <div className="absolute right-2 top-2 px-1.5 py-0.5 rounded bg-cyan-500/20 text-[9px] font-mono text-cyan-300">
                DRAG SELECTED
              </div>
            </div>

            <div className="text-[10px] font-mono text-slate-400">
              스캔 이미지 위에 투명 텍스트 레이어(/Tr 3 렌더링 모드) 오버레이
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">PDF 키워드 검색 지원</span>
            <span className="text-cyan-400 font-bold">SEARCHABLE PDF READY</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">텍스트 레이어 모드</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">/Tr 3 INVISIBLE</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">바운딩박스 정합</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">0.1px SUB-PIXEL</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">용량 증가율</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">&lt; +1.2% MINIMAL</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] OcrPdfDiffReviewViewer
 * - 텍스트: 화면 분할 뷰에서 인식된 텍스트 실시간 검수 및 교정.
 * - 시각화: 화면 분할 좌측(스캔본 이미지) vs 우측(인식된 텍스트) 실시간 오탈자 대조 검수 및 신뢰도 낮은 글자 하이라이트
 */
export const OcrPdfDiffReviewViewer: React.FC = () => {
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
          <SplitSquareVertical className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SPLIT-VIEW DIFF REVIEW
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          SIDE-BY-SIDE QC
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <SplitSquareVertical className="w-3.5 h-3.5 text-amber-400" />
              좌(원본 스캔본) vs 우(OCR 추출본) 실시간 비교
            </span>
            <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              0 TYPOS DETECTED
            </span>
          </div>

          {/* 듀얼 화면 분할 대조 뷰 */}
          <div className="grid grid-cols-2 gap-3 my-auto">
            {/* 좌: 원본 스캔본 픽셀 */}
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex flex-col justify-between h-[105px]">
              <div className="text-[9px] font-mono text-slate-400">좌: 원본 스캔 픽셀</div>
              <div className="text-[11px] font-mono text-slate-300 opacity-80 leading-snug">
                [스캔 원본 래스터]<br />
                제1조 이행지체에 대한<br />
                지연손해금 연 12%
              </div>
              <div className="text-[9px] font-mono text-slate-500">복사 불가 이미지</div>
            </div>

            {/* 우: OCR 인식 텍스트 */}
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-400/50 flex flex-col justify-between h-[105px]">
              <div className="text-[9px] font-mono text-amber-300 font-bold">우: OCR 텍스트 레이어</div>
              <div className="text-[11px] font-mono text-white font-bold leading-snug">
                [스마트 텍스트 레이어]<br />
                제1조 이행지체에 대한<br />
                <span className="text-emerald-400">지연손해금 연 12%</span>
              </div>
              <div className="text-[9px] font-mono text-emerald-400 font-bold">키워드 매칭</div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">검수 신뢰 점수</span>
            <span className="text-emerald-400 font-bold">SEARCH VERIFIED</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">대조 일치율</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">100.0% MATCH</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-amber-300">오탈자 의심 단어</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">0 WORDS</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">검수 모드</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">LIVE DIFF SYNC</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] OcrPdfInstantExportViewer
 * - 텍스트: 검색 및 복사가 완벽 지원되는 스마트 PDF 내보내기.
 * - 시각화: 법원/국회도서관 제출용 ISO 규격 무결점 Searchable PDF 즉시 사출
 */
export const OcrPdfInstantExportViewer: React.FC = () => {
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
            SEARCHABLE PDF READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          ISO SEARCHABLE STANDARD
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/90 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Search className="w-3.5 h-3.5 text-emerald-400" />
              2026_법원제출용_스캔판결문_검색가능.pdf
            </span>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
              SEARCHABLE READY
            </span>
          </div>

          {/* 사출 완료 카드 */}
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 my-auto flex items-center justify-between">
            <div className="space-y-1">
              <div className="text-[11px] font-bold text-white flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                검색 가능 PDF (Searchable PDF) 완성
              </div>
              <p className="text-[10px] font-mono text-slate-300">
                18 페이지 전역 Ctrl+F 키워드 탐색 & 드래그 복사 지원
              </p>
              <div className="text-[9px] font-mono text-emerald-400">
                워터마크 없음 · 검색 가능한 표준 PDF 출력
              </div>
            </div>
            <div className="px-3 py-2 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-center font-mono shrink-0">
              <div className="text-[9px] text-emerald-300 font-bold">인덱싱 단어</div>
              <div className="text-xs font-black text-white mt-0.5">3,420 WORDS</div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">HTTPS 암호화 보호</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              HTTPS 암호화 · 약 1시간 후 삭제
            </span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">총 인덱싱 단어</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">3,420 단어</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">검색 엔진 지원</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">ACROBAT / EDGE</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">공식 제출 적합성</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">COURT LEVEL A</div>
        </div>
      </div>
    </div>
  );
};
