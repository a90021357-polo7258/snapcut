import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Layers,
  Play,
  Pause,
  Sliders,
  Volume2,
  VolumeX,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Download,
  CheckCircle2,
  Sparkles,
  Music,
  Share2,
  FileAudio,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface AudioMergeShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

interface AudioTrackItem {
  id: string;
  name: string;
  artist: string;
  durationSec: number;
  durationLabel: string;
  format: string;
  bitrate: string;
  sampleRate: string;
  color: string;
  volume: number; // 0 ~ 100
  isMuted: boolean;
  bars: number[]; // 24 bars
}

const INITIAL_TRACKS: AudioTrackItem[] = [
  {
    id: 'trk-1',
    name: '01_Acoustic_Intro.wav',
    artist: 'Antigravity Studio',
    durationSec: 75,
    durationLabel: '01:15',
    format: 'WAV 24bit',
    bitrate: '1411 kbps',
    sampleRate: '48 kHz',
    color: '#FF6B00',
    volume: 100,
    isMuted: false,
    bars: [25, 40, 55, 30, 45, 65, 80, 50, 70, 85, 60, 45, 75, 90, 65, 80, 95, 70, 50, 60, 45, 35, 20, 15],
  },
  {
    id: 'trk-2',
    name: '02_Main_Chorus_Vocal.mp3',
    artist: 'Featuring Neo Chorus',
    durationSec: 105,
    durationLabel: '01:45',
    format: 'MP3 Hi-Res',
    bitrate: '320 kbps',
    sampleRate: '48 kHz',
    color: '#3B82F6',
    volume: 95,
    isMuted: false,
    bars: [30, 50, 70, 85, 65, 90, 100, 80, 95, 85, 75, 90, 100, 95, 80, 85, 70, 90, 85, 75, 60, 50, 35, 25],
  },
  {
    id: 'trk-3',
    name: '03_Ambient_Outro.flac',
    artist: 'Soundscape Lab',
    durationSec: 78,
    durationLabel: '01:18',
    format: 'FLAC Lossless',
    bitrate: '960 kbps',
    sampleRate: '48 kHz',
    color: '#10B981',
    volume: 90,
    isMuted: false,
    bars: [45, 60, 50, 65, 55, 70, 60, 50, 45, 55, 40, 35, 45, 30, 25, 35, 20, 18, 15, 12, 10, 8, 6, 4],
  },
];

