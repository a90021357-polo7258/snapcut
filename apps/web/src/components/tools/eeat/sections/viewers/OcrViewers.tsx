// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/OcrViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR ocr
// Injected by: Antigravity Universal OCR Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  ScanText, 
  Binary, 
  Columns, 
  Cpu, 
  Sparkles, 
  Copy, 
  Download, 
  CheckCircle2, 
  ShieldCheck,
  Check
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] OcrBinarizeDeskewViewer
 * - 텍스트: 인메모리 바이레터럴 필터링 및 적응형 이진화.
 * - 시각화: 삐뚤빼뚤한 스마트폰 촬영 영수증/문서 수평 자동 보정 (Deskew 2.4°) 및 그림자/누런 변색 완전 소거
 */
export const OcrBinarizeDeskewViewer: React.FC = () => {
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
          <Binary className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ADAPTIVE BINARIZATION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          DESKEW AUTO 0.1°
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <ScanText className="w-3.5 h-3.5 text-blue-400" />
              2026_법인세무_스캔영수증.jpg
            </span>
            <span className="font-mono text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/30">
              DESKEW + FILTER
            </span>
          </div>

          {/* 비포/애프터 바이레터럴 필터링 비교 시뮬레이션 */}
          <div className="grid grid-cols-2 gap-3 my-auto">
            {/* 원본 삐뚤어진 누런 스캔본 */}
            <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-500/30 flex flex-col justify-between h-[105px] relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-mono text-amber-400/90 font-bold">원본 촬영본</span>
                <span className="text-[9px] font-mono text-rose-400 bg-rose-500/10 px-1.5 py-0.5 rounded">기울기 2.4°</span>
              </div>
              <div className="text-[11px] font-mono text-amber-200/70 rotate-[-2.4deg] space-y-1 line-through opacity-70">
                <p>합계금액: 128,500원</p>
                <p className="text-[9px] text-amber-400/60">그림자 및 변색 노이즈</p>
              </div>
              <div className="text-[9px] font-mono text-amber-400/80">음영 노이즈 42%</div>
            </div>

            {/* 적응형 이진화 & 수평 보정 완료본 */}
            <div className="p-3 rounded-xl bg-blue-950/30 border border-blue-400/50 flex flex-col justify-between h-[105px] shadow-[0_0_20px_rgba(59,130,246,0.15)]">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-mono text-blue-300 font-bold">수평 이진화</span>
                <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">수평 0.0°</span>
              </div>
              <div className="text-[11px] font-mono text-white font-bold space-y-1">
                <p className="text-emerald-300">합계금액: 128,500원</p>
                <p className="text-[9px] text-blue-300">순수 흑백 K-100 글리프</p>
              </div>
              <div className="text-[9px] font-mono text-emerald-400 font-bold">노이즈 0% 완전 소거</div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">문자 인식 준비율</span>
            <span className="text-emerald-400 font-bold">READY FOR OCR</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">디스큐 보정각</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">2.4° ➔ 0.0°</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-amber-300">그림자 소거율</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">NOISE CLEANED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">전처리 속도</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">SERVER PROCESSED</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] OcrSegmentLayoutViewer
 * - 텍스트: 텍스트 라인 및 문단(Paragraph) 경계선 감지.
 * - 시각화: 신문/잡지 다단 칼럼 및 영수증 품목/가격 표(Table) 셀 경계선 감지 및 읽는 순서 보존 분할
 */
export const OcrSegmentLayoutViewer: React.FC = () => {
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
          <Columns className="w-3.5 h-3.5 text-indigo-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            LAYOUT SEGMENTATION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          PARAGRAPH & TABLE SCAN
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Columns className="w-3.5 h-3.5 text-indigo-400" />
              다단 칼럼 및 표 셀 영역 분할
            </span>
            <span className="font-mono text-[10px] text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/30">
              3 BLOCKS DETECTED
            </span>
          </div>

          {/* 다단 및 표 셀 영역 박스 시각화 */}
          <div className="space-y-2 my-auto">
            {/* 상단 헤드라인 블록 */}
            <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-400/40 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-1.5 py-0.5 rounded bg-indigo-500/20 text-[9px] font-mono text-indigo-300 font-bold">#1 HEADER</span>
                <span className="text-[11px] font-bold text-white tracking-tight">주식회사 안티그래비티 세무정산서</span>
              </div>
              <span className="text-[9px] font-mono text-emerald-400">READ 1ST</span>
            </div>

            {/* 좌우 2단 칼럼 블록 */}
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-400/30">
                <div className="text-[9px] font-mono text-blue-300 font-bold mb-1">#2 COL-LEFT (품목명)</div>
                <div className="text-[10px] font-mono text-slate-300 leading-tight">
                  1. 서버 인프라 호스팅<br />
                  2. 클라우드 GPU 연산료
                </div>
              </div>
              <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-400/30">
                <div className="text-[9px] font-mono text-purple-300 font-bold mb-1">#3 COL-RIGHT (공급가액)</div>
                <div className="text-[10px] font-mono text-slate-300 leading-tight text-right">
                  ₩ 1,250,000<br />
                  ₩ 890,000
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">읽는 순서 꼬임 방어</span>
            <span className="text-indigo-400 font-bold">NATURAL READING FLOW</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">감지된 문단수</div>
          <div className="text-xs font-black font-mono text-indigo-400 mt-0.5">3 BLOCKS</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">표 셀 구조 보존</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">ISOLATED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">레이아웃 정확도</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">FAST SCAN</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] OcrNeuralDecodeViewer
 * - 텍스트: Tesseract LSTM 신경망 기반 한글·영문 글자 디코딩.
 * - 시각화: Tesseract LSTM 신경망 기반 한글 2,350자 완성형 및 영문/숫자 글리프 딥러닝 디코딩 (실시간 신뢰도 99.4% 스캐닝)
 */
