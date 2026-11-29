import type { Tool } from "@snapotter/shared";
import { ANALYTICS_EVENTS, CATEGORIES, SECTIONS, TOOLS, toolSection } from "@snapotter/shared";
import {
  Archive,
  ChevronDown,
  ChevronRight,
  FileText,
  Image as ImageIcon,
  Layers,
  LayoutGrid,
  List,
  Music,
  Plus,
  Search,
  Video,
  X,
  ChevronLeft,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const EASE_EXPO = [0.16, 1, 0.3, 1] as const;
import { StripePricingTable } from "@/components/tools/eeat/StripePricingSection";
import { ToolCard } from "@/components/common/tool-card.js";
import { FeedbackDialog } from "@/components/feedback/feedback-dialog.js";
import { BentoShowcase } from "@/components/home/bento-showcase";
import { PreviewsCardGrid } from "@/components/home/PreviewsCardGrid";
import {
  InlineAboutView,
  InlineArchitectureView,
  InlineGuideView,
  InlineFaqView,
  InlineContactView,
  InlinePrivacyView,
  InlineTermsView,
  InlineCookiesView,
} from "@/components/home/inline-info-views";
import { ToolPage } from "@/pages/tool-page";
import { ScrubbingTextFill } from "@/components/tools/eeat/motion/ScrubbingTextFill";
import { ScrollDepthModalCTA } from "@/components/tools/eeat/motion/ScrollDepthModalCTA";
import { DirectionalFloatingBar } from "@/components/tools/eeat/motion/DirectionalFloatingBar";
import { FixedToolNavigationButtons } from "@/components/navigation/FixedToolNavigationButtons";
import { useFileStore } from "@/stores/file-store";
import { AppLayout } from "@/components/layout/app-layout.js";
import { CategorySidebar } from "@/components/layout/category-sidebar";
import { TrustFooter } from "@/components/layout/trust-footer";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { useFuseSearch } from "@/hooks/use-fuse-search.js";
import { usePageTitle } from "@/hooks/use-page-title.js";
import { useRecentTools } from "@/hooks/use-recent-tools.js";
import { useUtmAttribution } from "@/hooks/use-utm-attribution";
import type { FeedbackPromptVariant } from "@/lib/feedback.js";
import { format } from "@/lib/format.js";
import { ICON_MAP } from "@/lib/icon-map.js";
import { getCategoryName, getToolDescription, getToolName } from "@/lib/tool-i18n.js";
import { buildToolRequestDiscussionUrl } from "@/lib/tool-request.js";
import { normalizeToolId } from "@/lib/tool-aliases";
import { cn } from "@/lib/utils.js";
import { useAnalyticsStore } from "@/stores/analytics-store";
import { usePinnedToolsStore } from "@/stores/pinned-tools-store";
import { useSettingsStore } from "@/stores/settings-store";

interface TabDef {
  key: string;
  label: string;
}

const COLLAPSE_STORAGE_KEY = "snapotter-collapsed-sections";

function getCollapsedSections(): Set<string> {
  try {
    const raw = localStorage.getItem(COLLAPSE_STORAGE_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

function saveCollapsedSections(collapsed: Set<string>) {
  localStorage.setItem(COLLAPSE_STORAGE_KEY, JSON.stringify([...collapsed]));
}

const COLLAPSE_CATEGORY_STORAGE_KEY = "snapotter-collapsed-categories";

function getCollapsedCategories(): Set<string> {
  try {
    const raw = localStorage.getItem(COLLAPSE_CATEGORY_STORAGE_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

function saveCollapsedCategories(collapsed: Set<string>) {
  try {
    localStorage.setItem(COLLAPSE_CATEGORY_STORAGE_KEY, JSON.stringify([...collapsed]));
  } catch {
    // ignore
  }
}

const SECTION_TABS = new Set<string>(["all", ...SECTIONS.map((s) => s.id)]);

export function HomePage() {
  const { t } = useTranslation();
  const dict = useCommonDict();
  const homeDict = dict.home;
  const [activeTab, setActiveTab] = useState<string>("all");
  const [search, setSearch] = useState("");
  const { fetch: fetchSettings, disabledTools, experimentalEnabled, loaded } = useSettingsStore();
  const recentToolIds = useRecentTools();
  const pinnedIds = usePinnedToolsStore((s) => s.pinnedTools);
  const fetchPins = usePinnedToolsStore((s) => s.fetch);
  const analyticsConfig = useAnalyticsStore((s) => s.config);
  const analyticsConfigLoaded = useAnalyticsStore((s) => s.configLoaded);
  const analyticsOn = analyticsConfigLoaded && analyticsConfig?.enabled === true;
  const [requestOpen, setRequestOpen] = useState(false);
  const [requestVariant, setRequestVariant] = useState<FeedbackPromptVariant>("search-empty-v1");

  const openRequest = useCallback((variant: FeedbackPromptVariant) => {
    setRequestVariant(variant);
    setRequestOpen(true);
  }, []);

  const location = useLocation();
  const navigate = useNavigate();

  usePageTitle();
  useUtmAttribution();

  // 스크롤바 폭 실측 (Windows 환경 15px 누수 방지 및 패럴랙스 커튼 푸터 정밀 바인딩)
  const [scrollbarWidth, setScrollbarWidth] = useState(0);
  useEffect(() => {
    const mainEl = document.getElementById("main-content");
    if (!mainEl) return;
    const measure = () => setScrollbarWidth(mainEl.offsetWidth - mainEl.clientWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(mainEl);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  useEffect(() => {
    fetchPins();
  }, [fetchPins]);

  // Open a specific section tab when arriving via a breadcrumb link
  // (/?section=<sectionId>), then clean the URL so refresh/back doesn't re-pin it.
  useEffect(() => {
    const s = new URLSearchParams(location.search).get("section");
    if (s && SECTION_TABS.has(s)) {
      setActiveTab(s);
      navigate("/", { replace: true });
    }
  }, [location.search, navigate]);

  // ─── INLINE STUDIO WORKSPACE STATE (인앱 인라인 작업창 모션 전환) ───
  const [searchParams, setSearchParams] = useSearchParams();
  const toolParam = searchParams.get("tool");
  const viewParam = searchParams.get("view");

  type InlineViewType = "about" | "architecture" | "guide" | "faq" | "contact" | "privacy" | "terms" | "cookies" | null;
  const [inlineView, setInlineView] = useState<InlineViewType>(() => {
    if (viewParam && ["about", "architecture", "guide", "faq", "contact", "privacy", "terms", "cookies"].includes(viewParam)) {
      return viewParam as InlineViewType;
    }
    return null;
  });

  // Track legal dual-view expansion state
  const [isLegalDualView, setIsLegalDualView] = useState<boolean>(() => {
    try {
      return localStorage.getItem("snapcut_legal_dual_view") === "true";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const handler = (e: Event) => {
      const customEvent = e as CustomEvent<{ isDualView: boolean }>;
      if (customEvent.detail) {
        setIsLegalDualView(customEvent.detail.isDualView);
      }
    };
    window.addEventListener("snapcut-dual-view-change", handler);
    return () => window.removeEventListener("snapcut-dual-view-change", handler);
  }, []);

  // URL searchParams view 변경 시 동기화
  useEffect(() => {
    if (viewParam && ["about", "architecture", "guide", "faq", "contact", "privacy", "terms", "cookies"].includes(viewParam)) {
      setInlineView(viewParam as InlineViewType);
      setInlineTool(null);
      const mainEl = document.getElementById("main-content");
      mainEl?.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setInlineView(null);
    }
  }, [viewParam]);

  const handleCloseInlineView = useCallback(() => {
    setInlineView(null);
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.delete("view");
      return next;
    });
    const mainEl = document.getElementById("main-content");
    mainEl?.scrollTo({ top: 0, behavior: "smooth" });
  }, [setSearchParams]);

  // 어떤 도구 ID(또는 레거시 별칭)가 들어와도 해당 도구의 modality(섹션)를 자동 해석
  const resolveToolInfo = useCallback((id: string | null): { toolId: string; modality: string } | null => {
    if (!id) return null;
    const normalizedId = normalizeToolId(id);
    const found = TOOLS.find((t) => t.id === normalizedId);
    if (found) {
      return { toolId: found.id, modality: toolSection(found) };
    }
    return { toolId: normalizedId, modality: "image" };
  }, []);

  const [inlineTool, setInlineTool] = useState<{ toolId: string; modality: string } | null>(() => {
    if (!toolParam) return null;
    const normalizedId = normalizeToolId(toolParam);
    const found = TOOLS.find((t) => t.id === normalizedId);
    if (found) {
      return { toolId: found.id, modality: toolSection(found) };
    }
    return { toolId: normalizedId, modality: "image" };
  });

  // URL searchParams 변경 시 동기화
  useEffect(() => {
    if (toolParam) {
      const resolved = resolveToolInfo(toolParam);
      setInlineTool(resolved);
      setInlineView(null);
    } else {
      setInlineTool(null);
    }
  }, [toolParam, resolveToolInfo]);

  const handleOpenInlineTool = useCallback((toolId: string, modality?: string) => {
    const resolvedModality = modality || resolveToolInfo(toolId)?.modality || "image";
    setInlineTool({ toolId, modality: resolvedModality });
    setInlineView(null);
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("tool", toolId);
      next.delete("view");
      return next;
    });
    const mainEl = document.getElementById("main-content");
    mainEl?.scrollTo({ top: 0, behavior: "smooth" });
  }, [setSearchParams, resolveToolInfo]);

  const handleCloseInlineTool = useCallback(() => {
    setInlineTool(null);
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.delete("tool");
      return next;
    });
    const mainEl = document.getElementById("main-content");
    mainEl?.scrollTo({ top: 0, behavior: "smooth" });
  }, [setSearchParams]);

  const handleSelectCategory = useCallback((category: string) => {
    if (inlineTool) {
      setInlineTool(null);
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        next.delete("tool");
        return next;
      });
    }
    if (inlineView) {
      setInlineView(null);
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        next.delete("view");
        return next;
      });
    }
    setActiveTab(category);
    const mainEl = document.getElementById("main-content");
    if (mainEl) {
      mainEl.scrollTop = 0;
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [inlineTool, inlineView, setSearchParams]);

  // 카테고리 탭 전환 시 어떤 위치에서든 즉시 화면 최상단으로 스크롤 초기화
  useEffect(() => {
    const mainEl = document.getElementById("main-content");
    if (mainEl) {
      mainEl.scrollTop = 0;
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [activeTab]);

  // Listen to custom event 'snapotter-select-category' dispatched from TopNav Mega Dashboard
  useEffect(() => {
    const handleCustomCategorySelect = (e: Event) => {
      const customEvent = e as CustomEvent<{ category?: string; anchorId?: string }>;
      const cat = customEvent.detail?.category;
      const anchor = customEvent.detail?.anchorId;

      if (cat && SECTION_TABS.has(cat)) {
        setActiveTab(cat);
        setInlineTool(null);
        setInlineView(null);
        setSearchParams((prev) => {
          const next = new URLSearchParams(prev);
          next.delete("tool");
          next.delete("view");
          return next;
        });

        const mainEl = document.getElementById("main-content");
        if (mainEl) {
          mainEl.scrollTo({ top: 0, behavior: "smooth" });
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      }

      if (anchor) {
        setTimeout(() => {
          const el = document.getElementById(anchor);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
            el.classList.add("ring-2", "ring-[#FF4200]/50", "rounded-2xl");
            setTimeout(() => {
              el.classList.remove("ring-2", "ring-[#FF4200]/50");
            }, 1800);
          }
        }, 120);
      }
    };

    window.addEventListener("snapotter-select-category", handleCustomCategorySelect);
    return () => {
      window.removeEventListener("snapotter-select-category", handleCustomCategorySelect);
    };
  }, []);

  // Listen to custom event 'snapotter-select-view' dispatched from TopNav and TrustFooter
  useEffect(() => {
    const handleCustomViewSelect = (e: Event) => {
      const customEvent = e as CustomEvent<{ view?: InlineViewType; anchorId?: string }>;
      const view = customEvent.detail?.view;
      const anchor = customEvent.detail?.anchorId;

      if (view) {
        setInlineView(view);
        setInlineTool(null);
        setSearchParams((prev) => {
          const next = new URLSearchParams(prev);
          next.set("view", view);
          next.delete("tool");
          return next;
        });
        const mainEl = document.getElementById("main-content");
        mainEl?.scrollTo({ top: 0, behavior: "smooth" });
      }

      if (anchor) {
        setInlineView(null);
        setSearchParams((prev) => {
          const next = new URLSearchParams(prev);
          next.delete("view");
          return next;
        });
        setTimeout(() => {
          const el = document.getElementById(anchor);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }, 120);
      }
    };

    window.addEventListener("snapotter-select-view", handleCustomViewSelect);
    return () => {
      window.removeEventListener("snapotter-select-view", handleCustomViewSelect);
    };
  }, [setSearchParams]);

  const tabs: TabDef[] = useMemo(
    () => [
      { key: "all", label: t.homePage.all },
      ...SECTIONS.map((s) => ({
        key: s.id,
        label: s.id === "pdf" ? t.homePage.pdf : s.id === "files" ? t.homePage.files : s.name,
      })),
    ],
    [t],
  );

  const visibleTools = useMemo(() => {
    if (!loaded) return [];
    return TOOLS.filter((tool) => {
      if (tool.disabled) return false;
      if (disabledTools.includes(tool.id)) return false;
      if (tool.experimental && !experimentalEnabled) return false;
      return true;
    });
  }, [disabledTools, experimentalEnabled, loaded]);

  // 다국어(한국어) 도구명, 설명, 동의어 키워드를 융합하여 Fuse.js 검색 정확도 극대화
  const localizedTools = useMemo(() => {
    return visibleTools.map((tool) => {
      const locName = getToolName(t, tool.id, tool.name);
      const locDesc = getToolDescription(t, tool.id, tool.description);
      const extraKeywords = [
        locName,
        tool.id === "remove-bg" || tool.id === "remove-background" ? "누끼 배경제거 투명배경 누끼따기" : "",
        tool.id === "resize" || tool.id === "resize-image" ? "리사이즈 크기조절 해상도" : "",
        tool.id === "compress" || tool.id === "compress-image" ? "압축 용량줄이기" : "",
        tool.id === "upscale" || tool.id === "image-upscale" ? "업스케일 고화질 화질개선" : "",
        tool.id === "crop" || tool.id === "crop-image" ? "자르기 크롭 비율" : "",
        tool.id.includes("pdf") ? "pdf 피디에프 문서" : "",
        tool.id.includes("video") ? "비디오 동영상 영상" : "",
        tool.id.includes("audio") ? "오디오 음성 음원" : "",
      ].filter(Boolean);

      return {
        ...tool,
        name: `${tool.name} ${locName}`,
        description: `${tool.description} ${locDesc}`,
        keywords: [...(tool.keywords || []), ...extraKeywords],
      };
    });
  }, [visibleTools, t]);

  const searchResults = useFuseSearch(localizedTools, search);

  useEffect(() => {
    if (!search || search.length < 2) return;
    const timer = setTimeout(() => {
      import("@/lib/analytics").then(({ track }) => {
        track(ANALYTICS_EVENTS.SEARCH, { results_count: searchResults.length });
      });
    }, 1000);
    return () => clearTimeout(timer);
  }, [search, searchResults.length]);

  const tabTools = useMemo(() => {
    if (activeTab === "all") return visibleTools;
    return visibleTools.filter((tool) => toolSection(tool) === activeTab);
  }, [visibleTools, activeTab]);

  const groupedTools = useMemo(() => {
    const map = new Map<string, Tool[]>();
    for (const tool of tabTools) {
      const existing = map.get(tool.category);
      if (existing) {
        existing.push(tool);
      } else {
        map.set(tool.category, [tool]);
      }
    }
    return map;
  }, [tabTools]);

  const tabCounts = useMemo(() => {
    const counts: Record<string, number> = { all: visibleTools.length };
    for (const tool of visibleTools) {
      const sec = toolSection(tool);
      counts[sec] = (counts[sec] ?? 0) + 1;
    }
    return counts;
  }, [visibleTools]);

  const pinnedTools = useMemo(() => {
    const byId = new Map(visibleTools.map((tool) => [tool.id, tool]));
    return pinnedIds.map((id) => byId.get(id)).filter((tool): tool is Tool => tool != null);
  }, [pinnedIds, visibleTools]);

  const recentTools = useMemo(() => {
    const pinnedSet = new Set(pinnedIds);
    return recentToolIds
      .filter((id) => !pinnedSet.has(id))
      .map((id) => visibleTools.find((tool) => tool.id === id))
      .filter((tool): tool is Tool => tool != null);
  }, [recentToolIds, visibleTools, pinnedIds]);

  const currentInlineToolMeta = useMemo(() => {
    if (!inlineTool) return null;
    const tEntry = TOOLS.find((tool) => tool.id === inlineTool.toolId);
    return {
      name: tEntry ? getToolName(t, tEntry.id, tEntry.name) : "AI 도구 스튜디오",
      category: tEntry ? getCategoryName(t, tEntry.category, tEntry.category) : "미디어 스튜디오",
      categoryId: tEntry?.category,
      sectionId: tEntry ? toolSection(tEntry) : (inlineTool.modality || "image"),
    };
  }, [inlineTool, t]);

  const hasUploadedFiles = useFileStore((s) => s.entries.length > 0);

  return (
    <AppLayout>
      {/* ─── 00. FIXED TOOL NAVIGATION BUTTONS (화면 수직 중심 고정 이전/다음 넘김) ─── */}
      {inlineTool && !hasUploadedFiles && (
        <FixedToolNavigationButtons
          currentToolId={inlineTool.toolId}
          activeCategory={activeTab}
          onSelectTool={handleOpenInlineTool}
        />
      )}

      {/* ─── 01. FIXED PARALLAX CURTAIN FOOTER (Z-0, 뷰포트 바닥 고정) ─── */}
      <div
        className="fixed bottom-0 left-0 z-0 overflow-hidden"
        style={{ width: `calc(100vw - ${scrollbarWidth}px)` }}
        onWheel={(e) => {
          const mainEl = document.getElementById("main-content");
          if (mainEl) mainEl.scrollTop += e.deltaY;
        }}
      >
        <TrustFooter variant="fixed" />
      </div>

      {/* ─── 02. FOREGROUND APP CANVAS (Z-10, Studio Suites Standard 3-Deck Bento Alignment) ─── */}
      <div
        id="main-app-canvas"
        className="relative z-10 flex w-full min-h-[calc(100vh-3.5rem)] bg-[#FAFAFA] dark:bg-[#16171a] p-3 sm:p-4 gap-3 sm:gap-4 mb-[480px] sm:mb-[440px] md:mb-[400px] rounded-b-[28px] md:rounded-b-[40px] shadow-[0_25px_60px_-15px_rgba(15,23,42,0.22)] overflow-x-clip"
      >
        {/* Left: Gridworks Swiss 2-Column Category Sidebar (Card Format matching Right Tool Area) */}
        <div className="hidden lg:block shrink-0">
          <CategorySidebar
            activeCategory={activeTab}
            onSelectCategory={handleSelectCategory}
            categoryCounts={tabCounts}
            className="sticky top-3 sm:top-4"
          />
        </div>

        {/* Right: Main Content Area (Full-width Fluid SaaS Layout with Generous Breathing Room) */}
        <div className="flex-1 min-w-0 w-full">
          {/* P1-8: 인라인 도구/안내 화면에서는 하위 뷰의 단일 H1만 유지해 H1 중복 및 SnapOtter 표기 제거 */}
          {!inlineTool && !inlineView && <h1 className="sr-only">SNAP CUT 미디어 도구</h1>}

          {/* Tablet/Mobile-only Modality Tabs */}
          <div className="lg:hidden mb-6">
            <ModalityTabs
              tabs={tabs}
              activeTab={activeTab}
              onTabChange={handleSelectCategory}
              counts={tabCounts}
            />
          </div>

          <AnimatePresence mode="wait">
            {inlineView ? (
                <motion.div
                  key={`inline-view-${inlineView}`}
                  initial={{ opacity: 0, y: 16, scale: 0.995 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.995 }}
                  transition={{ duration: 0.28, ease: EASE_EXPO }}
                  className={cn(
                    "w-full mx-auto pt-2 pb-8 sm:pb-10 space-y-4 will-change-[max-width,transform,opacity] transition-[max-width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    inlineView && ["privacy", "terms", "cookies"].includes(inlineView) && isLegalDualView
                      ? "max-w-[1360px]"
                      : "max-w-[840px]"
                  )}
                >
                  {/* 상단 복귀 브레드크럼 바 */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-2 border-b border-slate-200/80">
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={handleCloseInlineView}
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-slate-200/90 text-xs font-bold text-slate-700 hover:text-[#FF4200] hover:border-[#FF4200]/40 shadow-2xs hover:shadow-xs transition-all cursor-pointer group select-none"
                      >
                        <ChevronLeft className="w-4 h-4 text-slate-400 group-hover:text-[#FF4200] group-hover:-translate-x-0.5 transition-transform" />
                        <span>{homeDict?.backToAllTools || "전체 도구 목록으로 돌아가기"}</span>
                      </button>

                      <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                        <span className="text-slate-300">/</span>
                        <span className="font-bold text-slate-800 dark:text-slate-200">
                          {inlineView === "about" && (homeDict?.viewLabels?.about || "서비스 소개 (About Us)")}
                          {inlineView === "architecture" && (homeDict?.viewLabels?.architecture || "파일 보안 및 처리 안내 (Architecture)")}
                          {inlineView === "guide" && (homeDict?.viewLabels?.guide || "254+ 공식 가이드 (Official Guide)")}
                          {inlineView === "faq" && (homeDict?.viewLabels?.faq || "자주 묻는 질문 (FAQ)")}
                          {inlineView === "contact" && (homeDict?.viewLabels?.contact || "고객 지원 및 문의 (Contact)")}
                          {inlineView === "privacy" && (homeDict?.viewLabels?.privacy || "개인정보 처리방침 (Privacy Policy)")}
                          {inlineView === "terms" && (homeDict?.viewLabels?.terms || "서비스 이용약관 (Terms)")}
                          {inlineView === "cookies" && (homeDict?.viewLabels?.cookies || "쿠키 정책 (Cookie Policy)")}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Body Content */}
                  {inlineView === "about" && <InlineAboutView />}
                  {inlineView === "architecture" && <InlineArchitectureView />}
                  {inlineView === "guide" && <InlineGuideView />}
                  {inlineView === "faq" && <InlineFaqView />}
                  {inlineView === "contact" && <InlineContactView />}
                  {inlineView === "privacy" && <InlinePrivacyView />}
                  {inlineView === "terms" && <InlineTermsView />}
                  {inlineView === "cookies" && <InlineCookiesView />}
                </motion.div>
              ) : inlineTool ? (
                <motion.div
                  key={`inline-tool-${inlineTool.toolId}`}
                  initial={{ opacity: 0, y: 16, scale: 0.995 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.995 }}
                  transition={{ duration: 0.28, ease: EASE_EXPO }}
                  className="w-full pt-2 pb-8 sm:pb-10 space-y-4 will-change-[transform,opacity]"
                >
                  {/* 상단 복귀 브레드크럼 바 */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-2 border-b border-slate-200/80">
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={handleCloseInlineTool}
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-slate-200/90 text-xs font-bold text-slate-700 hover:text-[#FF4200] hover:border-[#FF4200]/40 shadow-2xs hover:shadow-xs transition-all cursor-pointer group select-none"
                      >
                        <ChevronLeft className="w-4 h-4 text-slate-400 group-hover:text-[#FF4200] group-hover:-translate-x-0.5 transition-transform" />
                        <span>{homeDict?.backToAllTools || "전체 도구 목록으로 돌아가기"}</span>
                      </button>

                      <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                        <span className="text-slate-300">/</span>
                        <button
                          type="button"
                          onClick={() => {
                            const targetSection = currentInlineToolMeta?.sectionId || "all";
                            handleSelectCategory(targetSection);
                          }}
                          className="px-2 py-0.5 rounded-lg text-slate-600 hover:text-[#FF4200] hover:bg-orange-50/80 active:scale-95 transition-all font-semibold cursor-pointer underline-offset-2 hover:underline select-none border border-transparent hover:border-orange-200/60"
                          title={`${currentInlineToolMeta?.category || "카테고리"} 전체 보기`}
                        >
                          {currentInlineToolMeta?.category || "미디어 스튜디오"}
                        </button>
                        <span className="text-slate-300">/</span>
                        <span className="text-slate-900 font-bold bg-slate-100 px-2.5 py-0.5 rounded-lg border border-slate-200/60 truncate max-w-[130px] sm:max-w-none">
                          {currentInlineToolMeta?.name || "도구 스튜디오"}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200/70 text-[11px] font-mono font-bold shadow-2xs">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        INLINE STUDIO WORKSPACE
                      </span>
                    </div>
                  </div>

                  {/* 100% 원형 보존된 누끼 작업창 (ToolPage embedded) */}
                  <ToolPage
                    embedded
                    embeddedModality={inlineTool.modality}
                    embeddedToolId={inlineTool.toolId}
                    onBack={handleCloseInlineTool}
                  />

                  {/* Module Closing Indicator Pill Bar */}
                  <div className="w-full pb-8 pt-10 flex flex-col items-center justify-center text-slate-400 text-xs gap-2 pointer-events-none">
                    <div className="w-14 h-1.5 rounded-full bg-slate-300/80" />
                    <span className="font-mono text-[11px] text-slate-400 tracking-wider uppercase">
                      SNAP CUT MEDIA ENGINE
                    </span>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="unified-category-hub-view"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: EASE_EXPO }}
                  className="will-change-[transform,opacity]"
                >
                  <UnifiedCategoryHub
                    tabs={tabs}
                    activeTab={activeTab}
                    onSelectCategory={handleSelectCategory}
                    tabCounts={tabCounts}
                    search={search}
                    onSearchChange={setSearch}
                    totalToolsCount={visibleTools.length}
                    groupedTools={groupedTools}
                    onSelectTool={handleOpenInlineTool}
                    searchResults={searchResults}
                    analyticsOn={analyticsOn}
                    onRequest={openRequest}
                  />
                  {/* Module Closing Indicator Pill Bar (Curtain Edge) */}
                  <div className="w-full pb-8 pt-10 flex flex-col items-center justify-center text-slate-400 text-xs gap-2 pointer-events-none">
                    <div className="w-14 h-1.5 rounded-full bg-slate-300/80" />
                    <span className="font-mono text-[11px] text-slate-400 tracking-wider uppercase">
                      SNAP CUT MEDIA ENGINE
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          {/* ─── 03. MONETIZATION PRO PRICING ENGINE ─── */}
          {/* Stripe PRO Pricing Section (앵커: #pricing) - 인라인 정보 뷰(?view=...), 도구 창, 검색 중일 때는 비노출 */}
          {!inlineView && !inlineTool && !search.trim() && (
            <div id="pricing" className="mt-14 pt-6 border-t border-slate-200/80 rounded-3xl overflow-hidden">
              <StripePricingTable />
            </div>
          )}

          <FeedbackDialog
            open={requestOpen}
            source="search_miss"
            searchQuery={search}
            promptVariant={requestVariant}
            onClose={() => setRequestOpen(false)}
          />
        </div>
      </div>

      {/* Scrollitelling Smart Directional Bar - 홈 및 인라인 스튜디오(?tool=...) 통합 플로팅 바 */}
      {!inlineView && (
        <DirectionalFloatingBar
          toolName={
            inlineTool
              ? currentInlineToolMeta?.name || "도구 스튜디오"
              : homeDict?.floatBadgeDefault || "SNAP CUT 미디어 도구"
          }
          badgeText={inlineTool ? homeDict?.floatBadgeTool || "미디어 처리" : "MEDIA SUITE"}
          actionText={
            inlineTool
              ? homeDict?.floatActionTool || "작업 영역으로 이동"
              : homeDict?.floatActionSearch || "도구 즉시 검색"
          }
          onUploadClick={() => {
            const mainEl = document.getElementById("main-content");
            if (mainEl) {
              mainEl.scrollTo({ top: 0, behavior: "smooth" });
            } else {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
            if (!inlineTool) {
              setTimeout(() => {
                const input = document.querySelector<HTMLInputElement>("input[data-search-input]");
                input?.focus();
              }, 350);
            }
          }}
        />
      )}

      {/* Scroll Depth Modal CTA - 홈 화면 메인 탐색에서만 노출 */}
      {!inlineView && !inlineTool && (
        <ScrollDepthModalCTA
          toolName={homeDict?.floatBadgeDefault || "미디어 도구"}
          depthThreshold={0.15}
          minScrollPx={280}
          badgeText="254+ FREE TOOLS"
          title={homeDict?.inlineBannerTitle || "다양한 미디어 변환 도구를 웹에서 간편하게 이용해 보세요"}
          description={
            homeDict?.inlineBannerDesc ||
            "업로드 및 결과 파일은 다운로드 제공을 위해 약 1시간 보관된 후 순차적으로 자동 삭제됩니다."
          }
          ctaText={homeDict?.inlineBannerCta || "지금 무료 도구 둘러보기"}
          onCtaClick={() => {
            const mainEl = document.getElementById("main-content");
            mainEl?.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />
      )}
    </AppLayout>
  );
}



// ── Modality Tabs ────────────────────────────────────────────────

function ModalityTabs({
  tabs,
  activeTab,
  onTabChange,
  counts,
}: {
  tabs: TabDef[];
  activeTab: string;
  onTabChange: (key: string) => void;
  counts: Record<string, number>;
}) {
  return (
    <div className="mb-8 overflow-x-auto scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
      <div className="flex gap-1.5 min-w-max">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => onTabChange(tab.key)}
            className={cn(
              "px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap",
              activeTab === tab.key
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            {tab.label}
            <span className={cn("ms-1", activeTab === tab.key ? "opacity-80" : "opacity-50")}>
              {counts[tab.key] ?? 0}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Search Results ───────────────────────────────────────────────

function RequestToolAffordance({
  query,
  variant,
  analyticsOn,
  onRequest,
}: {
  query: string;
  variant: "empty" | "below";
  analyticsOn: boolean;
  onRequest: (promptVariant: FeedbackPromptVariant) => void;
}) {
  const { t } = useTranslation();
  const dict = useCommonDict();
  const homeDict = dict.home;
  const label =
    variant === "empty"
      ? format(t.homePage.requestToolCta, { query })
      : t.homePage.requestToolBelowResults;
  const promptVariant: FeedbackPromptVariant =
    variant === "empty" ? "search-empty-v1" : "search-results-v1";
  const className = "inline-flex items-center gap-1.5 text-sm text-primary hover:underline";

  if (analyticsOn) {
    return (
      <button
        type="button"
        data-testid="request-tool"
        onClick={() => onRequest(promptVariant)}
        className={className}
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        {label}
      </button>
    );
  }

  return (
    <a
      href={buildToolRequestDiscussionUrl(query)}
      target="_blank"
      rel="noopener noreferrer"
      data-testid="request-tool"
      className={className}
    >
      <Plus className="h-4 w-4" aria-hidden="true" />
      {label}
    </a>
  );
}

function SearchResults({
  results,
  query,
  onClear,
  analyticsOn,
  onRequest,
  onSelectTool,
}: {
  results: Tool[];
  query: string;
  onClear: () => void;
  analyticsOn: boolean;
  onRequest: (promptVariant: FeedbackPromptVariant) => void;
  onSelectTool?: (toolId: string, modality: string) => void;
}) {
  const { t } = useTranslation();
  const dict = useCommonDict();
  const homeDict = dict.home;

  if (results.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground">{format(t.homePage.noToolsMatch, { query })}</p>
        <div className="mt-4 flex flex-col items-center gap-3">
          <RequestToolAffordance
            query={query}
            variant="empty"
            analyticsOn={analyticsOn}
            onRequest={onRequest}
          />
          <button type="button" onClick={onClear} className="text-sm text-primary hover:underline">
            {t.homePage.clearSearch}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {results.map((tool) => (
          <ToolCard
            key={tool.id}
            tool={tool}
            variant="descriptive"
            showModalityBadge
            showPin
            onSelectTool={onSelectTool}
          />
        ))}
      </div>
      <div className="pt-1 text-center">
        <RequestToolAffordance
          query={query}
          variant="below"
          analyticsOn={analyticsOn}
          onRequest={onRequest}
        />
      </div>
    </div>
  );
}

// ── All Tab: Grouped by section, then by category ───────────────

function AllTabContent({
  pinnedTools,
  recentTools,
  visibleTools,
  onSelectTool,
}: {
  pinnedTools: Tool[];
  recentTools: Tool[];
  visibleTools: Tool[];
  onSelectTool?: (toolId: string, modality: string) => void;
}) {
  const { t } = useTranslation();
  const dict = useCommonDict();
  const homeDict = dict.home;
  const [collapsed, setCollapsed] = useState<Set<string>>(getCollapsedSections);
  const [collapsedCategories, setCollapsedCategories] = useState<Set<string>>(getCollapsedCategories);

  const toggleSection = useCallback((sectionId: string) => {
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(sectionId)) next.delete(sectionId);
      else next.add(sectionId);
      saveCollapsedSections(next);
      return next;
    });
  }, []);

  const toggleCategory = useCallback((catId: string) => {
    setCollapsedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(catId)) next.delete(catId);
      else next.add(catId);
      saveCollapsedCategories(next);
      return next;
    });
  }, []);

  const toolsBySection = useMemo(() => {
    const map = new Map<string, Map<string, Tool[]>>();
    for (const tool of visibleTools) {
      const sec = toolSection(tool);
      let catMap = map.get(sec);
      if (!catMap) {
        catMap = new Map();
        map.set(sec, catMap);
      }
      const existing = catMap.get(tool.category);
      if (existing) existing.push(tool);
      else catMap.set(tool.category, [tool]);
    }
    return map;
  }, [visibleTools]);

  return (
    <div className="space-y-6">
      {/* Pinned */}
      {pinnedTools.length > 0 && (
        <section>
          <h2 className="text-[11px] font-semibold uppercase text-muted-foreground/70 tracking-widest mb-2">
            {t.homePage.pinned}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {pinnedTools.map((tool) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                variant="descriptive"
                showPin
                onSelectTool={onSelectTool}
              />
            ))}
          </div>
        </section>
      )}

      {/* Recent */}
      {recentTools.length > 0 && (
        <section>
          <h2 className="text-[11px] font-semibold uppercase text-muted-foreground/70 tracking-widest mb-2">
            {t.homePage.recent}
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {recentTools.map((tool) => (
              <Link
                key={tool.id}
                to={tool.route}
                onClick={(e) => {
                  if (onSelectTool) {
                    e.preventDefault();
                    onSelectTool(tool.id, toolSection(tool));
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-sm text-muted-foreground border border-border/60 hover:border-border hover:text-foreground hover:bg-muted/50 transition-colors cursor-pointer"
              >
                {getToolName(t, tool.id, tool.name)}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Section groups */}
      {SECTIONS.map((sec) => {
        const categoryMap = toolsBySection.get(sec.id);
        if (!categoryMap || categoryMap.size === 0) return null;

        const totalCount = [...categoryMap.values()].reduce((sum, arr) => sum + arr.length, 0);
        const isCollapsed = collapsed.has(sec.id);
        const SectionIcon = ICON_MAP[sec.icon] as
          | React.ComponentType<{ className?: string }>
          | undefined;

        return (
          <section key={sec.id}>
            <button
              type="button"
              onClick={() => toggleSection(sec.id)}
              className="w-full flex items-center gap-2 py-2 mb-2 border-b border-border/40 group cursor-pointer"
            >
              {SectionIcon && (
                <div
                  className="p-1 rounded"
                  style={{
                    backgroundColor: `${sec.color}15`,
                    color: sec.color,
                  }}
                >
                  <SectionIcon className="h-4 w-4" />
                </div>
              )}
              <span className="text-sm font-semibold text-foreground">{sec.name}</span>
              <span className="text-xs text-muted-foreground">{totalCount}</span>
              <div className="flex-1" />
              <ChevronDown
                className={cn(
                  "h-4 w-4 text-muted-foreground transition-transform",
                  isCollapsed && "-rotate-90",
                )}
              />
            </button>

            {!isCollapsed && (
              <div className="space-y-3 ps-1 pt-1">
                {CATEGORIES.filter((cat) => categoryMap.has(cat.id)).map((category) => {
                  const tools = categoryMap.get(category.id) ?? [];
                  return (
                    <CategoryAccordionItem
                      key={category.id}
                      category={category}
                      tools={tools}
                      isCollapsed={collapsedCategories.has(category.id)}
                      onToggle={() => toggleCategory(category.id)}
                      onSelectTool={onSelectTool}
                    />
                  );
                })}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}

// ── Category Accordion Item (두 번째 첨부 이미지 레퍼런스 스타일 1:1 구현) ────────

interface CategoryAccordionItemProps {
  category: (typeof CATEGORIES)[number];
  tools: Tool[];
  isCollapsed: boolean;
  onToggle: () => void;
  onSelectTool?: (toolId: string, modality: string) => void;
}

function CategoryAccordionItem({
  category,
  tools,
  isCollapsed,
  onToggle,
  onSelectTool,
}: CategoryAccordionItemProps) {
  const { t } = useTranslation();
  const dict = useCommonDict();
  const homeDict = dict.home;
  const CategoryIcon = ICON_MAP[category.icon] as
    | React.ComponentType<{ className?: string }>
    | undefined;

  return (
    <div
      key={category.id}
      className={cn(
        "rounded-2xl border transition-all duration-200 overflow-hidden shadow-2xs",
        !isCollapsed
          ? "bg-slate-50/50 border-slate-200/90 shadow-xs"
          : "bg-white hover:bg-slate-50/50 border-slate-200/70"
      )}
    >
      {/* 서브섹션 아코디언 헤더 바 (시원한 높이 및 명확한 시각적 위계) */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={!isCollapsed}
        className={cn(
          "w-full flex items-center justify-between py-4 px-4 sm:px-5 transition-all duration-200 cursor-pointer group text-left",
          !isCollapsed ? "bg-white border-b border-slate-200/70" : "bg-transparent"
        )}
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <div
            className={cn(
              "w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200 shadow-2xs",
              !isCollapsed
                ? "bg-slate-900 text-white border border-slate-900 shadow-xs"
                : "bg-slate-100 border border-slate-200/70 text-slate-600 group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900"
            )}
          >
            {CategoryIcon ? <CategoryIcon className="w-4.5 h-4.5" /> : <Layers className="w-4.5 h-4.5" />}
          </div>
          <div className="flex items-baseline gap-2.5 min-w-0">
            <span
              className={cn(
                "text-[15px] font-semibold tracking-tight truncate transition-colors",
                !isCollapsed ? "text-slate-900 font-bold" : "text-slate-700 group-hover:text-slate-900"
              )}
            >
              {getCategoryName(t, category.id, category.name)}
            </span>
            <span
              className={cn(
                "px-2 py-0.5 rounded-md text-[10px] font-mono font-medium border transition-colors",
                !isCollapsed
                  ? "bg-slate-100 text-slate-700 border-slate-200 shadow-2xs"
                  : "bg-slate-100/80 text-slate-500 border-slate-200/60 group-hover:bg-slate-200/80 group-hover:text-slate-700"
              )}
            >
              {tools.length} TOOLS
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <ChevronRight
            className={cn(
              "w-4 h-4 transition-all duration-200",
              !isCollapsed
                ? "rotate-90 text-slate-700"
                : "text-slate-400 group-hover:text-slate-700 group-hover:translate-x-0.5"
            )}
          />
        </div>
      </button>

      {/* 펼쳐졌을 때 하위 도구 카드 그리드 (가로 16px, 세로 20px, 넉넉한 상하 패딩으로 시인성 대폭 확보) */}
      {!isCollapsed && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-x-4 gap-y-5 p-4 sm:p-5">
          {tools.map((tool) => (
            <ToolCard
              key={tool.id}
              tool={tool}
              variant="descriptive"
              showPin
              onSelectTool={onSelectTool}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ── Category Grid (used by modality tabs) ────────────────────────

function CategoryGrid({
  groupedTools,
  onSelectTool,
}: {
  groupedTools: Map<string, Tool[]>;
  onSelectTool?: (toolId: string, modality: string) => void;
}) {
  const { t } = useTranslation();
  const dict = useCommonDict();
  const homeDict = dict.home;
  // 기본적으로 '모든 카테고리 펼치기'가 활성화되어 빈 Set으로 초기화 (모든 아코디언 완전 펼침)
  const [collapsed, setCollapsed] = useState<Set<string>>(() => new Set());

  const activeCategories = useMemo(
    () => CATEGORIES.filter((cat) => groupedTools.has(cat.id)),
    [groupedTools]
  );

  // 카테고리 전환이나 도구 전체보기 진입 시 항상 모든 카테고리가 기본적으로 활짝 펼쳐지도록 보장
  useEffect(() => {
    setCollapsed(new Set());
  }, [groupedTools]);

  const toggleCategory = useCallback((catId: string) => {
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(catId)) next.delete(catId);
      else next.add(catId);
      return next;
    });
  }, []);

  const hasAnyCollapsed = activeCategories.some((cat) => collapsed.has(cat.id));

  const toggleAll = useCallback(() => {
    setCollapsed((prev) => {
      const shouldExpandAll = activeCategories.some((cat) => prev.has(cat.id));
      if (shouldExpandAll) {
        return new Set();
      } else {
        return new Set(activeCategories.map((c) => c.id));
      }
    });
  }, [activeCategories]);

  if (groupedTools.size === 0) {
    return (
      <p className="text-center text-muted-foreground py-16">{t.fullscreenGrid.noToolsFound}</p>
    );
  }

  return (
    <div className="space-y-6 pt-1">
      {/* Quick Action: Expand / Collapse All */}
      <div className="flex items-center justify-between pb-1">
        <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
          {(homeDict?.groupHeader || "카테고리별 도구 그룹 ({count}개 서브섹션)").replace(
            "{count}",
            String(activeCategories.length)
          )}
        </span>
        <button
          type="button"
          onClick={toggleAll}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-950 bg-white hover:bg-slate-50 border border-slate-200/80 px-3 py-1.5 rounded-lg transition-colors cursor-pointer shadow-2xs"
        >
          <span>
            {hasAnyCollapsed
              ? homeDict?.expandAll || "모든 카테고리 펼치기"
              : homeDict?.collapseAll || "모든 카테고리 접기"}
          </span>
          <ChevronRight
            className={cn(
              "w-3.5 h-3.5 text-slate-400 transition-transform duration-200",
              !hasAnyCollapsed && "rotate-90"
            )}
          />
        </button>
      </div>

      {/* 서브섹션 블록 간격 space-y-5 독립 패널 레이아웃 */}
      <div className="space-y-5">
        {activeCategories.map((category) => {
          const tools = groupedTools.get(category.id) ?? [];
          return (
            <CategoryAccordionItem
              key={category.id}
              category={category}
              tools={tools}
              isCollapsed={collapsed.has(category.id)}
              onToggle={() => toggleCategory(category.id)}
              onSelectTool={onSelectTool}
            />
          );
        })}
      </div>
    </div>
  );
}

// ── Unified Category Hub (전체 도구 및 개별 카테고리 공통 프리미엄 화이트 카드 레이아웃) ──────

interface CategoryHubConfig {
  tag: string;
  tagColor: string;
  description: string;
  recentTags: { name: string; route: string }[];
}

const CATEGORY_HUB_CONFIGS: Record<string, CategoryHubConfig> = {
  all: {
    tag: "SNAP CUT MEDIA SUITE",
    tagColor: "text-slate-500",
    description: "이미지, PDF, 동영상, 오디오, 파일 변환을 별도 설치 없이 웹에서 간편하게 처리하는 유틸리티",
    recentTags: [
      { name: "AI 배경 제거 (누끼따기)", route: "/image/remove-background" },
      { name: "Sign PDF", route: "/pdf/sign-pdf" },
      { name: "색상 조정", route: "/image/adjust-colors" },
      { name: "비디오 변환", route: "/video/convert-video" },
      { name: "ZIP 압축 생성", route: "/files/create-zip" },
    ],
  },
  image: {
    tag: "IMAGE STUDIO",
    tagColor: "text-slate-500",
    description: "배경 제거, 리사이즈, 포맷 변환, 압축 등 웹에서 간편하게 실행하는 이미지 편집·변환 도구",
    recentTags: [
      { name: "AI 배경 제거 (누끼따기)", route: "/image/remove-background" },
      { name: "색상 조정", route: "/image/adjust-colors" },
      { name: "리사이즈", route: "/image/resize" },
      { name: "이미지 포맷 변환", route: "/image/convert" },
      { name: "워터마크 삽입", route: "/image/watermark-image" },
    ],
  },
  pdf: {
    tag: "SECURE PDF SUITE",
    tagColor: "text-slate-500",
    description: "PDF 병합, 분할, 압축, 전자서명, 암호화 등 문서 변환·편집을 지원하는 PDF 도구",
    recentTags: [
      { name: "Sign PDF (전자서명)", route: "/pdf/sign-pdf" },
      { name: "PDF 병합", route: "/pdf/merge-pdf" },
      { name: "PDF 분할", route: "/pdf/split-pdf" },
      { name: "PDF 압축", route: "/pdf/compress-pdf" },
      { name: "PDF 보안 암호화", route: "/pdf/protect-pdf" },
    ],
  },
  video: {
    tag: "ULTRA VIDEO LAB",
    tagColor: "text-slate-500",
    description: "포맷 변환, 압축, 구간 자르기, GIF 변환, 오디오 추출을 지원하는 비디오 처리 도구",
    recentTags: [
      { name: "비디오 포맷 변환", route: "/video/convert-video" },
      { name: "비디오 용량 압축", route: "/video/compress-video" },
      { name: "구간 자르기 (Trim)", route: "/video/trim-video" },
      { name: "GIF 움짤 생성", route: "/video/video-to-gif" },
      { name: "오디오 음원 추출", route: "/video/extract-audio" },
    ],
  },
  audio: {
    tag: "AUDIO WORKSPACE",
    tagColor: "text-slate-500",
    description: "포맷 변환, 구간 자르기, 음량 정규화, 볼륨·속도 조절을 지원하는 오디오 편집 도구",
    recentTags: [
      { name: "오디오 포맷 변환", route: "/audio/convert-audio" },
      { name: "음원 구간 자르기", route: "/audio/trim-audio" },
      { name: "음량 증폭 / 노멀라이즈", route: "/audio/normalize-audio" },
      { name: "음원 볼륨 조절", route: "/audio/volume-adjust" },
      { name: "오디오 속도 조절", route: "/audio/audio-speed" },
    ],
  },
  files: {
    tag: "FILE & ARCHIVE SYSTEM",
    tagColor: "text-slate-500",
    description: "ZIP 압축·해제 및 CSV·JSON·XML 등 데이터 포맷 변환을 지원하는 파일 도구",
    recentTags: [
      { name: "ZIP 압축 생성", route: "/files/create-zip" },
      { name: "ZIP 아카이브 해제", route: "/files/extract-zip" },
      { name: "CSV to Excel 변환", route: "/files/csv-excel" },
      { name: "CSV to JSON 변환", route: "/files/csv-json" },
      { name: "JSON to XML 변환", route: "/files/json-xml" },
    ],
  },
};

const HUB_SECTION_ITEMS = [
  {
    id: "image",
    name: "Image Studio",
    sub: "AI 누끼따기, 포맷 변환, 고화질 리사이즈 및 정밀 색상 보정",
    icon: ImageIcon,
  },
  {
    id: "pdf",
    name: "PDF Suite",
    sub: "전자서명, PDF 병합/분할, 보안 암호화 및 용량 압축",
    icon: FileText,
  },
  {
    id: "video",
    name: "Video Lab",
    sub: "FFmpeg 기반 고화질 포맷 변환, 압축, GIF 생성 및 정밀 컷편집",
    icon: Video,
  },
  {
    id: "audio",
    name: "Audio Workspace",
    sub: "고음질 음원 추출, 볼륨 노멀라이즈, 속도 조절 및 포맷 변환",
    icon: Music,
  },
  {
    id: "files",
    name: "Files & Archive",
    sub: "대용량 ZIP 압축/해제, 무결성 해시 검증 및 CSV/JSON/XML 데이터 변환",
    icon: Archive,
  },
];

interface UnifiedCategoryHubProps {
  tabs: TabDef[];
  activeTab: string;
  onSelectCategory: (category: string) => void;
  tabCounts: Record<string, number>;
  search: string;
  onSearchChange: (search: string) => void;
  totalToolsCount: number;
  groupedTools: Map<string, Tool[]>;
  onSelectTool?: (toolId: string, modality: string) => void;
  searchResults?: Tool[];
  analyticsOn?: boolean;
  onRequest?: (promptVariant: FeedbackPromptVariant) => void;
}

function UnifiedCategoryHub({
  tabs,
  activeTab,
  onSelectCategory,
  tabCounts,
  search,
  onSearchChange,
  totalToolsCount,
  groupedTools,
  onSelectTool,
  searchResults,
  analyticsOn,
  onRequest,
}: UnifiedCategoryHubProps) {
  const searchInputRef = useRef<HTMLInputElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const dict = useCommonDict();
  const homeDict = dict.home;

  // Focus search input when URL has ?focus=search
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get("focus") === "search") {
      searchInputRef.current?.focus();
      navigate("/", { replace: true });
    }
    const mode = params.get("mode") || params.get("viewMode");
    if (mode === "index" || mode === "previews") {
      setViewMode(mode);
      try {
        localStorage.setItem("snapotter-view-mode", mode);
      } catch {}
      const mainEl = document.getElementById("main-content");
      if (mainEl) mainEl.scrollTop = 0;
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [location.search, navigate]);

  // Global Cmd+K / Ctrl+K shortcut listener to focus and select search input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K")) {
        e.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.select();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const [viewMode, setViewMode] = useState<"previews" | "index">(() => {
    try {
      if (typeof window !== "undefined") {
        const params = new URLSearchParams(window.location.search);
        const urlMode = params.get("mode") || params.get("viewMode");
        if (urlMode === "index" || urlMode === "previews") return urlMode;
      }
      return (localStorage.getItem("snapotter-view-mode") as "previews" | "index") || "previews";
    } catch {
      return "previews";
    }
  });

  const handleViewModeChange = (mode: "previews" | "index") => {
    setViewMode(mode);
    try {
      localStorage.setItem("snapotter-view-mode", mode);
    } catch {
      // ignore
    }
  };

  const config = CATEGORY_HUB_CONFIGS[activeTab] ?? CATEGORY_HUB_CONFIGS.all;
  const currentCount = tabCounts[activeTab] ?? totalToolsCount;
  const tabLabelMap: Record<string, string | undefined> = {
    all: homeDict?.tabAll,
    image: homeDict?.tabImage,
    video: homeDict?.tabVideo,
    audio: homeDict?.tabAudio,
    pdf: homeDict?.tabPdf,
    files: homeDict?.tabFiles,
  };
  const currentTabLabel = tabLabelMap[activeTab] || tabs.find((t) => t.key === activeTab)?.label || homeDict?.tabAll || "전체 도구";
  const heroDescMap: Record<string, string | undefined> = {
    all: homeDict?.heroSubAll,
    image: homeDict?.heroSubImage,
    pdf: homeDict?.heroSubPdf,
    video: homeDict?.heroSubVideo,
    audio: homeDict?.heroSubAudio,
    files: homeDict?.heroSubFiles,
  };
  const resolvedHeroDesc = heroDescMap[activeTab] || config.description;
  const studioSubMap: Record<string, string | undefined> = {
    image: homeDict?.studioSubImage,
    pdf: homeDict?.studioSubPdf,
    video: homeDict?.studioSubVideo,
    audio: homeDict?.studioSubAudio,
    files: homeDict?.studioSubFiles,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE_EXPO }}
      className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-6 will-change-[transform,opacity]"
    >
      {/* 1. Header & Inline Search Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span
            className={cn(
              "text-[11px] font-mono font-bold tracking-wider uppercase",
              config.tagColor
            )}
          >
            {config.tag}
          </span>
          <ScrubbingTextFill
            key={activeTab}
            text={resolvedHeroDesc}
            className="text-xs text-slate-500 mt-1"
          />
        </div>
        <div className="w-full sm:w-80">
          <div className="relative">
            <Search className="absolute start-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
            <input
              ref={searchInputRef}
              data-search-input
              type="text"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  if (search) onSearchChange("");
                  e.currentTarget.blur();
                }
              }}
              placeholder={(homeDict?.searchPlaceholder || "{count}개 도구 검색...").replace("{count}", String(currentCount))}
              className="w-full ps-10 pe-16 py-2 rounded-xl border border-slate-200/90 bg-white text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FF4200]/20 focus:border-[#FF4200]/50 shadow-2xs transition-shadow"
            />
            {search ? (
              <button
                type="button"
                onClick={() => {
                  onSearchChange("");
                  searchInputRef.current?.focus();
                }}
                className="absolute end-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                aria-label={homeDict?.clearSearch || "검색 지우기"}
                title={homeDict?.clearSearchTitle || "검색 지우기 (Esc)"}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <kbd className="absolute end-2.5 top-1/2 -translate-y-1/2 hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded border border-slate-200 bg-slate-50 text-[10px] text-slate-400 font-mono pointer-events-none">
                <span>⌘</span>K
              </kbd>
            )}
          </div>
        </div>
      </div>

      {/* 2. Modality Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          const count = tabCounts[tab.key] ?? 0;
          const label = tabLabelMap[tab.key] || tab.label;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => onSelectCategory(tab.key)}
              className={cn(
                "group px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer select-none",
                isActive
                  ? "bg-white text-[#FF4200] border border-[#FF4200]/40 shadow-[0_2px_8px_rgba(255,66,0,0.1)] font-bold ring-1 ring-[#FF4200]/20"
                  : "bg-white hover:bg-orange-50/30 text-slate-700 hover:text-slate-900 border border-slate-200/90 hover:border-orange-200"
              )}
            >
              {label}
              <span
                className={cn(
                  "ml-1.5 text-[10px] font-mono px-1.5 py-0.2 rounded-full transition-colors",
                  isActive
                    ? "bg-orange-50 text-[#FF4200] border border-orange-200/70 font-bold"
                    : "bg-slate-100 text-slate-400 group-hover:bg-orange-50 group-hover:text-[#FF4200]"
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* 3. Category-Specific Quick / Recent Tags Bar & Previews/Index Toggle */}
      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="text-xs font-bold text-slate-400 mb-2">
            {activeTab === "all"
              ? homeDict?.recentRec || "최근 추천"
              : (homeDict?.catRec || "{cat} 추천 도구").replace("{cat}", currentTabLabel)}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {config.recentTags.map((tag) => {
              const parts = tag.route.replace(/^\//, "").split("/");
              const modality = parts[0] || "image";
              const toolId = parts[1] || parts[0];
              const localizedTagName = getToolName(t, toolId, tag.name);
              return (
                <Link
                  key={tag.route}
                  to={tag.route}
                  onClick={(e) => {
                    if (onSelectTool) {
                      e.preventDefault();
                      onSelectTool(toolId, modality);
                    }
                  }}
                  className="px-3 py-1.5 rounded-lg border border-slate-200/90 bg-white hover:bg-slate-50 hover:border-slate-300 text-xs text-slate-700 hover:text-slate-900 transition-colors shadow-2xs font-medium"
                >
                  {localizedTagName}
                </Link>
              );
            })}
          </div>
        </div>

        {/* [ Previews | Index ] Segmented Switch Toggle (Josh Goldsmith Cinematic Toggle) */}
        <div className="self-end sm:self-center shrink-0">
          <div className="relative inline-flex items-center p-1 bg-slate-100/90 rounded-xl border border-slate-200/80 shadow-2xs">
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => handleViewModeChange("previews")}
              className={cn(
                "relative z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer select-none",
                viewMode === "previews"
                  ? "text-[#FF4200] font-extrabold"
                  : "text-slate-500 hover:text-slate-900 font-semibold"
              )}
            >
              {viewMode === "previews" && (
                <motion.div
                  layoutId="active-viewmode-pill"
                  transition={{ type: "spring", stiffness: 450, damping: 35 }}
                  className="absolute inset-0 bg-white rounded-lg shadow-sm border border-[#FF4200]/25 ring-1 ring-[#FF4200]/15 z-[-1]"
                />
              )}
              <LayoutGrid className={cn("w-3.5 h-3.5 transition-colors", viewMode === "previews" ? "text-[#FF4200]" : "text-slate-500")} />
              <span>{homeDict?.viewModePreviews || "Previews"}</span>
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => handleViewModeChange("index")}
              className={cn(
                "relative z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer select-none",
                viewMode === "index"
                  ? "text-[#FF4200] font-extrabold"
                  : "text-slate-500 hover:text-slate-900 font-semibold"
              )}
            >
              {viewMode === "index" && (
                <motion.div
                  layoutId="active-viewmode-pill"
                  transition={{ type: "spring", stiffness: 450, damping: 35 }}
                  className="absolute inset-0 bg-white rounded-lg shadow-sm border border-[#FF4200]/25 ring-1 ring-[#FF4200]/15 z-[-1]"
                />
              )}
              <List className={cn("w-3.5 h-3.5 transition-colors", viewMode === "index" ? "text-[#FF4200]" : "text-slate-500")} />
              <span>{homeDict?.viewModeIndex || "Index"}</span>
            </motion.button>
          </div>
        </div>
      </div>

      {/* 4. Body Content Area: Search Results vs (Previews | Index) */}
      <AnimatePresence mode="wait">
        {search.trim().length > 0 ? (
          <motion.div
            key="view-search-results"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: EASE_EXPO }}
            className="pt-2 border-t border-slate-100 min-h-[420px]"
          >
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-800">
                  {(homeDict?.searchResultTitle || "'{query}' 검색 결과").replace("{query}", search)}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-orange-50 text-[#FF4200] border border-orange-200 shadow-2xs">
                  {(homeDict?.searchResultCount || "{count}개 도구 발견").replace(
                    "{count}",
                    String((searchResults ?? []).length)
                  )}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  onSearchChange("");
                  searchInputRef.current?.focus();
                }}
                className="text-xs text-slate-400 hover:text-[#FF4200] transition-colors font-semibold flex items-center gap-1 cursor-pointer select-none"
              >
                <span>{homeDict?.clearSearch || "검색 지우기"}</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <SearchResults
              results={searchResults ?? []}
              query={search}
              onClear={() => {
                onSearchChange("");
                searchInputRef.current?.focus();
              }}
              analyticsOn={!!analyticsOn}
              onRequest={onRequest || (() => {})}
              onSelectTool={onSelectTool}
            />
          </motion.div>
        ) : viewMode === "previews" ? (
          /* 풍성한 반응형 비주얼 카드 그리드 뷰 (목업 시안 1:1) */
          <motion.div
            key={`view-previews-${activeTab}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: EASE_EXPO }}
            className="pt-2 border-t border-slate-100"
          >
            <PreviewsCardGrid
              activeCategory={activeTab}
              onSelectCategory={onSelectCategory}
              onViewAllClick={() => handleViewModeChange("index")}
              onSelectTool={onSelectTool}
              onExploreCategory={(cat) => {
                onSelectCategory(cat);
                handleViewModeChange("index");
              }}
            />
          </motion.div>
        ) : (
          /* '전체 도구' 인덱스 뷰 또는 개별 카테고리 인덱스 뷰 */
          <motion.div
            key={`view-index-${activeTab}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: EASE_EXPO }}
            className="pt-2 border-t border-slate-100"
          >
            {activeTab === "all" ? (
              <div className="space-y-3.5 pt-2">
                {HUB_SECTION_ITEMS.map((item, idx) => {
                  const Icon = item.icon;
                  const count = tabCounts[item.id] ?? 0;

                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: idx * 0.05, ease: EASE_EXPO }}
                      onClick={() => onSelectCategory(item.id)}
                      className="w-full flex items-center justify-between py-4 sm:py-5 px-4 sm:px-6 bg-slate-50/70 hover:bg-orange-50/30 rounded-2xl transition-all duration-200 cursor-pointer group text-left border border-slate-200/80 hover:border-[#FF5500]/30 shadow-2xs hover:shadow-xs"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="w-11 h-11 rounded-xl bg-white border border-slate-200/90 text-slate-700 flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900 shadow-xs">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-baseline gap-2.5">
                            <span className="text-[15px] sm:text-base font-bold text-slate-800 tracking-tight group-hover:text-slate-950 transition-colors">
                              {item.name}
                            </span>
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-white text-slate-600 border border-slate-200/80 group-hover:bg-slate-100 group-hover:text-slate-900 transition-colors shadow-2xs">
                              {count} TOOLS
                            </span>
                          </div>
                          <p className="text-xs sm:text-[13px] text-slate-400 mt-1 truncate max-w-3xl group-hover:text-slate-600 transition-colors">
                            {studioSubMap[item.id] || item.sub}
                          </p>
                        </div>
                      </div>

                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-800 group-hover:translate-x-1 transition-all shrink-0" />
                    </motion.button>
                  );
                })}
              </div>
            ) : (
              <CategoryGrid groupedTools={groupedTools} onSelectTool={onSelectTool} />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}


