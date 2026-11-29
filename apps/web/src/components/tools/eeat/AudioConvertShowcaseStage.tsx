import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  FileAudio,
  Play,
  Pause,
  RotateCcw,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Layers,
  Cpu,
  Zap,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface AudioConvertShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

type AudioFormat = 'mp3' | 'wav' | 'flac' | 'aac' | 'ogg';

interface FormatConfig {
  id: AudioFormat;
  label: string;
  ext: string;
  bitrate: string;
  sampleRate: string;
  channels: string;
  sizeReduction: string;
  targetSize: string;
  codecName: string;
  color: string;
}

const FORMAT_CONFIGS: FormatConfig[] = [
  {
    id: 'mp3',
    label: 'MP3 (320k)',
    ext: 'MP3',
    bitrate: '320 kbps (CBR)',
    sampleRate: '48.0 kHz',
    channels: 'Stereo',
    sizeReduction: '-89%',
    targetSize: '7.1 MB',
    codecName: 'LAME MP3 Hi-Fi',
    color: 'emerald',
  },
  {
    id: 'wav',
    label: 'WAV (24-bit)',
    ext: 'WAV',
    bitrate: '2,304 kbps (PCM)',
    sampleRate: '48.0 kHz',
    channels: 'Stereo',
    sizeReduction: '-12%',
    targetSize: '56.4 MB',
    codecName: 'PCM 24-bit Broadcast',
    color: 'blue',
  },
  {
    id: 'flac',
    label: 'FLAC (무손실)',
    ext: 'FLAC',
    bitrate: '1,411 kbps (Lossless)',
    sampleRate: '96.0 kHz',
    channels: 'Stereo',
    sizeReduction: '-45%',
    targetSize: '35.3 MB',
    codecName: 'FLAC Level 8 Studio',
    color: 'indigo',
  },
  {
    id: 'aac',
    label: 'AAC (256k)',
    ext: 'AAC',
    bitrate: '256 kbps (VBR)',
    sampleRate: '48.0 kHz',
    channels: 'Stereo',
    sizeReduction: '-91%',
    targetSize: '5.8 MB',
    codecName: 'Apple AAC LC',
    color: 'purple',
  },
  {
    id: 'ogg',
    label: 'OGG (Vorbis)',
    ext: 'OGG',
    bitrate: '224 kbps (Q7)',
    sampleRate: '48.0 kHz',
    channels: 'Stereo',
    sizeReduction: '-92%',
    targetSize: '5.1 MB',
    codecName: 'Ogg Vorbis Open',
    color: 'teal',
  },
];

