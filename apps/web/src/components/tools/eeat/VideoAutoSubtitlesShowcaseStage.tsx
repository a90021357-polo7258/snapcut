import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Zap,
  Sliders,
  CheckCircle2,
  ShieldCheck,
  Bot,
  Subtitles,
  Languages,
  Download,
  Eye,
  Layers,
  Clock,
  Cpu,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';

interface VideoAutoSubtitlesShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

// 8개 시네마틱 실사 프레임 썸네일 스트립
const FILM_FRAMES = [
  SAMPLE_VIDEOS.city,
  SAMPLE_VIDEOS.skater,
  SAMPLE_VIDEOS.drone,
  SAMPLE_VIDEOS.mountain,
  SAMPLE_VIDEOS.ocean,
  SAMPLE_VIDEOS.surfer,
  SAMPLE_VIDEOS.campfire,
  SAMPLE_VIDEOS.hiker,
];

interface SubtitleCue {
  id: number;
  startSec: number;
  endSec: number;
  koreanText: string;
  englishText: string;
  japaneseText: string;
}

const SUBTITLE_CUES: SubtitleCue[] = [
  {
    id: 1,
    startSec: 0.0,
    endSec: 2.0,
    koreanText: '스냅컷 Whisper AI 엔진이 영상의 음성을 실시간 분석합니다.',
    englishText: 'SnapCut Whisper AI analyzes the video audio in real-time.',
    japaneseText: 'SnapCut Whisper AIが動画の音声をリアルタイムで解析します。',
  },
  {
    id: 2,
    startSec: 2.0,
    endSec: 4.0,
    koreanText: '밀리초 단위 타임코드로 구간에 맞춘 자막을 생성합니다.',
    englishText: 'Generates synchronized subtitles with millisecond timecode precision.',
    japaneseText: 'ミリ秒単位のタイムコードで音声に合わせた字幕を生成します。',
  },
  {
    id: 3,
    startSec: 4.0,
    endSec: 6.0,
    koreanText: 'HTTPS 암호화 전송 후 약 1시간 뒤 자동 삭제되며, SRT·VTT 자막을 다운로드할 수 있습니다.',
    englishText: 'Processed over HTTPS and auto-deleted after ~1 hour; download SRT and VTT subtitles.',
    japaneseText: 'HTTPS転送・約1時間後に自動削除され、SRTおよびVTT字幕をダウンロードできます。',
  },
];

type TargetLang = 'ko' | 'en' | 'ja';
type SubFormat = 'srt' | 'vtt' | 'txt';

