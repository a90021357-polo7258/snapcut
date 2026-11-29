import {
  CATEGORIES,
  FEATURE_BUNDLES,
  type Modality,
  PIPELINE_TEMPLATES,
  type PipelineTemplate,
  TOOLS,
  templateRequiredBundles,
} from "@snapotter/shared";
import { AnimatePresence, motion } from "framer-motion";
import { useCommonDict } from "@/i18n/use-common-dict";
import {
  ArrowRight,
  Briefcase,
  Check,
  ChevronRight,
  Coins,
  Compass,
  Cpu,
  Download,
  FileArchive,
  FileAudio,
  FileImage,
  FileText,
  FileVideo,
  Film,
  Image as ImageIcon,
  Layers,
  Loader2,
  Megaphone,
  Package,
  Plus,
  Send,
  Share2,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Trash2,
  Upload,
  Workflow,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { SearchBar } from "@/components/common/search-bar";
import { useTranslation } from "@/contexts/i18n-context";
import { useFuseSearch } from "@/hooks/use-fuse-search";
import { apiGet } from "@/lib/api";
import { ICON_MAP } from "@/lib/icon-map";
import { getTemplateDescription, getTemplateName } from "@/lib/template-i18n";
import { getCategoryName, getModalityName, getToolDescription, getToolName } from "@/lib/tool-i18n";
import { cn } from "@/lib/utils";
import { useFeaturesStore } from "@/stores/features-store";
import { useCommunityStore } from "@/stores/community-store";
import type { SavedPipeline } from "@/stores/pipeline-store";
import {
  SNAP_PRESETS,
  getLocalizedPresetCategoryLabel,
  presetTo1351Steps,
} from "@/lib/community/snap-cut-adapter";

const EXCLUDED_TOOLS = new Set(["pipeline", "compare", "find-duplicates", "collage", "compose"]);
const MODALITY_ORDER: Modality[] = ["image", "document", "audio", "video", "file"];

const PRESET_CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  all: Sparkles,
  ecommerce: ShoppingBag,
  public_document: FileText,
  social: Share2,
  media: Layers,
  marketing: Megaphone,
  shortform: Film,
  portfolio: Briefcase,
  crowdfunding: Coins,
  aso: Smartphone,
  ai_data: Cpu,
  digital_goods: Package,
};

interface CategoryFlyoutPaletteProps {
  onAddStep: (toolId: string) => void;
  onUseTemplate: (template: PipelineTemplate) => void;
  savedPipelines: SavedPipeline[];
  onLoadPipeline: (pipeline: SavedPipeline) => void;
  onExportPipeline: (pipeline: SavedPipeline) => void;
  onDeletePipeline: (pipelineId: string) => void;
  onSharePipeline?: (pipeline: SavedPipeline) => void;
  onTransferPipeline?: (pipeline: { id: string; name: string }) => void;
  onImportPipeline: () => void;
  importError?: string | null;
  className?: string;
}

