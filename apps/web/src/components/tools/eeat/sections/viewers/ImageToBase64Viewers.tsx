// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/ImageToBase64Viewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR image-to-base64
// Injected by: Antigravity Zero-Latency In-Memory Base64 Data URI Encoder
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Binary, 
  Code2, 
  FileText, 
  Check, 
  Copy, 
  CheckCircle2, 
  ShieldCheck, 
  Eye, 
  Zap, 
  Download,
  Sparkles,
  ArrowRight,
  Layers
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const SAMPLE_ICON_DATA = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80';

/**
 * [STEP 01] Base64BinaryReadViewer
 * - 텍스트: 인메모리 원본 이미지 ArrayBuffer 스트림 적재
 * - 시각화: 16진수 Hex Dump 바이너리 스트림 분석 (PNG 매직 바이트: 89 50 4E 47 0D 0A 1A 0A)
 */
export const Base64BinaryReadViewer: React.FC = () => {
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
            ARRAYBUFFER STREAM LOADER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          14,248 BYTES LOADED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 16진수 바이너리 덤프 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          {/* 파일 헤더 매직 넘버 정보 */}
          <div className="flex items-center justify-between p-2 rounded-xl bg-slate-900/90 border border-white/10 font-mono text-[8px]">
            <div className="flex items-center gap-2">
              <span className="px-1.5 py-0.5 rounded bg-emerald-500/30 text-emerald-300 font-bold">MIME</span>
              <span className="text-white font-bold">image/png (14.2 KB)</span>
            </div>
            <span className="text-emerald-400 font-bold">MAGIC: 89 50 4E 47 (PNG)</span>
          </div>

          {/* 16진수(Hex Dump) 스트림 뷰포트 */}
          <div className="my-auto p-2.5 rounded-xl bg-slate-950 border border-white/10 font-mono text-[8px] text-slate-300 space-y-1 overflow-hidden leading-relaxed">
            <div className="flex justify-between text-slate-500 border-b border-white/5 pb-0.5">
              <span>OFFSET</span>
              <span>HEX BYTES (00 - 0F)</span>
              <span>ASCII</span>
            </div>
            <div className="flex justify-between text-emerald-400">
              <span className="text-slate-500">00000000</span>
              <span>89 50 4E 47 0D 0A 1A 0A 00 00 00 0D 49 48 44 52</span>
              <span className="text-white">.PNG....IHDR</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">00000010</span>
              <span>00 00 02 00 00 00 02 00 08 06 00 00 00 A9 A7 CD</span>
              <span className="text-white">............</span>
            </div>
            <div className="flex justify-between text-cyan-300">
              <span className="text-slate-500">00000020</span>
              <span>34 00 00 20 00 49 44 41 54 78 9C EC BD 79 7C 54</span>
              <span className="text-white">4.. IDATx..y|T</span>
            </div>
          </div>

          {/* 하단 메모리 언팩 인디케이터 */}
          <div className="p-1.5 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">Stream Buffer:</span>
            <span className="text-emerald-400 font-bold">TypedArray (Uint8Array) Encoded</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">BUFFER TYPE</span>
          <span className="font-mono text-xs font-bold text-white">UINT8 ARRAY</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">RETENTION POLICY</span>
          <span className="font-mono text-xs font-bold text-emerald-400">NO PERMANENT STORAGE</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">LOAD TIME</span>
          <span className="font-mono text-xs font-bold text-white">0.001 SEC</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] Base64WasmEncodeViewer
 * - 텍스트: 64진법 ASCII 문자열 변환 WebAssembly 가속
 * - 시각화: 8비트 3바이트 ➔ 6비트 4글자 매핑 알고리즘 & 100% 인코딩 스트림 생성
 */
