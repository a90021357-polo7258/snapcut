// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/PixelateViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR pixelate
// Injected by: Antigravity Image Precision Engine
// ============================================================================
import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Grid, 
  Layers, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  Lock,
  EyeOff,
  Sparkles,
  MapPinOff
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

/**
 * [STEP 01] PixelateMountViewer
 * - 텍스트: 이미지 메모리 로드 및 마스킹 버퍼 초기화 / 브라우저 우선 프라이버시 언팩 / 격리된 인메모리 샌드박스
 * - 시각화: 브라우저 RAM 내 민감 신분증/계약서 격리 마운트 및 클라우드 업로드 원본 미보관 실드
 */
export const PixelateMountViewer: React.FC = () => {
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
            SERVER IMAGE BUFFER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/40 font-mono text-[10px] font-black tracking-wide">
          HTTPS · 1H AUTO-DELETE ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-mono">
            <span className="text-zinc-300 font-bold flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-orange-400" />
              HTTPS PRIVACY SHIELD
            </span>
            <span className="text-orange-400 font-bold">0.02s MEMORY</span>
          </div>

          {/* 중앙 민감 문서/인물 격리 카드 */}
          <div className="relative h-24 rounded-lg overflow-hidden border border-white/10 bg-black/85 flex items-center justify-between p-3">
            <div className="flex flex-col gap-1 font-mono text-[9px] z-10">
              <span className="text-white font-bold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                보관 정책: HTTPS 전송 · 약 1시간 후 자동 삭제
              </span>
              <span className="text-zinc-400">외부 서버 네트워크 패킷: No Permanent Storage</span>
              <span className="text-orange-400 font-bold mt-1">
                신분증·계좌·얼굴 정보 클라우드 전송 차단
              </span>
            </div>

            <div className="w-16 h-16 rounded-lg bg-orange-500/10 border border-orange-500/30 flex flex-col items-center justify-center text-orange-400 font-mono text-[8px] font-bold">
              <Lock className="w-5 h-5 mb-1" />
              SECURE
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 bg-white/5 p-1.5 rounded">
            <span>ENCRYPTED TRANSFER · TEMP BUFFER</span>
            <span className="text-emerald-400 font-bold">HTTPS · AUTO-DELETE ~1H</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-orange-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            SERVER PIXELATE PIPELINE
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-orange-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          HTTPS · Auto-Delete (~1h)
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] PixelateGridSamplingViewer
 * - 텍스트: 블록 크기 가변 그리드 분할 연산 / 2px~64px 가변 제어 / 선택 영역 좌표 락온
 * - 시각화: 16px/32px 모자이크 블록 타일링 그리드 오버레이 및 타겟팅 뷰파인더
 */
