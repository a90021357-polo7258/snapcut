import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileCode,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Zap,
  Sliders,
  CheckCircle2,
  ShieldCheck,
  Download,
  Terminal,
  FileText,
  Layers,
  Check,
  Languages,
  FolderDown,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';

interface VideoExtractSubtitlesShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

// 8개 시네마틱 실사 프레임 썸네일 스트립
const FILM_FRAMES = [
  SAMPLE_VIDEOS.hiker,
  SAMPLE_VIDEOS.mountain,
  SAMPLE_VIDEOS.drone,
  SAMPLE_VIDEOS.city,
  SAMPLE_VIDEOS.skater,
  SAMPLE_VIDEOS.ocean,
  SAMPLE_VIDEOS.surfer,
  SAMPLE_VIDEOS.campfire,
];

interface StreamTrack {
  id: string;
  name: string;
  langCode: string;
  codec: string;
  cuesCount: number;
  sizeKb: number;
  cues: { start: string; end: string; text: string }[];
}

const DETECTED_STREAMS: StreamTrack[] = [
  {
    id: 'kor',
    name: '스트림 #0:2 [kor] 한국어 자막',
    langCode: 'KOR',
    codec: 'SubRip (SRT)',
    cuesCount: 1420,
    sizeKb: 48,
    cues: [
      { start: '00:00:00,200', end: '00:00:02,100', text: '영상 속 내장 자막 스트림을 그대로 분리합니다.' },
      { start: '00:00:02,150', end: '00:00:04,200', text: '동영상 재인코딩 없이 텍스트 자막 트랙만 깔끔하게 추출합니다.' },
      { start: '00:00:04,250', end: '00:00:06,000', text: 'SRT 및 VTT 표준 자막 파일로 추출 완료.' },
    ],
  },
  {
    id: 'eng',
    name: '스트림 #0:3 [eng] English CC',
    langCode: 'ENG',
    codec: 'WebVTT (VTT)',
    cuesCount: 1380,
    sizeKb: 42,
    cues: [
      { start: '00:00:00.200', end: '00:00:02.100', text: 'Extract embedded subtitle streams in 0.05 seconds.' },
      { start: '00:00:02.150', end: '00:00:04.200', text: 'Direct subtitle extraction without video re-encoding.' },
      { start: '00:00:04.250', end: '00:00:06.000', text: 'Direct export to standard SRT and VTT files.' },
    ],
  },
  {
    id: 'jpn',
    name: '스트림 #0:4 [jpn] 日本語 字幕',
    langCode: 'JPN',
    codec: 'SubStation Alpha (ASS)',
    cuesCount: 1410,
    sizeKb: 54,
    cues: [
      { start: '00:00:00,200', end: '00:00:02,100', text: '動画内の内蔵字幕ストリームを0.05秒で分離抽出します。' },
      { start: '00:00:02,150', end: '00:00:04,200', text: '再エンコード不要、テキスト字幕トラックのみを抽出します。' },
      { start: '00:00:04,250', end: '00:00:06,000', text: '標準SRTおよびVTTファイルとして無損失保存完了。' },
    ],
  },
];

type TargetFormat = 'srt' | 'vtt' | 'txt';

