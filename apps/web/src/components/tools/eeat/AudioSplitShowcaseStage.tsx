import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Scissors,
  Play,
  Pause,
  Plus,
  Trash2,
  Download,
  CheckCircle2,
  Sparkles,
  Volume2,
  FileAudio,
  Clock,
  Archive,
  Layers,
  Wand2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface AudioSplitShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

interface SplitMarker {
  id: string;
  sec: number; // 분할 지점 (초 단위)
  label: string;
  color: string;
}

interface ChapterSegment {
  id: string;
  title: string;
  startSec: number;
  endSec: number;
  durationSec: number;
  sizeLabel: string;
  color: string;
}

// 12분 40초 (760초) 기준 파형 데이터 48개 바
const MASTER_BARS: number[] = [
  25, 40, 55, 30, 65, 80, 50, 70, 85, 60, 45, 75,
  90, 65, 80, 95, 70, 50, 60, 45, 35, 20, 15, 30,
  50, 70, 85, 65, 90, 100, 80, 95, 85, 75, 90, 100,
  95, 80, 85, 70, 90, 85, 75, 60, 50, 35, 25, 10,
];

export function AudioSplitShowcaseStage({ spec }: AudioSplitShowcaseStageProps) {
  const totalAudioSec = 760; // 12분 40초

  // 3개의 분할 마커 (➔ 4개 챕터 생성)
  const [markers, setMarkers] = useState<SplitMarker[]>([
    { id: 'm-1', sec: 165, label: '02:45.00', color: '#FF4200' },
    { id: 'm-2', sec: 372, label: '06:12.00', color: '#3B82F6' },
    { id: 'm-3', sec: 570, label: '09:30.00', color: '#10B981' },
  ]);

  const [splitMode, setSplitMode] = useState<'manual' | 'silence' | 'equal'>('manual');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playProgress, setPlayProgress] = useState<number>(0.15); // 0 ~ 1
  const [activePreviewChapter, setActivePreviewChapter] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportSuccess, setExportSuccess] = useState<boolean>(false);

  const formatSecToTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const currentPlaySec = playProgress * totalAudioSec;

  // 마커 위치 기준 챕터 세그먼트 자동 도출
  const sortedMarkers = [...markers].sort((a, b) => a.sec - b.sec);
  const chapters: ChapterSegment[] = [];

  let prevSec = 0;
  sortedMarkers.forEach((m, idx) => {
    const dur = m.sec - prevSec;
    const mbSize = ((dur / 60) * 2.3).toFixed(1);
    const defaultTitles = [
      'Chapter 01: 인트로 및 게스트 소개',
      'Chapter 02: 웹 어셈블리 미디어 엔진 아키텍처',
      'Chapter 03: 웹 미디어 워크플로 설계 및 활용 사례',
    ];
    chapters.push({
      id: `chap-${idx + 1}`,
      title: defaultTitles[idx] || `Chapter 0${idx + 1}: 섹션 세그먼트`,
      startSec: prevSec,
      endSec: m.sec,
      durationSec: dur,
      sizeLabel: `${mbSize} MB`,
      color: m.color,
    });
    prevSec = m.sec;
  });

  // 마지막 챕터
  if (prevSec < totalAudioSec) {
    const dur = totalAudioSec - prevSec;
    const mbSize = ((dur / 60) * 2.3).toFixed(1);
    chapters.push({
      id: `chap-${chapters.length + 1}`,
      title: 'Chapter 04: Q&A 세션 및 클로징 발언',
      startSec: prevSec,
      endSec: totalAudioSec,
      durationSec: dur,
      sizeLabel: `${mbSize} MB`,
      color: '#8B5CF6',
    });
  }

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
          return prev + 0.001;
        });
        animId = requestAnimationFrame(step);
      };
      animId = requestAnimationFrame(step);
    }
    return () => cancelAnimationFrame(animId);
  }, [isPlaying]);

  // 마커 추가
  const handleAddMarkerAtCurrent = () => {
    const roundedSec = Math.round(currentPlaySec);
    if (markers.some((m) => Math.abs(m.sec - roundedSec) < 20)) return; // 최소 20초 간격
    const newMarker: SplitMarker = {
      id: `m-${Date.now()}`,
      sec: roundedSec,
      label: formatSecToTime(roundedSec),
      color: '#EC4899',
    };
    setMarkers([...markers, newMarker]);
  };

  // 마커 삭제
  const handleRemoveMarker = (id: string) => {
    if (markers.length <= 1) return;
    setMarkers(markers.filter((m) => m.id !== id));
  };

  // 무음 자동 감지 시뮬레이션
  const handleAutoSilenceSplit = () => {
    setSplitMode('silence');
    setMarkers([
      { id: 'm-silence-1', sec: 180, label: '03:00.00', color: '#FF4200' },
      { id: 'm-silence-2', sec: 420, label: '07:00.00', color: '#3B82F6' },
      { id: 'm-silence-3', sec: 610, label: '10:10.00', color: '#10B981' },
    ]);
  };

  // 균등 시간 분할
  const handleEqualSplit = () => {
    setSplitMode('equal');
    const interval = totalAudioSec / 4;
    setMarkers([
      { id: 'm-eq-1', sec: Math.round(interval), label: formatSecToTime(interval), color: '#FF4200' },
      { id: 'm-eq-2', sec: Math.round(interval * 2), label: formatSecToTime(interval * 2), color: '#3B82F6' },
      { id: 'm-eq-3', sec: Math.round(interval * 3), label: formatSecToTime(interval * 3), color: '#10B981' },
    ]);
  };

  // 챕터 전용 미리듣기
  const handlePreviewChapter = (chap: ChapterSegment) => {
    setActivePreviewChapter(chap.id);
    setPlayProgress(chap.startSec / totalAudioSec);
    setIsPlaying(true);
  };

  const handleExportZip = () => {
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
        {/* 좌측: 아이콘 + 도구 뱃지 + 챕터 수 */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#FF4200] text-white flex items-center justify-center shadow-sm">
            <Scissors className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-black tracking-wider text-slate-800 dark:text-slate-100 uppercase font-mono">
              SPLIT AUDIO
            </span>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#FF4200]/15 text-[#FF4200] border border-[#FF4200]/30 font-mono">
              {chapters.length}개 챕터 분할 준비
            </span>
          </div>
        </div>

        {/* 중앙: 분할 모드 선택 버튼군 */}
        <div className="flex items-center bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-0.5">
          <button
            onClick={() => setSplitMode('manual')}
            className={cn(
              'px-2.5 py-1 text-[11px] font-bold rounded transition-all',
              splitMode === 'manual'
                ? 'bg-[#FF4200] text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            )}
          >
            수동 마커 지정
          </button>
          <button
            onClick={handleAutoSilenceSplit}
            className={cn(
              'px-2.5 py-1 text-[11px] font-bold rounded transition-all flex items-center gap-1',
              splitMode === 'silence'
                ? 'bg-[#FF4200] text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            )}
          >
            <Wand2 className="w-3 h-3" />
            <span>무음 자동 감지</span>
          </button>
          <button
            onClick={handleEqualSplit}
            className={cn(
              'px-2.5 py-1 text-[11px] font-bold rounded transition-all',
              splitMode === 'equal'
                ? 'bg-[#FF4200] text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            )}
          >
            균등 시간 분할
          </button>
        </div>

        {/* 우측: 마커 추가 + 재생 버튼 + ZIP 다운로드 */}
        <div className="flex items-center gap-2">
          {/* 마커 추가 버튼 */}
          <button
            onClick={handleAddMarkerAtCurrent}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-orange-500 transition-all shadow-xs"
            title="현재 재생 위치에 분할 절취선 추가"
          >
            <Plus className="w-3.5 h-3.5 text-[#FF4200]" />
            <span>절취선 추가</span>
          </button>

          {/* 재생/정지 버튼 */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 hover:bg-slate-800 transition-all shadow-sm"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            <span>{isPlaying ? '일시정지' : '전체재생'}</span>
          </button>

          {/* ZIP 일괄 다운로드 버튼 */}
          <button
            onClick={handleExportZip}
            disabled={isExporting}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-[#FF4200] text-white hover:bg-[#E03A00] transition-all shadow-sm disabled:opacity-60"
          >
            {isExporting ? (
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
            ) : exportSuccess ? (
              <CheckCircle2 className="w-3.5 h-3.5" />
            ) : (
              <Archive className="w-3.5 h-3.5" />
            )}
            <span>{isExporting ? '초고속 절삭 중...' : exportSuccess ? 'ZIP 다운로드 완료!' : 'ZIP 일괄 저장'}</span>
          </button>
        </div>
      </div>

      {/* 2. 메인 시각화: 장편 오디오 타임라인 & 가위 절취선 캔버스 */}
      <div className="relative bg-gradient-to-b from-amber-50/40 via-orange-50/20 to-white dark:from-slate-950 dark:via-slate-900/60 dark:to-slate-900 rounded-xl border border-amber-200/70 dark:border-slate-800 p-5 space-y-4 overflow-hidden">
        {/* 상단 룰러 및 시간 인디케이터 */}
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400 border-b border-amber-200/40 dark:border-slate-800 pb-2">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-800 dark:text-slate-200">MASTER AUDIO (PODCAST_EP26.MP3)</span>
            <span className="text-[#FF4200] font-bold">[{formatSecToTime(currentPlaySec)}]</span>
          </div>
          <div className="flex items-center gap-4">
            <span>마커 {markers.length}개로 {chapters.length}개 트랙 분할</span>
            <span className="font-bold text-slate-800 dark:text-slate-200">총 길이: {formatSecToTime(totalAudioSec)} (12:40)</span>
          </div>
        </div>

        {/* 인터랙티브 타임라인 및 파형 영역 */}
        <div
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const newProgress = Math.max(0, Math.min(1, clickX / rect.width));
            setPlayProgress(newProgress);
          }}
          className="relative h-44 rounded-lg bg-white/80 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800/80 overflow-hidden cursor-pointer select-none p-2"
        >
          {/* 눈금선 배경 그리드 */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px)] bg-[size:60px_100%]" />

          {/* 챕터별 파스텔 틴트 영역 배경 */}
          <div className="absolute inset-0 flex z-0">
            {chapters.map((chap) => {
              const widthPct = (chap.durationSec / totalAudioSec) * 100;
              return (
                <div
                  key={chap.id}
                  style={{
                    width: `${widthPct}%`,
                    backgroundColor: `${chap.color}0D`, // 5% opacity tint
                  }}
                  className="h-full border-r border-dashed border-slate-300 dark:border-slate-700 relative group flex items-start p-2"
                >
                  <span className="text-[10px] font-mono font-bold text-slate-600 dark:text-slate-300 bg-white/90 dark:bg-slate-900/90 px-1.5 py-0.5 rounded shadow-xs">
                    {chap.id.toUpperCase()} ({formatSecToTime(chap.durationSec)})
                  </span>
                </div>
              );
            })}
          </div>

          {/* 48-Bar 오디오 파형 */}
          <div className="relative w-full h-full flex items-center justify-between gap-[2px] sm:gap-1 px-3 z-10">
            {MASTER_BARS.map((h, bIdx) => {
              const barProgress = bIdx / MASTER_BARS.length;
              const isPast = barProgress <= playProgress;

              // 현재 바가 속한 챕터 찾기
              const barSec = barProgress * totalAudioSec;
              const currentChapter = chapters.find(
                (c) => barSec >= c.startSec && barSec < c.endSec
              ) || chapters[chapters.length - 1];

              return (
                <div
                  key={bIdx}
                  style={{
                    height: `${h}%`,
                    backgroundColor: isPast ? currentChapter.color : '#CBD5E1',
                  }}
                  className="flex-1 max-w-[6px] rounded-full transition-all duration-150"
                />
              );
            })}
          </div>

          {/* 가위 절취선 마커 핀들 */}
          {sortedMarkers.map((marker, mIdx) => {
            const leftPct = (marker.sec / totalAudioSec) * 100;
            return (
              <div
                key={marker.id}
                style={{ left: `${leftPct}%` }}
                className="absolute top-0 bottom-0 w-[2px] z-25 pointer-events-auto group"
                onClick={(e) => e.stopPropagation()}
              >
                {/* 세로 절취 점선 */}
                <div
                  style={{ backgroundColor: marker.color }}
                  className="w-full h-full opacity-70"
                />

                {/* 상단 가위 아이콘 핀 */}
                <div
                  style={{ backgroundColor: marker.color }}
                  className="absolute -top-1 -ml-3.5 w-7 h-7 rounded-full text-white flex items-center justify-center shadow-md cursor-ew-resize border-2 border-white dark:border-slate-900 transition-transform group-hover:scale-110"
                  title={`분할 지점 ${mIdx + 1}: ${marker.label}`}
                >
                  <Scissors className="w-3.5 h-3.5 rotate-90" />
                </div>

                {/* 하단 타임코드 뱃지 */}
                <div className="absolute bottom-1 -ml-6 px-1.5 py-0.5 rounded bg-slate-900 text-[9px] font-mono text-white font-bold whitespace-nowrap shadow-xs">
                  {marker.label}
                </div>
              </div>
            );
          })}

          {/* 마스터 스위핑 재생 헤드 */}
          <div
            style={{ left: `${playProgress * 100}%` }}
            className="absolute top-0 bottom-0 w-[2px] bg-rose-500 z-30 pointer-events-none transition-none shadow-[0_0_8px_rgba(244,63,94,0.8)]"
          >
            <div className="w-3.5 h-3.5 -ml-[6px] -mt-0.5 bg-rose-500 rotate-45 rounded-[2px] shadow-sm flex items-center justify-center">
              <div className="w-1 h-1 bg-white rounded-full" />
            </div>
          </div>
        </div>

        {/* 캔버스 하단 클릭 안내 */}
        <div className="flex flex-wrap items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
            FFmpeg 스트림 카피(-c copy) 기반 구간 분할 지원 (HTTPS 전송 · 약 1시간 후 자동 삭제)
          </span>
          <span className="font-mono text-slate-400">파형을 클릭하여 재생 헤드를 이동하거나 절취선을 추가하세요</span>
        </div>
      </div>

      {/* 3. 하단 산출물 낱장 트랙 덱 (4개 챕터 카드 목록) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider font-mono">
              분할 생성될 개별 챕터 트랙 ({chapters.length})
            </h4>
            <span className="text-[11px] text-slate-400">각 챕터별로 개별 미리듣기 및 낱개 다운로드가 가능합니다.</span>
          </div>
          <span className="text-xs font-mono font-bold text-[#FF4200]">
            예상 총 용량: 28.9 MB
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {chapters.map((chap, idx) => (
            <div
              key={chap.id}
              className={cn(
                'p-3.5 rounded-xl border transition-all flex flex-col justify-between gap-3',
                activePreviewChapter === chap.id
                  ? 'bg-orange-50/60 dark:bg-orange-950/30 border-[#FF4200]/50 ring-1 ring-[#FF4200]/30 shadow-sm'
                  : 'bg-slate-50 dark:bg-slate-900/60 border-slate-200/70 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              )}
            >
              {/* 상단: 챕터 번호 + 제목 + 구간 */}
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      style={{ backgroundColor: chap.color }}
                      className="w-2 h-2 rounded-full"
                    />
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">
                      PART 0{idx + 1}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono font-bold text-slate-600 dark:text-slate-300">
                    {formatSecToTime(chap.startSec)} ~ {formatSecToTime(chap.endSec)}
                  </span>
                </div>
                <h5 className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                  {chap.title}
                </h5>
              </div>

              {/* 하단: 러닝타임/용량 + 미리듣기 & 개별 다운로드 버튼 */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 dark:border-slate-800">
                <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
                  <span className="text-slate-700 dark:text-slate-200 font-bold">
                    {formatSecToTime(chap.durationSec)}
                  </span>
                  <span>•</span>
                  <span>{chap.sizeLabel}</span>
                  <span>•</span>
                  <span>MP3 320k</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handlePreviewChapter(chap)}
                    className="flex items-center gap-1 px-2 py-1 rounded text-[11px] font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:text-[#FF4200] transition-all"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>구간 재생</span>
                  </button>
                  <button
                    onClick={handleExportZip}
                    className="p-1 rounded text-slate-500 hover:text-slate-900 dark:hover:text-white transition-all"
                    title="이 챕터만 MP3 저장"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>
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
            FFmpeg 구간 분할: <strong>ID3v2 챕터 태그 정리 지원</strong>
          </span>
        </div>
        <div className="flex items-center gap-4 text-[11px] font-mono text-slate-500">
          <span>분할 방식: <strong>고속 스트림 분할</strong></span>
          <span>구간 정밀도: <strong>프레임 단위 분할</strong></span>
        </div>
      </div>
    </div>
  );
}
