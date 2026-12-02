// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/FlattenPdfViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR flatten-pdf
// Injected by: Antigravity Universal PDF Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileCheck2, 
  FileText, 
  Layers, 
  CheckCircle2, 
  Download, 
  Lock, 
  ShieldCheck, 
  Sliders, 
  Sparkles,
  Cpu
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] FlattenPdfFormDetectViewer
 * - 텍스트: 대화형 AcroForm 필드 및 서명 위젯 구조 스캔.
 * - 시각화: 6페이지 법인계약서(4.8 MB) 0.04s 보안 격리 스캔 및 18개 입력 필드(텍스트 12, 체크 4, 서명 2) 감지
 */
export const FlattenPdfFormDetectViewer: React.FC = () => {
  const formFields = [
    { name: '대표자 성명 (Text)', val: '홍길동', status: 'EDITABLE' },
    { name: '법인등록번호 (Text)', val: '110111-1234567', status: 'EDITABLE' },
    { name: '개인정보동의 (Check)', val: 'TRUE', status: 'INTERACTIVE' },
    { name: '전자계약인장 (Signature)', val: 'SIGNED', status: 'WIDGET' },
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
          <FileCheck2 className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ACROFORM WIDGET SCANNER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-mono text-[10px] font-black tracking-wide">
          18 DYNAMIC FIELDS DETECTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-blue-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              2026_법인계약서_작성완료_6Pages.pdf
            </span>
            <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              MODIFIABLE FORMS
            </span>
          </div>

          <div className="space-y-1.5 py-1">
            {formFields.map((field) => (
              <div
                key={field.name}
                className="p-2 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between"
              >
                <div>
                  <span className="text-xs font-bold text-white">{field.name}</span>
                  <div className="text-[10px] font-mono text-cyan-300 mt-0.5">입력값: {field.val}</div>
                </div>
                <span className="font-mono text-[9px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  {field.status}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>수정 가능한 대화형 폼 18개 식별 (변조 방지 압착 필요)</span>
            <span className="text-blue-400 font-bold">READY TO FLATTEN</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">폼 필드 수</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">18 WIDGETS</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">인덱싱 속도</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">HTTPS · ~1H</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">네트워크 보안</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">HTTPS · 1H DELETE</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] FlattenPdfInteractiveLayersViewer
 * - 텍스트: 수정 가능한 폼 위젯 vs 평탄화 압착 레이어 시각적 비교.
 * - 시각화: 편집 가능한 커서/파란 폼 박스 ➔ 비가역 배경 벡터 텍스트 압착 토글
 */
export const FlattenPdfInteractiveLayersViewer: React.FC = () => {
  const [isFlattened, setIsFlattened] = useState<boolean>(true);

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutPdfMotionBackground mode="organize" />

      {/* 상단 1줄 컴팩트 툴바 */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Layers className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            FLATTEN SIMULATION COMPARATOR
          </span>
        </div>
        <button
          onClick={() => setIsFlattened(prev => !prev)}
          className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide transition-colors cursor-pointer flex items-center gap-1 shadow-lg"
        >
          {isFlattened ? '평탄화 완료 상태' : '편집 가능 폼 상태'}
        </button>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-amber-400" />
              양식 입력 필드 ➔ 배경 비가역 압착 비교
            </span>
            <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              {isFlattened ? 'IMMUTABLE LOCKED' : 'EDITABLE FORM'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 py-1">
            <div className={`p-2.5 rounded-xl border flex flex-col justify-between transition-all ${
              !isFlattened ? 'border-amber-400 bg-amber-500/20 shadow-md' : 'border-white/10 bg-white/5 opacity-60'
            }`}>
              <div>
                <span className="text-[10px] font-mono text-slate-400">평탄화 전 (수정 가능)</span>
                <div className="text-xs font-bold text-white mt-1">대화형 입력창 활성</div>
              </div>
              <div className="text-[9.5px] font-mono text-amber-300 mt-2 bg-black/40 p-1.5 rounded border border-amber-500/30">
                인풋 박스 클릭 시 커서 깜빡임<br />타인이 내용 임의 수정 가능
              </div>
            </div>

            <div className={`p-2.5 rounded-xl border flex flex-col justify-between transition-all ${
              isFlattened ? 'border-emerald-400 bg-emerald-500/20 shadow-md' : 'border-white/10 bg-white/5 opacity-60'
            }`}>
              <div>
                <span className="text-[10px] font-mono text-emerald-300">평탄화 후 (수정 불가)</span>
                <div className="text-xs font-bold text-white mt-1">배경 벡터 병합 고정</div>
              </div>
              <div className="text-[9.5px] font-mono text-emerald-300 mt-2 bg-black/40 p-1.5 rounded border border-emerald-500/30">
                입력창 테두리 제거<br />문서 본문과 한 몸으로 융합
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>관공서·법원 제출 시 필수 요구되는 읽기 전용 표준 규격</span>
            <span className="text-amber-400 font-bold">COURT-SUBMISSION READY</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">변조 방지율</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">100.0% SECURE</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">레이어 상태</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">FLATTENED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-amber-300">제출용 평탄화</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">VALID (READ-ONLY)</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] FlattenPdfVectorBakeViewer
 * - 텍스트: 300 DPI 벡터 서체 및 폼 그래픽 비가역 베이크.
 * - 시각화: 입력된 텍스트('홍길동', '110111-1234567')가 문서 배경과 100% 융합(Bake)
 */
export const FlattenPdfVectorBakeViewer: React.FC = () => {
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
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            300 DPI VECTOR FUSION BAKER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          VECTOR INTEGRITY
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              서식 텍스트 ➔ 네이티브 PDF 텍스트 연산자 융합
            </span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
              OPERATOR: Tj / TJ
            </span>
          </div>

          <div className="p-3 rounded-xl bg-slate-900 border border-cyan-500/30 space-y-2 my-1">
            <div className="flex justify-between items-center border-b border-white/10 pb-1.5">
              <span className="text-xs text-slate-300">대표자 서명날인란</span>
              <span className="font-mono text-[10px] font-bold text-cyan-300">융합 완료 (Tj)</span>
            </div>
            <div className="text-[11px] font-mono text-white flex items-center justify-between">
              <span>서명자: (주)안티그래비티 대표이사 홍길동</span>
              <span className="font-bold text-emerald-400">[직인 날인됨]</span>
            </div>
            <div className="text-[9px] font-mono text-slate-400">
              화질 저하가 발생하는 비트맵 래스터화가 아닌, 순수 벡터 패스 합성
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>확대 시에도 깨짐 없는 300 DPI 상업 인쇄 선명도 보존</span>
            <span className="text-cyan-400 font-bold">CRYSTAL SHARP</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">합성 방식</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">CLEAN VECTOR</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-cyan-300">인쇄 해상도</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">300 DPI UHD</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">텍스트 선명도</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">SHARP VECTOR</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] FlattenPdfFieldPurgeViewer
 * - 텍스트: AcroForm 딕셔너리 및 대화형 XFA 객체 바이너리 영구 제거.
 * - 시각화: /AcroForm 및 /Annots 위젯 딕셔너리 완전 소거 (변조 가능성 0.00% 차단)
 */
export const FlattenPdfFieldPurgeViewer: React.FC = () => {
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
          <Lock className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            ACROFORM DICTIONARY PURGER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          /AcroForm & /Annots PURGED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-rose-400" />
              대화형 위젯 딕셔너리 바이너리 완전 소거
            </span>
            <span className="font-mono text-[10px] text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/30">
              IMMUTABLE LOCK
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 py-1">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-slate-400">평탄화 전 원본</span>
                <div className="text-sm font-black font-mono text-slate-300 mt-1">4.80 MB</div>
              </div>
              <div className="text-[10px] text-rose-400/80 font-mono mt-2">
                AcroForm 딕셔너리 18개<br />동적 자바스크립트 객체 잔류
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-rose-300">평탄화 완결본</span>
                  <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-rose-500/30 text-rose-300 font-mono">-14%</span>
                </div>
                <div className="text-sm font-black font-mono text-rose-400 mt-1">4.10 MB</div>
              </div>
              <div className="text-[10px] text-emerald-300 font-mono mt-2">
                동적 위젯 평탄화<br />순수 정적 벡터 문서로 잠금
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>모든 PDF 리더에서 수정 버튼이 일체 활성화되지 않음</span>
            <span className="text-rose-400 font-bold">FORM LOCKED</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">소거 위젯</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">18 DICTS</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-rose-300">용량 절감</div>
          <div className="text-xs font-black font-mono text-rose-400 mt-0.5">-0.70 MB</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">보안 잠금</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">FORM LOCKED</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] FlattenPdfInstantExportViewer
 * - 텍스트: 평탄화 완결 수정 불가 정적 PDF 사출 & 다운로드.
 * - 시각화: 평탄화_법인계약서_제출용.pdf (4.1 MB) 원클릭 사출
 */
export const FlattenPdfInstantExportViewer: React.FC = () => {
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
            FLATTEN PIPELINE COMPLETE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          READY FOR LEGAL SUBMISSION
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-9 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex flex-col items-center justify-center shadow-inner">
                <FileText className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <span className="text-sm font-bold text-white tracking-tight">평탄화_법인계약서_제출용.pdf</span>
                <div className="text-[10px] font-mono text-emerald-300">6 Pages · 4.10 MB · Read-Only Locked</div>
              </div>
            </div>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30 font-bold">
              FLATTENED
            </span>
          </div>

          <div className="space-y-1.5 py-1">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                제출용 평탄화 규격
              </span>
              <span className="font-mono font-bold text-emerald-400">PASSED</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Lock className="w-3.5 h-3.5 text-cyan-400" />
                모든 입력창 잠금 상태
              </span>
              <span className="font-mono font-bold text-cyan-400">READ-ONLY LOCKED</span>
            </div>
          </div>

          <div className="pt-2">
            <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs tracking-wider shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer">
              <Download className="w-4 h-4" />
              평탄화 PDF 원클릭 다운로드
            </button>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">처리 속도</div>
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
export const FlattenPdfExportViewer = FlattenPdfInstantExportViewer;
export const FlattenPdfDetectViewer = FlattenPdfFormDetectViewer;
export const FlattenPdfLayersViewer = FlattenPdfInteractiveLayersViewer;
export const FlattenPdfBakeViewer = FlattenPdfVectorBakeViewer;
export const FlattenPdfPurgeViewer = FlattenPdfFieldPurgeViewer;
