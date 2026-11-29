// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/PdfaConvertViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR pdfa-convert
// Injected by: Antigravity Universal PDF Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Archive, 
  FileText, 
  ShieldAlert, 
  Download, 
  CheckCircle2, 
  ShieldCheck, 
  Type, 
  Award, 
  Cpu, 
  FileCheck 
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] PdfaComplianceAuditViewer
 * - 텍스트: 일반 PDF 문서 보안 격리 마운트 및 ISO 19005-1 규격 위반 요소 감사.
 * - 시각화: 2026_법인등기부등본_공식문서.pdf 외부 폰트 링크, 디바이스 종속 컬러, JS 스크립트 등 비호환 노드 스캔
 */
export const PdfaComplianceAuditViewer: React.FC = () => {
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
            PDF/A COMPLIANCE AUDITOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          NON-ARCHIVAL (3 FLAWS FOUND)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-rose-400" />
              2026_법인등기부등본_공식문서.pdf
            </span>
            <span className="font-mono text-[10px] text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/30">
              AUDIT FAILED
            </span>
          </div>

          {/* 비호환 항목 리스트 */}
          <div className="space-y-1.5 my-auto">
            <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-[11px] text-slate-300 font-medium">외부 링크 폰트 (Unembedded)</span>
              <span className="font-mono text-[10px] text-rose-400 font-bold bg-rose-500/20 px-2 py-0.5 rounded border border-rose-500/30">
                NanumGothic (미임베드)
              </span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-[11px] text-slate-300 font-medium">ICC Output Intent 프로파일</span>
              <span className="font-mono text-[10px] text-amber-400 font-bold bg-amber-500/20 px-2 py-0.5 rounded border border-amber-500/30">
                누락됨 (Device Dependent)
              </span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-[11px] text-slate-300 font-medium">동적 요소 및 자바스크립트</span>
              <span className="font-mono text-[10px] text-rose-400 font-bold bg-rose-500/20 px-2 py-0.5 rounded border border-rose-500/30">
                2개 액션 탐지됨 (금지 대상)
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">목표 표준 규격</span>
            <span className="text-emerald-400 font-bold">ISO 19005-1 (PDF/A-1b CONVERSION READY)</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">위반 요소</div>
          <div className="text-xs font-black font-mono text-rose-400 mt-0.5">3 ITEMS</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-amber-300">폰트 무결성</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">PARTIAL</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">감사 속도</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">HTTPS · ~1H</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] PdfaFontEmbedMatrixViewer
 * - 텍스트: 미임베디드 서체 100% 임베딩 및 ToUnicode CMap 맵핑.
 * - 시각화: CIDFont 글리프를 파일 내부에 물리적으로 영구 포함시켜 100년 후에도 동일하게 렌더링되도록 동결
 */
export const PdfaFontEmbedMatrixViewer: React.FC = () => {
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
          <Type className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            FONT GLYPH EMBED MATRIX
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          FONTS EMBEDDED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              서체 전체 임베딩 & CMap 매핑 상태
            </span>
            <span className="font-mono text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/30">
              CID-KEYED FONTS
            </span>
          </div>

          {/* 서체 임베딩 리스트 */}
          <div className="space-y-1.5 my-auto font-mono text-[10px]">
            <div className="flex justify-between items-center p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-slate-200">NanumGothic-Bold (Subset)</span>
              <span className="text-emerald-400 font-bold">EMBEDDED (ToUnicode OK)</span>
            </div>
            <div className="flex justify-between items-center p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-slate-200">Pretendard-Medium (Full Glyph)</span>
              <span className="text-emerald-400 font-bold">EMBEDDED (CIDFontType2)</span>
            </div>
            <div className="flex justify-between items-center p-2 rounded-xl bg-white/[0.03] border border-white/5">
              <span className="text-slate-200">Helvetica-Oblique</span>
              <span className="text-emerald-400 font-bold">EMBEDDED (ISO Standard)</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">시스템 폰트 의존도</span>
            <span className="text-blue-400 font-bold">SELF-CONTAINED ARCHIVE</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">임베딩 서체</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">3 FONTS</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">유니코드 CMap</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">CMAP MAPPED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">가독 보존</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">FOREVER</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] PdfaColorProfileSealViewer
 * - 텍스트: 장치 독립적 sRGB / Fogra39 ICC Output Intent 컬러 프로파일 영구 각인.
 * - 시각화: 기기나 모니터가 바뀌어도 원본 색상이 왜곡되지 않도록 OutputIntent 사전 주입
 */
