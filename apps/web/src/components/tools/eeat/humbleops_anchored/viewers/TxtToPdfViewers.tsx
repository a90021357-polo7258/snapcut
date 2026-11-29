import React, { useState } from 'react';
import { 
  FileText, 
  Settings2, 
  Hash, 
  Bookmark, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  Sliders, 
  Type, 
  BookOpen, 
  Layers, 
  Printer 
} from 'lucide-react';

interface ViewerProps {
  toolId?: string;
}

// 탭 0: 플레인 텍스트 인코딩 및 줄바꿈 분석
export const TxtToPdfViewer0: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-600">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-bold text-slate-900">원본 텍스트 인코딩 및 개행 정규화</h4>
            <p className="text-xs text-slate-500">UTF-8 / CP949(EUC-KR) 인코딩 자동 감지 및 혼합 개행(CRLF, LF)을 표준화합니다.</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
          <CheckCircle2 className="w-3.5 h-3.5" /> UTF-8 인코딩 감지됨
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-700">입력된 텍스트 원본 (.txt)</span>
              <span className="text-[11px] px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-mono">1,840 자 • 68 줄</span>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-4 font-mono text-xs text-slate-700 h-44 overflow-y-auto space-y-1.5 leading-relaxed">
              <div># 2026 시스템 점검 보고서</div>
              <div>작성일자: 2026년 10월 25일</div>
              <div>작성자: 인프라보안팀 홍길동</div>
              <div className="text-slate-400">----------------------------------------</div>
              <div>1. 주요 서버 리소스 가용률 현황</div>
              <div>- Main API Gateway: 99.98% 정상 가동</div>
              <div>- Edge CDN Caching Node: 무중단 트래픽 분산 중</div>
              <div>- Database Master/Replica: 지연 시간 2.4ms 유지</div>
              <div className="text-slate-400">----------------------------------------</div>
              <div>2. 보안 감사 및 무결성 검증 결과</div>
              <div>- SSL/TLS 인증서 만료일: 2027-12-31 (유효)</div>
              <div>- 취약점 스캐닝: High 0건, Medium 0건 발견</div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-200 text-[11px] text-slate-500 flex items-center justify-between">
            <span>개행 문자: <strong>CRLF ➔ LF 정규화</strong></span>
            <span>공백 트림: <strong>완료</strong></span>
          </div>
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm flex flex-col justify-between">
          <div className="space-y-3">
            <span className="text-xs font-bold text-slate-700">텍스트 분석 텔레메트리</span>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between p-2.5 bg-slate-50 rounded-lg border border-slate-100">
                <span className="text-slate-600">총 단어 수 (Word Count)</span>
                <span className="font-bold text-slate-900 font-mono">312 단어</span>
              </div>
              <div className="flex justify-between p-2.5 bg-slate-50 rounded-lg border border-slate-100">
                <span className="text-slate-600">추정 A4 출력 분량</span>
                <span className="font-bold text-blue-600 font-mono">약 2 페이지 (A4)</span>
              </div>
              <div className="flex justify-between p-2.5 bg-slate-50 rounded-lg border border-slate-100">
                <span className="text-slate-600">특수문자 및 기호 빈도</span>
                <span className="font-bold text-slate-900 font-mono">48개 (호환성 100%)</span>
              </div>
            </div>
          </div>
          <div className="text-[11px] text-slate-400 bg-blue-50/50 p-2.5 rounded-lg border border-blue-100 text-blue-800">
            💡 글자 깨짐을 줄이는 유니코드 CJK 폰트 매핑이 적용됩니다.
          </div>
        </div>
      </div>
    </div>
  );
};

