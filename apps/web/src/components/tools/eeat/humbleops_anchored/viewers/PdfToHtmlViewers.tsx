import React, { useState } from 'react';
import { 
  Code2, 
  Smartphone, 
  Monitor, 
  Tablet, 
  Layers, 
  Eye, 
  Download, 
  CheckCircle2, 
  FileCode, 
  Sparkles, 
  ArrowRight, 
  FileText, 
  Search, 
  Settings2, 
  Globe, 
  ShieldCheck, 
  Maximize2 
} from 'lucide-react';

interface ViewerProps {
  toolId?: string;
}

// 탭 0: 고정 PDF ➔ DOM 트리 분석 뷰어
export const PdfToHtmlViewer0: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-orange-50 border border-orange-200 text-orange-600">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-bold text-slate-900">PDF 객체 분해 및 DOM 구조 트리 매핑</h4>
            <p className="text-xs text-slate-500">고정 좌표계(x, y) 텍스트 런 및 벡터 요소를 계층적 HTML5 시맨틱 노드로 역추론합니다.</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
          <CheckCircle2 className="w-3.5 h-3.5" /> DOM 파싱 준비 완료
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 원본 고정 PDF 뷰 */}
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-700">고정 A4 PDF 원본 (Fixed-Layout)</span>
              <span className="text-[11px] px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-mono">Page 1 • 595x842pt</span>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm space-y-3 font-sans">
              <div className="h-5 w-3/4 bg-slate-800 rounded text-[10px] text-white flex items-center px-2 font-bold">
                2026 차세대 AI 미디어 플랫폼 기술 백서
              </div>
              <div className="space-y-1.5 text-[11px] text-slate-600 leading-relaxed">
                <p className="font-semibold text-slate-800">1. 서론 및 아키텍처 개요</p>
                <p>본 기술 백서는 대용량 미디어 처리 파이프라인의 분산 처리 및 실시간 클라우드 렌더링 엔진의 구조적 설계를 설명합니다.</p>
              </div>
              <div className="p-2.5 bg-orange-50/50 border border-orange-100 rounded text-[11px] text-orange-800">
                [도표 1-1] 서버 기반 PDF-to-HTML 문서 변환 파이프라인 흐름도
              </div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-200 text-[11px] text-slate-500 flex items-center justify-between">
            <span>감지된 텍스트 런: <strong>142개</strong></span>
            <span>좌표 오차율: <strong>0.00%</strong></span>
          </div>
        </div>

        {/* 추출된 DOM 트리 */}
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-900 text-slate-200 flex flex-col justify-between font-mono text-xs">
          <div>
            <div className="flex items-center justify-between mb-3 text-slate-400">
              <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                <Code2 className="w-4 h-4 text-orange-400" /> HTML5 시맨틱 DOM 트리
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-orange-300">W3C 유효 규격</span>
            </div>
            <div className="space-y-2 bg-slate-950/80 p-3.5 rounded-lg border border-slate-800">
              <div className="text-slate-500">&lt;article class="document-container"&gt;</div>
              <div className="pl-3 text-amber-400">&lt;h1 class="doc-title"&gt;2026 차세대 AI 미디어...&lt;/h1&gt;</div>
              <div className="pl-3 text-emerald-400">&lt;section class="chapter-intro"&gt;</div>
              <div className="pl-6 text-sky-300">&lt;h2&gt;1. 서론 및 아키텍처 개요&lt;/h2&gt;</div>
              <div className="pl-6 text-slate-300">&lt;p&gt;본 기술 백서는 대용량 미디어...&lt;/p&gt;</div>
              <div className="pl-3 text-emerald-400">&lt;/section&gt;</div>
              <div className="pl-3 text-purple-400">&lt;figure class="diagram-box"&gt;...&lt;/figure&gt;</div>
              <div className="text-slate-500">&lt;/article&gt;</div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
            <span>자동 생성 태그: <strong>H1, H2, P, Figure</strong></span>
            <span className="text-emerald-400">구조 변환 완료</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// 탭 1: 리플로우 반응형 유동 뷰어 (데스크탑 / 태블릿 / 모바일)