export const PdfaColorProfileSealViewer: React.FC = () => {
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
          <Award className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ICC OUTPUT INTENT SEAL
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          DEVICE INDEPENDENT COLOR
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              ICC 색상 프로파일 주입 상태
            </span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
              sRGB v4 / GTS_PDFA1
            </span>
          </div>

          {/* 프로파일 세부 정보 */}
          <div className="space-y-1.5 my-auto font-mono text-[10px]">
            <div className="p-2 rounded-xl bg-black/60 border border-white/5 space-y-1 text-slate-300">
              <div className="text-cyan-300">/OutputIntents [ &lt;&lt; /Type /OutputIntent /S /GTS_PDFA1 ... &gt;&gt; ]</div>
              <div className="text-slate-400">/OutputConditionIdentifier (sRGB IEC61966-2.1)</div>
              <div className="text-emerald-400 font-bold">장치 독립적 색재현 보증 (Delta E &lt; 0.5)</div>
            </div>

            <div className="flex items-center justify-between px-2 py-1 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-200">
              <span>투명도(Transparency) 처리:</span>
              <span className="font-bold text-emerald-400">FLATTENED (PDF/A-1b 준수)</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">모니터/프린터 왜곡</span>
            <span className="text-cyan-400 font-bold">ICC COLOR PRESERVED</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">색공간</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">sRGB IEC61966</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-cyan-300">투명도 평탄화</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">COMPLIANT</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">표준 적합</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">ISO 19005-1</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] PdfaXmpMetadataViewer
 * - 텍스트: ISO 19005-1 필수 XMP 메타데이터 스키마 및 검증 플래그 주입.
 * - 시각화: pdfaExtension 및 pdfaProperty 메타데이터 블록 영구 주입
 */
export const PdfaXmpMetadataViewer: React.FC = () => {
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
            XMP ARCHIVE SCHEMA INJECTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono text-[10px] font-black tracking-wide">
          pdfaSchema: B (LEVEL 1B)
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-purple-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide">
              XMP 메타데이터 스키마 각인
            </span>
            <span className="font-mono text-[10px] text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/30">
              RDF/XML FORMAT
            </span>
          </div>

          {/* XMP 메타데이터 터미널 */}
          <div className="space-y-1.5 my-auto font-mono text-[10px]">
            <div className="p-2 rounded-xl bg-black/60 border border-white/5 space-y-1 text-slate-300">
              <div className="text-purple-300">&lt;pdfaid:part&gt;1&lt;/pdfaid:part&gt;</div>
              <div className="text-purple-300">&lt;pdfaid:conformance&gt;B&lt;/pdfaid:conformance&gt;</div>
              <div className="text-slate-400">&lt;xmp:CreateDate&gt;2026-10-25T18:30:00+09:00&lt;/xmp:CreateDate&gt;</div>
            </div>

            <div className="flex items-center justify-between px-2 py-1 rounded bg-purple-500/10 border border-purple-500/20 text-purple-200">
              <span>베라PDF(VeraPDF) 검증기 규격:</span>
              <span className="font-bold text-emerald-400">ISO ARCHIVE READY</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono">
            <span className="text-slate-400">공공기관 제출 적합도</span>
            <span className="text-purple-300 font-bold">GOVERNMENT ARCHIVE CERTIFIED</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">규격 레벨</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">PDF/A-1b</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-purple-300">메타데이터</div>
          <div className="text-xs font-black font-mono text-purple-400 mt-0.5">XMP RDF</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">보존 기간</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">100+ YEARS</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] PdfaInstantExportViewer
 * - 텍스트: 공공기관/법원 영구 보관용 ISO 19005-1 공인 PDF/A-1b 무결점 문서 즉시 사출.
 * - 시각화: PDF/A 국제 표준 공인 리본 마크, 원클릭 사출 다운로드
 */
export const PdfaInstantExportViewer: React.FC = () => {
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
            ISO 19005-1 PDF/A-1B READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          ARCHIVE GRADE CERTIFIED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Archive className="w-4 h-4 text-emerald-400" />
              법인등기부등본_PDFA1b_영구보관용.pdf
            </span>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/40 font-bold">
              PDF/A-1b
            </span>
          </div>

          {/* 인증 배지 및 스펙 */}
          <div className="space-y-2 py-1">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                서체 임베딩 및 CMap 매핑 적용
              </span>
              <span className="font-mono font-bold text-emerald-400">EMBEDDED</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Award className="w-3.5 h-3.5 text-cyan-400" />
                sRGB ICC Output Intent 색상 고정
              </span>
              <span className="font-mono font-bold text-cyan-400">LOCKED</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                공공기관/법원/도서관 영구보존 규격
              </span>
              <span className="font-mono font-bold text-emerald-400">ISO 19005-1</span>
            </div>
          </div>

          <div className="pt-2">
            <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs tracking-wider shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer">
              <Download className="w-4 h-4" />
              PDF/A-1b 표준 문서 다운로드
            </button>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">보존 보증</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">PERMANENT</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-cyan-300">국제 규격</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">ISO 19005-1</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">처리 시간</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">HTTPS · ~1H</div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 🧱 ALIAS EXPORTS FOR RUNTIME RESILIENCE
// ============================================================================
export const PdfaConvertExportViewer = PdfaInstantExportViewer;
export const PdfaAuditViewer = PdfaComplianceAuditViewer;
export const PdfaFontViewer = PdfaFontEmbedMatrixViewer;
export const PdfaProfileViewer = PdfaColorProfileSealViewer;
export const PdfaMetadataViewer = PdfaXmpMetadataViewer;
