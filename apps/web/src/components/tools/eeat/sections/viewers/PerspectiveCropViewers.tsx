// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/PerspectiveCropViewers.tsx]
// ⚠️ FROZEN LAYOUT BLOCK: VISUAL DEMO FOR perspective-crop
// Injected by: Antigravity Perspective & CamScanner Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ScanLine, 
  Maximize2, 
  Sparkles, 
  ShieldCheck, 
  FileText, 
  CreditCard, 
  Receipt, 
  CheckCircle2, 
  Layers, 
  Eye, 
  SlidersHorizontal,
  Compass,
  Lock
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

/**
 * [STEP 01] PerspectivePinLoupeViewer
 * - 4점 모서리 핀 조준 & 2.4X 플로팅 루페 돋보기
 * - 시각화: 비스듬한 영수증/계약서 위 4점 오렌지 핀과 가이드라인, 핀 상단 2.4X 플로팅 원형 루페 돋보기 뷰파인더
 */
export const PerspectivePinLoupeViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-[#FF4200] animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            4-POINT PIN TRACKER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-[#FF4200]/20 text-[#FF4200] border border-[#FF4200]/40 font-mono text-[10px] font-black tracking-wide">
          CORNERS LOCKED: 4/4 ✓
        </div>
      </div>

      {/* 중앙 4점 핀 & 2.4X 루페 뷰포트 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[350px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/60 shadow-2xl">
          {/* 비스듬한 문서 원본 사진 */}
          <img 
            src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80" 
            alt="Skewed Receipt" 
            className="w-full h-full object-cover opacity-55"
          />

          {/* SVG 4점 원근 사각 연결선 */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <polygon
              points="45,45 295,30 315,185 30,175"
              fill="rgba(255, 66, 0, 0.14)"
              stroke="#FF4200"
              strokeWidth="2"
              strokeDasharray="6 3"
            />
            {/* 대각선 보조선 */}
            <line x1="45" y1="45" x2="315" y2="185" stroke="rgba(255, 66, 0, 0.3)" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="295" y1="30" x2="30" y2="175" stroke="rgba(255, 66, 0, 0.3)" strokeWidth="1" strokeDasharray="4 4" />
          </svg>

          {/* 4점 핀 마커 */}
          {[
            { id: 'TL', top: '45px', left: '45px' },
            { id: 'TR', top: '30px', left: '295px' },
            { id: 'BR', top: '185px', left: '315px' },
            { id: 'BL', top: '175px', left: '30px' },
          ].map((pin) => (
            <div
              key={pin.id}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center"
              style={{ top: pin.top, left: pin.left }}
            >
              <div className="w-5 h-5 rounded-full bg-white shadow-lg border-2 border-[#FF4200] flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#FF4200]" />
              </div>
              <span className="absolute -top-3.5 px-1 rounded bg-[#FF4200] text-white font-mono text-[8px] font-black shadow">
                {pin.id}
              </span>
            </div>
          ))}

          {/* TR 핀 상단 2.4X 플로팅 루페 돋보기 시뮬레이션 */}
          <motion.div
            animate={{ y: [0, -3, 0] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
            className="absolute top-1 right-2 z-30 flex flex-col items-center"
          >
            <div className="w-20 h-20 rounded-full border-2 border-white shadow-2xl bg-black/95 ring-2 ring-[#FF4200] overflow-hidden flex items-center justify-center relative">
              <img 
                src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80" 
                alt="Loupe Zoom" 
                className="w-full h-full object-cover scale-250 opacity-90"
              />
              {/* 십자선 크로스헤어 */}
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <div className="w-full h-[1px] bg-[#FF4200]/80 shadow-[0_0_4px_#FF4200]" />
                <div className="h-full w-[1px] bg-[#FF4200]/80 shadow-[0_0_4px_#FF4200] absolute" />
                <span className="w-2 h-2 rounded-full border border-white bg-[#FF4200] absolute" />
              </div>
              <span className="absolute bottom-1 px-1 rounded bg-black/80 text-[8px] font-mono text-orange-400 font-black">
                2.4X LOUPE
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 하단 인터랙티브 드로어 */}
      <div className="absolute inset-x-3.5 bottom-3.5 z-30 pointer-events-none">
        <div className="w-full rounded-xl bg-black/90 backdrop-blur-xl border border-white/15 p-2.5 px-3.5 flex items-center justify-between shadow-2xl">
          <div className="flex items-center gap-2.5">
            <span className="px-1.5 py-0.5 rounded bg-[#FF4200]/20 text-[#FF4200] border border-[#FF4200]/40 text-[9px] font-mono font-bold">
              PIN LOUPE
            </span>
            <span className="text-xs font-semibold text-white">손가락에 가려지지 않는 2.4X 플로팅 돋보기</span>
          </div>
          <span className="font-mono text-[10px] text-emerald-400 font-bold">4-POINT DRAG</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] PerspectiveHomographyViewer
 * - 3×3 호모그래피 평탄화
 * - 시각화: 3D 사다리꼴 메쉬 ➔ 직사각형 평면 전개 기하 변환 다이어그램 & Bilinear 픽셀 보간
 */
export const PerspectiveHomographyViewer: React.FC = () => {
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
            3×3 HOMOGRAPHY WARP
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          HOMOGRAPHY WARP READY
        </div>
      </div>

      {/* 중앙 투영 기하 평탄화 다이어그램 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[350px] h-[215px] rounded-xl overflow-hidden border border-cyan-500/30 bg-black/75 shadow-2xl p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono border-b border-white/10 pb-2">
            <span className="text-zinc-400 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-cyan-400" />
              PROJECTIVE MATRIX INVERSE
            </span>
            <span className="text-cyan-400 font-bold">CANVAS BILINEAR</span>
          </div>

          {/* 중앙 변환 전후 그래픽 */}
          <div className="grid grid-cols-2 gap-3 items-center my-auto">
            {/* 좌측: 사다리꼴 원근 메쉬 */}
            <div className="h-28 rounded-lg bg-black/50 border border-cyan-500/30 p-2 flex flex-col items-center justify-center relative overflow-hidden">
              <span className="absolute top-1.5 left-2 text-[9px] font-mono text-zinc-400 font-bold">SKEWED TRAPEZOID</span>
              <div 
                className="w-20 h-16 border-2 border-red-400/80 bg-red-500/10 rounded flex items-center justify-center text-[9px] font-mono text-red-300 font-bold"
                style={{ transform: 'perspective(200px) rotateY(-25deg) rotateX(20deg)' }}
              >
                사다리꼴 왜곡
              </div>
              <span className="text-[9px] text-red-400 font-mono mt-1">ANGLE: -24.8°</span>
            </div>

            {/* 우측: 직사각형 수평/수직 복원 */}
            <div className="h-28 rounded-lg bg-black/50 border border-emerald-500/40 p-2 flex flex-col items-center justify-center relative overflow-hidden">
              <span className="absolute top-1.5 left-2 text-[9px] font-mono text-emerald-400 font-bold">WARPED FLAT (0.0°)</span>
              <div className="w-20 h-16 border-2 border-emerald-400 bg-emerald-500/15 rounded flex items-center justify-center text-[9px] font-mono text-emerald-300 font-extrabold shadow-[0_0_12px_rgba(52,211,153,0.3)]">
                정면 직사각형
              </div>
              <span className="text-[9px] text-emerald-400 font-mono mt-1">RECTIFIED VIEW (예시)</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-300 bg-white/5 px-2.5 py-1 rounded">
            <span>CLOSED-FORM HOMOGRAPHY</span>
            <span className="text-cyan-400 font-bold">H⁻¹ BILINEAR INTERPOLATION</span>
          </div>
        </div>
      </div>

      {/* 하단 인터랙티브 드로어 */}
      <div className="absolute inset-x-3.5 bottom-3.5 z-30 pointer-events-none">
        <div className="w-full rounded-xl bg-black/90 backdrop-blur-xl border border-white/15 p-2.5 px-3.5 flex items-center justify-between shadow-2xl">
          <div className="flex items-center gap-2.5">
            <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-[9px] font-mono font-bold">
              PLANAR WARP
            </span>
            <span className="text-xs font-semibold text-white">사다리꼴 문서를 정면 직사각형으로 복원</span>
          </div>
          <span className="font-mono text-[10px] text-cyan-400 font-bold">CANVAS WARP</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] PerspectiveMagicScanViewer
 * - 조명 그림자 제거 & 매직 스캔 미백
 * - 시각화: 어두운 방 조명 그림자가 제거되고 종이가 새하얗게 미백되며 활자가 선명해지는 Before/After 비교
 */
export const PerspectiveMagicScanViewer: React.FC = () => {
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
            MAGIC SCAN FILTER ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          SHADOW PURGED: 94% BLEACHED ✓
        </div>
      </div>

      {/* 중앙 매직 스캔 비교 뷰 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[350px] h-[215px] rounded-xl overflow-hidden border border-amber-500/40 bg-black/80 shadow-2xl flex flex-col justify-between p-3">
          <div className="flex items-center justify-between text-[11px] font-mono border-b border-white/10 pb-2">
            <span className="text-zinc-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              SHADOW & ILLUMINATION CORRECTION
            </span>
            <span className="text-amber-400 font-bold">XEROX WHITE</span>
          </div>

          {/* 중앙 비교 영수증 시뮬레이션 */}
          <div className="relative h-28 rounded-lg overflow-hidden border border-white/10 flex items-center justify-between">
            {/* 좌측: 그림자 있는 어두운 영수증 */}
            <div className="w-1/2 h-full bg-[#c8c2b5] p-2 flex flex-col justify-between border-r border-black/40 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-black/60 to-transparent pointer-events-none" />
              <div className="font-mono text-[8px] text-zinc-900 font-bold">
                <p>RECEIPT #9281</p>
                <p className="text-[7px] text-zinc-700">2026-11-02 14:22</p>
              </div>
              <div className="space-y-0.5 font-mono text-[8px] text-zinc-800">
                <div className="flex justify-between"><span>ITEM 01</span><span>$14.00</span></div>
                <div className="flex justify-between font-bold"><span>TOTAL</span><span>$38.50</span></div>
              </div>
              <span className="px-1 py-0.2 rounded bg-black/70 text-zinc-300 text-[8px] font-mono self-start z-10">
                RAW SHADOW
              </span>
            </div>

            {/* 우측: 매직 스캔으로 새하얗게 표백되고 잉크가 짙어진 영수증 */}
            <div className="w-1/2 h-full bg-white p-2 flex flex-col justify-between relative shadow-inner">
              <div className="font-mono text-[8px] text-black font-black">
                <p>RECEIPT #9281</p>
                <p className="text-[7px] text-zinc-600">2026-11-02 14:22</p>
              </div>
              <div className="space-y-0.5 font-mono text-[8px] text-black font-bold">
                <div className="flex justify-between"><span>ITEM 01</span><span>$14.00</span></div>
                <div className="flex justify-between font-black text-slate-900"><span>TOTAL</span><span>$38.50</span></div>
              </div>
              <span className="px-1 py-0.2 rounded bg-emerald-600 text-white text-[8px] font-mono font-bold self-end z-10 shadow">
                ✨ MAGIC SCAN
              </span>
            </div>

            {/* 중앙 레이저 스캔 분할선 */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-amber-400 shadow-[0_0_8px_#f59e0b]" />
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-300 bg-white/5 px-2.5 py-1 rounded">
            <span>ADAPTIVE THRESHOLD</span>
            <span className="text-amber-400 font-bold">INK CONTRAST +85%</span>
          </div>
        </div>
      </div>

      {/* 하단 인터랙티브 드로어 */}
      <div className="absolute inset-x-3.5 bottom-3.5 z-30 pointer-events-none">
        <div className="w-full rounded-xl bg-black/90 backdrop-blur-xl border border-white/15 p-2.5 px-3.5 flex items-center justify-between shadow-2xl">
          <div className="flex items-center gap-2.5">
            <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[9px] font-mono font-bold">
              MAGIC SCAN
            </span>
            <span className="text-xs font-semibold text-white">불균일 조명 그림자 제거 및 종이 미백</span>
          </div>
          <span className="font-mono text-[10px] text-amber-400 font-bold">94% BLEACHED</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] PerspectiveRatioPresetsViewer
 * - A4·신분증·영수증 규격 스냅
 * - 시각화: A4(1:1.414), 신분증/카드(85.6:54), 영수증(1:2.5) 3대 국제 규격 원클릭 스냅 다이어그램
 */
export const PerspectiveRatioPresetsViewer: React.FC = () => {
  const [selectedRatio, setSelectedRatio] = useState<'a4' | 'idcard' | 'receipt'>('a4');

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
          <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            STANDARD RATIO SNAP
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/40 font-mono text-[10px] font-black tracking-wide">
          PRESET: ISO 216 STANDARD ✓
        </div>
      </div>

      {/* 중앙 규격 선택 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[350px] h-[215px] rounded-xl overflow-hidden border border-violet-500/30 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          {/* 규격 선택 칩 바 */}
          <div className="flex items-center justify-center gap-2">
            {[
              { id: 'a4', label: 'A4 서류 (1:1.414)', icon: FileText },
              { id: 'idcard', label: '신분증/카드 (85.6:54)', icon: CreditCard },
              { id: 'receipt', label: '영수증 (1:2.5)', icon: Receipt },
            ].map((p) => {
              const Icon = p.icon;
              const isSel = selectedRatio === p.id;
              return (
                <div
                  key={p.id}
                  className={`px-2.5 py-1 rounded-lg text-[9px] font-mono font-bold flex items-center gap-1.5 transition-all ${
                    isSel 
                      ? 'bg-violet-600 text-white shadow-lg ring-1 ring-violet-400' 
                      : 'bg-white/5 text-zinc-400 border border-white/10'
                  }`}
                >
                  <Icon className="w-3 h-3" />
                  <span>{p.label}</span>
                </div>
              );
            })}
          </div>

          {/* 중앙 가변 프레임 모핑 */}
          <div className="relative h-24 flex items-center justify-center my-auto">
            <div className="w-36 h-24 border-2 border-dashed border-violet-400/80 bg-violet-500/10 rounded-lg flex flex-col items-center justify-center p-2 shadow-[0_0_20px_rgba(139,92,246,0.3)]">
              <FileText className="w-5 h-5 text-violet-300 mb-1" />
              <span className="font-mono text-[10px] font-black text-white">ISO 216 A4 (210×297mm)</span>
              <span className="font-mono text-[8px] text-violet-300">ASPECT 1 : 1.4142 SNAP</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-300 bg-white/5 px-2.5 py-1 rounded">
            <span>GOVERNMENT & LEGAL FIT</span>
            <span className="text-violet-400 font-bold">1-CLICK ADAPTIVE RATIO</span>
          </div>
        </div>
      </div>

      {/* 하단 인터랙티브 드로어 */}
      <div className="absolute inset-x-3.5 bottom-3.5 z-30 pointer-events-none">
        <div className="w-full rounded-xl bg-black/90 backdrop-blur-xl border border-white/15 p-2.5 px-3.5 flex items-center justify-between shadow-2xl">
          <div className="flex items-center gap-2.5">
            <span className="px-1.5 py-0.5 rounded bg-violet-500/20 text-violet-300 border border-violet-500/40 text-[9px] font-mono font-bold">
              RATIO PRESETS
            </span>
            <span className="text-xs font-semibold text-white">A4 서류·신분증·영수증 국제 규격 스냅</span>
          </div>
          <span className="font-mono text-[10px] text-violet-400 font-bold">1-CLICK FIT</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] PerspectiveInstantExportViewer
 * - 브라우저 우선 보안 사출
 * - 시각화: 브라우저 내 직접 원근 보정 및 다운로드 완료 상태 예시
 */
export const PerspectiveInstantExportViewer: React.FC = () => {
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
            IN-BROWSER PRIVATE EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          IN-BROWSER PROCESSING ✓
        </div>
      </div>

      {/* 중앙 브라우저 내보내기 카드 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] rounded-xl overflow-hidden border border-emerald-500/40 bg-black/85 shadow-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                <ScanLine className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white font-mono">FLAT_RECEIPT_SCAN.PNG</p>
                <p className="text-[10px] text-zinc-400 font-mono">1.8 MB · 2480×3508 · A4 300DPI</p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-[9px] font-extrabold border border-emerald-500/40">
              READY
            </span>
          </div>

          {/* 사출 규격 메트릭 바 */}
          <div className="grid grid-cols-3 gap-2 text-center font-mono">
            <div className="p-2 rounded-lg bg-white/5 border border-white/5">
              <span className="text-[9px] text-zinc-400 block">PROCESSING</span>
              <span className="text-xs font-bold text-emerald-400">브라우저 직접 처리</span>
            </div>
            <div className="p-2 rounded-lg bg-white/5 border border-white/5">
              <span className="text-[9px] text-zinc-400 block">SPEED</span>
              <span className="text-xs font-bold text-[#FF4200]">BROWSER</span>
            </div>
            <div className="p-2 rounded-lg bg-white/5 border border-white/5">
              <span className="text-[9px] text-zinc-400 block">COST</span>
              <span className="text-xs font-bold text-cyan-400">0원 무료</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 인터랙티브 드로어 */}
      <div className="absolute inset-x-3.5 bottom-3.5 z-30 pointer-events-none">
        <div className="w-full rounded-xl bg-black/90 backdrop-blur-xl border border-white/15 p-2.5 px-3.5 flex items-center justify-between shadow-2xl">
          <div className="flex items-center gap-2.5">
            <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[9px] font-mono font-bold">
              IN-BROWSER SECURITY
            </span>
            <span className="text-xs font-semibold text-white">브라우저 안에서 직접 원근 보정 후 바로 저장</span>
          </div>
          <span className="font-mono text-[10px] text-emerald-400 font-bold">BROWSER ONLY</span>
        </div>
      </div>
    </div>
  );
};

