import React, { useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  X,
  Layers,
  Search,
  Check,
  ChevronRight,
  ArrowDownToLine,
  Filter,
  Compass,
  Sparkles,
} from "lucide-react";
import {
  SNAP_PRESETS,
  SNAP_CATEGORIES,
  getLocalizedPresetCategoryLabel,
  type SnapCutPreset,
} from "@/lib/community/snap-cut-adapter";
import { useTranslation } from "@/contexts/i18n-context";
import { isKoreanLocale } from "@/lib/community/community-i18n";

interface PresetCatalogModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyPreset: (preset: SnapCutPreset) => void;
  currentPresetId?: string | undefined;
  onOpenAiSearch?: () => void;
}

export function PresetCatalogModal({
  isOpen,
  onClose,
  onApplyPreset,
  currentPresetId,
  onOpenAiSearch,
}: PresetCatalogModalProps) {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredPresets = useMemo(() => {
    return SNAP_PRESETS.filter((p) => {
      const matchCat =
        selectedCategory === "all" || p.category === selectedCategory;
      const query = searchQuery.trim().toLowerCase();
      const matchSearch =
        !query ||
        p.title.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.nodes.some(
          (n) =>
            n.snap_tool_id.toLowerCase().includes(query) ||
            (n.tool_id && n.tool_id.toLowerCase().includes(query)),
        );
      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-hidden select-none">
          {/* Backdrop Blur Fade Motion (1351 메인 프로젝트 표준) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-md cursor-default"
          />

          {/* Modal Window Container (스프링 물리 엔진 모션) */}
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
            className="relative z-10 w-full max-w-4xl max-h-[85vh] bg-white dark:bg-[#1a1b1e] rounded-3xl shadow-2xl border border-slate-200/90 dark:border-white/10 flex flex-col overflow-hidden"
          >
          {/* Header */}
          <div className="px-6 py-4 border-b border-slate-200 dark:border-white/10 flex items-center justify-between shrink-0 bg-slate-50/50 dark:bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-orange-500/10 border border-orange-500/20 text-[#FF4200] flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    {isKo ? "공식 규격 파이프라인 카탈로그" : "Official Pipeline Catalog"}
                  </h2>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-orange-500/10 text-[#FF4200] border border-orange-500/20">
                    {isKo ? "66개 사전 탑재" : "66 Built-in"}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {isKo
                    ? "유튜브, 틱톡, 팟캐스트, 이커머스 등 검증된 크리에이터 미디어 가공 파이프라인을 원클릭으로 장착하세요."
                    : "Equip verified creator media processing pipelines for YouTube, TikTok, podcasts, and e-commerce in one click."}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search & Category Filter Bar */}
          <div className="px-6 py-3 border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#1a1b1e] shrink-0 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={
                  isKo
                    ? "프리셋 이름, 대상 플랫폼, 도구 검색 (예: 숏폼, 썸네일, webp...)"
                    : "Search preset name, platform, tool (e.g. shorts, thumbnail, webp...)"
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-slate-100/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:border-[#FF4200] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs"
                >
                  {isKo ? "지우기" : "Clear"}
                </button>
              )}
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  selectedCategory === "all"
                    ? "bg-[#FF4200] text-white shadow-xs"
                    : "bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10"
                }`}
              >
                {isKo ? `전체 (${SNAP_PRESETS.length})` : `All (${SNAP_PRESETS.length})`}
              </button>
              {SNAP_CATEGORIES.map((cat) => {
                const count = SNAP_PRESETS.filter((p) => p.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      selectedCategory === cat
                        ? "bg-[#FF4200] text-white shadow-xs"
                        : "bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10"
                    }`}
                  >
                    {getLocalizedPresetCategoryLabel(cat, locale)} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Preset Cards Grid */}
          <div className="flex-1 overflow-y-auto p-6 space-y-3 bg-slate-50/50 dark:bg-[#141517]">
            {filteredPresets.length === 0 ? (
              <div className="text-center py-12">
                <Filter className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  {isKo ? "일치하는 공식 프리셋이 없습니다." : "No matching official presets found."}
                </p>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                  {isKo
                    ? "검색어를 변경하거나 다른 카테고리를 선택해 보세요."
                    : "Try changing your search query or selecting another category."}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredPresets.map((preset) => {
                  const isCurrent = currentPresetId === preset.preset_id;
                  return (
                    <div
                      key={preset.preset_id}
                      className={`group p-4 rounded-xl border transition-all text-left flex flex-col justify-between ${
                        isCurrent
                          ? "bg-orange-50/50 dark:bg-orange-950/20 border-[#FF4200]/40 shadow-xs"
                          : "bg-white dark:bg-[#1a1b1e] border-slate-200/90 dark:border-white/10 hover:border-[#FF4200]/40 hover:shadow-md"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF4200] px-2 py-0.5 rounded-md bg-orange-500/10 border border-orange-500/20">
                            {getLocalizedPresetCategoryLabel(preset.category, locale)}
                          </span>
                          <span className="text-[11px] font-mono font-medium text-slate-400 dark:text-slate-500 truncate max-w-[140px]">
                            {preset.preset_id}
                          </span>
                        </div>

                        <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#FF4200] transition-colors line-clamp-1">
                          {preset.title}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                          {preset.description}
                        </p>

                        {/* Tools Flow Preview */}
                        <div className="mt-3 flex items-center gap-1.5 flex-wrap">
                          {preset.nodes.map((node, idx) => (
                            <React.Fragment key={idx}>
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-white/10">
                                {node.snap_tool_id}
                              </span>
                              {idx < preset.nodes.length - 1 && (
                                <ChevronRight className="w-3 h-3 text-slate-300 dark:text-slate-600 shrink-0" />
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      </div>

                      {/* Action Button */}
                      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/5 flex items-center justify-between">
                        <span className="text-[11px] text-slate-400">
                          {isKo ? `${preset.nodes.length}개 노드 연쇄` : `${preset.nodes.length} Chained Nodes`}
                        </span>
                        <button
                          type="button"
                          onClick={() => onApplyPreset(preset)}
                          className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                            isCurrent
                              ? "bg-emerald-500 text-white shadow-xs"
                              : "bg-[#FF4200] hover:bg-[#E03A00] text-white shadow-xs"
                          }`}
                        >
                          {isCurrent ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              {isKo ? "장착 중" : "Equipped"}
                            </>
                          ) : (
                            <>
                              <ArrowDownToLine className="w-3.5 h-3.5" />
                              {isKo ? "파이프라인 장착" : "Equip Pipeline"}
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Modal Footer: AI 실시간 규격 서치 & 크리에이터 광장 직행 바 */}
          <div className="p-3.5 px-6 border-t border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02] flex flex-wrap items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Compass className="w-4 h-4 text-[#FF4200]" />
              <span>
                {isKo
                  ? "원하는 규격이 없으신가요? AI가 즉석에서 파이프라인을 조립해 드립니다."
                  : "Can't find the spec you need? AI can assemble a pipeline on the fly."}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {onOpenAiSearch && (
                <button
                  type="button"
                  onClick={onOpenAiSearch}
                  className="px-3 py-1.5 rounded-xl bg-orange-500/10 hover:bg-[#FF4200] text-[#FF4200] hover:text-white transition-all text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-2xs group"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{isKo ? "AI 규격 자동 조립" : "AI Auto-Assemble"}</span>
                </button>
              )}
              <Link
                to="/community"
                onClick={onClose}
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 transition-all text-xs font-medium flex items-center gap-1 cursor-pointer"
              >
                <span>{isKo ? "광장 탐색" : "Explore Plaza"}</span>
                <ChevronRight className="w-3 h-3 text-slate-400" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
      )}
    </AnimatePresence>
  );
}
