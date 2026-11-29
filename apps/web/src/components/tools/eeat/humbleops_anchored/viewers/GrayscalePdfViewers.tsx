// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/GrayscalePdfViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR grayscale-pdf
// Injected by: Antigravity Universal PDF Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Palette, 
  FileText, 
  Sliders, 
  Layers, 
  Download, 
  CheckCircle2, 
  Printer, 
  Sparkles, 
  Droplet, 
  FileCheck 
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] GrayscalePdfColorDetectViewer
 * - 텍스트: 컬러 PDF 문서 보안 격리 마운트 및 CMYK/RGB 4색 객체 스캔.
 * - 시각화: 2026_신제품카탈로그_컬러.pdf (16 Pages) 42개 고화질 이미지 & 85개 벡터 요소의 컬러 프로파일 감지
 */
export const GrayscalePdfColorDetectViewer: React.FC = () => {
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
          <Palette className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            COLOR PROFILE DETECTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          CMYK 4-COLOR FOUND (127 ITEMS)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-rose-400" />
              2026_신제품카탈로그_컬러판.pdf
            </span>
            <span className="font-mono text-[10px] text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/30">
              FULL COLOR
            </span>
          </div>

          {/* 컬러 분포 통계 */}
          <div className="space-y-1.5 my-auto">
            <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-[11px] text-slate-300 font-medium">DeviceCMYK 이미지 객체</span>
              <span className="font-mono text-[10px] text-rose-400 font-bold bg-rose-500/20 px-2 py-0.5 rounded border border-rose-500/30">
                42개 (34.2 MB)
              </span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-[11px] text-slate-300 font-medium">RGB / Spot Color 벡터 패스</span>
              <span className="font-mono text-[10px] text-amber-400 font-bold bg-amber-500/20 px-2 py-0.5 rounded border border-amber-500/30">
                85개 (컬러 도형/텍스트)
              </span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-[11px] text-slate-300 font-medium">예상 토너 소모 지수</span>
              <span className="font-mono text-[10px] text-rose-400 font-bold">
                100% (고비용 인쇄)
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">모노크롬 변환 적합도</span>
            <span className="text-emerald-400 font-bold">READY (BT.709 LUMINANCE)</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">컬러 노드</div>
          <div className="text-xs font-black font-mono text-rose-400 mt-0.5">127 NODES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-amber-300">색상 채널</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">4 CH (CMYK)</div>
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
 * [STEP 02] GrayscalePdfLuminanceCurveViewer
 * - 텍스트: ITU-R BT.709 표준 휘도 공식 기반 K-100% 모노크롬 톤 맵핑.
 * - 시각화: Y = 0.2126 R + 0.7152 G + 0.0722 B 가중치 커브를 적용한 최적 흑백 계조 표현
 */
export const GrayscalePdfLuminanceCurveViewer: React.FC = () => {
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
            BT.709 LUMINANCE TONE CURVE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          256 SHADES OF GRAY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              계조 표현 매핑 (256단계 그레이스케일)
            </span>
            <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              GAMMA 2.2 CORRECTION
            </span>
          </div>

          {/* 그레이스케일 그라디언트 바 & 수식 */}
          <div className="space-y-2.5 my-auto">
            <div className="w-full h-5 rounded-lg bg-gradient-to-r from-black via-slate-500 to-white border border-white/20 shadow-inner" />

            <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5 font-mono text-[10px] space-y-1">
              <div className="flex justify-between text-amber-300">
                <span>공식: Y = 0.2126R + 0.7152G + 0.0722B</span>
                <span className="text-emerald-400">APPLIED</span>
              </div>
              <div className="text-slate-400 text-[9px]">
                인간 시각의 녹색 민감도(71.5%)를 반영한 선명한 명암 대비 유지
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">텍스트 윤곽선 보존</span>
            <span className="text-amber-300 font-bold">100% CRISP BLACK (K-100%)</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">계조 단계</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">8-BIT (256 LVL)</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-amber-300">감마 보정</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">2.2 CURVE</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">인쇄 대비도</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">HIGH CONTRAST</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] GrayscalePdfSeparationViewer
 * - 텍스트: DeviceCMYK ➔ DeviceGray 단일 채널 변환 시각화.
 * - 시각화: C(시안), M(마젠타), Y(옐로우) 분판 플레이트 100% 소거, 오직 K(블랙) 단일 플레이트만 남김
 */
export const GrayscalePdfSeparationViewer: React.FC = () => {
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
            DEVICEGRAY PLATE SEPARATION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          1-CHANNEL MONOCHROME
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              4색 인쇄 분판 ➔ 1색 단일화 상태
            </span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
              PURIFIED
            </span>
          </div>

          {/* CMYK 4대 분판 플레이트 상태 */}
          <div className="grid grid-cols-4 gap-2 my-auto">
            <div className="p-2 rounded-xl bg-white/[0.02] border border-white/5 text-center">
              <span className="text-[10px] font-bold text-slate-500 block">Cyan (C)</span>
              <span className="font-mono text-xs font-bold text-slate-500 mt-1 block">0%</span>
              <span className="text-[9px] text-rose-400 mt-0.5 block">STRIPPED</span>
            </div>
            <div className="p-2 rounded-xl bg-white/[0.02] border border-white/5 text-center">
              <span className="text-[10px] font-bold text-slate-500 block">Magenta (M)</span>
              <span className="font-mono text-xs font-bold text-slate-500 mt-1 block">0%</span>
              <span className="text-[9px] text-rose-400 mt-0.5 block">STRIPPED</span>
            </div>
            <div className="p-2 rounded-xl bg-white/[0.02] border border-white/5 text-center">
              <span className="text-[10px] font-bold text-slate-500 block">Yellow (Y)</span>
              <span className="font-mono text-xs font-bold text-slate-500 mt-1 block">0%</span>
              <span className="text-[9px] text-rose-400 mt-0.5 block">STRIPPED</span>
            </div>
            <div className="p-2 rounded-xl bg-cyan-500/15 border-2 border-cyan-400 text-center shadow-lg">
              <span className="text-[10px] font-bold text-cyan-300 block">Key (K)</span>
              <span className="font-mono text-xs font-black text-white mt-1 block">100%</span>
              <span className="text-[9px] text-cyan-300 font-bold mt-0.5 block">ACTIVE</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">색공간 치환</span>
            <span className="text-cyan-400 font-bold">/DeviceCMYK ➔ /DeviceGray REPLACED</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">활성 분판</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">1 PLATE (K)</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-cyan-300">소거 분판</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">3 PLATES (CMY)</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">인쇄 표준</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">1-BIT COMPAT</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] GrayscalePdfTonerSavingViewer
 * - 텍스트: 인쇄 토너 소모량 80% 절감 및 문서 용량 -42% 경량화.
 * - 시각화: 컬러 잉크 비용 대비 80% 절감 게이지 및 34.2 MB ➔ 19.8 MB 파일 크기 다이어트
 */
export const GrayscalePdfTonerSavingViewer: React.FC = () => {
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
          <Droplet className="w-3.5 h-3.5 text-purple-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            TONER & INK ECONOMY PROJECTION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          80% INK SAVED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              토너 비용 절감 및 용량 최적화 분석
            </span>
            <span className="font-mono text-[10px] text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/30">
              ECO MODE
            </span>
          </div>

          {/* 절감 수치 카드 */}
          <div className="grid grid-cols-2 gap-3 my-auto">
            <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
              <span className="text-[10px] text-slate-400 block font-mono">인쇄 토너/잉크 소모</span>
              <div className="text-xl font-black font-mono text-emerald-400 mt-1">-80.0%</div>
              <span className="text-[9px] text-slate-400 block">컬러 카트리지 소모 0</span>
            </div>

            <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/30 space-y-1">
              <span className="text-[10px] text-purple-300 block font-mono">파일 용량 다이어트</span>
              <div className="text-xl font-black font-mono text-white mt-1">-42.1%</div>
              <span className="text-[9px] text-purple-300 block">34.2 MB ➔ 19.8 MB</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">대량 인쇄 적합도</span>
            <span className="text-purple-300 font-bold">COST MINIMIZED FOR MASS PRINT</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">토너 절감</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">80% 절약</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">최적화 크기</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">19.8 MB</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">처리 속도</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">HTTPS · ~1H</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] GrayscalePdfInstantExportViewer
 * - 텍스트: 인쇄 최적화 K-100% 모노크롬 PDF 즉시 사출.
 * - 시각화: 그레이스케일 완결 인증 배지, 원클릭 사출 다운로드
 */
export const GrayscalePdfInstantExportViewer: React.FC = () => {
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
            MONOCHROME PDF READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          PRINT OPTIMIZED (DEVICEGRAY)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Printer className="w-4 h-4 text-emerald-400" />
              신제품카탈로그_흑백인쇄용_완료.pdf
            </span>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/40 font-bold">
              K-100%
            </span>
          </div>

          {/* 인증 배지 및 스펙 */}
          <div className="space-y-2 py-1">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                ITU-R BT.709 휘도 공식 모노크롬 변환
              </span>
              <span className="font-mono font-bold text-emerald-400">PASSED</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Printer className="w-3.5 h-3.5 text-cyan-400" />
                단일 블랙(K) 플레이트 인쇄 호환
              </span>
              <span className="font-mono font-bold text-cyan-400">1-CHANNEL</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Droplet className="w-3.5 h-3.5 text-purple-400" />
                인쇄 토너 소모량 80% 절약
              </span>
              <span className="font-mono font-bold text-purple-400">-80% SAVED</span>
            </div>
          </div>

          <div className="pt-2">
            <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs tracking-wider shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer">
              <Download className="w-4 h-4" />
              흑백 PDF 원클릭 다운로드
            </button>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">변환 크기</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">19.8 MB</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">토너 절약</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">80% SAVE</div>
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
export const GrayscalePdfExportViewer = GrayscalePdfInstantExportViewer;
export const GrayscalePdfColorViewer = GrayscalePdfColorDetectViewer;
export const GrayscalePdfCurveViewer = GrayscalePdfLuminanceCurveViewer;
export const GrayscalePdfSeparationViewerAlias = GrayscalePdfSeparationViewer;
export const GrayscalePdfTonerViewer = GrayscalePdfTonerSavingViewer;
