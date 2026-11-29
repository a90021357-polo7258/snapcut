import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Subtitles,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Zap,
  Sliders,
  CheckCircle2,
  ShieldCheck,
  Languages,
  Package,
  FileCode,
  Layers,
  Check,
  Eye,
  CheckSquare,
  Square,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';

interface VideoEmbedSubtitlesShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

// 8개 시네마틱 실사 프레임 썸네일 스트립
const FILM_FRAMES = [
  SAMPLE_VIDEOS.drone,
  SAMPLE_VIDEOS.city,
  SAMPLE_VIDEOS.skater,
  SAMPLE_VIDEOS.mountain,
  SAMPLE_VIDEOS.ocean,
  SAMPLE_VIDEOS.surfer,
  SAMPLE_VIDEOS.campfire,
  SAMPLE_VIDEOS.hiker,
];

interface SubTrack {
  id: string;
  name: string;
  langCode: string;
  format: string;
  cues: { start: number; end: number; text: string }[];
}

const SUB_TRACKS: SubTrack[] = [
  {
    id: 'ko',
    name: '한국어 (Korean)',
    langCode: 'kor',
    format: 'mov_text / SRT',
    cues: [
      { start: 0.0, end: 2.0, text: '재인코딩 없이 MP4 컨테이너에 다국어 소프트 자막을 결속합니다.' },
      { start: 2.0, end: 4.0, text: '플레이어에서 원하는 언어를 자유롭게 켜고 끌 수 있습니다.' },
      { start: 4.0, end: 6.0, text: '재인코딩 없이 스트림 복사 방식으로 자막 트랙을 패키징합니다.' },
    ],
  },
  {
    id: 'en',
    name: 'English (US)',
    langCode: 'eng',
    format: 'mov_text / SRT',
    cues: [
      { start: 0.0, end: 2.0, text: 'Embed multi-language soft subtitles into MP4 via stream copy.' },
      { start: 2.0, end: 4.0, text: 'Viewers can toggle languages on and off freely in any player.' },
      { start: 4.0, end: 6.0, text: 'Direct stream muxing preserves original video frames.' },
    ],
  },
  {
    id: 'ja',
    name: '日本語 (Japanese)',
    langCode: 'jpn',
    format: 'mov_text / SRT',
    cues: [
      { start: 0.0, end: 2.0, text: '再エンコードなしでMP4に多言語ソフト字幕を埋め込みます。' },
      { start: 2.0, end: 4.0, text: 'プレーヤーでお好みの言語を自由にオン/オフ切り替え可能です。' },
      { start: 4.0, end: 6.0, text: '画質劣化0%、わずか0.1秒で高速ストリーム多重化が完了します。' },
    ],
  },
];

