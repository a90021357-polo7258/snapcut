// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/CompressPdfViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR compress-pdf
// Injected by: Antigravity Universal PDF Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Minimize2, 
  FileText, 
  Sliders, 
  Sparkles, 
  Download, 
  CheckCircle2, 
  Zap, 
  HardDrive, 
  Cpu, 
  FileCheck 
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] CompressPdfBloatScanViewer
 * - 텍스트: 대용량 PDF 파일 보안 격리 마운트 및 비대한 이미지/폰트 바이트 분석.
 * - 시각화: 48.6 MB (60 Pages) 원본 문서의 비대 요소(고해상도 이미지 38.2 MB, 중복 폰트 6.4 MB) 감지
 */
export const CompressPdfBloatScanViewer: React.FC = () => {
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
          <HardDrive className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PDF BLOAT RADAR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          48.6 MB (OVERSIZED)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-rose-400" />
              2026_제품카탈로그_인쇄용_고해상도.pdf
            </span>
            <span className="font-mono text-[10px] text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/30">
              60 PAGES
            </span>
          </div>

          {/* 용량 점유 분석 바 */}
          <div className="space-y-2 my-auto">
            <div className="flex justify-between text-[11px] text-slate-300">
              <span>바이트 점유 구성</span>
              <span className="font-mono text-rose-400 font-bold">48.6 MB TOTAL</span>
            </div>
            
            <div className="w-full h-3.5 rounded-full bg-slate-800 overflow-hidden flex shadow-inner">
              <div className="w-[78%] h-full bg-rose-500" title="고화질 이미지 38.2 MB (78%)" />
              <div className="w-[13%] h-full bg-amber-500" title="중복 서체 6.4 MB (13%)" />
              <div className="w-[9%] h-full bg-blue-500" title="텍스트/벡터 4.0 MB (9%)" />
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-1">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-500 inline-block" /> 이미지 78%</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500 inline-block" /> 서체 13%</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500 inline-block" /> 벡터 9%</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">다이어트 잠재력</span>
            <span className="text-rose-400 font-bold">UP TO -91.3% COMPRESSION POSSIBLE</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">현재 용량</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">48.6 MB</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-rose-300">이미지 스트림</div>
          <div className="text-xs font-black font-mono text-rose-400 mt-0.5">142 IMAGES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">스캔 환경</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">HTTPS · ~1H</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] CompressPdfQualitySliderViewer
 * - 텍스트: 3대 압축 프리셋 선택 및 화질/용량 최적 밸런스 설정.
 * - 시각화: 극대화(-91.3%), 권장(-78.5%), 최소(-52.0%) 프리셋 전환 UI
 */
export const CompressPdfQualitySliderViewer: React.FC = () => {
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
          <Sliders className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            COMPRESSION PRESET SELECTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          ULTRA DIET SELECTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              압축 프리셋 모드
            </span>
            <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              ESTIMATED: 4.2 MB
            </span>
          </div>

          {/* 3대 프리셋 카드 */}
          <div className="grid grid-cols-3 gap-2 my-auto">
            {/* 극대화 압축 (선택됨) */}
            <div className="p-2.5 rounded-xl bg-amber-500/15 border-2 border-amber-400 text-center relative overflow-hidden shadow-lg">
              <div className="text-[11px] font-bold text-amber-300">극대화 압축</div>
              <div className="text-base font-black font-mono text-white mt-0.5">-91.3%</div>
              <div className="text-[10px] font-mono text-emerald-400 font-bold mt-1">4.2 MB</div>
              <div className="text-[9px] text-slate-400 mt-0.5">이메일/웹 제출</div>
            </div>

            {/* 권장 압축 */}
            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-center">
              <div className="text-[11px] font-medium text-slate-300">권장 압축</div>
              <div className="text-base font-bold font-mono text-slate-200 mt-0.5">-78.5%</div>
              <div className="text-[10px] font-mono text-slate-300 font-bold mt-1">10.4 MB</div>
              <div className="text-[9px] text-slate-400 mt-0.5">화면/열람용</div>
            </div>

            {/* 최소 압축 */}
            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-center">
              <div className="text-[11px] font-medium text-slate-300">최소 압축</div>
              <div className="text-base font-bold font-mono text-slate-200 mt-0.5">-52.0%</div>
              <div className="text-[10px] font-mono text-slate-300 font-bold mt-1">23.3 MB</div>
              <div className="text-[9px] text-slate-400 mt-0.5">고화질 인쇄용</div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">목표 리샘플링 DPI</span>
            <span className="text-amber-300 font-bold">144 DPI WEB OPTIMIZED</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">압축 절감량</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">-44.4 MB</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-amber-300">예상 사출 크기</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">4.2 MB</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">압축률</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">11.5x REDUCE</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] CompressPdfDpiDownsampleViewer
 * - 텍스트: 고해상도 이미지 리샘플링 & 텍스트 벡터 글리프 100% 무손실 보존.
 * - 시각화: 이미지는 300 DPI ➔ 144 DPI로 축소되나 텍스트 글리프는 100% 샤프니스 유지
 */
