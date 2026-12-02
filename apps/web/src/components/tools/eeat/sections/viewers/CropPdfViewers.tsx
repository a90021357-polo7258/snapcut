// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/CropPdfViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR crop-pdf
// Injected by: Antigravity Universal PDF Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Crop, 
  FileText, 
  Maximize2, 
  Download, 
  CheckCircle2, 
  ShieldCheck, 
  Scan, 
  Sliders, 
  Tablet, 
  FileCheck 
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] CropPdfMarginInspectViewer
 * - 텍스트: 불필요한 스캔 여백 및 낭비 영역 보안 격리 스캔.
 * - 시각화: 2026_스캔학술논문_여백과다.pdf (24 Pages) 사방 35mm 낭비 여백 및 불필요 그림자 감지
 */
export const CropPdfMarginInspectViewer: React.FC = () => {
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
          <Scan className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            WASTED MARGIN RADAR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          35mm WASTED BORDERS
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-rose-400" />
              2026_스캔학술논문_여백과다.pdf
            </span>
            <span className="font-mono text-[10px] text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/30">
              EXCESS MARGIN
            </span>
          </div>

          {/* 여백 감지 시뮬레이션 */}
          <div className="relative bg-white/5 border border-white/10 rounded-xl p-3 my-auto flex items-center justify-center">
            {/* 외곽 낭비 여백 프레임 */}
            <div className="w-full max-w-[280px] h-24 border-2 border-dashed border-rose-500/60 bg-rose-500/5 rounded-lg flex items-center justify-center relative">
              <span className="absolute top-1 text-[9px] font-mono text-rose-400">상단 여백 35mm (낭비)</span>
              <span className="absolute left-1 text-[9px] font-mono text-rose-400 [writing-mode:vertical-lr] rotate-180">좌 30mm</span>
              <span className="absolute right-1 text-[9px] font-mono text-rose-400 [writing-mode:vertical-lr]">우 30mm</span>
              
              {/* 본문 코어 */}
              <div className="w-[60%] h-[60%] bg-blue-500/20 border border-blue-400/60 rounded flex items-center justify-center text-[10px] font-mono text-blue-300 font-bold">
                본문 유효 영역 (62%)
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">여백 제거 시 가독 면적</span>
            <span className="text-emerald-400 font-bold">+38% READABILITY BOOST</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">낭비 면적</div>
          <div className="text-xs font-black font-mono text-rose-400 mt-0.5">38.0%</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-amber-300">스캔 그림자</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">DETECTED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">스캔 속도</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">HTTPS · ~1H</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] CropPdfBoxGizmoViewer
 * - 텍스트: 인터랙티브 크롭 기즈모 및 오토 크롭(Auto-Crop) 맞춤.
 * - 시각화: 8방위 정밀 드래그 리사이즈 핸들과 본문 영역 스마트 자석 스냅 UI
 */
export const CropPdfBoxGizmoViewer: React.FC = () => {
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
          <Crop className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            8-POINT CROP GIZMO
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          AUTO-SNAP LOCKED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              크롭 영역 지정 및 자석 스냅
            </span>
            <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              CROPBOX BOUNDS
            </span>
          </div>

          {/* 기즈모 시뮬레이션 */}
          <div className="relative bg-white/5 border border-white/10 rounded-xl p-3 my-auto flex items-center justify-center">
            <div className="w-[75%] h-24 border-2 border-amber-400 bg-amber-500/10 rounded relative flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.2)]">
              {/* 코너 핸들 */}
              <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-amber-400 rounded-sm" />
              <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-amber-400 rounded-sm" />
              <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-amber-400 rounded-sm" />
              <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-amber-400 rounded-sm" />
              
              <span className="text-[11px] font-mono font-bold text-amber-300">
                CropBox: [45.0, 52.0, 550.0, 790.0]
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">여백 트리밍 방식</span>
            <span className="text-amber-300 font-bold">ALL 24 PAGES BATCH SYNC</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">크롭 정밀도</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">0.1 pt SUBPIXEL</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-amber-300">일괄 적용</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">24 PAGES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">스냅 모드</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">AUTO CONTENT</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] CropPdfCropBoxApplyViewer
 * - 텍스트: 원본 래스터 손상 0% /CropBox 지오메트리 뷰포트 무손실 좌표 트리밍.
 * - 시각화: 텍스트나 이미지를 재압축하지 않고 순수 PDF 바운딩 박스 메타데이터만 변경
 */