export const Base64WasmEncodeViewer: React.FC = () => {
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
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            6-BIT CHUNK BITWISE ENCODER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          64-CHAR RADIX
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 비트 변환 다이어그램 & 인코딩 스트림 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          {/* 3바이트(24비트) ➔ 4문자(6비트씩) 변환 블록 */}
          <div className="p-2.5 rounded-xl bg-slate-900/90 border border-blue-500/30 space-y-1.5">
            <div className="flex items-center justify-between font-mono text-[8px] text-slate-400">
              <span>INPUT: 3 BYTES (24 BITS)</span>
              <span className="text-blue-300">OUTPUT: 4 ASCII CHARS</span>
            </div>
            {/* 비트 슬라이싱 다이어그램 */}
            <div className="grid grid-cols-4 gap-1 font-mono text-[8px]">
              <div className="p-1 rounded bg-slate-950 border border-white/10 text-center">
                <div className="text-slate-400 text-[6px]">CHUNK 1 (6b)</div>
                <div className="text-emerald-400 font-bold">100010 ➔ &#39;i&#39;</div>
              </div>
              <div className="p-1 rounded bg-slate-950 border border-white/10 text-center">
                <div className="text-slate-400 text-[6px]">CHUNK 2 (6b)</div>
                <div className="text-cyan-400 font-bold">010110 ➔ &#39;V&#39;</div>
              </div>
              <div className="p-1 rounded bg-slate-950 border border-white/10 text-center">
                <div className="text-slate-400 text-[6px]">CHUNK 3 (6b)</div>
                <div className="text-indigo-400 font-bold">000001 ➔ &#39;B&#39;</div>
              </div>
              <div className="p-1 rounded bg-slate-950 border border-white/10 text-center">
                <div className="text-slate-400 text-[6px]">CHUNK 4 (6b)</div>
                <div className="text-amber-400 font-bold">110010 ➔ &#39;O&#39;</div>
              </div>
            </div>
          </div>

          {/* 생성된 Base64 문자열 스트림 프리뷰 */}
          <div className="p-2.5 rounded-xl bg-slate-950 border border-white/10 font-mono text-[8px] space-y-1">
            <div className="flex justify-between text-slate-400 text-[7px]">
              <span>GENERATED BASE64 PAYLOAD:</span>
              <span className="text-blue-400 font-bold">18,997 CHARACTERS</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-blue-500/20 text-blue-200 break-all leading-tight">
              data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAABmJLR0QA/wD/AP+gvaeTAAAgAElEQVR4nO3df5...
            </div>
          </div>

          {/* 인코딩 완료 상태 바 */}
          <div className="flex items-center justify-between font-mono text-[8px] text-slate-400">
            <span>Size Overhead: <span className="text-amber-400 font-bold">+33.3% (Normal)</span></span>
            <span className="text-emerald-400 font-bold">RFC 4648 Compliant</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">ENCODING SPEED</span>
          <span className="font-mono text-xs font-bold text-white">120 MB/SEC</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">PADDING SCHEME</span>
          <span className="font-mono text-xs font-bold text-blue-400">STRICT &#39;=&#39; PADDING</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">OVERHEAD METRIC</span>
          <span className="font-mono text-xs font-bold text-emerald-400">4/3 RATIO EXACT</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] Base64FormatPresetViewer
 * - 텍스트: HTML·CSS·JS·Markdown 전용 Data URI 서식 생성
 * - 시각화: 4대 포맷 프리셋 탭 스위처 및 문법 하이라이팅 서식 뷰
 */
