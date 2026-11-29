// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/PdfToPptViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR pdf-to-ppt
// Injected by: Antigravity Universal PDF to PPT Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Presentation, 
  Layers, 
  Type, 
  Shapes, 
  Palette, 
  CheckCircle2, 
  ShieldCheck, 
  Download, 
  Edit3
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] PdfToPptLayerSplitViewer
 * - 텍스트: PDF 플랫 그래픽 레이어 분리 및 오브젝트 해석.
 * - 시각화: 잠긴 고정 PDF 슬라이드 (20 Pages) 배경, 텍스트 상자, 도형 벡터, 일러스트 4중 분리
 */
export const PdfToPptLayerSplitViewer: React.FC = () => {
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
            FLAT PDF LAYER DISASSEMBLY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          20 SLIDES SPLIT
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Presentation className="w-3.5 h-3.5 text-blue-400" />
              2026_신제품기획안_고정발표자료.pdf
            </span>
            <span className="font-mono text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/30">
              LAYER DECOMPOSED
            </span>
          </div>

          {/* 슬라이드 오브젝트 분해 시뮬레이션 */}
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 my-auto space-y-2">
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-slate-400">오브젝트 분해 스트림:</span>
              <span className="text-emerald-400 font-bold">Z-Index 4개 레이어 분리 완료</span>
            </div>

            <div className="grid grid-cols-4 gap-1.5 text-center font-mono text-[9px]">
              <div className="p-1.5 rounded-lg bg-blue-500/10 border border-blue-400/30">
                <div className="text-blue-300 font-bold">배경 캔버스</div>
                <div className="text-white mt-0.5">SLIDE BG</div>
              </div>
              <div className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-400/30">
                <div className="text-emerald-300 font-bold">텍스트 프레임</div>
                <div className="text-white mt-0.5">38 BOXES</div>
              </div>
              <div className="p-1.5 rounded-lg bg-purple-500/10 border border-purple-400/30">
                <div className="text-purple-300 font-bold">도형 오토셰이프</div>
                <div className="text-white mt-0.5">24 SHAPES</div>
              </div>
              <div className="p-1.5 rounded-lg bg-amber-500/10 border border-amber-400/30">
                <div className="text-amber-300 font-bold">애셋 이미지</div>
                <div className="text-white mt-0.5">8 ASSETS</div>
              </div>
            </div>

            <div className="text-[10px] font-mono text-slate-400 text-center">
              통짜 이미지 대신 개별 요소 분리 ➔ 마우스 드래그 이동 및 수정 가능
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">오브젝트 분해 완성도</span>
            <span className="text-emerald-400 font-bold">NATIVE COMPONENTS RECOVERED</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">분해된 슬라이드</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">20 SLIDES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">레이어 격리도</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">LAYER SEPARATED</div>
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
 * [STEP 02] PdfToPptTextFrameViewer
 * - 텍스트: 슬라이드 텍스트 상자화(Text Frame) 및 서식 복원.
 * - 시각화: 글자를 클릭하면 바로 깜빡이는 커서가 생겨 타이핑 수정할 수 있는 PPT 글상자화
 */
export const PdfToPptTextFrameViewer: React.FC = () => {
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
          <Type className="w-3.5 h-3.5 text-indigo-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            EDITABLE PPT TEXT FRAMES
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          TYPING & FORMAT ACTIVE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Type className="w-3.5 h-3.5 text-indigo-400" />
              파워포인트 텍스트 상자(Text Frame) 변환
            </span>
            <span className="font-mono text-[10px] text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/30">
              CLICK & EDIT
            </span>
          </div>

          {/* 텍스트 프레임 시뮬레이션 */}
          <div className="space-y-2 my-auto font-mono text-[10px]">
            <div className="p-2 rounded-lg bg-indigo-500/15 border border-indigo-400/50 relative shadow-inner">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[9px] font-bold text-indigo-300">[슬라이드 타이틀 글상자]</span>
                <span className="px-1.5 py-0.5 rounded bg-indigo-500/30 text-[8px] text-white">커서 타이핑 활성</span>
              </div>
              <div className="text-[12px] font-bold text-white flex items-center gap-1">
                차세대 AI 미디어 프로세싱 엔진 로드맵
                <span className="w-1.5 h-3 bg-cyan-400 animate-pulse"></span>
              </div>
            </div>

            <div className="p-2 rounded-lg bg-black/60 border border-white/10">
              <div className="text-[9px] text-slate-400 mb-0.5">[서브텍스트 프레임]</div>
              <div className="text-[10px] text-slate-200">
                폰트 크기(14pt), RGB 색상(#FFFFFF), 좌측 정렬 속성 최대한 유지
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">글자 오타 즉시 수정 지원</span>
            <span className="text-emerald-400 font-bold">READY FOR PPT EDIT</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">생성된 글상자</div>
          <div className="text-xs font-black font-mono text-indigo-400 mt-0.5">38 BOXES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">폰트 속성 보존</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">STYLE MATCHED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">커서 편집성</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">ACTIVE CURSOR</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] PdfToPptShapeVectorViewer
 * - 텍스트: 벡터 도형을 파워포인트 오토셰이프로 변환.
 * - 시각화: 고정된 선/화살표가 PPT에서 색상과 크기를 자유롭게 바꿀 수 있는 오토셰이프로 변환
 */
export const PdfToPptShapeVectorViewer: React.FC = () => {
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
          <Shapes className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            POWERPOINT AUTOSHAPE CONVERSION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          EDITABLE SHAPES
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Shapes className="w-3.5 h-3.5 text-cyan-400" />
              오토셰이프(AutoShape) 속성 복원
            </span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
              COLOR/SIZE FREE
            </span>
          </div>

          {/* 오토셰이프 변환 시뮬레이션 */}
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 my-auto flex items-center justify-between">
            <div className="space-y-1">
              <div className="text-[11px] font-bold text-white flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                선, 화살표, 사각형이 파워포인트 순수 도형으로 변환
              </div>
              <p className="text-[10px] font-mono text-slate-300">
                파워포인트에서 클릭하여 채우기 색상, 테두리 두께, 그림자 효과를 자유롭게 변경 가능
              </p>
              <div className="text-[9px] font-mono text-cyan-300">
                표 테두리 및 연결선(Connector) 자동 매핑
              </div>
            </div>
            <div className="px-3 py-2 rounded-lg bg-cyan-500/20 border border-cyan-400/40 text-center font-mono shrink-0">
              <div className="text-[9px] text-cyan-300 font-bold">도형 자유도</div>
              <div className="text-xs font-black text-white mt-0.5">EDITABLE</div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">파워포인트 도형 호환성</span>
            <span className="text-emerald-400 font-bold">OFFICE AUTOSHAPE COMPATIBLE</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">변환된 도형수</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">24 AUTOSHAPES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">색상 수정 지원</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">COLOR REFILL OK</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">연결선 스마트 스냅</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">SMART SNAP</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] PdfToPptSlideThemeViewer
 * - 텍스트: 마스터 슬라이드 테마 및 배경 서식 동기화.
 * - 시각화: 각 슬라이드의 일관된 배경 템플릿과 디자인 테마를 PPT 마스터 슬라이드로 통합
 */
export const PdfToPptSlideThemeViewer: React.FC = () => {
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
          <Palette className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            MASTER SLIDE THEME SYNC
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          GLOBAL THEME MAPPED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-amber-400" />
              슬라이드 마스터 템플릿 통합
            </span>
            <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              THEME SYNCED
            </span>
          </div>

          {/* 마스터 테마 시뮬레이션 */}
          <div className="space-y-1.5 my-auto font-mono text-[10px]">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <div className="flex items-center justify-between text-slate-300">
                <span className="font-bold text-amber-300">슬라이드 마스터 테마 팔레트:</span>
                <span className="text-emerald-400 font-bold">16:9 와이드 매핑</span>
              </div>
              <div className="flex gap-2 pt-1">
                <div className="flex-1 p-1.5 rounded bg-black/60 border border-white/10 text-center">
                  <div className="text-[9px] text-slate-400">주요 강조색</div>
                  <div className="text-cyan-400 font-bold mt-0.5">#00E5FF</div>
                </div>
                <div className="flex-1 p-1.5 rounded bg-black/60 border border-white/10 text-center">
                  <div className="text-[9px] text-slate-400">배경 테마</div>
                  <div className="text-indigo-400 font-bold mt-0.5">DARK GRADIENT</div>
                </div>
                <div className="flex-1 p-1.5 rounded bg-black/60 border border-white/10 text-center">
                  <div className="text-[9px] text-slate-400">새 슬라이드 추가</div>
                  <div className="text-emerald-400 font-bold mt-0.5">테마 자동 상속</div>
                </div>
              </div>
            </div>

            <div className="text-[10px] text-slate-400 text-center">
              신규 슬라이드를 삽입해도 기존 발표 자료와 일치하는 서식 자동 적용
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">테마 일관성 보증</span>
            <span className="text-emerald-400 font-bold">CONSISTENT LAYOUT</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">마스터 테마</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">INTEGRATED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">새 슬라이드 서식</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">AUTO INHERIT</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">비율 표준</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">16:9 FHD</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] PdfToPptInstantExportViewer
 * - 텍스트: 개별 슬라이드가 분해되어 발표 수정 가능한 순수 PPTX 즉시 사출.
 * - 시각화: MS PowerPoint에서 즉시 슬라이드 쇼 및 편집 가능한 .pptx 파일 즉시 사출
 */
export const PdfToPptInstantExportViewer: React.FC = () => {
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
            PPTX PRESENTATION READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          SLIDESHOW READY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/90 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Download className="w-3.5 h-3.5 text-emerald-400" />
              2026_신제품기획안_수정가능.pptx
            </span>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
              PPTX PACKAGED
            </span>
          </div>

          {/* 사출 완료 카드 */}
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 my-auto flex items-center justify-between">
            <div className="space-y-1">
              <div className="text-[11px] font-bold text-white flex items-center gap-1.5">
                <Edit3 className="w-3.5 h-3.5 text-emerald-400" />
                완전 편집 가능한 파워포인트 슬라이드 완성
              </div>
              <p className="text-[10px] font-mono text-slate-300">
                20 슬라이드 전체가 개별 분해되어 글자 수정, 도형 배치 변경, 슬라이드 쇼 바로 가능
              </p>
              <div className="text-[9px] font-mono text-emerald-400">
                워터마크 없음 · 주요 프레젠테이션 툴 폭넓은 호환
              </div>
            </div>
            <div className="px-3 py-2 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-center font-mono shrink-0">
              <div className="text-[9px] text-emerald-300 font-bold">호환성</div>
              <div className="text-xs font-black text-white mt-0.5">PPTX READY</div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">HTTPS 암호화 전송</span>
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
          <div className="text-[9px] font-mono text-slate-400">변환 슬라이드</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">20 SLIDES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">슬라이드 쇼 지원</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">F5 PLAY READY</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">변환 소요 시간</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">0.07s INSTANT</div>
        </div>
      </div>
    </div>
  );
};
