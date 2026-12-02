// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/TranscribeAudioViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR transcribe-audio
// Standardized to match tool=trim-video modal structure & spacing
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Activity, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Cpu,
  Clock,
  Subtitles,
  Zap,
  AlignLeft
} from 'lucide-react';
import { SnapCutAudioMotionBackground } from './SnapCutAudioMotionBackground';

interface ViewerProps {
  toolId?: string;
}

/**
 * [STEP 01] TranscribeAudioViewer0: 16kHz 단일 채널 모노 PCM 리샘플링 (PREP)
 */
export const TranscribeAudioViewer0: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutAudioMotionBackground mode="decode" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Activity className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            16kHz MONO AI PREPROCESSOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          WHISPER AI INPUT READY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">SOURCE: LECTURE_AUDIO.WAV</span>
              <span className="text-blue-400 font-bold">16kHz FLOAT32 BUFFER</span>
            </div>

            {/* AI 표준 전처리 지표 */}
            <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2 font-mono text-[9px]">
              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
                <span className="text-white/60">AI STANDARD RESAMPLE:</span>
                <span className="text-blue-300 font-bold">16,000 Hz / Mono Channel</span>
              </div>
              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
                <span className="text-white/60">SPEECH BANDWIDTH PASS:</span>
                <span className="text-emerald-300 font-bold">300Hz ~ 3.4kHz BOOSTED</span>
              </div>
              <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
                <span className="text-white/60">PIPELINE LATENCY:</span>
                <span className="text-cyan-300 font-bold">0.02s PREPARATION SPEED</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
              <span>SECURITY: HTTPS · ~1H DELETE</span>
              <span className="text-blue-400 font-bold">READY TO INFER</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">MODEL COMPATIBILITY: OPENAI WHISPER</span>
            <span className="text-blue-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> AUDIO STANDARDIZED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            AUDIO PREPROCESSED: INITIALIZING SERVER WHISPER AI
          </span>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white/10 text-white/70">
          STEP 1/5
        </span>
      </div>
    </div>
  );
};

/**
 * [STEP 02] TranscribeAudioViewer1: 온디바이스 Whisper AI 신경망 추론 (WHISPER AI-INFER)
 */
export const TranscribeAudioViewer1: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutAudioMotionBackground mode="spectrum" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Cpu className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            WHISPER NEURAL INFERENCE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          ACCURACY: 99.4% (KOREAN AUTO-DETECT)
        </div>
      </div>

      {/* 중앙 AI 스트리밍 추론 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SERVER STT INFERENCE</span>
            <span className="text-blue-400 font-bold">REAL-TIME TOKENS</span>
          </div>

          {/* 실시간 음성인식 토큰 스트림 */}
          <div className="space-y-2 bg-slate-900/90 rounded-xl border border-white/10 p-3">
            <div className="flex items-center justify-between text-[9px] font-mono text-white/50">
              <span className="text-blue-400 font-bold">STREAMING TRANSCRIBE LOG:</span>
              <span className="text-emerald-400">TOKENS: 48/sec</span>
            </div>

            <div className="p-2.5 rounded-lg bg-black/60 border border-white/5 font-mono text-[11px] leading-relaxed text-white/90">
              <span className="text-blue-400 font-bold">&quot;안녕하세요, 오늘 회의에서는 </span>
              <span className="bg-blue-600/30 text-cyan-200 px-1 py-0.5 rounded border border-blue-400/30">
                차세대 미디어 마이크로 SaaS 엔진의
              </span>
              <span className="text-white/60"> 핵심 파이프라인 구조를 검토하겠습니다...&quot;</span>
            </div>

            <div className="flex items-center justify-between text-[8px] font-mono text-white/40">
              <span>FREE TO START · WEB ENGINE</span>
              <span className="text-emerald-300">CONFIDENCE: 0.994</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">TIMESTAMP SYNC: 0.01s INTERVAL</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> TOKENS GENERATED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            WHISPER INFERENCE COMPLETE: STRUCTURING SUBTITLE TIMELINE
          </span>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white/10 text-white/70">
          STEP 2/5
        </span>
      </div>
    </div>
  );
};

/**
 * [STEP 03] TranscribeAudioViewer2: 문장 단위 자막 타임라인 정렬 (TIMELINE SYNC)
 */
