/**
 * SNAP CUT C2C 크리에이터 광장 · [가로형 FAQ 아코디언 인덱스 뷰]
 * ---------------------------------------------------------------------------
 * 디자인 & 모션 헌법: 
 * 1) 8대 기술 FAQ(/?view=faq)의 60FPS 하드웨어 가속 슬라이드 물리 엔진 1:1 완벽 이식
 * 2) 카테고리(서브섹션) 및 개별 노하우 양방향 모두 부드럽고 민첩한 expo.out(0.16, 1, 0.3, 1) 이징 적용
 * 3) 원형 회전 화살표 버튼, 인셋 답변 패널, BLUF 텍스트 구조, 체이닝 노드 시각화
 * ---------------------------------------------------------------------------
 */

import React, { useState, useCallback } from "react";
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronsUpDown,
  FileText,
  Heart,
  Pin,
  Layers,
  Palette,
  Play,
  ShieldCheck,
  ShoppingBag,
  Video,
  GitFork,
  Rocket,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { executeForkAndRun } from "@/lib/community/fork-engine";
import { isPresetLikedByUser } from "@/lib/community/seed-loader";
import { useCommunityStore } from "@/stores/community-store";
import type { CommunityCategory, PresetPost } from "@/types/community";
import { getCategoryTheme } from "@/lib/community/theme-tokens";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import {
  getLocalizedPost,
  getLocalizedStepToolName,
  isKoreanLocale,
} from "@/lib/community/community-i18n";

interface CommunityCategoryAccordionProps {
  presets: PresetPost[];
  allPresets?: PresetPost[];
}

