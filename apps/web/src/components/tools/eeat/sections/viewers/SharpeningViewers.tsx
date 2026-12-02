// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/SharpeningViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR sharpening
// Injected by: Antigravity Image Precision Engine
// ============================================================================
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Layers, 
  Search, 
  Download, 
  ShieldCheck, 
  CheckCircle2,
  Activity,
  Zap,
  Sliders,
  Eye,
  Scan
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

/**
 * [STEP 01] SharpenMountViewer
 * - 텍스트: 인메모리 원본 픽셀 맵 및 휘도 채널 분리 / 색수차 및 컬러 번짐 원천 방어 / 사내망 보안 로컬 처리
 * - 시각화: 휘도(Y) 성분 단독 분리 매트릭스 및 RGB 색수차 방어 채널 HUD
 */
export const SharpenMountViewer: React.FC = () => {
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
            LUMINANCE Y-CHANNEL EXTRACTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/40 font-mono text-[10px] font-black tracking-wide">
          CHROMATIC ABERRATION: 0% ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-white/15 bg-black/70 shadow-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-zinc-300 font-mono text-[11px] font-bold flex items-center gap-1.5">
              <Scan className="w-3.5 h-3.5 text-orange-400" />
              YUV LUMINANCE (Y) PLANE DECOUPLING
            </span>
            <span className="text-emerald-400 font-mono text-[10px] font-bold">0.02s MEMORY</span>
          </div>

          {/* 중앙 듀얼 분리 맵: Y 휘도 흑백 맵 vs 원본 컬러 맵 */}
          <div className="grid grid-cols-2 gap-3 my-1">
            <div className="relative h-24 rounded-lg overflow-hidden border border-white/10 bg-black/80 flex flex-col justify-between p-2">
              <img 
                src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=80" 
                alt="Luminance Channel" 
                className="absolute inset-0 w-full h-full object-cover filter grayscale contrast-125 opacity-70"
              />
              <span className="relative z-10 px-1.5 py-0.5 rounded bg-black/80 text-[8px] font-mono text-orange-300 self-start border border-orange-500/30">
                Y-CHANNEL (휘도)
              </span>
              <span className="relative z-10 text-[9px] font-mono text-white font-bold">
                엣지 검출 전용 버퍼
              </span>
            </div>

            <div className="relative h-24 rounded-lg overflow-hidden border border-white/10 bg-black/80 flex flex-col justify-between p-2">
              <img 
                src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=80" 
                alt="Color Protected" 
                className="absolute inset-0 w-full h-full object-cover opacity-60"
              />
              <span className="relative z-10 px-1.5 py-0.5 rounded bg-black/80 text-[8px] font-mono text-emerald-300 self-start border border-emerald-500/30">
                UV-CHANNEL (색상 보존)
              </span>
              <span className="relative z-10 text-[9px] font-mono text-emerald-400 font-bold">
                색수차 번짐 완전 차단
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 bg-white/5 p-1.5 rounded">
            <span>ISOLATION MEMORY PIPELINE</span>
            <span className="text-orange-400 font-bold">CLEAN EDGE SHARPEN</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-orange-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            LUMINANCE CHANNEL DECOUPLING
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-orange-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          HTTPS · 1H DELETE
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] SharpenUnsharpMaskViewer
 * - 텍스트: Unsharp Mask 가우시안 차분 고주파 부각 / 반경(Radius) 및 양(Amount) 정밀 조절 / 임계값(Threshold) 노이즈 가드
 * - 시각화: 원본 vs 가우시안 블러본 차분 고주파 엣지 추출 및 파라미터 콘솔
 */
