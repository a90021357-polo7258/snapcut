import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Mic,
  Sparkles,
  FileText,
  Copy,
  Check,
  Download,
  Play,
  Pause,
  Clock,
  RotateCcw,
  CheckCircle2,
  Subtitles,
  Volume2,
  Music2,
  Share2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface AudioTranscribeShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

type SubtitleFormat = 'SRT' | 'VTT' | 'TXT' | 'JSON';

interface TranscriptSegment {
  id: number;
  speaker: string;
  speakerColor: string;
  startTime: string;
  endTime: string;
  startSec: number;
  endSec: number;
  text: string;
}

const SAMPLE_TRANSCRIPTS: TranscriptSegment[] = [
  {
    id: 1,
    speaker: '화자 A (팀장)',
    speakerColor: '#FF4200',
    startTime: '00:00.12',
    endTime: '00:03.45',
    startSec: 0.12,
    endSec: 3.45,
    text: '오늘 회의에서는 웹 기반 미디어 처리 파이프라인 개선 방안에 대해 논의하겠습니다.',
  },
  {
    id: 2,
    speaker: '화자 B (엔지니어)',
    speakerColor: '#3B82F6',
    startTime: '00:03.80',
    endTime: '00:07.15',
    startSec: 3.8,
    endSec: 7.15,
    text: '네, Whisper 음성 인식 엔진으로 회의 녹음을 타임스탬프가 포함된 텍스트로 전사합니다.',
  },
  {
    id: 3,
    speaker: '화자 A (팀장)',
    speakerColor: '#FF4200',
    startTime: '00:07.50',
    endTime: '00:11.20',
    startSec: 7.5,
    endSec: 11.2,
    text: '타임코드가 정렬된 SRT, VTT 자막 파일 추출이 완료되었습니다.',
  },
];

// 48-Bar 정밀 파형 높이 데이터
const WAVE_BARS: number[] = [
  28, 45, 62, 35, 70, 85, 55, 75, 90, 65, 48, 80,
  95, 70, 85, 100, 75, 55, 65, 50, 40, 25, 20, 35,
  55, 75, 90, 70, 95, 100, 85, 95, 90, 80, 95, 100,
  95, 85, 90, 75, 95, 90, 80, 65, 55, 40, 30, 15,
];

/**
 * 🏛️ Audio Transcribe Showcase Stage
 * - 오디오 18종 표준 모델 규격: [소프트 앰버 캔버스 + 48-Bar 정밀 파형 + 로즈 다이아몬드 재생 헤드 + 단 1줄 컴팩트 툴바]
 * - Whisper AI 고정밀 음성 인식 및 0.01초 싱크 카라오케 대화록 시각화
 */
