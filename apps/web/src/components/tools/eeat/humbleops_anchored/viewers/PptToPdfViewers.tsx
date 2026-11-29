// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/PptToPdfViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR ppt-to-pdf
// Injected by: Antigravity Universal PPT to PDF Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Presentation, 
  Ratio, 
  Shapes, 
  Type, 
  CheckCircle2, 
  ShieldCheck, 
  Download, 
  Sparkles,
  FileCheck
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] PptToPdfRatioParseViewer
 * - 텍스트: 슬라이드 캔버스 지오메트리 파싱.
 * - 시각화: 2026_신임경영진_IR발표자료.pptx (36 Slides) 16:9 와이드스크린 지오메트리 파싱
 */
export const PptToPdfRatioParseViewer: React.FC = () => {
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
          <Ratio className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            16:9 SLIDE GEOMETRY PARSER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          36 SLIDES WIDESCREEN
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Presentation className="w-3.5 h-3.5 text-blue-400" />
              2026_신임경영진_IR발표자료.pptx
            </span>
            <span className="font-mono text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/30">
              16:9 LOCKED
            </span>
          </div>

          {/* 슬라이드 비율 파싱 시뮬레이션 */}
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 my-auto space-y-2">
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-slate-400">슬라이드 마스터 규격:</span>
              <span className="text-emerald-400 font-bold">1920 × 1080 FHD (16:9)</span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center font-mono text-[10px]">
              <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-400/30">
                <div className="text-blue-300 font-bold">슬라이드 수</div>
                <div className="text-white text-xs mt-0.5">36 장</div>
              </div>
              <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-400/30">
                <div className="text-emerald-300 font-bold">종횡비</div>
                <div className="text-white text-xs mt-0.5">16:9 WIDE</div>
              </div>
              <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-400/30">
                <div className="text-purple-300 font-bold">여백 레터박스</div>
                <div className="text-white text-xs mt-0.5">FULL-BLEED 16:9</div>
              </div>
            </div>

            <div className="text-[10px] font-mono text-slate-400 text-center">
              A4 강제 찌그러짐 0% · 프로젝터 및 디스플레이 전용 16:9 PDF 조판 준비 완료
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">비율 왜곡 위험</span>
            <span className="text-emerald-400 font-bold">0.00% DISTORTION FREE</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">총 슬라이드</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">36 SLIDES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">비율 보존도</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">100% 16:9</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">지오메트리 속도</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">HTTPS · ~1H</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] PptToPdfVectorPathViewer
 * - 텍스트: 벡터 일러스트레이션 & 도형(Shape) 변환.
 * - 시각화: 다이어그램 화살표 및 복합 도형을 무손실 PDF 벡터 패스(Vector Path)로 변환
 */
export const PptToPdfVectorPathViewer: React.FC = () => {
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
          <Shapes className="w-3.5 h-3.5 text-indigo-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            VECTOR SHAPE CONVERSION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          VECTOR PATH READY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Shapes className="w-3.5 h-3.5 text-indigo-400" />
              도형 및 다이어그램 패스 변환
            </span>
            <span className="font-mono text-[10px] text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/30">
              VECTOR RASTER
            </span>
          </div>

          {/* 벡터 도형 변환 시뮬레이션 */}
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 my-auto flex items-center justify-between">
            <div className="space-y-1">
              <div className="text-[11px] font-bold text-white flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                화살표, 흐름도, 프로세스 차트 벡터 유지
              </div>
              <p className="text-[10px] font-mono text-slate-300">
                1000% 확대해도 계단 현상(Pixellation) 없는 초고화질 PDF 베지에 곡선으로 사출
              </p>
              <div className="text-[9px] font-mono text-emerald-400">
                그라데이션 및 반투명 섀도우 효과 최대한 보존
              </div>
            </div>
            <div className="px-3 py-2 rounded-lg bg-indigo-500/20 border border-indigo-400/40 text-center font-mono shrink-0">
              <div className="text-[9px] text-indigo-300 font-bold">도형 개수</div>
              <div className="text-xs font-black text-white mt-0.5">142 SHAPES</div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">곡선 부드러움 품질</span>
            <span className="text-emerald-400 font-bold">SUB-PIXEL VECTOR EXACT</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">변환된 도형수</div>
          <div className="text-xs font-black font-mono text-indigo-400 mt-0.5">142 SHAPES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">확대 시 깨짐</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">CLEAN VECTOR</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">색상 프로파일</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">sRGB PRESERVED</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] PptToPdfFontEmbedViewer
 * - 텍스트: 글꼴(Font) 100% 임베딩 및 자간 정합.
 * - 시각화: 외부 컴퓨터에서 서체가 설치되어 있지 않아도 글꼴 깨짐 없는 PDF 서체 영구 각인
 */
