// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/PdfToImageViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR pdf-to-image
// Injected by: Antigravity Universal PDF Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Image as ImageIcon, 
  FileText, 
  Layers, 
  CheckCircle2, 
  Download, 
  Sparkles, 
  Cpu, 
  Sliders, 
  Package,
  Printer
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

const SAMPLE_PHOTO_IMG = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=80';

/**
 * [STEP 01] PdfToImagePageScanViewer
 * - 텍스트: PDF.js 래스터 엔진 초기화 & 벡터 페이지 해상도 분석.
 * - 시각화: 12페이지 브랜드 룩북(16.8 MB) 0.05s 메모리 마운트 & 300 DPI 렌더링 큐 파싱
 */
export const PdfToImagePageScanViewer: React.FC = () => {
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
          <ImageIcon className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PDF RASTER PIPELINE INITIALIZER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          12 PAGES · 300 DPI READY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              2026_브랜드_룩북_12Pages.pdf
            </span>
            <span className="font-mono text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/30">
              PDF.js NATIVE CORE
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 py-1">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-slate-400">벡터 원본 규격</span>
                <div className="text-sm font-black font-mono text-white mt-1">A4 Standard</div>
              </div>
              <div className="text-[10px] text-slate-300 font-mono mt-2">
                595 × 842 pt (72 DPI)<br />12 Individual Pages
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/30 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-blue-300">래스터 변환 타겟</span>
                  <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-blue-500/30 text-blue-300 font-mono">4K UHD</span>
                </div>
                <div className="text-sm font-black font-mono text-blue-400 mt-1">2480 × 3508 px</div>
              </div>
              <div className="text-[10px] text-emerald-300 font-mono mt-2">
                300 DPI 상업 인쇄 해상도<br />RGB 24-bit 고화질
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>PDF 페이지 래스터 변환 준비 완료</span>
            <span className="text-blue-400 font-bold">READY TO RASTERIZE</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">총 페이지 수</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">12 PAGES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">목표 해상도</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">300 DPI</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">서버 통신량</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">HTTPS · ~1시간 후 삭제</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] PdfToImageFormatSelectViewer
 * - 텍스트: PNG 무손실 / JPG 95% 웹 최적화 포맷 & 300 DPI 설정.
 * - 시각화: [PNG 300 DPI 투명 지원] vs [JPG 95% 고효율 압축] 포맷 스위칭
 */
