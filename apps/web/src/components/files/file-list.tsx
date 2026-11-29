import { Archive, Download, HardDrive, Search, Trash2, Upload, FilePlus, Sparkles } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { isKoreanLocale } from "@/lib/community/community-i18n";
import { format } from "@/lib/format";
import { getVaultFile } from "@/lib/local-vault-db";
import { cn } from "@/lib/utils";
import { useFilesPageStore } from "@/stores/files-page-store";
import { FileListItem } from "./file-list-item";

export function FileList({ filterMimePrefix }: { filterMimePrefix?: string }) {
  const { t, locale } = useTranslation();
  const dict = useCommonDict();
  const isKo = isKoreanLocale(locale);
  const fl = dict.subpages?.files;
  const {
    files: allFiles,
    checkedIds,
    selectedFileId,
    selectFile,
    loading,
    error,
    fetchFiles,
    deleteChecked,
    exportZip,
    toggleCheckAll,
    setSearchQuery,
    uploadFiles,
  } = useFilesPageStore();

  const [inputValue, setInputValue] = useState("");
  const [isDragOver, setIsDragOver] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const files = allFiles;

  useEffect(() => {
    fetchFiles();
  }, [fetchFiles]);

  function handleSearchChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    setInputValue(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setSearchQuery(val);
      fetchFiles();
    }, 300);
  }

  async function handleBulkDownload() {
    for (const id of checkedIds) {
      const record = await getVaultFile(id);
      if (!record) continue;
      const url = URL.createObjectURL(record.blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = record.originalName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  }

  const handleListKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (files.length === 0) return;
      const currentIndex = selectedFileId ? files.findIndex((f) => f.id === selectedFileId) : -1;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        const next = currentIndex < files.length - 1 ? currentIndex + 1 : 0;
        selectFile(files[next].id);
        listRef.current
          ?.querySelector(`[data-file-id="${files[next].id}"]`)
          ?.scrollIntoView({ block: "nearest" });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const prev = currentIndex > 0 ? currentIndex - 1 : files.length - 1;
        selectFile(files[prev].id);
        listRef.current
          ?.querySelector(`[data-file-id="${files[prev].id}"]`)
          ?.scrollIntoView({ block: "nearest" });
      } else if (e.key === "Home") {
        e.preventDefault();
        selectFile(files[0].id);
      } else if (e.key === "End") {
        e.preventDefault();
        selectFile(files[files.length - 1].id);
      }
    },
    [files, selectedFileId, selectFile],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      const droppedFiles = Array.from(e.dataTransfer.files);
      if (droppedFiles.length > 0) {
        uploadFiles(droppedFiles);
      }
    },
    [uploadFiles],
  );

  const handleOpenFilePicker = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.multiple = true;
    input.onchange = (e) => {
      const selectedFiles = Array.from((e.target as HTMLInputElement).files ?? []);
      if (selectedFiles.length > 0) uploadFiles(selectedFiles);
    };
    input.click();
  };

  const allChecked = files.length > 0 && checkedIds.size === files.length;
  const someChecked = checkedIds.size > 0;

  return (
    <div
      className="flex-1 flex flex-col h-full overflow-hidden bg-white dark:bg-[#1a1b1e] select-none"
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragOver(true);
      }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleDrop}
    >
      {/* Search & Actions Bar */}
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-slate-200/70 dark:border-white/10 shrink-0 bg-slate-50/50 dark:bg-slate-900/30">
        {/* Search Input */}
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <input
            type="text"
            placeholder={t.files.searchPlaceholder}
            value={inputValue}
            onChange={handleSearchChange}
            className="w-full ps-8 pe-3 py-1.5 text-xs bg-white dark:bg-[#202227] rounded-xl border border-slate-200/80 dark:border-white/10 focus:outline-none focus:border-[#FF4200] focus:ring-1 focus:ring-[#FF4200] text-foreground placeholder:text-muted-foreground transition-all font-medium"
          />
        </div>

        {/* Bulk Action Buttons */}
        <div className="flex items-center gap-2">
          {files.length > 0 && (
            <label className="flex items-center gap-1.5 px-2 py-1 text-xs text-muted-foreground cursor-pointer hover:text-foreground">
              <input
                type="checkbox"
                checked={allChecked}
                onChange={toggleCheckAll}
                className="h-3.5 w-3.5 accent-[#FF4200] rounded cursor-pointer"
              />
              <span className="text-[11px] font-medium">
                {isKo ? "전체 선택" : (fl?.selectAll ?? "Select All")}
              </span>
            </label>
          )}

          {someChecked ? (
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-mono font-semibold text-[#FF4200] bg-[#FF4200]/10 border border-[#FF4200]/20 px-2 py-0.5 rounded-full">
                {isKo
                  ? `${checkedIds.size}개 선택됨`
                  : (fl?.selectedCount || "{count} selected").replace("{count}", String(checkedIds.size))}
              </span>
              <button
                type="button"
                onClick={handleBulkDownload}
                className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 rounded-lg transition-colors cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{isKo ? "다운로드" : (fl?.download ?? "Download")}</span>
              </button>
              <button
                type="button"
                onClick={() => exportZip(Array.from(checkedIds))}
                className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 rounded-lg transition-colors cursor-pointer border border-slate-200/60 dark:border-slate-700"
                title={isKo ? "선택된 파일 ZIP 백업" : (fl?.zipSelectedTitle ?? "ZIP backup")}
              >
                <Archive className="h-3.5 w-3.5 text-[#FF4200]" />
                <span>ZIP</span>
              </button>
              <button
                type="button"
                onClick={deleteChecked}
                className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>{isKo ? "삭제" : (fl?.delete ?? "Delete")}</span>
              </button>
            </div>
          ) : (
            files.length > 0 && (
              <button
                type="button"
                onClick={() => exportZip()}
                className="flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer border border-slate-200/60 dark:border-slate-700"
                title={isKo ? "전체 보관함 ZIP 백업" : (fl?.zipAllTitle ?? "Full ZIP Backup")}
              >
                <Archive className="h-3.5 w-3.5 text-[#FF4200]" />
                <span>{isKo ? "전체 ZIP 백업" : (fl?.zipAllBtn ?? "Full ZIP Backup")}</span>
              </button>
            )
          )}
        </div>
      </div>

      {/* File list Body */}
      <div
        ref={listRef}
        role="listbox"
        tabIndex={0}
        onKeyDown={handleListKeyDown}
        className="flex-1 overflow-y-auto p-3 space-y-1.5 focus:outline-none bg-[#FCFCFD] dark:bg-[#18191d]"
      >
        {loading && (
          <div className="flex items-center justify-center h-48">
            <div className="h-7 w-7 border-2 border-[#FF4200] border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {!loading && error && (
          <div className="flex items-center justify-center h-48">
            <p className="text-sm font-medium text-red-500">{error}</p>
          </div>
        )}

        {/* High-Contrast Swiss White Bento Empty State */}
        {!loading && !error && files.length === 0 && (
          <div className="h-full flex items-center justify-center p-6">
            <div
              className={cn(
                "flex flex-col items-center text-center p-8 sm:p-10 rounded-3xl border-2 border-dashed max-w-md w-full transition-all duration-200",
                isDragOver
                  ? "border-[#FF4200] bg-orange-50/20 dark:bg-orange-950/20 scale-[1.01]"
                  : "border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-[#1a1b1e]/80",
              )}
            >
              <div className="w-12 h-12 rounded-2xl bg-orange-50 dark:bg-orange-950/40 text-[#FF4200] flex items-center justify-center mb-4 border border-orange-200/60 dark:border-orange-900/40 shadow-2xs">
                <Upload className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-foreground mb-1">
                {isKo ? "보관함에 저장된 파일이 없습니다" : (fl?.emptyTitle ?? "Your local vault is empty")}
              </h3>
              <p className="text-xs text-muted-foreground mb-6 max-w-xs leading-relaxed">
                {isKo
                  ? "파이프라인 또는 도구에서 작업한 미디어 파일이 이곳에 안전하게 브라우저 로컬에 보관됩니다."
                  : fl?.emptyDesc}
              </p>
              <button
                type="button"
                onClick={handleOpenFilePicker}
                className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-black dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer active:scale-[0.98]"
              >
                <FilePlus className="h-4 w-4 text-[#FF4200]" />
                <span>{isKo ? "컴퓨터에서 파일 추가" : (fl?.addFromPc ?? "Add Files")}</span>
              </button>
              <p className="text-[11px] text-muted-foreground mt-4">
                {isKo ? "또는 파일을 이 창에 직접 드래그앤드롭하세요" : fl?.dropHint}
              </p>
            </div>
          </div>
        )}

        {!loading &&
          !error &&
          files.map((file) => (
            <FileListItem
              key={file.id}
              file={file}
              disabled={!!filterMimePrefix && !file.mimeType.startsWith(filterMimePrefix)}
            />
          ))}
      </div>
    </div>
  );
}

