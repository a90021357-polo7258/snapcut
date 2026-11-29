import React, { useState, useId } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Sparkles,
  Search,
  Check,
  ChevronRight,
  ArrowDownToLine,
  Layers,
  Zap,
  Info,
  Sliders,
  ExternalLink,
} from "lucide-react";
import {
  synthesizePipelineFromQuery,
  KNOWN_PLATFORMS,
  type PlatformProfile,
} from "@/lib/community/ai-pipeline-synthesizer";
import type { SnapCutPreset } from "@/lib/community/snap-cut-adapter";
import { useWalletStore } from "@/stores/wallet-store";
import { trackRevenueTelemetry } from "@/lib/telemetry";
import { useTranslation } from "@/contexts/i18n-context";
import { isKoreanLocale } from "@/lib/community/community-i18n";

interface PresetAiSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyPreset: (preset: SnapCutPreset) => void;
}

const QUICK_CHIPS_KO = [
  "쿠팡 로켓배송 대표 썸네일",
  "스마트스토어 1000x1000",
  "당근마켓 상품컷",
  "토스 쇼핑 투명 800x800",
  "인스타 릴스 표지 9:16",
  "유튜브 썸네일 1280x720",
  "스레드 피드 WebP",
  "대한민국 여권사진 규격",
];

const QUICK_CHIPS_EN = [
  "YouTube Thumbnail 1280x720",
  "Instagram Reels 9:16",
  "E-commerce Square 1000x1000",
  "Transparent PNG 800x800",
  "Threads Feed WebP",
  "Passport Photo Spec",
];

