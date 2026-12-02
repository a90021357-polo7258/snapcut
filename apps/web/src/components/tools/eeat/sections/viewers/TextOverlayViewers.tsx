// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/TextOverlayViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR text-overlay
// Injected by: Antigravity Subpixel Typography & Text Overlay Studio
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Type, 
  Sparkles, 
  Layers, 
  Maximize2,
  Sliders,
  Move,
  Download,
  CheckCircle2,
  ShieldCheck,
  Eye,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Sun,
  Palette
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const SAMPLE_CINEMATIC_IMG = 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80';

/**
 * [STEP 01] TextOverlayCanvasLoadViewer
 * - 텍스트: 인메모리 원본 비트맵 로드 및 텍스트 레이어 생성.
 * - 시각화: 2D 캔버스 버퍼에 4K 시네마틱 원본이 마운트되고 첫 번째 자막 텍스트 박스가 바인딩되는 시각 증명
 */
export const TextOverlayCanvasLoadViewer: React.FC = () => {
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
            CANVAS TEXT BUFFER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          2D BITMAP MAP
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900">
            <img src={SAMPLE_CINEMATIC_IMG} alt="Cinematic Landscape" className="w-full h-full object-cover" />

            {/* 초기 텍스트 바운딩 박스 오버레이 */}
            <div className="absolute inset-x-6 bottom-6 p-2 rounded-lg border-2 border-dashed border-cyan-400/80 bg-black/40 backdrop-blur-xs flex items-center justify-center">
              <span className="text-white text-xs font-black tracking-widest drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                CINEMATIC HORIZON · 2026
              </span>
              {/* 코너 앵커 포인트 4종 */}
              <span className="absolute -top-1 -left-1 w-2 h-2 rounded-full bg-cyan-400 shadow-sm" />
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-cyan-400 shadow-sm" />
              <span className="absolute -bottom-1 -left-1 w-2 h-2 rounded-full bg-cyan-400 shadow-sm" />
              <span className="absolute -bottom-1 -right-1 w-2 h-2 rounded-full bg-cyan-400 shadow-sm" />
            </div>

            {/* 스캔라인 레이더 애니메이션 */}
            <motion.div
              animate={{ y: ['0%', '100%', '0%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_8px_#22d3ee] pointer-events-none"
            />

            {/* 좌상단 메타데이터 배지 */}
            <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/75 font-mono text-[8px] text-cyan-300 border border-cyan-500/30 flex items-center gap-1.5">
              <Type className="w-3 h-3 text-cyan-400" />
              <span>Canvas Ready: 3840 x 2160 (16:9)</span>
            </div>

            {/* 우하단 상태 표시 */}
            <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/75 font-mono text-[7px] text-slate-300 border border-white/10">
              HTTPS · Auto-Delete (~1h)
            </div>
          </div>

          <div className="mt-2 px-2 py-1 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">Bitmap Buffer Allocation:</span>
            <span className="text-cyan-300 font-bold">33.2 MB High-Res Canvas Buffer</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">CANVAS RESOLUTION</span>
          <span className="font-mono text-xs font-bold text-white">3840 x 2160 4K</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">LOAD LATENCY</span>
          <span className="font-mono text-xs font-bold text-cyan-400">SERVER PROCESSED</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">COLOR SPACE</span>
          <span className="font-mono text-xs font-bold text-emerald-400">DCI-P3 PRESERVED</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] TextOverlayTypoStyleViewer
 * - 텍스트: 폰트 패밀리·글자 크기·자간 및 행간 미세 조율.
 * - 시각화: 프리텐다드, 세리프, 인터 디스플레이 폰트 스위칭 및 실시간 글자 크기/자간 변경 시각화
 */
export const TextOverlayTypoStyleViewer: React.FC = () => {
  const [selectedFont, setSelectedFont] = useState<'Pretendard' | 'Serif' | 'Display'>('Pretendard');
  const [tracking, setTracking] = useState<number>(4);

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
            TYPOGRAPHY SHAPER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          SMOOTH VECTOR FONT
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 flex items-center justify-center">
            <img src={SAMPLE_CINEMATIC_IMG} alt="Background" className="absolute inset-0 w-full h-full object-cover brightness-75" />

            {/* 타이포그래피 프리뷰 */}
            <motion.div
              key={selectedFont + tracking}
              initial={{ scale: 0.96, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 px-4 py-2.5 text-center"
            >
              <div 
                className={`text-white text-base font-black drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)] transition-all ${
                  selectedFont === 'Serif' ? 'font-serif italic' : selectedFont === 'Display' ? 'font-mono uppercase' : 'font-sans'
                }`}
                style={{ letterSpacing: `${tracking}px` }}
              >
                THE ARCHITECTURE OF SILENCE
              </div>
              <div className="text-amber-300 font-mono text-[10px] tracking-wider mt-1 drop-shadow-md">
                VOLUME 04 · CINEMATIC LOOKBOOK
              </div>
            </motion.div>

            {/* 폰트 선택 칩 바 */}
            <div className="absolute top-2 left-2 flex items-center gap-1.5 z-20">
              {(['Pretendard', 'Serif', 'Display'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setSelectedFont(f)}
                  className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold transition-all ${
                    selectedFont === f
                      ? 'bg-amber-400 text-black shadow-md shadow-amber-500/30'
                      : 'bg-black/75 text-slate-300 hover:text-white border border-white/10'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            {/* 자간 조율 슬라이더 */}
            <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between px-2.5 py-1 rounded-lg bg-black/80 border border-white/10 z-20">
              <span className="font-mono text-[8px] text-slate-400">자간 (Tracking): +{tracking}px</span>
              <div className="flex items-center gap-1.5">
                {[1, 4, 8].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTracking(t)}
                    className={`px-1.5 py-0.2 rounded text-[7px] font-mono font-bold ${
                      tracking === t ? 'bg-amber-500/30 text-amber-300 border border-amber-400/50' : 'text-slate-400'
                    }`}
                  >
                    +{t}px
                  </button>
                ))}
              </div>
            </div>

          </div>

          <div className="mt-2 px-2 py-1 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">Kerning Engine:</span>
            <span className="text-amber-300 font-bold">HarfBuzz Subpixel Glyph Rasterizer</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">FONT FAMILY</span>
          <span className="font-mono text-xs font-bold text-white">{selectedFont} Bold</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">KERNING MATRIX</span>
          <span className="font-mono text-xs font-bold text-amber-400">+{tracking}px SUBPIXEL</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">RASTER ENGINE</span>
          <span className="font-mono text-xs font-bold text-cyan-400">SERVER FONT SHAPER</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] TextOverlayReadabilityEffectViewer
 * - 텍스트: 소프트 그림자(Drop Shadow) 및 반투명 배경 박스 적용.
 * - 시각화: 드롭 섀도우, 아웃라인 외곽선, 글래스 캡션 박스로 가독성을 극대화하는 시각 증명
 */
export const TextOverlayReadabilityEffectViewer: React.FC = () => {
  const [effect, setEffect] = useState<'shadow' | 'glass' | 'outline'>('glass');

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
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            READABILITY ENHANCER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          WCAG 2.2 AAA (14.8:1)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 flex items-center justify-center">
            {/* 고대비 밝은 부분과 어두운 부분이 섞인 배경 */}
            <img src={SAMPLE_CINEMATIC_IMG} alt="High Contrast" className="absolute inset-0 w-full h-full object-cover" />

            {/* 효과별 텍스트 컨테이너 */}
            <div className="relative z-10 p-3 max-w-[320px]">
              {effect === 'shadow' ? (
                <div className="text-center">
                  <span className="text-white text-sm font-black tracking-wider drop-shadow-[0_4px_12px_rgba(0,0,0,0.95)]">
                    SOUL OF NATURE
                  </span>
                  <p className="text-white/90 text-[10px] font-medium tracking-wide drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)] mt-0.5">
                    가우시안 12px 드롭 섀도우로 배경과 뚜렷한 가독성 확보
                  </p>
                </div>
              ) : effect === 'glass' ? (
                <div className="p-2.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/20 text-center shadow-2xl">
                  <span className="text-white text-sm font-black tracking-wider">
                    SOUL OF NATURE
                  </span>
                  <p className="text-slate-300 text-[10px] font-medium tracking-wide mt-0.5">
                    반투명 글래스모피즘 캡션 박스
                  </p>
                </div>
              ) : (
                <div className="text-center">
                  <span 
                    className="text-white text-sm font-black tracking-wider"
                    style={{ WebkitTextStroke: '1px black', textShadow: '0 0 2px black' }}
                  >
                    SOUL OF NATURE
                  </span>
                  <p className="text-amber-300 text-[10px] font-bold tracking-wide mt-0.5">
                    하이 콘트라스트 블랙 1px 아웃라인
                  </p>
                </div>
              )}
            </div>

            {/* 효과 전환 탭 */}
            <div className="absolute top-2 right-2 flex items-center gap-1 z-20">
              {(['shadow', 'glass', 'outline'] as const).map((ef) => (
                <button
                  key={ef}
                  onClick={() => setEffect(ef)}
                  className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold uppercase transition-all ${
                    effect === ef
                      ? 'bg-purple-500 text-white shadow-md shadow-purple-500/30'
                      : 'bg-black/75 text-slate-400 hover:text-white border border-white/10'
                  }`}
                >
                  {ef}
                </button>
              ))}
            </div>

          </div>

          <div className="mt-2 px-2 py-1 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">Contrast Ratio:</span>
            <span className="text-purple-300 font-bold">14.8:1 AAA Compliant (No Obscuring)</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">ACTIVE EFFECT</span>
          <span className="font-mono text-xs font-bold text-white uppercase">{effect} Mode</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">BLUR RADIUS</span>
          <span className="font-mono text-xs font-bold text-purple-400">12px GAUSSIAN</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">LEGIBILITY</span>
          <span className="font-mono text-xs font-bold text-emerald-400">SHARP READABILITY</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] TextOverlayTransformAlignViewer
 * - 텍스트: 캔버스 위 마우스 드래그 이동 및 회전 앵커 조율.
 * - 시각화: 9방위 정렬 앵커 및 자유 배치 좌표계 (X, Y, 각도) 조율 뷰
 */
export const TextOverlayTransformAlignViewer: React.FC = () => {
  const [position, setPosition] = useState<'top' | 'center' | 'bottom'>('bottom');
  const [rotation, setRotation] = useState<number>(0);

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
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            TRANSFORM & ALIGN CONSOLE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          9-GRID SNAP
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900 flex flex-col justify-between p-3">
            <img src={SAMPLE_CINEMATIC_IMG} alt="Background" className="absolute inset-0 w-full h-full object-cover brightness-70" />

            {/* 정렬 그리드 가이드라인 */}
            <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 pointer-events-none opacity-20">
              <div className="border-r border-b border-cyan-400" />
              <div className="border-r border-b border-cyan-400" />
              <div className="border-b border-cyan-400" />
              <div className="border-r border-b border-cyan-400" />
              <div className="border-r border-b border-cyan-400" />
              <div className="border-b border-cyan-400" />
              <div className="border-r border-cyan-400" />
              <div className="border-r border-cyan-400" />
              <div />
            </div>

            {/* 배치 위치 시각화 */}
            <div className={`relative z-10 w-full flex ${
              position === 'top' ? 'justify-center items-start' : position === 'center' ? 'justify-center items-center my-auto' : 'justify-center items-end mt-auto'
            }`}>
              <motion.div
                animate={{ rotate: rotation }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="px-3 py-1.5 rounded-lg border border-blue-400/80 bg-black/60 backdrop-blur-xs flex items-center gap-2 shadow-lg"
              >
                <Move className="w-3 h-3 text-blue-400" />
                <span className="text-white text-xs font-bold tracking-wider">
                  CINEMATIC SUBTITLE · X: 1920 Y: {position === 'top' ? '320' : position === 'center' ? '1080' : '1840'}
                </span>
              </motion.div>
            </div>

            {/* 3방위 퀵 앵커 버튼 */}
            <div className="absolute bottom-2 left-2 flex items-center gap-1 z-20">
              {(['top', 'center', 'bottom'] as const).map((pos) => (
                <button
                  key={pos}
                  onClick={() => setPosition(pos)}
                  className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold uppercase transition-all ${
                    position === pos ? 'bg-blue-500 text-white' : 'bg-black/75 text-slate-400 hover:text-white border border-white/10'
                  }`}
                >
                  {pos}
                </button>
              ))}
            </div>

            {/* 회전 각도 토글 */}
            <div className="absolute bottom-2 right-2 flex items-center gap-1 z-20">
              {([0, 5, -5] as const).map((deg) => (
                <button
                  key={deg}
                  onClick={() => setRotation(deg)}
                  className={`px-1.5 py-0.5 rounded text-[8px] font-mono font-bold ${
                    rotation === deg ? 'bg-blue-500 text-white' : 'bg-black/75 text-slate-400 border border-white/10'
                  }`}
                >
                  {deg}°
                </button>
              ))}
            </div>

          </div>

          <div className="mt-2 px-2 py-1 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">Anchor Coordinate:</span>
            <span className="text-blue-300 font-bold">Centered · Subpixel Clamped</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">ANCHOR POS</span>
          <span className="font-mono text-xs font-bold text-white uppercase">{position} Center</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">ROTATION</span>
          <span className="font-mono text-xs font-bold text-blue-400">{rotation}.0° ACCURATE</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">GRID SNAP</span>
          <span className="font-mono text-xs font-bold text-emerald-400">0.5px MAGNETIC</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] TextOverlayInstantExportViewer
 * - 텍스트: 텍스트가 선명하게 각인된 고화질 파일 즉시 저장.
 * - 시각화: 완성된 텍스트 오버레이 4K 사진 및 무손실 다운로드 콘솔
 */
export const TextOverlayInstantExportViewer: React.FC = () => {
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
            TYPOGRAPHY EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          4K MASTER READY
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
                <span>텍스트 자막 각인 완료</span>
                <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[8px] font-bold">
                  SUBPIXEL 300 DPI
                </span>
              </div>
              <p className="font-mono text-[9px] text-slate-400">
                타이포그래피: <span className="text-white font-bold">Pretendard Bold + Drop Shadow</span>
              </p>
            </div>
          </div>

          {/* 기술 사양 그리드 */}
          <div className="grid grid-cols-2 gap-2 p-2 rounded-xl bg-slate-900 border border-white/10 font-mono text-[8px]">
            <div className="flex items-center justify-between text-slate-300">
              <span>출력 해상도:</span>
              <span className="text-emerald-400 font-bold">3840 x 2160 (4K)</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>벡터 글꼴:</span>
              <span className="text-white font-bold">고화질 서브픽셀</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>가독성 지수:</span>
              <span className="text-cyan-400 font-bold">WCAG AAA (14.8:1)</span>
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
              <span>4K 고화질 완성본 다운로드</span>
            </button>
            <button className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-mono text-[10px] font-bold border border-white/10 flex items-center gap-1 transition-colors">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>안심 보관</span>
            </button>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">RENDER QUALITY</span>
          <span className="font-mono text-xs font-bold text-white">4K LOSSLESS PNG</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">EXPORT SPEED</span>
          <span className="font-mono text-xs font-bold text-emerald-400">0.02s INSTANT</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">RETENTION POLICY</span>
          <span className="font-mono text-xs font-bold text-cyan-400">AUTO-DELETE (~1H)</span>
        </div>
      </div>
    </div>
  );
};