export const PixelateGridSamplingViewer: React.FC = () => {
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
            VARIABLE GRID SAMPLER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          BLOCK SIZE: 16px DYNAMIC ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-emerald-500/30 bg-black/60 shadow-2xl">
          {/* 기저 사진 */}
          <img 
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80" 
            alt="Source Face" 
            className="w-full h-full object-cover opacity-60"
          />

          {/* 중앙 선택 영역 16px 타일링 격자망 */}
          <div className="absolute inset-y-6 inset-x-12 rounded-lg border-2 border-emerald-400 bg-emerald-500/10 shadow-[0_0_24px_rgba(52,211,153,0.4)] overflow-hidden flex flex-col justify-between p-2">
            {/* 16px 격자망 무늬 */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#34d39933_1px,transparent_1px),linear-gradient(to_bottom,#34d39933_1px,transparent_1px)] bg-[size:16px_16px]" />

            <div className="flex justify-between relative z-10">
              <span className="px-1.5 py-0.5 rounded bg-black/80 text-[8px] font-mono text-emerald-300 font-bold border border-emerald-500/30">
                16px GRID MESH
              </span>
              <span className="px-1.5 py-0.5 rounded bg-black/80 text-[8px] font-mono text-white font-bold">
                FACE REGION LOCKED
              </span>
            </div>

            <div className="self-center px-2 py-0.5 rounded bg-black/90 border border-emerald-400/50 text-emerald-300 font-mono text-[9px] font-black relative z-10">
              COORDINATE: [X: 120, Y: 80, W: 240, H: 160]
            </div>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Grid className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            DYNAMIC 2PX~64PX GRID SAMPLING
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          PRECISE TARGET LOCK
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] PixelateDownsampleViewer
 * - 텍스트: 픽셀 평균 색상 다운샘플링 렌더링 / 수학적 비가역 변환 복원 불가 / 60fps 무지연 래스터라이즈
 * - 시각화: 픽셀 블록 단위 단일 평균 색상 사각형 치환 및 AI 역추적 완전 차단 시뮬레이션
 */
export const PixelateDownsampleViewer: React.FC = () => {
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
            IRREVERSIBLE COLOR AVERAGING
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          DE-IDENTIFIED ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-rose-500/30 bg-black/60 shadow-2xl">
          {/* 기저 사진 */}
          <img 
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80" 
            alt="Base Face" 
            className="w-full h-full object-cover opacity-50"
          />

          {/* 중앙 얼굴 영역 모자이크 픽셀화 블록 시연 */}
          <div className="absolute inset-y-6 inset-x-14 rounded-lg overflow-hidden border-2 border-rose-400 shadow-[0_0_24px_rgba(244,63,94,0.4)]">
            <img 
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80" 
              alt="Pixelated Face" 
              className="w-full h-full object-cover"
              style={{ imageRendering: 'pixelated', filter: 'blur(1px) contrast(1.2)' }}
            />
            <div className="absolute inset-0 bg-black/20 flex flex-col justify-between p-2">
              <span className="px-1.5 py-0.5 rounded bg-black/80 text-[8px] font-mono text-rose-300 font-bold self-start border border-rose-500/30">
                16px MEAN PIXEL BLOCKS
              </span>
              <span className="px-2 py-0.5 rounded bg-rose-500/90 text-[8.5px] font-mono text-white font-black self-center shadow-lg">
                AI DE-ANONYMIZATION BLOCKED
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <EyeOff className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            MATHEMATICAL IRREVERSIBLE DOWNSAMPLING
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-rose-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          MOSAIC APPLIED
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] PixelateEdgeBlendViewer
 * - 텍스트: 자연스러운 가장자리 마감 및 마스킹 / 소프트 페더(Feather) 필터 / 비선택 영역 원본 무결성
 * - 시각화: 모자이크 경계선 소프트 페더 알파 블렌딩 및 외곽 원본 100% 무손실 유지
 */
export const PixelateEdgeBlendViewer: React.FC = () => {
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
            FEATHERED EDGE BLENDING
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          FEATHER: 8px SMOOTH ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-blue-500/30 bg-black/75 shadow-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-mono">
            <span className="text-zinc-300 font-bold">EDGE TRANSITION HARMONY</span>
            <span className="text-blue-400 font-bold">ALPHA FEATHERING</span>
          </div>

          {/* 투박한 칼선 vs 부드러운 페더 마감 비교 */}
          <div className="grid grid-cols-2 gap-3 my-1">
            <div className="p-2.5 rounded-lg border border-white/10 bg-black/80 flex flex-col justify-between">
              <span className="font-mono text-[9px] text-zinc-400">일반 모자이크</span>
              <div className="my-1.5 p-1.5 rounded bg-black/90 border border-rose-500/40 text-center">
                <span className="font-mono text-[10px] text-rose-400 font-bold">
                  투박하고 날카로운 칼선
                </span>
              </div>
              <span className="font-mono text-[8px] text-zinc-500">사진 이질감 발생</span>
            </div>

            <div className="p-2.5 rounded-lg border border-blue-500/40 bg-blue-500/10 flex flex-col justify-between">
              <span className="font-mono text-[9px] text-blue-400 font-bold">스냅컷 페더 마스킹</span>
              <div className="my-1.5 p-1.5 rounded bg-black/90 border border-blue-400/40 text-center">
                <span className="font-mono text-[10px] text-blue-300 font-bold">
                  자연스러운 그라데이션
                </span>
              </div>
              <span className="font-mono text-[8px] text-blue-400">배경과 부드럽게 융합</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 bg-white/5 p-1.5 rounded">
            <span>OUTER NON-TARGET PIXELS</span>
            <span className="text-emerald-400 font-bold">BACKGROUND KEPT</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            PRO-GRADE EDGE FEATHERING FILTER
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-blue-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          NATURAL FINISH
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] PixelateSafeExportViewer
 * - 텍스트: EXIF 위치 삭제 및 비식별화 이미지 다운로드 / GPS 위치 메타데이터 클린업 / 원클릭 즉시 다운로드
 * - 시각화: GPS 메타데이터 소거 뱃지 및 비식별화 완성 이미지 원클릭 사출
 */
export const PixelateSafeExportViewer: React.FC = () => {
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
            PRIVACY EXPORT READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          MOSAIC PIXELATE APPLIED ✓
        </div>
      </div>

      {/* 중앙 원클릭 사출 카드 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] rounded-xl overflow-hidden border border-amber-500/40 bg-black/85 shadow-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                <MapPinOff className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white font-mono">ANONYMIZED_PHOTO.PNG</p>
                <p className="text-[10px] text-zinc-400 font-mono">3840 × 2160 · GPS EXIF CLEARED</p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-[9px] font-extrabold border border-emerald-500/40">
              SAFE FOR SNS
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
            <div className="p-2 rounded bg-white/5 border border-white/5 text-zinc-300">
              <span className="text-zinc-400 block text-[9px]">LOCATION SECURITY</span>
              <span className="font-bold text-emerald-400">EXIF GPS REMOVED</span>
            </div>
            <div className="p-2 rounded bg-white/5 border border-white/5 text-zinc-300">
              <span className="text-zinc-400 block text-[9px]">EXPORT SPEED</span>
              <span className="font-bold text-white">0.05s INSTANT</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Download className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            1-CLICK ANONYMIZED PHOTO EXPORT
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-amber-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          PRIVACY SECURED
        </div>
      </div>
    </div>
  );
};
