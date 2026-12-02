// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/ComparePdfViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR compare-pdf
// Injected by: Antigravity Universal PDF Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  GitCompare, 
  FileText, 
  Split, 
  CheckCircle2, 
  Download, 
  Layers, 
  ShieldCheck, 
  FileSearch, 
  Diff, 
  MinusCircle, 
  PlusCircle, 
  RotateCw 
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] ComparePdfDualMountViewer
 * - 텍스트: 원본(v1.0) 및 개정본(v2.0) 듀얼 문서 보안 격리 동시 마운트 및 텍스트 토큰화.
 * - 시각화: 14페이지 구버전 vs 15페이지 신버전 0.04s 내 텍스트 글리프 및 레이아웃 파싱
 */
export const ComparePdfDualMountViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutPdfMotionBackground mode="sandbox" />

      {/* 상단 1줄 컴팩트 툴바 */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <GitCompare className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            DUAL DOCUMENT DIFF LOADER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          2 FILES MOUNTED (v1.0 & v2.0)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              문서 듀얼 마운트 상태
            </span>
            <span className="font-mono text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/30">
              PARSING 100%
            </span>
          </div>

          {/* 듀얼 문서 카드 */}
          <div className="grid grid-cols-2 gap-3 my-auto">
            {/* 원본 A (v1.0) */}
            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-1.5">
              <div className="flex items-center gap-1.5 text-slate-300">
                <FileText className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-[11px] font-bold truncate">투자계약서_v1.0.pdf</span>
              </div>
              <div className="text-[10px] font-mono text-slate-400 space-y-0.5">
                <div>총 14 페이지 (4.2 MB)</div>
                <div>텍스트 토큰: 28,490 단어</div>
                <div className="text-blue-400 font-bold">기준 문서 (BASE)</div>
              </div>
            </div>

            {/* 개정본 B (v2.0) */}
            <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/30 space-y-1.5">
              <div className="flex items-center gap-1.5 text-blue-200">
                <FileText className="w-3.5 h-3.5 text-blue-400" />
                <span className="text-[11px] font-bold truncate">투자계약서_v2.0_수정.pdf</span>
              </div>
              <div className="text-[10px] font-mono text-slate-300 space-y-0.5">
                <div>총 15 페이지 (4.5 MB)</div>
                <div>텍스트 토큰: 31,120 단어</div>
                <div className="text-emerald-400 font-bold">비교 대상 (REVISED)</div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">문장 토크나이저 엔진</span>
            <span className="text-blue-400 font-bold">MYERS DIFF ALGORITHM READY</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">파싱 속도</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">0.04s INSTANT</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">토큰 총합</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">59,610 WORDS</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">데이터 보안</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">SERVER ENGINE</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] ComparePdfDiffMatrixViewer
 * - 텍스트: 실시간 컬러 Diff 대조 (삭제: 붉은 취소선, 추가: 초록 하이라이트, 수정: 파란 변경).
 * - 시각화: 삭제 12건, 추가 18건, 수정 7건의 변경점을 실시간 컬러 하이라이트로 매핑
 */
export const ComparePdfDiffMatrixViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutPdfMotionBackground mode="organize" />

      {/* 상단 1줄 컴팩트 툴바 */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Diff className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            COLOR DIFF MATRIX ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          37 CHANGES DETECTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              제 4 조 [투자금 지급 조건] 조항 비교
            </span>
            <div className="flex items-center gap-2 font-mono text-[9px]">
              <span className="text-rose-400 bg-rose-500/20 px-1.5 py-0.5 rounded border border-rose-500/30">-12 삭제</span>
              <span className="text-emerald-400 bg-emerald-500/20 px-1.5 py-0.5 rounded border border-emerald-500/30">+18 추가</span>
              <span className="text-blue-400 bg-blue-500/20 px-1.5 py-0.5 rounded border border-blue-500/30">~7 수정</span>
            </div>
          </div>

          {/* 인라인 Diff 프리뷰 */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-3 my-auto space-y-2 text-xs leading-relaxed">
            <div className="text-slate-300">
              투자자는 계약 체결일로부터{' '}
              <span className="bg-rose-500/20 text-rose-300 line-through px-1 rounded border border-rose-500/40">
                14일 이내에
              </span>{' '}
              <span className="bg-emerald-500/20 text-emerald-300 font-bold px-1 rounded border border-emerald-500/40">
                영업일 기준 5일 이내에
              </span>{' '}
              약정된 투자 원금 일체를 지정 계좌로 송금한다.
            </div>

            <div className="text-slate-300">
              단, 정관 변경 및 이사회 승인이 지연될 경우{' '}
              <span className="bg-blue-500/20 text-blue-300 px-1 rounded border border-blue-500/40">
                최대 30일(상호 합의 시)
              </span>{' '}
              연장할 수 있다.
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">비교 정확도</span>
            <span className="text-amber-300 font-bold">SUB-CHARACTER PRECISION</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">삭제 조항</div>
          <div className="text-xs font-black font-mono text-rose-400 mt-0.5">12 CLAUSES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">신규 추가</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">18 CLAUSES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">내용 수정</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">7 CLAUSES</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] ComparePdfSplitSynchronizerViewer
 * - 텍스트: 좌/우 듀얼 뷰포트 실시간 동기화 스크롤(Synchronized Scroll) & 지오메트리 락.
 * - 시각화: 스크롤 위치를 1:1로 일치시키며 페이지가 추가되어도 변경된 조항 간격을 자동으로 맞추는 뷰어
 */
export const ComparePdfSplitSynchronizerViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutPdfMotionBackground mode="seal" />

      {/* 상단 1줄 컴팩트 툴바 */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Split className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SYNCHRONIZED SPLIT VIEWPORT
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          SMOOTH GEOMETRY LOCK
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              스플릿 듀얼 뷰포트 (좌: v1.0 / 우: v2.0)
            </span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
              LOCK-STEP SCROLL
            </span>
          </div>

          {/* 좌우 분할 뷰포트 */}
          <div className="grid grid-cols-2 gap-2 my-auto">
            {/* 좌측 v1.0 뷰포트 */}
            <div className="p-2 rounded-xl bg-white/[0.02] border border-white/10 space-y-1">
              <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono pb-1 border-b border-white/5">
                <span>v1.0 (Page 4)</span>
                <span className="text-rose-400">-12 Delete</span>
              </div>
              <div className="text-[10px] text-slate-300 space-y-1">
                <div>제 4조 1항 [지급일]</div>
                <div className="bg-rose-500/10 text-rose-300 p-1 rounded border border-rose-500/20">
                  계약일로부터 14일 이내
                </div>
              </div>
            </div>

            {/* 우측 v2.0 뷰포트 */}
            <div className="p-2 rounded-xl bg-cyan-500/5 border border-cyan-500/20 space-y-1">
              <div className="flex justify-between items-center text-[10px] text-cyan-300 font-mono pb-1 border-b border-white/5">
                <span>v2.0 (Page 4)</span>
                <span className="text-emerald-400">+18 Insert</span>
              </div>
              <div className="text-[10px] text-slate-300 space-y-1">
                <div>제 4조 1항 [지급일]</div>
                <div className="bg-emerald-500/10 text-emerald-300 p-1 rounded border border-emerald-500/20">
                  영업일 기준 5일 이내
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">스크롤 연동 지연시간</span>
            <span className="text-cyan-400 font-bold">0.00ms ZERO-LATENCY</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">스크롤 동기화</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">SYNCED SCROLL</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-cyan-300">오차 보정</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">AUTO-ALIGN</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">조작 편의성</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">DUAL / SINGLE</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] ComparePdfChangeSummaryViewer
 * - 텍스트: 조항별 변경 이력 감사 리포트 (Audit Diff Report) 자동 생성 및 요약.
 * - 시각화: 페이지별 변경 건수, 중요도(High/Med/Low), 조항 변경 상세 히스토리 테이블
 */
export const ComparePdfChangeSummaryViewer: React.FC = () => {
  const auditLogs = [
    { page: 'Page 4', clause: '제4조 [투자금 지급]', change: '14일 ➔ 5영업일 단축', level: 'HIGH' },
    { page: 'Page 7', clause: '제9조 [경업금지 의무]', change: '퇴사 후 2년 ➔ 1년 축소', level: 'HIGH' },
    { page: 'Page 11', clause: '제15조 [비밀유지]', change: '손해배상 한도 3억원 명시', level: 'MED' },
    { page: 'Page 15', clause: '별첨 1 [주주명부]', change: '신주 인수권 비율 업데이트', level: 'LOW' },
  ];

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutPdfMotionBackground mode="compress" />

      {/* 상단 1줄 컴팩트 툴바 */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <FileSearch className="w-3.5 h-3.5 text-purple-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            AUDIT DIFF REPORT GENERATOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          4 KEY SECTIONS HIGHLIGHTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              주요 변경 조항 감사 요약
            </span>
            <span className="font-mono text-[10px] text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/30">
              SUMMARY TABLE
            </span>
          </div>

          {/* 감사 로그 목록 */}
          <div className="space-y-1.5 my-auto">
            {auditLogs.map((log, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-1.5 rounded-xl bg-white/[0.03] border border-white/5 text-[10px]"
              >
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-slate-400">{log.page}</span>
                  <span className="font-medium text-slate-200">{log.clause}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 truncate max-w-[130px]">{log.change}</span>
                  <span className={`font-mono text-[9px] px-1.5 py-0.5 rounded font-bold ${
                    log.level === 'HIGH' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' :
                    log.level === 'MED' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                    'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                  }`}>
                    {log.level}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">변경 분석 요약</span>
            <span className="text-purple-300 font-bold">REVIEW READY</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">주요 변경점</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">4 CLAUSES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">리스크 분석</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">2 HIGH RISK</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">내보내기 준비</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">READY</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] ComparePdfInstantExportViewer
 * - 텍스트: 차이점 하이라이트 각인 비교 검토 보고서 PDF 즉시 사출.
 * - 시각화: 변경점 인라인 표시 완결 보고서, 원클릭 사출 다운로드
 */
export const ComparePdfInstantExportViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutPdfMotionBackground mode="export" />

      {/* 상단 1줄 컴팩트 툴바 */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            DIFF COMPARISON REPORT READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          COMBINED PDF READY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              투자계약서_비교대조보고서_완료.pdf
            </span>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/40 font-bold">
              37 DIFFS SAVED
            </span>
          </div>

          {/* 인증 배지 및 스펙 */}
          <div className="space-y-2 py-1">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Diff className="w-3.5 h-3.5 text-amber-400" />
                컬러 하이라이트 인라인 각인 보고서
              </span>
              <span className="font-mono font-bold text-amber-400">INLINE EMBED</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <FileSearch className="w-3.5 h-3.5 text-purple-400" />
                조항별 감사 요약서 부록 첨부
              </span>
              <span className="font-mono font-bold text-purple-400">INCLUDED</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                벡터 그래픽 유지 출력
              </span>
              <span className="font-mono font-bold text-emerald-400">CRISP VECTOR</span>
            </div>
          </div>

          <div className="pt-2">
            <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs tracking-wider shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer">
              <Download className="w-4 h-4" />
              비교 보고서 PDF 다운로드
            </button>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">보고서 생성</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">HTTPS · ~1H</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">보관 정책</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">~1시간 후 삭제</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">출력 포맷</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">ISO 32000-1</div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 🧱 ALIAS EXPORTS FOR RUNTIME RESILIENCE
// ============================================================================
export const ComparePdfExportViewer = ComparePdfInstantExportViewer;
export const ComparePdfMountViewer = ComparePdfDualMountViewer;
export const ComparePdfDiffViewer = ComparePdfDiffMatrixViewer;
export const ComparePdfSyncViewer = ComparePdfSplitSynchronizerViewer;
export const ComparePdfSummaryViewer = ComparePdfChangeSummaryViewer;
