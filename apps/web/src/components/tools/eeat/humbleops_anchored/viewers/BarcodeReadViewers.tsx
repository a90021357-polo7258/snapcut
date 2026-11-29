// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/BarcodeReadViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR barcode-read
// Injected by: Antigravity Real-Time Multi-Format Barcode/QR Scanner Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Scan, 
  Layers, 
  Sparkles, 
  Sliders, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  ShieldCheck, 
  Barcode, 
  Copy, 
  ExternalLink,
  Target,
  FileJson
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const BARCODE_IMG = '/assets/showcase/barcode_read_before.jpg';

/**
 * [STEP 01] BarcodeCaptureViewer
 * - 텍스트: 이미지 로드 및 실시간 카메라 비디오 스트림 캡처
 * - 시각화: 업로드된 미디어의 60fps 뷰파인더 로드 및 센서 정렬
 */
export const BarcodeCaptureViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            STREAM CAPTURE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/40 font-mono text-[10px] font-black tracking-wide">
          FPS: 60 · SENSOR ACTIVE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 비디오 스트림 캡처 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[390px] h-[215px] rounded-2xl overflow-hidden border border-teal-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/15 bg-slate-900 flex items-center justify-center">
            <img 
              src={BARCODE_IMG} 
              alt="Barcode Sample" 
              className="w-full h-full object-cover"
            />
            {/* 뷰파인더 코너 가이드 */}
            <div className="absolute inset-4 border border-teal-400/40 pointer-events-none rounded-lg">
              <div className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-teal-400" />
              <div className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-teal-400" />
              <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-teal-400" />
              <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-teal-400" />
            </div>

            <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/80 text-teal-300 font-mono text-[8px] font-bold">
              SENSOR: 1920x1080 MATRIX
            </div>
          </div>

          <div className="mt-1.5 flex items-center justify-between font-mono text-[8px] text-slate-400">
            <span>INPUT: HTTPS IMAGE STREAM</span>
            <span className="text-teal-400 font-bold">LATENCY: 0.003s</span>
          </div>

        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-teal-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              고해상도 이미지 바코드 영역 분석 및 인식 준비 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-teal-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>SENSOR LOCKED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] BarcodeScanZoneViewer
 * - 텍스트: 1D 선형 및 2D 매트릭스 자동 탐지 스캔 존(Zone) 락온
 * - 시각화: 레이저 스캐닝 빔 애니메이션 및 녹색 바운딩 박스 타겟팅 락온
 */