export const PdfToHtmlViewer1: React.FC<ViewerProps> = () => {
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('mobile');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-sky-50 border border-sky-200 text-sky-600">
            <Smartphone className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-bold text-slate-900">화면 크기 맞춤 반응형 리플로우 (Reflow) 검증</h4>
            <p className="text-xs text-slate-500">모바일 핀치 줌이 필요 없는 유연한 뷰포트 자동 재배치 텍스트 흐름을 시뮬레이션합니다.</p>
          </div>
        </div>

        {/* 디바이스 토글 버튼 */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button
            onClick={() => setDevice('desktop')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              device === 'desktop' ? 'bg-white shadow text-slate-900' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" /> 데스크탑 (100%)
          </button>
          <button
            onClick={() => setDevice('tablet')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              device === 'tablet' ? 'bg-white shadow text-slate-900' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Tablet className="w-3.5 h-3.5" /> 태블릿 (768px)
          </button>
          <button
            onClick={() => setDevice('mobile')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              device === 'mobile' ? 'bg-white shadow text-slate-900' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" /> 모바일 (375px)
          </button>
        </div>
      </div>

      <div className="flex justify-center bg-slate-100 p-6 rounded-2xl border border-slate-200 min-h-[360px] items-start">
        <div 
          className={`bg-white border border-slate-300 rounded-2xl shadow-xl p-6 transition-all duration-300 ${
            device === 'desktop' ? 'w-full max-w-3xl' : device === 'tablet' ? 'w-[520px]' : 'w-[320px]'
          }`}
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              {device === 'desktop' ? '1280px Wide Layout' : device === 'tablet' ? '768px Fluid Grid' : '375px Mobile Reflow'}
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          </div>
          
          <div className="space-y-4">
            <h1 className={`${device === 'mobile' ? 'text-lg' : 'text-2xl'} font-extrabold text-slate-900 leading-tight`}>
              2026 차세대 AI 미디어 플랫폼 기술 백서
            </h1>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span>작성: HumbleOps 엔지니어링 랩</span>
              <span>•</span>
              <span>2026-10-25</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              본 기술 백서는 대용량 미디어 처리 파이프라인의 분산 처리 및 실시간 클라우드 렌더링 엔진의 구조적 설계를 설명합니다. 화면 폭이 좁아져도 좌우 스크롤 없이 본문이 자연스럽게 줄바꿈됩니다.
            </p>
            <div className={`p-4 bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-200 rounded-xl ${
              device === 'mobile' ? 'flex flex-col gap-2' : 'flex items-center justify-between'
            }`}>
              <div className="text-xs font-semibold text-orange-950">
                🚀 시맨틱 HTML5 문서 리플로우 변환 적용됨
              </div>
              <span className="text-[11px] font-mono text-orange-700 bg-orange-100/80 px-2 py-0.5 rounded w-fit">
                Breakpoints: flex-wrap
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 탭 2: CSS 및 스타일 인스펙터 뷰어
export const PdfToHtmlViewer2: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-purple-50 border border-purple-200 text-purple-600">
            <FileCode className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-bold text-slate-900">모던 CSS 디자인 토큰 및 웹 폰트 매핑</h4>
            <p className="text-xs text-slate-500">PDF에 인쇄된 색상, 폰트 패밀리, 마진을 순수 CSS3 디자인 토큰으로 변환합니다.</p>
          </div>
        </div>
        <span className="text-xs font-mono bg-purple-100 text-purple-800 px-2.5 py-1 rounded-md font-semibold">
          CSS3 Grid & Typography
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm space-y-3">
          <div className="font-bold text-slate-800 flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span> 타이포그래피 토큰
          </div>
          <div className="space-y-2 font-mono text-[11px] bg-slate-50 p-3 rounded-lg text-slate-700">
            <div>--font-heading: 'Pretendard', sans-serif;</div>
            <div>--font-body: 'Inter', -apple-system;</div>
            <div>--line-height-base: 1.75;</div>
            <div>--letter-spacing: -0.02em;</div>
          </div>
          <div className="text-[11px] text-slate-500">PDF 내 임베딩 서체 ➔ 웹폰트 자동 연동</div>
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm space-y-3">
          <div className="font-bold text-slate-800 flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span> 컬러 팔레트 토큰
          </div>
          <div className="space-y-2 font-mono text-[11px] bg-slate-50 p-3 rounded-lg text-slate-700">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-[#0f172a] border border-slate-300"></span>
              <span>--color-text-main: #0f172a;</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-[#ea580c] border border-slate-300"></span>
              <span>--color-primary: #ea580c;</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-[#f8fafc] border border-slate-300"></span>
              <span>--color-bg-subtle: #f8fafc;</span>
            </div>
          </div>
          <div className="text-[11px] text-slate-500">CMYK ➔ sRGB 색상 감마 보정 완료</div>
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm space-y-3">
          <div className="font-bold text-slate-800 flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> 이미지 및 벡터 애셋
          </div>
          <div className="space-y-2 font-mono text-[11px] bg-slate-50 p-3 rounded-lg text-slate-700">
            <div>--asset-logo: data:image/svg+xml;...</div>
            <div>--vector-format: SVG inline;</div>
            <div>--raster-compression: WebP (Lossless);</div>
          </div>
          <div className="text-[11px] text-slate-500">비트맵 ➔ WebP / 벡터 ➔ 순수 SVG 인라인</div>
        </div>
      </div>
    </div>
  );
};

// 탭 3: 웹 접근성(a11y) 및 SEO 메타 검증기
export const PdfToHtmlViewer3: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-bold text-slate-900">WCAG 2.1 웹 접근성 및 SEO 메타태그 감사</h4>
            <p className="text-xs text-slate-500">스크린 리더 음성 지원(ARIA), 검색 엔진 크롤링 최적화, Alt 속성을 자동 보정합니다.</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full text-xs font-bold">
          접근성 점수 100/100
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <div>
              <div className="text-xs font-bold text-slate-900">시맨틱 헤딩 계층 보존 (Heading Hierarchy)</div>
              <div className="text-[11px] text-slate-500">H1 ➔ H2 ➔ H3 논리적 점프 없는 스킵 방지 검사 통과</div>
            </div>
          </div>
          <span className="text-xs font-semibold text-emerald-600">통과 (Valid)</span>
        </div>

        <div className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <div>
              <div className="text-xs font-bold text-slate-900">이미지 대체 텍스트(alt) 자동 생성</div>
              <div className="text-[11px] text-slate-500">문서 캡션 및 다이어그램 라벨 기반 스마트 alt 속성 부여</div>
            </div>
          </div>
          <span className="text-xs font-semibold text-emerald-600">통과 (Valid)</span>
        </div>

        <div className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <div>
              <div className="text-xs font-bold text-slate-900">색상 대비율(Contrast Ratio) 4.5:1 이상 준수</div>
              <div className="text-[11px] text-slate-500">어두운 본문 텍스트(#0f172a)와 배경(#ffffff) 대비율 14.8:1 기준 적용</div>
            </div>
          </div>
          <span className="text-xs font-semibold text-emerald-600">통과 (Valid)</span>
        </div>
      </div>
    </div>
  );
};

// 탭 4: 최종 사출 및 원클릭 다운로드 뷰어
export const PdfToHtmlViewer4: React.FC<ViewerProps> = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-orange-50 border border-orange-200 text-orange-600">
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-bold text-slate-900">단일 파일 HTML / 웹 호스팅 패키지 사출</h4>
            <p className="text-xs text-slate-500">외부 종속성 없는 독립형 Single-file HTML 또는 반응형 웹사이트 ZIP을 즉시 생성합니다.</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-50 text-orange-700 border border-orange-200">
          <Sparkles className="w-3.5 h-3.5" /> 사출 준비 완료
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-slate-800 font-bold text-sm">
              <FileCode className="w-5 h-5 text-orange-500" /> 단일 인라인 HTML 파일 (.html)
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              CSS 스타일과 Base64 인라인 이미지가 모두 단 1개의 파일에 내장되어 더블 클릭만으로 최신 웹 브라우저에서 폭넓게 열립니다.
            </p>
            <div className="text-[11px] text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-200 font-mono">
              용량: 142 KB • 의존성: 0개 • 로딩 속도: 즉시
            </div>
          </div>
          <button className="mt-5 w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-bold transition-all shadow-md">
            <Download className="w-4 h-4" /> index.html 다운로드
          </button>
        </div>

        <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-slate-800 font-bold text-sm">
              <Globe className="w-5 h-5 text-sky-500" /> 웹 호스팅 번들 ZIP (.zip)
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              HTML, 분리된 CSS 스타일시트, 최적화된 WebP 이미지 폴더(/assets)로 구성된 웹 서버 배포용 정적 사이트 번들입니다.
            </p>
            <div className="text-[11px] text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-200 font-mono">
              구조: index.html + styles.css + /assets
            </div>
          </div>
          <button className="mt-5 w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-md">
            <Download className="w-4 h-4" /> website_bundle.zip 다운로드
          </button>
        </div>
      </div>
    </div>
  );
};
