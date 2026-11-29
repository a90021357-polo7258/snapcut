import {
  ExternalLink,
  FileImage,
  GripVertical,
  LayoutGrid,
  List,
  Pin,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { TOOLS, toolSection, SECTIONS } from "@snapotter/shared";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { isKoreanLocale } from "@/lib/community/community-i18n";
import { ICON_MAP } from "@/lib/icon-map";
import { getToolDescription, getToolName } from "@/lib/tool-i18n";
import { cn } from "@/lib/utils";
import { usePinnedToolsStore } from "@/stores/pinned-tools-store";

export function FavoritesToolBoard() {
  const { t, locale } = useTranslation();
  const dict = useCommonDict();
  const isKo = isKoreanLocale(locale);
  const fv = dict.subpages?.favorites;
  const navigate = useNavigate();

  const {
    folders,
    toolItems,
    selectedFolderId,
    selectedToolId,
    setSelectedToolId,
    searchQuery,
    setSearchQuery,
    viewMode,
    setViewMode,
    sortMode,
    setSortMode,
    unpin,
    moveToolToFolder,
  } = usePinnedToolsStore();

  const [draggedToolId, setDraggedToolId] = useState<string | null>(null);

  // Active folder name and metadata
  const currentFolder = useMemo(() => {
    if (!selectedFolderId) return { name: isKo ? "전체 즐겨찾기" : (fv?.allFavorites ?? "All Favorites"), isCustom: false };
    if (selectedFolderId === "unclassified") return { name: isKo ? "미분류 도구" : (fv?.unclassified ?? "Uncategorized"), isCustom: false };
    if (selectedFolderId.startsWith("section:")) {
      const secKey = selectedFolderId.replace("section:", "");
      const sec = SECTIONS.find((s) => s.id === secKey);
      const secLabel = isKo ? (sec?.name || secKey) : (dict.workspace?.navSections?.[secKey] || sec?.name || secKey);
      return { name: isKo ? `${secLabel} 도구 모음` : `${secLabel} ${fv?.sectionSuffix ?? "Tools"}`, isCustom: false };
    }
    const found = folders.find((f) => f.id === selectedFolderId);
    return found ? { name: found.name, isCustom: true, folder: found } : { name: isKo ? "맞춤 폴더" : (fv?.customFolder ?? "Custom Folder"), isCustom: true };
  }, [selectedFolderId, folders, isKo, fv, dict]);

  // Filter and sort tools
  const displayedTools = useMemo(() => {
    const rawItems = Object.values(toolItems);

    // 1. Filter by folder or smart filter
    const filteredByFolder = rawItems.filter((item) => {
      const toolDef = TOOLS.find((t) => t.id === item.toolId);
      if (!toolDef) return false;

      if (selectedFolderId === null) return true; // All
      if (selectedFolderId === "unclassified") return item.folderId === null;
      if (selectedFolderId.startsWith("section:")) {
        const sec = selectedFolderId.replace("section:", "");
        return toolSection(toolDef) === sec;
      }
      return item.folderId === selectedFolderId;
    });

    // 2. Filter by search query
    const filtered = filteredByFolder.filter((item) => {
      const toolDef = TOOLS.find((t) => t.id === item.toolId);
      if (!toolDef) return false;
      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase();
      const name = getToolName(t, toolDef.id, toolDef.name).toLowerCase();
      const desc = getToolDescription(t, toolDef.id, toolDef.description).toLowerCase();
      const note = (item.note || "").toLowerCase();
      return name.includes(q) || desc.includes(q) || note.includes(q) || toolDef.id.toLowerCase().includes(q);
    });

    // 3. Sort
    return [...filtered].sort((a, b) => {
      const toolA = TOOLS.find((t) => t.id === a.toolId);
      const toolB = TOOLS.find((t) => t.id === b.toolId);
      if (!toolA || !toolB) return 0;

      if (sortMode === "name") {
        return getToolName(t, toolA.id, toolA.name).localeCompare(getToolName(t, toolB.id, toolB.name), "ko");
      }
      if (sortMode === "recent") {
        return (b.pinnedAt || 0) - (a.pinnedAt || 0);
      }
      // Custom order
      return (a.order || 0) - (b.order || 0);
    });
  }, [toolItems, selectedFolderId, searchQuery, sortMode, t]);

  const handleLaunchTool = (toolId: string) => {
    navigate(`/?tool=${toolId}`);
  };

  return (
    <div className="w-full h-full flex flex-col overflow-hidden bg-white dark:bg-[#1a1b1e]">
      {/* CARD 2 Sub-header / Filter & Search Bar */}
      <div className="px-5 py-3 border-b border-slate-200/70 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 shrink-0 bg-[#FCFCFD] dark:bg-[#18191d]">
        {/* Search Input */}
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={isKo ? `${currentFolder.name}에서 도구 검색...` : (fv?.searchInFolder || "Search in {name}...").replace("{name}", currentFolder.name)}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-7 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#202227] text-foreground focus:outline-none focus:ring-1 focus:ring-[#FF4200]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* View & Sort Controls */}
        <div className="flex items-center gap-2">
          {/* Sort selector */}
          <div className="flex items-center text-xs text-muted-foreground bg-white dark:bg-[#202227] border border-slate-200/80 dark:border-white/10 rounded-xl px-2 py-1">
            <SlidersHorizontal className="w-3 h-3 mr-1.5 text-slate-400" />
            <select
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as "custom" | "recent" | "name")}
              className="bg-transparent text-foreground text-xs focus:outline-none cursor-pointer"
            >
              <option value="custom">{isKo ? "사용자 순서" : (fv?.sortCustom ?? "Custom")}</option>
              <option value="recent">{isKo ? "최근 추가순" : (fv?.sortRecent ?? "Recent")}</option>
              <option value="name">{isKo ? "이름순" : (fv?.sortName ?? "Name")}</option>
            </select>
          </div>

          {/* Grid vs List view switcher */}
          <div className="flex items-center p-0.5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-100 dark:bg-[#202227]">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={cn(
                "p-1.5 rounded-lg transition-colors cursor-pointer",
                viewMode === "grid"
                  ? "bg-white dark:bg-[#2a2c33] text-foreground shadow-2xs font-bold"
                  : "text-muted-foreground hover:text-foreground"
              )}
              title={isKo ? "그리드 보기" : (fv?.viewGrid ?? "Grid")}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("compact")}
              className={cn(
                "p-1.5 rounded-lg transition-colors cursor-pointer",
                viewMode === "compact"
                  ? "bg-white dark:bg-[#2a2c33] text-foreground shadow-2xs font-bold"
                  : "text-muted-foreground hover:text-foreground"
              )}
              title={isKo ? "컴팩트 목록 보기" : (fv?.viewList ?? "List")}
            >
              <List className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Tool Content Area */}
      <div className="flex-1 min-h-0 overflow-y-auto p-5 select-none">
        {displayedTools.length === 0 ? (
          /* Empty State */
          <div className="h-full min-h-[300px] flex flex-col items-center justify-center p-8 text-center rounded-2xl border-2 border-dashed border-slate-200 dark:border-white/10 bg-[#FAFAFA]/60 dark:bg-[#16171a]/40">
            <div className="w-12 h-12 rounded-2xl bg-orange-50 dark:bg-orange-950/30 border border-orange-200/60 dark:border-orange-800/40 text-[#FF4200] flex items-center justify-center mb-3 shadow-2xs">
              <Pin className="w-6 h-6 fill-current" />
            </div>
            <h3 className="text-base font-bold text-foreground mb-1">
              {searchQuery
                ? isKo
                  ? "검색 결과가 없습니다"
                  : (fv?.emptySearch ?? "No matching tools")
                : isKo
                ? "보관된 즐겨찾기 도구가 없습니다"
                : (fv?.emptyFav ?? "No favorite tools yet")}
            </h3>
            <p className="text-xs text-muted-foreground max-w-sm mb-4">
              {searchQuery
                ? isKo
                  ? `'${searchQuery}'에 일치하는 도구를 찾을 수 없습니다.`
                  : (fv?.emptySearchDesc || "No tools matched '{query}'.").replace("{query}", searchQuery)
                : isKo
                ? "전체 도구 인덱스 화면에서 자주 쓰는 기능의 핀(📌)을 클릭하면 나만의 폴더에 모아둘 수 있습니다."
                : fv?.emptyFavDesc}
            </p>
            {!searchQuery && (
              <button
                type="button"
                onClick={() => navigate("/")}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-[#FF4200] text-white hover:bg-[#e03a00] transition-colors shadow-2xs cursor-pointer"
              >
                <span>{isKo ? "전체 도구 인덱스 둘러보기" : (fv?.browseAllBtn ?? "Browse All Tools")}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        ) : viewMode === "grid" ? (
          /* Grid View */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            <AnimatePresence mode="popLayout">
              {displayedTools.map((item) => {
                const tool = TOOLS.find((t) => t.id === item.toolId);
                if (!tool) return null;

                const IconComponent =
                  (ICON_MAP[tool.icon] as React.ComponentType<{ className?: string }>) ?? FileImage;
                const isSelected = selectedToolId === tool.id;
                const toolName = getToolName(t, tool.id, tool.name);
                const toolDesc = getToolDescription(t, tool.id, tool.description);
                const sec = toolSection(tool);
                const secDef = SECTIONS.find((s) => s.id === sec);

                return (
                  <motion.div
                    key={tool.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div
                      draggable
                      onDragStart={(e) => {
                        setDraggedToolId(tool.id);
                        e.dataTransfer.setData("text/plain", tool.id);
                      }}
                      onDragEnd={() => setDraggedToolId(null)}
                      onClick={() => setSelectedToolId(tool.id)}
                      onDoubleClick={() => handleLaunchTool(tool.id)}
                      className={cn(
                        "group relative p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between bg-white dark:bg-[#1a1b1e]",
                        isSelected
                          ? "border-[#FF4200]/40 dark:border-[#FF4200]/40 shadow-[0_2px_12px_rgba(255,66,0,0.12)] ring-1 ring-[#FF4200]/25"
                          : "border-slate-200/80 dark:border-white/10 hover:border-[#FF4200]/40 dark:hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/25 hover:shadow-[0_2px_12px_rgba(255,66,0,0.08)] shadow-2xs active:border-[#FF4200]/50",
                        draggedToolId === tool.id && "opacity-50"
                      )}
                    >
                      <div>
                        {/* Card Top Row: Grip Handle + Icon + Pin Toggle */}
                        <div className="flex items-start justify-between gap-2 mb-2.5">
                          <div className="flex items-center gap-2">
                            <div className="cursor-grab text-slate-300 group-hover:text-slate-500">
                              <GripVertical className="w-3.5 h-3.5" />
                            </div>
                            <div
                              className={cn(
                                "w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-200 shadow-2xs",
                                isSelected
                                  ? "bg-orange-50 dark:bg-orange-950/40 text-[#FF4200] border border-orange-200/80 dark:border-orange-800/50"
                                  : "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 group-hover:bg-orange-50 group-hover:text-[#FF4200] group-hover:border group-hover:border-orange-200/60"
                              )}
                            >
                              <IconComponent className="w-4 h-4" />
                            </div>
                          </div>

                          <div className="flex items-center gap-1">
                            <span
                              className={cn(
                                "text-[9.5px] px-2 py-0.5 rounded font-mono font-bold border transition-colors",
                                isSelected
                                  ? "bg-orange-50 dark:bg-orange-950/30 text-[#FF4200] border-orange-200 dark:border-orange-800/40 shadow-2xs"
                                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200/60 dark:border-slate-700 group-hover:bg-orange-50 group-hover:text-[#FF4200] group-hover:border-orange-200"
                              )}
                            >
                              {secDef?.name || sec}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                unpin(tool.id);
                              }}
                              className="p-1 rounded-md text-slate-900 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
                              title={isKo ? "즐겨찾기 해제" : (fv?.unpinTitle ?? "Unpin")}
                            >
                              <Pin className="w-3.5 h-3.5 fill-current" />
                            </button>
                          </div>
                        </div>

                        {/* Tool Title & Description */}
                        <h4 className="text-xs font-bold text-foreground group-hover:text-[#FF4200] transition-colors truncate">
                          {toolName}
                        </h4>
                        <p className="text-[11px] text-muted-foreground line-clamp-2 mt-1 leading-relaxed">
                          {toolDesc}
                        </p>

                        {/* Personal Note preview if exists */}
                        {item.note && (
                          <div className="mt-2 px-2 py-1 rounded-lg bg-amber-50/80 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-800/40 text-amber-900 dark:text-amber-300 text-[10px] truncate">
                            📝 {item.note}
                          </div>
                        )}
                      </div>

                      {/* Card Footer: Launch Button */}
                      <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-white/5 flex items-center justify-between">
                        <span className="text-[10px] text-slate-400 font-mono">
                          ID: {tool.id}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleLaunchTool(tool.id);
                          }}
                          className={cn(
                            "inline-flex items-center gap-1 px-2.5 py-1 text-[10.5px] font-bold rounded-lg transition-all duration-200 cursor-pointer shadow-2xs",
                            isSelected
                              ? "bg-[#FF4200] text-white hover:bg-[#e03a00] shadow-[0_2px_8px_rgba(255,66,0,0.25)]"
                              : "bg-slate-900 dark:bg-slate-800 text-white group-hover:bg-[#FF4200] group-hover:shadow-[0_2px_8px_rgba(255,66,0,0.2)]"
                          )}
                        >
                          <span>{isKo ? "실행" : (fv?.runBtn ?? "Run")}</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        ) : (
          /* Compact List View */
          <div className="space-y-1.5">
            <AnimatePresence mode="popLayout">
              {displayedTools.map((item) => {
                const tool = TOOLS.find((t) => t.id === item.toolId);
                if (!tool) return null;

                const IconComponent =
                  (ICON_MAP[tool.icon] as React.ComponentType<{ className?: string }>) ?? FileImage;
                const isSelected = selectedToolId === tool.id;
                const toolName = getToolName(t, tool.id, tool.name);
                const toolDesc = getToolDescription(t, tool.id, tool.description);
                const sec = toolSection(tool);
                const secDef = SECTIONS.find((s) => s.id === sec);

                return (
                  <motion.div
                    key={tool.id}
                    layout
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                  >
                    <div
                      draggable
                      onDragStart={(e) => {
                        setDraggedToolId(tool.id);
                        e.dataTransfer.setData("text/plain", tool.id);
                      }}
                      onDragEnd={() => setDraggedToolId(null)}
                      onClick={() => setSelectedToolId(tool.id)}
                      className={cn(
                        "group flex items-center justify-between p-2.5 rounded-xl border transition-all duration-200 cursor-pointer bg-white dark:bg-[#1a1b1e]",
                        isSelected
                          ? "border-[#FF4200]/40 dark:border-[#FF4200]/40 shadow-[0_2px_12px_rgba(255,66,0,0.12)] ring-1 ring-[#FF4200]/25"
                          : "border-slate-200/80 dark:border-white/10 hover:border-[#FF4200]/40 dark:hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/25 hover:shadow-[0_2px_12px_rgba(255,66,0,0.08)] shadow-2xs active:border-[#FF4200]/50"
                      )}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="cursor-grab text-slate-300 group-hover:text-slate-500">
                          <GripVertical className="w-3.5 h-3.5" />
                        </div>
                        <div
                          className={cn(
                            "w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-all duration-200 shadow-2xs",
                            isSelected
                              ? "bg-orange-50 dark:bg-orange-950/40 text-[#FF4200] border border-orange-200/80 dark:border-orange-800/50"
                              : "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 group-hover:bg-orange-50 group-hover:text-[#FF4200] group-hover:border group-hover:border-orange-200/60"
                          )}
                        >
                          <IconComponent className="w-3.5 h-3.5" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-foreground group-hover:text-[#FF4200] transition-colors truncate">
                              {toolName}
                            </span>
                            <span
                              className={cn(
                                "text-[9px] px-1.5 py-0.2 rounded font-mono font-bold border transition-colors",
                                isSelected
                                  ? "bg-orange-50 dark:bg-orange-950/30 text-[#FF4200] border-orange-200 dark:border-orange-800/40 shadow-2xs"
                                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200/60 dark:border-slate-700 group-hover:bg-orange-50 group-hover:text-[#FF4200] group-hover:border-orange-200"
                              )}
                            >
                              {secDef?.name || sec}
                            </span>
                          </div>
                          <p className="text-[10.5px] text-muted-foreground truncate">
                            {item.note ? `📝 ${item.note}` : toolDesc}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            unpin(tool.id);
                          }}
                          className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50"
                          title={isKo ? "즐겨찾기 해제" : (fv?.unpinTitle ?? "Unpin")}
                        >
                          <Pin className="w-3.5 h-3.5 fill-current" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleLaunchTool(tool.id);
                          }}
                          className={cn(
                            "inline-flex items-center gap-1 px-2.5 py-1 text-[10.5px] font-bold rounded-lg transition-all duration-200 cursor-pointer shadow-2xs",
                            isSelected
                              ? "bg-[#FF4200] text-white hover:bg-[#e03a00] shadow-[0_2px_8px_rgba(255,66,0,0.25)]"
                              : "bg-slate-900 dark:bg-slate-800 text-white group-hover:bg-[#FF4200] group-hover:shadow-[0_2px_8px_rgba(255,66,0,0.2)]"
                          )}
                        >
                          <span>{isKo ? "실행" : (fv?.runBtn ?? "Run")}</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}

