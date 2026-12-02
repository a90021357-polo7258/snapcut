// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/MemeGeneratorViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR meme-generator
// Injected by: Antigravity Classic Impact Font Viral Meme Generator Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Smile, 
  Type, 
  Sparkles, 
  Download, 
  CheckCircle2, 
  ShieldCheck, 
  Copy, 
  Sliders, 
  Flame,
  Layers,
  Cpu
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const SAMPLE_MEME_IMG = 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1200&q=80';

/**
 * [STEP 01] MemeTemplateLoadViewer
 * - 텍스트: 인메모리 밈 이미지 캔버스 매핑 및 프리셋 선택.
 * - 시각화: 인기 밈 템플릿 이미지가 2D 캔버스 버퍼에 즉각 마운트되고 상하단 자막 박스가 로드되는 시각 증명
 */
export const MemeTemplateLoadViewer: React.FC = () => {
  const [template, setTemplate] = useState<'Cat' | 'Doge' | 'Success'>('Cat');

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
          <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            MEME TEMPLATE BUFFER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono text-[10px] font-black tracking-wide">
          NO WATERMARK
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-orange-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 flex flex-col justify-between p-2">
            <img src={SAMPLE_MEME_IMG} alt="Meme Template" className="absolute inset-0 w-full h-full object-cover" />

            {/* 상단 자막 슬롯 */}
            <div className="relative z-10 w-full py-1.5 px-3 rounded-lg border border-dashed border-orange-400/80 bg-black/50 text-center backdrop-blur-xs">
              <span className="font-mono text-[9px] text-orange-300 font-black tracking-widest uppercase">
                [TOP CAPTION SLOT READY]
              </span>
            </div>

            {/* 하단 자막 슬롯 */}
            <div className="relative z-10 w-full py-1.5 px-3 rounded-lg border border-dashed border-orange-400/80 bg-black/50 text-center backdrop-blur-xs">
              <span className="font-mono text-[9px] text-orange-300 font-black tracking-widest uppercase">
                [BOTTOM CAPTION SLOT READY]
              </span>
            </div>

            {/* 템플릿 선택 칩 바 */}
            <div className="absolute top-2 left-2 flex items-center gap-1 z-20">
              {(['Cat', 'Doge', 'Success'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTemplate(t)}
                  className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold transition-all ${
                    template === t ? 'bg-orange-500 text-white shadow-md' : 'bg-black/75 text-slate-400 border border-white/10'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* 스캔라인 레이더 애니메이션 */}
            <motion.div
              animate={{ y: ['0%', '100%', '0%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-orange-400 to-transparent shadow-[0_0_8px_#fb923c] pointer-events-none"
            />
          </div>

          <div className="mt-2 px-2 py-1 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">Template Buffer:</span>
            <span className="text-orange-300 font-bold">1200 x 800 RGBA (Canvas Ready)</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">CANVAS BITMAP</span>
          <span className="font-mono text-xs font-bold text-white">1200 x 800 HD</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">MOUNT LATENCY</span>
          <span className="font-mono text-xs font-bold text-orange-400">RESPONSIVE PREVIEW</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">WATERMARK</span>
          <span className="font-mono text-xs font-bold text-emerald-400">0% FREE FOREVER</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] MemeTypoOutlineViewer
 * - 텍스트: 클래식 Impact 글꼴 및 고대비 외곽선 렌더링.
 * - 시각화: 볼드 Impact 서체와 2px 블랙 외곽선(Stroke)으로 어떤 배경에서도 100% 가독성을 자랑하는 클래식 밈 렌더링
 */
export const MemeTypoOutlineViewer: React.FC = () => {
  const [strokeWidth, setStrokeWidth] = useState<number>(2);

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
            IMPACT FONT SHAPER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          2PX BLACK OUTLINE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 flex flex-col justify-between p-3">
            <img src={SAMPLE_MEME_IMG} alt="Meme Cat" className="absolute inset-0 w-full h-full object-cover brightness-75" />

            {/* 상단 볼드 밈 자막 */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative z-10 text-center"
            >
              <h2
                className="text-white text-base font-black tracking-wider uppercase drop-shadow-md select-none"
                style={{
                  fontFamily: 'Impact, sans-serif',
                  WebkitTextStroke: `${strokeWidth}px black`,
                  letterSpacing: '1px'
                }}
              >
                WHEN CODE COMPILES
              </h2>
            </motion.div>

            {/* 하단 볼드 밈 자막 */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative z-10 text-center"
            >
              <h2
                className="text-white text-base font-black tracking-wider uppercase drop-shadow-md select-none"
                style={{
                  fontFamily: 'Impact, sans-serif',
                  WebkitTextStroke: `${strokeWidth}px black`,
                  letterSpacing: '1px'
                }}
              >
                ON THE VERY FIRST TRY
              </h2>
            </motion.div>

            {/* 외곽선 두께 조율 버튼 */}
            <div className="absolute bottom-2 right-2 flex items-center gap-1 z-20 bg-black/80 px-2 py-0.5 rounded-lg border border-white/10">
              <span className="font-mono text-[7px] text-slate-400">외곽선:</span>
              {[1, 2, 3].map((sw) => (
                <button
                  key={sw}
                  onClick={() => setStrokeWidth(sw)}
                  className={`px-1.5 py-0.2 rounded text-[7px] font-mono font-bold ${
                    strokeWidth === sw ? 'bg-amber-400 text-black' : 'text-slate-400'
                  }`}
                >
                  {sw}px
                </button>
              ))}
            </div>

          </div>

          <div className="mt-2 px-2 py-1 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">Typography Engine:</span>
            <span className="text-amber-300 font-bold">Impact Standard · High-Contrast Dual Pass Stroke</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">FONT FAMILY</span>
          <span className="font-mono text-xs font-bold text-white">IMPACT REGULAR</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">STROKE WIDTH</span>
          <span className="font-mono text-xs font-bold text-amber-400">{strokeWidth}.0px SOLID #000</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">READABILITY</span>
          <span className="font-mono text-xs font-bold text-emerald-400">HIGH-CONTRAST</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] MemeSmartFitResizeViewer
 * - 텍스트: 문장 길이에 따른 텍스트 폰트 크기 자동 조절.
 * - 시각화: 문장이 길어지면 텍스트가 잘리지 않도록 32px ➔ 24px ➔ 18px로 자동 다운스케일 피팅되는 시각 증명
 */
export const MemeSmartFitResizeViewer: React.FC = () => {
  const [lengthMode, setLengthMode] = useState<'short' | 'medium' | 'long'>('medium');

  const textMap = {
    short: 'DEPLOYED TO PROD',
    medium: 'WHEN TESTS PASS ON LOCAL BUT FAIL ON CI',
    long: 'I TOLD MY MANAGER IT WOULD TAKE FIVE MINUTES AND NOW ITS 4 AM'
  };

  const fontSizeMap = {
    short: 'text-base sm:text-lg',
    medium: 'text-xs sm:text-sm',
    long: 'text-[9px] sm:text-[10px]'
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
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            AUTO-FIT SCALER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          TEXT AUTO-FIT
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 flex flex-col justify-between p-3">
            <img src={SAMPLE_MEME_IMG} alt="Meme Cat" className="absolute inset-0 w-full h-full object-cover brightness-70" />

            {/* 안전 여백 가이드라인 */}
            <div className="absolute inset-x-3 inset-y-2 border border-emerald-400/40 rounded pointer-events-none" />

            {/* 상단 문장 피팅 */}
            <motion.div
              key={lengthMode}
              initial={{ scale: 0.95, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative z-10 text-center px-1"
            >
              <h2
                className={`text-white font-black tracking-wide uppercase drop-shadow-md select-none ${fontSizeMap[lengthMode]}`}
                style={{
                  fontFamily: 'Impact, sans-serif',
                  WebkitTextStroke: '1.5px black'
                }}
              >
                {textMap[lengthMode]}
              </h2>
            </motion.div>

            {/* 길이 모드 선택 */}
            <div className="absolute bottom-2 left-2 flex items-center gap-1 z-20">
              {(['short', 'medium', 'long'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setLengthMode(m)}
                  className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold uppercase transition-all ${
                    lengthMode === m ? 'bg-cyan-500 text-black shadow-md' : 'bg-black/75 text-slate-400 border border-white/10'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>

            <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 border border-white/10 font-mono text-[7px] text-emerald-400">
              Auto-Clamp: Safe Margin
            </div>

          </div>

          <div className="mt-2 px-2 py-1 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">Dynamic Fitting:</span>
            <span className="text-cyan-300 font-bold">Binary Search Font Scaler (0.01ms Compute)</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">FIT ALGORITHM</span>
          <span className="font-mono text-xs font-bold text-white uppercase">{lengthMode} FIT</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">OVERFLOW CLIP</span>
          <span className="font-mono text-xs font-bold text-emerald-400">SAFE BOUNDARY</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">AUTO RESIZE</span>
          <span className="font-mono text-xs font-bold text-cyan-400">ADAPTIVE LAYOUT</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] MemeCanvasBakeViewer
 * - 텍스트: 하드웨어 가속 2D 캔버스 서브픽셀 래스터라이즈.
 * - 시각화: 텍스트 레이어와 밈 템플릿이 단일 고화질 이미지로 굽혀지는 래스터라이즈 컴파일 시각 증명
 */
export const MemeCanvasBakeViewer: React.FC = () => {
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
            2D CANVAS BAKE RASTER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          SERVER RENDERER
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 flex flex-col justify-between p-3">
            <img src={SAMPLE_MEME_IMG} alt="Meme Cat" className="absolute inset-0 w-full h-full object-cover" />

            <div className="relative z-10 text-center">
              <h2
                className="text-white text-base font-black tracking-wider uppercase drop-shadow-md select-none"
                style={{
                  fontFamily: 'Impact, sans-serif',
                  WebkitTextStroke: '2px black'
                }}
              >
                WHEN TESTS PASS ON LOCAL
              </h2>
            </div>

            <div className="relative z-10 text-center">
              <h2
                className="text-white text-base font-black tracking-wider uppercase drop-shadow-md select-none"
                style={{
                  fontFamily: 'Impact, sans-serif',
                  WebkitTextStroke: '2px black'
                }}
              >
                AND ALSO PASS ON PROD
              </h2>
            </div>

            {/* 래스터 컴파일 스캔 빔 */}
            <motion.div
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-rose-400/40 to-transparent skew-x-12 pointer-events-none"
            />

            {/* 좌하단 칩 */}
            <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/80 border border-rose-500/40 font-mono text-[8px] text-rose-300 flex items-center gap-1.5">
              <Cpu className="w-3 h-3 text-rose-400" />
              <span>Canvas2D Subpixel Bake Engine</span>
            </div>
          </div>

          <div className="mt-2 px-2 py-1 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">Compile Time:</span>
            <span className="text-rose-300 font-bold">Subpixel Rasterization (High Quality)</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">RASTER ENGINE</span>
          <span className="font-mono text-xs font-bold text-white">HARDWARE CANVAS</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">PIXEL FUSION</span>
          <span className="font-mono text-xs font-bold text-rose-400">0.008s INSTANT</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">ARTIFACTS</span>
          <span className="font-mono text-xs font-bold text-emerald-400">0.00% CRISP EDGE</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] MemeInstantExportViewer
 * - 텍스트: 커뮤니티 및 메신저 공유용 짤방 파일 즉시 저장.
 * - 시각화: 완성된 바이럴 밈 짤방 및 초고속 무워터마크 다운로드/클립보드 복사 콘솔
 */
export const MemeInstantExportViewer: React.FC = () => {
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
            VIRAL MEME EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          VIRAL READY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          {/* 완료 인포 헤더 */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <span>바이럴 밈 짤방 제작 완료</span>
                <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[8px] font-bold">
                  NO WATERMARK
                </span>
              </div>
              <p className="font-mono text-[9px] text-slate-400">
                타이포그래피: <span className="text-white font-bold">Impact Bold + 2px Solid Black Stroke</span>
              </p>
            </div>
          </div>

          {/* 기술 사양 그리드 */}
          <div className="grid grid-cols-2 gap-2 p-2 rounded-xl bg-slate-900 border border-white/10 font-mono text-[8px]">
            <div className="flex items-center justify-between text-slate-300">
              <span>출력 규격:</span>
              <span className="text-emerald-400 font-bold">1200 x 800 (HD)</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>워터마크:</span>
              <span className="text-white font-bold">0% 완전 무료</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>압축 품질:</span>
              <span className="text-cyan-400 font-bold">92% Web-Optimized</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>서버 전송:</span>
              <span className="text-emerald-400 font-bold">HTTPS 암호화 · 약 1시간 후 삭제</span>
            </div>
          </div>

          {/* 사출 조작 버튼군 */}
          <div className="flex items-center gap-2">
            <button className="flex-1 py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-mono text-xs font-black flex items-center justify-center gap-1.5 transition-colors shadow-lg shadow-emerald-500/20">
              <Download className="w-3.5 h-3.5" />
              <span>짤방 다운로드 (JPG)</span>
            </button>
            <button className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-mono text-[10px] font-bold border border-white/10 flex items-center gap-1 transition-colors">
              <Copy className="w-3.5 h-3.5 text-cyan-400" />
              <span>클립보드 복사</span>
            </button>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">MEME QUALITY</span>
          <span className="font-mono text-xs font-bold text-white">HD WEB JPG</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">RENDER SPEED</span>
          <span className="font-mono text-xs font-bold text-emerald-400">0.01s INSTANT</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">DATA SAFETY</span>
          <span className="font-mono text-xs font-bold text-cyan-400">HTTPS · 1H AUTO-DELETE</span>
        </div>
      </div>
    </div>
  );
};
