import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  CheckCircle2,
  FolderDown,
  RefreshCw,
  Sparkles,
  Code2,
  Globe,
  Terminal,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

export function PdfMarkdownToHtmlShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHtml, setIsHtml] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [autoSweepActive, setAutoSweepActive] = useState(false);
  const hasAutoSweptRef = useRef(false);

  // [Option A] 하이브리드 모션: 화면 진입 시 1.0~1.2초 동안 1회 자동 마크다운 ➔ 시맨틱 HTML 웹 문서 변환 시연
  const triggerAutoSweep = useCallback(() => {
    if (hasAutoSweptRef.current) return;
    hasAutoSweptRef.current = true;
    setAutoSweepActive(true);

    // 1단계: 마크다운 소스 뷰 노출
    setIsHtml(false);

    // 2단계: 1.0초 후 시맨틱 HTML5 웹 문서로 자동 변환
    const timer1 = setTimeout(() => {
      setIsHtml(true);
    }, 1000);

    // 3단계: 완료 후 인터랙션 대기 모드로 전환
    const timer2 = setTimeout(() => {
      setAutoSweepActive(false);
    }, 1400);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAutoSweptRef.current) {
            triggerAutoSweep();
          }
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [triggerAutoSweep]);

  const toggleFormat = () => {
    setIsHtml((prev) => !prev);
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full bg-slate-50/90 dark:bg-slate-900/90 p-4 sm:p-6 md:p-8 space-y-6 select-none overflow-hidden"
    >
      {/* ── Top Telemetry & SnapCut Signature Hub ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-3.5 h-3.5 rounded-full bg-amber-500 animate-pulse shadow-[0_0_12px_rgba(245,158,11,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tracking-wider flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-amber-500" />
                MARKDOWN TO SEMANTIC HTML5 (마크다운 ➔ 시맨틱 반응형 웹 퍼블리싱 HTML)
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-amber-500 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                WEB PUBLISH
              </span>
            </div>
            </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-800/40 text-xs font-mono font-bold text-amber-700 dark:text-amber-300">
            <Terminal className="w-3.5 h-3.5" />
            <span>퍼블리싱: {isHtml ? "HTML5 시맨틱 돔 + Prism 구문 강조" : "원시 마크다운 소스"}</span>
          </div>
          <button
            type="button"
            onClick={toggleFormat}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              isHtml
                ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-amber-500/25 hover:opacity-95"
                : "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
            )}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", autoSweepActive && "animate-spin")} />
            <span>{isHtml ? "시맨틱 HTML5 뷰" : "마크다운 소스 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: Raw Markdown vs Semantic HTML Frame ── */}
      <div className="relative min-h-[380px] sm:min-h-[440px] md:min-h-[480px] rounded-2xl bg-white dark:bg-slate-950 border border-slate-200/90 dark:border-slate-800 shadow-sm flex flex-col items-center justify-center p-4 sm:p-8 overflow-hidden">
        {/* Subtle Background Grid */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(rgba(15,23,42,0.3) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        {/* Source File Badge */}
        <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-white/90 dark:bg-black/80 backdrop-blur-md border border-slate-200/90 dark:border-white/10 text-slate-700 dark:text-slate-300 text-[11px] font-mono flex items-center gap-1.5 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            <span>원본: TECH_BLOG_POST.md</span>
          </span>
        </div>

        {/* Document Sheet Simulation */}
        <div
          onClick={toggleFormat}
          className={cn(
            "relative w-full max-w-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-2xl shadow-xl border border-slate-200/90 dark:border-slate-700 p-6 sm:p-8 space-y-4 select-none cursor-pointer transition-all duration-300 overflow-hidden",
            isHovered && "shadow-2xl translate-y-[-2px]"
          )}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <span className="text-[11px] font-mono font-bold text-slate-800 dark:text-slate-200">
                {isHtml ? "RENDERED_POST.HTML · W3C HTML5 SEMANTIC" : "RAW_MARKDOWN_INPUT.MD"}
              </span>
            </div>
            <span className={cn(
              "text-[10px] font-mono px-2 py-0.5 rounded font-bold border",
              isHtml
                ? "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-700"
            )}>
              {isHtml ? "SEMANTIC HTML5" : "MARKDOWN"}
            </span>
          </div>

          {/* Document Content Simulation */}
          <div className="space-y-3 font-mono text-xs">
            {isHtml ? (
              // Semantic HTML Web View Style: Web Typography, Prism Code block, tags
              <div className="space-y-3 p-4 rounded-xl bg-amber-50/20 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-800/60">
                <div>
                  <span className="text-[10px] text-amber-600 dark:text-amber-400 font-bold bg-amber-100 dark:bg-amber-900/60 px-2 py-0.5 rounded">
                    &lt;article class="prose"&gt;
                  </span>
                  <h3 className="text-base sm:text-lg font-black tracking-tight text-slate-900 dark:text-white mt-1.5 font-sans">
                    웹 기반 문서 변환 파이프라인 구조
                  </h3>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                  브라우저 스레드에서 직접 SIMD 가속을 수행하여 이미지 처리 시간을 1/10 수준으로 단축했습니다.
                </p>
                <div className="p-3 rounded-lg bg-slate-950 text-amber-400 font-mono text-[10px] space-y-0.5 shadow-inner">
                  <div className="text-slate-500">&lt;pre&gt;&lt;code class="language-rust"&gt;</div>
                  <div><span className="text-purple-400">pub fn</span> <span className="text-blue-400">process_media</span>(buf: &amp;[<span className="text-yellow-400">u8</span>]) -&gt; <span className="text-yellow-400">Result</span>&lt;()&gt; &#123; ... &#125;</div>
                  <div className="text-slate-500">&lt;/code&gt;&lt;/pre&gt;</div>
                </div>
              </div>
            ) : (
              // Raw Markdown Stream Style
              <div className="p-3.5 bg-slate-100 dark:bg-slate-950 rounded-xl text-slate-600 dark:text-slate-400 text-[11px] font-mono leading-relaxed space-y-1">
                <div># 웹 기반 문서 변환 파이프라인 구조</div>
                <div>브라우저 스레드에서 직접 **SIMD 가속**을 수행하여...</div>
                <div className="text-slate-500">```rust</div>
                <div>pub fn process_media(buf: &[u8]) -&gt; Result&lt;()&gt; &#123; ... &#125;</div>
                <div className="text-slate-500">```</div>
              </div>
            )}
          </div>

          {/* Diagnostic Metrics */}
          <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-xs">
            <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <div className="text-[10px] text-slate-400">코드 문법 하이라이팅</div>
              <div className="font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                <span>{isHtml ? "Rust Prism.js 적용 완료" : "구문 강조 없음"}</span>
              </div>
            </div>
            <div className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <div className="text-[10px] text-slate-400">W3C 시맨틱 마크업</div>
              <div className="font-bold text-slate-700 dark:text-slate-300">
                {isHtml ? "SEO 친화적 태그 완성" : "마크다운 기호"}
              </div>
            </div>
          </div>

          {/* Footer Quality Tag */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>엔진: Server CommonMark 파서 & 시맨틱 HTML5 생성기</span>
            <span className="text-amber-600 dark:text-amber-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>{isHtml ? "HTML5 퍼블리싱 완료" : "원시 마크다운"}</span>
            </span>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-lg mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-amber-600" />
            <span className="text-slate-800 dark:text-white font-bold">생성될 HTML본:</span>
            <span className="text-amber-600 dark:text-amber-400 font-bold">블로그_기술포스트.html</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">SEO 친화적 시맨틱</span>
            <span className="px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 text-[10px] font-black">
              HTML EXPORT
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 카드를 클릭하면 시맨틱 HTML5 상태와 날 것의 원시 마크다운 상태가 실시간 토글됩니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}