export const TranscribeAudioViewer2: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutAudioMotionBackground mode="codec" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Subtitles className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            TIMECODE CHUNK ALIGNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          CHUNKS: 34 SENTENCES SYNCED
        </div>
      </div>

      {/* 중앙 자막 청크 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SUBTITLE TIMELINE (SRT/VTT)</span>
            <span className="text-blue-400 font-bold">READABILITY CHUNKED</span>
          </div>

          {/* 자막 타임코드 블록 리스트 */}
          <div className="space-y-1.5 bg-slate-900/90 rounded-xl border border-white/10 p-2.5 font-mono text-[9px]">
            <div className="p-1.5 rounded bg-black/60 border border-white/5 flex items-center justify-between">
              <span className="text-cyan-400 font-bold">[00:00.50 ➔ 00:03.20]</span>
              <span className="text-white/90">안녕하세요, 오늘 회의를 시작하겠습니다.</span>
            </div>
            <div className="p-1.5 rounded bg-blue-950/60 border border-blue-500/30 flex items-center justify-between">
              <span className="text-blue-300 font-bold">[00:03.40 ➔ 00:06.80]</span>
              <span className="text-white font-bold">미디어 마이크로 SaaS 파이프라인의 구조 분석입니다.</span>
            </div>
            <div className="p-1.5 rounded bg-black/60 border border-white/5 flex items-center justify-between">
              <span className="text-cyan-400 font-bold">[00:07.10 ➔ 00:10.50]</span>
              <span className="text-white/90">HTTPS 암호화 전송 후 약 1시간 뒤 자동 삭제됩니다.</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">KARAOKE HIGHLIGHT: READY</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> SYNC VERIFIED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            TIMECODES ALIGNED: APPLYING INTELLIGENT PUNCTUATION
          </span>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white/10 text-white/70">
          STEP 3/5
        </span>
      </div>
    </div>
  );
};

/**
 * [STEP 04] TranscribeAudioViewer3: 지능형 문장 부호 및 맞춤법 보정 (PUNCTUATION)
 */
export const TranscribeAudioViewer3: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutAudioMotionBackground mode="loudnorm" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SMART PUNCTUATION ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          FILLER WORDS FILTERED (-18 GAPS)
        </div>
      </div>

      {/* 중앙 텍스트 보정 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">INTELLIGENT GRAMMAR & FILLER FILTER</span>
            <span className="text-blue-400 font-bold">READING CADENCE</span>
          </div>

          {/* 보정 전/후 비교 */}
          <div className="space-y-2 font-mono text-[9px]">
            <div className="p-2 rounded-lg bg-red-950/20 border border-red-500/20">
              <span className="text-red-400 font-bold block mb-0.5">RAW STT (WITH STUTTERS):</span>
              <span className="text-white/60">
                &quot;어... 안녕하세요... 음... 오늘 회의는... 그 SaaS 엔진에 대해...&quot;
              </span>
            </div>

            <div className="p-2 rounded-lg bg-emerald-950/30 border border-emerald-500/30">
              <span className="text-emerald-400 font-bold block mb-0.5">POLISHED TRANSCRIPTION:</span>
              <span className="text-white font-bold">
                &quot;안녕하세요. 오늘 회의는 SaaS 엔진에 대해 논의하겠습니다.&quot;
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">PERIODS & COMMAS INFERRED</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> GRAMMAR CLEANSED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            TEXT REFINED: READY FOR SRT / VTT / TXT EXPORT
          </span>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white/10 text-white/70">
          STEP 4/5
        </span>
      </div>
    </div>
  );
};

/**
 * [STEP 05] TranscribeAudioViewer4: 자막/텍스트 즉시 다운로드 (EXPORT)
 */
export const TranscribeAudioViewer4: React.FC<ViewerProps> = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutAudioMotionBackground mode="export" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Download className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SUBTITLE & SCRIPT EXPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          STATUS: 100% COMPLETE
        </div>
      </div>

      {/* 중앙 최종 렌더 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">EXPORT SPECIFICATION</span>
            <span className="text-blue-400 font-bold">RENDER COMPLETE</span>
          </div>

          {/* 최종 결과 메트릭 */}
          <div className="space-y-1.5 bg-black/60 rounded-xl border border-white/10 p-2.5 font-mono text-[9px]">
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">SUPPORTED EXPORT FORMATS:</span>
              <span className="text-blue-300 font-bold">SRT (SUBTITLES) / VTT / TXT SCRIPT</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">TRANSCRIBED WORDS:</span>
              <span className="text-emerald-400 font-bold">1,420 WORDS (34 TIMECODE BLOCKS)</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">PREMIERE / CAPCUT SYNC:</span>
              <span className="text-cyan-300 font-bold">WIDELY COMPATIBLE</span>
            </div>
            <div className="flex items-center justify-between bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-white/5">
              <span className="text-white/60">PROCESSING DURATION:</span>
              <span className="text-white font-bold">2.4s (30x FASTER THAN REAL-TIME)</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">HTTPS · 1H AUTO-DELETE</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> READY TO DOWNLOAD
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 패널 */}
      <div className="absolute bottom-4 inset-x-4 z-30 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-white/90">
            SUBTITLES EXPORTED: HTTPS · AUTO-DELETE ~1H
          </span>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white/10 text-white/70">
          STEP 5/5
        </span>
      </div>
    </div>
  );
};

