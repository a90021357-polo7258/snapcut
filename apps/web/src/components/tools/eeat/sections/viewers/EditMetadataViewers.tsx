// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/EditMetadataViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR edit-metadata
// Injected by: Antigravity EXIF/IPTC/XMP In-Memory Lossless Injection Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Camera, 
  MapPin, 
  Copyright, 
  Calendar, 
  ShieldCheck, 
  Download, 
  Sliders, 
  FileText, 
  CheckCircle2, 
  Lock, 
  Cpu, 
  Sparkles 
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const SAMPLE_PHOTO_IMG = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80';

/**
 * [STEP 01] EditMetaHeaderScanViewer
 * - 텍스트: 인메모리 바이너리 EXIF·IPTC·XMP 태그 맵 추출.
 * - 시각화: 카메라 모델, 렌즈 초점거리, 셔터/조리개/ISO, 촬영 좌표 헤더 태그 맵 실시간 파싱 레이더
 */
export const EditMetaHeaderScanViewer: React.FC = () => {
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
            EXIF / IPTC PARSER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          68 TAGS PARSED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900">
            <img src={SAMPLE_PHOTO_IMG} alt="Target Raw" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

            {/* 스캐닝 레이더 */}
            <motion.div
              animate={{ y: ['-100%', '100%'] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_12px_#22d3ee]"
            />

            {/* 파싱된 메타데이터 태그 칩 */}
            <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5">
              <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-black/80 border border-cyan-500/40 text-[10px] font-mono text-cyan-300 backdrop-blur-sm">
                <Camera className="w-3 h-3 text-cyan-400" />
                <span>Sony A7R V · FE 24-70mm F2.8 GM II</span>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-black/80 border border-cyan-500/40 text-[10px] font-mono text-cyan-300 backdrop-blur-sm">
                <Sliders className="w-3 h-3 text-cyan-400" />
                <span>1/200s · f/2.8 · ISO 100 · 50mm</span>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-black/80 border border-amber-500/40 text-[10px] font-mono text-amber-300 backdrop-blur-sm">
                <MapPin className="w-3 h-3 text-rose-400" />
                <span>GPS: 37.5665° N, 126.9780° E (Exposed)</span>
              </div>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">TIFF/EXIF CONTAINER:</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <FileText className="w-3 h-3" /> BIG-ENDIAN (MM) READY
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Camera className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-semibold text-white/90">
            68개 EXIF/IPTC 메타데이터 태그 분석 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-300 font-mono text-[10px] font-bold border border-cyan-500/30">
            PARSED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] EditMetaFieldModifyViewer
 * - 텍스트: 촬영 일시·작성자·저작권 문구 직관적 수정.
 * - 시각화: 작성자/저작권 라이선스 필드 및 타임스탬프 인젝션 인터랙티브 에디터 UI
 */
export const EditMetaFieldModifyViewer: React.FC = () => {
  const [author, setAuthor] = useState('Studio SnapCut');
  const [copyright, setCopyright] = useState('© 2026 Studio SnapCut');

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
            IPTC TAG INJECTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          FIELD INJECTION ACTIVE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/90 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-white/50">
              <span className="flex items-center gap-1.5 text-indigo-300">
                <Copyright className="w-3.5 h-3.5" /> METADATA FIELD EDITOR
              </span>
              <span className="text-emerald-400 font-bold">UTF-8 SAFE</span>
            </div>

            {/* 필드 입력 폼 모의 UI */}
            <div className="space-y-1.5">
              <div className="p-2 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-white/60">Author:</span>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="bg-transparent text-xs font-mono font-bold text-white outline-none w-44"
                  />
                </div>
                <span className="text-[9px] font-mono text-indigo-400 font-semibold">[IPTC:Byline]</span>
              </div>

              <div className="p-2 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-white/60">Copyright:</span>
                  <input
                    type="text"
                    value={copyright}
                    onChange={(e) => setCopyright(e.target.value)}
                    className="bg-transparent text-xs font-mono font-bold text-white outline-none w-44"
                  />
                </div>
                <span className="text-[9px] font-mono text-indigo-400 font-semibold">[IPTC:Notice]</span>
              </div>

              <div className="p-2 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-between text-[11px] font-mono">
                <div className="flex items-center gap-2 text-white/80">
                  <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Timestamp: 2026:10:24 14:30:00 (KST)</span>
                </div>
                <span className="text-[9px] text-emerald-400 font-bold">SYNCED</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">CREDIT INJECTION:</span>
            <span className="text-indigo-300 font-bold flex items-center gap-1">
              <Lock className="w-3 h-3" /> RIGHTS PRESERVED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Copyright className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-semibold text-white/90">
            저작권자 및 타임스탬프 필드 주입 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-indigo-500/20 text-indigo-300 font-mono text-[10px] font-bold border border-indigo-500/30">
            INJECTED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] EditMetaGpsShieldViewer
 * - 텍스트: 위치 좌표 완전 삭제 또는 가상 좌표로 안전 치환.
 * - 시각화: GPS 프라이버시 실드 가동 ➔ 실제 집 위치 좌표를 완전 소거하거나 안전 지대로 핀 이동
 */
export const EditMetaGpsShieldViewer: React.FC = () => {
  const [gpsMode, setGpsMode] = useState<'purge' | 'spoof'>('purge');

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
            GPS PRIVACY SHIELD
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          {gpsMode === 'purge' ? 'GPS PURGED (0 TRACE)' : 'GPS MASKED'}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/90 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">LOCATION DATA DEFENSE</span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setGpsMode('purge')}
                  className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold transition-all ${
                    gpsMode === 'purge' ? 'bg-rose-500 text-white shadow-md' : 'bg-white/10 text-white/50'
                  }`}
                >
                  GPS 완전 소거
                </button>
                <button
                  onClick={() => setGpsMode('spoof')}
                  className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold transition-all ${
                    gpsMode === 'spoof' ? 'bg-cyan-500 text-black shadow-md' : 'bg-white/10 text-white/50'
                  }`}
                >
                  가상 핀 치환
                </button>
              </div>
            </div>

            {/* GPS 처리 상태 카드 */}
            <div className="p-3 rounded-xl bg-black/80 border border-white/10 space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-white/50">RAW COORDINATES:</span>
                <span className="line-through text-rose-400 font-bold">37.5665° N, 126.9780° E</span>
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-white/50">SANITIZED STATE:</span>
                <span className="text-emerald-400 font-extrabold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {gpsMode === 'purge' ? 'EMPTY (0x00 FILL)' : '0.0000° N, 0.0000° E (NULL ISLAND)'}
                </span>
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono pt-1.5 border-t border-white/10 text-white/60">
                <span>Altitude / Bearing / Speed:</span>
                <span className="text-emerald-400">STRIPPED ✓</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">HOME LOCATION RISK:</span>
            <span className="text-emerald-400 font-extrabold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> METADATA CLEANED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-rose-400" />
          <span className="text-xs font-semibold text-white/90">
            GPS 사생활 위치 데이터 소거 및 보호 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-rose-500/20 text-rose-300 font-mono text-[10px] font-bold border border-rose-500/30">
            SECURED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] EditMetaLosslessPackViewer
 * - 텍스트: 이미지 픽셀 재인코딩 없는 헤더 바이트 교체 조립.
 * - 시각화: 픽셀 페이로드는 1비트도 건드리지 않고 헤더 태그만 0.005s 안에 교체 조립하는 무손실 패킹
 */
export const EditMetaLosslessPackViewer: React.FC = () => {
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
            HEADER REASSEMBLER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          0.00% PIXEL LOSS
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/90 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-amber-400">
              <span className="flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" /> HEADER-LEVEL PACKING
              </span>
              <span className="text-white/40">TIME: 0.005s</span>
            </div>

            {/* 구조 다이어그램 블록 */}
            <div className="grid grid-cols-2 gap-2 text-center font-mono text-[10px]">
              <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300">
                <div className="font-bold mb-1">HEADER BLOCK</div>
                <div className="text-[9px] text-white/60">New IPTC + Sanitized EXIF</div>
                <div className="text-[8px] text-emerald-400 mt-1 font-bold">REPLACED (12 KB)</div>
              </div>
              <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
                <div className="font-bold mb-1">PIXEL PAYLOAD</div>
                <div className="text-[9px] text-white/60">Untouched 32-bit Raster</div>
                <div className="text-[8px] text-cyan-400 mt-1 font-bold">PRESERVED BITSTREAM</div>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">COMPRESSION ARTIFACTS:</span>
            <span className="text-emerald-400 font-extrabold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> HEADER UPDATE ONLY
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-semibold text-white/90">
            화질 손실 없는 바이너리 헤더 교체 조립 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold border border-amber-500/30">
            HIGH-RES
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] EditMetaInstantExportViewer
 * - 텍스트: 메타데이터가 안전하게 정돈된 사진 파일 즉시 저장.
 * - 시각화: 수정된 EXIF 및 저작권 크레딧이 영구 각인된 고화질 파일 원클릭 다운로드 콘솔
 */
export const EditMetaInstantExportViewer: React.FC = () => {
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
          METADATA INJECTED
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
                Safe Metadata Photo Ready
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              </h4>
              <p className="text-[11px] font-mono text-emerald-300/80 mt-0.5">
                Author & Copyright Injected · GPS Safely Purged
              </p>
            </div>
          </div>

          {/* 메타데이터 감사 요약 */}
          <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/10 flex items-center justify-between">
              <span className="text-white/50">COPYRIGHT:</span>
              <span className="text-emerald-400 font-bold">PRESERVED ✓</span>
            </div>
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/10 flex items-center justify-between">
              <span className="text-white/50">GPS PRIVACY:</span>
              <span className="text-emerald-400 font-bold">SHIELDED ✓</span>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">TRANSFER SECURITY:</span>
            <span className="text-emerald-400 font-extrabold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> HTTPS · AUTO-DELETE ~1H
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Download className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-semibold text-white/90">
            메타데이터가 안전하게 정돈된 사진 원클릭 다운로드 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold border border-emerald-500/30">
            DOWNLOAD
          </span>
        </div>
      </div>
    </div>
  );
};

// Aliases for bulletproof compatibility
export const EditMetaExportViewer = EditMetaInstantExportViewer;
export const EditMetaHeaderViewer = EditMetaHeaderScanViewer;
export const EditMetaFieldViewer = EditMetaFieldModifyViewer;
export const EditMetaGpsViewer = EditMetaGpsShieldViewer;
export const EditMetaLosslessViewer = EditMetaLosslessPackViewer;
