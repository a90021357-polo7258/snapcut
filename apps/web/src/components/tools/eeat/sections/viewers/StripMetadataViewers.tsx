// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/StripMetadataViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR strip-metadata
// Injected by: Antigravity Zero-Trace Privacy & EXIF Metadata Scrubber Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldAlert, 
  ShieldCheck, 
  MapPin, 
  Camera, 
  Trash2, 
  Cpu, 
  Lock, 
  Download, 
  CheckCircle2, 
  EyeOff, 
  Binary, 
  FileCheck2,
  Sparkles,
  Layers
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const SAMPLE_PHOTO_IMG = 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80';

/**
 * [STEP 01] StripMetaHeaderScanViewer
 * - 텍스트: 인메모리 EXIF/IPTC/XMP 64종 메타데이터 헤더 감지.
 * - 시각화: 원본 파일에 숨겨진 GPS 좌표, 카메라 기종, 시리얼, 노출 설정 등 취약 메타 헤더 64종 실시간 탐지 레이더
 */
export const StripMetaHeaderScanViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            EXIF / IPTC SCANNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          64 EXPOSED TAGS DETECTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900">
            <img src={SAMPLE_PHOTO_IMG} alt="Raw Target" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />

            {/* 레이더 스캐닝 오버레이 */}
            <motion.div
              animate={{ y: ['-100%', '100%'] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_12px_#f59e0b]"
            />

            {/* 감지된 메타데이터 태그 칩 */}
            <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5">
              <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-black/80 border border-amber-500/40 text-[10px] font-mono text-amber-300 backdrop-blur-sm">
                <MapPin className="w-3 h-3 text-rose-400" />
                <span>GPS: 37.5665° N, 126.9780° E (Seoul)</span>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-black/80 border border-amber-500/40 text-[10px] font-mono text-amber-300 backdrop-blur-sm">
                <Camera className="w-3 h-3 text-amber-400" />
                <span>Sony ILCE-7RM5 · SN: 4920194</span>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-black/80 border border-amber-500/40 text-[10px] font-mono text-amber-300 backdrop-blur-sm">
                <ShieldAlert className="w-3 h-3 text-amber-400" />
                <span>Author: Minho Park · XMP Metadata</span>
              </div>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">HEADER INTEGRITY:</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <ShieldAlert className="w-3 h-3" /> EXIF 2.32 / TIFF V4.0
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <EyeOff className="w-4 h-4 text-amber-400 animate-pulse" />
          <span className="text-xs font-semibold text-white/90">
            64종 프라이버시 메타데이터 취약점 감지됨
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold border border-amber-500/30">
            READY TO PURGE
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] StripMetaPrivacyPurgeViewer
 * - 텍스트: 촬영 위치(GPS 좌표), 기기 시리얼, 작성자 정보 100% 파기.
 * - 시각화: 맵 핀 파쇄, 시리얼 번호 해시 제로화, 프라이버시 데이터 완전 소멸 연출
 */
export const StripMetaPrivacyPurgeViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PRIVACY SCRUBBER CORE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide flex items-center gap-1">
          <Trash2 className="w-3 h-3" />
          PURGING IDENTIFIERS...
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="space-y-2">
            <div className="text-[11px] font-mono text-white/50 flex items-center justify-between">
              <span>SECURITY SCRUBBING AUDIT</span>
              <span className="text-rose-400 font-bold">METADATA SCRUB PIPELINE</span>
            </div>

            {/* 3대 핵심 소거 항목 카드 */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between p-2 rounded-lg bg-white/[0.03] border border-white/10">
                <div className="flex items-center gap-2 text-xs font-medium text-white/90">
                  <MapPin className="w-3.5 h-3.5 text-rose-400 line-through" />
                  <span className="line-through text-white/40 font-mono text-[11px]">GPS (37.5665, 126.9780)</span>
                </div>
                <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-400 font-mono text-[9px] font-bold border border-rose-500/30">
                  DESTROYED
                </span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-white/[0.03] border border-white/10">
                <div className="flex items-center gap-2 text-xs font-medium text-white/90">
                  <Camera className="w-3.5 h-3.5 text-rose-400 line-through" />
                  <span className="line-through text-white/40 font-mono text-[11px]">Device Serial #4920194</span>
                </div>
                <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-400 font-mono text-[9px] font-bold border border-rose-500/30">
                  DESTROYED
                </span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-white/[0.03] border border-white/10">
                <div className="flex items-center gap-2 text-xs font-medium text-white/90">
                  <Lock className="w-3.5 h-3.5 text-rose-400 line-through" />
                  <span className="line-through text-white/40 font-mono text-[11px]">Owner / Copyright / IPTC</span>
                </div>
                <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-400 font-mono text-[9px] font-bold border border-rose-500/30">
                  DESTROYED
                </span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">METADATA STATUS:</span>
            <span className="text-emerald-400 font-extrabold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> ZERO (0%) RESIDUAL
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-rose-400" />
          <span className="text-xs font-semibold text-white/90">
            메타데이터 정리 완료 (GPS·기기 시리얼 태그 제거)
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-rose-500/20 text-rose-300 font-mono text-[10px] font-bold border border-rose-500/30">
            PURGED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] StripMetaStreamRebuildViewer
 * - 텍스트: 순수 이미지 픽셀 데이터만 추출 및 무손실 재배열.
 * - 시각화: 바이너리 헥스 덤프(Hex Editor) 스타일로 메타 청크(0x00) 제로필 및 순수 JPEG/PNG 픽셀 페이로드 스트림 재구축
 */
export const StripMetaStreamRebuildViewer: React.FC = () => {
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
            BINARY STREAM REBUILDER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          RAW PAYLOAD RESTORED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/90 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="space-y-1.5">
            <div className="text-[11px] font-mono text-cyan-400 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Binary className="w-3.5 h-3.5" /> BYTE-STREAM REORDERING
              </span>
              <span className="text-white/40">OFFSET: 0x00000000</span>
            </div>

            {/* 헥스 코드 스트림 블록 */}
            <div className="p-2 rounded-lg bg-black/90 border border-white/10 font-mono text-[10px] text-white/70 space-y-1 leading-relaxed">
              <div className="flex justify-between text-cyan-300/80">
                <span>0000: FF D8 FF E0 00 10 4A 46</span>
                <span className="text-emerald-400 font-bold">[SOI + JFIF]</span>
              </div>
              <div className="flex justify-between text-white/40 line-through">
                <span>0010: FF E1 24 5A 45 78 69 66</span>
                <span className="text-rose-400 font-bold">[EXIF PURGED]</span>
              </div>
              <div className="flex justify-between text-cyan-300/80">
                <span>0020: FF DB 00 43 00 03 02 02</span>
                <span className="text-cyan-400 font-bold">[DQT QUANT]</span>
              </div>
              <div className="flex justify-between text-cyan-300/80">
                <span>0030: FF DA 00 0C 03 01 00 02</span>
                <span className="text-emerald-400 font-bold">[SOS PIXELS]</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">PAYLOAD STATUS:</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <Cpu className="w-3 h-3" /> CLEAN IMAGE STREAM WRITTEN
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Binary className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-semibold text-white/90">
            메타데이터를 제외한 이미지 스트림 출력
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-300 font-mono text-[10px] font-bold border border-cyan-500/30">
            BYTE OPTIMIZED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] StripMetaColorLockViewer
 * - 텍스트: sRGB/Display-P3 표준 컬러 매트릭스 고정 (색감 변형 0%).
 * - 시각화: ICC 프로파일 및 색역(Color Gamut) 유지 매트릭스 뷰, 톤 커브 왜곡 0.00% 증명
 */
export const StripMetaColorLockViewer: React.FC = () => {
  const [sliderPos, setSliderPos] = useState(50);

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
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            COLOR MATRIX LOCK
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          VISUAL QUALITY PRESERVED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900">
            {/* 좌우 스플릿 색감 비교 */}
            <img src={SAMPLE_PHOTO_IMG} alt="Original Target" className="w-full h-full object-cover" />

            <div 
              className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-indigo-400 shadow-[0_0_12px_#818cf8]"
              style={{ width: `${sliderPos}%` }}
            >
              <img src={SAMPLE_PHOTO_IMG} alt="Scrubbed Target" className="absolute inset-y-0 left-0 max-w-none h-full object-cover w-[400px]" />
              <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/75 border border-white/20 text-[9px] font-mono text-white/90">
                BEFORE (RAW)
              </div>
            </div>

            <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-black/75 border border-indigo-500/40 text-[9px] font-mono text-indigo-300">
              AFTER (COLOR LOCKED)
            </div>

            {/* 슬라이더 컨트롤러 */}
            <input 
              type="range"
              min="10"
              max="90"
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label="Color Comparison Split Slider"
              className="absolute inset-x-2 bottom-2 z-30 opacity-80 cursor-ew-resize accent-indigo-400 h-1 bg-white/20 rounded-lg"
            />
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">COLOR PROFILE:</span>
            <span className="text-indigo-400 font-bold flex items-center gap-1">
              <Layers className="w-3 h-3" /> sRGB IEC61966-2.1 (FIXED)
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-semibold text-white/90">
            sRGB / Display-P3 컬러 매트릭스 고정 (색감 변형 0.00%)
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-indigo-500/20 text-indigo-300 font-mono text-[10px] font-bold border border-indigo-500/30">
            QUALITY CHECKED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] StripMetaInstantExportViewer
 * - 텍스트: 추적 불가능한 클린 이미지 파일 원클릭 다운로드 & 소거 감사 리포트.
 * - 시각화: 개인정보 0% 완전 무결점 클린 이미지 다운로드 완료 카드 & 포렌식 추적 불가 검증 뱃지
 */
export const StripMetaInstantExportViewer: React.FC = () => {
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
            AUDIT CERTIFIED EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          EXIF REMOVED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/90 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="text-center space-y-2">
            <div className="inline-flex p-2.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <ShieldCheck className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white flex items-center justify-center gap-1.5">
                Clean Image Ready
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              </h4>
              <p className="text-[11px] font-mono text-emerald-300/80 mt-0.5">
                EXIF · GPS · Device SN · IPTC Completely Purged
              </p>
            </div>
          </div>

          {/* 소거 감사 증명표 */}
          <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/10 flex items-center justify-between">
              <span className="text-white/50">REMAINING TAGS:</span>
              <span className="text-emerald-400 font-bold">No Permanent Storage</span>
            </div>
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/10 flex items-center justify-between">
              <span className="text-white/50">PRIVACY AUDIT:</span>
              <span className="text-emerald-400 font-bold">PASSED ✓</span>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">FORENSIC GRADE:</span>
            <span className="text-emerald-400 font-extrabold flex items-center gap-1">
              <FileCheck2 className="w-3 h-3" /> METADATA STRIPPED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Download className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-semibold text-white/90">
            추적 불가능한 클린 이미지 원클릭 다운로드 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold border border-emerald-500/30">
            CLEAN EXPORT
          </span>
        </div>
      </div>
    </div>
  );
};