// 탭 1: 조판 엔진 및 타이포그래피 설정
export const TxtToPdfViewer1: React.FC<ViewerProps> = () => {
  const [fontSize, setFontSize] = useState<number>(10.5);
  const [lineHeight, setLineHeight] = useState<number>(1.6);
  const [fontFamily, setFontFamily] = useState<'pretendard' | 'jetbrains'>('pretendard');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-bold text-slate-900">A4 정밀 인쇄 조판 및 서체 파라미터</h4>
            <p className="text-xs text-slate-500">폰트 크기, 행간(줄간격), 사방 여백을 조정하여 최적의 인쇄 가독성을 확보합니다.</p>
          </div>
        </div>
        <span className="text-xs font-mono bg-indigo-100 text-indigo-800 px-2.5 py-1 rounded-md font-semibold">
          A4 Standard (210x297mm)
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* 컨트롤 패널 */}
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 flex justify-between">
              <span>글꼴 크기 (pt)</span>
              <span className="text-indigo-600 font-mono">{fontSize} pt</span>
            </label>
            <input 
              type="range" 
              min="9" 
              max="14" 
              step="0.5" 
              value={fontSize} 
              onChange={(e) => setFontSize(parseFloat(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 flex justify-between">
              <span>줄간격 (Line Height)</span>
              <span className="text-indigo-600 font-mono">{lineHeight}x</span>
            </label>
            <input 
              type="range" 
              min="1.3" 
              max="2.0" 
              step="0.1" 
              value={lineHeight} 
              onChange={(e) => setLineHeight(parseFloat(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700">서체 스타일</label>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button 
                onClick={() => setFontFamily('pretendard')}
                className={`py-2 px-3 rounded-lg border font-semibold ${
                  fontFamily === 'pretendard' 
                    ? 'bg-indigo-600 text-white border-indigo-600' 
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                Pretendard
              </button>
              <button 
                onClick={() => setFontFamily('jetbrains')}
                className={`py-2 px-3 rounded-lg border font-mono font-semibold ${
                  fontFamily === 'jetbrains' 
                    ? 'bg-indigo-600 text-white border-indigo-600' 
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                JetBrains Mono
              </button>
            </div>
          </div>
        </div>

        {/* 실시간 A4 프리뷰 */}
        <div className="md:col-span-2 p-5 rounded-xl border border-slate-200 bg-white shadow-sm flex flex-col justify-between">
          <div 
            className={`p-6 border border-slate-200 rounded-lg bg-slate-50/50 min-h-[220px] transition-all ${
              fontFamily === 'jetbrains' ? 'font-mono' : 'font-sans'
            }`}
            style={{ fontSize: `${fontSize}px`, lineHeight: lineHeight }}
          >
            <h5 className="font-bold text-slate-900 mb-2"># 2026 시스템 점검 보고서</h5>
            <p className="text-slate-700 mb-2">
              작성일자: 2026년 10월 25일 | 작성자: 인프라보안팀 홍길동
            </p>
            <p className="text-slate-600">
              본 문서는 여백 20mm와 사용자 정의 조판 파라미터가 적용된 고품질 인쇄용 가상 캔버스입니다. 긴 단락도 정확한 우측 정렬과 하단 페이지 브레이크 알고리즘에 의해 자동 분할됩니다.
            </p>
          </div>
          <div className="mt-3 flex justify-between text-[11px] text-slate-400">
            <span>여백: 좌우 20mm • 상하 25mm</span>
            <span>PDF 래스터화: 300 DPI 벡터</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// 탭 2: 코드 및 줄번호(Line Numbers) 모드
export const TxtToPdfViewer2: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600">
            <Hash className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-bold text-slate-900">소스코드 및 라인 넘버링 (Line Numbers) 인쇄</h4>
            <p className="text-xs text-slate-500">프로그래밍 코드나 번호가 매겨진 법률 조항 문서를 위한 좌측 행 번호 조판 모드입니다.</p>
          </div>
        </div>
        <span className="text-xs font-mono bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-md font-semibold">
          Code Print Layout
        </span>
      </div>

      <div className="rounded-xl border border-slate-200 overflow-hidden bg-slate-950 font-mono text-xs shadow-md">
        <div className="flex items-center justify-between bg-slate-900 px-4 py-2.5 border-b border-slate-800 text-slate-400">
          <span className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            <span className="ml-2 text-slate-300 font-sans font-semibold">deploy_pipeline.sh</span>
          </span>
          <span className="text-[11px] text-emerald-400">라인 번호 자동 정렬 활성화</span>
        </div>
        <div className="p-4 space-y-1 text-slate-300">
          <div className="flex gap-4">
            <span className="text-slate-600 select-none w-6 text-right">01</span>
            <span className="text-indigo-400">#!/usr/bin/env bash</span>
          </div>
          <div className="flex gap-4">
            <span className="text-slate-600 select-none w-6 text-right">02</span>
            <span className="text-slate-500"># 2026 Media Micro SaaS Production Deployment Pipeline</span>
          </div>
          <div className="flex gap-4">
            <span className="text-slate-600 select-none w-6 text-right">03</span>
            <span className="text-emerald-400">echo "Starting zero-downtime deployment..."</span>
          </div>
          <div className="flex gap-4">
            <span className="text-slate-600 select-none w-6 text-right">04</span>
            <span>docker compose -f docker-compose.prod.yml up -d --build</span>
          </div>
          <div className="flex gap-4">
            <span className="text-slate-600 select-none w-6 text-right">05</span>
            <span className="text-amber-400">curl -f https://snapcut.io/health || exit 1</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// 탭 3: 머리글(Header) 및 바닥글(Footer) 쪽번호
export const TxtToPdfViewer3: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-600">
            <Bookmark className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-bold text-slate-900">페이지 머리글/바닥글 및 자동 쪽 번호(Pagination)</h4>
            <p className="text-xs text-slate-500">상단 문서 제목/타임스탬프와 하단 'Page N of M'을 벡터 인쇄 표준으로 삽입합니다.</p>
          </div>
        </div>
        <span className="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
          자동 쪽 번호 설정됨
        </span>
      </div>

      <div className="p-6 border border-slate-300 rounded-2xl bg-slate-50 shadow-inner space-y-4">
        {/* 가상 A4 상단 헤더 */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex items-center justify-between text-xs text-slate-500 border-dashed">
          <span className="font-semibold text-slate-700">[머리글] 2026 시스템 점검 보고서</span>
          <span>출력일시: 2026-10-25 19:30</span>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-8 shadow-sm text-center text-xs text-slate-400 min-h-[100px] flex items-center justify-center">
          본문 텍스트 영역 (자동 여백 보호 구역)
        </div>

        {/* 가상 A4 하단 푸터 */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex items-center justify-between text-xs text-slate-500 border-dashed">
          <span>HumbleOps Media Automation Platform</span>
          <span className="font-bold text-indigo-600 font-mono">- 1 / 2 -</span>
        </div>
      </div>
    </div>
  );
};

// 탭 4: 최종 사출 및 다운로드
export const TxtToPdfViewer4: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-600">
            <Printer className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-bold text-slate-900">클린 조판 완결 A4 벡터 PDF 사출</h4>
            <p className="text-xs text-slate-500">폰트를 임베딩해 다양한 운영체제에서 레이아웃을 유지하는 벡터 PDF를 생성합니다.</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
          <Sparkles className="w-3.5 h-3.5" /> 렌더링 완료
        </span>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shadow-inner">
          <FileText className="w-8 h-8" />
        </div>
        <div>
          <h5 className="text-base font-bold text-slate-900">시스템점검보고서_A4_조판본.pdf</h5>
          <p className="text-xs text-slate-500 mt-1">
            규격: ISO A4 (210x297mm) • 서체: Pretendard 10.5pt • 분량: 2 페이지 • 용량: 84 KB
          </p>
        </div>
        <div className="flex gap-3 w-full max-w-sm pt-2">
          <button className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-md">
            <Download className="w-4 h-4" /> PDF 다운로드
          </button>
        </div>
      </div>
    </div>
  );
};