export const OcrNeuralDecodeViewer: React.FC = () => {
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
          <Cpu className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            TESSERACT LSTM DECODER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          CONFIDENCE 99.4%
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-emerald-400" />
              서버 Tesseract OCR 텍스트 인식
            </span>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
              KOREAN + ENG + NUM
            </span>
          </div>

          {/* 글리프 인식 스트림 시뮬레이션 */}
          <div className="space-y-2 my-auto">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="text-[10px] font-mono text-slate-400">디코딩 글리프 스트림</div>
                <div className="text-sm font-bold text-white font-mono tracking-wider">
                  사업자등록번호: <span className="text-emerald-400">105-87-12345</span>
                </div>
              </div>
              <span className="px-2 py-1 rounded bg-emerald-500/20 border border-emerald-500/40 text-[10px] font-mono text-emerald-300 font-bold">
                99.8% 신뢰도
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="text-[10px] font-mono text-slate-400">형태소 사전 검증</div>
                <div className="text-sm font-bold text-white font-mono tracking-wider">
                  상호명: <span className="text-blue-400">(주)안티그래비티 테크</span>
                </div>
              </div>
              <span className="px-2 py-1 rounded bg-blue-500/20 border border-blue-500/40 text-[10px] font-mono text-blue-300 font-bold">
                99.2% 신뢰도
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">초당 판독 글자수</span>
            <span className="text-emerald-400 font-bold">840 GLYPHS / SEC</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">한글 글리프 커버리지</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">2,350자 완성형</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">평균 인식 신뢰도</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">99.4% AVG</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">엔진 규격</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">SERVER TESSERACT</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] OcrFormatPolishViewer
 * - 텍스트: 문맥 기반 띄어쓰기 및 개행(줄바꿈) 자연스러운 정돈.
 * - 시각화: 문맥 기반 띄어쓰기 교정, 불필요한 스캔 노이즈 공백 제거 및 단락 개행(줄바꿈) 매끄러운 정돈
 */
export const OcrFormatPolishViewer: React.FC = () => {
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
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            TYPOGRAPHIC POLISH
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          AUTO SPACING & BREAK
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              문맥 기반 맞춤법 및 띄어쓰기 정돈
            </span>
            <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              SMART REFLOW
            </span>
          </div>

          {/* 띄어쓰기 교정 전후 비교 */}
          <div className="space-y-2 my-auto">
            {/* 정돈 전 원시 텍스트 */}
            <div className="p-2 rounded-lg bg-white/5 border border-white/10">
              <div className="text-[9px] font-mono text-rose-400 mb-0.5">원시 추출 텍스트 (어색한 공백)</div>
              <p className="text-[11px] font-mono text-slate-400 line-through">
                주식회사안 티 그 래 비티대표이 사 정 문 기
              </p>
            </div>

            {/* 정돈 후 매끄러운 본문 */}
            <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-400/50 shadow-inner">
              <div className="text-[9px] font-mono text-amber-300 font-bold mb-0.5">형태소 기반 교정 완료본</div>
              <p className="text-[12px] font-mono text-white font-bold tracking-wide">
                주식회사 안티그래비티 대표이사 정문기
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">줄바꿈 문맥 자연성</span>
            <span className="text-emerald-400 font-bold">CLEAN PROSE</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">교정된 띄어쓰기</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">14 NODES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">노이즈 공백 제거</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">CLEAN TEXT</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">처리 레이턴시</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">0.01s INSTANT</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] OcrInstantExportViewer
 * - 텍스트: 추출 텍스트 원클릭 복사 및 .txt/.docx 저장.
 * - 시각화: 추출된 활자 텍스트 원클릭 클립보드 복사(Ctrl+C) 및 .txt/.docx 파일 즉시 사출
 */
export const OcrInstantExportViewer: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
            OCR EXTRACTION READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          HTTPS · AUTO-DELETE ~1H
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/90 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-emerald-400" />
              추출 완료 텍스트 (.txt / .docx)
            </span>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
              UTF-8 READY
            </span>
          </div>

          {/* 텍스트 미리보기 및 복사 트리거 */}
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 my-auto flex flex-col justify-between h-[105px]">
            <div className="text-[11px] font-mono text-slate-200 line-clamp-3 leading-relaxed">
              [세무정산 영수증 전문]<br />
              상호: (주)안티그래비티 | 사업자번호: 105-87-12345<br />
              합계금액: ₩ 2,140,000 (부가세 포함 10%)
            </div>
            <div className="flex items-center justify-between pt-1 border-t border-white/10">
              <span className="text-[9px] font-mono text-slate-400">총 384 글자 추출 완료</span>
              <button
                onClick={handleCopy}
                className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-[10px] font-mono text-emerald-300 font-bold transition-all flex items-center gap-1"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-emerald-400" />}
                {copied ? '복사 완료!' : '원클릭 텍스트 복사'}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">서버 전송 아웃바운드</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              HTTPS 전송 · 약 1시간 후 자동 삭제
            </span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">클립보드 지원</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">CTRL+C INSTANT</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">내보내기 포맷</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">TXT / DOCX / JSON</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">보안 등급</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">HTTPS · 1H AUTO-DELETE</div>
        </div>
      </div>
    </div>
  );
};
