// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/VideoMetadataViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR video-metadata
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldAlert, 
  MapPin, 
  Trash2, 
  ShieldCheck, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  Camera, 
  Layers,
  Zap,
  Info,
  Clock
} from 'lucide-react';
import { SnapCutVideoMotionBackground } from './SnapCutVideoMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] VideoMetadataViewer0: 메타데이터 프라이버시 감사 (AUDIT)
 */
export const VideoMetadataViewer0: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutVideoMotionBackground mode="mount" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <ShieldAlert className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PRIVACY AUDIT SCANNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          SENSITIVE EXIF EXPOSED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE: IPHONE_RECORDING.MOV</span>
              <span className="text-rose-400 font-bold">14 METADATA ATOMS DETECTED</span>
            </div>

            {/* 검출된 위험 메타데이터 리스트 */}
            <div className="space-y-1 bg-black/60 rounded-xl border border-white/10 p-2 font-mono text-[9px]">
              <div className="flex items-center justify-between bg-rose-950/40 border border-rose-500/30 px-2 py-1 rounded text-rose-300">
                <span className="flex items-center gap-1.5 font-bold">
                  <MapPin className="w-3 h-3 text-rose-400 animate-bounce" />
                  GPS 촬영 좌표 노출
                </span>
                <span className="text-rose-200">37.49809° N, 127.02761° E</span>
              </div>
              <div className="flex items-center justify-between bg-slate-800/80 px-2 py-0.5 rounded text-white/80">
                <span className="flex items-center gap-1.5">
                  <Camera className="w-3 h-3 text-white/50" />
                  기기 모델명
                </span>
                <span className="text-amber-300">Apple iPhone 15 Pro Max</span>
              </div>
              <div className="flex items-center justify-between bg-slate-800/80 px-2 py-0.5 rounded text-white/80">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3 h-3 text-white/50" />
                  촬영 일시
                </span>
                <span className="text-white/60">2026-10-24 14:32:10 KST</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span className="text-rose-400">공유 시 촬영 위치·기기 정보 노출 가능</span>
              <span className="text-white/60">PARSER: ISO 14496-12</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">AUDIT: 3 METADATA TAGS DETECTED</span>
            <span className="text-rose-400 font-bold flex items-center gap-1">
              <ShieldAlert className="w-3 h-3" /> PURGE REQUIRED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-rose-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            METADATA AUDIT FINISHED: SENSITIVE GEO-TAGS IDENTIFIED
          </span>
        </div>
        <span className="font-mono text-[10px] text-rose-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 02] VideoMetadataViewer1: GPS 위치 지도 가시화 (MAP)
 */
export const VideoMetadataViewer1: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutVideoMotionBackground mode="keyframe" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <MapPin className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            GEO-TAG COORDINATE PINPOINT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          ACCURACY: 2.4 METERS
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">COORDINATE: 37°29'53.1"N 127°01'39.4"E</span>
              <span className="text-cyan-400 font-bold">WGS 84 DATUM</span>
            </div>

            {/* 가상 레이더 지도 그래픽 */}
            <div className="relative h-20 bg-slate-950 rounded-xl border border-cyan-500/30 p-2 overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 bg-[radial-gradient(#06b6d415_1px,transparent_1px)] bg-[size:12px_12px]" />
              <div className="w-24 h-24 rounded-full border border-cyan-500/20 absolute flex items-center justify-center">
                <div className="w-16 h-16 rounded-full border border-cyan-500/40 flex items-center justify-center animate-ping" />
              </div>
              <div className="relative z-10 flex flex-col items-center">
                <MapPin className="w-5 h-5 text-rose-400 drop-shadow-[0_0_8px_#f43f5e]" />
                <span className="text-[8px] font-mono font-bold text-white bg-black/80 px-1 rounded mt-0.5">
                  SEOUL, KOREA (PINPOINTED)
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>ALTITUDE: 42.5m (ELEVATION)</span>
              <span className="text-rose-400 font-bold">HOME/OFFICE ADDRESS EXPOSED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SENSITIVE EXPOSURE CONFIRMED</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> MAPPED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            EXACT PHYSICAL RECORDING LOCATION DECODED
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 03] VideoMetadataViewer2: 세척 옵션 및 원본 미보관 설정 (PURGE)
 */
