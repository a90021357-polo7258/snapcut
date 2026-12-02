// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/ProtectPdfViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR protect-pdf
// Injected by: Antigravity Universal PDF Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldAlert, 
  Lock, 
  KeyRound, 
  FileText, 
  Download, 
  CheckCircle2, 
  ShieldCheck, 
  Sliders, 
  Printer, 
  Copy, 
  FileEdit, 
  Cpu 
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] ProtectPdfMountInspectViewer
 * - 텍스트: 무방비 노출 원본 PDF 보안 격리 마운트 및 보안 취약점 진단.
 * - 시각화: 2026_기업회계감사보고서.pdf (18 Pages, 6.2 MB) 암호화 부재 및 열람/복사/인쇄 무제한 노출 감지
 */
export const ProtectPdfMountInspectViewer: React.FC = () => {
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
            VULNERABILITY INSPECTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          UNENCRYPTED : HIGH EXPOSURE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-rose-400" />
              2026_기업회계감사보고서_대외비.pdf
            </span>
            <span className="font-mono text-[10px] text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/30">
              NO CIPHER
            </span>
          </div>

          {/* 취약점 체크 리스트 */}
          <div className="space-y-1.5 my-auto">
            <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-[11px] text-slate-300 font-medium">열람 비밀번호 (User Pass)</span>
              <span className="font-mono text-[10px] text-rose-400 font-bold bg-rose-500/20 px-2 py-0.5 rounded border border-rose-500/30">
                미설정 (누구나 열람)
              </span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-[11px] text-slate-300 font-medium">인쇄 권한 (Print Permission)</span>
              <span className="font-mono text-[10px] text-amber-400 font-bold bg-amber-500/20 px-2 py-0.5 rounded border border-amber-500/30">
                제한 없음 (고화질 인쇄 가능)
              </span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-[11px] text-slate-300 font-medium">텍스트 복사 및 추출</span>
              <span className="font-mono text-[10px] text-amber-400 font-bold bg-amber-500/20 px-2 py-0.5 rounded border border-amber-500/30">
                제한 없음 (무단 복사 가능)
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">보안 등급 계측</span>
            <span className="text-rose-400 font-bold">LEVEL 0 (IMMEDIATE LOCK NEEDED)</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">문서 용량</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">6.2 MB (18 P)</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-rose-300">현재 암호화</div>
          <div className="text-xs font-black font-mono text-rose-400 mt-0.5">NONE (0-BIT)</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">스캔 방식</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">SERVER ENGINE</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] ProtectPdfCipherConfigViewer
 * - 텍스트: 군사급 256-bit AES 알고리즘 및 듀얼 비밀번호 설정.
 * - 시각화: 열람 암호(User Password) 및 관리자 권한 암호(Owner Password) 256-bit AES (R=6) 설정 UI
 */
export const ProtectPdfCipherConfigViewer: React.FC = () => {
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
            MILITARY-GRADE 256-BIT AES
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          AES-256 (REV 6)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              듀얼 비밀번호 보안 세팅
            </span>
            <span className="font-mono text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/30">
              FIPS 140-2 LEVEL
            </span>
          </div>

          {/* 듀얼 패스워드 입력 박스 */}
          <div className="space-y-2.5 my-auto">
            <div className="p-2 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-slate-300 font-bold flex items-center gap-1.5">
                  <Lock className="w-3 h-3 text-blue-400" />
                  문서 열람 암호 (User Password)
                </span>
                <span className="font-mono text-emerald-400 font-bold">강력 (14자)</span>
              </div>
              <div className="flex items-center justify-between px-2 py-1 rounded bg-black/60 border border-white/5 font-mono text-xs text-blue-300">
                <span>••••••••••••••</span>
                <span className="text-[9px] text-slate-500">열람 시 필수 요구</span>
              </div>
            </div>

            <div className="p-2 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-slate-300 font-bold flex items-center gap-1.5">
                  <KeyRound className="w-3 h-3 text-purple-400" />
                  관리자 권한 암호 (Owner Password)
                </span>
                <span className="font-mono text-purple-400 font-bold">인쇄/복사 제어</span>
              </div>
              <div className="flex items-center justify-between px-2 py-1 rounded bg-black/60 border border-white/5 font-mono text-xs text-purple-300">
                <span>••••••••••••••••</span>
                <span className="text-[9px] text-slate-500">권한 수정 락온</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">키 스트레칭 알고리즘</span>
            <span className="text-blue-400 font-bold">PBKDF2 (100,000 ITERATIONS)</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">암호화 모드</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">AES-256 R6</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">호환성</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">Acrobat X 이상</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">무차별 대입 방어</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">10^77 COMBOS</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] ProtectPdfPermissionGateViewer
 * - 텍스트: 접근 권한 세부 제어 (인쇄 금지, 텍스트 복사 금지, 수정 방지).
 * - 시각화: 4대 권한 토글 (인쇄, 복사, 폼 입력, 주석) 락온 매트릭스
 */