export function VideoEmbedSubtitlesShowcaseStage({ spec }: VideoEmbedSubtitlesShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeLang, setActiveLang] = useState<string>('ko'); // 'none' | 'ko' | 'en' | 'ja'
  const [enabledTracks, setEnabledTracks] = useState<{ [key: string]: boolean }>({
    ko: true,
    en: true,
    ja: true,
  });
  const [outputContainer, setOutputContainer] = useState<'mp4' | 'mkv'>('mp4');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(1.20);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const clipDurationSec = 6.0;

  // 화면 진입 시 한국어 -> 영어 자막 전환 자동 시연
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    setActiveLang('en');
    setIsPlaying(true);

    const timer = setTimeout(() => {
      setActiveLang('ko');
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

  // 현재 활성화된 자막 트랙의 대사 찾기
  const currentTrack = SUB_TRACKS.find((t) => t.id === activeLang);
  const activeCue = currentTrack?.cues.find(
    (c) => currentTimeSec >= c.start && currentTimeSec < c.end
  );

  const toggleTrack = (id: string) => {
    setEnabledTracks((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div
      ref={containerRef}
      className="relative rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/95 dark:bg-slate-900/95 p-4 sm:p-6 shadow-xl backdrop-blur-xl space-y-6"
    >
      {/* ── Top Header Deck: Title & Quick Badges ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-orange-500/10 dark:bg-orange-500/20 flex items-center justify-center text-[#FF4200]">
            <Package className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                다국어 소프트 자막 트랙 임베딩 (On/Off 선택형)
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[11px] font-mono font-bold">
                무재인코딩 Stream Mux
              </span>
            </div>
          </div>
        </div>

        {/* Player Subtitle Language Selector */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
          <span className="text-[11px] font-mono text-slate-400 pl-2">플레이어 자막:</span>
          {[
            { id: 'none', label: '끄기' },
            { id: 'ko', label: '한국어' },
            { id: 'en', label: 'English' },
            { id: 'ja', label: '日本語' },
          ].map((l) => (
            <button
              key={l.id}
              onClick={() => setActiveLang(l.id)}
              className={cn(
                "px-2.5 py-1 rounded-lg text-xs font-semibold transition-all",
                activeLang === l.id
                  ? "bg-[#FF4200] text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Control Bar: Multi-Track Embedding Deck ── */}
      <div className="space-y-2">
        <label className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
          <Languages className="w-3.5 h-3.5 text-[#FF4200]" />
          임베딩할 다국어 자막 트랙 관리 (Container Track Multi-Plexing)
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {SUB_TRACKS.map((track) => {
            const isEnabled = enabledTracks[track.id];
            const isSelectedNow = activeLang === track.id;
            return (
              <div
                key={track.id}
                onClick={() => toggleTrack(track.id)}
                className={cn(
                  "p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between",
                  isEnabled
                    ? "bg-white dark:bg-slate-800 border-orange-500/40 shadow-sm"
                    : "bg-white/40 dark:bg-slate-800/40 border-slate-200/60 dark:border-slate-700/60 opacity-60"
                )}
              >
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    className="text-[#FF4200] hover:scale-110 transition-transform"
                  >
                    {isEnabled ? (
                      <CheckSquare className="w-4 h-4 text-[#FF4200]" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-400" />
                    )}
                  </button>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {track.name}
                      </span>
                      {isSelectedNow && (
                        <span className="px-1.5 py-0.2 rounded bg-orange-500 text-white font-mono text-[9px] font-bold">
                          ACTIVE
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      트랙 [{track.langCode}] · {track.format}
                    </div>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                  {isEnabled ? '포함' : '제외'}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Main Showcase Viewport: Video with Player Selectable Soft-Subs ── */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-300/80 dark:border-slate-800 bg-slate-900/95 shadow-2xl p-4 sm:p-6 flex items-center justify-center min-h-[380px]">
        <div className="relative w-full max-w-4xl aspect-video rounded-xl overflow-hidden shadow-2xl border border-white/20 select-none">
          {/* Main Drone Video Stream */}
          <img
            src={SAMPLE_VIDEOS.drone}
            alt="4K Video with Soft Subtitles"
            className="w-full h-full object-cover"
          />

          {/* Top Video Specs Badge */}
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/60 backdrop-blur-md border border-white/20 text-white font-mono text-[11px] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>MP4 소프트 자막 트랙 멀티플렉싱 (-c copy -c:s mov_text)</span>
          </div>

          {/* Current Active Language Tag */}
          <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-black/70 backdrop-blur-md border border-white/20 text-white font-mono text-[11px] flex items-center gap-1.5 shadow-lg">
            <Subtitles className="w-3.5 h-3.5 text-[#FF4200]" />
            <span>선택 언어: {activeLang === 'none' ? '자막 꺼짐' : currentTrack?.name}</span>
          </div>

          {/* Player Soft Subtitle Display */}
          <AnimatePresence mode="wait">
            {activeLang !== 'none' && activeCue && (
              <motion.div
                key={activeCue.text}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15 }}
                className="absolute bottom-12 left-4 right-4 flex items-center justify-center pointer-events-none"
              >
                <div className="px-4 py-1.5 rounded-lg bg-black/70 backdrop-blur-md border border-white/20 text-white text-center shadow-2xl">
                  <p className="text-sm sm:text-base md:text-lg font-black tracking-tight text-white drop-shadow-md">
                    {activeCue.text}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Telemetry Tag */}
          <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-white/80 font-mono text-[10px] flex items-center gap-1.5">
            <span>자막 모드: 소프트 서브(On/Off 가능)</span>
            <span className="text-orange-400 font-bold">| 화질 저하 0%</span>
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
            8프레임 다국어 자막 스트림 타임라인
          </span>
          <span className="text-slate-400">
            타임코드 스트림 동기화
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
        {/* Deck 1: Zero Re-encode Stream Copy */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Stream Pass-Through</span>
            <span className="px-2 py-0.5 rounded bg-orange-500/10 text-[#FF4200] text-[10px] font-bold font-mono">
              -c copy
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-black text-slate-900 dark:text-white font-mono">
              원본 비디오 스트림 유지
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            비디오 프레임을 재압축하지 않고 자막 트랙 데이터만 직접 결합
          </p>
        </div>

        {/* Deck 2: Multi-Language Muxing */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Multi-Track Muxer</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold font-mono">
              3개 언어 결속
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-black text-slate-900 dark:text-white font-mono">
              한국어 / 영어 / 일본어
            </span>
            <span className="text-xs text-emerald-600 font-mono font-bold">On/Off 토글</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            주요 동영상 플레이어의 다국어 자막 트랙 선택 메뉴 지원
          </p>
        </div>

        {/* Deck 3: WASM FFmpeg MP4Box Muxer */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">FFMPEG MUX ENGINE</span>
            <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-bold font-mono">
              스트림 Mux 완료
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xs font-bold text-slate-900 dark:text-white font-mono truncate">
              -map 0:v -map 0:a -map 1:s -c:s mov_text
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