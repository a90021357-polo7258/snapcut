// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/FaviconViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR favicon
// Injected by: Antigravity Multi-Platform Favicon & App Icon Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Globe, 
  Layers, 
  Sparkles, 
  Sliders, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  ShieldCheck, 
  Smartphone, 
  Monitor, 
  FileCode,
  LayoutGrid
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const FAVICON_LOGO = '/assets/showcase/favicon_logo_sample.png';

/**
 * [STEP 01] FaviconAnalyzeViewer
 * - 텍스트: 인메모리 원본 벡터/비트맵 알파 투명도 분석
 * - 시각화: 32비트 RGBA 알파 투명도 바둑판 및 1:1 정사각형 센터링 경계선 계측
 */
export const FaviconAnalyzeViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ALPHA MASK & BOUNDS PARSER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          RGBA 32-BIT TRANSPARENT OK
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 투명 체커보드 및 1:1 바운딩 박스 */}
            <div className="relative w-[100px] h-[100px] rounded-xl overflow-hidden border-2 border-indigo-400 shadow-2xl bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:8px_8px] flex items-center justify-center p-2">
              <img src={FAVICON_LOGO} alt="Favicon Master" className="w-full h-full object-contain" />

              {/* 1:1 센터 십자선 */}
              <div className="absolute inset-y-0 left-1/2 w-[1px] bg-indigo-400/50" />
              <div className="absolute inset-x-0 top-1/2 h-[1px] bg-indigo-400/50" />

              {/* 코너 앵커 마크 */}
              <div className="absolute top-1 left-1 w-2 h-2 border-t-2 border-l-2 border-indigo-300" />
              <div className="absolute top-1 right-1 w-2 h-2 border-t-2 border-r-2 border-indigo-300" />
              <div className="absolute bottom-1 left-1 w-2 h-2 border-b-2 border-l-2 border-indigo-300" />
              <div className="absolute bottom-1 right-1 w-2 h-2 border-b-2 border-r-2 border-indigo-300" />
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-indigo-400 text-indigo-300 font-mono text-[8px] flex items-center gap-1">
              <Layers className="w-3 h-3 text-indigo-400" />
              <span>1:1 SQUARE CENTERING</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px]">
              ALPHA CHANNEL PRESERVED
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">ALPHA CHANNEL</span>
              <span className="font-black text-indigo-400">32-bit RGBA</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">ASPECT RATIO</span>
              <span className="font-black text-white">1:1 EXACT</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">PARSE SPEED</span>
              <span className="font-black text-emerald-400">0.01s BUFFER</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-indigo-400 animate-spin" style={{ animationDuration: '6s' }} />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              로고 투명 알파 채널 및 1:1 정사각 바운드 분석 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-indigo-300 font-mono text-xs font-semibold">
            <Zap className="w-3.5 h-3.5" />
            <span>SVG PARSED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] FaviconRescaleViewer
 * - 텍스트: 란초스(Lanczos-3) 고품질 서브픽셀 다운샘플링
 * - 시각화: 16×16, 32×32, 48×48, 180×180, 192×192, 512×512 6대 규격 멀티 해상도 매트릭스 덱
 */
export const FaviconRescaleViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            LANCZOS-3 MULTI-RESOLUTION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          6 SIZES GENERATED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 6대 규격 매트릭스 */}
            <div className="grid grid-cols-6 gap-2 items-end p-2">
              {[
                { size: 16, label: '16px', h: 22 },
                { size: 32, label: '32px', h: 32 },
                { size: 48, label: '48px', h: 42 },
                { size: 180, label: '180px', h: 54 },
                { size: 192, label: '192px', h: 64 },
                { size: 512, label: '512px', h: 76 },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.3 }}
                  className="flex flex-col items-center gap-1"
                >
                  <div 
                    className="rounded bg-black border border-cyan-400/70 p-1 flex items-center justify-center shadow-lg"
                    style={{ width: `${item.h}px`, height: `${item.h}px` }}
                  >
                    <img src={FAVICON_LOGO} alt={item.label} className="w-full h-full object-contain" />
                  </div>
                  <span className="font-mono text-[7px] text-cyan-300 font-bold">{item.label}</span>
                </motion.div>
              ))}
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-cyan-400 text-cyan-300 font-mono text-[8px] flex items-center gap-1">
              <LayoutGrid className="w-3 h-3 text-cyan-400" />
              <span>SUBPIXEL SCALING MATRIX</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px]">
              CRISP EDGES AT 16PX
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">INTERPOLATION</span>
              <span className="font-black text-cyan-400">LANCZOS-3</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">SCALES</span>
              <span className="font-black text-white">16px ~ 512px</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">BLURRING</span>
              <span className="font-black text-emerald-400">SHARP PNG</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              16px부터 512px까지 란초스-3 서브픽셀 멀티 다운샘플링 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-cyan-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>6 SIZES READY</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] FaviconIcoPackViewer
 * - 텍스트: 단일 .ico 파일 내 다중 레이어 비트맵 임베딩
 * - 시각화: 16px, 32px, 48px 비트맵이 단일 favicon.ico 바이너리 컨테이너로 합성 패킹되는 과정
 */