export const PptToPdfFontEmbedViewer: React.FC = () => {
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
          <Type className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            FONT EMBEDDING
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          CID-KEYED FONT EMBED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Type className="w-3.5 h-3.5 text-cyan-400" />
              서체 완전 임베딩 (폰트 누락 방어)
            </span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
              FONTS EMBEDDED
            </span>
          </div>

          {/* 폰트 임베딩 시뮬레이션 */}
          <div className="space-y-2 my-auto">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <div className="text-[10px] font-mono text-slate-400">임베딩 완료된 슬라이드 폰트 세트:</div>
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                <span className="px-2 py-0.5 rounded bg-cyan-500/20 border border-cyan-500/40 text-[10px] font-mono text-cyan-300 font-bold">
                  Pretendard Bold (Embedded)
                </span>
                <span className="px-2 py-0.5 rounded bg-blue-500/20 border border-blue-500/40 text-[10px] font-mono text-blue-300 font-bold">
                  Inter Regular (Subset Embed)
                </span>
                <span className="px-2 py-0.5 rounded bg-purple-500/20 border border-purple-500/40 text-[10px] font-mono text-purple-300 font-bold">
                  JetBrains Mono (Code Block)
                </span>
              </div>
            </div>

            <div className="text-[10px] font-mono text-slate-400 text-center">
              발표 장소 빔프로젝터 노트북에 폰트가 없어도 동일한 서체로 출력되도록 임베딩
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">발표 당일 서체 깨짐 위험</span>
            <span className="text-emerald-400 font-bold">0.00% FONT REPLACEMENT FREE</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">임베딩 서체수</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">3 FONTS</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">서체 형식</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">CIDFontType2</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">독립 실행 보증</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">STANDALONE</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] PptToPdfNoteCleanViewer
 * - 텍스트: 슬라이드 노트 및 발표자 메타데이터 정돈.
 * - 시각화: 발표자 메모 누출 방어 및 슬라이드 본문 전용 깔끔한 프레젠테이션 조판
 */
export const PptToPdfNoteCleanViewer: React.FC = () => {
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
          <Presentation className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SPEAKER NOTE PRIVACY GUARD
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          CLEAN SLIDES ONLY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Presentation className="w-3.5 h-3.5 text-amber-400" />
              발표자 비공개 메모 및 메타데이터 정돈
            </span>
            <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              PRIVACY GUARD
            </span>
          </div>

          {/* 발표자 메모 격리 시뮬레이션 */}
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 my-auto flex items-center justify-between">
            <div className="space-y-1">
              <div className="text-[11px] font-bold text-white flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                발표자 전용 메모 제외 출력
              </div>
              <p className="text-[10px] font-mono text-slate-300">
                배포용 PDF에 발표자 노트가 포함되지 않도록 슬라이드 화면만 깔끔하게 정돈
              </p>
              <div className="text-[9px] font-mono text-amber-300">
                슬라이드 숨김(Hidden) 슬라이드 자동 필터링 옵션 지원
              </div>
            </div>
            <div className="px-3 py-2 rounded-lg bg-amber-500/20 border border-amber-400/40 text-center font-mono shrink-0">
              <div className="text-[9px] text-amber-300 font-bold">보안 등급</div>
              <div className="text-xs font-black text-white mt-0.5">IR LEVEL A</div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">대외 배포 적합성</span>
            <span className="text-emerald-400 font-bold">AUDIENCE PRESENTATION READY</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">발표자 노트 제외</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">NOTES REMOVED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">페이지 순서 정합</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">36/36 ORDERED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">슬라이드 조판</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">CLEAN CANVAS</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] PptToPdfInstantExportViewer
 * - 텍스트: 슬라이드 왜곡 0% 16:9 발표 표준 벡터 PDF 즉시 사출.
 * - 시각화: 풀스크린 프레젠테이션 규격 완벽 발표용 PDF 문서 즉시 사출
 */
export const PptToPdfInstantExportViewer: React.FC = () => {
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
            16:9 PRESENTATION PDF READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          FULLSCREEN READY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/90 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Download className="w-3.5 h-3.5 text-emerald-400" />
              2026_신임경영진_IR발표자료_프레젠테이션.pdf
            </span>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
              16:9 VECTOR
            </span>
          </div>

          {/* 사출 완료 카드 */}
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 my-auto flex items-center justify-between">
            <div className="space-y-1">
              <div className="text-[11px] font-bold text-white flex items-center gap-1.5">
                <FileCheck className="w-3.5 h-3.5 text-emerald-400" />
                16:9 와이드스크린 발표 표준 PDF 변환 완결
              </div>
              <p className="text-[10px] font-mono text-slate-300">
                36 슬라이드 전체가 서체와 도형을 유지해 16:9 풀스크린 비율로 출력
              </p>
              <div className="text-[9px] font-mono text-emerald-400">
                워터마크 없음 · 주요 PDF 뷰어 및 브라우저 전체화면 지원
              </div>
            </div>
            <div className="px-3 py-2 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-center font-mono shrink-0">
              <div className="text-[9px] text-emerald-300 font-bold">발표 품질</div>
              <div className="text-xs font-black text-white mt-0.5">IR GRADE A</div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">HTTPS 암호화 전송</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              HTTPS 암호화 전송 · 약 1시간 후 자동 삭제
            </span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">변환 슬라이드</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">36 SLIDES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">화면 비율</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">16:9 WIDESCREEN</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">보안 등급</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">HTTPS · 1H DELETE</div>
        </div>
      </div>
    </div>
  );
};
