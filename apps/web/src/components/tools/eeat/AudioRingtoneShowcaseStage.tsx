import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Bell,
  Play,
  Pause,
  RotateCcw,
  Smartphone,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  PhoneCall,
  Volume2,
  Sliders,
  Scissors,
  Clock,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface AudioRingtoneShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

type RingtoneDevice = 'iphone' | 'android' | 'notification' | 'max';

interface DevicePreset {
  id: RingtoneDevice;
  label: string;
  device: string;
  format: string;
  durationSec: number;
  maxLimit: string;
  desc: string;
}

const DEVICE_PRESETS: DevicePreset[] = [
  {
    id: 'iphone',
    label: 'iPhone 벨소리 (30s)',
    device: 'Apple iOS',
    format: '.m4r (AAC 256k)',
    durationSec: 30.0,
    maxLimit: '최대 40초 규격',
    desc: '아이폰 벨소리 규격(.m4r) 폭넓은 호환',
  },
  {
    id: 'android',
    label: '갤럭시/안드로이드 (30s)',
    device: 'Samsung Galaxy',
    format: '.mp3 (320kbps)',
    durationSec: 30.0,
    maxLimit: '자유 길이 지원',
    desc: '안드로이드 기본 벨소리 폴더 즉시 지정 가능',
  },
  {
    id: 'notification',
    label: '카톡/메시지 알림음 (8s)',
    device: 'All Devices',
    format: '.wav / .mp3',
    durationSec: 8.0,
    maxLimit: '10초 이내 권장',
    desc: '문자, 카카오톡, 시스템 효과음 전용 숏 벨소리',
  },
  {
    id: 'max',
    label: '아이폰 풀 락온 (40s)',
    device: 'iOS Maximum',
    format: '.m4r (40초 한계)',
    durationSec: 40.0,
    maxLimit: '애플 40초 하드웨어 리밋',
    desc: '아이폰이 허용하는 최대 길이 40초 꽉 채운 벨소리',
  },
];