export function AudioMergeShowcaseStage({ spec }: AudioMergeShowcaseStageProps) {
  const [tracks, setTracks] = useState<AudioTrackItem[]>(INITIAL_TRACKS);
  const [crossfadeSec, setCrossfadeSec] = useState<number>(1.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playProgress, setPlayProgress] = useState<number>(0.28); // 0 ~ 1
  const [outputFormat, setOutputFormat] = useState<'MP3' | 'WAV' | 'FLAC' | 'AAC'>('MP3');
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportSuccess, setExportSuccess] = useState<boolean>(false);

  // 총 시간 계산 (단, 트랙 간 크로스페이드 시간 차감)
  const totalRawSec = tracks.reduce((sum, t) => sum + t.durationSec, 0);
  const totalOverlapSec = tracks.length > 1 ? (tracks.length - 1) * crossfadeSec : 0;
  const mergedTotalSec = Math.max(10, totalRawSec - totalOverlapSec);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    const ms = Math.floor((seconds % 1) * 100);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
  };

  const currentPlaySec = playProgress * mergedTotalSec;

  // 재생 애니메이션
  useEffect(() => {
    let animId: number;
    if (isPlaying) {
      const step = () => {
        setPlayProgress((prev) => {
          if (prev >= 1) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 0.0015;
        });
        animId = requestAnimationFrame(step);
      };
      animId = requestAnimationFrame(step);
    }
    return () => cancelAnimationFrame(animId);
  }, [isPlaying]);

  const handleTrackMove = (index: number, direction: 'up' | 'down') => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= tracks.length) return;
    const newTracks = [...tracks];
    const temp = newTracks[index];
    newTracks[index] = newTracks[newIndex];
    newTracks[newIndex] = temp;
    setTracks(newTracks);
  };

  const handleRemoveTrack = (id: string) => {
    if (tracks.length <= 1) return;
    setTracks(tracks.filter((t) => t.id !== id));
  };

  const handleAddTrack = () => {
    const newId = `trk-${Date.now()}`;
    const newTrack: AudioTrackItem = {
      id: newId,
      name: `0${tracks.length + 1}_Bonus_Sample.mp3`,
      artist: 'Studio Sample Pack',
      durationSec: 45,
      durationLabel: '00:45',
      format: 'MP3 320k',
      bitrate: '320 kbps',
      sampleRate: '48 kHz',
      color: '#8B5CF6',
      volume: 100,
      isMuted: false,
      bars: [30, 45, 60, 75, 80, 70, 60, 50, 65, 75, 85, 70, 60, 50, 40, 30, 20, 15, 10, 8, 6, 5, 4, 2],
    };
    setTracks([...tracks, newTrack]);
  };

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 3000);
    }, 1200);
  };

  return (
    <div className="w-full bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xl overflow-hidden p-5 sm:p-7 space-y-6">
      {/* 1. 단 1줄 컴팩트 툴바 (오렌지 테두리 스마트 바 규격) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-orange-50/50 dark:bg-orange-950/20 border border-[#FF4200]/40 ring-1 ring-[#FF4200]/25 shadow-[0_2px_12px_rgba(255,66,0,0.12)]">
        {/* 좌측: 아이콘 + 도구 뱃지 + 트랙 카운트 */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#FF4200] text-white flex items-center justify-center shadow-sm">
            <Layers className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-black tracking-wider text-slate-800 dark:text-slate-100 uppercase font-mono">
              MERGE AUDIO
            </span>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#FF4200]/15 text-[#FF4200] border border-[#FF4200]/30 font-mono">
              {tracks.length}개 트랙 순차 병합
            </span>
          </div>
        </div>

        {/* 중앙: 크로스페이드 슬라이더 */}
        <div className="flex items-center gap-2.5 bg-white dark:bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700">
          <Sliders className="w-3.5 h-3.5 text-orange-500" />
          <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300">크로스페이드</span>
          <input
            type="range"
            min="0"
            max="4.0"
            step="0.5"
            value={crossfadeSec}
            onChange={(e) => setCrossfadeSec(parseFloat(e.target.value))}
            className="w-20 sm:w-24 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#FF4200]"
          />
          <span className="text-[11px] font-mono font-bold text-[#FF4200] w-9 text-right">
            {crossfadeSec.toFixed(1)}s
          </span>
        </div>

        {/* 우측: 포맷 선택 + 재생 버튼 + 병합 내보내기 */}
        <div className="flex items-center gap-2">
          {/* 포맷 알약 */}
          <div className="flex items-center bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-0.5">
            {(['MP3', 'WAV', 'FLAC'] as const).map((fmt) => (
              <button
                key={fmt}
                onClick={() => setOutputFormat(fmt)}
                className={cn(
                  'px-2 py-1 text-[11px] font-mono font-bold rounded transition-all',
                  outputFormat === fmt
                    ? 'bg-[#FF4200] text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                )}
              >
                {fmt}
              </button>
            ))}
          </div>

          {/* 재생/정지 버튼 */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 hover:bg-slate-800 transition-all shadow-sm"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            <span>{isPlaying ? '일시정지' : '미리듣기'}</span>
          </button>

          {/* 병합 내보내기 버튼 */}
          <button
            onClick={handleExport}
            disabled={isExporting}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-[#FF4200] text-white hover:bg-[#E03A00] transition-all shadow-sm disabled:opacity-60"
          >
            {isExporting ? (
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
            ) : exportSuccess ? (
              <CheckCircle2 className="w-3.5 h-3.5" />
            ) : (
              <Download className="w-3.5 h-3.5" />
            )}
            <span>{isExporting ? '오디오 병합 중...' : exportSuccess ? '저장 완료!' : '병합 파일 저장'}</span>
          </button>
        </div>
      </div>

      {/* 2. 메인 시각화: 다중 트랙 연결 타임라인 및 크로스페이드 캔버스 */}
      <div className="relative bg-gradient-to-b from-amber-50/40 via-orange-50/20 to-white dark:from-slate-950 dark:via-slate-900/60 dark:to-slate-900 rounded-xl border border-amber-200/70 dark:border-slate-800 p-5 space-y-4 overflow-hidden">
        {/* 상단 룰러 및 시간 인디케이터 */}
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400 border-b border-amber-200/40 dark:border-slate-800 pb-2">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-800 dark:text-slate-200">MASTER TIMELINE</span>
            <span className="text-[#FF4200] font-bold">[{formatTime(currentPlaySec)}]</span>
          </div>
          <div className="flex items-center gap-4">
            <span>크로스페이드 {crossfadeSec}s 적용됨</span>
            <span className="font-bold text-slate-800 dark:text-slate-200">총 길이: {formatTime(mergedTotalSec)}</span>
          </div>
        </div>

        {/* 인터랙티브 다중 트랙 연결 캔버스 */}
        <div className="relative h-44 rounded-lg bg-white/80 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800/80 overflow-hidden flex items-center p-3 select-none">
          {/* 눈금선 배경 그리드 */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px)] bg-[size:50px_100%]" />

          {/* 트랙 세그먼트 순차 배열 */}
          <div className="relative w-full h-full flex items-center z-10">
            {tracks.map((track, idx) => {
              // 각 트랙의 상대적 너비 비율 (%)
              const widthPct = (track.durationSec / totalRawSec) * 100;
              const hasCrossfade = idx < tracks.length - 1 && crossfadeSec > 0;

              return (
                <div
                  key={track.id}
                  style={{ width: `${widthPct}%` }}
                  className="relative h-full flex flex-col justify-between py-2 px-1 group transition-all"
                >
                  {/* 트랙 헤더 라벨 */}
                  <div className="flex items-center justify-between text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60">
                    <span className="truncate max-w-[120px] font-bold text-slate-700 dark:text-slate-200">
                      {track.name}
                    </span>
                    <span className="text-slate-400 font-bold">{track.durationLabel}</span>
                  </div>

                  {/* 24-Bar 오디오 파형 */}
                  <div className="flex items-center justify-center gap-[2px] sm:gap-1 h-20 px-1">
                    {track.bars.map((barH, bIdx) => {
                      // 크로스페이드 페이드인/아웃 시각적 투명도
                      let opacity = 1;
                      if (crossfadeSec > 0) {
                        if (idx > 0 && bIdx < 4) opacity = 0.3 + (bIdx / 4) * 0.7; // Fade-In
                        if (idx < tracks.length - 1 && bIdx > 19) opacity = 0.3 + ((23 - bIdx) / 4) * 0.7; // Fade-Out
                      }

                      return (
                        <div
                          key={bIdx}
                          style={{
                            height: `${(barH * track.volume) / 100}%`,
                            backgroundColor: track.isMuted ? '#94A3B8' : track.color,
                            opacity,
                          }}
                          className="flex-1 max-w-[5px] rounded-full transition-all duration-150"
                        />
                      );
                    })}
                  </div>

                  {/* 트랙 메타 뱃지 */}
                  <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 px-1">
                    <span>{track.format}</span>
                    <span>{track.bitrate}</span>
                  </div>

                  {/* 크로스페이드 오버랩 접합부 표시 (X자 인디케이터) */}
                  {hasCrossfade && (
                    <div className="absolute -right-3 top-0 bottom-0 w-6 z-20 flex flex-col items-center justify-center pointer-events-none">
                      <div className="w-5 h-5 rounded-full bg-orange-500 text-white flex items-center justify-center text-[9px] font-black shadow-md border-2 border-white dark:border-slate-900">
                        ✕
                      </div>
                      <span className="text-[8px] font-mono font-bold text-[#FF4200] mt-1 bg-white/90 dark:bg-slate-900/90 px-1 rounded shadow-xs">
                        {crossfadeSec}s
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* 마스터 스위핑 재생 헤드 */}
          <div
            style={{ left: `${playProgress * 100}%` }}
            className="absolute top-0 bottom-0 w-[2px] bg-rose-500 z-30 pointer-events-none transition-none shadow-[0_0_8px_rgba(244,63,94,0.8)]"
          >
            <div className="w-3.5 h-3.5 -ml-[6px] -mt-0.5 bg-rose-500 rotate-45 rounded-[2px] shadow-sm flex items-center justify-center">
              <div className="w-1 h-1 bg-white rounded-full" />
            </div>
            <div className="absolute bottom-1 -ml-4 px-1 py-0.5 rounded bg-rose-600 text-[9px] font-mono text-white font-bold whitespace-nowrap shadow-xs">
              {formatTime(currentPlaySec)}
            </div>
          </div>
        </div>

        {/* 캔버스 하단 클릭 인터랙션 안내 */}
        <div className="flex flex-wrap items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
            FFmpeg 스트림 병합 지원 (HTTPS 암호화 전송 · 약 1시간 후 순차 자동 삭제)
          </span>
          <span className="font-mono text-slate-400">오버랩 손실 방지 스마트 트랙 타임라인</span>
        </div>
      </div>

      {/* 3. 하단 트랙 시퀀서 리스트 (순서 조정 및 개별 볼륨/음소거) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider font-mono">
              병합 트랙 시퀀스 목록 ({tracks.length})
            </h4>
            <span className="text-[11px] text-slate-400">순서를 위/아래로 이동하여 재생 순서를 재정렬할 수 있습니다.</span>
          </div>
          <button
            onClick={handleAddTrack}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>트랙 추가</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          {tracks.map((track, index) => (
            <div
              key={track.id}
              className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all"
            >
              {/* 좌측: 순서 번호 + 컬러 바 + 트랙 메타 */}
              <div className="flex items-center gap-3">
                <span className="w-6 text-center font-mono font-bold text-xs text-slate-400">
                  #{index + 1}
                </span>
                <div
                  style={{ backgroundColor: track.color }}
                  className="w-1.5 h-9 rounded-full"
                />
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {track.name}
                  </span>
                  <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
                    <span>{track.artist}</span>
                    <span>•</span>
                    <span className="text-slate-600 dark:text-slate-300 font-bold">{track.durationLabel}</span>
                    <span>•</span>
                    <span>{track.format}</span>
                    <span>•</span>
                    <span>{track.sampleRate}</span>
                  </div>
                </div>
              </div>

              {/* 중앙: 볼륨 슬라이더 및 음소거 */}
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => {
                    const newTracks = [...tracks];
                    newTracks[index].isMuted = !newTracks[index].isMuted;
                    setTracks(newTracks);
                  }}
                  className={cn(
                    'p-1.5 rounded-lg transition-all',
                    track.isMuted
                      ? 'bg-rose-100 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400'
                      : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                  )}
                  title={track.isMuted ? '음소거 해제' : '음소거'}
                >
                  {track.isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <div className="flex items-center gap-1.5">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={track.isMuted ? 0 : track.volume}
                    onChange={(e) => {
                      const newTracks = [...tracks];
                      newTracks[index].volume = parseInt(e.target.value);
                      if (newTracks[index].isMuted) newTracks[index].isMuted = false;
                      setTracks(newTracks);
                    }}
                    className="w-16 sm:w-20 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#FF4200]"
                  />
                  <span className="text-[10px] font-mono text-slate-500 w-7">
                    {track.isMuted ? '0%' : `${track.volume}%`}
                  </span>
                </div>
              </div>

              {/* 우측: 순서 위/아래 이동 및 삭제 버튼 */}
              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleTrackMove(index, 'up')}
                  disabled={index === 0}
                  className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 disabled:opacity-30 disabled:hover:bg-transparent"
                  title="위로 이동"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleTrackMove(index, 'down')}
                  disabled={index === tracks.length - 1}
                  className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 disabled:opacity-30 disabled:hover:bg-transparent"
                  title="아래로 이동"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleRemoveTrack(track.id)}
                  disabled={tracks.length <= 1}
                  className="p-1.5 rounded-lg hover:bg-rose-100 dark:hover:bg-rose-950/40 text-slate-400 hover:text-rose-600 disabled:opacity-30 disabled:hover:bg-transparent"
                  title="트랙 제거"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. 하단 텔레메트리 스마트 바 (단일 오렌지 테두리 토큰) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-[#FF4200]/30 text-xs text-slate-600 dark:text-slate-300">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#FF4200]" />
          <span>
            출력 설정: <strong>{outputFormat} 스테레오 48kHz</strong> (무재인코딩 스트림 패스스루)
          </span>
        </div>
        <div className="flex items-center gap-4 text-[11px] font-mono text-slate-500">
          <span>병합 파일 예상 크기: <strong>23.4 MB</strong></span>
          <span>메모리 보안: <strong>브라우저 우선</strong></span>
        </div>
      </div>
    </div>
  );
}