export function CategoryFlyoutPalette({
  onAddStep,
  onUseTemplate,
  savedPipelines,
  onLoadPipeline,
  onExportPipeline,
  onDeletePipeline,
  onSharePipeline,
  onTransferPipeline,
  onImportPipeline,
  importError,
  className,
}: CategoryFlyoutPaletteProps) {
  const { t } = useTranslation();
  const sendToManager = useCommunityStore((s) => s.sendToManager);
  const managedPipelines = useCommunityStore((s) => s.managedPipelines);
  const [search, setSearch] = useState("");
  const [disabledTools, setDisabledTools] = useState<string[]>([]);
  const [experimentalEnabled, setExperimentalEnabled] = useState(false);
  const [pipelineToolIds, setPipelineToolIds] = useState<string[] | null>(null);
  const [hoveredPresetCategory, setHoveredPresetCategory] = useState<string | null>(null);
  const [tier2Top, setTier2Top] = useState<number>(0);
  const { locale } = useTranslation();
  const isKo = !locale || locale === "ko" || locale.startsWith("ko-");
  const ad = useCommonDict().automate;

  useEffect(() => {
    apiGet<{ settings: Record<string, string> }>("/v1/settings")
      .then((data) => {
        setDisabledTools(
          data.settings.disabledTools ? JSON.parse(data.settings.disabledTools) : [],
        );
        setExperimentalEnabled(data.settings.enableExperimentalTools === "true");
      })
      .catch(() => {});

    apiGet<{ toolIds: string[] }>("/v1/pipeline/tools")
      .then((data) => setPipelineToolIds(data.toolIds))
      .catch(() => {});
  }, []);

  const preFiltered = useMemo(() => {
    return TOOLS.filter((tool) => {
      if (EXCLUDED_TOOLS.has(tool.id)) return false;
      if (disabledTools.includes(tool.id)) return false;
      if (tool.experimental && !experimentalEnabled) return false;
      if (pipelineToolIds && !pipelineToolIds.includes(tool.id)) return false;
      return true;
    });
  }, [disabledTools, experimentalEnabled, pipelineToolIds]);

  // 66개 공식 규격 프리셋 1351 파이프라인 템플릿 변환 및 통합
  const officialTemplates = useMemo(() => {
    const list: Array<PipelineTemplate & { name?: string; description?: string; category: string; categoryLabel: string }> = [];

    // 1. 66개 공식 규격 (SnapCut Presets)
    for (const p of SNAP_PRESETS) {
      const modality: Modality =
        p.category === "shortform" || p.category === "media"
          ? "video"
          : p.category === "public_document"
          ? "document"
          : "image";

      list.push({
        id: p.preset_id,
        name: p.title,
        description: p.description,
        category: p.category,
        categoryLabel: getLocalizedPresetCategoryLabel(p.category, locale),
        modality,
        steps: presetTo1351Steps(p),
      });
    }

    return list;
  }, [locale]);

  // 공식 규격 카테고리 1차 레일 목록 (전체 공식 규격 + 세부 서브섹션)
  const presetCategoryList = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const tpl of officialTemplates) {
      counts[tpl.category] = (counts[tpl.category] || 0) + 1;
    }
    const categories = Object.entries(counts)
      .map(([key, count]) => ({
        key,
        label: getLocalizedPresetCategoryLabel(key, locale),
        count,
      }))
      .sort((a, b) => b.count - a.count);

    return [
      {
        key: "all",
        label: isKo ? "전체 공식 규격" : (ad?.flyoutAllSpecs || getLocalizedPresetCategoryLabel("all", locale)),
        count: officialTemplates.length,
      },
      ...categories,
    ];
  }, [officialTemplates, locale, isKo, ad?.flyoutAllSpecs]);

  // 선택/호버된 카테고리에 따른 필터링 결과
  const displayedOfficialTemplates = useMemo(() => {
    if (!hoveredPresetCategory || hoveredPresetCategory === "all") return officialTemplates;
    return officialTemplates.filter((p) => p.category === hoveredPresetCategory);
  }, [officialTemplates, hoveredPresetCategory]);

  // 현재 활성화된 카테고리 헤더 정보
  const activePresetCategoryInfo = useMemo(() => {
    if (!hoveredPresetCategory || hoveredPresetCategory === "all") {
      return {
        key: "all",
        label: isKo ? "전체 공식 규격" : (ad?.flyoutAllSpecs || getLocalizedPresetCategoryLabel("all", locale)),
        count: officialTemplates.length,
        icon: Sparkles,
      };
    }
    const found = presetCategoryList.find((c) => c.key === hoveredPresetCategory);
    return {
      key: hoveredPresetCategory,
      label: found?.label || getLocalizedPresetCategoryLabel(hoveredPresetCategory, locale),
      count: found?.count || displayedOfficialTemplates.length,
      icon: PRESET_CATEGORY_ICONS[hoveredPresetCategory] || Sparkles,
    };
  }, [hoveredPresetCategory, presetCategoryList, officialTemplates.length, displayedOfficialTemplates.length, locale, isKo, ad?.flyoutAllSpecs]);

  const searchedTools = useFuseSearch(preFiltered, search);

  const groupedTools = useMemo(() => {
    const groups: Record<string, typeof preFiltered> = {};
    for (const tool of preFiltered) {
      const cat = tool.category || "other";
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(tool);
    }
    return groups;
  }, [preFiltered]);

  // Active flyout category ID (can be cat.id or "templates" or "saved")
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [flyoutTop, setFlyoutTop] = useState<number>(8);
  const [maxFlyoutHeight, setMaxFlyoutHeight] = useState<number>(560);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const flyoutRef = useRef<HTMLDivElement>(null);
  const tier2Ref = useRef<HTMLDivElement>(null);

  // 1차 카테고리 항목 호버 시: 해당 버튼의 수직 위치(Y)에 2차 모달을 1:1로 밀착 앵커링
  const handleCategoryItemHover = useCallback(
    (catKey: string, e: React.MouseEvent<HTMLButtonElement>) => {
      setHoveredPresetCategory(catKey);

      if (flyoutRef.current) {
        const tier1Rect = flyoutRef.current.getBoundingClientRect();
        const buttonRect = e.currentTarget.getBoundingClientRect();
        // 1차 모달 상단 기준 버튼의 상대 Y 오프셋
        const buttonRelativeTop = buttonRect.top - tier1Rect.top;
        const tier1Height = flyoutRef.current.offsetHeight;

        const count =
          catKey === "all"
            ? officialTemplates.length
            : officialTemplates.filter((p) => p.category === catKey).length;

        // 2차 모달 예상 높이: 헤더(약 44px) + 카드들(1개당 약 110px) + 광장 링크(48px)
        const estimatedTier2Height = Math.min(
          maxFlyoutHeight,
          Math.max(210, count * 110 + 96),
        );

        // 기본값: 해당 버튼 상단 라인에 2차 모달 상단을 맞춤
        let targetTop = buttonRelativeTop;

        // 1차 모달 바닥선(또는 최대 높이)을 초과할 경우 하단 정렬 클램프 (빨간선 라인 밀착)
        if (targetTop + estimatedTier2Height > tier1Height) {
          targetTop = Math.max(0, tier1Height - estimatedTier2Height);
        }

        setTier2Top(Math.max(0, Math.round(targetTop)));
      }
    },
    [officialTemplates, maxFlyoutHeight],
  );

  // 2차 모달의 실제 높이가 측정된 후 바닥선 초과 여부 자동 정밀 보정
  useEffect(() => {
    if (hoveredPresetCategory && tier2Ref.current && flyoutRef.current) {
      const tier1Height = flyoutRef.current.offsetHeight;
      const tier2Height = tier2Ref.current.offsetHeight;

      setTier2Top((currentTop) => {
        if (currentTop + tier2Height > tier1Height) {
          return Math.max(0, Math.round(tier1Height - tier2Height));
        }
        return currentTop;
      });
    }
  }, [hoveredPresetCategory, displayedOfficialTemplates.length]);

  // Safe Hover Tunnel handlers with dynamic vertical anchoring & bottom boundary clamp
  const handleCategoryMouseEnter = useCallback(
    (catId: string, e: React.MouseEvent<HTMLElement>) => {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
        closeTimeoutRef.current = null;
      }
      setActiveCategory(catId);
      if (catId === "templates") {
        setHoveredPresetCategory(null);
        setTier2Top(0);
      }

      // Dynamically align flyout with hovered category item
      if (containerRef.current) {
        const containerRect = containerRef.current.getBoundingClientRect();
        const itemRect = e.currentTarget.getBoundingClientRect();
        const relativeTop = itemRect.top - containerRect.top;
        const containerHeight = containerRect.height;

        // Content-aware estimated height
        let estimatedHeight = 220;
        if (catId === "templates") {
          estimatedHeight = Math.min(560, containerHeight - 24);
        } else if (catId === "conversion" || catId === "optimization") {
          estimatedHeight = Math.min(480, containerHeight - 24);
        } else if (groupedTools[catId]) {
          estimatedHeight = Math.min(Math.max(120, groupedTools[catId].length * 62 + 20), containerHeight - 24);
        }

        // Keep flyout completely within container bottom boundary
        let targetTop = relativeTop;
        if (targetTop + estimatedHeight > containerHeight - 12) {
          targetTop = Math.max(8, containerHeight - estimatedHeight - 12);
        }
        targetTop = Math.max(8, targetTop);

        const computedMaxHeight = Math.min(620, Math.max(200, containerHeight - 24));

        setFlyoutTop(targetTop);
        setMaxFlyoutHeight(computedMaxHeight);
      }
    },
    [groupedTools],
  );

  // Re-adjust flyoutTop precisely once flyoutRef is measured
  useEffect(() => {
    if (activeCategory && flyoutRef.current && containerRef.current) {
      const containerHeight = containerRef.current.clientHeight;
      const flyoutHeight = flyoutRef.current.offsetHeight;

      setFlyoutTop((currentTop) => {
        if (currentTop + flyoutHeight > containerHeight - 12) {
          return Math.max(8, containerHeight - flyoutHeight - 12);
        }
        return currentTop;
      });
    }
  }, [activeCategory]);

  const handleCategoryMouseLeave = useCallback(() => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = setTimeout(() => {
      setActiveCategory(null);
    }, 140);
  }, []);

  const handleFlyoutMouseEnter = useCallback(() => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  }, []);

  const handleFlyoutMouseLeave = useCallback(() => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = setTimeout(() => {
      setActiveCategory(null);
    }, 140);
  }, []);

  // Close flyout on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setActiveCategory(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isSearching = search.trim().length > 0;

  return (
    <div
      ref={containerRef}
      className={cn("flex flex-col h-full relative select-none", className)}
    >
      {/* 1. Top Search Bar */}
      <div className="p-3 border-b border-border/50 shrink-0 bg-background">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder={t.automate.searchToolsPlaceholder}
        />
      </div>

      {/* 2. Main Body: Either Inline Search Results OR Compact Category Rail */}
      {isSearching ? (
        /* Inline search results */
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {searchedTools.length === 0 ? (
            <p className="text-xs text-muted-foreground text-center py-8">
              {t.fullscreenGrid.noToolsFound}
            </p>
          ) : (
            searchedTools.map((tool) => (
              <ToolRow
                key={tool.id}
                tool={tool}
                onAdd={onAddStep}
              />
            ))
          )}
        </div>
      ) : (
        /* Google AI Studio style category rail */
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {/* Section: Tools Categories */}
          <div className="px-2 pt-1 pb-1.5 flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {t.automate.toolPalette}
            </span>
            <span className="text-[10px] font-mono font-medium text-slate-400">
              {preFiltered.length} tools
            </span>
          </div>

          {CATEGORIES.map((cat) => {
            const count = groupedTools[cat.id]?.length ?? 0;
            if (count === 0) return null;
            const CatIcon =
              (ICON_MAP[cat.icon] as React.ComponentType<{ className?: string }>) ?? FileImage;
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                onMouseEnter={(e) => handleCategoryMouseEnter(cat.id, e)}
                onMouseLeave={handleCategoryMouseLeave}
                className={cn(
                  "w-full flex items-center justify-between px-2.5 py-2.5 rounded-xl text-start transition-all duration-150 cursor-pointer group border select-none",
                  isActive
                    ? "bg-white dark:bg-slate-800/95 border-slate-300/80 dark:border-slate-700 text-slate-950 dark:text-white shadow-xs"
                    : "border-transparent text-slate-700 dark:text-slate-300 hover:border-slate-200 dark:hover:border-slate-800 hover:bg-slate-50/90 dark:hover:bg-slate-800/60 hover:text-slate-950 dark:hover:text-white",
                )}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {/* Left Active Indicator Bar */}
                  <div
                    className={cn(
                      "w-1 h-4 rounded-full transition-all shrink-0",
                      isActive
                        ? "bg-[#FF4200]"
                        : "bg-transparent group-hover:bg-slate-300 dark:group-hover:bg-slate-600",
                    )}
                  />

                  {/* Icon Box */}
                  <div
                    className={cn(
                      "w-7 h-7 rounded-lg flex items-center justify-center transition-all shrink-0 border",
                      isActive
                        ? "bg-[#FF4200] text-white border-[#FF4200] shadow-2xs"
                        : "bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300 border-slate-200/60 dark:border-slate-700/60 group-hover:bg-orange-50 group-hover:text-[#FF4200] group-hover:border-orange-200",
                    )}
                  >
                    <CatIcon className="h-4 w-4" />
                  </div>

                  {/* Label */}
                  <span
                    className={cn(
                      "text-[13px] tracking-tight truncate",
                      isActive ? "font-bold text-slate-950 dark:text-white" : "font-semibold text-slate-800 dark:text-slate-200 group-hover:text-slate-950 dark:group-hover:text-white",
                    )}
                  >
                    {getCategoryName(t, cat.id, cat.name)}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {/* Count Badge */}
                  <span
                    className={cn(
                      "text-[11px] px-2 py-0.5 rounded-md font-mono transition-colors border",
                      isActive
                        ? "bg-orange-50 dark:bg-orange-950/40 text-[#FF4200] font-extrabold border-orange-200 dark:border-orange-900/50 shadow-2xs"
                        : "bg-slate-100/90 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 font-bold border-slate-200/60 dark:border-slate-700/60 group-hover:bg-orange-50 group-hover:text-[#FF4200] group-hover:border-orange-200",
                    )}
                  >
                    {count}
                  </span>
                  <ChevronRight
                    className={cn(
                      "h-4 w-4 transition-all duration-150",
                      isActive
                        ? "text-[#FF4200] translate-x-0.5"
                        : "text-slate-400 group-hover:text-[#FF4200] group-hover:translate-x-0.5",
                    )}
                  />
                </div>
              </button>
            );
          })}

          {/* Section Divider */}
          <div className="my-2 border-t border-border/70" />

          {/* Section: Pipelines (파이프라인) */}
          <div className="px-2 pt-1 pb-1.5 flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {isKo ? "파이프라인" : (ad?.flyoutPipelines || "Pipelines")}
            </span>
          </div>

          {/* 1) Templates Category Item */}
          <button
            type="button"
            onClick={(e) => handleCategoryMouseEnter("templates", e)}
            onMouseEnter={(e) => handleCategoryMouseEnter("templates", e)}
            onMouseLeave={handleCategoryMouseLeave}
            className={cn(
              "w-full flex items-center justify-between px-2.5 py-2.5 rounded-xl text-start transition-all duration-150 cursor-pointer group border select-none",
              activeCategory === "templates"
                ? "bg-white dark:bg-slate-800/95 border-slate-300/80 dark:border-slate-700 text-slate-950 dark:text-white shadow-xs"
                : "border-transparent text-slate-700 dark:text-slate-300 hover:border-slate-200 dark:hover:border-slate-800 hover:bg-slate-50/90 dark:hover:bg-slate-800/60 hover:text-slate-950 dark:hover:text-white",
            )}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              {/* Left Active Indicator Bar */}
              <div
                className={cn(
                  "w-1 h-4 rounded-full transition-all shrink-0",
                  activeCategory === "templates"
                    ? "bg-[#FF4200]"
                    : "bg-transparent group-hover:bg-slate-300 dark:group-hover:bg-slate-600",
                )}
              />

              {/* Icon Box */}
              <div
                className={cn(
                  "w-7 h-7 rounded-lg flex items-center justify-center transition-all shrink-0 border",
                  activeCategory === "templates"
                    ? "bg-[#FF4200] text-white border-[#FF4200] shadow-2xs"
                    : "bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300 border-slate-200/60 dark:border-slate-700/60 group-hover:bg-orange-50 group-hover:text-[#FF4200] group-hover:border-orange-200",
                )}
              >
                <Sparkles className="h-4 w-4" />
              </div>

              {/* Label */}
              <span
                className={cn(
                  "text-[13px] tracking-tight truncate",
                  activeCategory === "templates" ? "font-bold text-slate-950 dark:text-white" : "font-semibold text-slate-800 dark:text-slate-200 group-hover:text-slate-950 dark:group-hover:text-white",
                )}
              >
                {isKo ? "공식 규격" : (ad?.flyoutOfficial || "Official Specs")}
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <span
                className={cn(
                  "text-[11px] px-2 py-0.5 rounded-md font-mono transition-colors border",
                  activeCategory === "templates"
                    ? "bg-orange-50 dark:bg-orange-950/40 text-[#FF4200] font-extrabold border-orange-200 dark:border-orange-900/50 shadow-2xs"
                    : "bg-slate-100/90 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 font-bold border-slate-200/60 dark:border-slate-700/60 group-hover:bg-orange-50 group-hover:text-[#FF4200] group-hover:border-orange-200",
                )}
              >
                {officialTemplates.length}
              </span>
              <ChevronRight
                className={cn(
                  "h-4 w-4 transition-all duration-150",
                  activeCategory === "templates"
                    ? "text-[#FF4200] translate-x-0.5"
                    : "text-slate-400 group-hover:text-[#FF4200] group-hover:translate-x-0.5",
                )}
              />
            </div>
          </button>

          {/* 2) Saved Pipelines Category Item */}
          <button
            type="button"
            onClick={(e) => handleCategoryMouseEnter("saved", e)}
            onMouseEnter={(e) => handleCategoryMouseEnter("saved", e)}
            onMouseLeave={handleCategoryMouseLeave}
            className={cn(
              "w-full flex items-center justify-between px-2.5 py-2.5 rounded-xl text-start transition-all duration-150 cursor-pointer group border select-none",
              activeCategory === "saved"
                ? "bg-white dark:bg-slate-800/95 border-slate-300/80 dark:border-slate-700 text-slate-950 dark:text-white shadow-xs"
                : "border-transparent text-slate-700 dark:text-slate-300 hover:border-slate-200 dark:hover:border-slate-800 hover:bg-slate-50/90 dark:hover:bg-slate-800/60 hover:text-slate-950 dark:hover:text-white",
            )}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              {/* Left Active Indicator Bar */}
              <div
                className={cn(
                  "w-1 h-4 rounded-full transition-all shrink-0",
                  activeCategory === "saved"
                    ? "bg-[#FF4200]"
                    : "bg-transparent group-hover:bg-slate-300 dark:group-hover:bg-slate-600",
                )}
              />

              {/* Icon Box */}
              <div
                className={cn(
                  "w-7 h-7 rounded-lg flex items-center justify-center transition-all shrink-0 border",
                  activeCategory === "saved"
                    ? "bg-[#FF4200] text-white border-[#FF4200] shadow-2xs"
                    : "bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300 border-slate-200/60 dark:border-slate-700/60 group-hover:bg-orange-50 group-hover:text-[#FF4200] group-hover:border-orange-200",
                )}
              >
                <Workflow className="h-4 w-4" />
              </div>

              {/* Label */}
              <span
                className={cn(
                  "text-[13px] tracking-tight truncate",
                  activeCategory === "saved" ? "font-bold text-slate-950 dark:text-white" : "font-semibold text-slate-800 dark:text-slate-200 group-hover:text-slate-950 dark:group-hover:text-white",
                )}
              >
                {isKo ? "개인저장" : (ad?.flyoutSaved || "Saved")}
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <span
                className={cn(
                  "text-[11px] px-2 py-0.5 rounded-md font-mono transition-colors border",
                  activeCategory === "saved"
                    ? "bg-orange-50 dark:bg-orange-950/40 text-[#FF4200] font-extrabold border-orange-200 dark:border-orange-900/50 shadow-2xs"
                    : "bg-slate-100/90 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 font-bold border-slate-200/60 dark:border-slate-700/60 group-hover:bg-orange-50 group-hover:text-[#FF4200] group-hover:border-orange-200",
                )}
              >
                {savedPipelines.length}
              </span>
              <ChevronRight
                className={cn(
                  "h-4 w-4 transition-all duration-150",
                  activeCategory === "saved"
                    ? "text-[#FF4200] translate-x-0.5"
                    : "text-slate-400 group-hover:text-[#FF4200] group-hover:translate-x-0.5",
                )}
              />
            </div>
          </button>
        </div>
      )}

      {/* 3. Pure Swiss Bento Floating Flyout Panel */}
      <AnimatePresence>
        {activeCategory && !isSearching && (
          activeCategory === "templates" ? (
            /* Scenario B: 2-Tier Cascading Flyout for Official Presets */
            <div
              key="templates-cascade-wrapper"
              style={{
                top: `${flyoutTop}px`,
                maxHeight: `${maxFlyoutHeight}px`,
              }}
              onMouseEnter={handleFlyoutMouseEnter}
              onMouseLeave={handleFlyoutMouseLeave}
              className="absolute left-full ml-1.5 z-50 flex items-start gap-1.5"
            >
              {/* Tier 1 Flyout: Category Vertical Rail (230px) */}
              <motion.div
                ref={flyoutRef}
                initial={{ opacity: 0, x: -8, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -6, scale: 0.98, transition: { duration: 0.12 } }}
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                style={{ maxHeight: `${maxFlyoutHeight}px` }}
                className="w-[230px] bg-slate-100/98 dark:bg-[#141519]/98 backdrop-blur-xl border border-slate-300/80 dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.16),0_4px_16px_rgba(0,0,0,0.08)] rounded-2xl flex flex-col overflow-hidden before:absolute before:-left-3 before:top-0 before:bottom-0 before:w-3 before:content-[''] shrink-0 select-none"
              >
                {/* 1차 모달 상단 헤더 */}
                <div className="px-3 pt-2.5 pb-2 flex items-center justify-between border-b border-border/50 shrink-0 bg-white/60 dark:bg-slate-900/40">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <Sparkles className="h-3.5 w-3.5 text-[#FF4200] shrink-0" />
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                      {isKo ? "공식 규격 카테고리" : (ad?.flyoutOfficialCats || "Official Spec Categories")}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-md bg-orange-50 dark:bg-orange-950/40 text-[#FF4200] border border-orange-200/60 dark:border-orange-900/50 shrink-0">
                    {officialTemplates.length}
                  </span>
                </div>

                {/* 1차 모달 카테고리 세로 목록 */}
                <div className="flex-1 overflow-y-auto p-1.5 space-y-1 custom-scrollbar">
                  {presetCategoryList.map((cat) => {
                    const CatIcon = PRESET_CATEGORY_ICONS[cat.key] || Sparkles;
                    const isHovered = hoveredPresetCategory === cat.key;

                    return (
                      <button
                        key={cat.key}
                        type="button"
                        onMouseEnter={(e) => handleCategoryItemHover(cat.key, e)}
                        className={cn(
                          "w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-start transition-all duration-150 cursor-pointer group border select-none",
                          isHovered
                            ? "bg-white dark:bg-slate-800/95 border-slate-300/80 dark:border-slate-700 text-slate-950 dark:text-white shadow-xs"
                            : "border-transparent text-slate-700 dark:text-slate-300 hover:border-slate-200 dark:hover:border-slate-800 hover:bg-slate-50/90 dark:hover:bg-slate-800/60",
                        )}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          {/* Active Indicator Bar */}
                          <div
                            className={cn(
                              "w-1 h-3.5 rounded-full transition-all shrink-0",
                              isHovered
                                ? "bg-[#FF4200]"
                                : "bg-transparent group-hover:bg-slate-300 dark:group-hover:bg-slate-600",
                            )}
                          />

                          {/* Icon Box */}
                          <div
                            className={cn(
                              "w-6 h-6 rounded-lg flex items-center justify-center transition-all shrink-0 border",
                              isHovered
                                ? "bg-[#FF4200] text-white border-[#FF4200] shadow-2xs"
                                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200/60 dark:border-slate-700/60 group-hover:bg-orange-50 group-hover:text-[#FF4200] group-hover:border-orange-200",
                            )}
                          >
                            <CatIcon className="h-3.5 w-3.5" />
                          </div>

                          {/* Category Label */}
                          <span
                            className={cn(
                              "text-xs tracking-tight truncate",
                              isHovered
                                ? "font-bold text-slate-950 dark:text-white"
                                : "font-semibold text-slate-700 dark:text-slate-300 group-hover:text-slate-950 dark:group-hover:text-white",
                            )}
                          >
                            {cat.label}
                          </span>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <span
                            className={cn(
                              "text-[10px] px-1.5 py-0.5 rounded-md font-mono transition-colors border",
                              isHovered
                                ? "bg-orange-50 dark:bg-orange-950/40 text-[#FF4200] font-extrabold border-orange-200 dark:border-orange-900/50 shadow-2xs"
                                : "bg-slate-100/90 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 font-bold border-slate-200/60 dark:border-slate-700/60 group-hover:bg-orange-50 group-hover:text-[#FF4200] group-hover:border-orange-200",
                            )}
                          >
                            {cat.count}
                          </span>
                          <ChevronRight
                            className={cn(
                              "h-3.5 w-3.5 transition-all duration-150",
                              isHovered
                                ? "text-[#FF4200] translate-x-0.5"
                                : "text-slate-400 group-hover:text-[#FF4200] group-hover:translate-x-0.5",
                            )}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>

              {/* Tier 2 Flyout: Pipeline Templates Vertical Scroll (360px) - Dynamically Anchored to Hovered Category Item */}
              <div
                style={{
                  transform: `translateY(${tier2Top}px)`,
                  transition: "transform 0.16s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
                className="shrink-0"
              >
                <AnimatePresence mode="wait">
                  {hoveredPresetCategory && (
                    <motion.div
                      ref={tier2Ref}
                      key={hoveredPresetCategory}
                      initial={{ opacity: 0, x: -8, scale: 0.98 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: -6, scale: 0.98, transition: { duration: 0.08 } }}
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      style={{ maxHeight: `${Math.max(220, maxFlyoutHeight - tier2Top)}px` }}
                      className="w-[360px] bg-slate-100/98 dark:bg-[#141519]/98 backdrop-blur-xl border border-slate-300/80 dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.16),0_4px_16px_rgba(0,0,0,0.08)] rounded-2xl flex flex-col overflow-hidden before:absolute before:-left-3 before:top-0 before:bottom-0 before:w-3 before:content-[''] shrink-0 select-none"
                    >
                      {/* 2차 모달 상단 헤더 */}
                      <div className="px-3.5 py-2.5 flex items-center justify-between border-b border-border/50 shrink-0 bg-white/60 dark:bg-slate-900/40 backdrop-blur-sm">
                        <div className="flex items-center gap-2 min-w-0">
                          <div className="w-5 h-5 rounded-md bg-[#FF4200]/10 flex items-center justify-center text-[#FF4200] shrink-0">
                            {(() => {
                              const IconComponent = activePresetCategoryInfo.icon;
                              return <IconComponent className="h-3 w-3" />;
                            })()}
                          </div>
                          <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                            {activePresetCategoryInfo.label}
                          </span>
                          <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-muted text-muted-foreground shrink-0">
                            {displayedOfficialTemplates.length}{isKo ? "개" : (ad?.flyoutCountUnit || "")}
                          </span>
                        </div>
                        <span className="text-[10px] text-muted-foreground font-medium shrink-0">
                          {isKo ? "상하 스크롤 탐색" : (ad?.flyoutScrollHint || "Scroll vertically to browse")}
                        </span>
                      </div>

                      {/* 2차 모달 본문: 상하 세로 스크롤 카드 목록 */}
                      <div className="flex-1 overflow-y-auto p-2.5 pb-3 space-y-1.5 custom-scrollbar">
                        {displayedOfficialTemplates.map((tpl) => (
                          <TemplateFlyoutCard
                            key={tpl.id}
                            template={tpl}
                            onUse={(tplToUse) => {
                              onUseTemplate(tplToUse);
                            }}
                          />
                        ))}

                        {/* 크리에이터 광장 바로가기 버튼 */}
                        <Link
                          to="/community"
                          onClick={() => setActiveCategory(null)}
                          className="w-full flex items-center justify-between p-2.5 mt-2 rounded-xl bg-slate-50/90 hover:bg-orange-50/70 dark:bg-slate-800/60 dark:hover:bg-orange-950/30 border border-slate-200/90 dark:border-white/10 hover:border-[#FF4200]/50 transition-all duration-200 group cursor-pointer shadow-2xs active:scale-[0.99]"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-7 h-7 rounded-lg bg-white dark:bg-slate-700/80 border border-slate-200/60 dark:border-slate-600 flex items-center justify-center text-slate-500 group-hover:text-[#FF4200] group-hover:bg-orange-50 transition-colors shadow-2xs shrink-0">
                              <Compass className="h-3.5 w-3.5 group-hover:rotate-45 transition-transform duration-300" />
                            </div>
                            <div className="text-start min-w-0">
                              <div className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-[#FF4200] transition-colors truncate">
                                {isKo ? "더 많은 파이프라인 보기" : (ad?.flyoutMoreTitle || "Explore More Pipelines")}
                              </div>
                              <div className="text-[10px] text-muted-foreground truncate">
                                {isKo ? "크리에이터 광장에서 실전 노하우 탐색" : (ad?.flyoutMoreDesc || "Browse real-world workflows in Creator Plaza")}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 text-[11px] font-medium text-slate-400 group-hover:text-[#FF4200] transition-colors shrink-0 ms-2">
                            <span>{isKo ? "광장 이동" : (ad?.flyoutGoPlaza || "Go to Plaza")}</span>
                            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                          </div>
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          ) : (
            /* Scenario A & C: Single Modal for Tools and Saved Pipelines */
            <motion.div
              ref={flyoutRef}
              key={activeCategory}
              style={{
                top: `${flyoutTop}px`,
                maxHeight: `${maxFlyoutHeight}px`,
              }}
              initial={{ opacity: 0, x: -8, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -6, scale: 0.98, transition: { duration: 0.12 } }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              onMouseEnter={handleFlyoutMouseEnter}
              onMouseLeave={handleFlyoutMouseLeave}
              className={cn(
                "absolute left-full ml-1.5 z-50 bg-slate-100/98 dark:bg-[#141519]/98 backdrop-blur-xl border border-slate-300/80 dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.16),0_4px_16px_rgba(0,0,0,0.08)] rounded-2xl flex flex-col overflow-hidden before:absolute before:-left-3 before:top-0 before:bottom-0 before:w-3 before:content-['']",
                activeCategory === "saved" ? "w-[380px]" : "w-[360px]"
              )}
            >
              {/* Flyout Content (Clean & Direct tool cards without redundant header) */}
              <div className="flex-1 overflow-y-auto p-2.5 pb-3 space-y-1.5 custom-scrollbar">
                {/* Scenario A: Tools Category */}
                {activeCategory !== "templates" && activeCategory !== "saved" && (
                  <>
                    {groupedTools[activeCategory]?.map((tool) => (
                      <ToolFlyoutCard
                        key={tool.id}
                        tool={tool}
                        onAdd={(toolId) => {
                          onAddStep(toolId);
                        }}
                      />
                    ))}
                  </>
                )}

                {/* Scenario C: Saved Pipelines (개인저장 목록 - 미니멀 Bento 규격) */}
                {activeCategory === "saved" && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between px-1 pb-1">
                      <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200">
                        {isKo ? "개인저장 목록" : (ad?.flyoutSavedList || "Saved Pipelines")}
                      </span>
                      <span className="text-[10px] font-mono text-muted-foreground">
                        {isKo ? `${savedPipelines.length}개 보관` : (ad?.flyoutSavedCount || "{count} saved").replace("{count}", String(savedPipelines.length))}
                      </span>
                    </div>

                    {savedPipelines.length === 0 ? (
                      <div className="py-8 text-center text-xs text-muted-foreground">
                        {isKo ? "저장된 커스텀 파이프라인이 없습니다." : (ad?.flyoutSavedEmpty || "No saved custom pipelines yet.")}
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        {savedPipelines.map((p) => {
                          const isTransferred = managedPipelines.some(
                            (m) => m.originSavedId === p.id || m.name === p.name
                          );

                          return (
                            <div
                              key={p.id}
                              className="flex items-center justify-between p-2.5 rounded-xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#1d1f25] hover:border-[#FF4200]/50 hover:shadow-xs transition-all group"
                            >
                              <button
                                type="button"
                                onClick={() => {
                                  onLoadPipeline(p);
                                }}
                                className="flex-1 text-start min-w-0 cursor-pointer pr-2"
                                title="클릭하여 작업실에 파이프라인 불러오기"
                              >
                                <div className="text-xs font-semibold text-foreground truncate group-hover:text-[#FF4200] transition-colors">
                                  {p.name}
                                </div>
                                <div className="text-[11px] text-muted-foreground">
                                  {isKo ? `${p.steps.length}개 스텝` : (ad?.flyoutStepsCount || "{count} steps").replace("{count}", String(p.steps.length))}
                                </div>
                              </button>

                              <div className="flex items-center gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  disabled={isTransferred}
                                  onClick={() => {
                                    if (isTransferred) return;
                                    sendToManager({
                                      id: p.id,
                                      name: p.name,
                                      description: p.description,
                                      steps: p.steps,
                                    });
                                    if (onTransferPipeline) {
                                      onTransferPipeline({ id: p.id, name: p.name });
                                    } else {
                                      toast.success(`'${p.name}' 파이프라인이 관리함으로 전송되었습니다!`, {
                                        description: "크리에이터 광장 > '파이프라인 관리'에서 커뮤니티 업로드 및 SNS 발행이 가능합니다.",
                                        action: {
                                          label: "관리함 이동",
                                          onClick: () => {
                                            window.location.href = "/pipelines";
                                          },
                                        },
                                      });
                                    }
                                  }}
                                  title={
                                    isTransferred
                                      ? "이미 파이프라인 관리함으로 전송 완료된 체인입니다"
                                      : "크리에이터 광장 파이프라인 관리로 전송"
                                  }
                                  className={cn(
                                    "flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all shadow-2xs",
                                    isTransferred
                                      ? "bg-slate-100 dark:bg-white/5 text-slate-400 dark:text-slate-500 border border-slate-200/80 dark:border-white/5 cursor-not-allowed opacity-80"
                                      : "bg-[#FF4200]/10 hover:bg-[#FF4200] text-[#FF4200] hover:text-white cursor-pointer group/send"
                                  )}
                                >
                                  {isTransferred ? (
                                    <>
                                      <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                                      <span>{isKo ? "전송 완료" : (ad?.flyoutSent || "Sent")}</span>
                                    </>
                                  ) : (
                                    <>
                                      <Send className="h-3 w-3 group-hover/send:-translate-y-0.5 group-hover/send:translate-x-0.5 transition-transform" />
                                      <span>{isKo ? "파이프라인 체인 전송" : (ad?.flyoutSendToManager || "Send to Pipeline Manager")}</span>
                                    </>
                                  )}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onDeletePipeline(p.id)}
                                  title={isKo ? "삭제" : (ad?.flyoutDelete || "Delete")}
                                  className="p-1.5 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors cursor-pointer"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          )
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Subcomponents                                                     */
/* ------------------------------------------------------------------ */

interface ToolRowProps {
  tool: { id: string; name: string; description: string; icon: string };
  onAdd: (toolId: string) => void;
}

function ToolRow({ tool, onAdd }: ToolRowProps) {
  const { t } = useTranslation();
  const Icon = (ICON_MAP[tool.icon] as React.ComponentType<{ className?: string }>) ?? FileImage;

  return (
    <button
      type="button"
      onClick={() => onAdd(tool.id)}
      className="flex items-center gap-2.5 w-full px-2.5 py-2 rounded-xl hover:bg-muted text-start transition-colors group cursor-pointer active:scale-[0.98]"
    >
      <div className="p-1.5 rounded-lg bg-muted group-hover:bg-primary/10 transition-colors shrink-0">
        <Icon className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs font-semibold text-foreground leading-tight">
          {getToolName(t, tool.id, tool.name)}
        </div>
        <div className="text-[11px] text-muted-foreground truncate leading-tight">
          {getToolDescription(t, tool.id, tool.description)}
        </div>
      </div>
      <Plus className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:text-[#FF4200] transition-all shrink-0" />
    </button>
  );
}

function ToolFlyoutCard({ tool, onAdd }: ToolRowProps) {
  const { t } = useTranslation();
  const [justAdded, setJustAdded] = useState(false);
  const Icon = (ICON_MAP[tool.icon] as React.ComponentType<{ className?: string }>) ?? FileImage;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAdd(tool.id);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 800);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        "w-full flex items-center justify-between p-2.5 rounded-xl border transition-all text-start group cursor-pointer shadow-xs active:scale-[0.98]",
        justAdded
          ? "border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/40"
          : "border-slate-200/90 dark:border-white/10 hover:border-[#FF4200]/50 bg-white dark:bg-[#1d1f25] hover:bg-white dark:hover:bg-[#22252d] hover:shadow-sm",
      )}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={cn(
            "p-2 rounded-lg transition-colors shrink-0",
            justAdded
              ? "bg-emerald-500 text-white"
              : "bg-slate-100 dark:bg-slate-800 group-hover:bg-[#FF4200]/10 text-foreground group-hover:text-[#FF4200]",
          )}
        >
          <Icon className="h-4 w-4" />
        </div>
        <div className="min-w-0">
          <div
            className={cn(
              "text-xs font-semibold transition-colors truncate",
              justAdded
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-foreground group-hover:text-[#FF4200]",
            )}
          >
            {getToolName(t, tool.id, tool.name)}
          </div>
          <div className="text-[11px] text-muted-foreground line-clamp-1">
            {getToolDescription(t, tool.id, tool.description)}
          </div>
        </div>
      </div>

      <div
        className={cn(
          "ms-2 p-1.5 rounded-lg transition-all shrink-0 shadow-xs",
          justAdded
            ? "bg-emerald-500 text-white scale-110"
            : "bg-muted/60 group-hover:bg-[#FF4200] text-muted-foreground group-hover:text-white",
        )}
      >
        {justAdded ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
      </div>
    </button>
  );
}

interface TemplateFlyoutCardProps {
  template: PipelineTemplate & {
    name?: string;
    description?: string;
    category?: string;
    categoryLabel?: string;
  };
  onUse: (template: PipelineTemplate) => void;
}

function TemplateFlyoutCard({ template, onUse }: TemplateFlyoutCardProps) {
  const { t } = useTranslation();
  const bundles = useFeaturesStore((s) => s.bundles);
  const installing = useFeaturesStore((s) => s.installing);
  const [justAdded, setJustAdded] = useState(false);

  const name = template.name || getTemplateName(t, template.id, template.id);
  const description = template.description || getTemplateDescription(t, template.id, "");
  const requiredBundles = useMemo(() => templateRequiredBundles(template), [template]);

  // Modality-specific signature icons matching tool aesthetic
  const Icon = useMemo(() => {
    switch (template.modality) {
      case "image":
        return ImageIcon;
      case "document":
        return FileText;
      case "audio":
        return FileAudio;
      case "video":
        return FileVideo;
      case "file":
      default:
        return FileArchive;
    }
  }, [template.modality]);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onUse(template);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 800);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        "w-full flex flex-col gap-2 p-2.5 rounded-xl border transition-all text-start group cursor-pointer shadow-xs active:scale-[0.99]",
        justAdded
          ? "border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/40"
          : "border-slate-200/90 dark:border-white/10 hover:border-[#FF4200]/50 bg-white dark:bg-[#1d1f25] hover:bg-white dark:hover:bg-[#22252d] hover:shadow-sm",
      )}
    >
      {/* 1. Header: Icon + Name + Plus/Check */}
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={cn(
              "p-1.5 rounded-lg transition-colors shrink-0",
              justAdded
                ? "bg-emerald-500 text-white"
                : "bg-slate-100 dark:bg-slate-800 group-hover:bg-[#FF4200]/10 text-foreground group-hover:text-[#FF4200]",
            )}
          >
            <Icon className="h-3.5 w-3.5" />
          </div>
          <span
            className={cn(
              "text-xs font-semibold transition-colors truncate",
              justAdded
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-foreground group-hover:text-[#FF4200]",
            )}
          >
            {name}
          </span>
        </div>

        <div
          className={cn(
            "ms-2 p-1 rounded-lg transition-all shrink-0 shadow-xs",
            justAdded
              ? "bg-emerald-500 text-white scale-110"
              : "bg-muted/60 group-hover:bg-[#FF4200] text-muted-foreground group-hover:text-white",
          )}
        >
          {justAdded ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
        </div>
      </div>

      {/* 2. Full Description (원래 노란칸 텍스트 100% 보존) */}
      {description ? (
        <p className="text-[11px] text-muted-foreground leading-relaxed break-keep">
          {description}
        </p>
      ) : null}

      {/* 3. Steps Badges (원래 노란칸의 스텝 태그들: [리사이즈] [변환] 등) */}
      <div className="flex flex-wrap items-center gap-1">
        {template.steps.map((step, i) => (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: steps are an ordered, static list
            key={`${step.toolId}-${i}`}
            className="text-[10px] px-1.5 py-0.5 rounded bg-muted/80 text-muted-foreground font-medium border border-border/40"
          >
            {getToolName(t, step.toolId, step.toolId)}
          </span>
        ))}
      </div>

      {/* 4. Required Bundles (원래 노란칸의 번들 배지: [📥 Background Removal] 등) */}
      {requiredBundles.length > 0 ? (
        <div className="flex flex-wrap items-center gap-1 pt-0.5">
          {requiredBundles.map((bundleId) => {
            const installed = bundles.find((b) => b.id === bundleId)?.status === "installed";
            const isInstalling = Boolean(installing[bundleId]);
            const label = FEATURE_BUNDLES[bundleId]?.name ?? bundleId;
            return (
              <span
                key={bundleId}
                className="inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded bg-orange-500/10 dark:bg-orange-500/20 text-[#FF4200] dark:text-[#FF6633] font-medium border border-orange-500/20"
              >
                {isInstalling ? (
                  <Loader2 className="h-2.5 w-2.5 animate-spin" />
                ) : installed ? null : (
                  <Download className="h-2.5 w-2.5" />
                )}
                {label}
              </span>
            );
          })}
        </div>
      ) : null}
    </button>
  );
}
