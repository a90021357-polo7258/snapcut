// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/RotatePdfViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR rotate-pdf
// Injected by: Antigravity Universal PDF Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  RotateCw, 
  FileText, 
  Layers, 
  CheckCircle2, 
  Download, 
  Sparkles, 
  Cpu, 
  Compass, 
  RefreshCw,
  Sliders
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] RotatePdfScanOrientationViewer
 * - 텍스트: 문서 페이지 각도 스캐너 & 비정상 회전 감지.
 * - 시각화: 4페이지 계약서(3.8 MB) 각도 분석 [P.1: 90° CW, P.2: 180° 반전, P.3: 270° CW, P.4: 0° 정상]
 */
export const RotatePdfScanOrientationViewer: React.FC = () => {
  const pages = [
    { p: 1, angle: 90, status: '가로 누움 (90° CW)', color: 'text-amber-400 border-amber-500/40 bg-amber-500/10' },
    { p: 2, angle: 180, status: '상하 반전 (180°)', color: 'text-rose-400 border-rose-500/40 bg-rose-500/10' },
    { p: 3, angle: 270, status: '좌측 누움 (270° CW)', color: 'text-amber-400 border-amber-500/40 bg-amber-500/10' },
    { p: 4, angle: 0, status: '수평 정상 (0°)', color: 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10' },
  ];

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutPdfMotionBackground mode="sandbox" />

      {/* 상단 1줄 컴팩트 툴바 */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Compass className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ORIENTATION SENSOR CORE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          3 MISALIGNED PAGES DETECTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              스캔_계약서_회전오류_4Pages.pdf
            </span>
            <span className="font-mono text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/30">
              GYRO SCAN OK
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2 py-1">
            {pages.map((item, idx) => (
              <motion.div
                key={item.p}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.04 * idx, duration: 0.2 }}
                className={`p-1.5 rounded-lg border flex flex-col items-center justify-between h-[68px] ${item.color}`}
              >
                <div className="w-full flex items-center justify-between">
                  <span className="font-mono text-[8px] font-bold">P.{item.p}</span>
                  <span className="font-mono text-[7.5px] font-black">{item.angle}°</span>
                </div>

                <div className="w-6 h-8 rounded border border-white/20 bg-white/5 flex items-center justify-center">
                  <motion.div animate={{ rotate: item.angle }}>
                    <FileText className="w-3.5 h-3.5 opacity-80" />
                  </motion.div>
                </div>

                <span className="text-[7.5px] truncate w-full text-center font-bold">
                  {item.p === 4 ? '정상' : '보정 필요'}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>스캐너 급지 오류로 삐딱해진 페이지 3장 식별</span>
            <span className="text-blue-400 font-bold">READY TO ROTATE</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">총 페이지 수</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">4 PAGES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-rose-300">오류 페이지</div>
          <div className="text-xs font-black font-mono text-rose-400 mt-0.5">3 PAGES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">보관 정책</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">HTTPS · 1H DELETE</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] RotatePdfAngleControlViewer
 * - 텍스트: 90°/180°/270° 회전 컨트롤러 & 시각적 자이로 회전.
 * - 시각화: 원클릭 90° CW 회전 인터랙션 및 실시간 자이로 애니메이션
 */
export const RotatePdfAngleControlViewer: React.FC = () => {
  const [rotationAngle, setRotationAngle] = useState<number>(90);

  const handleSpin = () => {
    setRotationAngle(prev => (prev + 90) % 360);
  };

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutPdfMotionBackground mode="organize" />

      {/* 상단 1줄 컴팩트 툴바 */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <RotateCw className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            GYRO ROTATION CONTROLLER
          </span>
        </div>
        <button
          onClick={handleSpin}
          className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide transition-colors cursor-pointer flex items-center gap-1 shadow-lg"
        >
          <RotateCw className="w-3 h-3" />
          90° 시계방향 회전 ({rotationAngle}°)
        </button>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <RotateCw className="w-3.5 h-3.5 text-amber-400" />
              타겟 페이지 실시간 90° 스핀 프리뷰
            </span>
            <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              TARGET ANGLE: {rotationAngle}°
            </span>
          </div>

          <div className="flex-1 my-1 flex items-center justify-center gap-6">
            <motion.div
              animate={{ rotate: rotationAngle }}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              className="w-[100px] h-[130px] rounded-xl bg-slate-900 border-2 border-amber-400 p-2.5 flex flex-col justify-between shadow-2xl"
            >
              <div className="flex justify-between items-center">
                <span className="font-mono text-[9px] text-amber-300 font-bold">P.1 계약서</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
              </div>
              <div className="space-y-1">
                <div className="h-1 bg-white/20 rounded w-full" />
                <div className="h-1 bg-white/10 rounded w-4/5" />
                <div className="h-1 bg-white/15 rounded w-2/3" />
              </div>
              <span className="text-[8px] font-mono text-slate-400 text-center">300 DPI A4</span>
            </motion.div>

            <div className="space-y-1.5 text-[10px] font-mono text-slate-300">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>회전 모드: 90° CW 일괄</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>선택 페이지: 전 페이지 적용</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                <span>실시간 각도 프리뷰</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>시계방향 / 반시계방향 / 180° 반전 자유 스위칭</span>
            <span className="text-amber-400 font-bold">SMOOTH PREVIEW</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">회전 각도</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">{rotationAngle}° CW</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">반응 속도</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">REALTIME PREVIEW</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">렌더링 물리</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">SPRING STIFF</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] RotatePdfBoxAlignmentViewer
 * - 텍스트: MediaBox / CropBox 지오메트리 좌표계 무손실 정렬.
 * - 시각화: PDF 내부 viewBox 경계 상자 종횡비 자동 스왑 및 텍스트 렌더링 매트릭스 보정
 */
export const RotatePdfBoxAlignmentViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutPdfMotionBackground mode="seal" />

      {/* 상단 1줄 컴팩트 툴바 */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Cpu className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            MEDIABOX GEOMETRY ALIGNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          BBOX COORDINATES RE-MAPPED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              PDF 지오메트리 뷰포트 정렬
            </span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
              MATRIX [0 1 -1 0]
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 py-1">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-slate-400">회전 전 BoundingBox</span>
                <div className="text-xs font-mono font-bold text-slate-300 mt-1">[0 0 842 595]</div>
              </div>
              <div className="text-[10px] text-rose-400/80 font-mono mt-2">
                가로형 LandScape 왜곡<br />인쇄 시 여백 짤림 발생
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/40 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-cyan-300">정렬 후 BoundingBox</span>
                <div className="text-xs font-mono font-bold text-white mt-1">[0 0 595 842]</div>
              </div>
              <div className="text-[10px] text-emerald-300 font-mono mt-2">
                A4 Portrait 수평 정렬 완료<br />인쇄 및 뷰어 여백 0px
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>텍스트 벡터 좌표계 및 이미지 매트릭스 동시 보정</span>
            <span className="text-cyan-400 font-bold">ISO 32000-1 PASS</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">규격 매핑</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">A4 PORTRAIT</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-cyan-300">CropBox 오차</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">ALIGNED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">지오메트리</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">PRESERVED</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] RotatePdfLosslessTransformViewer
 * - 텍스트: 재인코딩 없는 순수 메타데이터 회전 플래그 주입.
 * - 시각화: 래스터 재압축 0% (화질 손실 0.00%), 0.02s 초고속 /Rotate 90 메타데이터 패치
 */
export const RotatePdfLosslessTransformViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutPdfMotionBackground mode="compress" />

      {/* 상단 1줄 컴팩트 툴바 */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Sparkles className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            METADATA ROTATE ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          METADATA TAG UPDATE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-rose-400" />
              순수 메타데이터 회전 플래그 패치
            </span>
            <span className="font-mono text-[10px] text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/30">
              /Rotate 90 INJECTED
            </span>
          </div>

          <div className="space-y-2 py-1">
            <div className="p-2 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-white">비트맵 재압축 손실률</span>
                <div className="text-[10px] font-mono text-slate-400">화질 열화나 픽셀 뭉개짐 0% 효과적 예방</div>
              </div>
              <span className="font-mono text-xs font-bold text-emerald-400">0.00% LOSS</span>
            </div>

            <div className="p-2 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-white">메모리 패치 속도</span>
                <div className="text-[10px] font-mono text-slate-400">객체 바이너리 전체를 재작성하지 않고 헤더만 변경</div>
              </div>
              <span className="font-mono text-xs font-bold text-blue-400">0.02s ULTRA FAST</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>페이지 내 모든 벡터 서체 및 300 DPI 이미지 최대한 보존</span>
            <span className="text-rose-400 font-bold">TAG UPDATED</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">회전 연산 속도</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">HTTPS · ~1H</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-rose-300">화질 손실</div>
          <div className="text-xs font-black font-mono text-rose-400 mt-0.5">MINIMAL LOSS</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">스트림 무결성</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">PRESERVED</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] RotatePdfInstantExportViewer
 * - 텍스트: 정방향 수평 보정 완결 PDF 즉시 사출 & 다운로드.
 * - 시각화: 정제본_계약서_정방향_4Pages.pdf 원클릭 다운로드
 */
export const RotatePdfInstantExportViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutPdfMotionBackground mode="export" />

      {/* 상단 1줄 컴팩트 툴바 */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ROTATION COMPLETE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          ALL PAGES HORIZON ALIGNED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-9 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex flex-col items-center justify-center shadow-inner">
                <FileText className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <span className="text-sm font-bold text-white tracking-tight">정제본_계약서_정방향_4Pages.pdf</span>
                <div className="text-[10px] font-mono text-emerald-300">4 Pages · 3.80 MB · 0° Portrait Aligned</div>
              </div>
            </div>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30 font-bold">
              QUALITY PRESERVED
            </span>
          </div>

          <div className="space-y-1.5 py-1">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Compass className="w-3.5 h-3.5 text-emerald-400" />
                모든 페이지 수평각 0° 통일
              </span>
              <span className="font-mono font-bold text-emerald-400">4/4 ALIGNED</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                인쇄 규격 여백 보정
              </span>
              <span className="font-mono font-bold text-cyan-400">A4 STANDARD</span>
            </div>
          </div>

          <div className="pt-2">
            <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs tracking-wider shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer">
              <Download className="w-4 h-4" />
              정방향 회전 PDF 원클릭 다운로드
            </button>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">처리 속도</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">HTTPS · ~1H</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">보관 정책</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">~1시간 후 삭제</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">표준 호환성</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">PDF/A PASS</div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 🧱 ALIAS EXPORTS FOR RUNTIME RESILIENCE
// ============================================================================
export const RotatePdfExportViewer = RotatePdfInstantExportViewer;
export const RotatePdfScanViewer = RotatePdfScanOrientationViewer;
export const RotatePdfControlViewer = RotatePdfAngleControlViewer;
export const RotatePdfBoxViewer = RotatePdfBoxAlignmentViewer;
export const RotatePdfTransformViewer = RotatePdfLosslessTransformViewer;
