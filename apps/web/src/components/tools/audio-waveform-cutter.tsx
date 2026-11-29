import {
  Download,
  FastForward,
  Layers,
  Maximize2,
  Minimize2,
  Music2,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  Scissors,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import React, { useCallback, useEffect, useRef, useState } from "react";
import WaveSurfer from "wavesurfer.js";
import { useTranslation } from "@/contexts/i18n-context";
import { getCustomI18n } from "@/lib/custom-i18n";
import { cn } from "@/lib/utils";
import { useTrimAudioStore } from "@/stores/trim-audio-store";

interface AudioWaveformCutterProps {
  src: string;
  className?: string;
  filename?: string;
}

function formatTime(seconds: number): string {
  if (isNaN(seconds) || seconds < 0) return "00:00.00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  const ms = Math.floor((seconds % 1) * 100);
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}.${ms
    .toString()
    .padStart(2, "0")}`;
}

export function AudioWaveformCutter({ src, className, filename }: AudioWaveformCutterProps) {
  const { t, locale } = useTranslation();
  const wfI18n = getCustomI18n(locale).audioWaveform;
  const {
    startS,
    endS,
    duration,
    isPlaying,
    isReady,
    setStartS,
    setEndS,
    setRange,
    setDuration,
    setIsPlaying,
    setIsReady,
    applyPreset,
  } = useTrimAudioStore();

  const containerRef = useRef<HTMLDivElement>(null);
  const wsRef = useRef<WaveSurfer | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const [currentTime, setCurrentTime] = useState(0);
  const [loopRegion, setLoopRegion] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [activeDrag, setActiveDrag] = useState<"start" | "end" | "window" | null>(null);
  const dragStartPosRef = useRef<{ clientX: number; initialStart: number; initialEnd: number }>({
    clientX: 0,
    initialStart: 0,
    initialEnd: 0,
  });

  // Dark mode detection
  const isDark =
    typeof document !== "undefined" && document.documentElement.classList.contains("dark");
  const waveColor = isDark ? "#475569" : "#CBD5E1";
  const progressColor = "#F59E0B";

  // Initialize WaveSurfer
  useEffect(() => {
    if (!containerRef.current) return;

    setIsReady(false);
    setIsPlaying(false);

    const ws = WaveSurfer.create({
      container: containerRef.current,
      waveColor,
      progressColor,
      cursorColor: "#FF4200",
      cursorWidth: 2,
      barWidth: 3,
      barGap: 2,
      barRadius: 2,
      height: 150,
      normalize: true,
      backend: "WebAudio",
    });

    wsRef.current = ws;

    ws.load(src).catch(() => {});

    ws.on("ready", () => {
      const dur = ws.getDuration();
      setDuration(dur);
      setIsReady(true);
      // Auto default range to first 30s or full
      if (endS === 10 || endS > dur) {
        setRange(0, Math.min(dur, 30));
      }
    });

    ws.on("audioprocess", () => {
      const cur = ws.getCurrentTime();
      setCurrentTime(cur);

      // Stop if reached end of selected region
      const currentEnd = useTrimAudioStore.getState().endS;
      const currentStart = useTrimAudioStore.getState().startS;

      if (cur >= currentEnd) {
        if (loopRegion) {
          ws.seekTo(currentStart / (ws.getDuration() || 1));
          ws.play();
        } else {
          ws.pause();
          setIsPlaying(false);
          ws.seekTo(currentStart / (ws.getDuration() || 1));
        }
      }
    });

    ws.on("seeking", () => {
      setCurrentTime(ws.getCurrentTime());
    });

    ws.on("play", () => setIsPlaying(true));
    ws.on("pause", () => setIsPlaying(false));
    ws.on("finish", () => setIsPlaying(false));

    return () => {
      ws.destroy();
    };
  }, [src, waveColor, progressColor]);

  // Play/Pause region
  const togglePlay = useCallback(() => {
    if (!wsRef.current || !isReady) return;
    const ws = wsRef.current;
    const dur = ws.getDuration() || 1;

    if (isPlaying) {
      ws.pause();
    } else {
      const cur = ws.getCurrentTime();
      if (cur < startS || cur >= endS) {
        ws.seekTo(startS / dur);
      }
      ws.play();
    }
  }, [isPlaying, isReady, startS, endS]);

  // Seek to start
  const seekToStart = useCallback(() => {
    if (!wsRef.current || !isReady) return;
    const ws = wsRef.current;
    const dur = ws.getDuration() || 1;
    ws.seekTo(startS / dur);
    setCurrentTime(startS);
  }, [isReady, startS]);

  // Toggle mute
  const toggleMute = useCallback(() => {
    if (!wsRef.current) return;
    const next = !isMuted;
    wsRef.current.setMuted(next);
    setIsMuted(next);
  }, [isMuted]);

  // Coordinate to seconds calculation
  const getSecondsFromEvent = useCallback(
    (clientX: number): number => {
      if (!timelineRef.current || duration <= 0) return 0;
      const rect = timelineRef.current.getBoundingClientRect();
      const relX = clientX - rect.left;
      const clampedX = Math.max(0, Math.min(rect.width, relX));
      const ratio = clampedX / rect.width;
      return ratio * duration;
    },
    [duration]
  );

  // Drag handlers
  const handleStartDrag = (type: "start" | "end" | "window", clientX: number) => {
    setActiveDrag(type);
    dragStartPosRef.current = {
      clientX,
      initialStart: startS,
      initialEnd: endS,
    };
  };

  useEffect(() => {
    if (!activeDrag) return;

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
      if (!timelineRef.current || duration <= 0) return;
      const rect = timelineRef.current.getBoundingClientRect();

      if (activeDrag === "start") {
        const newSec = getSecondsFromEvent(clientX);
        setStartS(Math.min(newSec, endS - 0.2));
      } else if (activeDrag === "end") {
        const newSec = getSecondsFromEvent(clientX);
        setEndS(Math.max(newSec, startS + 0.2));
      } else if (activeDrag === "window") {
        const deltaPx = clientX - dragStartPosRef.current.clientX;
        const deltaSec = (deltaPx / rect.width) * duration;
        const windowLength = dragStartPosRef.current.initialEnd - dragStartPosRef.current.initialStart;

        let newStart = dragStartPosRef.current.initialStart + deltaSec;
        let newEnd = dragStartPosRef.current.initialEnd + deltaSec;

        if (newStart < 0) {
          newStart = 0;
          newEnd = windowLength;
        } else if (newEnd > duration) {
          newEnd = duration;
          newStart = duration - windowLength;
        }

        setRange(newStart, newEnd);
      }
    };

    const onPointerUp = () => {
      setActiveDrag(null);
    };

    window.addEventListener("mousemove", onPointerMove);
    window.addEventListener("mouseup", onPointerUp);
    window.addEventListener("touchmove", onPointerMove, { passive: false });
    window.addEventListener("touchend", onPointerUp);

    return () => {
      window.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("mouseup", onPointerUp);
      window.removeEventListener("touchmove", onPointerMove);
      window.removeEventListener("touchend", onPointerUp);
    };
  }, [activeDrag, duration, startS, endS, getSecondsFromEvent, setStartS, setEndS, setRange]);

  // Percentages for visual overlay
  const totalDur = duration > 0 ? duration : 1;
  const startPercent = Math.max(0, Math.min(100, (startS / totalDur) * 100));
  const endPercent = Math.max(0, Math.min(100, (endS / totalDur) * 100));
  const windowWidthPercent = Math.max(0, endPercent - startPercent);
  const playheadPercent = Math.max(0, Math.min(100, (currentTime / totalDur) * 100));
  const selectedDuration = Math.max(0, endS - startS);

  return (
    <div
      className={cn(
        "relative w-full rounded-2xl border border-slate-200/90 bg-white shadow-sm overflow-hidden flex flex-col p-4 sm:p-6 space-y-4",
        className
      )}
    >
      {/* ── 01. 단 1줄 컴팩트 툴바 (상하 텍스트 중복 0% 규격) ── */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600">
            <Scissors className="h-4 w-4" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-800">오디오 파형 정밀 트리머</span>
              <span className="rounded-full bg-amber-500/15 border border-amber-500/30 px-2 py-0.5 text-[10px] font-bold text-amber-700 font-mono">
                123APPS GRADE
              </span>
            </div>
            {filename && (
              <p className="text-[11px] text-slate-400 font-mono truncate max-w-[200px] sm:max-w-xs">
                {filename}
              </p>
            )}
          </div>
        </div>

        {/* 퀵 스냅 프리셋 버튼 */}
        <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200/80 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => applyPreset(15)}
            className="px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:text-slate-900 hover:bg-white rounded-lg transition-all"
            title={wfI18n.preset15s}
          >
            15s 쇼츠
          </button>
          <button
            type="button"
            onClick={() => applyPreset(30)}
            className="px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:text-slate-900 hover:bg-white rounded-lg transition-all"
            title={wfI18n.preset30s}
          >
            30s 릴스
          </button>
          <button
            type="button"
            onClick={() => applyPreset(60)}
            className="px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:text-slate-900 hover:bg-white rounded-lg transition-all"
            title={wfI18n.preset60s}
          >
            60s BGM
          </button>
          <button
            type="button"
            onClick={() => applyPreset(0)}
            className="px-2.5 py-1 text-[11px] font-semibold text-amber-700 bg-amber-500/15 rounded-lg transition-all"
            title={wfI18n.presetCustom}
          >
            전체
          </button>
        </div>
      </div>

      {/* ── 02. 시각적 앰버 파형 캔버스 & 인터랙티브 타임라인 드래그 레이어 ── */}
      <div className="relative w-full rounded-2xl bg-gradient-to-b from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/25 p-4 sm:p-5 select-none overflow-hidden min-h-[220px]">
        {/* 시간 눈금자 (Timeline Ruler) */}
        <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 mb-2 px-1">
          <span>00:00.00</span>
          <span>{formatTime(totalDur * 0.25)}</span>
          <span>{formatTime(totalDur * 0.5)}</span>
          <span>{formatTime(totalDur * 0.75)}</span>
          <span>{formatTime(totalDur)}</span>
        </div>

        {/* WaveSurfer 렌더링 컨테이너 */}
        <div ref={containerRef} className="w-full relative z-10" />

        {/* 대화형 타임라인 드래그 오버레이 (Timeline Overlay) */}
        <div
          ref={timelineRef}
          className="absolute inset-x-4 sm:inset-x-5 top-10 bottom-4 z-20 cursor-crosshair"
          onClick={(e) => {
            // Click to jump playhead
            if (activeDrag || !wsRef.current) return;
            const sec = getSecondsFromEvent(e.clientX);
            wsRef.current.seekTo(sec / totalDur);
          }}
        >
          {/* 비활성 좌측 딤드 영역 (Dimmed Left) */}
          <div
            className="absolute top-0 bottom-0 left-0 bg-slate-950/45 backdrop-blur-[1px] transition-opacity duration-150"
            style={{ width: `${startPercent}%` }}
          />

          {/* 비활성 우측 딤드 영역 (Dimmed Right) */}
          <div
            className="absolute top-0 bottom-0 right-0 bg-slate-950/45 backdrop-blur-[1px] transition-opacity duration-150"
            style={{ left: `${endPercent}%` }}
          />

          {/* 활성 선택 윈도우 (Active Selection Window - 드래그 이동 가능) */}
          <div
            className="absolute top-0 bottom-0 border-y-2 border-amber-500/80 bg-amber-500/15 cursor-grab active:cursor-grabbing group"
            style={{
              left: `${startPercent}%`,
              width: `${windowWidthPercent}%`,
            }}
            onMouseDown={(e) => {
              e.stopPropagation();
              handleStartDrag("window", e.clientX);
            }}
            onTouchStart={(e) => {
              e.stopPropagation();
              handleStartDrag("window", e.touches[0].clientX);
            }}
          >
            {/* 윈도우 중앙 드래그 힌트 */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="bg-slate-900/80 text-white text-[10px] font-mono px-2 py-0.5 rounded-full shadow-sm flex items-center gap-1">
                <Layers className="h-3 w-3 text-amber-400" />
                구간 이동 드래그
              </span>
            </div>
          </div>

          {/* 좌측 시작 핸들 (Left Handle) */}
          <div
            className="absolute top-0 bottom-0 z-30 flex items-center justify-center cursor-ew-resize select-none"
            style={{
              left: `calc(${startPercent}% - 12px)`,
              width: "24px",
            }}
            onMouseDown={(e) => {
              e.stopPropagation();
              handleStartDrag("start", e.clientX);
            }}
            onTouchStart={(e) => {
              e.stopPropagation();
              handleStartDrag("start", e.touches[0].clientX);
            }}
          >
            {/* 플로팅 시작 시간 뱃지 */}
            <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-900 text-amber-400 text-[10px] font-mono font-bold px-1.5 py-0.5 rounded shadow whitespace-nowrap pointer-events-none">
              {formatTime(startS)}
            </div>

            {/* 캡슐 핸들 바 */}
            <div className="w-3.5 h-full bg-amber-500 hover:bg-amber-400 border border-white/80 rounded-l-md shadow-md flex flex-col items-center justify-center gap-1 transition-colors">
              <div className="w-0.5 h-4 bg-slate-950/60 rounded-full" />
              <div className="w-0.5 h-4 bg-slate-950/60 rounded-full" />
            </div>
          </div>

          {/* 우측 종료 핸들 (Right Handle) */}
          <div
            className="absolute top-0 bottom-0 z-30 flex items-center justify-center cursor-ew-resize select-none"
            style={{
              left: `calc(${endPercent}% - 12px)`,
              width: "24px",
            }}
            onMouseDown={(e) => {
              e.stopPropagation();
              handleStartDrag("end", e.clientX);
            }}
            onTouchStart={(e) => {
              e.stopPropagation();
              handleStartDrag("end", e.touches[0].clientX);
            }}
          >
            {/* 플로팅 종료 시간 뱃지 */}
            <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-900 text-amber-400 text-[10px] font-mono font-bold px-1.5 py-0.5 rounded shadow whitespace-nowrap pointer-events-none">
              {formatTime(endS)}
            </div>

            {/* 캡슐 핸들 바 */}
            <div className="w-3.5 h-full bg-amber-500 hover:bg-amber-400 border border-white/80 rounded-r-md shadow-md flex flex-col items-center justify-center gap-1 transition-colors">
              <div className="w-0.5 h-4 bg-slate-950/60 rounded-full" />
              <div className="w-0.5 h-4 bg-slate-950/60 rounded-full" />
            </div>
          </div>

          {/* 실시간 재생 헤드 라인 (Playhead Indicator) */}
          <div
            className="absolute top-0 bottom-0 pointer-events-none z-25 transition-all duration-75"
            style={{ left: `${playheadPercent}%` }}
          >
            <div className="w-0.5 h-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.8)]" />
            <div className="w-2.5 h-2.5 -ml-1 bg-rose-500 rotate-45 rounded-sm shadow-sm" />
          </div>
        </div>
      </div>

      {/* ── 03. 하단 실시간 텔레메트리 & 재생 조작 독 ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        {/* 재생 / 시작점 / 루프 버튼 */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            disabled={!isReady}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold shadow-sm transition-transform active:scale-95 disabled:opacity-50"
            title={isPlaying ? wfI18n.pause : wfI18n.playSelection}
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
          </button>

          <button
            type="button"
            onClick={seekToStart}
            disabled={!isReady}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors disabled:opacity-50"
            title="구간 시작점으로 이동"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setLoopRegion(!loopRegion)}
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-xl border transition-colors",
              loopRegion
                ? "border-amber-500/50 bg-amber-500/10 text-amber-700"
                : "border-slate-200 text-slate-500 hover:bg-slate-100"
            )}
            title={wfI18n.loopPlayback}
          >
            <Repeat className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={toggleMute}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100 transition-colors"
            title="음소거 토글"
          >
            {isMuted ? <VolumeX className="h-3.5 w-3.5 text-rose-500" /> : <Volume2 className="h-3.5 w-3.5" />}
          </button>
        </div>

        {/* 구간 시간 정밀 메트릭스 */}
        <div className="flex items-center gap-3 bg-slate-50 border border-slate-200/80 px-3 py-1.5 rounded-xl font-mono text-xs">
          <div>
            <span className="text-[10px] text-slate-400 block font-sans">시작</span>
            <span className="font-semibold text-slate-700">{formatTime(startS)}</span>
          </div>
          <span className="text-slate-300">→</span>
          <div>
            <span className="text-[10px] text-slate-400 block font-sans">종료</span>
            <span className="font-semibold text-slate-700">{formatTime(endS)}</span>
          </div>
          <div className="h-6 w-px bg-slate-200" />
          <div>
            <span className="text-[10px] text-amber-600 font-bold block font-sans">{wfI18n.selectedDuration}</span>
            <span className="font-bold text-amber-700">{formatTime(selectedDuration)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