export function AudioConvertShowcaseStage({ spec }: AudioConvertShowcaseStageProps) {
  const [selectedFormat, setSelectedFormat] = useState<AudioFormat>('mp3');
  const [isTranscoding, setIsTranscoding] = useState<boolean>(true);
  const [progressPercent, setProgressPercent] = useState<number>(100);
  const [beamPulse, setBeamPulse] = useState<number>(0);
  const [isAutoLooping, setIsAutoLooping] = useState<boolean>(true);

  const currentConfig = FORMAT_CONFIGS.find((f) => f.id === selectedFormat) || FORMAT_CONFIGS[0];

  // 원본 소스 정보 (FLAC 24-bit 96kHz 고해상도 무손실 음원)
  const sourceFormat = {
    ext: 'FLAC',
    bitrate: '4,608 kbps',
    sampleRate: '96.0 kHz',
    channels: 'Stereo (24-bit)',
    fileSize: '64.2 MB',
  };

  // 실시간 변환 빔 펄스 애니메이션 (WASM 트랜스코딩 시각화)
  useEffect(() => {
    if (!isAutoLooping) return;
    const interval = setInterval(() => {
      setBeamPulse((prev) => (prev + 1) % 4);
    }, 400);
    return () => clearInterval(interval);
  }, [isAutoLooping]);

  // 포맷 전환 시 0% ➔ 100% 트랜스코딩 게이지 재가동
  const handleSelectFormat = (formatId: AudioFormat) => {
    setSelectedFormat(formatId);
    setProgressPercent(15);
    setIsTranscoding(true);

    let current = 15;
    const step = () => {
      current += 17;
      if (current >= 100) {
        setProgressPercent(100);
      } else {
        setProgressPercent(current);
        requestAnimationFrame(step);
      }
    };
    setTimeout(() => {
      requestAnimationFrame(step);
    }, 80);
  };

  return (
    <div className="p-5 sm:p-7 space-y-5 select-none font-sans">
      {/* ── 단 1줄 컴팩트 툴바 (상하 텍스트 중복 0% 헌법) ── */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-500/10 text-[#FF4200]">
            <FileAudio className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
            오디오 코덱 변환 모드
          </span>
          <span className="rounded-full bg-orange-50 dark:bg-orange-950/40 text-[#FF4200] border border-orange-200/60 dark:border-orange-800/60 px-2 py-0.5 text-[10px] font-mono font-bold tracking-wider">
            HI-FI CODEC
          </span>
        </div>

        {/* 5대 타겟 포맷 세그먼트 버튼 */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl">
          {FORMAT_CONFIGS.map((f) => (
            <button
              key={f.id}
              onClick={() => handleSelectFormat(f.id)}
              className={cn(
                'px-2.5 py-1 text-xs font-mono font-bold rounded-lg transition-all cursor-pointer',
                selectedFormat === f.id
                  ? 'bg-white dark:bg-slate-700 text-[#FF4200] shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── 슬림 일체형 스마트 바 (마스터 승인 단일 오렌지 테두리 토큰) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-800 border border-[#FF4200]/40 ring-1 ring-[#FF4200]/25 shadow-[0_2px_12px_rgba(255,66,0,0.12)]">
        {/* 원본 포맷 ➔ 변환 스트림 ➔ 타겟 포맷 뱃지 */}
        <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800/80">
            <Layers className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">원본 소스</span>
            <span className="text-xs font-black font-mono text-indigo-700 dark:text-indigo-400">
              {sourceFormat.ext} ({sourceFormat.fileSize})
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-slate-400 font-mono text-xs font-bold">
            <span>➔</span>
            <span className="px-2 py-0.5 rounded-md bg-orange-50 dark:bg-orange-950/60 text-[#FF4200] border border-orange-200/80 dark:border-orange-800/60 text-[11px] flex items-center gap-1">
              <Cpu className="w-3 h-3" />
              FFMPEG 오디오 변환
            </span>
            <span>➔</span>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/80">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">타겟 변환</span>
            <span className="text-xs font-black font-mono text-emerald-700 dark:text-emerald-400">
              {currentConfig.ext} {currentConfig.targetSize} ({currentConfig.sizeReduction})
            </span>
          </div>
        </div>

        {/* 원터치 변환 프리뷰 토글 버튼 */}
        <button
          onClick={() => setIsAutoLooping(!isAutoLooping)}
          className={cn(
            'px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-xs',
            isAutoLooping
              ? 'bg-[#FF4200] hover:bg-[#E03A00] text-white'
              : 'bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
          )}
        >
          {isAutoLooping ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>실시간 변환 스트림 가동 중 (ON)</span>
            </>
          ) : (
            <>
              <RotateCcw className="w-4 h-4" />
              <span>스트림 일시 정지 (OFF)</span>
            </>
          )}
        </button>
      </div>

      {/* ── 메인 쇼케이스 뷰포트: [HI-FI CODEC] 3-Step 대형 코덱 트랜스코딩 캔버스 ── */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-700 bg-gradient-to-br from-indigo-50/40 via-white to-emerald-50/30 dark:from-slate-800 dark:to-slate-900 shadow-xs p-5 sm:p-8 flex flex-col justify-between min-h-[320px]">
        {/* 상단 룰러 & 코덱 헤더 */}
        <div className="flex items-center justify-between text-xs font-mono text-slate-500 border-b border-slate-200/70 dark:border-slate-700 pb-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-700 dark:text-slate-200">HI-FI AUDIO TRANSCODER</span>
            <span>•</span>
            <span className="text-indigo-600 dark:text-indigo-400 font-bold">{currentConfig.codecName}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">HTTPS 암호화 서버 처리</span>
          </div>
        </div>

        {/* 3-Step 코덱 파이프라인 블록 뷰 (대화면 스케일) */}
        <div className="my-6 grid grid-cols-1 md:grid-cols-7 items-center gap-4">
          {/* 1. 입력 원본 카드 (FLAC Studio Master) */}
          <div className="md:col-span-3 p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-800/90 border border-indigo-200/90 dark:border-indigo-800/80 shadow-xs flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded-md border border-indigo-200/70">
                INPUT SOURCE
              </span>
              <span className="text-[11px] font-mono text-slate-400 font-semibold">24-bit PCM</span>
            </div>

            <div className="flex items-baseline justify-between">
              <div>
                <h4 className="text-2xl sm:text-3xl font-black font-mono text-indigo-900 dark:text-white tracking-wider">
                  {sourceFormat.ext}
                </h4>
                <p className="text-xs font-mono text-indigo-600/90 dark:text-indigo-300 font-semibold mt-0.5">
                  {sourceFormat.sampleRate} · {sourceFormat.channels}
                </p>
              </div>
              <div className="text-right">
                <span className="text-lg font-black font-mono text-slate-800 dark:text-slate-200">
                  {sourceFormat.fileSize}
                </span>
                <p className="text-[11px] font-mono text-slate-400">{sourceFormat.bitrate}</p>
              </div>
            </div>
          </div>

          {/* 2. 중앙 WASM 고속 변환 빔 (애니메이션 펄스) */}
          <div className="md:col-span-1 flex flex-col items-center justify-center gap-1.5 py-2">
            <div className="flex md:flex-col items-center gap-1.5">
              {[0, 1, 2].map((idx) => (
                <span
                  key={idx}
                  className={cn(
                    'w-3 h-3 rounded-full transition-all duration-300',
                    beamPulse === idx
                      ? 'bg-[#FF4200] shadow-[0_0_14px_rgba(255,66,0,0.9)] scale-125'
                      : 'bg-slate-200 dark:bg-slate-700'
                  )}
                />
              ))}
            </div>
            <span className="text-[10px] font-mono font-black text-[#FF4200] tracking-widest uppercase mt-1">
              FFMPEG
            </span>
          </div>

          {/* 3. 출력 변환 타겟 카드 (Target Format) */}
          <div className="md:col-span-3 p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-800/90 border border-emerald-200/90 dark:border-emerald-800/80 shadow-xs flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-md border border-emerald-200/70">
                TRANSCODED OUTPUT
              </span>
              <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded">
                용량 {currentConfig.sizeReduction} 절감
              </span>
            </div>

            <div className="flex items-baseline justify-between">
              <div>
                <h4 className="text-2xl sm:text-3xl font-black font-mono text-emerald-700 dark:text-emerald-400 tracking-wider">
                  {currentConfig.ext}
                </h4>
                <p className="text-xs font-mono text-emerald-600/90 dark:text-emerald-300 font-semibold mt-0.5">
                  {currentConfig.sampleRate} · {currentConfig.channels}
                </p>
              </div>
              <div className="text-right">
                <span className="text-lg font-black font-mono text-emerald-700 dark:text-emerald-400">
                  {currentConfig.targetSize}
                </span>
                <p className="text-[11px] font-mono text-slate-400">{currentConfig.bitrate}</p>
              </div>
            </div>
          </div>
        </div>

        {/* 실시간 비트레이트 트랜스코딩 프로그레스 게이지 */}
        <div className="p-3.5 sm:p-4 rounded-xl bg-white/80 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono font-semibold">
            <div className="flex items-center gap-2">
              <Zap className="w-3.5 h-3.5 text-[#FF4200]" />
              <span className="text-slate-700 dark:text-slate-200">변환 진척도 (HTTPS 암호화 전송)</span>
            </div>
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">
              {progressPercent}% 완료 · HTTPS 처리
            </span>
          </div>

          <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden relative">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 via-orange-500 to-emerald-500 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* 하단 4대 텔레메트리 캡슐 */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-200/70 dark:border-slate-700 text-xs font-mono text-slate-500">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>샘플레이트: {currentConfig.sampleRate}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <span>비트레이트: {currentConfig.bitrate}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-500" />
            <span>채널: {currentConfig.channels}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FF4200]" />
            <span className="text-slate-700 dark:text-slate-300 font-bold">FFMPEG ENGINE</span>
          </div>
        </div>
      </div>
    </div>
  );
}