export const FaviconIcoPackViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            MULTI-LAYER ICO CONTAINER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          FAVICON.ICO [16/32/48PX PACKED]
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* ICO 컨테이너 레이어 덱 */}
            <div className="relative w-[180px] h-[95px] rounded-xl overflow-hidden border-2 border-purple-400/80 bg-black/90 p-2 shadow-2xl flex items-center justify-between">
              <div className="flex flex-col gap-1 font-mono text-[8px]">
                <div className="flex items-center gap-1.5 text-purple-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                  <span>LAYER 1: 16×16 (탭)</span>
                </div>
                <div className="flex items-center gap-1.5 text-purple-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                  <span>LAYER 2: 32×32 (레티나)</span>
                </div>
                <div className="flex items-center gap-1.5 text-purple-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                  <span>LAYER 3: 48×48 (작업표시줄)</span>
                </div>
              </div>

              <div className="relative w-[50px] h-[50px] rounded-lg border border-purple-400/50 bg-slate-900 flex items-center justify-center">
                <img src={FAVICON_LOGO} alt="Ico" className="w-[36px] h-[36px] object-contain" />
                <span className="absolute -bottom-2 px-1 rounded bg-purple-500 text-[6px] font-mono text-white font-black">
                  .ICO
                </span>
              </div>

              {/* 레이저 패킹 빔 */}
              <motion.div 
                className="absolute inset-y-0 w-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent shadow-[0_0_8px_#c084fc]"
                animate={{ left: ['5%', '95%', '5%'] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-purple-400 text-purple-300 font-mono text-[8px] flex items-center gap-1">
              <Layers className="w-3 h-3 text-purple-400" />
              <span>BINARY ICO STRUCT</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px]">
              PNG-COMPRESSED ICO
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">FILE TYPE</span>
              <span className="font-black text-purple-400">FAVICON.ICO</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">COMPATIBILITY</span>
              <span className="font-black text-white">ALL BROWSERS</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">CONTAINER SIZE</span>
              <span className="font-black text-emerald-400">~14.2 KB</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-purple-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              단일 .ico 파일 내 16/32/48px 멀티 레이어 패킹 조립 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-purple-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>ICO PACKED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] FaviconManifestViewer
 * - 텍스트: PWA manifest.json 및 HTML head 메타태그 자동 생성
 * - 시각화: `<link rel="icon">` 및 `site.webmanifest` 실시간 코드 생성 및 원클릭 복사 스니펫
 */
