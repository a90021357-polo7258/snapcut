import { AnimatePresence, motion } from "framer-motion";
import {
  FileText,
  Folder,
  FolderOpen,
  Pin,
  Sparkles,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { FavoritesFolderNav } from "@/components/favorites/favorites-folder-nav";
import { FavoritesInspector } from "@/components/favorites/favorites-inspector";
import { FavoritesToolBoard } from "@/components/favorites/favorites-tool-board";
import { useMobile } from "@/hooks/use-mobile";
import { usePageTitle } from "@/hooks/use-page-title";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { isKoreanLocale } from "@/lib/community/community-i18n";
import {
  SNAP_BACKDROP_EXIT,
  SNAP_BACKDROP_TRANSITION,
  SNAP_MODAL_BACKDROP_CLASS,
  SNAP_MODAL_EXIT,
  SNAP_MODAL_SPRING,
} from "@/lib/motion-tokens";
import { usePinnedToolsStore } from "@/stores/pinned-tools-store";
import { SECTIONS, TOOLS, toolSection } from "@snapotter/shared";

export function FavoritesPage() {
  const { locale } = useTranslation();
  const dict = useCommonDict();
  const isKo = isKoreanLocale(locale);
  const fv = dict.subpages?.favorites;
  usePageTitle(isKo ? "나만의 즐겨찾기 스튜디오" : (fv?.pageTitle ?? "My Favorites Studio | SNAP CUT"));
  const isMobile = useMobile();

  const {
    folders,
    toolItems,
    selectedFolderId,
    selectedToolId,
  } = usePinnedToolsStore();

  const [mobileTab, setMobileTab] = useState<"folders" | "board">("board");
  const [showMobileInspector, setShowMobileInspector] = useState(false);

  // Current folder display title
  const currentFolderTitle = useMemo(() => {
    if (!selectedFolderId) return isKo ? "전체 즐겨찾기" : (fv?.allFavorites ?? "All Favorites");
    if (selectedFolderId === "unclassified") return isKo ? "미분류 도구" : (fv?.unclassified ?? "Uncategorized");
    if (selectedFolderId.startsWith("section:")) {
      const secKey = selectedFolderId.replace("section:", "");
      const sec = SECTIONS.find((s) => s.id === secKey);
      const secLabel = isKo ? (sec?.name || secKey) : (dict.workspace?.navSections?.[secKey] || sec?.name || secKey);
      return isKo ? `${secLabel} 도구 모음` : `${secLabel} ${fv?.sectionSuffix ?? "Tools"}`;
    }
    const found = folders.find((f) => f.id === selectedFolderId);
    return found ? found.name : (isKo ? "맞춤 폴더" : (fv?.customFolder ?? "Custom Folder"));
  }, [selectedFolderId, folders, isKo, fv, dict]);

  // Count for header badge
  const displayedCount = useMemo(() => {
    const rawItems = Object.values(toolItems);
    if (!selectedFolderId) return rawItems.length;
    if (selectedFolderId === "unclassified") return rawItems.filter((t) => !t.folderId).length;
    if (selectedFolderId.startsWith("section:")) {
      const sec = selectedFolderId.replace("section:", "");
      return rawItems.filter((item) => {
        const found = TOOLS.find((t) => t.id === item.toolId);
        return found && toolSection(found) === sec;
      }).length;
    }
    return rawItems.filter((t) => t.folderId === selectedFolderId).length;
  }, [selectedFolderId, toolItems]);

  /* ------------------------------------------------------------------ */
  /*  Mobile Layout                                                     */
  /* ------------------------------------------------------------------ */
  if (isMobile) {
    return (
      <AppLayout>
        <h1 className="sr-only">{isKo ? "나만의 즐겨찾기 보관함" : (fv?.vaultTitle ?? "Favorites Vault")}</h1>
        <div className="flex flex-col h-full w-full overflow-hidden select-none bg-[#FAFAFA] dark:bg-[#16171a]">
          {/* Mobile Tabs */}
          <div className="flex border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#1a1b1e]">
            <button
              type="button"
              onClick={() => setMobileTab("board")}
              className={`flex-1 py-2.5 text-xs font-bold text-center transition-colors ${
                mobileTab === "board"
                  ? "text-[#FF4200] border-b-2 border-[#FF4200]"
                  : "text-muted-foreground"
              }`}
            >
              {isKo ? `도구 보드 (${displayedCount})` : (fv?.boardTab || "Board ({count})").replace("{count}", String(displayedCount))}
            </button>
            <button
              type="button"
              onClick={() => setMobileTab("folders")}
              className={`flex-1 py-2.5 text-xs font-bold text-center transition-colors ${
                mobileTab === "folders"
                  ? "text-[#FF4200] border-b-2 border-[#FF4200]"
                  : "text-muted-foreground"
              }`}
            >
              {isKo ? `폴더 관리 (${folders.length})` : (fv?.folderTab || "Folders ({count})").replace("{count}", String(folders.length))}
            </button>
          </div>

          <div className="flex-1 overflow-hidden">
            {mobileTab === "board" ? (
              <div
                className="h-full flex flex-col"
                onClick={() => {
                  if (selectedToolId) setShowMobileInspector(true);
                }}
              >
                <FavoritesToolBoard />
              </div>
            ) : (
              <FavoritesFolderNav />
            )}
          </div>

          {/* Mobile Inspector Bottom Sheet */}
          <AnimatePresence>
            {showMobileInspector && selectedToolId && (
              <div
                role="dialog"
                aria-modal="true"
                className="fixed inset-0 z-50 flex flex-col justify-end"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: SNAP_BACKDROP_TRANSITION }}
                  exit={{ opacity: 0, transition: SNAP_BACKDROP_EXIT }}
                  aria-hidden="true"
                  onClick={() => setShowMobileInspector(false)}
                  className={SNAP_MODAL_BACKDROP_CLASS}
                />
                <motion.div
                  data-lenis-prevent="true"
                  initial={{ y: "100%" }}
                  animate={{ y: 0, transition: SNAP_MODAL_SPRING }}
                  exit={{ y: "100%", transition: SNAP_MODAL_EXIT }}
                  className="relative z-10 bg-white dark:bg-[#1a1b1e] border-t border-slate-200/90 dark:border-white/10 rounded-t-3xl p-5 max-h-[80dvh] overflow-y-auto shadow-2xl"
                >
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-sm font-bold text-foreground">
                      {isKo ? "도구 상세 및 메모" : (fv?.detailMemo ?? "Tool Details & Notes")}
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowMobileInspector(false)}
                      className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                    >
                      <X className="h-4 w-4 text-muted-foreground" />
                    </button>
                  </div>
                  <FavoritesInspector />
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </AppLayout>
    );
  }

  /* ------------------------------------------------------------------ */
  /*  Desktop Layout — 3-Deck Swiss White Bento Workspace                 */
  /* ------------------------------------------------------------------ */
  return (
    <AppLayout>
      <h1 className="sr-only">{isKo ? "나만의 즐겨찾기 폴더 스튜디오" : (fv?.vaultTitle ?? "Favorites Vault")}</h1>
      <div className="flex h-full w-full p-3 sm:p-4 gap-3 sm:gap-4 bg-[#FAFAFA] dark:bg-[#16171a] overflow-hidden select-none">
        {/* CARD 1 (Left): 보관함 & 맞춤 폴더 탐색기 */}
        <div className="w-64 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-xs flex flex-col relative z-20 overflow-hidden">
          {/* CARD 1 Header: EXACT h-15 for 100% baseline alignment */}
          <div className="h-15 flex items-center gap-3 px-4 border-b border-slate-200/70 dark:border-white/10 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-t-2xl">
            <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[#FF4200] shrink-0 shadow-2xs">
              <FolderOpen className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-foreground tracking-tight truncate">
                {isKo ? "즐겨찾기 보관함" : (fv?.vaultTitle ?? "Favorites Vault")}
              </h2>
              <p className="text-[11px] font-medium text-muted-foreground truncate">
                {isKo ? "나만의 맞춤 폴더 정리" : (fv?.vaultSub ?? "Custom Folders")}
              </p>
            </div>
          </div>
          <div className="flex-1 min-h-0 overflow-y-auto">
            <FavoritesFolderNav />
          </div>
        </div>

        {/* CARD 2 (Center): 도구 보드 & 드래그 캔버스 */}
        <div className="flex-1 min-w-[380px] bg-white dark:bg-[#1a1b1e] rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-xs flex flex-col overflow-hidden relative z-10">
          {/* CARD 2 Header: EXACT h-15 for 100% baseline alignment */}
          <div className="h-15 flex items-center justify-between gap-3 px-5 border-b border-slate-200/70 dark:border-white/10 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-t-2xl">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[#FF4200] shrink-0 shadow-2xs">
                <Pin className="h-4 w-4 fill-current" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-bold text-foreground tracking-tight truncate">
                    {currentFolderTitle}
                  </h2>
                  <span className="text-[10px] font-mono font-semibold text-[#FF4200] bg-[#FF4200]/10 border border-[#FF4200]/20 px-2 py-0.5 rounded-full">
                    {displayedCount} items
                  </span>
                </div>
                <p className="text-[11px] font-medium text-muted-foreground truncate">
                  {isKo
                    ? "도구를 드래그하여 순서를 변경하거나 좌측 폴더로 편리하게 분류할 수 있습니다"
                    : fv?.dragHint}
                </p>
              </div>
            </div>
          </div>

          <div className="flex-1 min-h-0 overflow-hidden flex flex-col">
            <FavoritesToolBoard />
          </div>
        </div>

        {/* CARD 3 (Right): 도구 인스펙터 & 메모 카드 */}
        <div className="w-72 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-xs flex flex-col overflow-hidden relative z-10">
          {/* CARD 3 Header: EXACT h-15 for 100% baseline alignment */}
          <div className="h-15 flex items-center gap-3 px-4 border-b border-slate-200/70 dark:border-white/10 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-t-2xl">
            <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[#FF4200] shrink-0 shadow-2xs">
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-foreground tracking-tight truncate">
                {isKo ? "도구 인스펙터" : (fv?.inspectorTitle ?? "Tool Inspector")}
              </h2>
              <p className="text-[11px] font-medium text-muted-foreground truncate">
                {isKo ? "폴더 지정 및 개인 메모" : (fv?.inspectorSub ?? "Folder & Notes")}
              </p>
            </div>
          </div>
          <div className="flex-1 min-h-0 overflow-hidden">
            <FavoritesInspector />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

