// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/UnlockPdfViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR unlock-pdf
// Injected by: Antigravity Universal PDF Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Unlock, 
  Lock, 
  KeyRound, 
  FileText, 
  Download, 
  CheckCircle2, 
  ShieldCheck, 
  ShieldOff, 
  FileCheck, 
  Sparkles, 
  Cpu, 
  Printer 
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] UnlockPdfChallengeScanViewer
 * - 텍스트: 암호화된 PDF 파일 보안 격리 마운트 및 /Encrypt 딕셔너리 구조 감지.
 * - 시각화: 잠긴 문서(보안계약서_암호화.pdf, 8 Pages, 3.4 MB) AES-256 R6 암호 챌린지 감지
 */
export const UnlockPdfChallengeScanViewer: React.FC = () => {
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
          <Lock className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ENCRYPTED PDF DETECTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          PASSWORD CHALLENGE FOUND
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-amber-400" />
              2026_기술용역계약서_암호잠금.pdf
            </span>
            <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              LOCKED
            </span>
          </div>

          {/* 잠금 상태 카드 */}
          <div className="space-y-1.5 my-auto">
            <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-[11px] text-slate-300 font-medium">암호화 알고리즘</span>
              <span className="font-mono text-[10px] text-amber-300 font-bold bg-amber-500/20 px-2 py-0.5 rounded border border-amber-500/30">
                AES-256 (Revision 6)
              </span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-[11px] text-slate-300 font-medium">열람 제한 상태</span>
              <span className="font-mono text-[10px] text-rose-400 font-bold bg-rose-500/20 px-2 py-0.5 rounded border border-rose-500/30">
                비밀번호 입력 대기
              </span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-[11px] text-slate-300 font-medium">적용된 권한 제한</span>
              <span className="font-mono text-[10px] text-slate-400 bg-black/50 px-2 py-0.5 rounded border border-white/10">
                인쇄 금지, 복사 금지
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">/Encrypt 딕셔너리 분석</span>
            <span className="text-amber-300 font-bold">READY FOR PDF UNLOCK</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">분석 속도</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">0.03s INSTANT</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-amber-300">잠금 강도</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">256-BIT AES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">보안 환경</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">SECURE HTTPS</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] UnlockPdfKeyAuthViewer
 * - 텍스트: 사용자 암호 입력 및 로컬 보안 격리 즉시 검증.
 * - 시각화: 원본 영구 저장 없음 브라우저 내부 키 유도 및 암호 인증 성공 애니메이션
 */
export const UnlockPdfKeyAuthViewer: React.FC = () => {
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
          <KeyRound className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SERVER KEY DERIVATION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide flex items-center gap-1.5">
          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
          KEY AUTHENTICATED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              서버 키 유도 및 비밀번호 검증
            </span>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
              HASH MATCHED
            </span>
          </div>

          {/* 인증 인터페이스 */}
          <div className="space-y-2 my-auto">
            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-1.5">
              <div className="flex justify-between text-[10px]">
                <span className="text-slate-400">입력된 비밀번호:</span>
                <span className="text-emerald-400 font-mono font-bold">인증 일치 (Valid)</span>
              </div>
              <div className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-black/60 border border-emerald-500/40 font-mono text-xs text-white">
                <span className="tracking-widest">••••••••••••</span>
                <span className="text-[10px] text-emerald-400 font-bold">DECRYPT KEY READY</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono px-1">
              <span className="text-slate-400">복호화 키 스트림</span>
              <span className="text-blue-400">AES-256 KEY DEDUCED</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">서버 데이터 전송</span>
            <span className="text-emerald-400 font-bold">HTTPS 전송 · 약 1시간 후 자동 삭제</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">검증 시간</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">HTTPS · ~1H</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">보안 수준</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">HTTPS · 1H DELETE</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">키 스트레칭</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">PBKDF2 DONE</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] UnlockPdfStripSecurityViewer
 * - 텍스트: /Encrypt 딕셔너리 및 보안 핸들러 스트립(Strip), 모든 권한 제약 해제.
 * - 시각화: 인쇄 금지, 복사 금지, 수정 제한 플래그를 완전 해제하고 자유 조작 허용 상태로 전환
 */
