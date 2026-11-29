import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Zap,
  CheckCircle2,
  ShieldCheck,
  Music2,
  Clock,
  Sliders,
  Volume2,
  Activity,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface AudioFadeShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

type FadePreset = 'shorts' | 'podcast' | 'djmix' | 'cinematic';
type CurveType = 'logarithmic' | 'linear' | 'exponential';

export function AudioFadeShowcaseStage({ spec }: AudioFadeShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activePreset, setActivePreset] = useState<FadePreset>('podcast');
  const [fadeInSec, setFadeInSec] = useState<number>(3.0);
  const [fadeOutSec, setFadeOutSec] = useState<number>(4.0);
  const [curveType, setCurveType] = useState<CurveType>('logarithmic');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(14.5);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const totalDurationSec = 60.0;

  // 프리셋 선택 핸들러
  const handleSelectPreset = (preset: FadePreset) => {
    setActivePreset(preset);
    if (preset === 'shorts') {
      setFadeInSec(1.5);
      setFadeOutSec(2.0);
      setCurveType('linear');
    } else if (preset === 'podcast') {
      setFadeInSec(3.0);
      setFadeOutSec(4.0);
      setCurveType('logarithmic');
    } else if (preset === 'djmix') {
      setFadeInSec(5.0);
      setFadeOutSec(6.0);
      setCurveType('exponential');
    } else if (preset === 'cinematic') {
      setFadeInSec(4.5);
      setFadeOutSec(5.5);
      setCurveType('logarithmic');
    }
  };

  // 화면 진입 시 1회 자동 스윕
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    handleSelectPreset('shorts');
    const timer = setTimeout(() => {
      handleSelectPreset('podcast');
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

  // 실시간 재생 헤드 루프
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
        if (next >= totalDurationSec) return 0.0;
        return next;
      });

      animFrameRef.current = requestAnimationFrame(updatePlayhead);
    };

    animFrameRef.current = requestAnimationFrame(updatePlayhead);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying]);

  // 시간 포맷
  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    const ms = Math.floor((sec % 1) * 100);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(ms).padStart(2, '0')}`;
  };

  const playheadPercent = (currentTimeSec / totalDurationSec) * 100;

  // SVG 베지어 곡선 좌표 연산 (가로폭 1000, 높이 240)
  // 페이드인 비율: fadeInSec / 60, 페이드아웃 비율: fadeOutSec / 60
  const inWidth = Math.max(80, Math.min(300, (fadeInSec / 10.0) * 280));
  const outWidth = Math.max(80, Math.min(300, (fadeOutSec / 10.0) * 280));
  const peakY = 40;
  const bottomY = 200;

  // S-Curve 패스 생성
  const curvePath = `M 0 ${bottomY} C ${inWidth * 0.4} ${bottomY}, ${inWidth * 0.6} ${peakY}, ${inWidth} ${peakY} L ${1000 - outWidth} ${peakY} C ${1000 - outWidth * 0.4} ${peakY}, ${1000 - outWidth * 0.6} ${bottomY}, 1000 ${bottomY}`;
  const fillPath = `${curvePath} L 1000 ${bottomY} L 0 ${bottomY} Z`;

  // 현재 재생 위치에서의 게인 레벨(0.0 ~ 1.0) 및 Y 좌표 연산
  let currentGain = 1.0;
  if (currentTimeSec < fadeInSec) {
    const t = currentTimeSec / Math.max(0.1, fadeInSec);
    currentGain = curveType === 'exponential' ? Math.pow(t, 2) : Math.sqrt(t);
  } else if (currentTimeSec > totalDurationSec - fadeOutSec) {
    const t = (totalDurationSec - currentTimeSec) / Math.max(0.1, fadeOutSec);
    currentGain = curveType === 'exponential' ? Math.pow(t, 2) : Math.sqrt(t);
  }
  const currentY = bottomY - currentGain * (bottomY - peakY);
  const currentX = (playheadPercent / 100) * 1000;

  return (
    <div ref={containerRef} className="p-5 sm:p-7 space-y-6" data-module-id="audio-fade-showcase">
      {/* ── 단 1줄의 컴팩트 제어 툴바 (상하 텍스트 중복 0% 헌법) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/10 text-sky-600">
            <TrendingUp className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-700 dark:text-slate-200">페이드 트랜지션 모드</span>
          <span className="rounded-full bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300 px-2 py-0.5 text-[10px] font-semibold border border-sky-200 dark:border-sky-800">
            SMOOTH ENVELOPE
          </span>
        </div>

        {/* 프리셋 선택 탭 */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60">
          {(
            [
              { id: 'shorts', label: '쇼츠 (1.5s/2.0s)' },
              { id: 'podcast', label: '팟캐스트 (3.0s/4.0s)' },
              { id: 'djmix', label: 'DJ 믹스 (5.0s/6.0s)' },
              { id: 'cinematic', label: '시네마틱 (4.5s/5.5s)' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              onClick={() => handleSelectPreset(item.id)}
              className={cn(
                "px-2.5 py-1 rounded-lg text-xs font-medium transition-all",
                activePreset === item.id
                  ? "bg-white dark:bg-slate-700 text-sky-600 dark:text-sky-400 font-bold shadow-xs border border-sky-500/20"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── 슬림 일체형 페이드 컨트롤 바 (단 1줄 직관 제어) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-2xs">
        {/* 페이드 인 컨트롤 */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
            <TrendingUp className="w-4 h-4 text-sky-500" />
            <span>시작 페이드인</span>
          </div>
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-700/80 p-1 rounded-xl">
            <button
              onClick={() => setFadeInSec(Math.max(0.5, fadeInSec - 0.5))}
              className="w-6 h-6 rounded-lg bg-white dark:bg-slate-600 flex items-center justify-center text-xs font-bold text-slate-700 dark:text-slate-200 shadow-xs hover:bg-slate-50 transition-colors cursor-pointer"
              title="0.5초 감소"
            >
              -
            </button>
            <span className="font-black font-mono text-xs px-2 min-w-[48px] text-center text-sky-600 dark:text-sky-400">
              {fadeInSec.toFixed(1)}초
            </span>
            <button
              onClick={() => setFadeInSec(Math.min(10.0, fadeInSec + 0.5))}
              className="w-6 h-6 rounded-lg bg-white dark:bg-slate-600 flex items-center justify-center text-xs font-bold text-slate-700 dark:text-slate-200 shadow-xs hover:bg-slate-50 transition-colors cursor-pointer"
              title="0.5초 증가"
            >
              +
            </button>
          </div>
        </div>

        {/* 세로 구분선 */}
        <div className="hidden sm:block h-6 w-px bg-slate-200 dark:bg-slate-700" />

        {/* 페이드 아웃 컨트롤 */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
            <TrendingUp className="w-4 h-4 text-rose-500 rotate-180" />
            <span>종료 페이드아웃</span>
          </div>
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-700/80 p-1 rounded-xl">
            <button
              onClick={() => setFadeOutSec(Math.max(0.5, fadeOutSec - 0.5))}
              className="w-6 h-6 rounded-lg bg-white dark:bg-slate-600 flex items-center justify-center text-xs font-bold text-slate-700 dark:text-slate-200 shadow-xs hover:bg-slate-50 transition-colors cursor-pointer"
              title="0.5초 감소"
            >
              -
            </button>
            <span className="font-black font-mono text-xs px-2 min-w-[48px] text-center text-rose-600 dark:text-rose-400">
              {fadeOutSec.toFixed(1)}초
            </span>
            <button
              onClick={() => setFadeOutSec(Math.min(10.0, fadeOutSec + 0.5))}
              className="w-6 h-6 rounded-lg bg-white dark:bg-slate-600 flex items-center justify-center text-xs font-bold text-slate-700 dark:text-slate-200 shadow-xs hover:bg-slate-50 transition-colors cursor-pointer"
              title="0.5초 증가"
            >
              +
            </button>
          </div>
        </div>

        {/* 세로 구분선 */}
        <div className="hidden sm:block h-6 w-px bg-slate-200 dark:bg-slate-700" />

        {/* 커브 형태 세그먼트 */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">엔벨로프 커브</span>
          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-700/80">
            {(
              [
                { id: 'logarithmic', label: '자연로그' },
                { id: 'linear', label: '선형' },
                { id: 'exponential', label: '지수' },
              ] as const
            ).map((c) => (
              <button
                key={c.id}
                onClick={() => setCurveType(c.id)}
                className={cn(
                  "px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer",
                  curveType === c.id
                    ? "bg-sky-500 text-white font-bold shadow-xs"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900"
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── 메인 쇼케이스 뷰포트: 홈 화면의 [CURVE ENVELOPE] 대형 S-Curve 베지어 곡선 스테이지 ── */}
      <div className="relative rounded-2xl overflow-hidden border border-sky-200/80 dark:border-slate-700 bg-gradient-to-br from-sky-50/50 via-white to-sky-50/20 dark:from-slate-800 dark:to-slate-900 shadow-xs p-5 sm:p-7 flex flex-col justify-between min-h-[340px] select-none">
        {/* 상단 룰러 & 엔벨로프 상태 뱃지 */}
        <div className="flex items-center justify-between text-xs font-mono text-sky-800/80 dark:text-sky-300 border-b border-sky-200/70 dark:border-slate-700 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="font-bold">FADE-IN · {fadeInSec.toFixed(1)}s</span>
            <span className="text-sky-500/60">•</span>
            <span className="text-[11px] text-sky-700/70 dark:text-sky-400 font-bold">
              BEZIER ENVELOPE CURVE ({curveType.toUpperCase()})
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-sky-50 text-sky-800 font-bold border border-sky-300 shadow-2xs text-[10px]">
              FADE-OUT · {fadeOutSec.toFixed(1)}s
            </span>
            <span className="font-bold">01:00.00</span>
          </div>
        </div>

        {/* ── 중앙 인터랙티브 S-Curve 베지어 곡선 SVG (파형 배제! 고유 그래픽 장착) ── */}
        <div className="relative my-4 w-full h-48 sm:h-56">
          {/* 가이드라인: 100% 지속음(Sustain) 레벨 */}
          <div className="absolute top-[38px] left-0 right-0 border-b border-dashed border-sky-300/80 dark:border-sky-500/40 z-10 flex justify-between text-[10px] font-mono text-sky-700/70 dark:text-sky-400 px-3 pointer-events-none">
            <span>SUSTAIN LEVEL (100% 0 dB)</span>
            <span>GAIN: {(currentGain * 100).toFixed(0)}%</span>
          </div>

          <svg viewBox="0 0 1000 240" preserveAspectRatio="none" className="w-full h-full overflow-visible">
            <defs>
              <linearGradient id="fadeLargeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0284c7" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#0284c7" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* 그라데이션 필 영역 */}
            <path d={fillPath} fill="url(#fadeLargeGradient)" />

            {/* 메인 S-Curve 곡선 라인 */}
            <path
              d={curvePath}
              fill="none"
              stroke="#0284c7"
              strokeWidth="4"
              strokeLinecap="round"
              className="filter drop-shadow-[0_4px_10px_rgba(2,132,199,0.35)]"
            />

            {/* 중요 제어 노드 4개: 시작(0, 200), 피크 진입(inWidth, 40), 피크 이탈(1000-outWidth, 40), 종료(1000, 200) */}
            <circle cx="0" cy={bottomY} r="6" fill="#0369a1" />
            <circle cx={inWidth} cy={peakY} r="7" fill="#0284c7" className="animate-pulse" />
            <circle cx={1000 - outWidth} cy={peakY} r="7" fill="#0284c7" className="animate-pulse" />
            <circle cx="1000" cy={bottomY} r="6" fill="#0369a1" />

            {/* 실시간 재생 헤드 트래커 노드 (곡선 궤적을 실시간으로 추적) */}
            <circle
              cx={currentX}
              cy={currentY}
              r="8"
              fill="#ec4899"
              className="filter drop-shadow-[0_0_8px_#ec4899]"
            />
            <line
              x1={currentX}
              y1={currentY}
              x2={currentX}
              y2={bottomY}
              stroke="#ec4899"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
          </svg>

          {/* 하단 제로 기준선 */}
          <div className="absolute bottom-2 left-0 right-0 border-t border-dashed border-sky-200/80 dark:border-slate-700 z-10 flex justify-between text-[10px] font-mono text-sky-700/50 dark:text-slate-500 px-3 pointer-events-none">
            <span>SILENCE (-inf dB)</span>
            <span>SMOOTH ZERO-CROSSING</span>
            <span>SILENCE (-inf dB)</span>
          </div>
        </div>

        {/* ── 하단 컨트롤 바: 재생/일시정지 + 엔벨로프 상태 ── */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-sky-200/70 dark:border-slate-700 pt-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-xs transition-all"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              <span>{isPlaying ? '일시정지' : '미리듣기'}</span>
            </button>
            <button
              onClick={() => setCurrentTimeSec(0)}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-800 dark:hover:text-white transition-all"
              title="처음으로 되감기"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300 ml-1">
              {formatTime(currentTimeSec)} / 01:00.00
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono text-slate-500 dark:text-slate-400">
            <span className="text-sky-700 dark:text-sky-400 font-bold">S-Curve In ({fadeInSec}s)</span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span className="text-slate-400">Smooth Zero-Crossing</span>
            <span className="text-slate-300 dark:text-slate-600">•</span>
            <span className="text-sky-700 dark:text-sky-400 font-bold">Exp Out ({fadeOutSec}s)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