export const BarcodeScanZoneViewer: React.FC = () => {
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
            SCAN ZONE LOCK-ON
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          DETECTION: EAN-13 (1D)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 스캔 존 락온 & 레이저 빔 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[390px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/15 bg-slate-900 flex items-center justify-center">
            <img 
              src={BARCODE_IMG} 
              alt="Scan Area" 
              className="w-full h-full object-cover"
            />

            {/* 레이저 스캐닝 레드 빔 */}
            <motion.div 
              animate={{ y: ['-70px', '70px', '-70px'] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              className="absolute inset-x-0 h-0.5 bg-red-500 shadow-[0_0_12px_#ef4444]"
            />

            {/* 바운딩 박스 타겟팅 오버레이 */}
            <div className="absolute w-48 h-20 border-2 border-emerald-400 rounded-lg shadow-[0_0_15px_rgba(52,211,153,0.5)] flex items-start justify-between p-1">
              <span className="px-1.5 py-0.5 rounded bg-emerald-500 text-black font-mono text-[7px] font-black">
                TARGET: 1D EAN-13
              </span>
              <span className="px-1 py-0.5 rounded bg-black/80 text-emerald-300 font-mono text-[7px]">
                CONF: 99.8%
              </span>
            </div>
          </div>

          <div className="mt-1.5 flex items-center justify-between font-mono text-[8px] text-slate-400">
            <span>TILT ANGLE: +12° (AUTO COMPENSATED)</span>
            <span className="text-emerald-400 font-bold">BOUNDING BOX LOCKED</span>
          </div>

        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              1D/2D 혼합 영역 레이저 빔 탐색 및 바운딩 박스 타겟팅 락온
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>SCAN LOCKED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] BarcodePatternDecodeViewer
 * - 텍스트: 바(Bar) 폭 비율 및 타이밍 패턴 디지털 이진 디코딩
 * - 시각화: 흑백 바의 폭 비율 측정 및 모듈로-10 체크섬 검증
 */
export const BarcodePatternDecodeViewer: React.FC = () => {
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
            BINARY PATTERN DECODER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          CHECKSUM: MODULO-10 OK
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 바코드 폭 비율 및 체크섬 디코딩 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[400px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          {/* 바코드 파형 다이어그램 */}
          <div className="p-2 rounded-xl bg-slate-950 border border-white/10 flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-[8px] font-mono text-purple-300 font-bold">
              <span>WAVEFORM PULSE MEASUREMENT</span>
              <span>13 DIGITS (EAN-13)</span>
            </div>
            {/* 디지털 펄스 라인 */}
            <div className="h-10 w-full flex items-end gap-1 px-1 bg-black/50 rounded border border-white/5">
              {[2, 1, 3, 1, 2, 4, 1, 2, 3, 1, 2, 1, 4, 2, 1, 3, 2, 1, 3, 4, 1, 2, 3, 1, 2].map((w, i) => (
                <div 
                  key={i} 
                  className={`bg-purple-400 rounded-t ${i % 2 === 0 ? 'h-full opacity-90' : 'h-1 opacity-20'}`}
                  style={{ width: `${w * 3}px` }}
                />
              ))}
            </div>
          </div>

          {/* 파싱된 숫자 시퀀스 및 체크섬 */}
          <div className="p-2 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-1 font-mono text-base font-black text-white tracking-widest">
              <span className="text-purple-400">8</span>
              <span>801043</span>
              <span className="text-purple-300">01284</span>
              <span className="px-1.5 py-0.5 rounded bg-emerald-500 text-black text-xs font-black">7</span>
            </div>
            <div className="text-right font-mono text-[8px] text-slate-400">
              <div className="text-emerald-400 font-bold">CHECK DIGIT: 7 (VALID)</div>
              <div>MODULO-10 PASSED</div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[8px] font-mono text-slate-400">
            <span>BIT DECODE: 95 MODULES</span>
            <span className="text-purple-400 font-bold">PARITY PATTERN: ABBABA</span>
          </div>

        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-purple-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              바 폭 비율 측정 및 모듈로-10 체크섬 검증 디코딩 완료
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-purple-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>DECODED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] BarcodePayloadParseViewer
 * - 텍스트: 원시 데이터 파싱 (URL, 연락처, Wi-Fi, 상품 GTIN/EAN)
 * - 시각화: 판독된 바코드에서 상품 메타데이터 및 국가코드 구조화 파싱
 */
export const BarcodePayloadParseViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PAYLOAD PARSER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          GTIN-13: 8801043012847
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 구조화 메타데이터 카드 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[400px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="p-2 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Barcode className="w-4 h-4 text-blue-400" />
              <span className="font-mono text-sm font-black text-white">8801043012847</span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-blue-500/30 text-blue-300 font-mono text-[8px] font-bold">
              EAN-13 STANDARD
            </span>
          </div>

          {/* 메타데이터 상세 속성 리스트 */}
          <div className="grid grid-cols-2 gap-2 my-1">
            <div className="p-2 rounded-lg bg-black/60 border border-white/10 flex flex-col gap-0.5">
              <span className="font-mono text-[7px] text-slate-400 uppercase">국가 코드 (Country)</span>
              <span className="font-mono text-xs font-bold text-white">대한민국 (880)</span>
            </div>
            <div className="p-2 rounded-lg bg-black/60 border border-white/10 flex flex-col gap-0.5">
              <span className="font-mono text-[7px] text-slate-400 uppercase">상품 품목 (Item Type)</span>
              <span className="font-mono text-xs font-bold text-blue-300">소비재 패키지</span>
            </div>
            <div className="p-2 rounded-lg bg-black/60 border border-white/10 flex flex-col gap-0.5">
              <span className="font-mono text-[7px] text-slate-400 uppercase">제조사 코드 (Company)</span>
              <span className="font-mono text-xs font-bold text-white">1043 (인증 등록)</span>
            </div>
            <div className="p-2 rounded-lg bg-black/60 border border-white/10 flex flex-col gap-0.5">
              <span className="font-mono text-[7px] text-slate-400 uppercase">상품 식별 일련번호</span>
              <span className="font-mono text-xs font-bold text-emerald-400">01284 (단일 SKU)</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[8px] font-mono text-slate-400">
            <span>GS1 GENERAL SPECIFICATIONS COMPLIANT</span>
            <span className="text-blue-400 font-bold">DATA PARSED</span>
          </div>

        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-blue-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              원시 데이터 구조화 파싱 완료 (GTIN/EAN-13 및 국가코드 식별)
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-blue-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>PARSED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] BarcodeActionCopyViewer
 * - 텍스트: 원클릭 링크 열기, 클립보드 복사 및 JSON 내보내기
 * - 시각화: 결과 텍스트 복사 및 온디바이스 보안 검증 완료 액션
 */
export const BarcodeActionCopyViewer: React.FC = () => {
  const [copied, setCopied] = useState<boolean>(false);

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
          <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            DISPATCH HUB
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/40 font-mono text-[10px] font-black tracking-wide">
          RETENTION: AUTO-DELETE ~1H
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 복사 및 액션 패널 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[390px] p-3 rounded-2xl bg-black/85 border border-teal-500/30 shadow-2xl backdrop-blur-md flex flex-col items-center">
          
          {/* 바코드 카드 프리뷰 */}
          <div className="w-full p-3 rounded-xl bg-slate-900 border border-white/15 flex flex-col items-center gap-2">
            <Barcode className="w-20 h-10 text-white" />
            <span className="font-mono text-base font-black text-teal-300 tracking-widest">
              8 801043 012847
            </span>
            <div className="px-2 py-0.5 rounded bg-black/60 border border-white/10 text-[8px] font-mono text-slate-300">
              EAN-13 · KOREA (880) · SKU-01284
            </div>
          </div>

          {/* 액션 버튼 그룹 */}
          <div className="w-full mt-3 grid grid-cols-2 gap-2">
            <button
              onClick={() => setCopied(true)}
              className="py-2 px-3 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 text-white font-mono text-[10px] font-bold shadow-lg hover:from-teal-400 hover:to-emerald-500 transition-all flex items-center justify-center gap-1.5"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{copied ? '복사 완료!' : '결과 번호 복사'}</span>
            </button>
            <button 
              className="py-2 px-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-slate-200 font-mono text-[10px] font-semibold transition-all flex items-center justify-center gap-1.5"
            >
              <FileJson className="w-3.5 h-3.5 text-teal-400" />
              <span>JSON 내보내기</span>
            </button>
          </div>

        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-teal-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              판독 페이로드 원클릭 복사 · HTTPS 전송 후 약 1시간 뒤 자동 삭제
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-teal-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>DISPATCH READY</span>
          </div>
        </div>
      </div>
    </div>
  );
};
