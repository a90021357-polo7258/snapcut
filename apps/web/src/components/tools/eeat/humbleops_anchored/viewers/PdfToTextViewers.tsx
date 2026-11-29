import React, { useState } from 'react';
import { 
  FileText, 
  Filter, 
  WrapText, 
  Table, 
  Copy, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  Scan, 
  Scissors, 
  Check, 
  FileCheck 
} from 'lucide-react';

interface ViewerProps {
  toolId?: string;
}

// 탭 0: PDF 텍스트 스트림 스캔
export const PdfToTextViewer0: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-violet-50 border border-violet-200 text-violet-600">
            <Scan className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-bold text-slate-900">PDF 텍스트 스트림 및 폰트 디코딩</h4>
            <p className="text-xs text-slate-500">ToUnicode CMap 테이블을 참조하여 임베딩된 글리프 ID를 유니코드 UTF-8 문자로 복원합니다.</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
          <CheckCircle2 className="w-3.5 h-3.5" /> 텍스트 스트림 디코딩 완료
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-700">고정 PDF 페이지 레이아웃 (12 Pages)</span>
              <span className="text-[11px] px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-mono">텍스트 블록 34개 감지</span>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-4 font-sans text-xs text-slate-600 space-y-2 h-44 overflow-hidden border-dashed relative">
              <div className="text-[10px] text-slate-400 absolute top-2 right-3 font-mono">헤더: 2026 감사보고서</div>
              <h5 className="font-bold text-slate-900 text-sm mt-3">[재무 상태 및 사업 성과 개요]</h5>
              <p>당사는 2026 회계연도 동안 핵심 클라우드 미디어 서비스 부문에서 전년 대비 42%의 매출 성장을 달성하였습니다.</p>
              <div className="text-[10px] text-slate-400 absolute bottom-2 left-1/2 -translate-x-1/2 font-mono">
                - Page 1 of 12 -
              </div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-200 text-[11px] text-slate-500 flex items-center justify-between">
            <span>인식된 총 글자수: <strong>14,250 자</strong></span>
            <span>디코딩 무결성: <strong>99.9%</strong></span>
          </div>
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-slate-900 text-slate-200 flex flex-col justify-between font-mono text-xs">
          <div>
            <div className="flex items-center justify-between mb-3 text-slate-400">
              <span className="font-semibold text-slate-300">원시 텍스트 토큰 스트림</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-violet-400">Raw Stream</span>
            </div>
            <div className="space-y-1.5 bg-slate-950 p-3.5 rounded-lg border border-slate-800 text-slate-400 h-44 overflow-y-auto">
              <div>[BT] /F1 12 Tf 72 712 Td (재무 상태 및 사업 성과 개요) Tj [ET]</div>
              <div>[BT] /F2 10 Tf 72 690 Td (당사는 2026 회계연도 동안 핵심) Tj [ET]</div>
              <div>[BT] /F2 10 Tf 72 676 Td (클라우드 미디어 서비스 부문에서 전년 대비) Tj [ET]</div>
              <div>[BT] /F2 10 Tf 72 662 Td (42%의 매출 성장을 달성하였습니다.) Tj [ET]</div>
              <div className="text-slate-600">[Artifact] /Artifact &lt;&lt; /Type /Pagination &gt;&gt;</div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
            <span>ToUnicode CMap: <strong>매핑 성공</strong></span>
            <span className="text-emerald-400">UTF-8 인코딩 정리</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// 탭 1: 머리글/바닥글 노이즈 필터링
export const PdfToTextViewer1: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-600">
            <Scissors className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-bold text-slate-900">머리글/바닥글 및 반복 페이지 번호 노이즈 제거</h4>
            <p className="text-xs text-slate-500">문장 중간에 끼어드는 'Page 1 of 12', 회사 로고 문구, 장식선을 자동으로 감지하여 소거합니다.</p>
          </div>
        </div>
        <span className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 px-3 py-1 rounded-full">
          노이즈 24건 자동 정제
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 필터링 전 (노이즈 포함) */}
        <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/30">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-rose-800">일반 복사 시 (노이즈 오염)</span>
            <span className="text-[10px] bg-rose-100 text-rose-700 px-2 py-0.5 rounded font-bold">오염됨</span>
          </div>
          <div className="bg-white p-3 rounded-lg border border-rose-200 text-xs font-mono text-slate-600 space-y-2">
            <div className="text-rose-500 line-through text-[10px]">2026 감사보고서 (HumbleOps Lab)</div>
            <div>당사는 2026 회계연도 동안 핵심 클라우드 미디어 서비스 부문에서</div>
            <div className="text-rose-500 line-through text-[10px]">- Page 1 of 12 -</div>
            <div className="text-rose-500 line-through text-[10px]">2026 감사보고서 (HumbleOps Lab)</div>
            <div>전년 대비 42%의 매출 성장을 달성하였습니다.</div>
            <div className="text-rose-500 line-through text-[10px]">- Page 2 of 12 -</div>
          </div>
        </div>

        {/* 필터링 후 (클린 텍스트) */}
        <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/30">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-emerald-800">지능형 필터링 후 (순수 본문)</span>
            <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded font-bold">클린</span>
          </div>
          <div className="bg-white p-3 rounded-lg border border-emerald-200 text-xs font-mono text-slate-800 space-y-2">
            <div>당사는 2026 회계연도 동안 핵심 클라우드 미디어 서비스 부문에서 전년 대비 42%의 매출 성장을 달성하였습니다.</div>
            <div className="text-slate-400 text-[11px] pt-4">
              ✨ 머리글, 바닥글, 페이지 번호가 깨끗이 제거되고 두 페이지에 걸친 문장이 하나로 이어졌습니다.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 탭 2: 단락 복원 및 줄바꿈(Word Wrap) 정돈