export const Base64FormatPresetViewer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'html' | 'css' | 'js' | 'md'>('html');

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
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            MULTI-SYNTAX PRESET GENERATOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          4 DEV FORMATS
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 프리셋 탭 & 코드 박스 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          {/* 4대 포맷 선택 탭 */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-900 border border-white/10 font-mono text-[9px]">
            <button
              onClick={() => setActiveTab('html')}
              className={`flex-1 py-1 rounded-lg font-bold transition-colors ${
                activeTab === 'html' ? 'bg-indigo-500 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              HTML &lt;img&gt;
            </button>
            <button
              onClick={() => setActiveTab('css')}
              className={`flex-1 py-1 rounded-lg font-bold transition-colors ${
                activeTab === 'css' ? 'bg-indigo-500 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              CSS background
            </button>
            <button
              onClick={() => setActiveTab('js')}
              className={`flex-1 py-1 rounded-lg font-bold transition-colors ${
                activeTab === 'js' ? 'bg-indigo-500 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              JS / TS
            </button>
            <button
              onClick={() => setActiveTab('md')}
              className={`flex-1 py-1 rounded-lg font-bold transition-colors ${
                activeTab === 'md' ? 'bg-indigo-500 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Markdown
            </button>
          </div>

          {/* 코드 스니펫 박스 */}
          <div className="flex-1 my-2 p-2.5 rounded-xl bg-slate-950 border border-white/10 font-mono text-[8px] flex flex-col justify-between overflow-hidden">
            <div className="flex items-center justify-between text-slate-400 border-b border-white/5 pb-1">
              <span className="text-indigo-300 font-bold">READY TO PASTE</span>
              <span className="text-[7px] text-slate-500">ONE-CLICK INJECTION</span>
            </div>
            
            <div className="py-2 text-slate-200 leading-relaxed overflow-hidden">
              {activeTab === 'html' && (
                <div className="text-emerald-300">
                  &lt;<span className="text-indigo-400">img</span> src=&quot;<span className="text-cyan-300">data:image/png;base64,iVBORw0KGgoAAA...</span>&quot; alt=&quot;Embedded Image&quot; /&gt;
                </div>
              )}
              {activeTab === 'css' && (
                <div className="text-amber-300">
                  background-image: <span className="text-cyan-300">url(&#39;data:image/png;base64,iVBORw0KGgoAAA...&#39;)</span>;
                </div>
              )}
              {activeTab === 'js' && (
                <div className="text-blue-300">
                  <span className="text-indigo-400">const</span> inlineAsset = <span className="text-cyan-300">&quot;data:image/png;base64,iVBORw0KGgoAAA...&quot;</span>;
                </div>
              )}
              {activeTab === 'md' && (
                <div className="text-indigo-300">
                  ![Inline Image](<span className="text-cyan-300">data:image/png;base64,iVBORw0KGgoAAA...</span>)
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-1 border-t border-white/5 text-[7px] text-slate-400">
              <span>서버 트래픽 0% 직결 인라인</span>
              <span className="text-emerald-400 font-bold">SYNTAX VERIFIED</span>
            </div>
          </div>

          {/* 하단 서식 안내 */}
          <div className="px-2 py-1 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-between font-mono text-[8px]">
            <span className="text-slate-400">Target Framework:</span>
            <span className="text-indigo-300 font-bold">React, Vue, Next.js, Webflow Native</span>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">DEV WRAPPERS</span>
          <span className="font-mono text-xs font-bold text-white">4 STANDARD PRESETS</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">HTTP LATENCY</span>
          <span className="font-mono text-xs font-bold text-indigo-400">INLINE DATA URI</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">ESCAPE SAFETY</span>
          <span className="font-mono text-xs font-bold text-emerald-400">URL-SAFE RFC</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] Base64LivePreviewViewer
 * - 텍스트: 디코딩 검증 렌더링을 통한 텍스트 무결성 확인
 * - 시각화: 좌측 Data URI 텍스트 블록 ↔ 우측 100% 무결점 역디코딩된 비트맵 픽셀 뷰파인더
 */
export const Base64LivePreviewViewer: React.FC = () => {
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
            REVERSE DECODE INTEGRITY CHECK
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          BIT-PARITY CHECKED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 텍스트 ↔ 픽셀 역디코딩 검증 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="grid grid-cols-2 gap-3 h-full items-center">
            {/* 좌측: 인코딩된 문자열 텍스트 */}
            <div className="h-full p-2.5 rounded-xl bg-slate-950/90 border border-white/10 font-mono text-[8px] flex flex-col justify-between">
              <div className="flex items-center justify-between text-slate-400 border-b border-white/10 pb-1">
                <span className="text-cyan-300 font-bold flex items-center gap-1">
                  <Binary className="w-3 h-3" />
                  <span>Base64 String</span>
                </span>
                <span className="text-[7px] text-emerald-400">VALID</span>
              </div>
              <div className="text-slate-300 text-[7px] leading-relaxed break-all bg-black/40 p-1.5 rounded border border-white/5 my-auto">
                data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAABmJLR0QA/wD/AP+gvaeTAAAg...
              </div>
              <div className="text-[7px] text-slate-500">
                UTF-8 ASCII Encoded
              </div>
            </div>

            {/* 우측: 실시간 역디코딩된 실제 픽셀 이미지 */}
            <div className="h-full p-2.5 rounded-xl bg-slate-900/90 border border-cyan-500/30 flex flex-col items-center justify-between relative">
              <div className="w-full flex items-center justify-between text-slate-400 border-b border-white/10 pb-1 font-mono text-[8px]">
                <span className="text-white font-bold flex items-center gap-1">
                  <Eye className="w-3 h-3 text-cyan-400" />
                  <span>Rendered Image</span>
                </span>
                <span className="text-[7px] text-cyan-300">512×512</span>
              </div>

              {/* 렌더링된 이미지 뷰포트 */}
              <div className="relative w-24 h-24 rounded-lg overflow-hidden border border-white/20 shadow-lg my-auto">
                <img src={SAMPLE_ICON_DATA} alt="Decoded" className="w-full h-full object-cover" />
                <div className="absolute inset-0 border border-cyan-400/30 pointer-events-none" />
              </div>

              <div className="w-full text-center font-mono text-[7px] text-emerald-400 font-bold">
                ✓ Base64 디코딩 복원 확인
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">CORRUPTION AUDIT</span>
          <span className="font-mono text-xs font-bold text-white">0 DAMAGED BYTES</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">PIXEL ACCURACY</span>
          <span className="font-mono text-xs font-bold text-cyan-400">BITMATCH CHECKED</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">DECODE LATENCY</span>
          <span className="font-mono text-xs font-bold text-emerald-400">FAST PARSE</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] Base64ActionCopyViewer
 * - 텍스트: 클립보드 즉시 복사 및 .txt 파일 다운로드
 * - 시각화: 원클릭 클립보드 복사(COPIED!) 및 .txt 다운로드 & HTTP 요청 1건 절감 배지
 */
export const Base64ActionCopyViewer: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
            CLIPBOARD READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          INSTANT INLINE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 원클릭 복사 및 다운로드 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          {/* 완료 인포 헤더 */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <span>Base64 인라인 코드 변환 완료</span>
                <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[8px] font-bold">
                  FAST INLINE
                </span>
              </div>
              <p className="font-mono text-[9px] text-slate-400">
                문자열 길이: <span className="text-white font-bold">18,997자</span> · HTTP 요청: <span className="text-emerald-400 font-bold">-1 Request 절감</span>
              </p>
            </div>
          </div>

          {/* 복사 서식 인디케이터 */}
          <div className="p-2.5 rounded-xl bg-slate-900 border border-white/10 font-mono text-[8px] flex items-center justify-between text-slate-300">
            <span className="flex items-center gap-1.5">
              <Code2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>data:image/png;base64,iVBORw0KGgoAAA...</span>
            </span>
            <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
              UTF-8 READY
            </span>
          </div>

          {/* 사출 조작 버튼군 */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex-1 py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-mono text-xs font-black flex items-center justify-center gap-1.5 transition-colors shadow-lg shadow-emerald-500/20"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? '클립보드 복사됨!' : '클립보드 전체 복사'}</span>
            </button>
            <button className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-mono text-[10px] font-bold border border-white/10 flex items-center gap-1 transition-colors">
              <Download className="w-3.5 h-3.5 text-cyan-400" />
              <span>.txt 다운로드</span>
            </button>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">CLIPBOARD FORMAT</span>
          <span className="font-mono text-xs font-bold text-white">TEXT/PLAIN (DATA URI)</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">NETWORK REQUEST</span>
          <span className="font-mono text-xs font-bold text-emerald-400">-1 HTTP CALL</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">HTTPS · 1H DELETE</span>
          <span className="font-mono text-xs font-bold text-cyan-400">HTTPS · AUTO-DELETE ~1H</span>
        </div>
      </div>
    </div>
  );
};
