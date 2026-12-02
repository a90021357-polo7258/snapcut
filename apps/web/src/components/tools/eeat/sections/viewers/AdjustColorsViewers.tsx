// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/AdjustColorsViewers.tsx]
// ⚠️ FROZEN LAYOUT BLOCK: VISUAL DEMO FOR adjust-colors
// Injected by: Antigravity Image Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Palette, 
  Layers, 
  Sparkles, 
  Sliders, 
  Download, 
  ShieldCheck, 
  CheckCircle2,
  Zap,
  Activity,
  Cpu,
  Sun,
  Eye,
  RefreshCw,
  ArrowRight
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

/**
 * [STEP 01] AdjustRawUnpackViewer
 * - 텍스트: 이미지 로드 및 실시간 CSS 미리보기 준비 / 서버 Sharp 색상 보정
 * - 시각화: 브라우저 RAM 내 RGBA 버퍼 언팩, EXIF 메타데이터 태그 보존, DCI-P3 32-bit 부동소수점 버퍼 전개
 */
export const AdjustRawUnpackViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="alpha" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            RAW UNPACK BUFFER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/40 font-mono text-[10px] font-black tracking-wide">
          LIVE PREVIEW READY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/70 shadow-2xl p-4 flex flex-col justify-between">
          {/* 상단 파일 및 색역 정보 */}
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-orange-500/20 text-orange-400 font-mono text-[10px] font-bold border border-orange-500/30">
                DCI-P3 WIDE
              </span>
              <span className="text-zinc-300 font-mono text-[11px] font-medium">RAW_PHOTO_01.CR3</span>
            </div>
            <span className="text-emerald-400 font-mono text-[10px] font-bold flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              SERVER COLOR ENGINE
            </span>
          </div>

          {/* 중앙 RGBA 버퍼 4채널 매트릭스 */}
          <div className="grid grid-cols-4 gap-2 my-2">
            {[
              { label: 'RED CH', val: 'Float32 [0..1]', color: 'border-rose-500/40 bg-rose-500/10 text-rose-400' },
              { label: 'GREEN CH', val: 'Float32 [0..1]', color: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400' },
              { label: 'BLUE CH', val: 'Float32 [0..1]', color: 'border-blue-500/40 bg-blue-500/10 text-blue-400' },
              { label: 'ALPHA CH', val: '1.000 (Opaque)', color: 'border-amber-500/40 bg-amber-500/10 text-amber-400' },
            ].map((ch, idx) => (
              <div key={idx} className={`p-2 rounded-lg border flex flex-col items-center justify-center ${ch.color}`}>
                <span className="font-mono text-[9px] font-extrabold">{ch.label}</span>
                <span className="font-mono text-[8px] text-zinc-400 mt-0.5">{ch.val}</span>
              </div>
            ))}
          </div>

          {/* 하단 EXIF 메타데이터 보존 태그 바 */}
          <div className="flex items-center justify-between bg-black/60 rounded-lg p-2 border border-white/5 font-mono text-[9px] text-zinc-400">
            <span>ISO 100</span>
            <span>f/2.8</span>
            <span>1/500s</span>
            <span>50mm</span>
            <span className="text-orange-400 font-bold">COLOR: DCI-P3</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-orange-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            SHARP COLOR PIPELINE
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-orange-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          SHARP SERVER ENGINE
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] AdjustWebGpuShadersViewer
 * - 텍스트: 서버 Sharp 색상 보정 및 실시간 CSS 미리보기 안내
 * - 시각화: GPU 셰이더 파이프라인, 실시간 픽셀별 RGB 히스토그램 파형 및 부동소수점 스무딩
 */
export const AdjustWebGpuShadersViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="alpha" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SHARP COLOR ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          12 SLIDERS SUPPORTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-emerald-500/30 bg-black/75 shadow-2xl p-4 flex flex-col justify-between">
          {/* 상단 셰이더 상태 */}
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-mono">
            <span className="text-zinc-300 flex items-center gap-1.5 font-bold">
              <Cpu className="w-3.5 h-3.5 text-emerald-400" />
              TONE CURVE PIPELINE
            </span>
            <span className="text-emerald-400 font-bold">BRIGHTNESS · CONTRAST</span>
          </div>

          {/* 중앙 실시간 RGB 히스토그램 및 톤 커브 그래프 */}
          <div className="relative h-[95px] w-full rounded-lg bg-black/90 border border-white/10 p-2.5 flex items-end justify-between overflow-hidden">
            {/* 배경 미세 격자망 */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:16px_16px]" />

            {/* RGB 히스토그램 바 시뮬레이션 */}
            <div className="relative z-10 flex items-end justify-between w-full h-full gap-0.5">
              {[20, 35, 60, 85, 70, 95, 80, 65, 45, 90, 75, 55, 40, 30, 25, 15].map((height, i) => (
                <div key={i} className="flex-1 flex flex-col justify-end items-center h-full gap-0.5">
                  <motion.div 
                    animate={{ height: [`${height * 0.8}%`, `${height}%`, `${height * 0.85}%`] }}
                    transition={{ repeat: Infinity, duration: 2, delay: i * 0.05, ease: 'easeInOut' }}
                    className="w-full bg-gradient-to-t from-emerald-500/40 to-emerald-400 rounded-t-sm"
                  />
                </div>
              ))}
            </div>

            {/* S-Curve 톤 커브 라인 오버레이 */}
            <svg className="absolute inset-0 w-full h-full z-20 pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
              <path 
                d="M 5,90 C 35,85 45,55 55,45 C 65,35 75,15 95,10" 
                fill="none" 
                stroke="#f97316" 
                strokeWidth="2.5" 
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* 하단 셰이더 메트릭스 */}
          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
              S-Curve 톤 매핑
            </span>
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              RGB 부동소수점 계조
            </span>
            <span className="text-white font-bold">빛·색상 12종 조절</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Zap className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            SERVER SHARP COLOR PROCESSING
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          LIVE CSS PREVIEW
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] AdjustZeroLagTuningViewer
 * - 텍스트: 밝기·대비·노출·채도·색온도 슬라이더 및 실시간 CSS 미리보기
 * - 시각화: 노출, 채도, 색온도 슬라이더 미리보기 예시
 */
export const AdjustZeroLagTuningViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="alpha" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            REALTIME SLIDER PREVIEW
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          LIVE CSS PREVIEW
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/60 shadow-2xl flex flex-col justify-between p-3.5">
          {/* 상단 슬라이더 조작 패널 */}
          <div className="space-y-2 bg-black/80 rounded-lg p-2.5 border border-white/10">
            {[
              { label: '노출 (Exposure)', val: '+0.75 EV', percent: '68%', color: 'bg-orange-500' },
              { label: '채도 (Vibrance)', val: '+24%', percent: '62%', color: 'bg-emerald-400' },
              { label: '색온도 (Temp)', val: '5400 K', percent: '54%', color: 'bg-amber-400' },
            ].map((slider, i) => (
              <div key={i} className="flex flex-col gap-1">
                <div className="flex justify-between text-[10px] font-mono">
                  <span className="text-zinc-300 font-bold">{slider.label}</span>
                  <span className="text-white font-black">{slider.val}</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden relative">
                  <motion.div 
                    initial={{ width: '40%' }}
                    animate={{ width: slider.percent }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                    className={`h-full ${slider.color} rounded-full`}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* 하단 스마트 자동 보정 AI 배지 */}
          <div className="flex items-center justify-between bg-black/80 rounded-lg px-3 py-2 border border-rose-500/30">
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-rose-400" />
              <span className="font-mono text-[10px] font-bold text-white">
                SMART AUTO-RESTORE AI
              </span>
            </div>
            <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-mono text-[9px] font-bold border border-rose-500/30">
              SHADOW RECOVERY ON
            </span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Sliders className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            CSS FILTER REALTIME PREVIEW
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-rose-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          PREVIEW: INSTANT CSS
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] AdjustWideGamutViewer
 * - 텍스트: 광색역 DCI-P3 / sRGB 톤 매핑 / ICC 프로파일 자동 정렬 / 화이트 밸런스 뉴트럴 캘리브레이션
 * - 시각화: 광색역 매핑 매트릭스, ICC 프로파일 정합성, 화이트밸런스 5000K 뉴트럴 락온
 */
export const AdjustWideGamutViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="alpha" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            COLOR MATRIX & ICC
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          DCI-P3 / sRGB MAPPED ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-blue-500/30 bg-black/70 shadow-2xl p-4 flex flex-col justify-between">
          {/* 상단 프로파일 매칭 상태 */}
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-mono">
            <span className="text-zinc-300 font-bold flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-blue-400" />
              DISPLAY GAMUT CALIBRATION
            </span>
            <span className="text-blue-400 font-bold">ICC PROFILE ALIGNED</span>
          </div>

          {/* 중앙 광색역 비교 다이어그램 카드 */}
          <div className="grid grid-cols-2 gap-2.5 my-1">
            {/* 표준 sRGB 디바이스 */}
            <div className="p-3 rounded-lg border border-white/10 bg-black/80 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold text-zinc-300">표준 sRGB</span>
                <span className="px-1.5 py-0.2 rounded bg-zinc-800 text-[8px] font-mono text-zinc-400">웹 표준</span>
              </div>
              <div className="my-2 h-8 rounded bg-gradient-to-r from-red-500 via-green-500 to-blue-500 opacity-60 flex items-center justify-center font-mono text-[8px] text-white font-bold">
                72% NTSC 영역
              </div>
              <span className="font-mono text-[9px] text-zinc-400">SNS 웹 브라우징</span>
            </div>

            {/* 전문가용 DCI-P3 디바이스 */}
            <div className="p-3 rounded-lg border border-blue-500/40 bg-blue-500/10 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold text-blue-400">DCI-P3 OLED</span>
                <span className="px-1.5 py-0.2 rounded bg-blue-500/20 text-[8px] font-mono text-blue-300 font-bold">광색역</span>
              </div>
              <div className="my-2 h-8 rounded bg-gradient-to-r from-red-500 via-green-500 to-blue-500 shadow-md flex items-center justify-center font-mono text-[8px] text-white font-bold">
                RGB 채널 0~200 개별 조절
              </div>
              <span className="font-mono text-[9px] text-blue-300 font-medium">아이폰/맥북 레티나</span>
            </div>
          </div>

          {/* 하단 화이트 밸런스 뉴트럴 지표 */}
          <div className="flex items-center justify-between bg-black/60 rounded-lg px-2.5 py-1.5 border border-white/5 font-mono text-[9px]">
            <span className="text-zinc-400 flex items-center gap-1.5">
              <Sun className="w-3 h-3 text-amber-400" />
              화이트 밸런스 캘리브레이션
            </span>
            <span className="text-emerald-400 font-bold">5000K NEUTRAL LOCK ✓</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Palette className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            ICC PROFILE & DISPLAY MATCHING
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-blue-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          CROSS-DEVICE UNIFIED
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] AdjustHdrExportViewer
 * - 텍스트: HTTPS 서버 Sharp 보정 및 다운로드 / 약 1시간 후 자동 삭제
 * - 시각화: 원클릭 다운로드 사출 및 AVIF/WebP/PNG 포맷 선택, 파이프라인 연계 바로가기 칩
 */
export const AdjustHdrExportViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="alpha" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SERVER COLOR EXPORTER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          HTTPS · 1H AUTO DELETE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-amber-500/30 bg-black/80 shadow-2xl p-4 flex flex-col justify-between">
          {/* 상단 사출 준비 완료 상태 */}
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-white font-mono text-[11px] font-bold">READY FOR EXPORT</span>
            </div>
            <span className="text-amber-400 font-mono text-[10px] font-bold">
              HTTPS · 1H DELETE
            </span>
          </div>

          {/* 포맷 선택 3-버튼 칩 */}
          <div className="grid grid-cols-3 gap-2 my-1">
            {[
              { format: 'AVIF', badge: '차세대 초압축', tag: '-78%' },
              { format: 'WebP', badge: '웹 표준 고화질', tag: '-64%' },
              { format: 'PNG', badge: '선명한 보관용', tag: 'SHARP OUT' },
            ].map((fmt, i) => (
              <div 
                key={i} 
                className={`p-2 rounded-lg border text-center flex flex-col items-center justify-between ${
                  i === 0 
                    ? 'border-amber-500/50 bg-amber-500/15 text-amber-400' 
                    : 'border-white/10 bg-black/60 text-zinc-300'
                }`}
              >
                <span className="font-mono text-[11px] font-black">{fmt.format}</span>
                <span className="font-mono text-[8px] text-zinc-400">{fmt.badge}</span>
                <span className="font-mono text-[9px] font-bold text-amber-400 mt-1">{fmt.tag}</span>
              </div>
            ))}
          </div>

          {/* 파이프라인 연속 연계 칩 */}
          <div className="flex items-center justify-between bg-black/70 rounded-lg p-2 border border-white/10">
            <span className="font-mono text-[9px] text-zinc-400 flex items-center gap-1">
              다음 작업 연계:
            </span>
            <div className="flex items-center gap-1.5 font-mono text-[9px]">
              <span className="px-2 py-0.5 rounded bg-orange-500/20 text-orange-400 border border-orange-500/30 flex items-center gap-1 font-bold">
                배경 제거 <ArrowRight className="w-2.5 h-2.5" />
              </span>
              <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center gap-1 font-bold">
                리사이즈 <ArrowRight className="w-2.5 h-2.5" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Download className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            HTTPS EXPORT · AUTO DELETE
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-amber-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          HTTPS SERVER · AUTO DELETE (~1H)
        </div>
      </div>
    </div>
  );
};