export const FaviconManifestViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PWA MANIFEST & HTML HEAD TAGS
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          WEB STANDARD COMPLIANT
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-[#0d1117] p-2.5 flex flex-col justify-between font-mono text-[8px]">
            <div className="space-y-1 text-slate-300">
              <div className="text-emerald-400 font-bold">&lt;!-- Favicons & PWA Tags --&gt;</div>
              <div>&lt;<span className="text-cyan-300">link</span> <span className="text-amber-300">rel</span>="icon" <span className="text-amber-300">href</span>="/favicon.ico" <span className="text-amber-300">sizes</span>="any"&gt;</div>
              <div>&lt;<span className="text-cyan-300">link</span> <span className="text-amber-300">rel</span>="icon" <span className="text-amber-300">href</span>="/icon.svg" <span className="text-amber-300">type</span>="image/svg+xml"&gt;</div>
              <div>&lt;<span className="text-cyan-300">link</span> <span className="text-amber-300">rel</span>="apple-touch-icon" <span className="text-amber-300">href</span>="/apple-touch-icon.png"&gt;</div>
              <div>&lt;<span className="text-cyan-300">link</span> <span className="text-amber-300">rel</span>="manifest" <span className="text-amber-300">href</span>="/site.webmanifest"&gt;</div>
              <div className="text-slate-400">&lt;<span className="text-cyan-300">meta</span> <span className="text-amber-300">name</span>="theme-color" <span className="text-amber-300">content</span>="#ffffff"&gt;</div>
            </div>

            <div className="w-full flex items-center justify-between pt-1 border-t border-white/10 text-slate-400 text-[7px]">
              <span>MANIFEST.JSON INCLUDED</span>
              <span className="text-amber-400 font-bold">READY TO COPY</span>
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">TAG FORMAT</span>
              <span className="font-black text-amber-400">HTML5 HEAD</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">PWA SUPPORT</span>
              <span className="font-black text-white">MANIFEST.JSON</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">THEME COLOR</span>
              <span className="font-black text-emerald-400">MOBILE SYNC</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              웹 표준 HTML 메타태그 및 PWA manifest.json 코드 생성 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-amber-300 font-mono text-xs font-semibold">
            <FileCode className="w-3.5 h-3.5" />
            <span>COPY READY</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] FaviconInstantExportViewer
 * - 텍스트: 올인원 파비콘 패키지 파일 즉시 저장
 * - 시각화: 크롬 탭(16px/32px) + 모바일 홈 화면(180px) + 작업표시줄 라이브 시뮬레이터 및 ZIP 사출
 */
export const FaviconInstantExportViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            FAVICON SUITE EXPORT READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          favicon_package.zip
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center gap-2 p-2">
            {/* 크롬 브라우저 탭 시뮬레이터 */}
            <div className="flex-1 h-[80px] rounded-lg border border-white/20 bg-[#1e293b] p-2 flex flex-col justify-between shadow-lg">
              <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-[#0f172a] border border-white/10">
                <img src={FAVICON_LOGO} alt="Tab Favicon" className="w-3.5 h-3.5 object-contain" />
                <span className="font-mono text-[7px] text-slate-200 truncate">My WebApp Tab</span>
              </div>
              <div className="flex items-center gap-1 text-[6px] font-mono text-slate-400">
                <Monitor className="w-2.5 h-2.5" />
                <span>DESKTOP TAB 16px</span>
              </div>
            </div>

            {/* 모바일 홈 화면 시뮬레이터 */}
            <div className="w-[85px] h-[80px] rounded-lg border border-white/20 bg-[#0f172a] p-2 flex flex-col items-center justify-center gap-1 shadow-lg">
              <div className="w-7 h-7 rounded-lg overflow-hidden shadow-md">
                <img src={FAVICON_LOGO} alt="Mobile Icon" className="w-full h-full object-cover" />
              </div>
              <span className="font-mono text-[6px] text-slate-300">Web App</span>
              <div className="flex items-center gap-0.5 text-[5px] font-mono text-slate-400">
                <Smartphone className="w-2 h-2" />
                <span>IOS/PWA 180px</span>
              </div>
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-rose-400 text-rose-300 font-mono text-[8px] flex items-center gap-1">
              <Download className="w-3 h-3 text-rose-400" />
              <span>ALL-IN-ONE ZIP ARCHIVE</span>
            </div>
          </div>

          {/* 메타데이터 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">TOTAL FILES</span>
              <span className="font-black text-rose-400">8 ASSETS</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">PACKAGE</span>
              <span className="font-black text-white">ZIP BUNDLE</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">EXPORT TIME</span>
              <span className="font-black text-emerald-400">0.003s INSTANT</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-rose-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              전 플랫폼 호환 올인원 파비콘 패키지 ZIP 즉시 저장 가능
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-rose-300 font-mono text-xs font-semibold">
            <Download className="w-3.5 h-3.5" />
            <span>SAVE FAVICON ZIP</span>
          </div>
        </div>
      </div>
    </div>
  );
};
