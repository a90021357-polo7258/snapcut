import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Sliders,
  Download,
  Sparkles,
  CheckCircle2,
  Palette,
  Image as ImageIcon,
  Layers,
  Maximize2,
  RefreshCw,
  Sun,
  Moon,
  Zap,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface AudioWaveformImageShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

type WaveformStyle = 'bars' | 'neon-curve' | 'circular' | 'dual-mirror';
type ColorTheme = 'sunset' | 'cyber' | 'emerald' | 'monochrome';
type BackgroundType = 'transparent' | 'dark' | 'glass';

export function AudioWaveformImageShowcaseStage({ spec }: AudioWaveformImageShowcaseStageProps) {
  const [style, setStyle] = useState<WaveformStyle>('bars');
  const [theme, setTheme] = useState<ColorTheme>('sunset');
  const [bgType, setBgType] = useState<BackgroundType>('dark');
  const [sampleCount, setSampleCount] = useState<number>(64);
  const [barWidth, setBarWidth] = useState<number>(4);
  const [barRoundness, setBarRoundness] = useState<number>(99);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportSuccess, setExportSuccess] = useState<boolean>(false);
  const [exportFormat, setExportFormat] = useState<'PNG' | 'SVG'>('PNG');

  // 고정밀 64개 오디오 진폭 샘플 데이터 (자연스러운 음악 프레이즈 곡선)
  const rawAmplitudes = useMemo(() => {
    const list: number[] = [];
    for (let i = 0; i < sampleCount; i++) {
      // 복합 사인파 + 노이즈 조합으로 실전 오디오 트랙 파형 재현
      const phase = (i / sampleCount) * Math.PI * 4;
      const base = Math.sin(phase) * 0.4 + Math.sin(phase * 2.3) * 0.3 + 0.4;
      const noise = (Math.sin(i * 13.7) * 0.5 + 0.5) * 0.3;
      const val = Math.min(1, Math.max(0.12, base + noise));
      list.push(val);
    }
    return list;
  }, [sampleCount]);

  // 테마별 컬러 토큰
  const themeColors = {
    sunset: {
      primary: '#FF4200',
      secondary: '#FFA000',
      gradient: 'from-[#FF4200] via-[#FF7A00] to-[#FFB800]',
      glow: 'rgba(255, 66, 0, 0.4)',
    },
    cyber: {
      primary: '#00F0FF',
      secondary: '#BD00FF',
      gradient: 'from-[#00F0FF] via-[#7000FF] to-[#BD00FF]',
      glow: 'rgba(0, 240, 255, 0.4)',
    },
    emerald: {
      primary: '#10B981',
      secondary: '#06B6D4',
      gradient: 'from-[#10B981] via-[#059669] to-[#06B6D4]',
      glow: 'rgba(16, 185, 129, 0.4)',
    },
    monochrome: {
      primary: '#F8FAFC',
      secondary: '#94A3B8',
      gradient: 'from-[#FFFFFF] via-[#E2E8F0] to-[#94A3B8]',
      glow: 'rgba(255, 255, 255, 0.3)',
    },
  }[theme];

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 3000);
    }, 1000);
  };

  return (
    <div className="w-full bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xl overflow-hidden p-5 sm:p-7 space-y-6">
      {/* 1. 단 1줄 컴팩트 툴바 (오렌지 테두리 스마트 바 규격) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-orange-50/50 dark:bg-orange-950/20 border border-[#FF4200]/40 ring-1 ring-[#FF4200]/25 shadow-[0_2px_12px_rgba(255,66,0,0.12)]">
        {/* 좌측: 아이콘 + 도구 뱃지 */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#FF4200] text-white flex items-center justify-center shadow-sm">
            <Activity className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-black tracking-wider text-slate-800 dark:text-slate-100 uppercase font-mono">
              WAVEFORM STUDIO
            </span>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#FF4200]/15 text-[#FF4200] border border-[#FF4200]/30 font-mono">
              4K 무손실 벡터 / PNG
            </span>
          </div>
        </div>

        {/* 중앙: 스타일 선택 버튼군 */}
        <div className="flex items-center bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-0.5">
          {[
            { id: 'bars', label: '라운드 바' },
            { id: 'dual-mirror', label: '듀얼 미러' },
            { id: 'neon-curve', label: '네온 커브' },
            { id: 'circular', label: '원형 래디얼' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setStyle(item.id as WaveformStyle)}
              className={cn(
                'px-2.5 py-1 text-[11px] font-bold rounded transition-all',
                style === item.id
                  ? 'bg-[#FF4200] text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* 우측: 포맷 선택 + 내보내기 버튼 */}
        <div className="flex items-center gap-2">
          {/* 포맷 알약 */}
          <div className="flex items-center bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-0.5">
            {(['PNG', 'SVG'] as const).map((fmt) => (
              <button
                key={fmt}
                onClick={() => setExportFormat(fmt)}
                className={cn(
                  'px-2 py-1 text-[11px] font-mono font-bold rounded transition-all',
                  exportFormat === fmt
                    ? 'bg-[#FF4200] text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                )}
              >
                {fmt}
              </button>
            ))}
          </div>

          {/* 다운로드 버튼 */}
          <button
            onClick={handleExport}
            disabled={isExporting}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#FF4200] text-white hover:bg-[#E03A00] transition-all shadow-sm disabled:opacity-60 cursor-pointer"
          >
            {isExporting ? (
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
            ) : exportSuccess ? (
              <CheckCircle2 className="w-3.5 h-3.5" />
            ) : (
              <Download className="w-3.5 h-3.5" />
            )}
            <span>{isExporting ? '고화질 렌더링 중...' : exportSuccess ? '저장 완료!' : `파형 ${exportFormat} 저장`}</span>
          </button>
        </div>
      </div>

      {/* 2. 대형 인터랙티브 파형 아트 캔버스 뷰포트 */}
      <div className="relative rounded-xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-inner flex flex-col items-center justify-center p-6 min-h-[340px] select-none transition-all">
        {/* 배경 렌더러 (투명 체커보드 vs 다크 스튜디오 vs 글래스) */}
        {bgType === 'transparent' ? (
          <div className="absolute inset-0 bg-[linear-gradient(45deg,#f0f0f0_25%,transparent_25%),linear-gradient(-45deg,#f0f0f0_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#f0f0f0_75%),linear-gradient(-45deg,transparent_75%,#f0f0f0_75%)] bg-[size:20px_20px] dark:bg-[linear-gradient(45deg,#1e293b_25%,transparent_25%),linear-gradient(-45deg,#1e293b_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#1e293b_75%),linear-gradient(-45deg,transparent_75%,#1e293b_75%)]" />
        ) : bgType === 'dark' ? (
          <div className="absolute inset-0 bg-[#0B0F19] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.15),rgba(255,255,255,0))]" />
        ) : (
          <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-md" />
        )}

        {/* 상단 캔버스 실시간 텔레메트리 뱃지 */}
        <div className="absolute top-3 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-slate-400 z-20 pointer-events-none">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-bold text-slate-200">REALTIME FFT 2048 SAMPLES</span>
          </div>
          <span className="bg-black/40 px-2 py-0.5 rounded text-slate-300">
            3840 x 1080 (32-bit RGBA)
          </span>
        </div>

        {/* 메인 비주얼 파형 렌더링 구역 */}
        <div className="relative z-10 w-full max-w-4xl h-56 flex items-center justify-center">
          {/* A. 라운드 바 모드 */}
          {style === 'bars' && (
            <div className="w-full h-full flex items-end justify-center gap-1 px-4">
              {rawAmplitudes.map((amp, idx) => (
                <div
                  key={idx}
                  style={{
                    height: `${amp * 90}%`,
                    width: `${barWidth * 1.5}px`,
                    borderRadius: `${barRoundness}px`,
                    backgroundColor: themeColors.primary,
                    boxShadow: `0 0 10px ${themeColors.glow}`,
                  }}
                  className="transition-all duration-200"
                />
              ))}
            </div>
          )}

          {/* B. 듀얼 미러 모드 */}
          {style === 'dual-mirror' && (
            <div className="w-full h-full flex items-center justify-center gap-1 px-4">
              {rawAmplitudes.map((amp, idx) => (
                <div
                  key={idx}
                  style={{
                    height: `${amp * 95}%`,
                    width: `${barWidth * 1.5}px`,
                    borderRadius: `${barRoundness}px`,
                    background: `linear-gradient(to bottom, ${themeColors.primary}, ${themeColors.secondary})`,
                    boxShadow: `0 0 8px ${themeColors.glow}`,
                  }}
                  className="transition-all duration-200"
                />
              ))}
            </div>
          )}

          {/* C. 네온 커브 모드 (SVG 패스) */}
          {style === 'neon-curve' && (
            <svg className="w-full h-full overflow-visible" viewBox="0 0 800 200">
              <defs>
                <linearGradient id="waveGlowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor={themeColors.primary} />
                  <stop offset="50%" stopColor={themeColors.secondary} />
                  <stop offset="100%" stopColor={themeColors.primary} />
                </linearGradient>
                <filter id="glowFilter" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>
              {/* 상단 파형 곡선 */}
              <path
                d={rawAmplitudes.reduce((acc, amp, idx) => {
                  const x = (idx / (rawAmplitudes.length - 1)) * 800;
                  const y = 100 - amp * 80;
                  return idx === 0 ? `M ${x} ${y}` : `${acc} L ${x} ${y}`;
                }, '')}
                fill="none"
                stroke="url(#waveGlowGrad)"
                strokeWidth={barWidth}
                filter="url(#glowFilter)"
              />
              {/* 하단 미러 곡선 */}
              <path
                d={rawAmplitudes.reduce((acc, amp, idx) => {
                  const x = (idx / (rawAmplitudes.length - 1)) * 800;
                  const y = 100 + amp * 80;
                  return idx === 0 ? `M ${x} ${y}` : `${acc} L ${x} ${y}`;
                }, '')}
                fill="none"
                stroke="url(#waveGlowGrad)"
                strokeWidth={barWidth}
                strokeOpacity={0.6}
                filter="url(#glowFilter)"
              />
              {/* 중앙 기준선 */}
              <line x1="0" y1="100" x2="800" y2="100" stroke={themeColors.primary} strokeOpacity={0.2} strokeDasharray="4 4" />
            </svg>
          )}

          {/* D. 원형 래디얼 모드 */}
          {style === 'circular' && (
            <div className="relative w-48 h-48 flex items-center justify-center">
              {/* 중앙 바이닐 서클 */}
              <div className="w-16 h-16 rounded-full bg-slate-950 border-2 border-slate-700 flex items-center justify-center shadow-lg z-10">
                <div className="w-4 h-4 rounded-full bg-white/20" />
              </div>

              {/* 360도 방사형 바 */}
              {rawAmplitudes.slice(0, 48).map((amp, idx) => {
                const angle = (idx / 48) * 360;
                return (
                  <div
                    key={idx}
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      width: `${barWidth}px`,
                      height: `${24 + amp * 55}px`,
                      backgroundColor: themeColors.primary,
                      transformOrigin: 'bottom center',
                      transform: `translate(-50%, -100%) rotate(${angle}deg) translateY(-40px)`,
                      borderRadius: `${barRoundness}px`,
                      boxShadow: `0 0 6px ${themeColors.glow}`,
                    }}
                  />
                );
              })}
            </div>
          )}
        </div>

        {/* 워터마크 안내 문구 */}
        <div className="absolute bottom-3 text-[10px] font-mono text-slate-400 z-20 pointer-events-none">
          무손실 벡터 SVG 및 투명 알파 PNG 내보내기 지원 • Antigravity WaveEngine 2.0
        </div>
      </div>

      {/* 3. 하단 파형 커스텀 컨트롤 패널 */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800">
        {/* 테마 팔레트 선택 */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
            <Palette className="w-3.5 h-3.5 text-orange-500" />
            <span>컬러 테마</span>
          </label>
          <div className="flex items-center gap-2">
            {[
              { id: 'sunset', label: '선셋 오렌지', color: '#FF4200' },
              { id: 'cyber', label: '사이버 네온', color: '#00F0FF' },
              { id: 'emerald', label: '에메랄드', color: '#10B981' },
              { id: 'monochrome', label: '모노 화이트', color: '#FFFFFF' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTheme(t.id as ColorTheme)}
                style={{ backgroundColor: t.color }}
                className={cn(
                  'w-7 h-7 rounded-full border-2 transition-transform shadow-xs cursor-pointer',
                  theme === t.id
                    ? 'border-slate-900 dark:border-white scale-110 ring-2 ring-orange-500/50'
                    : 'border-slate-300 dark:border-slate-600 hover:scale-105'
                )}
                title={t.label}
              />
            ))}
          </div>
        </div>

        {/* 배경 투명도/타입 선택 */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-orange-500" />
            <span>배경 스타일</span>
          </label>
          <div className="flex items-center bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-0.5">
            {[
              { id: 'dark', label: '다크 스튜디오' },
              { id: 'transparent', label: '투명 (알파)' },
              { id: 'glass', label: '블러 글래스' },
            ].map((b) => (
              <button
                key={b.id}
                onClick={() => setBgType(b.id as BackgroundType)}
                className={cn(
                  'px-2 py-1 text-[11px] font-bold rounded transition-all flex-1',
                  bgType === b.id
                    ? 'bg-[#FF4200] text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                )}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        {/* 슬라이더: 바 두께 & 샘플 수 */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
            <span className="flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-orange-500" />
              <span>바 두께 및 밀도</span>
            </span>
            <span className="font-mono text-[#FF4200]">{sampleCount} Bars</span>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min="32"
              max="96"
              step="8"
              value={sampleCount}
              onChange={(e) => setSampleCount(parseInt(e.target.value))}
              className="flex-1 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#FF4200]"
            />
          </div>
        </div>
      </div>

      {/* 4. 하단 텔레메트리 스마트 바 (단일 오렌지 테두리 토큰) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-[#FF4200]/30 text-xs text-slate-600 dark:text-slate-300">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#FF4200]" />
          <span>
            오디오 그래픽 엔진: <strong>32-bit 알파 채널 SVG / PNG 고화질 렌더링</strong>
          </span>
        </div>
        <div className="flex items-center gap-4 text-[11px] font-mono text-slate-500">
          <span>출력 형식: <strong>SVG / PNG</strong></span>
          <span>보관 정책: <strong>HTTPS 전송 · 약 1시간 후 자동 삭제</strong></span>
        </div>
      </div>
    </div>
  );
}