export const PdfToTextViewer2: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-600">
            <WrapText className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-bold text-slate-900">하드 개행 ➔ 자연스러운 문맥 단락 복원</h4>
            <p className="text-xs text-slate-500">PDF 줄 끝마다 강제로 삽입된 엔터(Hard Line Breaks)를 하나의 유려한 문장으로 복원합니다.</p>
          </div>
        </div>
        <span className="text-xs font-mono bg-amber-100 text-amber-800 px-2.5 py-1 rounded-md font-semibold">
          Smart Paragraph Unfold
        </span>
      </div>

      <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50 space-y-3 font-mono text-xs">
        <div className="text-slate-500 font-sans font-bold text-xs">복원된 문맥 텍스트 프리뷰</div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 leading-relaxed text-slate-800 space-y-3">
          <p>
            웹 기반 문서 변환 도구의 발전으로 별도의 무거운 데스크톱 프로그램을 설치하지 않고도 브라우저에서 PDF 텍스트를 빠르게 추출할 수 있습니다. 업로드된 문서는 HTTPS로 암호화 전송되며 약 1시간 보관 후 순차적으로 자동 삭제됩니다.
          </p>
          <p>
            또한 각 사용자 역할(Role)에 따른 5대 특화 뷰어를 제공함으로써 단순한 텍스트 변환을 넘어 체계적인 작업 검증 환경을 지원합니다.
          </p>
        </div>
        <div className="flex justify-between text-[11px] text-slate-500 pt-1">
          <span>불필요한 줄바꿈 제거: <strong>14회 병합</strong></span>
          <span>마침표(.) 기준 단락 분할: <strong>완료</strong></span>
        </div>
      </div>
    </div>
  );
};

// 탭 3: 표/테이블 텍스트 TSV 정렬
export const PdfToTextViewer3: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-600">
            <Table className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-bold text-slate-900">테이블 데이터 정렬 (Tab-Separated TSV)</h4>
            <p className="text-xs text-slate-500">PDF 표의 셀 열(Column) 좌표를 분석하여 탭(\t) 구분 텍스트 데이터로 정렬합니다.</p>
          </div>
        </div>
        <span className="text-xs font-mono bg-blue-100 text-blue-800 px-2.5 py-1 rounded-md font-semibold">
          TSV Grid Alignment
        </span>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-950 p-4 font-mono text-xs text-slate-200 space-y-2 overflow-x-auto">
        <div className="text-slate-400 border-b border-slate-800 pb-2">
          부서명{"\t\t"}목표액(원){"\t\t"}달성액(원){"\t\t"}달성률
        </div>
        <div className="text-emerald-400">
          엔지니어링팀{"\t"}500,000,000{"\t"}580,000,000{"\t"}116.0%
        </div>
        <div className="text-emerald-400">
          비즈니스팀{"\t"}300,000,000{"\t"}345,000,000{"\t"}115.0%
        </div>
        <div className="text-emerald-400">
          마케팅운영팀{"\t"}200,000,000{"\t"}210,000,000{"\t"}105.0%
        </div>
        <div className="text-amber-400 border-t border-slate-800 pt-2 font-bold">
          합계{"\t\t"}1,000,000,000{"\t"}1,135,000,000{"\t"}113.5%
        </div>
      </div>
      <div className="text-[11px] text-slate-500">
        💡 엑셀이나 구글 스프레드시트에 붙여넣을 때 셀이 깔끔하게 나뉘어 입력됩니다.
      </div>
    </div>
  );
};

// 탭 4: 최종 사출 및 원클릭 복사
export const PdfToTextViewer4: React.FC<ViewerProps> = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600">
            <FileCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-bold text-slate-900">클린 UTF-8 순수 텍스트 파일 (.txt) 사출</h4>
            <p className="text-xs text-slate-500">서식 노이즈 0%, 100% 클린 텍스트를 클립보드로 복사하거나 텍스트 파일로 저장합니다.</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
          <Sparkles className="w-3.5 h-3.5" /> 추출 완료
        </span>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-inner">
          <FileText className="w-8 h-8" />
        </div>
        <div>
          <h5 className="text-base font-bold text-slate-900">2026_감사보고서_순수텍스트_추출본.txt</h5>
          <p className="text-xs text-slate-500 mt-1">
            인코딩: UTF-8 (BOM 없음) • 개행: LF (유닉스 표준) • 용량: 28 KB
          </p>
        </div>
        <div className="flex gap-3 w-full max-w-sm pt-2">
          <button 
            onClick={handleCopy}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-md"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            {copied ? '복사 완료!' : '클립보드 전체 복사'}
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-md">
            <Download className="w-4 h-4" /> .txt 다운로드
          </button>
        </div>
      </div>
    </div>
  );
};
