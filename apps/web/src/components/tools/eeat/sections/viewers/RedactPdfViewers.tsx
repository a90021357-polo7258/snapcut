// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/RedactPdfViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR redact-pdf
// Injected by: Antigravity Universal PDF Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldAlert, 
  EyeOff, 
  Trash2, 
  FileCheck, 
  Download, 
  Search, 
  Lock, 
  ShieldCheck, 
  DatabaseZap, 
  Fingerprint, 
  FileText 
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] RedactPdfPatternScanViewer
 * - 텍스트: 민감 개인정보 및 금융 데이터 정규식 패턴 보안 격리 자동 스캔.
 * - 시각화: 주민등록번호 6건, 계좌번호 4건, 휴대폰 8건 등 18개 민감 토큰 0.03s 내 초고속 락온
 */
export const RedactPdfPatternScanViewer: React.FC = () => {
  const detectedTokens = [
    { type: '주민등록번호 (RRN)', count: '6건 감지', status: 'LOCKED', pattern: '900101-1******' },
    { type: '은행 계좌번호 (Bank)', count: '4건 감지', status: 'LOCKED', pattern: '110-345-******' },
    { type: '휴대전화번호 (Mobile)', count: '8건 감지', status: 'LOCKED', pattern: '010-****-5678' },
    { type: '주거지 상세주소 (Address)', count: '2건 감지', status: 'LOCKED', pattern: '서울시 강남구 ***' },
  ];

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
          <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PRIVACY REGEX RADAR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-ping" />
          18 PRIVACY TOKENS FOUND
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-rose-400" />
              2026_인사기록부_개인정보포함.pdf
            </span>
            <span className="font-mono text-[10px] text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/30">
              HIGH RISK EXPOSURE
            </span>
          </div>

          {/* 감지 리스트 */}
          <div className="space-y-1.5 my-auto">
            {detectedTokens.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.08 }}
                className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5 hover:border-rose-500/30 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Fingerprint className="w-3.5 h-3.5 text-rose-400/80" />
                  <span className="text-[11px] font-medium text-slate-200">{item.type}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-slate-400 bg-black/50 px-1.5 py-0.5 rounded border border-white/10">
                    {item.pattern}
                  </span>
                  <span className="font-mono text-[9px] font-bold text-rose-300 bg-rose-500/20 px-1.5 py-0.5 rounded border border-rose-500/40">
                    {item.count}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">정규식 딥스캔 완료</span>
            <span className="text-rose-400 font-bold">REGEX MATCHED</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">스캔 속도</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">0.03s INSTANT</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-rose-300">탐지 알고리즘</div>
          <div className="text-xs font-black font-mono text-rose-400 mt-0.5">NER + REGEX</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">데이터 보호</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">SECURE HTTPS</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] RedactPdfInteractiveBoxViewer
 * - 텍스트: 인터랙티브 블랙아웃 마스킹 드래그 지정 및 실시간 검열 프리뷰.
 * - 시각화: 문서 상의 텍스트 라인 위로 직접 붉은색/검은색 차폐 영역을 드래그 배치하는 직관적 UI
 */
