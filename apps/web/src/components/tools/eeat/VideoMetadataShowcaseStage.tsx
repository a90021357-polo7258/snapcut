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
  ShieldAlert,
  MapPin,
  Smartphone,
  Calendar,
  Lock,
  Layers,
  Check,
  Eye,
  Trash2,
  CheckSquare,
  Square,
  FileCheck,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';

interface VideoMetadataShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

// 8개 시네마틱 실사 프레임 썸네일 스트립
const FILM_FRAMES = [
  SAMPLE_VIDEOS.city,
  SAMPLE_VIDEOS.drone,
  SAMPLE_VIDEOS.skater,
  SAMPLE_VIDEOS.mountain,
  SAMPLE_VIDEOS.ocean,
  SAMPLE_VIDEOS.surfer,
  SAMPLE_VIDEOS.campfire,
  SAMPLE_VIDEOS.hiker,
];

interface MetaField {
  id: string;
  label: string;
  icon: any;
  rawVal: string;
  cleanedVal: string;
  riskDesc: string;
}

const META_FIELDS: MetaField[] = [
  {
    id: 'gps',
    label: 'GPS 촬영 위치 좌표',
    icon: MapPin,
    rawVal: '37°30\'01.2"N 127°02\'15.6"E (서울 강남구 테헤란로)',
    cleanedVal: '메타데이터 태그 제거됨 (위치 정보 비어 있음)',
    riskDesc: '거주지, 직장, 이동 동선 위치 노출 위험',
  },
  {
    id: 'device',
    label: '촬영 기기 및 시리얼',
    icon: Smartphone,
    rawVal: 'Apple iPhone 16 Pro Max · A3296 (SN: F2LK892X01)',
    cleanedVal: '메타데이터 태그 제거됨 (기기 정보 비어 있음)',
    riskDesc: '단말기 고유 ID 및 카메라 센서 식별 위험',
  },
  {
    id: 'datetime',
    label: '촬영 일시 및 타임스탬프',
    icon: Calendar,
    rawVal: '2026-10-15 17:42:09 KST (QuickTime CreationDate)',
    cleanedVal: '표준 1970-01-01 UTC 초기화됨',
    riskDesc: '촬영 시간대 및 개인 생활 패턴 노출 위험',
  },
  {
    id: 'software',
    label: '소프트웨어 및 인코더',
    icon: Lock,
    rawVal: 'iOS 18.1 Camera Engine v14.2 · Lavf59.27.100',
    cleanedVal: '메타데이터 트랙 무흔적 제거 완료',
    riskDesc: '운영체제 버전 및 편집 툴 정보 노출 위험',
  },
];