export const UnlockPdfStripSecurityViewer: React.FC = () => {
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
          <ShieldOff className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            RESTRICTION STRIP ENGINE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          ALL PERMISSIONS UNLOCKED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              문서 보안 제약 완전 해제 상태
            </span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
              STRIPPED
            </span>
          </div>

          {/* 해제 상태 그리드 */}
          <div className="grid grid-cols-2 gap-2 my-auto">
            <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between">
              <span className="text-xs text-slate-300">인쇄 제한</span>
              <span className="font-mono text-[9px] font-bold text-emerald-400 bg-emerald-500/20 px-1.5 py-0.5 rounded border border-emerald-500/30">
                UNRESTRICTED
              </span>
            </div>
            <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between">
              <span className="text-xs text-slate-300">텍스트 복사</span>
              <span className="font-mono text-[9px] font-bold text-emerald-400 bg-emerald-500/20 px-1.5 py-0.5 rounded border border-emerald-500/30">
                ALLOWED
              </span>
            </div>
            <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between">
              <span className="text-xs text-slate-300">페이지 편집</span>
              <span className="font-mono text-[9px] font-bold text-emerald-400 bg-emerald-500/20 px-1.5 py-0.5 rounded border border-emerald-500/30">
                ENABLED
              </span>
            </div>
            <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between">
              <span className="text-xs text-slate-300">주석 및 서명</span>
              <span className="font-mono text-[9px] font-bold text-emerald-400 bg-emerald-500/20 px-1.5 py-0.5 rounded border border-emerald-500/30">
                PERMITTED
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">/Encrypt 엔트리 제거</span>
            <span className="text-cyan-400 font-bold">TRAILER /Encrypt PURGED</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">권한 상태</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">FULL ACCESS</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-cyan-300">딕셔너리 소거</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">CLEAN STRIPPED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">재잠금 위험</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">0.00% FREE</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] UnlockPdfLosslessStreamViewer
 * - 텍스트: 원본 텍스트/이미지 스트림 무손실 복원 및 복호화 무결성 체크.
 * - 시각화: 재인코딩 없는 원본 글리프 100% 보존 복원 및 크로스레퍼런스(xref) 재색인
 */
export const UnlockPdfLosslessStreamViewer: React.FC = () => {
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
          <Cpu className="w-3.5 h-3.5 text-purple-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PDF STREAM RESTORER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          ORIGINAL STREAM RECOVERY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              복호화 바이너리 무결성 검증
            </span>
            <span className="font-mono text-[10px] text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/30">
              XREF REBUILT
            </span>
          </div>

          {/* 무손실 복원 정보 */}
          <div className="space-y-1.5 my-auto font-mono text-[10px]">
            <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5 space-y-1 text-slate-300">
              <div className="flex justify-between">
                <span>텍스트 글리프 스트림:</span>
                <span className="text-emerald-400 font-bold">100.0% 손실 없음</span>
              </div>
              <div className="flex justify-between">
                <span>임베디드 이미지 해상도:</span>
                <span className="text-emerald-400 font-bold">300 DPI 원본 보존</span>
              </div>
              <div className="flex justify-between">
                <span>벡터 아트워크 / 경로:</span>
                <span className="text-emerald-400 font-bold">무변형 복구</span>
              </div>
            </div>

            <div className="flex items-center justify-between px-2 py-1 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-200">
              <span>바이너리 해독 검증:</span>
              <span className="font-bold text-emerald-400">0 BIT CORRUPTION</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">재인코딩 유무</span>
            <span className="text-purple-300 font-bold">NO RE-ENCODING (순수 복호화)</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">화질 손실률</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">DIRECT COPY</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">복원 속도</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">0.03s INSTANT</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">오브젝트 복구</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">142/142 NODES</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] UnlockPdfInstantExportViewer
 * - 텍스트: 암호 및 권한 제한이 영구 해제된 클린 PDF 즉시 사출.
 * - 시각화: 자유 열람/인쇄/복사 가능 인증, 원클릭 사출 다운로드
 */
export const UnlockPdfInstantExportViewer: React.FC = () => {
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
            UNLOCKED CLEAN PDF READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          PASSWORD PERMANENTLY REMOVED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Unlock className="w-4 h-4 text-emerald-400" />
              기술용역계약서_잠금해제_완료.pdf
            </span>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/40 font-bold">
              UNRESTRICTED
            </span>
          </div>

          {/* 인증 배지 및 스펙 */}
          <div className="space-y-2 py-1">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                열람 암호 입력창 해제 완료
              </span>
              <span className="font-mono font-bold text-emerald-400">FREE OPEN</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Printer className="w-3.5 h-3.5 text-cyan-400" />
                모든 뷰어/기기에서 인쇄 및 복사 허용
              </span>
              <span className="font-mono font-bold text-cyan-400">PERMITTED</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                ISO 32000-1 표준 PDF 규격 호환
              </span>
              <span className="font-mono font-bold text-emerald-400">STANDARD</span>
            </div>
          </div>

          <div className="pt-2">
            <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs tracking-wider shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer">
              <Download className="w-4 h-4" />
              잠금 해제 PDF 즉시 다운로드
            </button>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">복호화 시간</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">HTTPS · ~1H</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">서버 데이터 누출</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">~1시간 후 삭제</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">재잠금 상태</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">UNLOCKED</div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 🧱 ALIAS EXPORTS FOR RUNTIME RESILIENCE
// ============================================================================
export const UnlockPdfExportViewer = UnlockPdfInstantExportViewer;
export const UnlockPdfChallengeViewer = UnlockPdfChallengeScanViewer;
export const UnlockPdfAuthViewer = UnlockPdfKeyAuthViewer;
export const UnlockPdfStripViewer = UnlockPdfStripSecurityViewer;
export const UnlockPdfStreamViewer = UnlockPdfLosslessStreamViewer;