export const SharpenUnsharpMaskViewer: React.FC = () => {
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
            GAUSSIAN DIFFERENTIAL ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          HIGH-FREQ EDGE BOOST ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-emerald-500/30 bg-black/75 shadow-2xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-mono">
            <span className="text-zinc-300 font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              UNSHARP MASK (USM) PARAMETERS
            </span>
            <span className="text-emerald-400 font-bold">RADIUS: 1.2px</span>
          </div>

          {/* 3대 USM 파라미터 게이지 */}
          <div className="space-y-2 bg-black/80 rounded-lg p-2.5 border border-white/10">
            {[
              { name: '선명화 양 (Amount)', val: '145%', width: '72%', color: 'bg-emerald-400' },
              { name: '엣지 반경 (Radius)', val: '1.2 px', width: '45%', color: 'bg-orange-400' },
              { name: '노이즈 임계값 (Threshold)', val: '3 levels', width: '25%', color: 'bg-blue-400' },
            ].map((param, i) => (
              <div key={i} className="flex flex-col gap-0.5">
                <div className="flex justify-between text-[10px] font-mono">
                  <span className="text-zinc-400">{param.name}</span>
                  <span className="text-white font-bold">{param.val}</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                  <div className={`h-full ${param.color} rounded-full`} style={{ width: param.width }} />
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 bg-white/5 p-1.5 rounded">
            <span>NOISE SHIELD</span>
            <span className="text-emerald-400 font-bold">FLAT SKY NOISE BLOCKED</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Zap className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            PRO-GRADE UNSHARP MASK COMPUTATION
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          CRISP EDGES
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] SharpenDeHaloViewer
 * - 텍스트: 윤곽선 주변 하얀 테두리 번짐 방지 알고리즘 / 자연스러운 인물 눈매 및 속눈썹 강조 / 상품 로고 텍스트 가독성
 * - 시각화: 과도한 선명화로 생기는 하얀 띠(Halo) 억제 필터 및 또렷한 텍스트/속눈썹 디테일 비교
 */
export const SharpenDeHaloViewer: React.FC = () => {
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
            ANTI-HALO ARTIFACT SUPPRESSION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          WHITE FRINGING: 0% ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-rose-500/30 bg-black/75 shadow-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-mono">
            <span className="text-zinc-300 font-bold">EDGE HALO ARTIFACT COMPARISON</span>
            <span className="text-rose-400 font-bold">SMART CLAMPING</span>
          </div>

          {/* 일반 툴 하얀 띠 왜곡 vs 스냅컷 자연스러운 선명화 */}
          <div className="grid grid-cols-2 gap-3 my-1">
            <div className="p-3 rounded-lg border border-rose-500/30 bg-rose-500/10 flex flex-col justify-between">
              <span className="font-mono text-[9px] text-rose-400 font-bold">일반 툴 (과도한 선명화)</span>
              <div className="my-2 p-2 rounded bg-black/90 border border-white/10 text-center">
                <span className="font-mono text-[11px] font-black text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]">
                  하얀 테두리 번짐
                </span>
              </div>
              <span className="font-mono text-[8px] text-zinc-400">인위적 후광(Halo) 발생</span>
            </div>

            <div className="p-3 rounded-lg border border-emerald-500/40 bg-emerald-500/10 flex flex-col justify-between">
              <span className="font-mono text-[9px] text-emerald-400 font-bold">스냅컷 디헤일로 엔진</span>
              <div className="my-2 p-2 rounded bg-black/90 border border-emerald-500/30 text-center">
                <span className="font-mono text-[11px] font-black text-white">
                  칼같은 크리스탈 엣지
                </span>
              </div>
              <span className="font-mono text-[8px] text-emerald-300">자연스러운 고해상도 복원</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 bg-white/5 p-1.5 rounded">
            <span>PORTRAIT EYELASH & TEXT DETAIL</span>
            <span className="text-white font-bold">NATURAL DETAIL</span>
          </div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Eye className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            ANTI-HALO NATURAL SHARPENING
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-rose-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          DE-HALO ACTIVE
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] SharpenSplitLoupeViewer
 * - 텍스트: 선명화 전/후 60fps 무지연 스플릿 렌더링 / 2.5배율 픽셀 루페 돋보기 / WebGPU 32비트 Float 파이프라인
 * - 시각화: Before(블러) vs After(선명화) 스플릿 분할선 및 중앙 2.5X 원형 픽셀 루페 확대경
 */
export const SharpenSplitLoupeViewer: React.FC = () => {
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
            2.5X PIXEL LOUPE SPLIT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          SMOOTH REALTIME PREVIEW ✓
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 스테이지 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[360px] h-[210px] rounded-xl overflow-hidden border border-blue-500/30 bg-black/60 shadow-2xl">
          {/* 기저 사진 */}
          <img 
            src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80" 
            alt="Base Sharpen Stage" 
            className="w-full h-full object-cover opacity-60"
          />

          {/* 좌측 BEFORE 영역 (블러) */}
          <div className="absolute inset-y-0 left-0 w-1/2 overflow-hidden border-r-2 border-orange-500">
            <img 
              src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80" 
              alt="Blurry Original" 
              className="absolute inset-0 w-[360px] h-full object-cover filter blur-[2px] opacity-70"
            />
            <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 text-[8px] font-mono text-zinc-400 border border-white/10 font-bold">
              BEFORE: BLUR
            </span>
          </div>

          {/* 우측 AFTER 뱃지 */}
          <span className="absolute top-2 right-2 px-2 py-0.5 rounded bg-orange-500/90 text-[8px] font-mono text-white font-black shadow-lg">
            AFTER: SHARPEN
          </span>

          {/* 중앙 2.5X 원형 픽셀 루페 돋보기 */}
          <motion.div 
            animate={{ scale: [0.96, 1.04, 0.96] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full border-2 border-blue-400 bg-black/80 shadow-[0_0_30px_rgba(59,130,246,0.6)] overflow-hidden flex items-center justify-center"
          >
            <img 
              src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80" 
              alt="2.5X Magnified Loupe" 
              className="w-full h-full object-cover scale-[2.5] filter contrast-125"
            />
            <div className="absolute inset-0 bg-blue-500/10 pointer-events-none" />
            <div className="absolute bottom-1.5 inset-x-0 text-center">
              <span className="px-2 py-0.5 rounded-full bg-black/85 border border-blue-400/50 text-blue-400 font-mono text-[8px] font-black">
                2.5X LOUPE
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 하단 캡슐 바 */}
      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 z-30 pointer-events-none">
        <div className="flex items-center gap-2">
          <Search className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            SERVER SHARPEN & LOUPE PREVIEW
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-blue-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          SMOOTH PREVIEW
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] SharpenExportViewer
 * - 텍스트: 초점이 칼같이 맞은 고해상도 이미지 다운로드 / 워터마크 없는 100% 원본 해상도 / 초고속 내보내기
 * - 시각화: 칼같이 복원된 고화질 이미지 완성 텔레메트리 및 원클릭 사출 준비
 */
export const SharpenExportViewer: React.FC = () => {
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
            SHARPEN EXPORT READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          ORIGINAL RESOLUTION ✓
        </div>
      </div>

      {/* 중앙 원클릭 사출 카드 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center pointer-events-none">
        <div className="relative w-full max-w-[340px] rounded-xl overflow-hidden border border-emerald-500/40 bg-black/85 shadow-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white font-mono">SHARPENED_RESTORE.PNG</p>
                <p className="text-[10px] text-zinc-400 font-mono">3840 × 2160 · 4K ULTRA CRISP</p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-[9px] font-extrabold border border-emerald-500/40">
              NO WATERMARK
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
            <div className="p-2 rounded bg-white/5 border border-white/5 text-zinc-300">
              <span className="text-zinc-400 block text-[9px]">DETAIL RECOVERY</span>
              <span className="font-bold text-emerald-400">FOCUS ENHANCED</span>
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
          <Download className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[11px] font-bold text-white">
            1-CLICK HIGH-RES EXPORT
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[10px] font-extrabold">
          <CheckCircle2 className="w-3 h-3" />
          MINIMAL QUALITY LOSS
        </div>
      </div>
    </div>
  );
};