export const VideoMetadataViewer2: React.FC<ViewerProps> = () => {
  const [stripGps, setStripGps] = useState(true);
  const [stripCamera, setStripCamera] = useState(true);

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutVideoMotionBackground mode="scrubber" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Trash2 className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PRIVACY SCRUBBING ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          -map_metadata -1 ACTIVE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SELECTIVE PURGE CRITERIA</span>
              <span className="text-emerald-400 font-bold">ANONYMIZATION</span>
            </div>

            {/* 세척 옵션 체크 토글들 */}
            <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2">
              <label className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1 rounded-lg border border-white/5 cursor-pointer text-[9px] font-mono">
                <span className="text-white flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-rose-400" /> GPS 위치 좌표 (위도/경도/고도) 태그 제거
                </span>
                <input
                  type="checkbox"
                  checked={stripGps}
                  onChange={(e) => setStripGps(e.target.checked)}
                  className="accent-emerald-400"
                />
              </label>

              <label className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1 rounded-lg border border-white/5 cursor-pointer text-[9px] font-mono">
                <span className="text-white flex items-center gap-1.5">
                  <Camera className="w-3 h-3 text-cyan-400" /> 기기 시리얼 / 카메라 모델 / 렌즈 정보 소거
                </span>
                <input
                  type="checkbox"
                  checked={stripCamera}
                  onChange={(e) => setStripCamera(e.target.checked)}
                  className="accent-emerald-400"
                />
              </label>

              <div className="flex items-center justify-between px-2 pt-0.5 text-[8px] font-mono text-emerald-300">
                <span>타임스탬프 원자(Creation Time) 리셋</span>
                <span>컨테이너 메타데이터 태그 정리</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>TARGET ATOM: udta / moov tags</span>
              <span className="text-emerald-400 font-bold">CLEAN PURGE</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">PURGE PROFILE CONFIGURED</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> READY FOR SCRUB
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            METADATA ZEROING PROFILE PERSISTED
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 04] VideoMetadataViewer3: 무재인코딩 무손실 세척 (STREAM PASS-THROUGH)
 */
export const VideoMetadataViewer3: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutVideoMotionBackground mode="stream" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Zap className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            STREAM-COPY METADATA SCRUBBER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          MODE: STREAM COPY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">PIPELINE: METADATA NULLIFIER</span>
              <span className="text-cyan-400 font-bold">DIRECT VIDEO STREAM COPY</span>
            </div>

            {/* 패스스루 세척 다이어그램 */}
            <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2.5">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-white/80">PIXEL MATRIX STATUS:</span>
                <span className="text-emerald-300 font-bold">ORIGINAL VIDEO BITSTREAM</span>
              </div>

              {/* 세척 전후 원자 비교 */}
              <div className="grid grid-cols-2 gap-2 text-[9px] font-mono pt-1">
                <div className="rounded bg-rose-950/30 p-1.5 border border-rose-500/20">
                  <span className="text-rose-400 block font-bold">RAW INPUT ATOMS:</span>
                  <span className="text-white/60">udta: GPS, Camera, Date</span>
                  <span className="text-[7px] text-rose-300 block">SENSITIVE PRIVACY</span>
                </div>
                <div className="rounded bg-emerald-950/30 p-1.5 border border-emerald-500/20">
                  <span className="text-emerald-400 block font-bold">SCRUBBED OUTPUT:</span>
                  <span className="text-emerald-200">No Permanent StorageMETADATA</span>
                  <span className="text-[7px] text-emerald-300 block">METADATA CLEANED</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>COMMAND: -map_metadata -1 -c copy</span>
              <span className="text-cyan-400 font-bold">STREAM VERIFIED</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SCRUBPING PROCESS: 100%</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> EXIF STRIPPED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            VIDEO AND AUDIO STREAMS COPIED: METADATA TAGS REMOVED
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

/**
 * [STEP 05] VideoMetadataViewer4: 안심 세척 완료 비디오 저장 (EXPORT)
 */
export const VideoMetadataViewer4: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutVideoMotionBackground mode="export" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PRIVACY SCRUBBED VIDEO READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          TAGS REMOVED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">TARGET: CLEAN_RECORDING_ANON.MP4</span>
              <span className="text-emerald-400 font-bold">100% COMPLETE</span>
            </div>

            {/* 다운로드 카드 및 세부 스펙 */}
            <div className="relative h-20 bg-black/60 rounded-xl border border-white/10 p-2.5 flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-mono font-bold text-white">ANONYMIZED MP4</span>
                </div>
                <p className="text-[10px] font-mono text-emerald-300">
                  GPS: REMOVED • EXIF: CLEARED • STREAM COPY
                </p>
                <p className="text-[9px] font-mono text-white/50">
                  FILE SIZE: 84.1 MB • ORIGINAL STREAM
                </p>
              </div>

              <div className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-black font-mono font-black text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-500/20 hover:scale-105 transition-transform cursor-pointer">
                <Download className="w-3.5 h-3.5 text-black" />
                <span>SAVE MP4</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>HARDWARE ACCELERATION: ACTIVE</span>
              <span className="text-emerald-400 font-bold">SAFE FOR SNS UPLOAD</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">METADATA AUDIT: TAGS CLEARED</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> METADATA CLEARED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-xs font-mono font-medium text-white/90">
            METADATA PURGE COMPLETED: DIRECT DOWNLOAD READY
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
      </div>
    </div>
  );
};