export const PdfToImageFormatSelectViewer: React.FC = () => {
  const [format, setFormat] = useState<'png' | 'jpg'>('png');
  const [dpi, setDpi] = useState<number>(300);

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
          <Sliders className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            OUTPUT FORMAT & DPI PRESET
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setFormat('png')}
            className={`px-2 py-0.8 rounded-full font-mono text-[9px] font-black border transition-colors cursor-pointer ${
              format === 'png' 
                ? 'bg-amber-500/30 text-amber-300 border-amber-500/50' 
                : 'bg-black/60 text-slate-400 border-white/10 hover:bg-white/10'
            }`}
          >
            PNG 무손실
          </button>
          <button
            onClick={() => setFormat('jpg')}
            className={`px-2 py-0.8 rounded-full font-mono text-[9px] font-black border transition-colors cursor-pointer ${
              format === 'jpg' 
                ? 'bg-amber-500/30 text-amber-300 border-amber-500/50' 
                : 'bg-black/60 text-slate-400 border-white/10 hover:bg-white/10'
            }`}
          >
            JPG 최적화
          </button>
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-amber-400" />
              해상도 및 압축 파라미터 선택
            </span>
            <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              {format.toUpperCase()} · {dpi} DPI
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 py-1">
            {[150, 300, 600].map(d => (
              <div
                key={d}
                onClick={() => setDpi(d)}
                className={`p-2 rounded-xl border cursor-pointer transition-all text-center flex flex-col justify-between ${
                  dpi === d 
                    ? 'border-amber-400 bg-amber-500/20 shadow-md' 
                    : 'border-white/10 bg-white/5 hover:bg-white/10'
                }`}
              >
                <span className="text-[10px] font-bold text-white">{d} DPI</span>
                <span className="text-[8px] font-mono text-slate-400">
                  {d === 150 ? '웹/화면용' : d === 300 ? '인쇄 표준' : '초고밀도'}
                </span>
                <span className={`text-[8px] font-mono font-bold mt-1 ${dpi === d ? 'text-amber-300' : 'text-slate-500'}`}>
                  {d === 150 ? '1240×1754' : d === 300 ? '2480×3508' : '4960×7016'}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>{format === 'png' ? '32-bit 알파 채널 PNG 보존' : '95% 고효율 JPEG 압축 (용량 절감)'}</span>
            <span className="text-amber-400 font-bold">READY TO BAKE</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">선택 포맷</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">{format.toUpperCase()} 24-BIT</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">인쇄 밀도</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">{dpi} DPI</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">서브픽셀 렌더링</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">MSAA 4X</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] PdfToImageCanvasRenderViewer
 * - 텍스트: GPU 하드웨어 가속 2D Canvas 래스터 베이킹 뷰어.
 * - 시각화: 서브픽셀 텍스트 앤티앨리어싱 및 300 DPI 4K 초고화질 래스터 렌더링
 */
export const PdfToImageCanvasRenderViewer: React.FC = () => {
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
          <Printer className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            HARDWARE-ACCELERATED RASTER BAKER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          2480 × 3508 PX · 300 DPI BAKED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900">
            <img src={SAMPLE_PHOTO_IMG} alt="Raster Output" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* 레이더 스캐닝 오버레이 */}
            <div className="absolute inset-0 border border-cyan-400/40 pointer-events-none flex flex-col justify-between p-2">
              <div className="flex justify-between items-center">
                <span className="font-mono text-[8px] bg-black/70 px-1.5 py-0.5 rounded text-cyan-300 border border-cyan-400/30 font-bold">
                  PAGE 01 / 12 · 300 DPI
                </span>
                <span className="font-mono text-[8px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded border border-emerald-500/40 font-bold">
                  CANVAS2D BAKED
                </span>
              </div>
              <div className="flex justify-between items-center text-[8px] font-mono text-slate-300 bg-black/60 px-2 py-1 rounded backdrop-blur-sm">
                <span>SUBPIXEL ANTIALIASING: ON</span>
                <span className="text-cyan-400 font-bold">3.2 MB / SHEET</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 text-[10px] font-mono text-slate-400">
            <span>고속 서버 래스터 엔진으로 선명한 이미지 변환</span>
            <span className="text-cyan-400 font-bold">0.04s RENDER TIME</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">래스터 해상도</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">300 DPI UHD</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-cyan-300">엔진 가속</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">SERVER RASTER</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">앤티앨리어싱</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">SUBPIXEL SHARP</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] PdfToImageZipPackageViewer
 * - 텍스트: 다중 낱장 이미지 일괄 패키징 & ZIP 아카이브 압축.
 * - 시각화: 12장 PNG 38.4 MB ➔ 14.2 MB ZIP 아카이브 무손실 압축
 */
export const PdfToImageZipPackageViewer: React.FC = () => {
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
          <Package className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ZIP ARCHIVE COMPRESSOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          12 PNGs PACKAGED · -63% ZIP
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Package className="w-3.5 h-3.5 text-rose-400" />
              12개 개별 낱장 이미지 ZIP 일괄 패키징
            </span>
            <span className="font-mono text-[10px] text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/30">
              DEFLATE COMPRESSION
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 py-1">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-slate-400">개별 낱장 12장</span>
                <div className="text-sm font-black font-mono text-slate-300 mt-1">38.40 MB</div>
              </div>
              <div className="text-[10px] text-rose-400/80 font-mono mt-2">
                page_01.png ~ page_12.png<br />300 DPI 무손실 비압축
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-rose-300">ZIP 단일 아카이브</span>
                  <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-rose-500/30 text-rose-300 font-mono">-63%</span>
                </div>
                <div className="text-sm font-black font-mono text-rose-400 mt-1">14.20 MB</div>
              </div>
              <div className="text-[10px] text-emerald-300 font-mono mt-2">
                Deflate 알고리즘 무손실<br />원클릭 일괄 다운로드 규격
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>페이지 이미지 추출 및 ZIP 패키징 완료</span>
            <span className="text-rose-400 font-bold">READY TO EXPORT</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">아카이브 파일수</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">12 FILES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-rose-300">용량 절감율</div>
          <div className="text-xs font-black font-mono text-rose-400 mt-0.5">-24.20 MB</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">고화질 검증</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">CRC32 VERIFIED</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] PdfToImageInstantExportViewer
 * - 텍스트: 낱장 개별 다운로드 및 ZIP 원클릭 일괄 사출.
 * - 시각화: 룩북_300DPI_이미지모음.zip 원클릭 다운로드
 */
export const PdfToImageInstantExportViewer: React.FC = () => {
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
            IMAGE EXPORT COMPLETE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          12 IMAGES READY · HTTPS
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-9 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex flex-col items-center justify-center shadow-inner">
                <ImageIcon className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <span className="text-sm font-bold text-white tracking-tight">룩북_300DPI_이미지모음.zip</span>
                <div className="text-[10px] font-mono text-emerald-300">12 PNG Images · 14.20 MB · 300 DPI UHD</div>
              </div>
            </div>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30 font-bold">
              READY
            </span>
          </div>

          <div className="space-y-1.5 py-1">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                300 DPI 상업 인쇄 해상도 보증
              </span>
              <span className="font-mono font-bold text-emerald-400">2480 × 3508 PX</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Package className="w-3.5 h-3.5 text-cyan-400" />
                다운로드 옵션
              </span>
              <span className="font-mono font-bold text-cyan-400">ZIP 일괄 + 낱장 개별</span>
            </div>
          </div>

          <div className="pt-2">
            <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs tracking-wider shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer">
              <Download className="w-4 h-4" />
              고해상도 이미지 모음 (ZIP 일괄 다운로드)
            </button>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">사출 속도</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">HTTPS · ~1H</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">보관 정책</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">~1시간 후 삭제</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">이미지 규격</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">PNG 300 DPI</div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 🧱 ALIAS EXPORTS FOR RUNTIME RESILIENCE
// ============================================================================
export const PdfToImageExportViewer = PdfToImageInstantExportViewer;
export const PdfToImageScanViewer = PdfToImagePageScanViewer;
export const PdfToImageFormatViewer = PdfToImageFormatSelectViewer;
export const PdfToImageCanvasViewer = PdfToImageCanvasRenderViewer;
export const PdfToImageZipViewer = PdfToImageZipPackageViewer;
