// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/OptimizeForWebViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR optimize-for-web
// Injected by: Antigravity Next-Gen WebP/AVIF Web Performance Optimizer Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  Gauge, 
  FileCheck, 
  Download, 
  CheckCircle2, 
  ShieldCheck, 
  Sliders, 
  Layers, 
  Cpu, 
  Globe, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const SAMPLE_WEB_BANNER_IMG = 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80';

/**
 * [STEP 01] OptimizeWebAnalyzeViewer
 * - 텍스트: 원본 인코딩 프로파일 및 색상 공간 정밀 분석.
 * - 시각화: 8.4MB 고용량 무거운 원본 이미지의 픽셀 헤더, 비트레이트, 로딩 지연 진단
 */
export const OptimizeWebAnalyzeViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="stamp" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            WEB ASSET ANALYZER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          8.4 MB · HIGH LATENCY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900">
            <img src={SAMPLE_WEB_BANNER_IMG} alt="Web Banner" className="w-full h-full object-cover" />

            {/* 레이더 스캔라인 */}
            <motion.div
              animate={{ y: ['0%', '100%', '0%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-rose-400 to-transparent shadow-[0_0_8px_#fb7185] pointer-events-none"
            />

            {/* 좌상단 진단 경고 칩 */}
            <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 font-mono text-[8px] text-rose-300 border border-rose-500/40 flex items-center gap-1.5">
              <Gauge className="w-3 h-3 text-rose-400" />
              <span>PageSpeed Score: 42/100 (Slow FCP)</span>
            </div>

            {/* 우하단 진단 결과 */}
            <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 font-mono text-[7px] text-slate-300 border border-white/10">
              Legacy JPG · 8,421 KB
            </div>
          </div>

          <div className="mt-2 px-2 py-1 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">Diagnosis Target:</span>
            <span className="text-rose-300 font-bold">Uncompressed JPEG (Needs Next-Gen Transcode)</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">CURRENT FORMAT</span>
          <span className="font-mono text-xs font-bold text-white">LEGACY JPEG</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">RAW FILE SIZE</span>
          <span className="font-mono text-xs font-bold text-rose-400">8.4 MB (HEAVY)</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">PARSING TIME</span>
          <span className="font-mono text-xs font-bold text-cyan-400">SERVER PROCESSED</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] OptimizeWebNextGenViewer
 * - 텍스트: WebP / AVIF 모던 웹 표준 포맷 인코딩.
 * - 시각화: WebP(-82%) vs AVIF(-91%) 모던 포맷 압축 비교 및 즉시 인코딩 전환
 */
export const OptimizeWebNextGenViewer: React.FC = () => {
  const [targetFormat, setTargetFormat] = useState<'webp' | 'avif'>('webp');

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="stamp" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            NEXT-GEN TRANSCODER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide uppercase">
          {targetFormat === 'webp' ? '-84.5% WEBP' : '-91.2% AVIF'}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 flex items-center justify-between p-3">
            <img src={SAMPLE_WEB_BANNER_IMG} alt="Background" className="absolute inset-0 w-full h-full object-cover brightness-60" />

            {/* 비교 카드 덱 */}
            <div className="relative z-10 w-full flex items-center justify-between gap-3">
              {/* 원본 카드 */}
              <div className="flex-1 p-2.5 rounded-xl bg-black/75 border border-white/10 text-center">
                <span className="font-mono text-[8px] text-slate-400 uppercase">ORIGINAL JPG</span>
                <div className="text-white text-base font-black my-0.5">8.4 MB</div>
                <span className="px-1.5 py-0.2 rounded bg-rose-500/20 text-rose-300 font-mono text-[7px]">100% SIZE</span>
              </div>

              {/* 전환 화살표 */}
              <div className="flex flex-col items-center justify-center shrink-0">
                <ArrowRight className="w-4 h-4 text-cyan-400" />
                <span className="text-[7px] font-mono text-cyan-300 font-bold mt-0.5">SHARP</span>
              </div>

              {/* 최적화 카드 */}
              <div className="flex-1 p-2.5 rounded-xl bg-black/85 border border-cyan-400/60 text-center shadow-lg shadow-cyan-500/20">
                <span className="font-mono text-[8px] text-cyan-300 font-bold uppercase">{targetFormat.toUpperCase()} COMPRESSED</span>
                <div className="text-emerald-400 text-base font-black my-0.5">
                  {targetFormat === 'webp' ? '1.28 MB' : '740 KB'}
                </div>
                <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[7px] font-bold">
                  {targetFormat === 'webp' ? 'WebP 용량 절감' : 'AVIF 용량 절감'}
                </span>
              </div>
            </div>

            {/* 포맷 전환 버튼 */}
            <div className="absolute top-2 left-2 flex items-center gap-1 z-20">
              {(['webp', 'avif'] as const).map((fmt) => (
                <button
                  key={fmt}
                  onClick={() => setTargetFormat(fmt)}
                  className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold uppercase transition-all ${
                    targetFormat === fmt ? 'bg-cyan-500 text-black shadow-md' : 'bg-black/75 text-slate-400 border border-white/10'
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>

          </div>

          <div className="mt-2 px-2 py-1 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">Transcode Engine:</span>
            <span className="text-cyan-300 font-bold">libwebp / libavif Server Image Transcoder</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">SAVINGS RATE</span>
          <span className="font-mono text-xs font-bold text-emerald-400">{targetFormat === 'webp' ? '-84.8%' : '-91.2%'} LESS</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">ENCODE SPEED</span>
          <span className="font-mono text-xs font-bold text-cyan-400">0.03s TURBO</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">BROWSER COMPAT</span>
          <span className="font-mono text-xs font-bold text-white">99.4% GLOBAL</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] OptimizeWebSsimTuningViewer
 * - 텍스트: SSIM(구조적 유사도) 기반 지능형 퀄리티 제어.
 * - 시각화: 육안 화질 손실 없는 SSIM 0.992 스위트스팟 튜닝 슬라이더 뷰
 */
export const OptimizeWebSsimTuningViewer: React.FC = () => {
  const [quality, setQuality] = useState<number>(85);

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="stamp" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SSIM PERCEPTUAL QUALITY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          SSIM 0.992 (SWEET SPOT)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900">
            <img src={SAMPLE_WEB_BANNER_IMG} alt="SSIM Tuning" className="w-full h-full object-cover" />

            {/* 서브픽셀 확대 루페 (화질 무손실 증명) */}
            <div className="absolute top-2 right-2 w-28 h-20 rounded-xl overflow-hidden border-2 border-emerald-400/80 bg-black/90 shadow-2xl p-1 flex flex-col justify-between">
              <span className="font-mono text-[7px] text-emerald-300 font-bold">400% Zoom Loupe</span>
              <div className="text-center font-mono text-[8px] text-white">
                Balanced Quality
              </div>
              <div className="flex items-center justify-between font-mono text-[7px] text-slate-400">
                <span>ΔE 0.08</span>
                <span className="text-emerald-400 font-bold">Crisp Edge</span>
              </div>
            </div>

            {/* 퀄리티 슬라이더 컨트롤 */}
            <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between px-2.5 py-1 rounded-lg bg-black/80 border border-white/10 z-20">
              <span className="font-mono text-[8px] text-slate-300">압축 퀄리티: {quality}%</span>
              <div className="flex items-center gap-1.5">
                {[75, 85, 95].map((q) => (
                  <button
                    key={q}
                    onClick={() => setQuality(q)}
                    className={`px-1.5 py-0.2 rounded text-[7px] font-mono font-bold ${
                      quality === q ? 'bg-emerald-500 text-black' : 'text-slate-400'
                    }`}
                  >
                    {q}%
                  </button>
                ))}
              </div>
            </div>

          </div>

          <div className="mt-2 px-2 py-1 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">Structural Similarity Index:</span>
            <span className="text-emerald-300 font-bold">High Visual Quality</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">SSIM SCORE</span>
          <span className="font-mono text-xs font-bold text-white">0.992 / 1.000</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">PERCEPTUAL LOSS</span>
          <span className="font-mono text-xs font-bold text-emerald-400">0.00% UNDETECTABLE</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">COMPRESSION LEVEL</span>
          <span className="font-mono text-xs font-bold text-cyan-400">{quality}% BALANCED</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] OptimizeWebMetaStripViewer
 * - 텍스트: 불필요한 EXIF 카메라 정보 및 GPS 위치 태그 제거.
 * - 시각화: 개인정보와 카메라 헤더 메타데이터가 100% 제거되어 순수 픽셀만 남는 시각 증명
 */
export const OptimizeWebMetaStripViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="stamp" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            METADATA STRIP ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          METADATA SANITIZED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 flex flex-col justify-between p-3">
            <img src={SAMPLE_WEB_BANNER_IMG} alt="Cleaned" className="absolute inset-0 w-full h-full object-cover brightness-60" />

            {/* 제거된 메타 태그 목록 */}
            <div className="relative z-10 grid grid-cols-2 gap-2">
              <div className="p-2 rounded-lg bg-black/75 border border-white/10 flex items-center justify-between font-mono text-[8px]">
                <span className="text-slate-300">GPS Location:</span>
                <span className="text-rose-400 font-bold line-through">Purged</span>
              </div>
              <div className="p-2 rounded-lg bg-black/75 border border-white/10 flex items-center justify-between font-mono text-[8px]">
                <span className="text-slate-300">Camera Model:</span>
                <span className="text-rose-400 font-bold line-through">Purged</span>
              </div>
              <div className="p-2 rounded-lg bg-black/75 border border-white/10 flex items-center justify-between font-mono text-[8px]">
                <span className="text-slate-300">Serial Number:</span>
                <span className="text-rose-400 font-bold line-through">Purged</span>
              </div>
              <div className="p-2 rounded-lg bg-black/75 border border-white/10 flex items-center justify-between font-mono text-[8px]">
                <span className="text-slate-300">ICC Profile:</span>
                <span className="text-emerald-400 font-bold">sRGB Locked</span>
              </div>
            </div>

            <div className="relative z-10 p-1.5 rounded-lg bg-purple-500/20 border border-purple-500/40 text-center font-mono text-[8px] text-purple-200">
              Header Bloat Reduced: -48.2 KB Pure Pixel Extraction
            </div>
          </div>

          <div className="mt-2 px-2 py-1 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">Security Audit:</span>
            <span className="text-purple-300 font-bold">Metadata Cleaned · Ready for Web Deployment</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">STRIPPED TAGS</span>
          <span className="font-mono text-xs font-bold text-white">64 EXIF / GPS TAGS</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">HEADER LATENCY</span>
          <span className="font-mono text-xs font-bold text-purple-400">0.001s STRIP</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">PRIVACY LEVEL</span>
          <span className="font-mono text-xs font-bold text-emerald-400">EXIF STRIPPED</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] OptimizeWebInstantExportViewer
 * - 텍스트: 단일 파일 및 다중 배치 압축 ZIP 패키징.
 * - 시각화: Google PageSpeed 100점 달성 리포트 및 초경량 WebP/AVIF 즉시 다운로드 콘솔
 */
export const OptimizeWebInstantExportViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="stamp" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            WEB SPEED OPTIMIZATION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          PAGESPEED 100/100
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          {/* 완료 인포 헤더 */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <span>웹 맞춤 최적화 완료</span>
                <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[8px] font-bold">
                  -85% SAVINGS
                </span>
              </div>
              <p className="font-mono text-[9px] text-slate-400">
                LCP 개선: <span className="text-emerald-400 font-bold">경량화로 웹 로딩 개선</span>
              </p>
            </div>
          </div>

          {/* 기술 사양 그리드 */}
          <div className="grid grid-cols-2 gap-2 p-2 rounded-xl bg-slate-900 border border-white/10 font-mono text-[8px]">
            <div className="flex items-center justify-between text-slate-300">
              <span>최종 용량:</span>
              <span className="text-emerald-400 font-bold">1.28 MB (8.4MB ➔)</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>적용 포맷:</span>
              <span className="text-white font-bold">Google WebP 85%</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>CLS 영향:</span>
              <span className="text-cyan-400 font-bold">0.000 완전 방어</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>서버 전송:</span>
              <span className="text-emerald-400 font-bold">HTTPS 암호화 · 약 1시간 후 삭제</span>
            </div>
          </div>

          {/* 사출 조작 버튼군 */}
          <div className="flex items-center gap-2">
            <button className="flex-1 py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-mono text-xs font-black flex items-center justify-center gap-1.5 transition-colors shadow-lg shadow-emerald-500/20">
              <Download className="w-3.5 h-3.5" />
              <span>최적화 WebP 다운로드</span>
            </button>
            <button className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-mono text-[10px] font-bold border border-white/10 flex items-center gap-1 transition-colors">
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              <span>HTML 태그 복사</span>
            </button>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">PAGESPEED</span>
          <span className="font-mono text-xs font-bold text-white">WEB OPTIMIZED</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">SAVED BANDWIDTH</span>
          <span className="font-mono text-xs font-bold text-emerald-400">7.14 MB PER VIEW</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">DEPLOYMENT</span>
          <span className="font-mono text-xs font-bold text-cyan-400">CDN COMPLIANT</span>
        </div>
      </div>
    </div>
  );
};

export const OptimizeWebNextGenTranscodeViewer = OptimizeWebNextGenViewer;
export const OptimizeWebStripMetaViewer = OptimizeWebMetaStripViewer;
export const OptimizeWebExportViewer = OptimizeWebInstantExportViewer;
