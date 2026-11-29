// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/ColorBlindnessViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR color-blindness
// Injected by: Antigravity Image Precision Engine
// ============================================================================
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Eye, 
  Layers, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2, 
  Activity, 
  Zap, 
  Download,
  AlertTriangle,
  Check,
  FileCheck
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

/**
 * [STEP 01] ColorBlindLmsConvertViewer
 * - 텍스트: sRGB ➔ LMS 인간 시각 원추세포 색공간 투영 / 생리학적 감도 행렬 계산 / 무손실 32-bit Float
 * - 시각화: 망막 원추세포 L(장파장 적), M(중파장 녹), S(단파장 청) 3중 흡수 스펙트럼 투영 뷰
 */
export const ColorBlindLmsConvertViewer: React.FC = () => {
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
            LMS CONE CELL PROJECTION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/40 font-mono text-[10px] font-black tracking-wide">
          MACHADO MODEL 32F ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/75 shadow-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-mono">
            <span className="text-zinc-300 font-bold flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-orange-400" />
              RETINAL RECEPTOR SENSITIVITY MATRIX
            </span>
            <span className="text-orange-400 font-bold">0.01s LMS</span>
          </div>

          {/* L, M, S 원추세포 3대 흡수 대역폭 카드 */}
          <div className="grid grid-cols-3 gap-2 my-1">
            {[
              { code: 'L-CONE', name: '장파장 (적색)', lambda: '564 nm', color: 'border-rose-500/40 bg-rose-500/10 text-rose-400' },
              { code: 'M-CONE', name: '중파장 (녹색)', lambda: '534 nm', color: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400' },
              { code: 'S-CONE', name: '단파장 (청색)', lambda: '420 nm', color: 'border-blue-500/40 bg-blue-500/10 text-blue-400' },
            ].map((cone, idx) => (
              <div key={idx} className={`p-2.5 rounded-lg border flex flex-col items-center justify-between text-center ${cone.color}`}>
                <span className="font-mono text-[10px] font-black">{cone.code}</span>
                <span className="text-[8.5px] font-medium text-zinc-300 mt-1">{cone.name}</span>
                <span className="font-mono text-[8px] font-bold text-white bg-black/60 px-1.5 py-0.5 rounded mt-1 border border-white/10">
                  {cone.lambda}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 bg-white/5 p-1.5 rounded">
            <span>PHYSIOLOGICAL OPTICAL TRANSFORMATION</span>
            <span className="text-orange-400 font-bold">FLOAT32 PRECISION</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-orange-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            BIOLOGICAL CONE SPACE CONVERSION
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-orange-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          MACHADO ACCURATE
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] ColorBlindDeficiencyMatrixViewer
 * - 텍스트: 제1·제2·제3 색각 이상 손실 매트릭스 연산 / 적록 색약(Protan/Deutan) / 청황 색약(Tritan) 및 전색맹 모드
 * - 시각화: 4대 색각 이상 시각 스펙트럼 칩 및 실시간 결손 시뮬레이션 매트릭스
 */
export const ColorBlindDeficiencyMatrixViewer: React.FC = () => {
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
            DEFICIENCY SIMULATOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          DEUTERANOPIA (녹색맹) ACTIVE ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-emerald-500/30 bg-black/75 shadow-2xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-mono">
            <span className="text-zinc-300 font-bold">4-SPECTRUM DEFICIENCY SELECTOR</span>
            <span className="text-emerald-400 font-bold">REALTIME MAPPING</span>
          </div>

          {/* 4대 색각 모드 칩 그리드 */}
          <div className="grid grid-cols-2 gap-2 my-1">
            {[
              { type: '제1색각 (적색맹)', latin: 'Protanopia', stat: 'L-Cone 결손', active: false },
              { type: '제2색각 (녹색맹)', latin: 'Deuteranopia', stat: 'M-Cone 결손 (95%)', active: true },
              { type: '제3색각 (청색맹)', latin: 'Tritanopia', stat: 'S-Cone 결손', active: false },
              { type: '전색맹 (흑백시각)', latin: 'Achromatopsia', stat: '원추세포 전체 결손', active: false },
            ].map((mode, i) => (
              <div 
                key={i} 
                className={`p-2 rounded-lg border flex flex-col justify-between ${
                  mode.active 
                    ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-300' 
                    : 'border-white/10 bg-black/60 text-zinc-400'
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-mono text-[10px] font-black">{mode.type}</span>
                  {mode.active && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />}
                </div>
                <div className="flex justify-between items-center mt-1 text-[8px] font-mono">
                  <span className="text-zinc-300">{mode.latin}</span>
                  <span className={mode.active ? 'text-emerald-400 font-bold' : 'text-zinc-500'}>{mode.stat}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 bg-white/5 p-1.5 rounded">
            <span>RED-GREEN CONFUSION AXIS</span>
            <span className="text-emerald-400 font-bold">SIMULATED IN REALTIME</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Zap className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            3-TYPE COLOR DEFICIENCY PROJECTION
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          FULL SPECTRUM COVERED
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] ColorBlindRgbSynthViewer
 * - 텍스트: LMS ➔ 디스플레이 sRGB 역변환 래스터라이즈 / 감마 보정 감쇠(Gamma 2.2) / 나란히 보기(Side-by-Side) 렌더
 * - 시각화: 원본 sRGB vs 녹색맹 시야 60fps 무지연 스플릿 비교 슬라이더
 */
export const ColorBlindRgbSynthViewer: React.FC = () => {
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
            SIDE-BY-SIDE SPLIT SYNTH
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          GAMMA 2.2 SYNTHESIZED ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-rose-500/30 bg-black/60 shadow-2xl">
          {/* 기저 사진 (컬러 차트 / 일러스트) */}
          <img 
            src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80" 
            alt="Color Vision Base" 
            className="w-full h-full object-cover opacity-60"
          />

          {/* 좌측 BEFORE 영역 (표준 시각 sRGB) */}
          <div className="absolute inset-y-0 left-0 w-1/2 overflow-hidden border-r-2 border-orange-500">
            <img 
              src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80" 
              alt="Normal Vision" 
              className="absolute inset-0 w-[360px] h-full object-cover opacity-80"
            />
            <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 text-[8px] font-mono text-white border border-white/10 font-bold">
              표준 시각 (STANDARD)
            </span>
          </div>

          {/* 우측 AFTER 영역 (녹색맹 시각 모사) */}
          <span className="absolute top-2 right-2 px-2 py-0.5 rounded bg-rose-500/90 text-[8px] font-mono text-white font-black shadow-lg">
            녹색맹 시야 (DEUTAN)
          </span>

          {/* 중앙 분할선 드래그 핸들 */}
          <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 flex items-center justify-center">
            <div className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center shadow-lg font-mono text-[9px] font-black">
              ↔
            </div>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            DUAL VIEWPORT RASTERIZER
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-rose-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          REAL-TIME COMPARISON
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] ColorBlindContrastAuditViewer
 * - 텍스트: WCAG 2.2 대비율 판정 및 취약 요소 리포팅 / 최소 대비비(4.5:1) 측정 / 구분 불가 인접 색상 알림
 * - 시각화: 텍스트 및 UI 요소의 명암 대비율 실시간 합격(PASS) / 위험(WARN) 판정 감사 패널
 */
export const ColorBlindContrastAuditViewer: React.FC = () => {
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
            WCAG 2.2 CONTRAST AUDITOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          ACCESSIBILITY GRADE: AA PASS ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-blue-500/30 bg-black/75 shadow-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-mono">
            <span className="text-zinc-300 font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
              CONTRAST RATIO & COLOR CONFUSION
            </span>
            <span className="text-emerald-400 font-bold">WCAG AA CERTIFIED</span>
          </div>

          {/* 3대 UI 접근성 감사 항목 */}
          <div className="space-y-1.5 font-mono text-[10px]">
            <div className="p-2 rounded bg-white/5 border border-white/10 flex items-center justify-between">
              <span className="text-zinc-300">본문 텍스트 대비율 (Body Text)</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <Check className="w-3 h-3" /> 7.2 : 1 (PASS)
              </span>
            </div>
            <div className="p-2 rounded bg-white/5 border border-white/10 flex items-center justify-between">
              <span className="text-zinc-300">헤드라인 및 대형 버튼 (CTA)</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <Check className="w-3 h-3" /> 5.4 : 1 (PASS)
              </span>
            </div>
            <div className="p-2 rounded bg-amber-500/10 border border-amber-500/30 flex items-center justify-between">
              <span className="text-amber-300">차트 빨강/초록 범례 혼동 (Legend)</span>
              <span className="text-amber-400 font-bold flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" /> 패턴 보강 권고
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 bg-white/5 p-1.5 rounded">
            <span>OFFICIAL WEB ACCESSIBILITY COMPLIANCE</span>
            <span className="text-blue-400 font-bold">ACCESSIBILITY CHECKED</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <FileCheck className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            WCAG 2.2 CONTRAST RATIO AUDIT
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-blue-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          AUDIT REPORT READY
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] ColorBlindAuditExportViewer
 * - 텍스트: 시뮬레이션 비교 이미지 및 접근성 리포트 저장 / 디자인 검수 회의 및 보고용 고화질 다운로드
 * - 시각화: UX 접근성 인증 보고서 및 고해상도 시뮬레이션 이미지 원클릭 사출
 */
export const ColorBlindAuditExportViewer: React.FC = () => {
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
            ACCESSIBILITY AUDIT REPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          HTTPS · AUTO-DELETE ~1H ✓
        </div>
      </div>

      {/* 중앙 원클릭 사출 카드 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] rounded-xl overflow-hidden border border-amber-500/40 bg-black/85 shadow-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                <FileCheck className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white font-mono">WCAG_AUDIT_REPORT.PDF</p>
                <p className="text-[10px] text-zinc-400 font-mono">SIDE-BY-SIDE HIGH-RES ATTACHED</p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-mono text-[9px] font-extrabold border border-amber-500/40">
              AUDIT PASS
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
            <div className="p-2 rounded bg-white/5 border border-white/5 text-zinc-300">
              <span className="text-zinc-400 block text-[9px]">TARGET STANDARDS</span>
              <span className="font-bold text-emerald-400">WCAG 2.2 LEVEL AA</span>
            </div>
            <div className="p-2 rounded bg-white/5 border border-white/5 text-zinc-300">
              <span className="text-zinc-400 block text-[9px]">OUTPUT FORMAT</span>
              <span className="font-bold text-white">PDF + 4K PNG</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Download className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            INSTANT ACCESSIBILITY AUDIT EXPORT
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-amber-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          DESIGN REVIEW READY
        </div>
      </div>
    </div>
  );
};