export const ProtectPdfPermissionGateViewer: React.FC = () => {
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
          <Sliders className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            GRANULAR ACCESS GATE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          4 PERMISSIONS LOCKED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              문서 조작 권한 잠금 매트릭스
            </span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
              P-FLAG: 0xFFFFF0C0
            </span>
          </div>

          {/* 권한 그리드 */}
          <div className="grid grid-cols-2 gap-2 my-auto">
            <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Printer className="w-3.5 h-3.5 text-rose-400" />
                <span>문서 인쇄 (Print)</span>
              </div>
              <span className="font-mono text-[9px] font-bold text-rose-400 bg-rose-500/20 px-1.5 py-0.5 rounded border border-rose-500/30">
                LOCKED
              </span>
            </div>

            <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Copy className="w-3.5 h-3.5 text-rose-400" />
                <span>텍스트/그림 복사</span>
              </div>
              <span className="font-mono text-[9px] font-bold text-rose-400 bg-rose-500/20 px-1.5 py-0.5 rounded border border-rose-500/30">
                BLOCKED
              </span>
            </div>

            <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <FileEdit className="w-3.5 h-3.5 text-rose-400" />
                <span>페이지/내용 수정</span>
              </div>
              <span className="font-mono text-[9px] font-bold text-rose-400 bg-rose-500/20 px-1.5 py-0.5 rounded border border-rose-500/30">
                DENIED
              </span>
            </div>

            <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>화면 낭독 접근성</span>
              </div>
              <span className="font-mono text-[9px] font-bold text-cyan-300 bg-cyan-500/20 px-1.5 py-0.5 rounded border border-cyan-500/30">
                ALLOWED
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">스크린샷 차단 플래그</span>
            <span className="text-cyan-400 font-bold">DRM METADATA SECURED</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">인쇄 차단</div>
          <div className="text-xs font-black font-mono text-rose-400 mt-0.5">DISALLOWED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-cyan-300">복사 방지</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">ACCESS LOCKED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">접근성 지원</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">WCAG 2.1</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] ProtectPdfCryptoStreamViewer
 * - 텍스트: /Encrypt 표준 딕셔너리 바이너리 인코딩 및 스트림 암호화 검증.
 * - 시각화: 바이너리 객체 스트림 암호화(Ciphertext) 변환 및 해시 체크
 */
export const ProtectPdfCryptoStreamViewer: React.FC = () => {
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
            STREAM CIPHER INJECTION
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          AES STREAM ENCRYPTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              바이너리 스트림 암호화 검증
            </span>
            <span className="font-mono text-[10px] text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/30">
              OBJECT STREAMS CIPHER
            </span>
          </div>

          {/* 스트림 암호화 터미널 박스 */}
          <div className="space-y-1.5 my-auto font-mono text-[10px]">
            <div className="p-2 rounded-xl bg-black/60 border border-white/5 space-y-1 text-slate-300">
              <div className="flex justify-between text-purple-300">
                <span>&lt;&lt; /Filter /Standard /V 5 /R 6 /Length 256 &gt;&gt;</span>
                <span className="text-emerald-400">INJECTED</span>
              </div>
              <div className="text-slate-400 text-[9px]">
                /O &lt;9F83A201C4829B71...&gt; (Owner Validation Token)
              </div>
              <div className="text-slate-400 text-[9px]">
                /U &lt;4E12F899A312C091...&gt; (User Hash Key Digest)
              </div>
            </div>

            <div className="flex items-center justify-between px-2 py-1.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-200">
              <span>본문 스트림 암호화 상태:</span>
              <span className="font-bold text-emerald-400">ALL STREAMS ENCRYPTED</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">메타데이터 암호화 여부</span>
            <span className="text-purple-300 font-bold">/EncryptMetadata true</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">암호화 객체</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">142 OBJECTS</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">인코딩 오버헤드</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">+4.8 KB</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">처리 속도</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">0.05s INSTANT</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] ProtectPdfInstantExportViewer
 * - 텍스트: 256-bit AES 암호화 및 권한 잠금 완결 PDF 즉시 사출.
 * - 시각화: 군사급 암호화 잠금 배지, 원클릭 사출 다운로드
 */
export const ProtectPdfInstantExportViewer: React.FC = () => {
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
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ENCRYPTED PDF READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          256-BIT AES SECURED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-emerald-400" />
              기업회계감사보고서_보안잠금_완료.pdf
            </span>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/40 font-bold">
              PROTECTED
            </span>
          </div>

          {/* 인증 배지 및 스펙 */}
          <div className="space-y-2 py-1">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                군사급 256-bit AES 알고리즘 적용
              </span>
              <span className="font-mono font-bold text-emerald-400">ACTIVE</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Printer className="w-3.5 h-3.5 text-rose-400" />
                인쇄 및 내용 무단 복사 효과적 예방
              </span>
              <span className="font-mono font-bold text-rose-400">RESTRICTED</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <KeyRound className="w-3.5 h-3.5 text-cyan-400" />
                열람 비밀번호 요구 락온
              </span>
              <span className="font-mono font-bold text-cyan-400">ENABLED</span>
            </div>
          </div>

          <div className="pt-2">
            <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs tracking-wider shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer">
              <Download className="w-4 h-4" />
              보안 암호화 PDF 다운로드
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
          <div className="text-[9px] font-mono text-blue-300">국제 표준</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">ISO 32000-2</div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 🧱 ALIAS EXPORTS FOR RUNTIME RESILIENCE
// ============================================================================
export const ProtectPdfExportViewer = ProtectPdfInstantExportViewer;
export const ProtectPdfInspectViewer = ProtectPdfMountInspectViewer;
export const ProtectPdfCipherViewer = ProtectPdfCipherConfigViewer;
export const ProtectPdfGateViewer = ProtectPdfPermissionGateViewer;
export const ProtectPdfStreamViewer = ProtectPdfCryptoStreamViewer;
