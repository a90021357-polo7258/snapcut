import React, { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Layers, Globe } from "lucide-react";
import { TOOLS, toolSection, type Tool, type Section } from "@snapotter/shared";
import { normalizeToolId } from "@/lib/tool-aliases";
import { getToolName } from "@/lib/tool-i18n";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { cn } from "@/lib/utils";
import { useFileStore } from "@/stores/file-store";

interface FixedToolNavigationButtonsProps {
  currentToolId: string;
  onSelectTool: (toolId: string, modality?: string) => void;
  activeCategory?: string; // "all" | "image" | "video" | "audio" | "pdf" | "files"
  className?: string;
}

// 대 카테고리(Section) 한국어 레이블 및 도구 개수 메타
const SECTION_META: Record<Section | "all", { label: string; iconName: string }> = {
  all: { label: "전체 도구", iconName: "Globe" },
  image: { label: "이미지", iconName: "Image" },
  video: { label: "비디오", iconName: "Video" },
  audio: { label: "오디오", iconName: "Headphones" },
  pdf: { label: "PDF 문서", iconName: "FileText" },
  files: { label: "파일/압축", iconName: "Archive" },
};

export function FixedToolNavigationButtons({
  currentToolId,
  onSelectTool,
  activeCategory = "all",
  className,
}: FixedToolNavigationButtonsProps) {
  // 사용자가 파일을 업로드하여 실제 작업 스튜디오로 들어갔을 때는 조작 패널과의 시각적 겹침을 방지하기 위해 좌/우 이동 버튼을 숨김
  const hasUploadedFiles = useFileStore((s) => s.entries.length > 0);
  if (hasUploadedFiles) {
    return null;
  }

  const { t } = useTranslation();
  const dict = useCommonDict();
  const ws = dict.workspace;
  const [hoveredSide, setHoveredSide] = useState<"left" | "right" | null>(null);

  // 현재 도구 정보 찾기
  const normalizedId = useMemo(() => normalizeToolId(currentToolId), [currentToolId]);
  const currentTool = useMemo(() => TOOLS.find((tool) => tool.id === normalizedId), [normalizedId]);

  // 현재 도구의 대 카테고리 (Section: image, video, audio, pdf, files)
  const currentToolSection = useMemo<Section>(() => {
    return currentTool ? toolSection(currentTool) : "image";
  }, [currentTool]);

  // 탐색 스코프 모드: "all"(250개 전체) 또는 대 카테고리(image 106개, video 58개, audio 27개, pdf 34개, files 25개)
  // 사용자가 상단/사이드바에서 선택했던 activeCategory를 우선 반영하되, 현재 도구와 일치하지 않으면 현재 도구의 카테고리로 초기화
  const initialScope = useMemo<"all" | Section>(() => {
    if (activeCategory === "all") return "all";
    if (activeCategory && ["image", "video", "audio", "pdf", "files"].includes(activeCategory)) {
      return activeCategory as Section;
    }
    return currentToolSection;
  }, [activeCategory, currentToolSection]);

  const [scope, setScope] = useState<"all" | Section>(initialScope);

  // activeCategory prop이 외부에서 변경되면 스코프 동기화
  useEffect(() => {
    setScope(initialScope);
  }, [initialScope]);

  // 큰 그룹 카테고리(Section) 또는 전체 도구(250개) 기준 도구 목록 추출
  const navigableTools = useMemo<Tool[]>(() => {
    if (scope === "all") {
      return TOOLS;
    }
    const sectionTools = TOOLS.filter((tool) => toolSection(tool) === scope);
    return sectionTools.length > 0 ? sectionTools : TOOLS;
  }, [scope]);

  // 현재 인덱스 및 이전/다음 도구 계산
  const { prevTool, nextTool, currentIndex, totalCount } = useMemo(() => {
    if (!navigableTools.length) {
      return { prevTool: null, nextTool: null, currentIndex: -1, totalCount: 0 };
    }

    const curIdx = navigableTools.findIndex((tool) => tool.id === normalizedId);
    const safeIdx = curIdx !== -1 ? curIdx : 0;
    const prevIdx = (safeIdx - 1 + navigableTools.length) % navigableTools.length;
    const nextIdx = (safeIdx + 1) % navigableTools.length;

    return {
      prevTool: navigableTools[prevIdx],
      nextTool: navigableTools[nextIdx],
      currentIndex: safeIdx,
      totalCount: navigableTools.length,
    };
  }, [navigableTools, normalizedId]);

  // 이전 도구 이동
  const handleGoPrev = () => {
    if (!prevTool) return;
    onSelectTool(prevTool.id, toolSection(prevTool));
  };

  // 다음 도구 이동
  const handleGoNext = () => {
    if (!nextTool) return;
    onSelectTool(nextTool.id, toolSection(nextTool));
  };

  // 스코프 토글: [대 카테고리 (예: 오디오 27개)] ⟷ [전체 도구 (250개)]
  const toggleScope = () => {
    if (scope === "all") {
      setScope(currentToolSection);
    } else {
      setScope("all");
    }
  };

  // 키보드 좌/우 방향키 및 대괄호 ([, ]) 단축키 지원
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "ArrowLeft" && e.altKey) {
        e.preventDefault();
        handleGoPrev();
      } else if (e.key === "ArrowRight" && e.altKey) {
        e.preventDefault();
        handleGoNext();
      } else if (e.key === "[" && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        handleGoPrev();
      } else if (e.key === "]" && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        handleGoNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [prevTool, nextTool]);

  if (!prevTool || !nextTool) return null;

  const prevToolName = getToolName(t, prevTool.id, prevTool.name);
  const nextToolName = getToolName(t, nextTool.id, nextTool.name);
  const currentScopeLabel =
    ws?.navSections?.[scope] || (SECTION_META[scope] || SECTION_META.all).label;
  const currentToolSectionLabel =
    ws?.navSections?.[currentToolSection] || SECTION_META[currentToolSection].label;

  return (
    <div className={cn("pointer-events-none select-none", className)}>
      {/* ── 좌측: 이전 도구 넘김 버튼 & 대 카테고리 스위처 ── */}
      <div className="fixed top-1/2 -translate-y-1/2 left-3 sm:left-4 lg:left-[284px] xl:left-[296px] z-50 pointer-events-auto flex flex-col items-start gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleGoPrev}
            onMouseEnter={() => setHoveredSide("left")}
            onMouseLeave={() => setHoveredSide(null)}
            className={cn(
              "w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center cursor-pointer outline-none",
              "bg-white/95 dark:bg-slate-900/95 backdrop-blur-md",
              "border border-slate-200/90 dark:border-slate-700/80 shadow-[0_4px_16px_rgba(15,23,42,0.08)]",
              "text-slate-700 dark:text-slate-200",
              "hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/25 hover:shadow-[0_2px_12px_rgba(255,66,0,0.18)] hover:text-[#FF4200]",
              "active:border-[#FF4200]/60 active:ring-1 active:ring-[#FF4200]/30",
              "focus:outline-none focus:border-[#FF4200]/40 focus:ring-1 focus:ring-[#FF4200]/25",
              "transition-all duration-200 hover:scale-105 active:scale-95 group"
            )}
            title={`${ws?.navPrevPrefix || "이전 도구"}: ${prevToolName} (${ws?.navShortcutPrefix || "단축키"}: [)`}
            aria-label={`${ws?.navPrevPrefix || "이전 도구"}: ${prevToolName}`}
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2] text-slate-700 dark:text-slate-300 group-hover:text-[#FF4200] group-hover:-translate-x-0.5 transition-all" />
          </button>

          {/* 좌측 툴팁 프리뷰 뱃지 */}
          <div
            className={cn(
              "hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/95 text-white text-xs font-mono backdrop-blur-md shadow-lg border border-slate-700/80 transition-all duration-200 pointer-events-none whitespace-nowrap",
              hoveredSide === "left"
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-2 pointer-events-none"
            )}
          >
            <span className="text-[#FF4200] font-bold">PREV</span>
            <span className="text-slate-400">•</span>
            <span className="font-semibold text-slate-100 max-w-[150px] truncate">{prevToolName}</span>
          </div>
        </div>

        {/* ── 카테고리 스코프 전환 알약 버튼 (전체 250개 ⟷ 대 카테고리 원클릭 토글) ── */}
        <button
          type="button"
          onClick={toggleScope}
          className={cn(
            "hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-mono font-bold transition-all cursor-pointer backdrop-blur-md shadow-xs border",
            scope === "all"
              ? "bg-slate-900/90 hover:bg-black text-white border-slate-700 hover:border-[#FF4200]/50"
              : "bg-white/95 dark:bg-slate-900/95 text-[#FF4200] border-[#FF4200]/30 hover:border-[#FF4200]/60 hover:bg-orange-50/80 dark:hover:bg-orange-950/40"
          )}
          title={
            scope === "all"
              ? `${currentScopeLabel} (${totalCount}) ➔ ${currentToolSectionLabel}`
              : `${currentScopeLabel} (${totalCount}) ➔ ${ws?.navSections?.all || SECTION_META.all.label}`
          }
        >
          {scope === "all" ? (
            <>
              <Globe className="w-3 h-3 text-[#FF4200]" />
              <span>{(ws?.navAllCount || "전체 {count}개").replace("{count}", String(totalCount))}</span>
            </>
          ) : (
            <>
              <Layers className="w-3 h-3 text-[#FF4200]" />
              <span>
                {(ws?.navSectionCount || "{label} {count}개")
                  .replace("{label}", currentScopeLabel)
                  .replace("{count}", String(totalCount))}
              </span>
            </>
          )}
          <span className="text-[9px] opacity-60">⇄</span>
        </button>
      </div>

      {/* ── 우측: 다음 도구 넘김 버튼 & 대 카테고리 스위처 ── */}
      <div className="fixed top-1/2 -translate-y-1/2 right-3 sm:right-4 lg:right-6 xl:right-8 z-50 pointer-events-auto flex flex-col items-end gap-2">
        <div className="flex items-center gap-2 flex-row-reverse">
          <button
            type="button"
            onClick={handleGoNext}
            onMouseEnter={() => setHoveredSide("right")}
            onMouseLeave={() => setHoveredSide(null)}
            className={cn(
              "w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center cursor-pointer outline-none",
              "bg-white/95 dark:bg-slate-900/95 backdrop-blur-md",
              "border border-slate-200/90 dark:border-slate-700/80 shadow-[0_4px_16px_rgba(15,23,42,0.08)]",
              "text-slate-700 dark:text-slate-200",
              "hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/25 hover:shadow-[0_2px_12px_rgba(255,66,0,0.18)] hover:text-[#FF4200]",
              "active:border-[#FF4200]/60 active:ring-1 active:ring-[#FF4200]/30",
              "focus:outline-none focus:border-[#FF4200]/40 focus:ring-1 focus:ring-[#FF4200]/25",
              "transition-all duration-200 hover:scale-105 active:scale-95 group"
            )}
            title={`${ws?.navNextPrefix || "다음 도구"}: ${nextToolName} (${ws?.navShortcutPrefix || "단축키"}: ])`}
            aria-label={`${ws?.navNextPrefix || "다음 도구"}: ${nextToolName}`}
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2] text-slate-700 dark:text-slate-300 group-hover:text-[#FF4200] group-hover:translate-x-0.5 transition-all" />
          </button>

          {/* 우측 툴팁 프리뷰 뱃지 */}
          <div
            className={cn(
              "hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/95 text-white text-xs font-mono backdrop-blur-md shadow-lg border border-slate-700/80 transition-all duration-200 pointer-events-none whitespace-nowrap",
              hoveredSide === "right"
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-2 pointer-events-none"
            )}
          >
            <span className="font-semibold text-slate-100 max-w-[150px] truncate">{nextToolName}</span>
            <span className="text-slate-400">•</span>
            <span className="text-[#FF4200] font-bold">NEXT</span>
          </div>
        </div>

        {/* ── 우측 보조 인디케이터 (현재 인덱스/전체 개수) ── */}
        <div className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-600 dark:text-slate-400 border border-slate-200/80 dark:border-slate-800 text-[10px] font-mono backdrop-blur-md shadow-2xs">
          <span className="text-[#FF4200] font-bold">{currentIndex + 1}</span>
          <span>/</span>
          <span>{totalCount}</span>
        </div>
      </div>
    </div>
  );
}