export const CropPdfCropBoxApplyViewer: React.FC = () => {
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
          <Maximize2 className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            GEOMETRY CROPBOX ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          VECTOR BOX UPDATE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              뷰포트 좌표 트리밍
            </span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
              CROPBOX UPDATE
            </span>
          </div>

          {/* 뷰포트 변경 터미널 */}
          <div className="space-y-1.5 my-auto font-mono text-[10px]">
            <div className="p-2 rounded-xl bg-black/60 border border-white/5 space-y-1 text-slate-300">
              <div className="text-slate-400">/MediaBox [ 0.0 0.0 595.2 841.8 ] (A4 원본 보존)</div>
              <div className="text-cyan-300 font-bold">/CropBox [ 45.0 52.0 550.0 790.0 ] (가시 뷰포트 수정)</div>
              <div className="text-emerald-400 font-bold">화질 손실 0.00% (재인코딩 배제)</div>
            </div>

            <div className="flex items-center justify-between px-2 py-1 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-200">
              <span>바이너리 변조 상태:</span>
              <span className="font-bold text-emerald-400">PURE METADATA TRIMMING</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">처리 시간</span>
            <span className="text-cyan-400 font-bold">0.02s INSTANT METADATA INJECTION</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">화질 손실</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">VECTOR PRESERVED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-cyan-300">트리밍 방식</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">/CropBox</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">호환성</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">ISO 32000-1</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] CropPdfZoomOptimizeViewer
 * - 텍스트: 태블릿/이북 리더 가독 면적 +38% 확대 및 한 화면 꽉 찬 뷰.
 * - 시각화: 아이패드/킨들 태블릿 화면에서 여백 없이 본문이 꽉 차는 최적 렌더링 시뮬레이션
 */
export const CropPdfZoomOptimizeViewer: React.FC = () => {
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
          <Tablet className="w-3.5 h-3.5 text-purple-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            E-READER VIEWPORT MAXIMIZER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          +38% FULL SCREEN FIT
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              태블릿 디스플레이 가독 면적 비교
            </span>
            <span className="font-mono text-[10px] text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/30">
              FIT TO SCREEN
            </span>
          </div>

          {/* 비교 박스 */}
          <div className="grid grid-cols-2 gap-3 my-auto">
            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-center space-y-1">
              <span className="text-[10px] font-bold text-slate-400 block font-mono">자르기 전 (여백 과다)</span>
              <div className="text-sm font-bold text-slate-300">작은 글씨, 답답함</div>
              <span className="text-[9px] text-slate-500 block">화면 활용률 62%</span>
            </div>

            <div className="p-2.5 rounded-xl bg-purple-500/15 border-2 border-purple-400 text-center space-y-1 shadow-lg">
              <span className="text-[10px] font-bold text-purple-300 block font-mono">자르기 후 (여백 제거)</span>
              <div className="text-sm font-black text-white">시원한 가독성 (+38%)</div>
              <span className="text-[9px] text-purple-300 font-bold block">화면 활용률 100%</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">모바일 / 태블릿 가독성</span>
            <span className="text-purple-300 font-bold">OPTIMAL READING EXPERIENCE</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">가독 면적</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">+38% BOOST</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">화면 활용률</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">100% FULL</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">최적 기기</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">TABLET/E-BOOK</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] CropPdfInstantExportViewer
 * - 텍스트: 여백 완전 정리 완결 깔끔한 단일 A4 PDF 즉시 사출.
 * - 시각화: 크롭 완료 인증 배지, 원클릭 사출 다운로드
 */
export const CropPdfInstantExportViewer: React.FC = () => {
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
            CROPPED CLEAN PDF READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          MARGINS TRIMMED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Crop className="w-4 h-4 text-emerald-400" />
              스캔학술논문_여백정리_완료.pdf
            </span>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/40 font-bold">
              CLEAN VIEW
            </span>
          </div>

          {/* 인증 배지 및 스펙 */}
          <div className="space-y-2 py-1">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                사방 35mm 낭비 여백 및 그림자 제거
              </span>
              <span className="font-mono font-bold text-emerald-400">TRIMMED</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Maximize2 className="w-3.5 h-3.5 text-cyan-400" />
                /CropBox 지오메트리 좌표 갱신
              </span>
              <span className="font-mono font-bold text-cyan-400">VECTOR</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Tablet className="w-3.5 h-3.5 text-purple-400" />
                가독 면적 38% 확대 및 한 화면 꽉 찬 뷰
              </span>
              <span className="font-mono font-bold text-purple-400">+38% FIT</span>
            </div>
          </div>

          <div className="pt-2">
            <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs tracking-wider shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer">
              <Download className="w-4 h-4" />
              여백 자르기 PDF 즉시 다운로드
            </button>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">처리 페이지</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">24 PAGES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">화질 손실</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">0.00%</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">처리 시간</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">HTTPS · ~1H</div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 🧱 ALIAS EXPORTS FOR RUNTIME RESILIENCE
// ============================================================================
export const CropPdfExportViewer = CropPdfInstantExportViewer;
export const CropPdfMarginViewer = CropPdfMarginInspectViewer;
export const CropPdfGizmoViewer = CropPdfBoxGizmoViewer;
export const CropPdfBoxViewer = CropPdfCropBoxApplyViewer;
export const CropPdfZoomViewer = CropPdfZoomOptimizeViewer;
