import {
  ArrowRight,
  Eye,
  FileCheck,
  FileText,
  Key,
  Layers,
  LockOpen,
  Palette,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  Wand2,
  Workflow,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";

export function BentoShowcase() {
  return (
    <section className="mb-10 select-none">
      {/* 🛡️ 1단계 마찰 제로: 브라우저 우선 원본 미보관 보안 신뢰 배너 */}
      <div className="mb-6 p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-blue-500/10 to-indigo-500/10 border border-emerald-500/20 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold text-slate-900 dark:text-white">HTTPS 전송 · 약 1시간 후 자동 삭제</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                원본 영구 저장 없음
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              회원가입 불필요 · 대부분 도구는 HTTPS 전송으로 서버 처리 후 약 1시간 뒤 자동 삭제됩니다.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0 text-[11px] font-mono font-medium text-emerald-700 dark:text-emerald-400">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Web Engine Ready</span>
        </div>
      </div>

      {/* Section Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="text-[10px] font-mono font-bold tracking-widest text-blue-600 uppercase">
            Featured Bento Suites
          </span>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            핵심 주력 스튜디오 & 최고 인기 도구
          </h2>
        </div>
        <span className="hidden sm:inline-flex text-xs font-mono text-slate-400">
          Swiss Asymmetric Grid
        </span>
      </div>

      {/* Gridworks Asymmetric Bento Grid (12-Column Responsive) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* 🌟 HERO 1 (Large 7-Col): AI 누끼따기 (Background Remover) */}
        <div className="md:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs hover:shadow-md hover:border-blue-400 transition-all flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-emerald-100/50 to-transparent rounded-bl-full pointer-events-none" />

          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold font-mono bg-emerald-100 text-emerald-800 flex items-center gap-1 border border-emerald-200">
                <Sparkles className="w-3 h-3" /> AI Engine
              </span>
              <span className="text-xs text-slate-400 font-mono">Web Pipeline</span>
            </div>

            <h3 className="text-2xl font-black text-slate-900 tracking-tight group-hover:text-blue-600 transition-colors">
              AI 배경 투명화 (누끼따기)
            </h3>
            <p className="text-sm text-slate-500 mt-1 max-w-md leading-relaxed">
              인물, 제품, 반려동물 사진을 드롭하면 AI가 경계선을 세밀하게 분석해 투명 배경(PNG)으로 분리합니다.
            </p>
          </div>

          {/* Interactive Visual Dropzone Mock */}
          <Link
            to="/image/remove-background"
            className="mt-6 border-2 border-dashed border-emerald-200 bg-emerald-50/40 rounded-xl p-5 flex items-center justify-between hover:bg-emerald-50 hover:border-emerald-400 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-xs">
                <Wand2 className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">클릭하여 이미지 업로드</div>
                <div className="text-xs text-emerald-700 font-mono">PNG, JPG, WebP 브라우저 우선 처리</div>
              </div>
            </div>
            <span className="px-3 py-1.5 bg-emerald-600 text-white text-xs font-bold rounded-lg group-hover:bg-emerald-700 transition-colors flex items-center gap-1 shadow-2xs">
              실행 <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>

        {/* 🌟 HERO 2 (5-Col): 포토샵급 캔버스 에디터 */}
        <Link
          to="/editor"
          className="md:col-span-5 bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-6 shadow-sm hover:shadow-lg hover:ring-2 hover:ring-blue-500 transition-all flex flex-col justify-between relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-blue-500/20 to-transparent rounded-bl-full pointer-events-none" />

          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold font-mono bg-amber-400/20 text-amber-300 border border-amber-400/30">
                BETA SUITE
              </span>
              <span className="text-xs text-slate-400 font-mono">Konva Canvas</span>
            </div>

            <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-blue-400 transition-colors">
              전문가형 웹 캔버스 에디터
            </h3>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              멀티 레이어, 브러시, 텍스트, 곡선 필터 작업실을 브라우저에서 무설치로 이용하세요.
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between pt-4 border-t border-white/10">
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <Palette className="w-4 h-4 text-amber-400" /> 20+ 정밀 그래픽 툴킷
            </div>
            <span className="text-xs font-bold text-amber-300 flex items-center gap-1">
              에디터 열기 <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </Link>

        {/* ⚡ HERO 3 (4-Col): PDF 비밀번호 해제 */}
        <Link
          to="/pdf/unlock"
          className="md:col-span-4 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:border-rose-400 hover:shadow-md transition-all flex flex-col justify-between group"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-0.2 rounded text-[10px] font-bold font-mono bg-rose-50 text-rose-700 border border-rose-200">
                PDF SUITE
              </span>
            </div>
            <h4 className="text-base font-bold text-slate-900 group-hover:text-rose-600 transition-colors">
              PDF 암호 해제 & 보안 해제
            </h4>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              연말정산, 은행 서류, 인쇄 잠긴 PDF의 비밀번호를 안전하게 즉시 해제합니다.
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between pt-3 border-t border-slate-100">
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <LockOpen className="w-3.5 h-3.5 text-rose-500" /> 간편 암호 해제
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-rose-600 group-hover:translate-x-0.5 transition-all" />
          </div>
        </Link>

        {/* ⚡ HERO 4 (4-Col): 9-Step 파이프라인 자동화 */}
        <Link
          to="/automate"
          className="md:col-span-4 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:border-indigo-400 hover:shadow-md transition-all flex flex-col justify-between group"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-0.2 rounded text-[10px] font-bold font-mono bg-indigo-50 text-indigo-700 border border-indigo-200">
                NODE STUDIO
              </span>
            </div>
            <h4 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
              파이프라인 자동화 스튜디오
            </h4>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              누끼 ➔ 리사이즈 ➔ 워터마크 ➔ WebP 변환을 한 번에 묶는 9단계 노드 체이닝.
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between pt-3 border-t border-slate-100">
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <Workflow className="w-3.5 h-3.5 text-indigo-500" /> 일괄 배치 처리
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all" />
          </div>
        </Link>

        {/* ⚡ HERO 5 (4-Col): 4K 초고화질 AI 업스케일 */}
        <Link
          to="/image/upscale"
          className="md:col-span-4 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:border-cyan-400 hover:shadow-md transition-all flex flex-col justify-between group"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-0.2 rounded text-[10px] font-bold font-mono bg-cyan-50 text-cyan-700 border border-cyan-200">
                REAL-ESRGAN
              </span>
            </div>
            <h4 className="text-base font-bold text-slate-900 group-hover:text-cyan-600 transition-colors">
              4K 초고화질 AI 업스케일
            </h4>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              작고 흐린 사진을 AI 업스케일 모델로 해상도를 높여 선명하게 보정합니다.
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between pt-3 border-t border-slate-100">
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <Zap className="w-3.5 h-3.5 text-cyan-500" /> 4K AI 복원
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-600 group-hover:translate-x-0.5 transition-all" />
          </div>
        </Link>

        {/* ⚡ HERO 6 (12-Col): C2C 크리에이터 광장 마켓플레이스 */}
        <Link
          to="/community"
          className="md:col-span-12 bg-gradient-to-r from-orange-500/5 via-amber-500/5 to-transparent rounded-2xl border border-orange-500/20 p-6 shadow-xs hover:border-[#FF4200]/40 hover:shadow-lg transition-all flex flex-col md:flex-row md:items-center justify-between gap-6 group"
        >
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold font-mono bg-orange-500/10 text-[#FF4200] border border-orange-500/20">
                C2C CREATOR PLAZA
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-[#FF4200] text-white">
                HOT
              </span>
            </div>
            <h4 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#FF4200] transition-colors">
              크리에이터 광장 : 실전 미디어 가공 파이프라인 마켓플레이스
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              쿠팡 10억 셀러, 숏폼 마스터의 검증된 작업 노드를 클릭 한 번으로 내 작업실에 복제(`Fork & Run`)하세요. 나만의 노하우를 공유하면 즉시 +100P 지급!
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10 shadow-2xs">
                쿠팡 원클릭 콤보
              </span>
              <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10 shadow-2xs">
                쇼츠 9:16 컷팩
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#FF4200] group-hover:bg-[#E03A00] transition-colors shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>크리에이터 광장 둘러보기</span>
              <ArrowRight className="w-4 h-4 ml-0.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