export function VideoExtractSubtitlesShowcaseStage({ spec }: VideoExtractSubtitlesShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedStreamId, setSelectedStreamId] = useState<string>('kor');
  const [targetFormat, setTargetFormat] = useState<TargetFormat>('srt');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(1.25);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const clipDurationSec = 6.0;

  // 화면 진입 시 한국어 -> 영어 스트림 전환 자동 시연
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    setSelectedStreamId('eng');
    setIsPlaying(true);

    const timer = setTimeout(() => {
      setSelectedStreamId('kor');
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          triggerAutoSweep();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [triggerAutoSweep]);

  // 타임라인 재생 스위퍼 (1배속 스위핑)
  useEffect(() => {
    const loop = (now: number) => {
      const deltaSec = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      if (isPlaying) {
        setCurrentTimeSec((prev) => {
          const next = prev + deltaSec;
          if (next >= clipDurationSec) {
            return 0;
          }
          return next;
        });
      }
      animFrameRef.current = requestAnimationFrame(loop);
    };

    lastTimeRef.current = performance.now();
    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, clipDurationSec]);

  const currentStream = DETECTED_STREAMS.find((s) => s.id === selectedStreamId) || DETECTED_STREAMS[0];

  // 현재 활성 대사 인덱스 (0, 1, 2)
  const activeCueIdx = currentTimeSec < 2.0 ? 0 : currentTimeSec < 4.0 ? 1 : 2;

  return (
    <div
      ref={containerRef}
      className="relative rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/95 dark:bg-slate-900/95 p-4 sm:p-6 shadow-xl backdrop-blur-xl space-y-6"
    >
      {/* ── Top Header Deck: Title & Quick Badges ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-orange-500/10 dark:bg-orange-500/20 flex items-center justify-center text-[#FF4200]">
            <FileCode className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                비디오 내장 자막 스트림 분리 및 파일 추출
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[11px] font-mono font-bold">
                Direct Stream Demux
              </span>
            </div>
          </div>
        </div>

        {/* Output Format Switcher */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
          <span className="text-[11px] font-mono text-slate-400 pl-2">추출 포맷:</span>
          {(['srt', 'vtt', 'txt'] as TargetFormat[]).map((fmt) => (
            <button
              key={fmt}
              onClick={() => setTargetFormat(fmt)}
              className={cn(
                "px-2.5 py-1 rounded-lg text-xs font-semibold transition-all uppercase",
                targetFormat === fmt
                  ? "bg-[#FF4200] text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              .{fmt}
            </button>
          ))}
        </div>
      </div>

      {/* ── Control Bar: Detected Streams List ── */}
      <div className="space-y-2">
        <label className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
          <Languages className="w-3.5 h-3.5 text-[#FF4200]" />
          감지된 내장 자막 스트림 목록 (Detected Subtitle Tracks)
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {DETECTED_STREAMS.map((stream) => {
            const isSelected = selectedStreamId === stream.id;
            return (
              <button
                key={stream.id}
                onClick={() => setSelectedStreamId(stream.id)}
                className={cn(
                  "p-3 rounded-xl border text-left transition-all relative overflow-hidden flex flex-col justify-between",
                  isSelected
                    ? "bg-white dark:bg-slate-800 border-[#FF4200] shadow-md ring-2 ring-orange-500/20"
                    : "bg-white/70 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-700/80 hover:bg-white dark:hover:bg-slate-800"
                )}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                    {stream.name}
                  </span>
                  {isSelected && (
                    <motion.span layoutId="streamCheck" className="text-[#FF4200]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </motion.span>
                  )}
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-slate-500 dark:text-slate-400">{stream.codec}</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                    {stream.cuesCount}줄 ({stream.sizeKb}KB)
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Main Showcase Viewport: Split Video Stream + Live Subtitle Terminal Inspector ── */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-300/80 dark:border-slate-800 bg-slate-900/95 shadow-2xl p-4 sm:p-6 flex flex-col lg:flex-row items-center gap-4 min-h-[380px]">
        {/* Left Side: Video Stream Viewport */}
        <div className="relative w-full lg:w-3/5 aspect-video rounded-xl overflow-hidden shadow-2xl border border-white/20 select-none">
          <img
            src={SAMPLE_VIDEOS.hiker}
            alt="Video with Subtitle Stream Extraction"
            className="w-full h-full object-cover"
          />

          {/* Top Video Specs Badge */}
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/60 backdrop-blur-md border border-white/20 text-white font-mono text-[11px] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>FFmpeg 스트림 Demux (-map 0:s:{selectedStreamId === 'kor' ? 0 : selectedStreamId === 'eng' ? 1 : 2})</span>
          </div>

          {/* Bottom Video Progress Control */}
          <div className="absolute bottom-3 left-3 flex items-center gap-2 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10 text-white z-20">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-6 h-6 rounded-full bg-white/20 hover:bg-[#FF4200] flex items-center justify-center transition-colors"
            >
              {isPlaying ? <Pause className="w-3 h-3 fill-current" /> : <Play className="w-3 h-3 fill-current ml-0.5" />}
            </button>
            <div className="font-mono text-[11px]">
              <span className="text-orange-400 font-bold">{currentTimeSec.toFixed(2)}s</span>
              <span className="text-white/40"> / {clipDurationSec.toFixed(1)}s</span>
            </div>
            <button
              onClick={() => setCurrentTimeSec(0)}
              className="text-white/60 hover:text-white transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Right Side: Live Subtitle Terminal Inspector (Rolling Cues) */}
        <div className="w-full lg:w-2/5 h-full self-stretch bg-black/80 rounded-xl border border-white/15 p-3.5 flex flex-col justify-between font-mono text-xs">
          <div className="space-y-2">
            <div className="flex items-center justify-between pb-2 border-b border-white/10 text-[11px] text-white/70">
              <span className="flex items-center gap-1.5 text-orange-400 font-bold">
                <Terminal className="w-3.5 h-3.5" />
                SRT STREAM DUMP
              </span>
              <span className="text-emerald-400 font-bold">0.05s 추출 완료</span>
            </div>

            {/* Rolling Cues List */}
            <div className="space-y-2 pt-1">
              {currentStream.cues.map((cue, idx) => {
                const isActive = activeCueIdx === idx;
                return (
                  <motion.div
                    key={idx}
                    animate={{
                      backgroundColor: isActive ? 'rgba(255, 66, 0, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                      borderColor: isActive ? 'rgba(255, 66, 0, 0.4)' : 'rgba(255, 255, 255, 0.08)',
                    }}
                    className="p-2 rounded-lg border transition-all"
                  >
                    <div className="flex items-center justify-between text-[10px] text-white/50 mb-0.5">
                      <span className="font-bold text-orange-400">#{idx + 1}</span>
                      <span>{cue.start} ➔ {cue.end}</span>
                    </div>
                    <p className={cn("text-xs leading-relaxed", isActive ? "text-white font-bold" : "text-white/70")}>
                      {cue.text}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Quick Download Indicator */}
          <div className="pt-3 border-t border-white/10 flex items-center justify-between">
            <span className="text-[11px] text-white/50">
              {currentStream.id.toUpperCase()}_subtitles.{targetFormat}
            </span>
            <div className="flex items-center gap-1 px-2 py-1 rounded bg-[#FF4200] text-white font-bold text-[10px] shadow">
              <Download className="w-3 h-3" />
              <span>다운로드 가능</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── 8-Frame Filmstrip Timeline ── */}
      <div className="hidden space-y-1.5 bg-white dark:bg-slate-800 p-3 rounded-xl border border-slate-200/80 dark:border-slate-700">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#FF4200]" />
            8프레임 자막 스트림 타임코드 매핑 스트립
          </span>
          <span className="text-slate-400">
            총 {currentStream.cuesCount}개 큐 스트림 분리
          </span>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
          {FILM_FRAMES.map((frame, idx) => (
            <div
              key={idx}
              className="relative aspect-video rounded-md overflow-hidden border border-slate-200 dark:border-slate-700 group hover:border-[#FF4200] transition-colors"
            >
              <img src={frame} alt={`Frame ${idx + 1}`} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/15 group-hover:bg-transparent transition-colors" />
              <div className="absolute bottom-0.5 right-1 text-[8px] font-mono text-white bg-black/60 px-0.5 rounded">
                00:0{idx}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── White Card 3-Deck Telemetry ── */}
      <div className="hidden grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Deck 1: Demux Engine Speed */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Demux Engine</span>
            <span className="px-2 py-0.5 rounded bg-orange-500/10 text-[#FF4200] text-[10px] font-bold font-mono">
              FFmpeg Demux
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-black text-slate-900 dark:text-white font-mono">
              헤더 트랙 즉시 분리
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            비디오를 다시 인코딩하지 않고 내장된 자막 텍스트만 초고속으로 추출
          </p>
        </div>

        {/* Deck 2: Cue Timestamp Integrity */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Timestamp Integrity</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold font-mono">
              {currentStream.cuesCount}개 큐 추출
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-black text-slate-900 dark:text-white font-mono">
              밀리초 타임코드 보존
            </span>
            <span className="text-xs text-emerald-600 font-mono font-bold">타임코드 유지</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            시작/종료 시점 타임코드를 원본 그대로 텍스트 자막으로 추출
          </p>
        </div>

        {/* Deck 3: WASM FFmpeg Subtitle Demuxer */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">FFMPEG DEMUX PIPELINE</span>
            <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-bold font-mono">
              HTTPS 서버 처리
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xs font-bold text-slate-900 dark:text-white font-mono truncate">
              -map 0:s:0 -c:s copy output.{targetFormat}
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            HTTPS 암호화 전송 · 약 1시간 후 순차 자동 삭제
          </p>
        </div>
      </div>
    </div>
  );
}