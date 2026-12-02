// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/ImageInfoViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR info (edit-metadata)
// Injected by: Antigravity EXIF/GPS Metadata Precision Inspector Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Info, 
  Layers, 
  Sparkles, 
  Sliders, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  ShieldCheck, 
  Camera, 
  MapPin, 
  Lock,
  Copy,
  FileJson,
  Eye,
  Check
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const INFO_IMG = '/assets/showcase/info_before.jpg';

/**
 * [STEP 01] InfoHeaderScanViewer
 * - 텍스트: 인메모리 바이너리 EXIF·IPTC·XMP 헤더 태그 스캔
 * - 시각화: 바이너리 헤더 파싱 ➔ 64개 메타데이터 태그 즉시 추출
 */
export const InfoHeaderScanViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            BINARY EXIF PARSER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono text-[10px] font-black tracking-wide">
          TAGS: 64 FOUND
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 바이너리 헤더 스캔 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[400px] h-[215px] rounded-2xl overflow-hidden border border-sky-500/30 bg-black/85 shadow-2xl p-3 flex gap-3 backdrop-blur-md">
          
          {/* 좌측 사진 썸네일 */}
          <div className="w-2/5 h-full rounded-xl overflow-hidden border border-white/15 relative">
            <img 
              src={INFO_IMG} 
              alt="Scan Target" 
              className="w-full h-full object-cover"
            />
            <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-black/80 text-[7px] font-mono text-sky-300">
              TIFF IFD0
            </div>
          </div>

          {/* 우측 파싱된 메타데이터 태그 스트림 */}
          <div className="w-3/5 h-full flex flex-col justify-between font-mono text-[8px]">
            <div className="p-2 rounded-lg bg-slate-900 border border-white/10 flex flex-col gap-1 text-slate-300">
              <div className="text-sky-300 font-bold">HEADER: 0xFFD8 (JPEG STANDARD)</div>
              <div className="flex justify-between"><span>Make:</span><b className="text-white">SONY</b></div>
              <div className="flex justify-between"><span>Model:</span><b className="text-white">ILCE-7RM4 (A7R IV)</b></div>
              <div className="flex justify-between"><span>Lens:</span><b className="text-white">FE 85mm F1.4 GM</b></div>
              <div className="flex justify-between"><span>Date:</span><b className="text-white">2026:09:14 16:42:08</b></div>
            </div>

            <div className="p-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30 flex items-center justify-between text-emerald-300">
              <span>IPTC / XMP PROFILE:</span>
              <span className="font-bold">ATTACHED</span>
            </div>
          </div>

        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-sky-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              바이너리 헤더 속 EXIF/IPTC/XMP 태그 맵 파싱 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-sky-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>PARSED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] InfoExposureTriangleViewer
 * - 텍스트: 조리개·셔터스피드·ISO·초점거리 노출 삼각계 분석
 * - 시각화: f/1.8, 1/2000s, ISO 100 노출 삼각계 다이어그램 HUD
 */
