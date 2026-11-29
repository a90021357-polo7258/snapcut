import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  TrendingUp,
  PieChart,
  LineChart,
  Download,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Layers,
  Palette,
  Maximize2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface CsvChartMakerShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

type ChartType = 'bar' | 'line' | 'area' | 'donut';

interface MonthlyData {
  month: string;
  revenue: number;
  label: string;
  growth: string;
}

const SAMPLE_CHART_DATA: MonthlyData[] = [
  { month: '1월', revenue: 24500000, label: '₩24.5M', growth: '+12.4%' },
  { month: '2월', revenue: 31200000, label: '₩31.2M', growth: '+27.3%' },
  { month: '3월', revenue: 28900000, label: '₩28.9M', growth: '-7.4%' },
  { month: '4월', revenue: 41000000, label: '₩41.0M', growth: '+41.8%' },
  { month: '5월', revenue: 48500000, label: '₩48.5M', growth: '+18.3%' }, // Peak
  { month: '6월', revenue: 44300000, label: '₩44.3M', growth: '-8.6%' },
];

export function CsvChartMakerShowcaseStage({ spec }: CsvChartMakerShowcaseStageProps) {
  const [chartType, setChartType] = useState<ChartType>('bar');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(4); // 기본 5월
  const [exportFormat, setExportFormat] = useState<'PNG' | 'SVG'>('PNG');
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportSuccess, setExportSuccess] = useState<boolean>(false);

  const maxRevenue = 48500000;
  const totalRevenue = SAMPLE_CHART_DATA.reduce((sum, d) => sum + d.revenue, 0);
  const avgRevenue = Math.round(totalRevenue / SAMPLE_CHART_DATA.length);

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
            <BarChart3 className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-black tracking-wider text-slate-800 dark:text-slate-100 uppercase font-mono">
              CSV CHART MAKER
            </span>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#FF4200]/15 text-[#FF4200] border border-[#FF4200]/30 font-mono">
              4K 벡터 차트 렌더러
            </span>
          </div>
        </div>

        {/* 중앙: 차트 타입 선택기 */}
        <div className="flex items-center bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-0.5">
          {[
            { type: 'bar', label: '막대 (Bar)' },
            { type: 'line', label: '라인 (Line)' },
            { type: 'area', label: '영역 (Area)' },
            { type: 'donut', label: '도넛 (Donut)' },
          ].map((item) => (
            <button
              key={item.type}
              onClick={() => setChartType(item.type as ChartType)}
              className={cn(
                'px-2.5 py-1 text-[11px] font-bold rounded transition-all',
                chartType === item.type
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
            <span>{isExporting ? '사출 중...' : exportSuccess ? '저장 완료!' : `차트 ${exportFormat} 저장`}</span>
          </button>
        </div>
      </div>

      {/* 2. 중앙 인터랙티브 차트 캔버스 뷰포트 */}
      <div className="space-y-4">
        {/* 상단 메트릭 요약 칩 */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-500">상반기 총 매출</span>
            <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-100">
              ₩{totalRevenue.toLocaleString()}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-500">월평균 매출</span>
            <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-100">
              ₩{avgRevenue.toLocaleString()}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-orange-50/60 dark:bg-orange-950/30 border border-[#FF4200]/30 flex items-center justify-between">
            <span className="text-xs text-[#FF4200] font-bold">최고 실적 (Peak)</span>
            <span className="text-xs font-mono font-black text-[#FF4200]">
              5월 (₩48.5M, +18.3%)
            </span>
          </div>
        </div>

        {/* 메인 차트 렌더러 박스 */}
        <div className="relative rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 min-h-[300px] flex flex-col justify-between shadow-lg select-none">
          {/* 차트 상단 범례 */}
          <div className="flex items-center justify-between text-xs font-mono text-slate-400 pb-3 border-b border-slate-100 dark:border-slate-800">
            <span className="font-bold text-slate-700 dark:text-slate-300">
              X축: 월별 (Month) • Y축: 매출액 (Revenue KRW)
            </span>
            <span className="text-emerald-500 font-bold">300 DPI High-Res Ready</span>
          </div>

          {/* 차트 시각화 본체 */}
          <div className="relative h-56 w-full flex items-end justify-between gap-4 pt-6 pb-2 px-4">
            {/* 눈금 기준선 (가로 가이드) */}
            <div className="absolute inset-x-4 top-8 bottom-8 flex flex-col justify-between pointer-events-none opacity-20">
              <div className="w-full border-b border-dashed border-slate-500" />
              <div className="w-full border-b border-dashed border-slate-500" />
              <div className="w-full border-b border-dashed border-slate-500" />
            </div>

            {/* A. 막대 차트 (Bar Mode) */}
            {chartType === 'bar' &&
              SAMPLE_CHART_DATA.map((d, idx) => {
                const heightPct = (d.revenue / maxRevenue) * 100;
                const isHovered = hoveredIdx === idx;
                const isPeak = idx === 4;

                return (
                  <div
                    key={d.month}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    className="flex-1 h-full flex flex-col items-center justify-end relative group cursor-pointer"
                  >
                    {/* 호버 툴팁 */}
                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute -top-10 px-2 py-1 rounded bg-slate-900 text-white text-[10px] font-mono whitespace-nowrap shadow-md z-20 flex items-center gap-1.5"
                      >
                        <span className="font-bold">{d.month}: {d.label}</span>
                        <span className={cn(d.growth.startsWith('+') ? 'text-emerald-400' : 'text-rose-400')}>
                          {d.growth}
                        </span>
                      </motion.div>
                    )}

                    {/* 막대 바 */}
                    <div
                      style={{ height: `${heightPct}%` }}
                      className={cn(
                        'w-full max-w-[48px] rounded-t-lg transition-all duration-300 relative',
                        isPeak
                          ? 'bg-gradient-to-t from-[#FF4200] to-[#FFA000] shadow-[0_0_12px_rgba(255,66,0,0.35)]'
                          : isHovered
                          ? 'bg-gradient-to-t from-orange-400 to-amber-300'
                          : 'bg-gradient-to-t from-slate-300 to-slate-200 dark:from-slate-700 dark:to-slate-600'
                      )}
                    >
                      {isPeak && (
                        <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] font-black font-mono text-[#FF4200] bg-orange-100 dark:bg-orange-950/80 px-1 rounded shadow-xs">
                          PEAK
                        </span>
                      )}
                    </div>

                    {/* X축 라벨 */}
                    <span className="text-[11px] font-mono font-bold text-slate-500 mt-2">
                      {d.month}
                    </span>
                  </div>
                );
              })}

            {/* B. 라인/영역 차트 (SVG Vector) */}
            {(chartType === 'line' || chartType === 'area') && (
              <svg className="w-full h-full overflow-visible" viewBox="0 0 600 200">
                <defs>
                  <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FF4200" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#FF4200" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* 영역 채우기 */}
                {chartType === 'area' && (
                  <path
                    d="M 50 140 L 150 90 L 250 110 L 350 40 L 450 10 L 550 30 L 550 190 L 50 190 Z"
                    fill="url(#areaGrad)"
                  />
                )}

                {/* 메인 추세선 */}
                <path
                  d="M 50 140 L 150 90 L 250 110 L 350 40 L 450 10 L 550 30"
                  fill="none"
                  stroke="#FF4200"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {/* 각 데이터 포인트 원형 닷 */}
                {[
                  { x: 50, y: 140, m: '1월' },
                  { x: 150, y: 90, m: '2월' },
                  { x: 250, y: 110, m: '3월' },
                  { x: 350, y: 40, m: '4월' },
                  { x: 450, y: 10, m: '5월' },
                  { x: 550, y: 30, m: '6월' },
                ].map((pt, pIdx) => (
                  <g key={pIdx}>
                    <circle cx={pt.x} cy={pt.y} r="5" fill="#FF4200" stroke="#FFFFFF" strokeWidth="2" />
                    <text x={pt.x} y="195" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="monospace">
                      {pt.m}
                    </text>
                  </g>
                ))}
              </svg>
            )}

            {/* C. 도넛 차트 (Donut Mode) */}
            {chartType === 'donut' && (
              <div className="w-full h-full flex items-center justify-center gap-8">
                <div className="relative w-40 h-40 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="38" fill="none" stroke="#E2E8F0" strokeWidth="16" />
                    <circle cx="50" cy="50" r="38" fill="none" stroke="#FF4200" strokeWidth="16" strokeDasharray="60 180" />
                    <circle cx="50" cy="50" r="38" fill="none" stroke="#3B82F6" strokeWidth="16" strokeDasharray="45 195" strokeDashoffset="-60" />
                    <circle cx="50" cy="50" r="38" fill="none" stroke="#10B981" strokeWidth="16" strokeDasharray="40 200" strokeDashoffset="-105" />
                  </svg>
                  <div className="absolute text-center">
                    <span className="text-[10px] text-slate-400 font-mono">TOTAL</span>
                    <p className="text-xs font-black font-mono text-slate-800 dark:text-slate-100">₩218.4M</p>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF4200]" />
                    <span>5월 실적 (22.2%)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6]" />
                    <span>6월 실적 (20.3%)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                    <span>4월 실적 (18.8%)</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3. 하단 텔레메트리 스마트 바 (단일 오렌지 테두리 토큰) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-[#FF4200]/30 text-xs text-slate-600 dark:text-slate-300">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>
            고해상도 그래픽 사출: <strong>보고서 및 프레젠테이션 삽입용 300 DPI PNG & SVG 벡터 고화질 추출</strong>
          </span>
        </div>
        <div className="flex items-center gap-4 text-[11px] font-mono text-slate-500">
          <span>차트 출력: <strong>PNG / SVG</strong></span>
          <span>보안: <strong>브라우저 우선</strong></span>
        </div>
      </div>
    </div>
  );
}