export const RedactPdfInteractiveBoxViewer: React.FC = () => {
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
          <EyeOff className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            INTERACTIVE BLACKOUT MASK
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          DRAG & TARGET LOCK
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              페이지 1 - 마스킹 미리보기
            </span>
            <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              4개 영역 선택됨
            </span>
          </div>

          {/* 가상 문서 페이지 시뮬레이션 */}
          <div className="relative bg-white/5 border border-white/10 rounded-xl p-3 space-y-2.5 my-auto">
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <span className="font-mono text-slate-500 w-12 text-[10px]">LINE 14</span>
              <span>성명: 김철수</span>
              <span className="text-slate-500">|</span>
              <span>주민번호:</span>
              <span className="relative px-2 py-0.5 bg-black rounded text-transparent font-mono select-none border border-rose-500/60 shadow-[0_0_10px_rgba(244,63,94,0.3)]">
                850215-1234567
                <span className="absolute inset-0 flex items-center justify-center text-[9px] font-mono font-bold text-rose-400">
                  REDACTED
                </span>
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-300">
              <span className="font-mono text-slate-500 w-12 text-[10px]">LINE 15</span>
              <span>계좌번호:</span>
              <span className="relative px-2 py-0.5 bg-black rounded text-transparent font-mono select-none border border-rose-500/60 shadow-[0_0_10px_rgba(244,63,94,0.3)]">
                국민은행 940201-01-583921
                <span className="absolute inset-0 flex items-center justify-center text-[9px] font-mono font-bold text-rose-400">
                  REDACTED
                </span>
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-300">
              <span className="font-mono text-slate-500 w-12 text-[10px]">LINE 16</span>
              <span>주소: 서울특별시 서초구 서초대로 396,</span>
              <span className="relative px-2 py-0.5 bg-black rounded text-transparent font-mono select-none border border-amber-500/60 shadow-[0_0_10px_rgba(245,158,11,0.3)]">
                102동 1504호
                <span className="absolute inset-0 flex items-center justify-center text-[9px] font-mono font-bold text-amber-400">
                  CUSTOM BOX
                </span>
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">마스킹 컬러 스타일</span>
            <span className="text-amber-300 font-bold">SOLID BLACKOUT (0x000000)</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">선택 영역</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">4 BLOCKS</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-amber-300">차폐 정밀도</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">SUB-PIXEL</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">미리보기 레이어</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">SMOOTH PREVIEW</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] RedactPdfUnderlyingPurgeViewer
 * - 텍스트: 단순 검은 박스 오버레이 ❌ ➔ 실제 하부 텍스트 바이너리 스트림 100% 영구 소거.
 * - 시각화: 검은 사각형 아래 숨겨진 글리프를 투명화해도 실제 텍스트 데이터가 전혀 남지 않는 포렌식 증명 (Ctrl+A 복사 불가)
 */
export const RedactPdfUnderlyingPurgeViewer: React.FC = () => {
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
          <DatabaseZap className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            BINARY STREAM DESTRUCTION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          TEXT LAYER REMOVED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-cyan-400" />
              포렌식 검증: 단순 가림 vs 텍스트 레이어 제거
            </span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
              ANTI-DECOY
            </span>
          </div>

          {/* 비교 매트릭스 */}
          <div className="grid grid-cols-2 gap-2 my-auto">
            {/* 일반 툴 (취약) */}
            <div className="p-2.5 rounded-xl bg-rose-500/5 border border-rose-500/20 space-y-1.5">
              <div className="text-[10px] font-bold text-rose-400 flex items-center justify-between">
                <span>일반 단순 가림 ❌</span>
                <span className="text-[9px] font-mono text-rose-300">취약</span>
              </div>
              <div className="text-[10px] text-slate-300 space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-400">하부 텍스트:</span>
                  <span className="text-rose-400 font-mono">그대로 잔존</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Ctrl+A 복사:</span>
                  <span className="text-rose-400 font-mono">복사 가능 ⚠️</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">PDF 투명화:</span>
                  <span className="text-rose-400 font-mono">글자 노출됨</span>
                </div>
              </div>
            </div>

            {/* 안티그래비티 영구 소거 */}
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/40 space-y-1.5">
              <div className="text-[10px] font-bold text-cyan-300 flex items-center justify-between">
                <span>완전 바이너리 소거 ✅</span>
                <span className="text-[9px] font-mono text-cyan-300">무결</span>
              </div>
              <div className="text-[10px] text-slate-200 space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-400">하부 스트림:</span>
                  <span className="text-cyan-400 font-mono font-bold">REDACTED</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Ctrl+A 복사:</span>
                  <span className="text-emerald-400 font-mono font-bold">복사 불가</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">포렌식 복구:</span>
                  <span className="text-emerald-400 font-mono font-bold">물리적 0%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">/Contents 스트림 연산자</span>
            <span className="text-cyan-400 font-bold">Tj / TJ 스트림 문자 완전 절단</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">스트림 소거율</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">100.0% PURGED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-cyan-300">복구 가능성</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">0.00% (IRREVERSIBLE)</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">검증 등급</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">DOD 5220.22-M</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] RedactPdfMetadataCleanViewer
 * - 텍스트: 이전 수정 히스토리(Incremental Updates) 및 주석/메타데이터 포렌식 퍼지.
 * - 시각화: /Author, /CreationDate, /PieceInfo 딕셔너리 및 이전 버전 복원용 고스트 바이트 완전 제거
 */
