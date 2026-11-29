import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Music2,
  Video,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Zap,
  CheckCircle2,
  ShieldCheck,
  Volume2,
  Clock,
  ArrowRight,
  Download,
  FileAudio,
  Radio,
  FileVideo,
  Layers,
  Cpu,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface AudioExtractShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

// 48개 주파수 오디오 파형 피크 데이터 (홈 화면 AudioCutterVisual과 100% 동일)
const WAVE_BARS = [
  15, 25, 40, 30, 50, 70, 85, 95, 80, 65, 90, 75,
  60, 85, 95, 70, 55, 80, 90, 60, 45, 75, 85, 65,
  50, 40, 30, 20, 35, 25, 15, 25, 45, 65, 80, 90,
  75, 60, 45, 30, 20, 35, 50, 40, 25, 18, 12, 10,
];

type BitratePreset = '320k' | '256k' | '192k' | '128k';
type AudioFormat = 'mp3' | 'wav' | 'flac' | 'aac';

export function AudioExtractShowcaseStage({ spec }: AudioExtractShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [bitrate, setBitrate] = useState<BitratePreset>('320k');
  const [format, setFormat] = useState<AudioFormat>('mp3');
  const [isExtracting, setIsExtracting] = useState<boolean>(false);
  const [extractProgress, setExtractProgress] = useState<number>(100);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(18.5);
  const [isExtracted, setIsExtracted] = useState<boolean>(true);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const totalDurationSec = 225.0; // 3분 45초 (03:45.00)

  // 추출 시뮬레이션 핸들러
  const handleTriggerExtract = () => {
    setIsExtracting(true);
    setExtractProgress(0);
    setIsExtracted(false);

    let current = 0;
    const interval = setInterval(() => {
      current += 20;
      setExtractProgress(Math.min(100, current));
      if (current >= 100) {
        clearInterval(interval);
        setIsExtracting(false);
        setIsExtracted(true);
        setIsPlaying(true);
      }
    }, 80);
  };

  // 화면 진입 시 1회 자동 맛보기 시연
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    setBitrate('256k');
    const timer1 = setTimeout(() => {
      setBitrate('320k');
      handleTriggerExtract();
    }, 700);

    return () => clearTimeout(timer1);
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

  // 실시간 재생 애니메이션 루프
  useEffect(() => {
    if (!isPlaying) {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      return;
    }

    lastTimeRef.current = performance.now();
    const updatePlayhead = (now: number) => {
      const deltaSec = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      setCurrentTimeSec((prev) => {
        const next = prev + deltaSec;
        if (next >= 60.0) return 0.0;
        return next;
      });

      animFrameRef.current = requestAnimationFrame(updatePlayhead);
    };

    animFrameRef.current = requestAnimationFrame(updatePlayhead);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying]);

  // 시간 포맷 (03:45.00)
  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    const ms = Math.floor((sec % 1) * 100);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(ms).padStart(2, '0')}`;
  };

  // 재생 헤드 백분율
  const playheadPercent = (currentTimeSec / 60.0) * 100;

  return (
    <div ref={containerRef} className="p-5 sm:p-7 space-y-6" data-module-id="audio-extract-showcase">
      {/* ── 단 1줄의 컴팩트 제어 툴바 (상하 텍스트 중복 0% 헌법) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600">
            <Music2 className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700 dark:text-slate-200">음원 추출 모드</span>
          <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
            FFMPEG DEMUX
          </span>
        </div>

        {/* 비트레이트 프리셋 탭 */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60">
          {(
            [
              { id: '320k', label: '320 kbps (고음질)', note: 'CBR' },
              { id: '256k', label: '256 kbps (고음질)', note: 'VBR' },
              { id: '192k', label: '192 kbps (표준)', note: 'VBR' },
              { id: '128k', label: '128 kbps (경량)', note: 'VBR' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              onClick={() => setBitrate(item.id)}
              className={cn(
                "px-2.5 py-1 rounded-lg text-xs font-medium transition-all",
                bitrate === item.id
                  ? "bg-white dark:bg-slate-700 text-amber-600 dark:text-amber-400 font-bold shadow-xs border border-amber-500/20"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── 슬림 일체형 오디오 추출 스마트 바 (단 1줄 직관 제어) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-2xs">
        {/* 원본 영상 소스 뱃지 */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/80">
          <FileVideo className="w-3.5 h-3.5 text-blue-500" />
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">비디오 소스</span>
          <span className="text-xs font-black font-mono text-blue-600 dark:text-blue-400">4K MP4 (842 MB)</span>
        </div>

        {/* 세로 구분선 */}
        <div className="hidden sm:block h-6 w-px bg-slate-200 dark:bg-slate-700" />

        {/* 추출 타겟 포맷 선택 */}
        <div className="flex items-center gap-2.5">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <FileAudio className="w-3.5 h-3.5 text-amber-500" />
            <span>추출 포맷</span>
          </span>
          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-700/80">
            {(['mp3', 'wav', 'flac', 'aac'] as const).map((fmt) => (
              <button
                key={fmt}
                onClick={() => setFormat(fmt)}
                className={cn(
                  "px-2.5 py-1 rounded-lg text-xs font-mono font-bold uppercase transition-all cursor-pointer",
                  format === fmt
                    ? "bg-amber-500 text-white shadow-xs"
                    : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                )}
              >
                .{fmt}
              </button>
            ))}
          </div>
          <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold hidden md:inline">
            ~8.6 MB (-98.9%)
          </span>
        </div>

        {/* 세로 구분선 */}
        <div className="hidden sm:block h-6 w-px bg-slate-200 dark:bg-slate-700" />

        {/* 추출 실행 원터치 버튼 */}
        <button
          onClick={handleTriggerExtract}
          disabled={isExtracting}
          className={cn(
            "px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer shadow-xs",
            isExtracting
              ? "bg-amber-500 text-white animate-pulse"
              : "bg-slate-900 hover:bg-slate-800 dark:bg-amber-500 dark:hover:bg-amber-600 text-white"
          )}
        >
          {isExtracting ? (
            <>
              <Zap className="w-3.5 h-3.5 animate-spin" />
              <span>추출 중... ({extractProgress}%)</span>
            </>
          ) : (
            <>
              <Zap className="w-3.5 h-3.5 text-amber-400 dark:text-white" />
              <span>고음질 음원 추출</span>
            </>
          )}
        </button>
      </div>

      {/* ── 메인 쇼케이스 뷰포트: 소프트 앰버 DAW 캔버스 (홈 프리뷰와 100% 일체화) ── */}
      <div className="relative rounded-2xl overflow-hidden border border-amber-200/60 dark:border-slate-700 bg-gradient-to-br from-amber-50/40 via-white to-amber-50/20 dark:from-slate-800 dark:to-slate-900 shadow-xs p-5 sm:p-7 flex flex-col justify-between min-h-[300px] select-none">
        {/* 상단 룰러 & 파이프라인 뱃지 */}
        <div className="flex items-center justify-between text-xs font-mono text-amber-800/80 dark:text-amber-300 border-b border-amber-200/70 dark:border-slate-700 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="font-bold">00:00.00</span>
            <span className="text-amber-500/60">•</span>
            <span className="text-[11px] text-amber-700/70 dark:text-amber-400">
              {format.toUpperCase()} 48,000Hz · {bitrate} CBR
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-[10px] font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              원본 스트림 추출 (고음질)
            </span>
            <span className="font-bold">03:45.00</span>
          </div>
        </div>

        {/* ── 중앙 인터랙티브 캔버스: 비디오 트랙 ➔ 오디오 파형 분리 사출 애니메이션 ── */}
        <div className="relative my-6 space-y-4">
          {/* 상단: 비디오 스트림 트랙 (영상 프레임 메타) */}
          <div className="relative rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/90 dark:bg-slate-800/90 p-3 flex items-center justify-between text-xs font-mono">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-blue-500/10 text-blue-600 flex items-center justify-center">
                <Video className="w-4 h-4" />
              </div>
              <div>
                <div className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                  <span>Stream #0:0 [Video]</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-blue-100 dark:bg-blue-900/50 text-blue-600 font-semibold">
                    H.264 / 3840×2160
                  </span>
                </div>
                <div className="text-[10px] text-slate-400">FPS: 60.00 · 비트레이트: 28.4 Mbps</div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-slate-400 text-[11px]">
              <span>분리 추출 스트림</span>
              <ArrowRight className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
            </div>
          </div>

          {/* 하단: 추출된 오디오 파형 스튜디오 트랙 (홈 프리뷰와 100% 일체화) */}
          <div className="relative rounded-xl border border-amber-200/80 dark:border-slate-700 bg-amber-50/30 dark:bg-slate-800/60 p-4 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-2 font-bold text-amber-900 dark:text-amber-300">
                <Music2 className="w-4 h-4 text-amber-600" />
                <span>Stream #0:1 [Audio] ➔ {format.toUpperCase()}</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/10 text-amber-600 font-bold">
                  {bitrate}
                </span>
              </div>
              <span className="text-[11px] font-mono text-amber-700 dark:text-amber-400 font-semibold">
                현재 재생: {formatTime(currentTimeSec)}
              </span>
            </div>

            {/* 48-Bar 정밀 파형 렌더러 */}
            <div className="relative h-24 flex items-center justify-between gap-[2px] sm:gap-1 px-1">
              {WAVE_BARS.map((height, i) => {
                const barPercent = (i / WAVE_BARS.length) * 100;
                const isPassed = barPercent <= playheadPercent;

                return (
                  <div
                    key={i}
                    className="flex-1 flex flex-col items-center justify-center h-full group cursor-pointer"
                    onClick={() => {
                      setCurrentTimeSec((i / WAVE_BARS.length) * 60.0);
                    }}
                  >
                    <motion.div
                      initial={{ scaleY: 0.2 }}
                      animate={{
                        scaleY: isExtracting ? [0.2, 1.0, 0.4] : 1,
                        height: `${Math.max(12, height)}%`,
                      }}
                      transition={{
                        scaleY: {
                          repeat: isExtracting ? Infinity : 0,
                          duration: 0.6,
                          delay: i * 0.02,
                        },
                      }}
                      className={cn(
                        "w-full rounded-full transition-all duration-150",
                        isPassed
                          ? "bg-gradient-to-t from-amber-500 to-amber-400 shadow-xs shadow-amber-500/30"
                          : "bg-slate-300 dark:bg-slate-600/70"
                      )}
                    />
                  </div>
                );
              })}

              {/* 로즈 다이아몬드 재생 헤드 (홈 프리뷰와 100% 동일) */}
              <div
                className="absolute top-0 bottom-0 pointer-events-none transition-all duration-75 z-20 flex flex-col items-center"
                style={{ left: `${playheadPercent}%` }}
              >
                <div className="w-3 h-3 rotate-45 bg-rose-500 shadow-sm border border-white -mt-1.5 shrink-0" />
                <div className="w-[1.5px] h-full bg-rose-500/80 shadow-xs" />
              </div>
            </div>
          </div>
        </div>

        {/* ── 하단 컨트롤 바: 재생/일시정지 + 무재인코딩 텔레메트리 ── */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-amber-200/70 dark:border-slate-700 pt-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold shadow-xs transition-all"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              <span>{isPlaying ? '일시정지' : '미리듣기'}</span>
            </button>

            <button
              onClick={() => {
                setCurrentTimeSec(0);
                setIsPlaying(true);
              }}
              className="p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 text-xs transition-all"
              title="처음으로 되감기"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="text-slate-500">출력 파일:</span>
            <span className="font-bold text-amber-700 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
              sample_concert_4k.{format} ({bitrate})
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
