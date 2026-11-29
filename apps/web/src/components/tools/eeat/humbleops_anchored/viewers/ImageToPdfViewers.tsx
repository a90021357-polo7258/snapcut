// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/ImageToPdfViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR image-to-pdf
// Injected by: Antigravity In-Memory Multi-Image to PDF Binder Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Download, 
  Layers, 
  MoveHorizontal, 
  Cpu, 
  Printer, 
  FileCheck2,
  Maximize2
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const SAMPLE_DOC_IMG = 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80';

export interface ImageToPdfViewerProps {
  spec?: {
    toolId?: string;
    category?: string;
    title?: string;
    [key: string]: any;
  };
}

/**
 * [STEP 01] ImageToPdfBitmapDecodeViewer
 * - 텍스트: 인메모리 다중 이미지 픽셀 매트릭스 디코딩.
 * - 시각화: 포맷별(TIFF 도면, GIF 키프레임, HEIC 증빙, 일반 사진) 맞춤 0.01s 디코딩 스택
 */
export const ImageToPdfBitmapDecodeViewer: React.FC<ImageToPdfViewerProps> = ({ spec }) => {
  const isTiff = spec?.toolId === 'tiff-to-pdf';
  const isGif = spec?.toolId === 'gif-to-pdf';
  const isHeic = spec?.toolId === 'heic-to-pdf';
  const isPng = spec?.toolId === 'png-to-pdf';
  const isWebp = spec?.toolId === 'webp-to-pdf';
  const isJpg = spec?.toolId === 'jpg-to-pdf';
  const isEps = spec?.toolId === 'eps-to-pdf';

  const stackCards = isTiff
    ? [
        { name: '건축평면도_A1.tiff', size: '48.2 MB', tag: '1200 DPI CAD' },
        { name: '입면상세도.tiff', size: '32.1 MB', tag: '600 DPI LZW' },
        { name: '구조단면도.tiff', size: '18.4 MB', tag: '300 DPI FIT' },
      ]
    : isGif
    ? [
        { name: 'FRAME_01_START.gif', size: '1.4 MB', tag: '24 FPS SEQ' },
        { name: 'FRAME_12_ACTION.gif', size: '1.8 MB', tag: 'KEYFRAME' },
        { name: 'FRAME_24_LOOP.gif', size: '1.5 MB', tag: 'LOOP END' },
      ]
    : isHeic
    ? [
        { name: '법인카드영수증.heic', size: '3.4 MB', tag: 'APPLE HEIF' },
        { name: '임대차계약서.heic', size: '2.9 MB', tag: 'A4 RATIO' },
        { name: '세무증빙자료.heic', size: '3.1 MB', tag: 'GOV PROOF' },
      ]
    : isPng
    ? [
        { name: '기업CI로고_투명.png', size: '1.2 MB', tag: '32-BIT RGBA' },
        { name: '대표이사전자직인.png', size: '840 KB', tag: 'ALPHA PRESERVED' },
        { name: '사업자등록증차트.png', size: '2.6 MB', tag: 'FLATTEN WHITE' },
      ]
    : isWebp
    ? [
        { name: '웹쇼핑몰상품상세.webp', size: '620 KB', tag: 'VP8L LOSSLESS' },
        { name: '포털뉴스캡처시안.webp', size: '940 KB', tag: 'WEB TO PRINT' },
        { name: 'UI디자인시안_03.webp', size: '1.1 MB', tag: 'RGB 300DPI' },
      ]
    : isJpg
    ? [
        { name: '스마트폰영수증촬영.jpg', size: '2.4 MB', tag: 'EXIF 90° FIXED' },
        { name: '신분증사본촬영.jpg', size: '1.8 MB', tag: 'GYRO ALIGNED' },
        { name: '계약서실사사진.jpg', size: '3.1 MB', tag: 'A4 RATIO' },
      ]
    : isEps
    ? [
        { name: '브랜드심볼_벡터.eps', size: '4.8 MB', tag: 'POSTSCRIPT' },
        { name: '출판도서표지.eps', size: '8.2 MB', tag: 'CMYK SPOT' },
        { name: '패키지칼선도면.eps', size: '3.6 MB', tag: 'VECTOR PATH' },
      ]
    : [
        { name: '계약서_01.jpg', size: '2.4 MB', tag: 'A4 RATIO' },
        { name: '도면스캔_02.png', size: '3.1 MB', tag: 'EXIF 90° FIXED' },
        { name: '별첨서류_03.webp', size: '1.2 MB', tag: 'RGB 300DPI' },
      ];

  const hudTitle = isTiff
    ? 'TIFF CAD STREAM DECODER'
    : isGif
    ? 'GIF FRAME STREAM DECODER'
    : isHeic
    ? 'APPLE HEIF STREAM DECODER'
    : isPng
    ? 'PNG 32-BIT ALPHA DECODER'
    : isWebp
    ? 'WEBP VP8/VP8L STREAM DECODER'
    : isJpg
    ? 'JPG CAMERA EXIF DECODER'
    : isEps
    ? 'POSTSCRIPT VECTOR TRANSLATOR'
    : 'IMAGE STREAM DECODER';

  const bottomStatus = isTiff
    ? '대용량 TIFF 도면 LZW 압축 해제 및 고해상도 분석 완료'
    : isGif
    ? '24 FPS 애니메이션 GIF 키프레임 분해 및 타임라인 동기화 완료'
    : isHeic
    ? '아이폰 HEIF 고효율 이미지 libheif 네이티브 디코딩 완료'
    : isPng
    ? '32-bit 투명 알파(RGBA) 채널 보존 및 인쇄용 화이트 백드롭 매팅 완료'
    : isWebp
    ? 'Google VP8/VP8L 비트스트림 언팩 및 300 DPI 바인딩 완료'
    : isJpg
    ? '스마트폰 촬영본 EXIF 자이로 센서 자동 회전 보정 및 YCbCr 디코딩 완료'
    : isEps
    ? 'PostScript Level 2/3 벡터 명령 스트림 파싱 및 PDF 1:1 트랜스컴파일 완료'
    : '다중 이미지 디코딩 및 방향 센서 정렬 완료';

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
            {hudTitle}
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          {isTiff ? 'LZW 1200 DPI' : isGif ? '24 FPS 3 FRAMES' : isHeic ? 'APPLE HEIF' : isPng ? '32-BIT ALPHA' : isWebp ? 'VP8L STREAM' : isJpg ? 'EXIF GYRO' : isEps ? 'POSTSCRIPT' : '3 SHEETS DETECTED'}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/90 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-mono text-white/50">
              <span className="flex items-center gap-1.5 text-cyan-400">
                <FileText className="w-3.5 h-3.5" /> {isTiff ? 'CAD DRAWING STACK' : isGif ? 'ANIMATED FRAME QUEUE' : isHeic ? 'HEIC PROOF STACK' : isPng ? 'ALPHA PNG STACK' : isWebp ? 'WEBP STREAM QUEUE' : isJpg ? 'CAMERA EXIF STACK' : isEps ? 'POSTSCRIPT QUEUE' : 'RAW IMAGE STACK'}
              </span>
              <span>{isTiff ? 'PLOTTER: AUTO-SCALE' : isGif ? '24 FPS: SYNCHRONIZED' : isPng ? 'RGBA: ALPHA-LOCKED' : isWebp ? 'VP8: DEBLOCKED' : isEps ? 'POSTSCRIPT: NATIVE' : 'ORIENTATION: 0° AUTO-ALIGNED'}</span>
            </div>

            {/* 3장 낱장 카드 스택 */}
            <div className="grid grid-cols-3 gap-2 pt-1">
              {stackCards.map((doc, idx) => (
                <div key={idx} className="relative rounded-xl overflow-hidden border border-white/15 bg-slate-900 p-2 flex flex-col justify-between h-[115px]">
                  <div className="text-[9px] font-mono font-bold text-white/80 truncate">
                    #{idx + 1} {doc.name}
                  </div>
                  <div className="my-auto flex flex-col items-center justify-center">
                    <FileText className="w-6 h-6 text-cyan-400/80 mb-1" />
                    <span className="text-[8px] font-mono text-white/40">{doc.size}</span>
                  </div>
                  <span className="px-1 py-0.2 rounded bg-cyan-500/20 text-cyan-300 font-mono text-[7px] text-center font-bold">
                    {doc.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">{isTiff ? 'CAD RESOLUTION:' : isGif ? 'FRAME TIMING:' : isPng ? 'ALPHA CHANNEL:' : isWebp ? 'WEBP DECODE:' : isEps ? 'VECTOR TRANSLATE:' : 'EXIF ROTATION:'}</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> {isTiff ? '1200 DPI VECTOR FIT' : isGif ? '0.04s INTERVAL SYNC' : isPng ? '32-BIT RGBA PRESERVED' : isWebp ? 'VP8L INTRA-FRAME' : isEps ? 'POSTSCRIPT TO PDF 1:1' : 'GYRO COMPENSATED'}
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-semibold text-white/90 truncate max-w-[280px] sm:max-w-none">
            {bottomStatus}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-300 font-mono text-[10px] font-bold border border-cyan-500/30">
            LOADED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] ImageToPdfPageLayoutViewer
 * - 텍스트: A4·Letter 용지 여백 및 가로세로 비율 맞춤.
 * - 시각화: A4(210×297mm) 용지 규격 가상 조판 뷰어 (Fit / Margin / Bleed 프리셋)
 */
export const ImageToPdfPageLayoutViewer: React.FC = () => {
  const [marginMode, setMarginMode] = useState<'fit' | 'bleed'>('fit');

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
            A4 PRINT LAYOUT ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          210 × 297 MM · ISO-216
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/90 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">PAGE COMPOSITION</span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setMarginMode('fit')}
                  className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold transition-all ${
                    marginMode === 'fit' ? 'bg-indigo-500 text-white shadow-md' : 'bg-white/10 text-white/50'
                  }`}
                >
                  여백 맞춤 (Fit)
                </button>
                <button
                  onClick={() => setMarginMode('bleed')}
                  className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold transition-all ${
                    marginMode === 'bleed' ? 'bg-cyan-500 text-black shadow-md' : 'bg-white/10 text-white/50'
                  }`}
                >
                  풀 블리드 (Full)
                </button>
              </div>
            </div>

            {/* A4 시트 가상 조판 프레임 */}
            <div className="flex items-center justify-center py-1">
              <div className={`relative w-[130px] h-[115px] rounded-lg bg-white shadow-2xl transition-all duration-300 flex items-center justify-center overflow-hidden ${
                marginMode === 'fit' ? 'p-2' : 'p-0'
              }`}>
                <img src={SAMPLE_DOC_IMG} alt="Document Page" className="w-full h-full object-cover rounded" />
                <div className="absolute top-1 right-1 px-1.5 py-0.2 rounded bg-black/80 font-mono text-[7px] text-white">
                  A4
                </div>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">ASPECT RATIO PRESERVED:</span>
            <span className="text-indigo-300 font-bold flex items-center gap-1">
              <Maximize2 className="w-3 h-3" /> NO CROPPING DISTORTION
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Printer className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-semibold text-white/90">
            A4 표준 인쇄 규격 자동 맞춤 및 여백 정렬 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-indigo-500/20 text-indigo-300 font-mono text-[10px] font-bold border border-indigo-500/30">
            A4 READY
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] ImageToPdfPageReorderViewer
 * - 텍스트: 드래그 앤 드롭 기반 페이지 순서 직관적 재배치.
 * - 시각화: 1페이지 ↔ 2페이지 스왑 및 인터랙티브 바인더 스택 순서 재배열
 */
export const ImageToPdfPageReorderViewer: React.FC = () => {
  const [pages, setPages] = useState(['Page 1 (표지)', 'Page 2 (본문)', 'Page 3 (서명)']);

  const handleSwap = () => {
    setPages([pages[1], pages[0], pages[2]]);
  };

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
            INTERACTIVE REORDER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          DRAG & DROP ACTIVE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/90 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-mono text-white/50">
              <span className="flex items-center gap-1.5 text-amber-300">
                <Layers className="w-3.5 h-3.5" /> BINDER SEQUENCE
              </span>
              <button
                onClick={handleSwap}
                className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 hover:bg-amber-500/30 transition-colors flex items-center gap-1 text-[9px] font-bold"
              >
                <MoveHorizontal className="w-3 h-3" /> 순서 바꾸기 (Swap)
              </button>
            </div>

            {/* 순서 재배치 썸네일 스트립 */}
            <div className="grid grid-cols-3 gap-2 pt-1">
              {pages.map((p, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 flex flex-col items-center justify-between h-[115px] cursor-grab active:cursor-grabbing">
                  <div className="w-full flex items-center justify-between text-[9px] font-mono">
                    <span className="text-amber-400 font-bold">#0{idx + 1}</span>
                    <span className="text-white/40">PAGE</span>
                  </div>
                  <div className="w-12 h-14 rounded bg-slate-800 border border-white/10 flex items-center justify-center text-white/70 font-mono text-[10px]">
                    DOC
                  </div>
                  <span className="text-[9px] font-mono text-white/80 truncate w-full text-center">
                    {p}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">BINDER SEQUENCE:</span>
            <span className="text-amber-400 font-bold">01 ➔ 02 ➔ 03 READY</span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-semibold text-white/90">
            드래그 앤 드롭 실시간 페이지 정렬 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold border border-amber-500/30">
            REORDERED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] ImageToPdfCompileViewer
 * - 텍스트: 고압축 무손실 스트림 벡터 PDF 빌드 어셈블리.
 * - 시각화: 300DPI 크리스털 인쇄용 무손실 압축 및 초고속 WASM PDF 바이너리 컴파일
 */
export const ImageToPdfCompileViewer: React.FC = () => {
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
            SERVER PDF COMPILER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          300 DPI HIGH-RES
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/90 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-rose-300">
              <span className="flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" /> ISO 32000-1 BINARY ASSEMBLY
              </span>
              <span className="text-white/40">COMPLETED</span>
            </div>

            {/* 컴파일 텔레메트리 블록 */}
            <div className="p-3 rounded-xl bg-black/80 border border-white/10 space-y-2 font-mono text-[10px]">
              <div className="flex items-center justify-between">
                <span className="text-white/50">OUTPUT FORMAT:</span>
                <span className="text-emerald-400 font-bold">PDF 1.7 (Acrobat 8.x Ready)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/50">RASTER RESOLUTION:</span>
                <span className="text-rose-400 font-bold">300 DPI CRUSTAL SHARP</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/50">STREAM COMPRESSION:</span>
                <span className="text-cyan-400 font-bold">FlateDecode (Deflate LZMA)</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">GOVERNMENT STANDARD:</span>
            <span className="text-emerald-400 font-extrabold flex items-center gap-1">
              <FileCheck2 className="w-3 h-3" /> OFFICIAL SUBMISSION PASS
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-rose-400" />
          <span className="text-xs font-semibold text-white/90">
            고화질 PDF 바이너리 조립 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-rose-500/20 text-rose-300 font-mono text-[10px] font-bold border border-rose-500/30">
            COMPILED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] ImageToPdfInstantExportViewer
 * - 텍스트: 합쳐진 단일 PDF 문서 브라우저 직접 저장.
 * - 시각화: 완성된 단일 PDF 바인더 원클릭 즉각 다운로드 완료 카드
 */
export const ImageToPdfInstantExportViewer: React.FC = () => {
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
            PDF BINDER READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          100% COMPLETE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/90 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="text-center space-y-2">
            <div className="inline-flex p-2.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <FileText className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white flex items-center justify-center gap-1.5">
                Multi-Image PDF Ready
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              </h4>
              <p className="text-[11px] font-mono text-emerald-300/80 mt-0.5">
                Contract_Bound_Package.pdf (3 Pages · 5.8 MB)
              </p>
            </div>
          </div>

          {/* 문서 사양 그리드 */}
          <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/10 flex items-center justify-between">
              <span className="text-white/50">WATERMARK:</span>
              <span className="text-emerald-400 font-bold">0% FREE</span>
            </div>
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/10 flex items-center justify-between">
              <span className="text-white/50">SERVER TRACE:</span>
              <span className="text-emerald-400 font-bold">No Permanent Storage</span>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">SECURITY LEVEL:</span>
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
            완성된 PDF 바인더 전자문서 원클릭 즉시 다운로드 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold border border-emerald-500/30">
            DOWNLOAD PDF
          </span>
        </div>
      </div>
    </div>
  );
};

// Aliases for bulletproof compatibility
export const ImageToPdfExportViewer = ImageToPdfInstantExportViewer;
export const ImageToPdfDecodeViewer = ImageToPdfBitmapDecodeViewer;
export const ImageToPdfLayoutViewer = ImageToPdfPageLayoutViewer;
export const ImageToPdfReorderViewer = ImageToPdfPageReorderViewer;
export const ImageToPdfBuildViewer = ImageToPdfCompileViewer;