export const RedactPdfMetadataCleanViewer: React.FC = () => {
  const sanitizedItems = [
    { title: '문서 작성자 및 기기 정보 (/Author, /Creator)', status: 'DELETED' },
    { title: '수정 전 구버전 캐시 (Incremental Update Records)', status: 'PURGED' },
    { title: '문서 내부 책갈피 및 주석 레이어 (/Annots)', status: 'STRIPPED' },
    { title: '임베디드 썸네일 및 임시 메타데이터 (/PieceInfo)', status: 'CLEARED' },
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
          <Trash2 className="w-3.5 h-3.5 text-purple-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            FORENSIC METADATA SCRUBBER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          HISTORICAL GHOST DATA ZEROED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
              메타데이터 및 히스토리 포렌식 세척
            </span>
            <span className="font-mono text-[10px] text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/30">
              SCRUB SUCCESS
            </span>
          </div>

          {/* 세척 항목 리스트 */}
          <div className="space-y-1.5 my-auto">
            {sanitizedItems.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5"
              >
                <span className="text-[11px] text-slate-300 font-medium truncate max-w-[260px]">
                  {item.title}
                </span>
                <span className="font-mono text-[10px] font-bold text-purple-300 bg-purple-500/20 px-2 py-0.5 rounded border border-purple-500/30">
                  {item.status}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">누출 취약점 메타데이터</span>
            <span className="text-purple-300 font-bold">민감 정보 마스킹 완료</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">삭제 메타데이터</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">32 NODES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">구버전 기록</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">No Permanent StorageLEFT</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">포렌식 방어</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">MAX GRADE</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] RedactPdfInstantExportViewer
 * - 텍스트: 비식별화 및 개인정보보호법 완벽 준수 무결점 PDF 즉시 사출.
 * - 시각화: 법적 비식별화 보증서, 원클릭 다운로드, ISO 32000-1 표준 사출
 */
export const RedactPdfInstantExportViewer: React.FC = () => {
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
          <FileCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            CLEAN REDACTED PDF READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          GDPR & HIPAA COMPLIANT
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              인사기록부_비식별화_완료.pdf
            </span>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/40 font-bold">
              SANITIZED
            </span>
          </div>

          {/* 인증 배지 및 스펙 */}
          <div className="space-y-2 py-1">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                개인정보보호법 비식별 조치 가이드라인
              </span>
              <span className="font-mono font-bold text-emerald-400">PASSED</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Lock className="w-3.5 h-3.5 text-cyan-400" />
                하부 텍스트 바이너리 완전 절단
              </span>
              <span className="font-mono font-bold text-cyan-400">VERIFIED</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Trash2 className="w-3.5 h-3.5 text-purple-400" />
                문서 메타데이터 및 포렌식 히스토리
              </span>
              <span className="font-mono font-bold text-purple-400">CLEANED</span>
            </div>
          </div>

          <div className="pt-2">
            <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs tracking-wider shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer">
              <Download className="w-4 h-4" />
              비식별화 PDF 원클릭 다운로드
            </button>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">처리 시간</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">HTTPS · ~1H</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">보관 정책</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">~1시간 후 삭제</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">표준 호환성</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">ISO 32000-1</div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 🧱 ALIAS EXPORTS FOR RUNTIME RESILIENCE
// ============================================================================
export const RedactPdfExportViewer = RedactPdfInstantExportViewer;
export const RedactPdfScanViewer = RedactPdfPatternScanViewer;
export const RedactPdfBoxViewer = RedactPdfInteractiveBoxViewer;
export const RedactPdfPurgeViewer = RedactPdfUnderlyingPurgeViewer;
export const RedactPdfCleanViewer = RedactPdfMetadataCleanViewer;