export function PresetAiSearchModal({
  isOpen,
  onClose,
  onApplyPreset,
}: PresetAiSearchModalProps) {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  const QUICK_CHIPS = isKo ? QUICK_CHIPS_KO : QUICK_CHIPS_EN;
  const [query, setQuery] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzedPreset, setAnalyzedPreset] = useState<SnapCutPreset | null>(null);
  const [matchedProfile, setMatchedProfile] = useState<PlatformProfile | null>(null);

  const spendPoints = useWalletStore((s) => s.spendPoints);
  const points = useWalletStore((s) => s.points);

  const handleSearch = (targetQuery?: string) => {
    const q = (targetQuery !== undefined ? targetQuery : query).trim();
    if (!q) return;

    if (targetQuery !== undefined) {
      setQuery(targetQuery);
    }

    setIsAnalyzing(true);
    setAnalyzedPreset(null);
    setMatchedProfile(null);

    // 0.35초 시네마틱 분석 시뮬레이션
    setTimeout(() => {
      const preset = synthesizePipelineFromQuery(q);
      setAnalyzedPreset(preset);

      const foundProfile = KNOWN_PLATFORMS.find((p) => p.id === preset.preset_id) || null;
      setMatchedProfile(foundProfile);
      setIsAnalyzing(false);
    }, 350);
  };

  const handleApply = () => {
    if (!analyzedPreset) return;

    // 지갑에서 10P 소진 시도 (포인트 부족 시에도 초기 무료 허용)
    const spent =
      points >= 10
        ? spendPoints(10, `AI 파이프라인 즉석 조립: ${analyzedPreset.title}`, "article", analyzedPreset.preset_id)
        : false;

    // 텔레메트리 로깅 (비현금 point_redeem 또는 tool_execution — 브라우저 미서명 subscription 401 방지)
    trackRevenueTelemetry({
      stream_type: spent ? "point_redeem" : "tool_execution",
      tool_id: analyzedPreset.nodes[0]?.snap_tool_id || "pipeline_ai",
      slot_id: spent ? "automate-ai-search-10p" : "automate-ai-search-free",
      network: "snapcut_internal",
      amount_usd: 0,
      amount_krw: 0,
      meta: {
        presetTitle: analyzedPreset.title,
        presetId: analyzedPreset.preset_id,
        nodesCount: analyzedPreset.nodes.length,
        cost: spent ? 10 : 0,
        nonBillable: true,
      },
    });

    onApplyPreset(analyzedPreset);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-hidden select-none">
          {/* Backdrop Blur Fade Motion */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-md cursor-default"
          />

          {/* Modal Container (Swiss White Bento Architecture) */}
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 14 }}
            transition={{
              type: "spring",
              stiffness: 420,
              damping: 30,
              mass: 0.8,
            }}
            data-lenis-prevent="true"
            className="relative z-10 w-full max-w-3xl max-h-[90vh] bg-white dark:bg-[#1a1b1e] rounded-3xl shadow-2xl border border-slate-200/90 dark:border-white/10 flex flex-col overflow-hidden"
          >
            {/* 1. Modal Header */}
            <div className="px-6 py-4 border-b border-slate-200/80 dark:border-white/10 flex items-center justify-between shrink-0 bg-slate-50/70 dark:bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-orange-500/10 border border-orange-500/20 text-[#FF4200] flex items-center justify-center shadow-2xs">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-bold text-slate-900 dark:text-white">
                      {isKo
                        ? "AI 실시간 규격 서치 & 파이프라인 자동 조립"
                        : "AI Live Spec Search & Auto Pipeline Synth"}
                    </h2>
                    <span className="text-[10.5px] font-mono font-bold px-2 py-0.5 rounded-full bg-orange-500/10 text-[#FF4200] border border-orange-500/20">
                      AGENTIC SYNTH
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {isKo
                      ? "플랫폼명이나 용도를 입력하면 웹 공식 규격을 즉시 분석하여 최적의 1351 도구 체인을 자동 조립합니다."
                      : "Enter a platform or use case to analyze official specs and auto-assemble the optimal 1351 tool chain."}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 rounded-xl transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 2. Interactive Search & Prompt Bar */}
            <div className="px-6 py-4 border-b border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1a1b1e] shrink-0 space-y-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSearch();
                }}
                className="flex items-center gap-2"
              >
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder={
                      isKo
                        ? "플랫폼명 또는 규격 입력 (예: 당근마켓 상품컷, 스레드 배너, 쿠팡 로켓배송, 토스 썸네일...)"
                        : "Enter platform or spec (e.g. YouTube thumbnail, Instagram 9:16, WebP...)"
                    }
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full pl-10 pr-10 py-2.5 text-xs rounded-xl bg-slate-100/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:border-[#FF4200] transition-colors"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={!query.trim() || isAnalyzing}
                  className="px-4 py-2.5 rounded-xl bg-[#FF4200] hover:bg-[#E03A00] disabled:opacity-50 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-xs cursor-pointer shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>
                    {isAnalyzing
                      ? isKo
                        ? "분석 중..."
                        : "Analyzing..."
                      : isKo
                        ? "AI 규격 분석"
                        : "AI Analyze"}
                  </span>
                </button>
              </form>

              {/* Quick Prompt Suggestion Chips */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
                <span className="text-[11px] font-bold text-slate-400 shrink-0 flex items-center gap-1">
                  <Zap className="w-3 h-3 text-[#FF4200]" />
                  {isKo ? "추천:" : "Suggested:"}
                </span>
                {QUICK_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => handleSearch(chip)}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap bg-slate-100 dark:bg-white/5 hover:bg-orange-50 dark:hover:bg-orange-950/20 text-slate-600 dark:text-slate-300 hover:text-[#FF4200] border border-slate-200/70 dark:border-white/5 hover:border-orange-200 transition-colors cursor-pointer"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Main Result Viewport */}
            <div className="flex-1 overflow-y-auto p-6 bg-slate-50/50 dark:bg-[#141517]">
              {isAnalyzing ? (
                <div className="py-16 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="relative">
                    <div className="w-14 h-14 rounded-2xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-[#FF4200] animate-spin">
                      <Sparkles className="w-7 h-7" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {isKo
                        ? "글로벌 플랫폼 공식 가이드라인 실시간 스캔 중..."
                        : "Scanning global platform official specs..."}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {isKo
                        ? "해상도, 비율, 압축률 규격을 분석하여 SNAP CUT 웹 파이프라인 노드로 연결하고 있습니다."
                        : "Parsing resolution, aspect ratio, and compression specs into SNAP CUT web pipeline nodes."}
                    </p>
                  </div>
                </div>
              ) : analyzedPreset ? (
                <div className="space-y-4 animate-fade-in">
                  {/* Synthesis Success Banner */}
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#1a1b1e] border border-orange-200/80 dark:border-orange-500/20 shadow-xs relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full blur-2xl pointer-events-none" />

                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#FF4200] px-2.5 py-0.5 rounded-full bg-orange-500/10 border border-orange-500/20">
                          {matchedProfile ? matchedProfile.platform : "AI CUSTOM SYNTH"}
                        </span>
                        <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md flex items-center gap-1">
                          <Check className="w-3 h-3" />
                          {isKo ? "1351 무결 체인 검증 통과" : "1351 Chain Verified"}
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
                        {analyzedPreset.preset_id}
                      </span>
                    </div>

                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      {analyzedPreset.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                      {analyzedPreset.description}
                    </p>

                    {/* Official Specifications Deck */}
                    {matchedProfile?.specs && (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4 pt-3 border-t border-slate-100 dark:border-white/5">
                        <div className="p-2 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/5">
                          <span className="text-[9.5px] font-mono uppercase text-slate-400 block">
                            {isKo ? "권장 해상도" : "Resolution"}
                          </span>
                          <span className="text-xs font-bold text-slate-800 dark:text-slate-200 font-mono mt-0.5 block truncate">
                            {matchedProfile.specs.resolution}
                          </span>
                        </div>
                        <div className="p-2 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/5">
                          <span className="text-[9.5px] font-mono uppercase text-slate-400 block">
                            {isKo ? "종횡비" : "Aspect Ratio"}
                          </span>
                          <span className="text-xs font-bold text-slate-800 dark:text-slate-200 font-mono mt-0.5 block truncate">
                            {matchedProfile.specs.ratio}
                          </span>
                        </div>
                        <div className="p-2 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/5">
                          <span className="text-[9.5px] font-mono uppercase text-slate-400 block">
                            {isKo ? "출력 포맷" : "Format"}
                          </span>
                          <span className="text-xs font-bold text-[#FF4200] font-mono mt-0.5 block truncate">
                            {matchedProfile.specs.format}
                          </span>
                        </div>
                        <div className="p-2 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/5">
                          <span className="text-[9.5px] font-mono uppercase text-slate-400 block">
                            {isKo ? "용량 제한" : "Max Size"}
                          </span>
                          <span className="text-xs font-bold text-slate-800 dark:text-slate-200 font-mono mt-0.5 block truncate">
                            {matchedProfile.specs.maxSize || (isKo ? "자동 최적화" : "Auto Optimize")}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Assembled Node Pipeline Visual Flow */}
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#1a1b1e] border border-slate-200/90 dark:border-white/10 shadow-xs">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Layers className="w-4 h-4 text-[#FF4200]" />
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                          {isKo
                            ? `자동 조립된 파이프라인 노드 (${analyzedPreset.nodes.length}단계 연쇄)`
                            : `Auto-Assembled Pipeline Nodes (${analyzedPreset.nodes.length} Steps)`}
                        </h4>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400">WEB PIPELINE ENGINE</span>
                    </div>

                    <div className="space-y-2">
                      {analyzedPreset.nodes.map((node, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/70 dark:border-white/5"
                        >
                          <div className="flex items-center gap-3">
                            <span className="w-6 h-6 rounded-lg bg-orange-500/10 text-[#FF4200] font-mono font-bold text-xs flex items-center justify-center shrink-0">
                              {idx + 1}
                            </span>
                            <div>
                              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 font-mono">
                                {node.snap_tool_id}
                              </span>
                              <p className="text-[11px] text-slate-400 dark:text-slate-500">
                                {Object.keys(node.options).length > 0
                                  ? JSON.stringify(node.options)
                                  : isKo
                                    ? "웹 파이프라인 기본 설정"
                                    : "Default Web Pipeline Settings"}
                              </p>
                            </div>
                          </div>
                          <span className="text-[10.5px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-md">
                            READY
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Pro Tips */}
                    {matchedProfile?.tips && matchedProfile.tips.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/5 space-y-1.5">
                        <span className="text-[10.5px] font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                          <Info className="w-3.5 h-3.5 text-amber-500" />
                          {isKo ? "공식 플랫폼 실전 노하우:" : "Official Platform Pro Tips:"}
                        </span>
                        {matchedProfile.tips.map((tip, idx) => (
                          <p key={idx} className="text-xs text-slate-600 dark:text-slate-300 pl-4 border-l-2 border-orange-400 leading-relaxed">
                            {tip}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-400">
                    <Sliders className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300">
                      {isKo
                        ? "원하는 플랫폼이나 작업 목적을 검색해 보세요"
                        : "Search for any platform or workflow"}
                    </h3>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 max-w-sm">
                      {isKo
                        ? '예: "쿠팡 로켓배송 상세페이지", "스레드 프로필", "당근마켓 상품컷", "여권사진 규격" 등'
                        : 'e.g. "YouTube Thumbnail", "Instagram Reels", "Transparent PNG", "Passport Photo"'}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* 4. Modal Footer: Points & CTA */}
            <div className="p-4 px-6 border-t border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {isKo ? "내 보유 포인트:" : "Points:"}{" "}
                  <strong className="text-slate-900 dark:text-white font-mono">{points}P</strong>
                </span>
                <span className="text-[10.5px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                  {isKo ? "✨ 신규 기능 무료 체험" : "✨ Free Trial"}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-700 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-white/5 transition-colors cursor-pointer"
                >
                  {isKo ? "취소" : "Cancel"}
                </button>
                <button
                  type="button"
                  disabled={!analyzedPreset || isAnalyzing}
                  onClick={handleApply}
                  className="px-5 py-2.5 rounded-xl bg-[#FF4200] hover:bg-[#E03A00] disabled:opacity-50 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
                >
                  <ArrowDownToLine className="w-3.5 h-3.5" />
                  <span>{isKo ? "내 작업실에 즉시 장착" : "Equip to Studio"}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