export const InfoExposureTriangleViewer: React.FC = () => {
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
            EXPOSURE TRIANGLE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          EV: 0.0 (OPTIMAL)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 노출 삼각계 HUD */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[400px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          {/* 노출 삼각계 3대 핵심 지표 그리드 */}
          <div className="grid grid-cols-3 gap-2 flex-1 my-1">
            {/* 조리개 */}
            <div className="p-2.5 rounded-xl bg-slate-900 border border-white/10 flex flex-col items-center justify-center gap-1">
              <span className="font-mono text-[8px] text-slate-400 uppercase">조리개 (Aperture)</span>
              <span className="font-mono text-lg font-black text-purple-300">f / 1.8</span>
              <span className="font-mono text-[7px] text-emerald-400">SHALLOW DOF</span>
            </div>

            {/* 셔터스피드 */}
            <div className="p-2.5 rounded-xl bg-slate-900 border border-white/10 flex flex-col items-center justify-center gap-1">
              <span className="font-mono text-[8px] text-slate-400 uppercase">셔터 (Shutter)</span>
              <span className="font-mono text-lg font-black text-sky-300">1/2000s</span>
              <span className="font-mono text-[7px] text-sky-400">FREEZE MOTION</span>
            </div>

            {/* 감도 ISO */}
            <div className="p-2.5 rounded-xl bg-slate-900 border border-white/10 flex flex-col items-center justify-center gap-1">
              <span className="font-mono text-[8px] text-slate-400 uppercase">감도 (ISO)</span>
              <span className="font-mono text-lg font-black text-amber-300">ISO 100</span>
              <span className="font-mono text-[7px] text-amber-400">NOISE-FREE</span>
            </div>
          </div>

          {/* 렌즈 및 초점거리 보조 정보 */}
          <div className="p-2 rounded-xl bg-slate-950 border border-white/10 flex items-center justify-between font-mono text-[8px] text-slate-300">
            <span>FOCAL LENGTH: 85.0 mm (35mm EQUIV)</span>
            <span className="text-purple-300 font-bold">METERING: MULTI-SEGMENT</span>
          </div>

        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-purple-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              조리개·셔터속도·ISO 노출 삼각계 및 렌즈 초점거리 분석 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-purple-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>TRIANGLE ANALYZED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] InfoGpsMapLocateViewer
 * - 텍스트: GPS 위도/경도 지도 핀 연동 및 고도 데이터 시각화
 * - 시각화: 위도/경도(37.5665° N, 126.9780° E) 지도 핀 및 사생활 노출 경고
 */
export const InfoGpsMapLocateViewer: React.FC = () => {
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
            GPS RADAR MAPPER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          ALTITUDE: 42m
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 지도 핀 연동 & 위치 정보 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[400px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          {/* 가상 미니 지도 캔버스 */}
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/15 bg-slate-900 flex items-center justify-center">
            {/* 레이더 그리드 맵 */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:20px_20px]" />
            
            {/* 지도 핀 타겟 */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-[0_0_15px_#f43f5e] animate-bounce">
                <MapPin className="w-4 h-4 fill-white" />
              </div>
              <div className="w-4 h-1.5 rounded-full bg-black/40 blur-[1px] mt-0.5" />
            </div>

            <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 text-[7px] font-mono text-rose-300 border border-rose-500/30">
              LOCATION FOUND: SEOUL (KOREA)
            </div>
          </div>

          {/* 위경도 수치 표기 */}
          <div className="mt-2 p-1.5 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-300">LAT: <b className="text-white">37° 33' 59.4" N</b></span>
            <span className="text-slate-300">LON: <b className="text-white">126° 58' 40.8" E</b></span>
            <span className="px-1.5 py-0.5 rounded bg-rose-500/30 text-rose-300 font-bold">집/직장 위치 노출 주의</span>
          </div>

        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-rose-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              GPS 위도/경도 좌표 지도 핀 매핑 및 위치 프라이버시 감지
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-rose-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>GPS LOCATED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] InfoPrivacySanitizeViewer
 * - 텍스트: 원클릭 GPS 소거 및 민감 사생활 메타데이터 정돈
 * - 시각화: 원클릭 GPS 소거 토글 및 픽셀 무손실 헤더 교체
 */
export const InfoPrivacySanitizeViewer: React.FC = () => {
  const [sanitized, setSanitized] = useState<boolean>(true);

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
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PRIVACY SHIELD
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          {sanitized ? 'GPS: HIDDEN IN PREVIEW' : 'GPS: DETECTED'}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 개인정보 소거 토글 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[400px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          {/* 소거 스위치 패널 */}
          <div className="flex items-center justify-between bg-black/60 px-3 py-2 rounded-xl border border-white/10">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-emerald-400" />
              <span className="font-mono text-[10px] font-bold text-white">미리보기 위치·기기 정보 표시:</span>
            </div>
            <button
              onClick={() => setSanitized(!sanitized)}
              className={`px-2.5 py-1 rounded-lg text-[9px] font-mono font-bold transition-all ${
                sanitized ? 'bg-emerald-500 text-black shadow-md' : 'bg-red-500/30 text-red-300'
              }`}
            >
              {sanitized ? '미리보기에서 가림' : '전체 태그 표시'}
            </button>
          </div>

          {/* 조회 항목 대조 카드 */}
          <div className="grid grid-cols-2 gap-2 my-1">
            <div className="p-2 rounded-lg bg-slate-900 border border-white/10 flex flex-col gap-1 font-mono text-[8px]">
              <span className="text-slate-400 font-bold">기본 이미지 스펙:</span>
              <div className="text-emerald-400 flex items-center gap-1"><Check className="w-2.5 h-2.5" /> 해상도·포맷·색공간 정보</div>
              <div className="text-emerald-400 flex items-center gap-1"><Check className="w-2.5 h-2.5" /> 조리개/셔터속도 카메라 스펙</div>
            </div>

            <div className="p-2 rounded-lg bg-slate-900 border border-white/10 flex flex-col gap-1 font-mono text-[8px]">
              <span className="text-rose-400 font-bold">점검 대상 민감 항목:</span>
              <div className="text-slate-300 flex items-center gap-1 line-through">위도·경도·고도 (GPS 위치)</div>
              <div className="text-slate-300 flex items-center gap-1 line-through">카메라 기기 고유 시리얼 번호</div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[8px] font-mono text-slate-400">
            <span>READ-ONLY METADATA INSPECTION</span>
            <span className="text-emerald-400 font-bold">JSON SPECS PARSED</span>
          </div>

        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              EXIF·GPS 메타데이터 항목 조회 완료 (삭제는 메타데이터 제거 도구 이용)
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>INSPECTED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] InfoInstantExportViewer
 * - 텍스트: 메타데이터 정돈 안심 사진 및 JSON 리포트 저장
 * - 시각화: 안심 사진 다운로드 및 EXIF 전체 JSON 리포트 복사
 */
export const InfoInstantExportViewer: React.FC = () => {
  const [downloaded, setDownloaded] = useState<boolean>(false);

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
          <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SAFE EXPORTER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono text-[10px] font-black tracking-wide">
          METADATA CHECKED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 사출 액션 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[390px] p-3 rounded-2xl bg-black/85 border border-sky-500/30 shadow-2xl backdrop-blur-md flex flex-col items-center">
          
          <div className="w-full p-2.5 rounded-xl bg-slate-900 border border-white/15 flex items-center gap-3">
            <div className="w-16 h-16 rounded-lg overflow-hidden border border-white/20">
              <img 
                src={INFO_IMG} 
                alt="Clean Photo" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 flex flex-col gap-0.5 font-mono text-[8px]">
              <span className="text-white font-bold text-[10px]">photo_clean_privacy.jpg</span>
              <span className="text-sky-300">GPS REMOVED · EXIF PRESERVED</span>
              <span className="text-emerald-400 font-bold">READY TO SHARE ON SNS / MARKET</span>
            </div>
          </div>

          {/* 다운로드 버튼 2종 */}
          <div className="w-full mt-3 grid grid-cols-2 gap-2">
            <button
              onClick={() => setDownloaded(true)}
              className="py-2 px-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-mono text-[10px] font-bold shadow-lg hover:from-sky-400 hover:to-blue-500 transition-all flex items-center justify-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{downloaded ? '다운로드 완료' : '안심 사진 다운로드'}</span>
            </button>
            <button 
              className="py-2 px-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-slate-200 font-mono text-[10px] font-semibold transition-all flex items-center justify-center gap-1.5"
            >
              <FileJson className="w-3.5 h-3.5 text-sky-400" />
              <span>EXIF JSON 리포트</span>
            </button>
          </div>

        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-sky-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              메타데이터 정돈 안심 사진 파일 사출 준비 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-sky-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>EXPORT READY</span>
          </div>
        </div>
      </div>
    </div>
  );
};