export function VideoMetadataShowcaseStage({ spec }: VideoMetadataShowcaseStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isScrubbed, setIsScrubbed] = useState<boolean>(true); // false: 노출 원본, true: 소거 완료본
  const [selectedFields, setSelectedFields] = useState<{ [key: string]: boolean }>({
    gps: true,
    device: true,
    datetime: true,
    software: true,
  });
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(1.20);
  const autoSweepTriggeredRef = useRef<boolean>(false);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const clipDurationSec = 6.0;

  // 화면 진입 시 노출 원본 -> 소거 완료본 전환 자동 시연
  const triggerAutoSweep = useCallback(() => {
    if (autoSweepTriggeredRef.current) return;
    autoSweepTriggeredRef.current = true;

    setIsScrubbed(false);
    setIsPlaying(true);

    const timer = setTimeout(() => {
      setIsScrubbed(true);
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

  const toggleField = (id: string) => {
    setSelectedFields((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div
      ref={containerRef}
      className="relative rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/95 dark:bg-slate-900/95 p-4 sm:p-6 shadow-xl backdrop-blur-xl space-y-6"
    >
      {/* ── Top Header Deck: Title & A/B Scrubber Switch ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-orange-500/10 dark:bg-orange-500/20 flex items-center justify-center text-[#FF4200]">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                비디오 메타데이터 제거 (GPS·기기 정보 태그 정리)
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[11px] font-mono font-bold">
                무재인코딩 스트림
              </span>
            </div>
          </div>
        </div>

        {/* A/B Scrubber Switch */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
          <button
            onClick={() => setIsScrubbed(false)}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5",
              !isScrubbed
                ? "bg-rose-500 text-white shadow-sm"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            )}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>개인정보 노출 원본</span>
          </button>
          <button
            onClick={() => setIsScrubbed(true)}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5",
              isScrubbed
                ? "bg-emerald-600 text-white shadow-md shadow-emerald-500/20"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            )}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>안심 소거 완료본 (추천)</span>
          </button>
        </div>
      </div>

      {/* ── Control Bar: Scrubber Fields Checklist ── */}
      <div className="space-y-2">
        <label className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
          <FileText className="w-3.5 h-3.5 text-[#FF4200]" />
          소거 대상 메타데이터 트랙 (Container Metadata Track Selector)
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {META_FIELDS.map((field) => {
            const isSelected = selectedFields[field.id];
            const Icon = field.icon;
            return (
              <div
                key={field.id}
                onClick={() => toggleField(field.id)}
                className={cn(
                  "p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between",
                  isSelected
                    ? "bg-white dark:bg-slate-800 border-emerald-500/50 shadow-sm ring-1 ring-emerald-500/20"
                    : "bg-white/40 dark:bg-slate-800/40 border-slate-200/60 dark:border-slate-700/60 opacity-60"
                )}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Icon className="w-3.5 h-3.5 text-emerald-500" />
                    {field.label}
                  </span>
                  <div className="text-emerald-600 dark:text-emerald-400">
                    {isSelected ? <CheckSquare className="w-4 h-4" /> : <Square className="w-4 h-4 text-slate-400" />}
                  </div>
                </div>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 line-clamp-1">
                  {field.riskDesc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Main Showcase Viewport: Split Video + Live Metadata Inspector HUD ── */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-300/80 dark:border-slate-800 bg-slate-900/95 shadow-2xl p-4 sm:p-6 flex flex-col lg:flex-row items-center gap-4 min-h-[380px]">
        {/* Left Side: Video Stream Viewport */}
        <div className="relative w-full lg:w-3/5 aspect-video rounded-xl overflow-hidden shadow-2xl border border-white/20 select-none">
          <img
            src={SAMPLE_VIDEOS.city}
            alt="4K Video with Metadata Privacy Shield"
            className="w-full h-full object-cover"
          />

          {/* Top Video Specs Badge */}
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/60 backdrop-blur-md border border-white/20 text-white font-mono text-[11px] flex items-center gap-2">
            <span
              className={cn(
                "w-1.5 h-1.5 rounded-full animate-pulse",
                isScrubbed ? "bg-emerald-400" : "bg-rose-400"
              )}
            />
            <span>
              {isScrubbed
                ? '프라이버시 세척 완료 (-map_metadata -1 -c copy)'
                : '위치 및 기기명 포함된 원본 영상'}
            </span>
          </div>

          {/* Top Right Status Tag */}
          <div
            className={cn(
              "absolute top-3 right-3 px-2.5 py-1 rounded backdrop-blur-md font-mono text-[11px] flex items-center gap-1.5 shadow-lg",
              isScrubbed
                ? "bg-emerald-600/90 text-white"
                : "bg-rose-600/90 text-white animate-pulse"
            )}
          >
            {isScrubbed ? <ShieldCheck className="w-3.5 h-3.5" /> : <ShieldAlert className="w-3.5 h-3.5" />}
            <span>{isScrubbed ? '안심 배포 가능' : '위치 노출 주의'}</span>
          </div>

          {/* Bottom Floating Play/Pause Controls */}
          <div className="absolute bottom-3 left-3 flex items-center gap-2 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10 text-white z-20">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-6 h-6 rounded-full bg-white/20 hover:bg-[#FF4200] flex items-center justify-center transition-colors"
            >
              {isPlaying ? <Pause className="w-3 h-3 fill-current" /> : <Play className="w-3 h-3 fill-current ml-0.5" />}
            </button>
            <div className="font-mono text-[11px]">
              <span className="text-orange-400 font-bold">{currentTimeSec.toFixed(2)}s</span>
              <span className="text-white/40"> / {clipDurationSec.toFixed(1)}s</span>
            </div>
            <button
              onClick={() => setCurrentTimeSec(0)}
              className="text-white/60 hover:text-white transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Right Side: Metadata Tag Inspector HUD */}
        <div className="w-full lg:w-2/5 h-full self-stretch bg-black/80 rounded-xl border border-white/15 p-3.5 flex flex-col justify-between font-mono text-xs">
          <div className="space-y-2">
            <div className="flex items-center justify-between pb-2 border-b border-white/10 text-[11px]">
              <span className="text-white/70 font-bold flex items-center gap-1.5">
                <FileCheck className="w-3.5 h-3.5 text-emerald-400" />
                METADATA ATOM INSPECTOR
              </span>
              <span
                className={cn(
                  "font-bold text-[10px] px-1.5 py-0.5 rounded",
                  isScrubbed
                    ? "bg-emerald-500/20 text-emerald-400"
                    : "bg-rose-500/20 text-rose-400"
                )}
              >
                {isScrubbed ? 'CLEANED' : 'EXPOSED'}
              </span>
            </div>

            {/* List of Inspectable Tags */}
            <div className="space-y-1.5 pt-1">
              {META_FIELDS.map((f) => {
                const Icon = f.icon;
                return (
                  <div
                    key={f.id}
                    className="p-2 rounded-lg bg-white/5 border border-white/10 space-y-1"
                  >
                    <div className="flex items-center justify-between text-[10px] text-white/50">
                      <span className="flex items-center gap-1 font-bold text-white/80">
                        <Icon className="w-3 h-3 text-[#FF4200]" />
                        {f.label}
                      </span>
                      <span
                        className={cn(
                          "font-bold",
                          isScrubbed ? "text-emerald-400" : "text-rose-400"
                        )}
                      >
                        {isScrubbed ? '소거됨' : '기록됨'}
                      </span>
                    </div>
                    <p
                      className={cn(
                        "text-[11px] leading-tight truncate",
                        isScrubbed
                          ? "text-emerald-300 font-semibold"
                          : "text-rose-300 font-medium"
                      )}
                    >
                      {isScrubbed ? f.cleanedVal : f.rawVal}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Security Assurance Tag */}
          <div className="pt-2.5 border-t border-white/10 flex items-center justify-between text-[11px] text-white/60">
            <span>비디오 스트림 화질 손실 0%</span>
            <span className="text-emerald-400 font-bold">원본 스트림 유지</span>
          </div>
        </div>
      </div>

      {/* ── 8-Frame Filmstrip Timeline ── */}
      <div className="hidden space-y-1.5 bg-white dark:bg-slate-800 p-3 rounded-xl border border-slate-200/80 dark:border-slate-700">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#FF4200]" />
            8프레임 비디오 비트스트림 검증 스트립
          </span>
          <span className="text-slate-400">
            메타데이터 제거 처리 완료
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
        {/* Deck 1: GPS & Device Metadata Scrubber */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">Privacy Scrubber</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold font-mono">
              메타데이터 태그 정리
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-black text-slate-900 dark:text-white font-mono">
              GPS·기기 태그 제거
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            거주지 위도·경도 및 카메라 고유 일련번호를 컨테이너에서 완전 분리
          </p>
        </div>

        {/* Deck 2: Zero Re-encode Stream Copy */}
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
            <span className="text-xs text-emerald-600 font-mono font-bold">오차 0%</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            비디오 재인코딩 없이 헤더 메타데이터 태그만 선택적으로 제거
          </p>
        </div>

        {/* Deck 3: WASM FFmpeg Metadata Filter */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase">FFMPEG METADATA PIPELINE</span>
            <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-bold font-mono">
              FFmpeg 스트림 복사
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xs font-bold text-slate-900 dark:text-white font-mono truncate">
              -map_metadata -1 -c copy -fflags +bitexact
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