export function VideoAutoSubtitlesShowcaseStage({ spec }: VideoAutoSubtitlesShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [lang, setLang] = useState<TargetLang>('ko');
  const [subFormat, setSubFormat] = useState<SubFormat>('srt');
  const [showSubtitles, setShowSubtitles] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(1.25);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const clipDurationSec = 6.0;

  // 화면 진입 시 자막 OFF -> ON 자동 시연
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    setShowSubtitles(false);
    setIsPlaying(true);

    const timer = setTimeout(() => {
      setShowSubtitles(true);
    }, 700);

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

  // 현재 시간에 해당하는 자막 큐 검색
  const activeCue = SUBTITLE_CUES.find(
    (cue) => currentTimeSec >= cue.startSec && currentTimeSec < cue.endSec
  ) || SUBTITLE_CUES[0];

  const currentText =
    lang === 'ko'
      ? activeCue.koreanText
      : lang === 'en'
      ? activeCue.englishText
      : activeCue.japaneseText;

  return (
    <div
      ref={containerRef}
      className="relative rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/95 dark:bg-slate-900/95 p-4 sm:p-6 shadow-xl backdrop-blur-xl space-y-6"
    >
      {/* ── Top Header Deck: Title & Quick Badges ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-orange-500/10 dark:bg-orange-500/20 flex items-center justify-center text-[#FF4200]">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Whisper AI 자동 자막 생성 및 SRT 추출
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[11px] font-mono font-bold">
                WHISPER SERVER AI
              </span>
            </div>
          </div>
        </div>

        {/* Subtitle Visibility Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSubtitles(!showSubtitles)}
            className={cn(
              "px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-all",
              showSubtitles
                ? "bg-orange-500/10 border-orange-500/40 text-[#FF4200] shadow-sm"
                : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100"
            )}
          >
            <Subtitles className="w-3.5 h-3.5" />
            <span>AI 자막 표시 {showSubtitles ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </div>

      {/* ── Control Bar: Language & Subtitle Format Controls ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Language Selection */}
        <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-2">
          <label className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
            <Languages className="w-3.5 h-3.5 text-[#FF4200]" />
            인식 언어 선택 (Recognition Language)
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { id: 'ko', label: '한국어 (99.2%)' },
              { id: 'en', label: 'English (US)' },
              { id: 'ja', label: '日本語' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setLang(item.id as TargetLang)}
                className={cn(
                  "py-1.5 px-2 rounded-lg border text-xs font-medium text-center transition-all",
                  lang === item.id
                    ? "bg-orange-500/10 border-orange-500/40 text-[#FF4200] font-bold shadow-sm"
                    : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Output Format */}
        <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-2">
          <label className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-[#FF4200]" />
            자막 출력 규격 (Export Format)
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { id: 'srt', label: 'SRT (표준 자막)' },
              { id: 'vtt', label: 'VTT (웹 캡션)' },
              { id: 'txt', label: 'TXT (텍스트 전문)' },
            ].map((fmt) => (
              <button
                key={fmt.id}
                onClick={() => setSubFormat(fmt.id as SubFormat)}
                className={cn(
                  "py-1.5 px-2 rounded-lg border text-xs font-medium text-center transition-all",
                  subFormat === fmt.id
                    ? "bg-orange-500/10 border-orange-500/40 text-[#FF4200] font-bold shadow-sm"
                    : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50"
                )}
              >
                {fmt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main Showcase Viewport: Video Stream with Live AI Subtitles ── */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-300/80 dark:border-slate-800 bg-slate-900/95 shadow-2xl p-4 sm:p-6 flex items-center justify-center min-h-[380px]">
        <div className="relative w-full max-w-4xl aspect-video rounded-xl overflow-hidden shadow-2xl border border-white/20 select-none">
          {/* Main City Video Stream */}
          <img
            src={SAMPLE_VIDEOS.city}
            alt="4K Landscape Video with AI Subtitles"
            className="w-full h-full object-cover"
          />

          {/* Top Video Specs Badge */}
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/60 backdrop-blur-md border border-white/20 text-white font-mono text-[11px] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Whisper AI 서버 음성 인식 STT</span>
          </div>

          {/* Live Subtitle Active Cue Overlay */}
          <AnimatePresence mode="wait">
            {showSubtitles && (
              <motion.div
                key={activeCue.id + lang}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="absolute bottom-12 left-4 right-4 flex flex-col items-center justify-center pointer-events-none"
              >
                <div className="max-w-2xl px-4 py-2 rounded-xl bg-black/75 backdrop-blur-md border border-white/25 text-white text-center shadow-2xl space-y-1">
                  <div className="text-[10px] font-mono text-orange-400 font-bold tracking-wider flex items-center justify-center gap-2">
                    <span>
                      00:0{activeCue.startSec.toFixed(1)} ➔ 00:0{activeCue.endSec.toFixed(1)}
                    </span>
                    <span className="text-white/40">|</span>
                    <span className="text-emerald-400">99.2% 신뢰도</span>
                  </div>
                  <p className="text-sm sm:text-base md:text-lg font-black tracking-tight leading-snug drop-shadow-md">
                    {currentText}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Telemetry Tag */}
          <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-white/80 font-mono text-[10px] flex items-center gap-1.5">
            <span>자막 상태: {showSubtitles ? '실시간 렌더링 중' : '숨김'}</span>
            <span className="text-orange-400 font-bold">| 포맷: {subFormat.toUpperCase()}</span>
          </div>
        </div>

        {/* Global Play/Pause Control Floating Button */}
        <div className="absolute bottom-4 left-6 flex items-center gap-3 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 text-white z-20">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-7 h-7 rounded-full bg-white/20 hover:bg-[#FF4200] flex items-center justify-center transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current ml-0.5" />}
          </button>
          <div className="font-mono text-xs">
            <span className="text-orange-400 font-bold">{currentTimeSec.toFixed(2)}s</span>
            <span className="text-white/40"> / {clipDurationSec.toFixed(1)}s</span>
          </div>
          <button
            onClick={() => setCurrentTimeSec(0)}
            className="text-white/60 hover:text-white transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ── 8-Frame Filmstrip Timeline ── */}
      <div className="hidden space-y-1.5 bg-white dark:bg-slate-800 p-3 rounded-xl border border-slate-200/80 dark:border-slate-700">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#FF4200]" />
            8프레임 AI 자막 타임코드 결속 스트립
          </span>
          <span className="text-slate-400">
            0.01초 단위 밀리초 동기화
          </span>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
          {FILM_FRAMES.map((frame, idx) => (
            <div
              key={idx}
              className="relative aspect-video rounded-md overflow-hidden border border-slate-200 dark:border-slate-700 group hover:border-[#FF4200] transition-colors"
            >
              <img src={frame} alt={`Frame ${idx + 1}`} className="w-full h-full object-cover" />
              {/* Micro Subtitle Bar */}
              <div className="absolute bottom-1 left-1 right-1 h-1 bg-white/80 rounded-full shadow" />
              <div className="absolute inset-0 bg-black/15 group-hover:bg-transparent transition-colors" />
              <div className="absolute top-0.5 left-1 text-[8px] font-mono text-white bg-black/60 px-0.5 rounded">
                00:0{idx}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── White Card 3-Deck Telemetry ── */}
      <div className="hidden grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Deck 1: Whisper Neural Network */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Whisper Neural Engine</span>
            <span className="px-2 py-0.5 rounded bg-orange-500/10 text-[#FF4200] text-[10px] font-bold font-mono">
              SERVER WHISPER
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-black text-slate-900 dark:text-white font-mono">
              정확도 99.2% 인식
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            HTTPS 암호화 전송 후 서버에서 음성 인식 및 자막 전사를 처리합니다
          </p>
        </div>

        {/* Deck 2: Millisecond Sync Accuracy */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Timestamp Accuracy</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold font-mono">
              0.01초 단위 타임코드
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-black text-slate-900 dark:text-white font-mono">
              밀리초 프레임 싱크
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            말소리가 끝나는 즉시 자막이 사라지는 고정밀 타이밍 자동 정렬
          </p>
        </div>

        {/* Deck 3: Instant Subtitle Exporter */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Subtitle Exporter</span>
            <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-bold font-mono">
              SRT/VTT 즉시 저장
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-bold text-slate-900 dark:text-white font-mono truncate">
              subtitles.{subFormat} (UTF-8)
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            유튜브 및 주요 영상 편집기 호환 표준 자막 파일 생성
          </p>
        </div>
      </div>
    </div>
  );
}