export const CompressPdfDpiDownsampleViewer: React.FC = () => {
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
          <Zap className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            VECTOR CRISP PRESERVATION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          TEXT VECTOR PRESERVED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              시각적 품질 검증 매트릭스
            </span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
              SMART SUBSAMPLING
            </span>
          </div>

          {/* 비교 매트릭스 */}
          <div className="grid grid-cols-2 gap-2 my-auto">
            {/* 비트맵 이미지 리샘플링 */}
            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
              <span className="text-[11px] font-bold text-slate-300 block">비트맵 래스터 이미지</span>
              <div className="text-[10px] text-slate-400 space-y-0.5 font-mono">
                <div>원래: 300 DPI (38.2 MB)</div>
                <div className="text-cyan-400 font-bold">압축: 144 DPI (3.1 MB)</div>
                <div className="text-emerald-400">지각 품질 지수: 98.4%</div>
              </div>
            </div>

            {/* 벡터 텍스트 보존 */}
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 space-y-1">
              <span className="text-[11px] font-bold text-cyan-300 block">텍스트 글리프 / 폰트</span>
              <div className="text-[10px] text-slate-300 space-y-0.5 font-mono">
                <div>글꼴 재인코딩 ❌</div>
                <div className="text-emerald-400 font-bold">윤곽선 벡터 최대한 유지</div>
                <div className="text-cyan-300">확대 시 깨짐 0.00%</div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">압축 알고리즘</span>
            <span className="text-cyan-400 font-bold">JPEG 85% + Deflate Stream Blend</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">텍스트 가독성</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">SHARP VECTOR</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-cyan-300">이미지 절감</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">-92.0%</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">벡터 폰트</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">UNTOUCHED</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] CompressPdfFlateOptimizeViewer
 * - 텍스트: FlateDecode 재압축 및 미사용 고스트 객체 영구 제거.
 * - 시각화: 중복 임베디드 폰트 서브셋화 및 고스트 메타데이터 퍼지
 */
export const CompressPdfFlateOptimizeViewer: React.FC = () => {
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
          <Cpu className="w-3.5 h-3.5 text-purple-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            BINARY FLATE OPTIMIZER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          DEAD OBJECTS PURGED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              바이너리 스트림 구조 최적화
            </span>
            <span className="font-mono text-[10px] text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/30">
              DEFLATE LEVEL 9
            </span>
          </div>

          {/* 청소 항목 리스트 */}
          <div className="space-y-1.5 my-auto font-mono text-[10px]">
            <div className="flex justify-between items-center p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-slate-300">중복 서체 글리프 서브셋(Subset)화</span>
              <span className="text-purple-400 font-bold">-5.2 MB 절감</span>
            </div>
            <div className="flex justify-between items-center p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-slate-300">미참조 고스트 객체(Dead Objects) 제거</span>
              <span className="text-purple-400 font-bold">18개 삭제</span>
            </div>
            <div className="flex justify-between items-center p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-slate-300">크로스레퍼런스(xref) 스트림 압축 인덱싱</span>
              <span className="text-emerald-400 font-bold">OPTIMIZED</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">PDF 버전 규격 유지</span>
            <span className="text-purple-300 font-bold">PDF 1.7 (ISO 32000-1)</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">스트림 재압축</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">LEVEL 9</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">삭제 객체</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">18 NODES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">처리 속도</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">0.08s FAST</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] CompressPdfInstantExportViewer
 * - 텍스트: 48.6 MB ➔ 4.2 MB (-91.3%) 초경량 무손실 압축 완결 PDF 즉시 사출.
 * - 시각화: 압축 완료 인증 배지, 원클릭 사출 다운로드
 */
export const CompressPdfInstantExportViewer: React.FC = () => {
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
            COMPRESSED PDF READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          -91.3% COMPRESSION ACHIEVED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Minimize2 className="w-4 h-4 text-emerald-400" />
              제품카탈로그_초경량최적화_완료.pdf
            </span>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/40 font-bold">
              4.2 MB
            </span>
          </div>

          {/* 인증 배지 및 스펙 */}
          <div className="space-y-2 py-1">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                용량 절감 성과 (48.6 MB ➔ 4.2 MB)
              </span>
              <span className="font-mono font-bold text-emerald-400">-91.3% DOWN</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Zap className="w-3.5 h-3.5 text-cyan-400" />
                텍스트 벡터 글리프 최대한 보존
              </span>
              <span className="font-mono font-bold text-cyan-400">CRISP TEXT</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                이메일 첨부 및 웹 공유 가능 규격
              </span>
              <span className="font-mono font-bold text-amber-400">&lt; 10 MB PASSED</span>
            </div>
          </div>

          <div className="pt-2">
            <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs tracking-wider shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer">
              <Download className="w-4 h-4" />
              압축 PDF 원클릭 다운로드
            </button>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">최종 용량</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">4.2 MB</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">절감률</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">-91.3%</div>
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
export const CompressPdfExportViewer = CompressPdfInstantExportViewer;
export const CompressPdfScanViewer = CompressPdfBloatScanViewer;
export const CompressPdfQualityViewer = CompressPdfQualitySliderViewer;
export const CompressPdfDpiViewer = CompressPdfDpiDownsampleViewer;
export const CompressPdfFlateViewer = CompressPdfFlateOptimizeViewer;