interface CategorySectionDef {
  id: CommunityCategory;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const CATEGORY_SECTIONS: CategorySectionDef[] = [
  {
    id: "ecommerce",
    label: "이커머스 / 쇼핑몰 셀러",
    description: "스마트스토어, 쿠팡, 아마존 상품 등록 및 썸네일 규격 원클릭 최적화",
    icon: ShoppingBag,
  },
  {
    id: "video",
    label: "유튜브 / 숏폼 비디오",
    description: "9:16 세로 릴스, 숏츠 바이럴 프레임 추출 및 영상 프로세싱 콤보",
    icon: Video,
  },
  {
    id: "document",
    label: "문서 / 비즈니스 오피스",
    description: "PDF 전자서명, 용량 압축, 고화질 변환 및 포맷 가공",
    icon: FileText,
  },
  {
    id: "design",
    label: "디자인 / SNS 마케팅",
    description: "인플루언서 룩북, 4x AI 초해상도 업스케일 및 정밀 색감 보정",
    icon: Palette,
  },
  {
    id: "batch",
    label: "대량 배치 / 인프라 전처리",
    description: "대량 에셋 및 AI 모델 학습용 데이터셋 일괄 전처리",
    icon: Layers,
  },
];

/**
 * 텍스트를 첫 문장(BLUF)과 상세 설명으로 분리
 */
function parseDescription(text: string): { lead: string; rest: string } {
  if (!text) return { lead: "", rest: "" };
  const match = text.match(/^([^.!?\n]+[.!?\n]?)(.*)$/s);
  if (match) {
    return {
      lead: match[1].trim(),
      rest: match[2].trim(),
    };
  }
  return { lead: text, rest: "" };
}

/**
 * 카테고리 헤더 설명문 내 핵심 키워드를 선명하게 하이라이트하여 렌더링
 * (스크롤 위치에 무관하게 항상 100% 가독성과 선명함을 보장)
 */
function renderCategoryDescription(text: string) {
  const highlightRegex = /(원클릭 최적화|전자서명|초압축|무손실|4x AI|병렬 전처리|프레임 추출)/g;
  const parts = text.split(highlightRegex);

  return parts.map((part, i) => {
    if (highlightRegex.test(part)) {
      return (
        <span key={i} className="font-bold text-[#FF4200] dark:text-[#FF6633]">
          {part}
        </span>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export function CommunityCategoryAccordion({ presets, allPresets }: CommunityCategoryAccordionProps) {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  const cd = useCommonDict().community;
  const selectedCategory = useCommunityStore((s) => s.selectedCategory);
  const setActivePresetId = useCommunityStore((s) => s.setActivePresetId);

  // 접혀있는 카테고리 ID Set (기본값: 모두 펼침)
  const [collapsedCategories, setCollapsedCategories] = useState<Set<string>>(new Set());

  // 열려있는 노하우 프리셋 ID Set (초기 진입 시 모든 항목 접힘 기본값)
  const [openPresetIds, setOpenPresetIds] = useState<Set<string>>(() => new Set());

  // 카운트 기준 프리셋 (주어지지 않으면 presets 사용)
  const countSourcePresets = allPresets || presets;

  // 전체 프리셋 기준 카테고리별 개수 맵 (페이지네이션 중에도 총 개수 보존)
  const totalCategoryCounts = React.useMemo(() => {
    const map = new Map<CommunityCategory, number>();
    countSourcePresets.forEach((p) => {
      map.set(p.category, (map.get(p.category) || 0) + 1);
    });
    return map;
  }, [countSourcePresets]);

  // 카테고리별 프리셋 그룹핑 (현재 페이지에 표시할 프리셋들)
  const groupedPresets = React.useMemo(() => {
    const map = new Map<CommunityCategory, PresetPost[]>();
    CATEGORY_SECTIONS.forEach((sec) => map.set(sec.id, []));

    presets.forEach((p) => {
      const list = map.get(p.category);
      if (list) {
        list.push(p);
      }
    });

    return map;
  }, [presets]);

  const activeSections = CATEGORY_SECTIONS.filter(
    (sec) => (groupedPresets.get(sec.id) ?? []).length > 0
  );

  const allCategoriesCollapsed =
    activeSections.length > 0 && activeSections.every((sec) => collapsedCategories.has(sec.id));

  const toggleCategory = useCallback((catId: string) => {
    setCollapsedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(catId)) {
        next.delete(catId);
      } else {
        next.add(catId);
      }
      return next;
    });
  }, []);

  const toggleAllCategories = useCallback(() => {
    if (allCategoriesCollapsed) {
      setCollapsedCategories(new Set());
    } else {
      setCollapsedCategories(new Set(activeSections.map((s) => s.id)));
    }
  }, [allCategoriesCollapsed, activeSections]);

  // 🌟 단일 아코디언 토글 & 우측 인스펙터 1:1 완벽 자동 연동
  const togglePreset = useCallback((presetId: string) => {
    setOpenPresetIds((prev) => {
      const next = new Set<string>();
      if (!prev.has(presetId)) {
        // 닫혀 있는 것을 누르면 이 항목만 열고, 우측 인스펙터도 동기화
        next.add(presetId);
        setActivePresetId(presetId);
      }
      // 이미 열려 있는 것을 누르면 next가 빈 Set이 되어 정상적으로 접힘!
      return next;
    });
  }, [setActivePresetId]);

  // 카테고리 탭 전환 및 페이지네이션 이동 등으로 첫 프리셋 ID가 변경될 때 모두 접힘 유지 및 우측 인스펙터만 동기화
  const firstPresetId = presets[0]?.id;
  const prevFirstPresetIdRef = React.useRef(firstPresetId);

  React.useEffect(() => {
    if (firstPresetId && firstPresetId !== prevFirstPresetIdRef.current) {
      prevFirstPresetIdRef.current = firstPresetId;
      setOpenPresetIds(new Set());
      setActivePresetId(firstPresetId);
    }
  }, [firstPresetId, setActivePresetId]);

  const areAllPresetsOpen = useCallback(
    (itemIds: string[]) => {
      return itemIds.length > 0 && itemIds.every((id) => openPresetIds.has(id));
    },
    [openPresetIds]
  );

  const toggleAllPresetsInSection = useCallback((itemIds: string[]) => {
    setOpenPresetIds((prev) => {
      const allOpen = itemIds.length > 0 && itemIds.every((id) => prev.has(id));
      const next = new Set(prev);
      if (allOpen) {
        itemIds.forEach((id) => next.delete(id));
      } else {
        itemIds.forEach((id) => next.add(id));
        if (itemIds.length > 0) {
          setActivePresetId(itemIds[0]);
        }
      }
      return next;
    });
  }, [setActivePresetId]);

  if (activeSections.length === 0) {
    return null;
  }

  // 🌟 '전체 파이프라인(all)'일 때: 상위 카테고리 대형 박스 없이 모달들을 다이렉트 렌더링 + 우측 상단 '상세 모두 펼치기/접기' 제공
  if (selectedCategory === "all") {
    const allItemIds = presets.map((p) => p.id);
    const allItemsOpen = allItemIds.length > 0 && allItemIds.every((id) => openPresetIds.has(id));

    return (
      <div className="space-y-2.5 pt-0.5 select-none">
        {/* 상단 툴바: 우측 '상세 모두 펼치기 / 상세 모두 접기' (사용자 지정 위치) */}
        <div className="flex items-center justify-between pb-0.5 px-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-200 tracking-tight">
              {isKo ? "전체 노하우 모음" : (cd?.feedTitles?.default || "All Recipes")}
            </span>
            <span className="text-[10px] font-mono font-semibold text-slate-400 bg-slate-100 dark:bg-white/5 px-2 py-0.5 rounded-full border border-slate-200/70 dark:border-white/10">
              {countSourcePresets.length} PRESETS
            </span>
          </div>

          <button
            type="button"
            onClick={() => toggleAllPresetsInSection(allItemIds)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-semibold text-slate-600 hover:text-[#FF4200] dark:text-slate-300 dark:hover:text-[#FF6633] bg-white dark:bg-[#1a1b1e] hover:bg-orange-50/60 dark:hover:bg-orange-950/20 rounded-lg border border-slate-200/90 dark:border-white/10 transition-all shadow-2xs cursor-pointer active:scale-95"
            title={isKo ? "현재 화면의 모든 노하우 상세 접기/펼치기" : "Expand/Collapse all items"}
          >
            <ChevronsUpDown className="w-3.5 h-3.5 text-slate-400" />
            <span>
              {allItemsOpen
                ? (isKo ? "상세 모두 접기" : "Collapse All")
                : (isKo ? "상세 모두 펼치기" : "Expand All")}
            </span>
          </button>
        </div>

        {presets.map((preset, idx) => {
          const isOpen = openPresetIds.has(preset.id);
          return (
            <FaqPresetRow
              key={preset.id}
              preset={preset}
              index={idx}
              isOpen={isOpen}
              onToggle={() => togglePreset(preset.id)}
            />
          );
        })}
      </div>
    );
  }

  return (
    <div className="space-y-3.5 pt-1 select-none">
      {/* ── 최상단 헤더 & 카테고리 전체 접기/펼치기 ── */}
      <div className="flex items-center justify-between pb-1 px-1">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-700 dark:text-slate-200 tracking-tight">
            {isKo
              ? `업종별 실전 노하우 (${activeSections.length}개 서브섹션)`
              : `Category Workflows (${activeSections.length} Sections)`}
          </span>
          <span className="text-[10px] font-mono font-semibold text-slate-400 bg-slate-100 dark:bg-white/5 px-2 py-0.5 rounded-full border border-slate-200/70 dark:border-white/10">
            {countSourcePresets.length} PRESETS
          </span>
        </div>

        <button
          type="button"
          onClick={toggleAllCategories}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white bg-white dark:bg-[#1a1b1e] hover:bg-slate-50 border border-slate-200/80 dark:border-white/10 px-3 py-1.5 rounded-lg transition-colors cursor-pointer shadow-2xs active:scale-95"
        >
          <span>
            {allCategoriesCollapsed
              ? (isKo ? "모든 카테고리 펼치기" : "Expand All Categories")
              : (isKo ? "모든 카테고리 접기" : "Collapse All Categories")}
          </span>
          <ChevronRight
            className={cn(
              "w-3.5 h-3.5 text-slate-400 transition-transform duration-200",
              !allCategoriesCollapsed && "rotate-90"
            )}
          />
        </button>
      </div>

      {/* ── 카테고리별 섹션 스택 ── */}
      <div className="space-y-3.5">
        {activeSections.map((sec) => {
          const items = groupedPresets.get(sec.id) ?? [];
          const isCategoryCollapsed = collapsedCategories.has(sec.id);
          const isCategoryOpen = !isCategoryCollapsed;
          const itemIds = items.map((p) => p.id);
          const allItemsOpen = areAllPresetsOpen(itemIds);

          return (
            <div
              key={sec.id}
              className={cn(
                "group/cat rounded-2xl border transition-all duration-200 overflow-hidden shadow-2xs outline-none",
                isCategoryOpen
                  ? "bg-slate-50/40 dark:bg-white/[0.015] border-slate-300 dark:border-white/20 shadow-xs"
                  : "bg-white dark:bg-[#1a1b1e] hover:border-[#FF4200]/60 dark:hover:border-[#FF4200]/60 border-slate-200/80 dark:border-white/10"
              )}
            >
              {/* 🌟 1. 카테고리 대형 헤더 바 (FAQ 스타일 원형 화살표 + 즉각 반응) */}
              <div
                onClick={() => toggleCategory(sec.id)}
                className={cn(
                  "w-full flex items-center justify-between py-3.5 px-4 sm:px-5 transition-all duration-200 cursor-pointer select-none text-left",
                  isCategoryOpen
                    ? "bg-white dark:bg-[#1a1b1e] border-b border-slate-200/70 dark:border-white/10"
                    : "bg-white dark:bg-[#1a1b1e]"
                )}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  {/* Category Icon Box */}
                  <div
                    className={cn(
                      "w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200 shadow-2xs",
                      isCategoryOpen
                        ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-xs scale-102"
                        : "bg-slate-100 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 text-slate-700 dark:text-slate-300 group-hover/cat:bg-slate-900 group-hover/cat:text-white dark:group-hover/cat:bg-white dark:group-hover/cat:text-slate-900"
                    )}
                  >
                    <sec.icon className="w-4.5 h-4.5" />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2.5 min-w-0">
                    <span
                      className={cn(
                        "text-sm sm:text-[15px] tracking-tight truncate transition-colors",
                        isCategoryOpen
                          ? "text-slate-900 dark:text-white font-extrabold"
                          : "text-slate-800 dark:text-slate-200 font-bold group-hover/cat:text-slate-950 dark:group-hover/cat:text-white"
                      )}
                    >
                      {isKo ? sec.label : (cd?.categories?.[sec.id] || sec.label)}
                    </span>

                    <span
                      className={cn(
                        "self-start sm:self-auto px-2 py-0.5 rounded-md text-[10px] font-mono font-bold border transition-colors",
                        isCategoryOpen
                          ? "bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-white/20 shadow-2xs"
                          : "bg-slate-100/80 dark:bg-white/5 text-slate-500 dark:text-slate-400 border-slate-200/60 dark:border-white/10"
                      )}
                    >
                      {totalCategoryCounts.get(sec.id) ?? items.length} PRESETS
                    </span>

                    {isKo && (
                      <div className="hidden md:inline-block max-w-md overflow-hidden">
                        <p className="text-[11px] font-medium text-slate-600 dark:text-slate-300 truncate tracking-tight">
                          {renderCategoryDescription(sec.description)}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  {isCategoryOpen && items.length > 0 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleAllPresetsInSection(itemIds);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-semibold text-slate-600 hover:text-[#FF4200] dark:text-slate-300 dark:hover:text-[#FF6633] bg-white dark:bg-[#1a1b1e] hover:bg-orange-50/60 dark:hover:bg-orange-950/20 rounded-lg border border-slate-200/90 dark:border-white/10 transition-all shadow-2xs cursor-pointer active:scale-95"
                      title={isKo ? "이 카테고리의 모든 노하우 상세 접기/펼치기" : "Toggle all items in category"}
                    >
                      <ChevronsUpDown className="w-3.5 h-3.5 text-slate-400" />
                      <span>
                        {allItemsOpen
                          ? (isKo ? "상세 모두 접기" : "Collapse All")
                          : (isKo ? "상세 모두 펼치기" : "Expand All")}
                      </span>
                    </button>
                  )}

                  {/* 🌟 FAQ와 100% 동일한 부드러운 회전 원형 화살표 버튼 */}
                  <div
                    className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-200",
                      isCategoryOpen
                        ? "bg-orange-100/80 text-[#FF4200]"
                        : "bg-slate-100 text-slate-400 group-hover/cat:bg-slate-200 group-hover/cat:text-slate-600"
                    )}
                  >
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform duration-250 ease-out",
                        isCategoryOpen && "rotate-180 text-[#FF4200]"
                      )}
                    />
                  </div>
                </div>
              </div>

              {/* 🌟 2. 60FPS 하드웨어 가속 CSS Grid 높이 슬라이드 (카테고리 개폐) */}
              <div
                style={{
                  display: "grid",
                  gridTemplateRows: isCategoryOpen ? "1fr" : "0fr",
                  transition: "grid-template-rows 220ms cubic-bezier(0.16, 1, 0.3, 1)",
                }}
              >
                <div style={{ minHeight: 0, overflow: "hidden" }}>
                  <div
                    className="p-3.5 sm:p-4 space-y-2.5"
                    style={{
                      opacity: isCategoryOpen ? 1 : 0,
                      transition: "opacity 180ms ease-out",
                    }}
                  >
                    {items.map((preset, idx) => {
                      const isOpen = openPresetIds.has(preset.id);
                      return (
                        <FaqPresetRow
                          key={preset.id}
                          preset={preset}
                          index={idx}
                          isOpen={isOpen}
                          onToggle={() => togglePreset(preset.id)}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 🌟 FaqPresetRow: 8대 기술 FAQ와 100% 동일한 고완성도 모션 & 인셋 아코디언 행
// ─────────────────────────────────────────────────────────────────────────────

interface FaqPresetRowProps {
  preset: PresetPost;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}

function FaqPresetRow({ preset, index, isOpen, onToggle }: FaqPresetRowProps) {
  const navigate = useNavigate();
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  const cd = useCommonDict().community;
  const locPost = getLocalizedPost(preset, locale);
  const activePresetId = useCommunityStore((s) => s.activePresetId);
  const setActivePresetId = useCommunityStore((s) => s.setActivePresetId);
  const toggleLike = useCommunityStore((s) => s.toggleLike);
  const toggleBookmark = useCommunityStore((s) => s.toggleBookmark);
  const isBookmarked = useCommunityStore((s) => s.isBookmarked(preset.id));

  const isSelected = activePresetId === preset.id;
  const isLiked = isPresetLikedByUser(preset.id);
  const theme = getCategoryTheme(preset.category);
  const { lead, rest } = parseDescription(locPost.description);

  const handleClickHeader = () => {
    onToggle();
  };

  const handleForkAndRun = (e: React.MouseEvent) => {
    e.stopPropagation();
    executeForkAndRun(preset, navigate);
  };

  const handleToggleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleLike(preset.id);
  };

  const handleToggleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleBookmark(preset.id);
  };

  return (
    <div
      className={cn(
        "group/item rounded-2xl border transition-all duration-200 select-none overflow-hidden outline-none",
        isOpen
          ? "bg-white dark:bg-[#1a1b1e] border-[#FF4200]/40 dark:border-[#FF4200]/40 shadow-[0_2px_12px_rgba(255,66,0,0.12)] ring-1 ring-[#FF4200]/25"
          : isSelected
          ? "bg-white dark:bg-[#1a1b1e] border-[#FF4200]/40 dark:border-[#FF4200]/40 shadow-[0_2px_8px_rgba(255,66,0,0.08)] ring-1 ring-[#FF4200]/20"
          : "bg-white dark:bg-[#1a1b1e] border-slate-200/80 dark:border-white/10 hover:border-[#FF4200]/40 dark:hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/25 hover:shadow-[0_2px_12px_rgba(255,66,0,0.08)] shadow-2xs active:border-[#FF4200]/50"
      )}
    >
      {/* ── 가로형 헤더 바 (FAQ 질의 헤더와 100% 동일한 반응성) ── */}
      <div
        onClick={handleClickHeader}
        className="p-3.5 sm:p-4.5 flex items-center justify-between gap-3 sm:gap-4 cursor-pointer"
      >
        <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">

          {/* 카테고리 테마 태그 ('이커머스/셀러' 기준 너비 88px 고정 정렬) */}
          <span
            className={cn(
              "w-[88px] text-[10px] font-bold tracking-tight py-0.5 rounded border shrink-0 inline-flex items-center justify-center text-center transition-transform duration-200",
              theme.badge
            )}
          >
            {isKo ? theme.label : (cd?.categories?.[preset.category] || theme.label)}
          </span>

          {/* 상단 부스트 핀 고정 태그 */}
          {preset.isBoosted && (
            <span className="inline-flex items-center justify-center gap-1 px-1.5 text-[9px] font-mono font-bold text-[#FF4200] bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-800/40 py-0.5 rounded shrink-0">
              <Rocket className="w-2.5 h-2.5 shrink-0" />
              BOOST
            </span>
          )}

          {/* 공식 인증 규격 태그 (너비 46px 고정 정렬) */}
          {preset.isOfficial && (
            <span className="hidden sm:inline-flex items-center justify-center gap-1 w-[46px] text-[9px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 py-0.5 rounded shrink-0">
              <ShieldCheck className="w-2.5 h-2.5 shrink-0" />
              {isKo ? "공식" : (cd?.officialBadge || "Official")}
            </span>
          )}

          {/* 노하우 타이틀 (가로로 길게 표시) */}
          <span
            className={cn(
              "font-bold text-xs sm:text-sm tracking-tight truncate transition-colors duration-200",
              isOpen
                ? "text-slate-950 dark:text-white font-extrabold"
                : "text-slate-800 dark:text-slate-200 group-hover/item:text-slate-950 dark:group-hover/item:text-white"
            )}
          >
            {locPost.title}
          </span>
        </div>

        {/* 우측 메타 정보: 작성자, 실행수, FAQ 스타일 원형 회전 화살표 */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <div className="hidden lg:flex items-center gap-3 text-xs font-mono text-slate-400">
            <span className="truncate max-w-[100px]">by {getLocalizedPost(preset, locale).authorName}</span>
            <span>•</span>
            <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
              <Play className="w-3 h-3 text-[#FF4200]" />
              {preset.stats.runsCount.toLocaleString()}{isKo ? "회" : ""}
            </span>
          </div>

          {/* 🌟 나만의 즐겨찾기 (홈 화면 도구 카드와 1:1 완벽 일치하는 순수 핀 아이콘 토글) */}
          <button
            type="button"
            data-testid={`pin-preset-${preset.id}`}
            onClick={handleToggleBookmark}
            aria-pressed={isBookmarked}
            aria-label={isBookmarked ? "내가 찜한 꿀팁에서 제거" : "내가 찜한 꿀팁에 추가 (Pin)"}
            title={isBookmarked ? "내가 찜한 꿀팁에서 제거 (Unpin)" : "내가 찜한 꿀팁에 추가 (Pin)"}
            className={cn(
              "p-1.5 rounded-lg transition-colors duration-200 cursor-pointer shrink-0",
              isBookmarked
                ? "text-slate-900 dark:text-white hover:text-[#FF4200] hover:bg-orange-50/70 dark:hover:bg-orange-950/30"
                : "text-slate-300 dark:text-slate-600 hover:text-[#FF4200] hover:bg-orange-50/50 dark:hover:bg-white/5"
            )}
          >
            <Pin className={cn("h-4 w-4", isBookmarked && "fill-current")} aria-hidden="true" />
          </button>

          {/* 🌟 FAQ와 동일한 직경 32px 원형 회전 화살표 */}
          <div
            className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-200",
              isOpen
                ? "bg-orange-100/80 dark:bg-orange-950/40 text-[#FF4200]"
                : "bg-slate-100 dark:bg-white/10 text-slate-400 group-hover/item:bg-slate-200 dark:group-hover/item:bg-white/20 group-hover/item:text-slate-600"
            )}
          >
            <ChevronDown
              className={cn(
                "h-4 w-4 transition-transform duration-250 ease-out",
                isOpen && "rotate-180 text-[#FF4200]"
              )}
            />
          </div>
        </div>
      </div>

      {/* ── 🌟 정밀 60FPS CSS Grid 높이 슬라이드 (FAQ 물리엔진 1:1 완벽 이식: 220ms expo.out) ── */}
      <div
        style={{
          display: "grid",
          gridTemplateRows: isOpen ? "1fr" : "0fr",
          transition: "grid-template-rows 220ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <div style={{ minHeight: 0, overflow: "hidden" }}>
          <div
            className="px-3.5 sm:px-5 pb-4.5 pt-0"
            style={{
              opacity: isOpen ? 1 : 0,
              transform: isOpen ? "translateY(0)" : "translateY(-4px)",
              transition: "opacity 180ms ease-out, transform 180ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            {/* 이중 레이어 인셋 답변 패널 (슬림형 구조 & 우측 인스펙터 역할 분담) */}
            <div className="p-3.5 sm:p-4 rounded-xl bg-slate-50/90 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/10 shadow-2xs space-y-3">
              {/* 1. 노하우 상세 설명 (파란색 줄의 첫 문장과 노란색 줄의 상세 문장을 각각의 행/열로 명확히 분리) */}
              <div className="flex items-start gap-2.5">
                <span className="font-mono text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-slate-200/90 dark:bg-white/10 text-slate-700 dark:text-slate-200 tracking-wider shrink-0 mt-0.5 select-none shadow-2xs">
                  A
                </span>
                <div className="flex-1 min-w-0 text-xs sm:text-sm space-y-1.5">
                  <p className="font-bold text-slate-900 dark:text-white leading-snug">
                    {lead}
                  </p>
                  {rest && (
                    <p className="text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
                      {rest}
                    </p>
                  )}
                </div>
              </div>

              {/* 2. 파이프라인 체이닝 단계 시각화 (가로 노드 스트립) */}
              <div className="pt-2 border-t border-slate-200/70 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                  <span className="text-[11px] font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1 mr-1">
                    <Layers className="w-3.5 h-3.5" />
                    {preset.pipeline.nodes.length} STEPS:
                  </span>
                  {preset.pipeline.nodes.map((node, nIdx) => (
                    <React.Fragment key={nIdx}>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white dark:bg-[#1a1b1e] border border-slate-200/80 dark:border-white/10 text-xs font-medium text-slate-800 dark:text-slate-200 shadow-2xs">
                        <span className="font-mono text-[9px] font-bold text-[#FF4200]">
                          #{node.step}
                        </span>
                        <span>
                          {getLocalizedStepToolName(node.toolId, node.toolNameKo || node.toolId, locale)}
                        </span>
                      </span>
                      {nIdx < preset.pipeline.nodes.length - 1 && (
                        <ChevronRight className="w-3 h-3 text-slate-300 dark:text-slate-600 shrink-0" />
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <span className="text-slate-400 font-mono text-[10px] shrink-0">
                  {isKo
                    ? `예상 속도: ~${preset.pipeline.estimatedRuntimeMs}ms`
                    : `Est: ~${preset.pipeline.estimatedRuntimeMs}ms`}
                </span>
              </div>

              {/* 3. 하단 액션 툴바: 통계 + 우측 인스펙터 연동 뱃지 + 즉시 복제 실행 (Fork & Run) 버튼 */}
              <div className="pt-2.5 border-t border-slate-200/70 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 text-xs font-mono text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <Play className="w-3.5 h-3.5 text-slate-400" />
                    <strong>{preset.stats.runsCount.toLocaleString()}</strong>
                    {isKo ? "회 실행" : " runs"}
                  </span>
                  <button
                    type="button"
                    onClick={handleToggleLike}
                    className="flex items-center gap-1.5 hover:text-[#FF4200] transition-colors cursor-pointer"
                  >
                    <Heart
                      className={cn(
                        "w-3.5 h-3.5 transition-colors",
                        isLiked ? "fill-rose-500 text-rose-500" : "text-slate-400"
                      )}
                    />
                    <span>{preset.stats.likesCount.toLocaleString()}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleToggleBookmark}
                    title={isBookmarked ? "내가 찜한 꿀팁에서 제거" : "내가 찜한 꿀팁에 추가 (Pin)"}
                    className={cn(
                      "flex items-center gap-1.5 transition-colors cursor-pointer",
                      isBookmarked
                        ? "text-slate-900 dark:text-white font-bold"
                        : "hover:text-[#FF4200] text-slate-400"
                    )}
                  >
                    <Pin
                      className={cn(
                        "w-3.5 h-3.5 transition-colors",
                        isBookmarked ? "fill-current text-slate-900 dark:text-white" : "text-slate-400"
                      )}
                    />
                    <span>{isBookmarked ? (isKo ? "찜됨" : "Pinned") : (isKo ? "찜하기" : "Pin")}</span>
                  </button>
                  <span className="text-[11px] text-slate-400 hidden sm:inline">
                    {isKo ? "등록일:" : "Created:"}{" "}
                    {new Date(preset.createdAt).toLocaleDateString(isKo ? "ko-KR" : locale)}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="hidden md:inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 dark:text-slate-500">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>{isKo ? "우측 인스펙터 상세 연동됨" : (cd?.inspecting || "Inspector Synced")}</span>
                  </div>

                  <button
                    type="button"
                    onClick={handleForkAndRun}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#FF4200] hover:bg-[#E03A00] transition-all shadow-xs hover:shadow-sm cursor-pointer active:scale-98"
                  >
                    <GitFork className="w-3.5 h-3.5" />
                    <span>
                      {isKo
                        ? "이 파이프라인 복제 실행 (Fork & Run)"
                        : (cd?.forkAndRun || "Fork & Run Pipeline")}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