export function AudioTranscribeShowcaseStage({ spec }: AudioTranscribeShowcaseStageProps) {
  const [selectedFormat, setSelectedFormat] = useState<SubtitleFormat>('SRT');
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentPlaySec, setCurrentPlaySec] = useState(4.2);
  const [isCopied, setIsCopied] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const totalDurationSec = 11.2;

  // 실시간 재생 헤드 루프
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentPlaySec((prev) => {
        if (prev >= totalDurationSec) return 0;
        return Number((prev + 0.1).toFixed(1));
      });
    }, 100);
    return () => clearInterval(interval);
  }, [isPlaying]);

  // 활성 세그먼트 계산
  const activeSegmentId = SAMPLE_TRANSCRIPTS.find(
    (s) => currentPlaySec >= s.startSec && currentPlaySec <= s.endSec
  )?.id || 2;

  const handleCopy = () => {
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 1500);
  };

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => setIsExporting(false), 1200);
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    const ms = Math.floor((sec % 1) * 100);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(ms).padStart(2, '0')}`;
  };

  const playheadPercent = Math.min(100, Math.max(0, (currentPlaySec / totalDurationSec) * 100));

  return (
    <div className="p-5 sm:p-7 space-y-6" data-module-id="audio-transcribe-showcase">
      {/* ── 1. 단 1줄의 정갈한 컴팩트 제어 툴바 (쇼케이스 상하 텍스트 중복 0% 헌법) ── */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-amber-500/10 dark:bg-amber-500/20 flex items-center justify-center text-amber-600">
            <Mic className="w-4 h-4" />
          </div>
          <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
            음성 인식 & 자막 전사
          </span>
          <span className="px-2 py-0.5 rounded-md bg-amber-500 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-2xs">
            99.2% ACCURACY WHISPER
          </span>
        </div>

        {/* 자막 출력 포맷 토글 세그먼트 */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
          <span className="text-[11px] font-mono text-slate-400 pl-2">출력 포맷:</span>
          {(['SRT', 'VTT', 'TXT', 'JSON'] as SubtitleFormat[]).map((fmt) => (
            <button
              key={fmt}
              onClick={() => setSelectedFormat(fmt)}
              className={cn(
                'px-2.5 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer',
                selectedFormat === fmt
                  ? 'bg-amber-500 text-white shadow-sm font-bold'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              )}
            >
              {fmt}
            </button>
          ))}
        </div>
      </div>

      {/* ── 2. 슬림 일체형 스마트 바 (단 1줄 직관 제어) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-2xs">
        {/* 원본 오디오 ➔ Whisper 신경망 ➔ 타겟 텍스트 파이프라인 */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap text-xs font-mono">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-300">
            <Volume2 className="w-3.5 h-3.5 text-slate-500" />
            <span>회의_녹음_본문.wav (16kHz)</span>
          </div>

          <span className="text-slate-400 font-bold">➔</span>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-800/60 text-amber-700 dark:text-amber-400 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            <span>Whisper AI 음성 인식 처리</span>
          </div>

          <span className="text-slate-400 font-bold">➔</span>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-400 font-bold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>타임코드 {selectedFormat} 완료</span>
          </div>
        </div>

        {/* 재생/정지 및 복사/다운로드 버튼 */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            <span>{isPlaying ? '일시정지' : '미리듣기'}</span>
          </button>

          <button
            onClick={() => setCurrentPlaySec(0)}
            className="p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 text-xs transition-all cursor-pointer"
            title="처음으로 되감기"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={handleCopy}
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{isCopied ? '복사됨' : '텍스트 복사'}</span>
          </button>

          <button
            onClick={handleExport}
            className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-mono font-bold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isExporting ? '추출 중...' : `${selectedFormat} 다운로드`}</span>
          </button>
        </div>
      </div>

      {/* ── 3. 소프트 앰버 캔버스 메인 뷰포트 (오디오 18종 표준 모델) ── */}
      <div className="relative rounded-3xl border border-amber-200/90 dark:border-amber-900/40 bg-amber-50/50 dark:bg-amber-950/20 p-5 sm:p-6 space-y-5 shadow-sm overflow-hidden">
        {/* 상단 파형 상태 헤더 */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <div className="flex items-center gap-2">
            <Music2 className="w-4 h-4 text-amber-600" />
            <span className="font-bold text-amber-900 dark:text-amber-300">
              WHISPER SERVER STT STREAM · 한국어 음성 전사
            </span>
          </div>
          <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
            <span>타임코드 싱크 오차: <strong className="text-emerald-600 dark:text-emerald-400">±0.01초</strong></span>
            <span>타임라인: <strong className="text-amber-600 dark:text-amber-400">{formatTime(currentPlaySec)}</strong> / {formatTime(totalDurationSec)}</span>
          </div>
        </div>

        {/* 48-Bar 정밀 파형 렌더러 + 로즈 다이아몬드 재생 헤드 */}
        <div className="relative h-20 bg-white/70 dark:bg-slate-900/60 rounded-2xl border border-amber-200/60 dark:border-amber-900/30 p-3 flex items-center justify-between gap-[2px] sm:gap-1 overflow-hidden">
          {WAVE_BARS.map((height, i) => {
            const barPercent = (i / WAVE_BARS.length) * 100;
            const isPassed = barPercent <= playheadPercent;
            const isNear = Math.abs(barPercent - playheadPercent) < 4;

            return (
              <div
                key={i}
                className="flex-1 flex flex-col items-center justify-center h-full cursor-pointer group"
                onClick={() => {
                  setCurrentPlaySec((i / WAVE_BARS.length) * totalDurationSec);
                }}
              >
                <motion.div
                  animate={{
                    height: `${height}%`,
                    scaleY: isNear && isPlaying ? 1.15 : 1,
                  }}
                  transition={{ duration: 0.15 }}
                  className={cn(
                    'w-full rounded-full transition-all duration-150',
                    isPassed
                      ? 'bg-gradient-to-t from-amber-500 to-amber-400 shadow-xs shadow-amber-500/20'
                      : 'bg-slate-300 dark:bg-slate-700/80'
                  )}
                />
              </div>
            );
          })}

          {/* 로즈 다이아몬드 재생 헤드 (오디오 18종 표준) */}
          <div
            className="absolute top-0 bottom-0 pointer-events-none transition-all duration-75 z-20 flex flex-col items-center"
            style={{ left: `${playheadPercent}%` }}
          >
            <div className="w-3 h-3 rotate-45 bg-rose-500 shadow-sm border border-white -mt-1 shrink-0" />
            <div className="w-[1.5px] h-full bg-rose-500/80 shadow-xs" />
          </div>
        </div>

        {/* ── 실시간 자막 발화 대화록 스트립 (일체형 카드) ── */}
        <div className="space-y-2.5">
          {SAMPLE_TRANSCRIPTS.map((seg) => {
            const isActive = activeSegmentId === seg.id;
            return (
              <motion.div
                key={seg.id}
                layout
                className={cn(
                  'p-3.5 rounded-2xl border transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3',
                  isActive
                    ? 'border-amber-500/70 bg-white dark:bg-slate-900 shadow-md ring-2 ring-amber-500/20'
                    : 'border-amber-200/50 dark:border-amber-900/30 bg-white/60 dark:bg-slate-900/50 opacity-80 hover:opacity-100'
                )}
              >
                <div className="flex items-center gap-3">
                  {/* 타임스탬프 뱃지 */}
                  <span className="px-2.5 py-1 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 font-mono text-[11px] font-bold shrink-0 flex items-center gap-1 border border-amber-200/60 dark:border-amber-800/60">
                    <Clock className="w-3 h-3 text-amber-600" />
                    <span>{seg.startTime} ~ {seg.endTime}</span>
                  </span>

                  {/* 화자 뱃지 */}
                  <span
                    className="px-2 py-0.5 rounded-lg text-[10px] font-mono font-bold shrink-0 text-white shadow-2xs"
                    style={{ backgroundColor: seg.speakerColor }}
                  >
                    {seg.speaker}
                  </span>

                  {/* 자막 텍스트 */}
                  <p className={cn(
                    'text-xs transition-colors',
                    isActive ? 'text-slate-900 dark:text-white font-bold' : 'text-slate-600 dark:text-slate-400'
                  )}>
                    {seg.text}
                  </p>
                </div>

                {/* 활성 상태 펄스 뱃지 */}
                {isActive && (
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[9px] font-mono font-bold shrink-0 self-start sm:self-center animate-pulse shadow-xs">
                    TIMECODE ACTIVE
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* ── 하단 텔레메트리 뱃지 바 (소프트 앰버 일체형) ── */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-600 dark:text-slate-400 border-t border-amber-200/70 dark:border-amber-900/50 pt-3">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              신경망: <strong className="text-slate-800 dark:text-white">Whisper Server Engine</strong>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              언어 모델: <strong className="text-slate-800 dark:text-white">한국어/영어 자동 감지</strong>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              포맷: <strong className="text-slate-800 dark:text-white">{selectedFormat} 타임코드 완비</strong>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span className="font-bold text-amber-700 dark:text-amber-400">화자 분리(Diarization) 실시간 태깅</span>
          </div>
        </div>
      </div>
    </div>
  );
}
