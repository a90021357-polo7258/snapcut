import { AnimatePresence, motion } from "framer-motion";
import { FileText, FolderOpen, HardDrive, X } from "lucide-react";
import { useState } from "react";
import { useLocation } from "react-router-dom";
import { FileDetails } from "@/components/files/file-details";
import { FileList } from "@/components/files/file-list";
import { FileUploadArea } from "@/components/files/file-upload-area";
import { FilesNav } from "@/components/files/files-nav";
import { AppLayout } from "@/components/layout/app-layout";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { isKoreanLocale } from "@/lib/community/community-i18n";
import { useMobile } from "@/hooks/use-mobile";
import { usePageTitle } from "@/hooks/use-page-title";
import {
  SNAP_BACKDROP_EXIT,
  SNAP_BACKDROP_TRANSITION,
  SNAP_MODAL_BACKDROP_CLASS,
  SNAP_MODAL_EXIT,
  SNAP_MODAL_SPRING,
} from "@/lib/motion-tokens";
import { useFilesPageStore } from "@/stores/files-page-store";

const MODALITY_MIME_PREFIX: Record<string, string> = {
  image: "image/",
  video: "video/",
  audio: "audio/",
};

export function FilesPage() {
  const { t, locale } = useTranslation();
  const dict = useCommonDict();
  const isKo = isKoreanLocale(locale);
  const fl = dict.subpages?.files;
  usePageTitle(t.sidebar.files);
  const { activeTab, setActiveTab, selectedFileId, files } = useFilesPageStore();
  const isMobile = useMobile();
  const [showDetails, setShowDetails] = useState(false);
  const location = useLocation();
  const filterModality = (location.state as { filterModality?: string } | null)?.filterModality;
  const filterMimePrefix = filterModality ? MODALITY_MIME_PREFIX[filterModality] : undefined;

  if (isMobile) {
    return (
      <AppLayout>
        <h1 className="sr-only">{t.files.myFiles}</h1>
        <div className="flex flex-col h-full w-full overflow-hidden">
          {/* Mobile tabs */}
          <div className="flex border-b border-border">
            <button
              type="button"
              onClick={() => setActiveTab("recent")}
              className={`flex-1 py-2.5 text-sm font-medium text-center transition-colors ${
                activeTab === "recent"
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground"
              }`}
            >
              {t.files.recentTab}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("upload")}
              className={`flex-1 py-2.5 text-sm font-medium text-center transition-colors ${
                activeTab === "upload"
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground"
              }`}
            >
              {t.files.uploadTab}
            </button>
          </div>

          {activeTab === "recent" ? (
            <div
              role="listbox"
              tabIndex={0}
              className="flex-1 overflow-hidden"
              onClick={() => {
                if (selectedFileId) setShowDetails(true);
              }}
              onKeyDown={(e) => {
                if ((e.key === "Enter" || e.key === " ") && selectedFileId) setShowDetails(true);
              }}
            >
              <FileList filterMimePrefix={filterMimePrefix} />
            </div>
          ) : (
            <FileUploadArea />
          )}

          {/* Mobile detail bottom sheet */}
          <AnimatePresence>
            {showDetails && selectedFileId && (
              <div
                role="dialog"
                aria-modal="true"
                aria-label={t.a11y.fileDetails}
                className="fixed inset-0 z-50 flex flex-col justify-end"
                onKeyDown={(e) => {
                  if (e.key === "Escape") setShowDetails(false);
                }}
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: SNAP_BACKDROP_TRANSITION }}
                  exit={{ opacity: 0, transition: SNAP_BACKDROP_EXIT }}
                  aria-hidden="true"
                  onClick={() => setShowDetails(false)}
                  className={SNAP_MODAL_BACKDROP_CLASS}
                />
                <motion.div
                  data-lenis-prevent="true"
                  initial={{ y: "100%" }}
                  animate={{ y: 0, transition: SNAP_MODAL_SPRING }}
                  exit={{ y: "100%", transition: SNAP_MODAL_EXIT }}
                  className="relative z-10 bg-white dark:bg-[#1a1b1e] border-t border-slate-200/90 dark:border-white/10 rounded-t-3xl p-5 max-h-[75dvh] overflow-y-auto shadow-2xl"
                >
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-sm font-bold text-foreground">{t.files.fileDetailsHeading}</span>
                    <button
                      type="button"
                      onClick={() => setShowDetails(false)}
                      className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                    >
                      <X className="h-4 w-4 text-muted-foreground" />
                    </button>
                  </div>
                  <FileDetails mobile />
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
      <h1 className="sr-only">{t.files.myFiles}</h1>
      <div className="flex h-full w-full p-3 sm:p-4 gap-3 sm:gap-4 bg-[#FAFAFA] dark:bg-[#16171a] overflow-hidden select-none">
        {/* CARD 1 (Left): 보관함 탐색기 & 모달리티 필터 카드 */}
        <div className="w-64 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-xs flex flex-col relative z-20 overflow-hidden">
          {/* CARD 1 Header: EXACT h-15 for 100% baseline alignment */}
          <div className="h-15 flex items-center gap-3 px-4 border-b border-slate-200/70 dark:border-white/10 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-t-2xl">
            <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[#FF4200] shrink-0 shadow-2xs">
              <HardDrive className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-foreground tracking-tight truncate">
                {isKo ? "브라우저 보관함" : (fl?.vaultTitle ?? "Browser Vault")}
              </h2>
              <p className="text-[11px] font-medium text-muted-foreground truncate">
                {isKo ? "브라우저 보관함 (IndexedDB)" : (fl?.vaultSub ?? "Browser Vault (IndexedDB)")}
              </p>
            </div>
          </div>
          <div className="flex-1 min-h-0 overflow-y-auto">
            <FilesNav />
          </div>
        </div>

        {/* CARD 2 (Center): 파일 목록 & 드롭존 카드 */}
        <div className="flex-1 min-w-[380px] bg-white dark:bg-[#1a1b1e] rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-xs flex flex-col overflow-hidden relative z-10">
          {/* CARD 2 Header: EXACT h-15 for 100% baseline alignment */}
          <div className="h-15 flex items-center justify-between gap-3 px-5 border-b border-slate-200/70 dark:border-white/10 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-t-2xl">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[#FF4200] shrink-0 shadow-2xs">
                <FolderOpen className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-bold text-foreground tracking-tight truncate">
                    {isKo ? "보관된 미디어 자산" : (fl?.assetsTitle ?? "Stored Media Assets")}
                  </h2>
                  <span className="text-[10px] font-mono font-semibold text-[#FF4200] bg-[#FF4200]/10 border border-[#FF4200]/20 px-2 py-0.5 rounded-full">
                    {activeTab === "recent"
                      ? isKo
                        ? `${files.length} items`
                        : (fl?.itemsUnit || "{count} items").replace("{count}", String(files.length))
                      : isKo
                      ? "업로드 대기"
                      : (fl?.uploadWaiting ?? "Ready")}
                  </span>
                </div>
                <p className="text-[11px] font-medium text-muted-foreground truncate">
                  {activeTab === "recent"
                    ? isKo
                      ? "모든 파일은 브라우저 IndexedDB에 안전하게 암호화 보관됩니다"
                      : fl?.assetsSubRecent
                    : isKo
                    ? "드래그 앤 드롭으로 새로운 파일 보관"
                    : fl?.assetsSubUpload}
                </p>
              </div>
            </div>
          </div>

          <div className="flex-1 min-h-0 overflow-hidden flex flex-col">
            {activeTab === "recent" ? (
              <FileList filterMimePrefix={filterMimePrefix} />
            ) : (
              <FileUploadArea />
            )}
          </div>
        </div>

        {/* CARD 3 (Right): 파일 인스펙터 카드 */}
        <div className="w-72 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-xs flex flex-col overflow-hidden relative z-10">
          {/* CARD 3 Header: EXACT h-15 for 100% baseline alignment */}
          <div className="h-15 flex items-center gap-3 px-4 border-b border-slate-200/70 dark:border-white/10 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-t-2xl">
            <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[#FF4200] shrink-0 shadow-2xs">
              <FileText className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-foreground tracking-tight truncate">
                {isKo ? "파일 인스펙터" : (fl?.inspectorTitle ?? "File Inspector")}
              </h2>
              <p className="text-[11px] font-medium text-muted-foreground truncate">
                {isKo ? "메타데이터 및 미디어 프리뷰" : (fl?.inspectorSub ?? "Metadata & Preview")}
              </p>
            </div>
          </div>
          <div className="flex-1 min-h-0 overflow-hidden">
            <FileDetails />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