export function AudioRingtoneShowcaseStage({ spec }: AudioRingtoneShowcaseStageProps) {
  const [activeDevice, setActiveDevice] = useState<RingtoneDevice>('iphone');
  const [startSec, setStartSec] = useState<number>(15.0);
  const [durationSec, setDurationSec] = useState<number>(30.0);
  const [isFadeActive, setIsFadeActive] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [playheadPos, setPlayheadPos] = useState<number>(0);
  const [ringWave, setRingWave] = useState<number>(0);

  const currentPreset = DEVICE_PRESETS.find((p) => p.id === activeDevice) || DEVICE_PRESETS[0];

  // 프리셋 변경 핸들러
  const handleSelectDevice = (device: RingtoneDevice) => {
    setActiveDevice(device);
    const p = DEVICE_PRESETS.find((d) => d.id === device);
    if (p) {
      setDurationSec(p.durationSec);
      setStartSec(device === 'notification' ? 5.0 : 15.0);
    }
  };

  // 실시간 재생 헤드 롤링 & 전화 수신 파동 루프
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setPlayheadPos((prev) => (prev >= 100 ? 0 : prev + 2));
      setRingWave((prev) => (prev + 1) % 4);
    }, 100);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="p-5 sm:p-7 space-y-5 select-none font-sans">
      {/* ── 단 1줄 컴팩트 툴바 (상하 텍스트 중복 0% 헌법) ── */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-500/10 text-[#FF4200]">
            <Bell className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
            스마트폰 벨소리 제작 모드
          </span>
          <span className="rounded-full bg-orange-50 dark:bg-orange-950/40 text-[#FF4200] border border-orange-200/60 dark:border-orange-800/60 px-2 py-0.5 text-[10px] font-mono font-bold tracking-wider">
            RINGTONE
          </span>
        </div>

        {/* 4대 타겟 기기 프리셋 세그먼트 버튼 */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl">
          {DEVICE_PRESETS.map((d) => (
            <button
              key={d.id}
              onClick={() => handleSelectDevice(d.id)}
              className={cn(
                'px-2.5 py-1 text-xs font-mono font-bold rounded-lg transition-all cursor-pointer',
                activeDevice === d.id
                  ? 'bg-white dark:bg-slate-700 text-[#FF4200] shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              )}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── 슬림 일체형 스마트 바 (마스터 승인 단일 오렌지 테두리 토큰) ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-800 border border-[#FF4200]/40 ring-1 ring-[#FF4200]/25 shadow-[0_2px_12px_rgba(255,66,0,0.12)]">
        {/* 시작 지점 / 벨소리 길이 / 페이드 자동 스무딩 */}
        <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
          {/* 시작 지점 슬림 제어 */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-700">
            <Clock className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-xs text-slate-500 font-medium">시작 지점</span>
            <div className="flex items-center gap-1 font-mono text-xs font-bold text-slate-900 dark:text-white">
              <button
                onClick={() => setStartSec(Math.max(0, startSec - 1))}
                className="w-5 h-5 rounded hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center cursor-pointer"
              >
                -
              </button>
              <span className="text-[#FF4200] px-1">{startSec.toFixed(1)}초</span>
              <button
                onClick={() => setStartSec(startSec + 1)}
                className="w-5 h-5 rounded hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center cursor-pointer"
              >
                +
              </button>
            </div>
          </div>

          {/* 벨소리 길이 슬림 제어 */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-orange-50 dark:bg-orange-950/60 border border-orange-200/80 dark:border-orange-800/80">
            <Scissors className="w-3.5 h-3.5 text-[#FF4200]" />
            <span className="text-xs text-slate-600 dark:text-slate-300 font-medium">벨소리 길이</span>
            <div className="flex items-center gap-1 font-mono text-xs font-bold text-[#FF4200]">
              <button
                onClick={() => setDurationSec(Math.max(5, durationSec - 1))}
                className="w-5 h-5 rounded hover:bg-orange-200 dark:hover:bg-orange-900 flex items-center justify-center cursor-pointer"
              >
                -
              </button>
              <span className="px-1">{durationSec.toFixed(1)}초</span>
              <button
                onClick={() => setDurationSec(Math.min(40, durationSec + 1))}
                className="w-5 h-5 rounded hover:bg-orange-200 dark:hover:bg-orange-900 flex items-center justify-center cursor-pointer"
              >
                +
              </button>
            </div>
          </div>

          {/* 페이드인·아웃 1.5초 토글 */}
          <button
            onClick={() => setIsFadeActive(!isFadeActive)}
            className={cn(
              'px-3 py-1.5 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer border',
              isFadeActive
                ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
            )}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>페이드 인/아웃: {isFadeActive ? '1.5s 스무딩 ON' : 'OFF'}</span>
          </button>
        </div>

        {/* 원터치 전화 수신 벨소리 미리듣기 버튼 */}
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className={cn(
            'px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-xs',
            isPlaying
              ? 'bg-[#FF4200] hover:bg-[#E03A00] text-white'
              : 'bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
          )}
        >
          {isPlaying ? (
            <>
              <Pause className="w-4 h-4 fill-white" />
              <span>벨소리 재생 정지</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              <span>벨소리 미리듣기</span>
            </>
          )}
        </button>
      </div>

      {/* ── 메인 쇼케이스 뷰포트: 스마트폰 프레임 뷰파인더 락온 시각 증명 ── */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-700 bg-gradient-to-br from-amber-50/40 via-white to-orange-50/30 dark:from-slate-800 dark:to-slate-900 shadow-xs p-5 sm:p-7 flex flex-col justify-between min-h-[340px]">
        {/* 상단 룰러 & 스마트폰 규격 뱃지 */}
        <div className="flex items-center justify-between text-xs font-mono text-slate-500 border-b border-slate-200/70 dark:border-slate-700 pb-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-700 dark:text-slate-200">SMARTPHONE RINGTONE LOCK-ON</span>
            <span>•</span>
            <span className="text-[#FF4200] font-bold">{currentPreset.device}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">{currentPreset.format}</span>
            <span>•</span>
            <span>{currentPreset.maxLimit}</span>
          </div>
        </div>

        {/* 스마트폰 수신화면 시뮬레이터 & 타임라인 락온 */}
        <div className="my-4 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* 좌측 스마트폰 수신 화면 카드 (iPhone/Galaxy Call Simulator) */}
          <div className="lg:col-span-5 p-4 rounded-2xl bg-slate-900 text-white shadow-md border border-slate-800 space-y-3 relative overflow-hidden">
            {/* Dynamic Island */}
            <div className="flex justify-center">
              <div className="h-4 w-20 bg-black rounded-full flex items-center justify-between px-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[8px] font-mono text-slate-400">00:14</span>
              </div>
            </div>

            <div className="text-center py-2 space-y-1">
              <span className="text-[10px] font-mono text-emerald-400 font-bold tracking-wider">
                INCOMING CALL
              </span>
              <h5 className="text-sm font-bold text-white">직장 상사 / 중요한 고객</h5>
              <p className="text-[11px] font-mono text-slate-400">{currentPreset.format}</p>
            </div>

            {/* 수신 통화 슬라이더 시뮬레이션: 파란색/청록색 라인 1줄 정렬 보장 */}
            <div className="flex items-center justify-between px-1.5 pt-2 border-t border-slate-800 text-[10.5px] sm:text-[11px] font-mono">
              <div className="flex items-center gap-1.5 text-emerald-400 whitespace-nowrap shrink-0">
                <PhoneCall className="w-3.5 h-3.5 animate-bounce shrink-0" />
                <span className="whitespace-nowrap">슬라이드하여 응답</span>
              </div>
              <span className="text-[#FF4200] font-bold whitespace-nowrap text-right shrink-0">
                벨소리 {durationSec.toFixed(0)}초 무한 루프
              </span>
            </div>
          </div>

          {/* 우측 48-Bar 정밀 벨소리 파형 타임라인 캔버스 */}
          <div className="lg:col-span-7 p-4 sm:p-5 rounded-2xl bg-white/90 dark:bg-slate-800/90 border border-orange-200/80 dark:border-slate-700 space-y-3 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                <Scissors className="w-3.5 h-3.5 text-[#FF4200]" />
                락온 구간: {startSec.toFixed(1)}s ~ {(startSec + durationSec).toFixed(1)}s (총 {durationSec.toFixed(1)}초)
              </span>
              <span className="text-emerald-600 font-bold">
                {isFadeActive ? '✔ 양 끝단 1.5초 소프트 페이드 적용' : '페이드 미적용'}
              </span>
            </div>

            {/* 정밀 48-Bar 오디오 파형 (락온 하이라이트 뷰파인더) */}
            <div className="relative h-20 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200/80 dark:border-slate-700 flex items-center px-4 overflow-hidden">
              {/* 48-Bar 파형 */}
              <div className="w-full flex items-center justify-between gap-1 h-full py-2">
                {Array.from({ length: 48 }).map((_, i) => {
                  const isHighlighted = i >= 10 && i <= 38;
                  const height = Math.sin(i * 0.3) * 30 + 40;
                  return (
                    <div
                      key={i}
                      className={cn(
                        'flex-1 rounded-full transition-all duration-300',
                        isHighlighted
                          ? 'bg-[#FF4200] shadow-[0_0_8px_rgba(255,66,0,0.4)]'
                          : 'bg-slate-200 dark:bg-slate-700'
                      )}
                      style={{ height: `${height}%` }}
                    />
                  );
                })}
              </div>

              {/* 실시간 재생 헤드 바늘 */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-rose-600 shadow-[0_0_8px_rgba(225,29,72,0.8)] z-10 transition-all duration-100"
                style={{ left: `${playheadPos}%` }}
              >
                <div className="w-2.5 h-2.5 bg-rose-600 rotate-45 -translate-x-1 -translate-y-1 rounded-xs" />
              </div>

              {/* 좌측 뷰파인더 락온 핸들 */}
              <div className="absolute top-0 bottom-0 left-[20%] w-1.5 bg-[#FF4200] rounded-l cursor-ew-resize">
                <span className="absolute -top-3 -left-3 text-[9px] font-mono font-bold bg-[#FF4200] text-white px-1 rounded">
                  IN
                </span>
              </div>

              {/* 우측 뷰파인더 락온 핸들 */}
              <div className="absolute top-0 bottom-0 right-[20%] w-1.5 bg-[#FF4200] rounded-r cursor-ew-resize">
                <span className="absolute -top-3 -right-3 text-[9px] font-mono font-bold bg-[#FF4200] text-white px-1 rounded">
                  OUT
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-1">
              <span>00:00.00</span>
              <span className="text-[#FF4200] font-bold">RINGTONE LOOP WINDOW ({durationSec.toFixed(0)}s)</span>
              <span>01:00.00</span>
            </div>
          </div>
        </div>

        {/* 하단 4대 텔레메트리 캡슐 */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-200/70 dark:border-slate-700 text-xs font-mono text-slate-500">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>포맷 규격: {currentPreset.format}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <span>HTTPS 암호화 전송 · 약 1시간 후 자동 삭제</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-purple-500" />
            <span>클리핑 리미터: -0.1 dBFS Safe</span>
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
