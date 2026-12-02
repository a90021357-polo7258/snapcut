// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/VectorizeViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR vectorize & vector converters
// Injected by: Antigravity Potrace-Based Vector Tracing Engine
// Supports: vectorize, png-to-svg, jpg-to-svg, tiff-to-svg, psd-to-svg, eps-to-svg, etc.
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Layers, 
  Sparkles, 
  Sliders, 
  Download, 
  CheckCircle2, 
  Activity, 
  Zap, 
  ShieldCheck, 
  FileCode, 
  ZoomIn, 
  Compass,
  Code
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const PIXEL_SAMPLE = '/assets/showcase/vectorize_pixel_sample.png';

export interface VectorViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] VectorBinarizeViewer
 * - 텍스트: 인메모리 휘도 분석 및 적응형 임계값 에지 검출
 * - 시각화: 저화질 픽셀 비트맵의 휘도 분석 및 Otsu 적응형 이진화(Binarization) 에지 추출
 */
export const VectorBinarizeViewer: React.FC<VectorViewerProps> = ({ toolId }) => {
  const isTiff = toolId === 'tiff-to-svg';
  const isPsd = toolId === 'psd-to-svg';
  const isEps = toolId === 'eps-to-svg';
  const isPngEps = toolId === 'png-to-eps';
  const isJpgEps = toolId === 'jpg-to-eps';
  const isEpsPng = toolId === 'eps-to-png';
  const isEpsJpg = toolId === 'eps-to-jpg';

  const hudTitle = isTiff 
    ? 'TIFF CAD 1200DPI BINARIZER' 
    : isPsd 
    ? 'PSD RLE ALPHA PARSER' 
    : isEps 
    ? 'POSTSCRIPT DSC HEADER PARSER' 
    : isPngEps 
    ? '32-BIT ALPHA EPS BINARIZER' 
    : isJpgEps 
    ? 'DCT NOISE FILTER & OTSU BINARIZER' 
    : isEpsPng 
    ? 'POSTSCRIPT DSC RASTERIZER' 
    : isEpsJpg 
    ? 'POSTSCRIPT STUDIO RASTERIZER' 
    : 'OTSU ADAPTIVE BINARIZER';

  const hudBadge = isTiff 
    ? 'CAD BLUEPRINT: 128/255' 
    : isPsd 
    ? 'LAYER ALPHA: 0~255' 
    : isEps 
    ? '%%BoundingBox SCAN' 
    : isPngEps 
    ? 'ALPHA CUTOFF: 128' 
    : isJpgEps 
    ? 'THRESHOLD: AUTO OTSU' 
    : isEpsPng 
    ? '300 DPI ANTI-ALIASING' 
    : isEpsJpg 
    ? 'WHITE BACKDROP 24-BIT' 
    : 'EDGE THRESHOLD: 128/255';

  const centerBadge = isTiff 
    ? '1200 DPI BLUEPRINT' 
    : isPsd 
    ? 'PSD RLE LAYER' 
    : isEps 
    ? 'POSTSCRIPT DSC' 
    : isPngEps 
    ? 'PNG 32-BIT ALPHA' 
    : isJpgEps 
    ? 'JPG ARTIFACT FILTER' 
    : isEpsPng 
    ? 'EPS 300 DPI' 
    : isEpsJpg 
    ? 'EPS WHITE MATTE' 
    : 'OTSU BINARY';

  const briefText = isTiff 
    ? '1200 DPI 건축·설계 도면 고밀도 래스터 이진화 및 치수선 감지 완료' 
    : isPsd 
    ? 'PSD 레이어 투명 알파 마스크 및 그래픽 경계선 이진화 완료' 
    : isEps 
    ? 'PostScript DSC 헤더 파싱 및 벡터 연산자 스트림 락온 완료' 
    : isPngEps 
    ? '투명 알파 채널 배경 분리 및 로고 실루엣 이진화 락온 완료' 
    : isJpgEps 
    ? 'JPG 블록 압축 노이즈 제거 및 적응형 명암 이진화 검출 완료' 
    : isEpsPng 
    ? 'PostScript DSC %%BoundingBox 분석 및 32-bit 알파 래스터 버퍼 마운트 완료' 
    : isEpsJpg 
    ? 'PostScript 벡터 좌표계 스캔 및 순백 스튜디오 캔버스 합성 준비 완료' 
    : '비트맵 노이즈 소거 및 적응형 임계값 에지 이진화 검출 완료';

  const statText = isTiff 
    ? 'CAD DETECTED' 
    : isPsd 
    ? 'LAYER MASK' 
    : isEps 
    ? 'PSD PARSED' 
    : isPngEps 
    ? 'ALPHA SCAN' 
    : isJpgEps 
    ? 'OTSU FILTER' 
    : isEpsPng 
    ? 'EPS UNPACK' 
    : isEpsJpg 
    ? 'MATTE LOAD' 
    : 'EDGE DETECTED';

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
            {hudTitle}
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/40 font-mono text-[10px] font-black tracking-wide">
          {hudBadge}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 이진화 분석 스캐너 */}
            <div className="relative w-[110px] h-[110px] rounded-lg overflow-hidden border border-teal-400/80 bg-white shadow-2xl flex items-center justify-center p-2">
              <img src={PIXEL_SAMPLE} alt="Bitmap Binarize" className="w-full h-full object-contain filter contrast-200" />

              {/* 스캔 레이저 빔 */}
              <motion.div 
                className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-teal-400 to-transparent shadow-[0_0_8px_#14b8a6]"
                animate={{ top: ['5%', '95%', '5%'] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              />

              <div className="absolute bottom-1 right-1 px-1 py-0.2 rounded bg-black/85 text-teal-300 font-mono text-[6px]">
                {centerBadge}
              </div>
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-teal-400 text-teal-300 font-mono text-[8px] flex items-center gap-1">
              <Activity className="w-3 h-3 text-teal-400" />
              <span>{isTiff ? 'CAD BLUEPRINT DUAL-LEVEL' : isPsd ? 'RLE ALPHA MASK DUAL-LEVEL' : isEps ? 'PS OPERATOR SCAN' : 'LUMINANCE DUAL-LEVEL'}</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-emerald-400 text-emerald-300 font-mono text-[8px]">
              {isTiff ? 'CAD NOISE PURGED' : isPsd ? 'FEATHER NOISE PURGED' : isEps ? 'THUMBNAIL PURGED' : 'NOISE FILTERED'}
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">ALGORITHM</span>
              <span className="font-black text-teal-400">{isTiff ? 'CAD OTSU' : isPsd ? 'RLE ALPHA' : isEps ? 'DSC PARSE' : 'OTSU METHOD'}</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">EDGE INTEGRITY</span>
              <span className="font-black text-white">{isTiff ? '1200 DPI' : isPsd ? '32-BIT ALPHA' : isEps ? '72 PT PS' : 'HIGH CONTRAST'}</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">PROCESS TIME</span>
              <span className="font-black text-emerald-400">{isTiff ? '0.012s' : isPsd ? '0.015s' : isEps ? '0.008s' : '0.008s BUFFER'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-teal-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              {briefText}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-teal-300 font-mono text-xs font-semibold">
            <Zap className="w-3.5 h-3.5" />
            <span>{statText}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] VectorTracePathViewer
 * - 텍스트: 포트레이스(Potrace) 알고리즘 기반 폐곡선 경로 감지
 * - 시각화: 픽셀 톱니바퀴 모서리를 따라 폐곡선 다각형(Polygon) 경로가 추적되는 과정 시각화
 */
export const VectorTracePathViewer: React.FC<VectorViewerProps> = ({ toolId }) => {
  const isTiff = toolId === 'tiff-to-svg';
  const isPsd = toolId === 'psd-to-svg';
  const isEps = toolId === 'eps-to-svg';
  const isPngEps = toolId === 'png-to-eps';
  const isJpgEps = toolId === 'jpg-to-eps';
  const isEpsPng = toolId === 'eps-to-png';
  const isEpsJpg = toolId === 'eps-to-jpg';

  const hudTitle = isTiff 
    ? 'POTRACE CAD CLOSED-PATH TRACER' 
    : isPsd 
    ? 'LAYER OUTLINE SUBPIXEL TRACER' 
    : isEps 
    ? 'POSTSCRIPT COORDINATE INVERTER' 
    : isPngEps 
    ? 'ALPHA BOUNDARY POTRACE TRACER' 
    : isJpgEps 
    ? 'SILHOUETTE CLOSED-LOOP TRACER' 
    : isEpsPng 
    ? 'VECTOR OPERATOR TO PIXEL SCANNER' 
    : isEpsJpg 
    ? 'SOLID VECTOR TO PIXEL BAKER' 
    : 'POTRACE CLOSED-PATH TRACER';

  const hudBadge = isTiff 
    ? '312 CAD NODES LOCKED' 
    : isPsd 
    ? '186 ANCHORS LOCKED' 
    : isEps 
    ? 'Y-FLIP MATRIX TRANSFORM' 
    : isPngEps 
    ? '248 NODES LOCKED' 
    : isJpgEps 
    ? '192 NODES LOCKED' 
    : isEpsPng 
    ? 'MSAA 4X SUBPIXEL' 
    : isEpsJpg 
    ? 'RGB 24-BIT RASTER' 
    : '248 NODES LOCKED';

  const centerBadge = isTiff 
    ? 'CAD WIREFRAME' 
    : isPsd 
    ? 'GRAPHIC OUTLINE' 
    : isEps 
    ? 'PS VECTOR PATH' 
    : isPngEps 
    ? 'LOGO WIREFRAME' 
    : isJpgEps 
    ? 'SILHOUETTE PATH' 
    : isEpsPng 
    ? 'VECTOR RASTERIZE' 
    : isEpsJpg 
    ? 'SOLID BAKE' 
    : 'POLYGON PATH';

  const briefText = isTiff 
    ? '건축 도면 외곽선 및 관통 배관 홀 폐곡선 다각형 경로 감지 완료' 
    : isPsd 
    ? '투명 누끼 그래픽 오브젝트의 서브픽셀 벡터 윤곽선 추적 완료' 
    : isEps 
    ? '수학적 좌하단 원점을 웹 표준 좌상단 원점으로 매트릭스 변환 완료' 
    : isPngEps 
    ? '투명 누끼 로고 경계선 및 내부 관통 홀 다각형 경로 감지 완료' 
    : isJpgEps 
    ? '실루엣 외곽선 및 내부 음영 폐곡선 경로 오차 없이 감지 완료' 
    : isEpsPng 
    ? 'PostScript curveto/lineto 벡터 명령어를 4X MSAA 서브픽셀 래스터로 변환 완료' 
    : isEpsJpg 
    ? '순수 벡터 패스를 순백 배경 픽셀 매트릭스로 색 번짐 없이 고속 베이크 완료' 
    : '포트레이스 알고리즘 기반 폐곡선 및 내부 구멍 경로 감지 완료';

  const statText = isTiff 
    ? 'CAD PATH MAPPED' 
    : isPsd 
    ? 'LAYER TRACED' 
    : isEps 
    ? 'MATRIX ALIGNED' 
    : isPngEps 
    ? 'LOGO TRACED' 
    : isJpgEps 
    ? 'SILHOUETTE MAPPED' 
    : isEpsPng 
    ? 'MSAA RASTERIZED' 
    : isEpsJpg 
    ? 'PIXEL BAKED' 
    : 'PATH MAPPED';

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
            {hudTitle}
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono text-[10px] font-black tracking-wide">
          {hudBadge}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            {/* 노드 포인트 및 경로 추적 와이어프레임 */}
            <div className="relative w-[110px] h-[110px] rounded-lg overflow-hidden border border-sky-400/80 bg-black/90 shadow-2xl flex items-center justify-center p-2">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <polygon 
                  points="50,15 85,50 50,85 15,50" 
                  fill="none" 
                  stroke="#38bdf8" 
                  strokeWidth="2" 
                  strokeDasharray="3,3"
                />
                <circle cx="50" cy="15" r="2.5" fill="#38bdf8" />
                <circle cx="85" cy="50" r="2.5" fill="#38bdf8" />
                <circle cx="50" cy="85" r="2.5" fill="#38bdf8" />
                <circle cx="15" cy="50" r="2.5" fill="#38bdf8" />

                <circle cx="50" cy="50" r="16" fill="none" stroke="#f43f5e" strokeWidth="1.5" />
                <circle cx="50" cy="34" r="2" fill="#f43f5e" />
                <circle cx="66" cy="50" r="2" fill="#f43f5e" />
                <circle cx="50" cy="66" r="2" fill="#f43f5e" />
                <circle cx="34" cy="50" r="2" fill="#f43f5e" />
              </svg>

              <div className="absolute top-1 right-1 px-1 py-0.2 rounded bg-black/85 text-sky-300 font-mono text-[6px]">
                {centerBadge}
              </div>
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-sky-400 text-sky-300 font-mono text-[8px] flex items-center gap-1">
              <Compass className="w-3 h-3 text-sky-400" />
              <span>{isTiff ? 'CAD AXIS SNAP' : isPsd ? 'ALPHA LAYER TRACE' : isEps ? 'MATRIX MAPPING' : 'CLOSED-LOOP TRACING'}</span>
            </div>

            <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-rose-400 text-rose-300 font-mono text-[8px]">
              {isTiff ? 'INTERNAL HOLE DETECTION' : isPsd ? 'INNER CUT PRESERVED' : isEps ? 'OPERATOR PRESERVED' : 'HOLE DETECTION (INNER CUT)'}
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">ENGINE</span>
              <span className="font-black text-sky-400">{isTiff ? 'POTRACE CAD' : isPsd ? 'POTRACE RLE' : isEps ? 'PS TRANSCOMPILER' : 'POTRACE SERVER'}</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">PATHS DETECTED</span>
              <span className="font-black text-white">{isTiff ? 'CAD MULTI-LOOP' : isPsd ? 'LAYER OUTLINE' : isEps ? 'PS COMPOUND' : '2 LOOPS (IN/OUT)'}</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">NODE COUNT</span>
              <span className="font-black text-emerald-400">{isTiff ? '312 VERTICES' : isPsd ? '186 VERTICES' : isEps ? 'EXACT NODES' : '248 VERTICES'}</span>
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
              {briefText}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-sky-300 font-mono text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{statText}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] VectorBezierSmoothViewer
 * - 텍스트: 3차 베지어 곡선 피팅 및 제어점(Control Point) 최적화
 * - 시각화: 스무딩 강도(1~10) 슬라이더 조절에 따라 울퉁불퉁한 다각형이 매끄러운 크리스탈 곡선으로 피팅
 */
export const VectorBezierSmoothViewer: React.FC<VectorViewerProps> = ({ toolId }) => {
  const [smooth, setSmooth] = useState<number>(7);
  const isTiff = toolId === 'tiff-to-svg';
  const isPsd = toolId === 'psd-to-svg';
  const isEps = toolId === 'eps-to-svg';
  const isPngEps = toolId === 'png-to-eps';
  const isJpgEps = toolId === 'jpg-to-eps';
  const isEpsPng = toolId === 'eps-to-png';
  const isEpsJpg = toolId === 'eps-to-jpg';

  const hudTitle = isTiff 
    ? 'LINEAR SNAPPING & BEZIER FIT' 
    : isPsd 
    ? 'FIGMA ANCHOR POINT OPTIMIZER' 
    : isEps 
    ? 'CURVETO TO CUBIC BEZIER FITTER' 
    : isPngEps 
    ? 'curveto POSTSCRIPT BEZIER FITTER' 
    : isJpgEps 
    ? 'PRINT BEZIER CURVE SMOOTHER' 
    : isEpsPng 
    ? 'SUBPIXEL ANTI-ALIASING ENGINE' 
    : isEpsJpg 
    ? 'SHARPNESS & COLOR MATTE ENGINE' 
    : 'CUBIC BEZIER SMOOTHER';

  const hudBadge = isTiff 
    ? `SNAPPING LEVEL: ${smooth}/10` 
    : isPsd 
    ? `ANCHOR REDUCTION: -78%` 
    : isEps 
    ? `PRECISION: 0.001 PT` 
    : isPngEps 
    ? `SMOOTHING: ${smooth}/10` 
    : isJpgEps 
    ? `SMOOTHING: ${smooth}/10` 
    : isEpsPng 
    ? `QUALITY: ${smooth}/10` 
    : isEpsJpg 
    ? `SHARPNESS: ${smooth}/10` 
    : `SMOOTHING LEVEL: ${smooth}/10`;

  const briefText = isTiff 
    ? '수평·수직 설계 선분 직선화 및 원호 3차 베지어 피팅 최적화 완료' 
    : isPsd 
    ? '디자인 에디터용 불필요 앵커 78% 제거 및 매끄러운 베지어 곡선 피팅 완료' 
    : isEps 
    ? 'PostScript curveto 명령어를 SVG 3차 베지어 곡선(C)으로 정밀 변환 완료' 
    : isPngEps 
    ? '3차 베지어 curveto 연산자 피팅 및 불필요 제어점 72% 감축 완료' 
    : isJpgEps 
    ? '인쇄 잉크 번짐 방지 G2 연속성 베지어 곡선 피팅 완료' 
    : isEpsPng 
    ? '투명 알파 경계면 앤티앨리어싱 부드러운 가장자리 보정 완료' 
    : isEpsJpg 
    ? '외곽선 샤프닝 및 순백 배경 색상 대비 최적화 완료' 
    : '3차 베지어 곡선 피팅 및 불필요 제어점 72% 감축 최적화 완료';

  const statText = isTiff 
    ? 'CAD SNAP TUNED' 
    : isPsd 
    ? 'FIGMA READY' 
    : isEps 
    ? 'CUBIC DIRECT' 
    : isPngEps 
    ? 'curveto TUNED' 
    : isJpgEps 
    ? 'PRINT SMOOTHED' 
    : isEpsPng 
    ? 'ALPHA SMOOTHED' 
    : isEpsJpg 
    ? 'SHARP TUNED' 
    : 'REALTIME TUNED';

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
            {hudTitle}
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          {hudBadge}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[360px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          {/* 스무딩 슬라이더 컨트롤러 */}
          <div className="flex items-center gap-2 z-30 bg-black/50 p-1.5 rounded-lg border border-white/10">
            <span className="font-mono text-[8px] text-purple-300 font-bold whitespace-nowrap">
              {isTiff ? '스냅/곡선:' : isPsd ? '앵커 정돈:' : isEps ? '베지어 보정:' : '곡선 최적화:'}
            </span>
            <input 
              type="range" 
              min={1} 
              max={10} 
              value={smooth}
              onChange={(e) => setSmooth(Number(e.target.value))}
              className="flex-1 h-1.5 bg-purple-950 rounded appearance-none cursor-pointer accent-purple-400"
            />
            <span className="font-mono text-[9px] text-purple-300 font-bold w-6">{smooth} Lv</span>
          </div>

          {/* 중앙 베지어 곡선 피팅 캔버스 */}
          <div className="relative w-full h-[125px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
            <div className="relative w-[110px] h-[110px] rounded-lg overflow-hidden border-2 border-purple-400 bg-slate-900 shadow-2xl flex items-center justify-center p-2">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <path 
                  d={`M 50,15 C ${50 + smooth * 2},${15 + smooth} ${85 - smooth},${50 - smooth * 2} 85,50 C ${85 - smooth},${50 + smooth * 2} ${50 + smooth * 2},${85 - smooth} 50,85 C ${50 - smooth * 2},${85 - smooth} ${15 + smooth},${50 + smooth * 2} 15,50 C ${15 + smooth},${50 - smooth * 2} ${50 - smooth * 2},${15 + smooth} 50,15 Z`}
                  fill="#c084fc"
                  fillOpacity="0.25"
                  stroke="#c084fc"
                  strokeWidth="2.5"
                />
                <circle cx="50" cy="50" r="14" fill="#0f172a" stroke="#c084fc" strokeWidth="2" />
              </svg>

              <div className="absolute top-1 right-1 px-1 py-0.2 rounded bg-black/85 text-purple-300 font-mono text-[6px]">
                {isTiff ? 'CAD BEZIER' : isPsd ? 'FIGMA CURVE' : isEps ? 'curveto FIT' : 'BEZIER CURVE'}
              </div>
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-purple-400 text-purple-300 font-mono text-[8px] flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-purple-400" />
              <span>{isTiff ? 'CAD NODE COMPRESSION: -75%' : isPsd ? 'ANCHOR REDUCTION: -78%' : isEps ? 'curveto TO CUBIC: MAPPED' : 'CONTROL POINT REDUCTION: -72%'}</span>
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full flex items-center justify-between px-2 pt-1 font-mono text-[8px] text-slate-400">
            <span>{isTiff ? 'CAD FIT: LINEAR + BEZIER' : isPsd ? 'FIGMA: G2 CONTINUITY' : isEps ? 'PS: DIRECT TRANSPILE' : 'CURVE FIT: CUBIC BEZIER'}</span>
            <span className="text-purple-400 font-bold">{isTiff ? 'BLUEPRINT READY' : isPsd ? 'ANCHOR CLEANED' : isEps ? 'PATH PRESERVED' : 'NODE OPTIMIZED'}</span>
            <span className="text-emerald-400 font-bold">SMOOTH PREVIEW</span>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-purple-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              {briefText}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-purple-300 font-mono text-xs font-semibold">
            <Sliders className="w-3.5 h-3.5" />
            <span>{statText}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] VectorXmlAssemblyViewer
 * - 텍스트: 표준 <path d="..."> 벡터 XML 마크업 빌드
 * - 시각화: 피그마/일러스트레이터/웹에서 즉시 열리는 순수 W3C SVG XML 코드 빌드
 */
export const VectorXmlAssemblyViewer: React.FC<VectorViewerProps> = ({ toolId }) => {
  const isTiff = toolId === 'tiff-to-svg';
  const isPsd = toolId === 'psd-to-svg';
  const isEps = toolId === 'eps-to-svg';
  const isPngEps = toolId === 'png-to-eps';
  const isJpgEps = toolId === 'jpg-to-eps';
  const isEpsPng = toolId === 'eps-to-png';
  const isEpsJpg = toolId === 'eps-to-jpg';

  const hudTitle = isTiff 
    ? 'AUTOCAD & W3C SVG XML BUILDER' 
    : isPsd 
    ? 'FIGMA & WEB STANDARDS SVG COMPILER' 
    : isEps 
    ? 'W3C SVG 1.1 TRANSCOMPILER' 
    : isPngEps 
    ? 'EPS 3.0 POSTSCRIPT COMPILER' 
    : isJpgEps 
    ? 'SILKSCREEN EPS 3.0 COMPILER' 
    : isEpsPng 
    ? 'PNG 32-BIT ALPHA ENCODER' 
    : isEpsJpg 
    ? 'JPEG COMPRESSION BAKER' 
    : 'W3C SVG XML COMPILER';

  const hudBadge = isTiff 
    ? 'CAD VIEWBOX 1:1 PRESERVED' 
    : isPsd 
    ? 'CSS SEPARATED XML' 
    : isEps 
    ? 'CMYK TO sRGB MAPPED' 
    : isPngEps 
    ? '%%BoundingBox BUILT' 
    : isJpgEps 
    ? 'SOLID MONO VECTOR' 
    : isEpsPng 
    ? 'RGBA PNG BUILT' 
    : isEpsJpg 
    ? 'Q=98 STUDIO MATTE' 
    : 'CLEAN VECTOR PATH READY';

  const briefText = isTiff 
    ? 'CAD 및 벡터 편집기 호환 표준 SVG 도면 마크업 빌드 완료' 
    : isPsd 
    ? '피그마 드래그 앤 드롭 및 웹 개발용 시맨틱 SVG 마크업 빌드 완료' 
    : isEps 
    ? '인쇄용 CMYK 색상을 디지털 sRGB로 변환하고 표준 SVG XML 마크업 빌드 완료' 
    : isPngEps 
    ? 'DSC 표준 출판 인쇄용 EPS 3.0 포맷 마크업 빌드 완료' 
    : isJpgEps 
    ? '실크스크린·판촉물 인쇄용 단색 EPS 3.0 벡터 마크업 빌드 완료' 
    : isEpsPng 
    ? '투명 배경이 유지된 32-bit PNG 바이너리 빌드 완료' 
    : isEpsJpg 
    ? '순백 스튜디오 백드롭 합성 및 고화질 98% 품질 JPG 바이너리 빌드 완료' 
    : '피그마·일러스트레이터 호환 W3C 표준 SVG 벡터 마크업 빌드 완료';

  const statText = isTiff 
    ? 'CAD SVG ASSEMBLED' 
    : isPsd 
    ? 'FIGMA SVG ASSEMBLED' 
    : isEps 
    ? 'SVG 1.1 TRANSCOMPILED' 
    : isPngEps 
    ? 'EPS 3.0 ASSEMBLED' 
    : isJpgEps 
    ? 'PRINT EPS ASSEMBLED' 
    : isEpsPng 
    ? 'PNG 32-BIT BUILT' 
    : isEpsJpg 
    ? 'JPG BIND READY' 
    : 'SVG ASSEMBLED';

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
            {hudTitle}
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          {hudBadge}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-[#0d1117] p-2.5 flex flex-col justify-between font-mono text-[8px]">
            <div className="space-y-1 text-slate-300">
              <div className="text-emerald-400 font-bold">
                {isTiff ? '<!-- Clean AutoCAD Compatible SVG Blueprint -->' : isPsd ? '<!-- Figma Clean SVG Layer Markup -->' : isEps ? '<!-- Transcompiled W3C Vector SVG -->' : '<!-- Clean W3C Vector SVG -->'}
              </div>
              <div>&lt;<span className="text-cyan-300">svg</span> <span className="text-amber-300">viewBox</span>="{isTiff ? '0 0 2400 1800' : '0 0 512 512'}" <span className="text-amber-300">xmlns</span>="http://www.w3.org/2000/svg"&gt;</div>
              <div className="pl-3">&lt;<span className="text-cyan-300">path</span> <span className="text-amber-300">d</span>="M256 32 C380 32 480 132 480 256 C480 380 380 480 256 480 Z"</div>
              <div className="pl-6"><span className="text-amber-300">fill</span>="{isTiff ? '#1e293b' : 'currentColor'}" <span className="text-amber-300">fill-rule</span>="evenodd"/&gt;</div>
              <div>&lt;/<span className="text-cyan-300">svg</span>&gt;</div>
            </div>

            <div className="w-full flex items-center justify-between pt-1 border-t border-white/10 text-slate-400 text-[7px]">
              <span>{isTiff ? 'AUTOCAD & ILLUSTRATOR COMPATIBLE' : isPsd ? 'FIGMA DRAG & DROP READY' : isEps ? 'MODERN BROWSERS & FIGMA' : 'STANDARD SVG VECTOR READY'}</span>
              <span className="text-amber-400 font-bold">{isTiff ? '3.2 MB (-95%)' : isPsd ? '5.1 KB (-98%)' : isEps ? '2.1 KB (-90%)' : '2.4 KB (LIGHTWEIGHT)'}</span>
            </div>
          </div>

          {/* 스펙 라인 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">FILE FORMAT</span>
              <span className="font-black text-amber-400">{isTiff ? 'CAD SVG 1.1' : isPsd ? 'FIGMA SVG' : isEps ? 'W3C SVG 1.1' : 'VECTOR SVG'}</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">PATH SYNTAX</span>
              <span className="font-black text-white">{isTiff ? 'CAD M/L/C' : isPsd ? 'CLEAN BEZIER' : isEps ? 'curveto ➔ C' : 'M/C/Z CUBIC'}</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">FILE SIZE</span>
              <span className="font-black text-emerald-400">{isTiff ? '3.2 MB (-95%)' : isPsd ? '5.1 KB (-98%)' : isEps ? '2.1 KB (-90%)' : '2.4 KB (-98%)'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              {briefText}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-amber-300 font-mono text-xs font-semibold">
            <Code className="w-3.5 h-3.5" />
            <span>{statText}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] VectorInstantExportViewer
 * - 텍스트: 1000% 무한 확대해도 깨짐 없는 벡터 SVG 즉시 저장
 * - 시각화: 1000% 줌인 루페 Side-by-Side 비교 (비트맵 계단 ↔ 칼같은 벡터 곡선) 및 SVG 사출
 */
export const VectorInstantExportViewer: React.FC<VectorViewerProps> = ({ toolId }) => {
  const isTiff = toolId === 'tiff-to-svg';
  const isPsd = toolId === 'psd-to-svg';
  const isEps = toolId === 'eps-to-svg';
  const isPngEps = toolId === 'png-to-eps';
  const isJpgEps = toolId === 'jpg-to-eps';
  const isEpsPng = toolId === 'eps-to-png';
  const isEpsJpg = toolId === 'eps-to-jpg';

  const hudTitle = isTiff 
    ? 'CAD PLOTTER VECTOR MASTER READY' 
    : isPsd 
    ? '98% LIGHTWEIGHT WEB SVG READY' 
    : isEps 
    ? 'NATIVE BROWSER & FIGMA SVG READY' 
    : isPngEps 
    ? 'PRINT EPS MASTER READY' 
    : isJpgEps 
    ? 'OFFSET & SILKSCREEN EPS READY' 
    : isEpsPng 
    ? 'TRANSPARENT PNG MASTER READY' 
    : isEpsJpg 
    ? 'STUDIO WHITE JPG READY' 
    : 'VECTOR MASTER READY';

  const hudBadge = isTiff 
    ? 'PLOTTER VECTOR READY' 
    : isPsd 
    ? '50MB PSD ➔ 5KB SVG' 
    : isEps 
    ? 'VECTOR PATH TRANSPILED' 
    : isPngEps 
    ? 'PRINT VECTOR READY' 
    : isJpgEps 
    ? 'CLEAN VECTOR PATH' 
    : isEpsPng 
    ? '300 DPI ALPHA PNG' 
    : isEpsJpg 
    ? 'UNIVERSAL COMPATIBLE' 
    : 'SCALABLE VECTOR SVG';

  const briefText = isTiff 
    ? '대형 현수막·플로터 도면 출력 시 1픽셀 오차 없는 초경량 벡터 SVG 파일 즉시 저장' 
    : isPsd 
    ? '대용량 PSD 대비 98% 용량 감축 및 웹 반응형 SVG 파일 즉시 저장 가능' 
    : isEps 
    ? '모든 최신 브라우저 및 피그마에서 즉시 열리는 W3C 표준 SVG 파일 즉시 저장' 
    : isPngEps 
    ? '인쇄소 및 벡터 편집기 호환 EPS 파일 바로 저장 가능' 
    : isJpgEps 
    ? '대형 현수막·판촉물 인쇄용 벡터 EPS 파일 바로 저장' 
    : isEpsPng 
    ? '웹·앱 디자인 및 피그마에서 바로 쓰는 투명 PNG 파일 즉시 저장 가능' 
    : isEpsJpg 
    ? '모든 기기에서 즉시 열리는 순백 스튜디오 배경 JPG 파일 즉시 저장' 
    : '무한 확대해도 깨짐 없는 클린 벡터 SVG 파일 즉시 저장 가능';

  const statText = isTiff 
    ? 'SAVE CAD SVG' 
    : isPsd 
    ? 'SAVE WEB SVG' 
    : isEps 
    ? 'SAVE MODERN SVG' 
    : isPngEps 
    ? 'SAVE PRINT EPS' 
    : isJpgEps 
    ? 'SAVE SOLID EPS' 
    : isEpsPng 
    ? 'SAVE ALPHA PNG' 
    : isEpsJpg 
    ? 'SAVE STUDIO JPG' 
    : 'SAVE SVG';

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
            {hudTitle}
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          {hudBadge}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] h-[215px] rounded-xl overflow-hidden border border-white/15 bg-black/80 shadow-2xl p-3 flex flex-col justify-between">
          
          <div className="relative w-full h-[135px] rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center gap-2 p-2">
            {/* 좌측: 비트맵 1000% 확대 픽셀 계단 */}
            <div className="flex-1 h-[90px] rounded-lg border border-red-500/50 bg-black/80 p-1 flex flex-col items-center justify-between shadow-lg">
              <div className="w-12 h-12 overflow-hidden border border-red-500/40 rounded flex items-center justify-center">
                <img src={PIXEL_SAMPLE} alt="Bitmap Jagged" className="w-full h-full object-cover scale-150" />
              </div>
              <span className="font-mono text-[6px] text-red-400 font-bold">
                {isTiff ? 'TIFF: 도면 계단 깨짐' : isPsd ? 'PSD: 픽셀 번짐 깨짐' : isEps ? '레거시: 브라우저 미지원' : '비트맵: 계단 깨짐 (픽셀 뭉개짐)'}
              </span>
            </div>

            {/* 우측: 벡터 SVG 1000% 무한 확대 */}
            <div className="flex-1 h-[90px] rounded-lg border border-emerald-400 bg-slate-900 p-1 flex flex-col items-center justify-between shadow-lg">
              <div className="w-12 h-12 overflow-hidden border border-emerald-400/40 rounded flex items-center justify-center p-1">
                <svg className="w-full h-full scale-125" viewBox="0 0 100 100">
                  <path 
                    d="M 50,15 C 64,22 78,36 85,50 C 78,64 64,78 50,85 C 36,78 22,64 15,50 C 22,36 36,22 50,15 Z"
                    fill="#10b981"
                  />
                  <circle cx="50" cy="50" r="14" fill="#0f172a" />
                </svg>
              </div>
              <span className="font-mono text-[6px] text-emerald-400 font-bold">
                {isTiff ? 'SVG 도면: 선명한 벡터 선' : isPsd ? 'SVG: 편집용 벡터 패스' : isEps ? '모던 SVG: 표준 벡터 렌더' : '벡터 SVG: 확대해도 선명함'}
              </span>
            </div>

            <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded bg-black/85 border border-rose-400 text-rose-300 font-mono text-[8px] flex items-center gap-1">
              <Download className="w-3 h-3 text-rose-400" />
              <span>{isTiff ? 'CAD VECTOR SVG' : isPsd ? 'FIGMA READY SVG' : isEps ? 'W3C MODERN SVG' : 'INFINITE VECTOR SVG'}</span>
            </div>
          </div>

          {/* 메타데이터 */}
          <div className="w-full grid grid-cols-3 gap-2 pt-1 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">ZOOM RATIO</span>
              <span className="font-black text-rose-400">1000% INFINITE</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">PIXELATION</span>
              <span className="font-black text-white">0% (NO JAGGIES)</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/10 flex flex-col items-center">
              <span className="text-slate-400 text-[8px]">EXPORT TIME</span>
              <span className="font-black text-emerald-400">{isTiff ? '0.005s' : isPsd ? '0.003s' : isEps ? '0.002s' : '0.003s INSTANT'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 단일 브리핑 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 pointer-events-none">
        <div className="px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-rose-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              {briefText}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-rose-300 font-mono text-xs font-semibold">
            <Download className="w-3.5 h-3.5" />
            <span>{statText}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
