import { AlertCircle, ArrowRight, ClipboardPaste, FileImage, FileUp, FolderOpen, Globe, Link2, Sparkles, Upload, Zap } from "lucide-react";
import { type DragEvent, useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { useUrlImport } from "@/hooks/use-url-import";
import { cn } from "@/lib/utils";
import { UrlImportModal } from "./url-import-modal";

const IMAGE_EXTENSIONS = new Set([
  "jpg",
  "jpeg",
  "png",
  "gif",
  "webp",
  "svg",
  "bmp",
  "avif",
  "tiff",
  "tif",
  "ico",
  "heic",
  "heif",
  "hif",
  "jxl",
  "apng",
  "dng",
  "cr2",
  "cr3",
  "nef",
  "nrw",
  "arw",
  "orf",
  "rw2",
  "raf",
  "pef",
  "3fr",
  "iiq",
  "srw",
  "x3f",
  "rwl",
  "gpr",
  "fff",
  "mrw",
  "mef",
  "kdc",
  "dcr",
  "erf",
  "ptx",
  "tga",
  "psd",
  "exr",
  "hdr",
  "svgz",
  "jp2",
  "j2k",
  "j2c",
  "jpc",
  "jpf",
  "jpx",
  "qoi",
  "eps",
  "epsf",
  "dds",
  "cur",
  "dpx",
  "cin",
  "fits",
  "fit",
  "fts",
  "pbm",
  "pgm",
  "ppm",
  "pnm",
  "pam",
  "pfm",
]);

export function isImageFile(file: File): boolean {
  if (file.type.startsWith("image/")) return true;
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  return IMAGE_EXTENSIONS.has(ext);
}

export type UploadTab = "file" | "paste" | "url" | "library";

interface DropzoneProps {
  onFiles?: (files: File[]) => void;
  onUrlImport?: (file: File) => void;
  accept?: string;
  multiple?: boolean;
  /** Files that have already been dropped (for showing count & list). */
  currentFiles?: File[];
  /** Use a smaller layout that fits constrained containers like the pipeline preview. */
  compact?: boolean;
  /** Override the default isImageFile check for drag/drop and paste. */
  fileFilter?: (file: File) => boolean;
  /** Override the format hint text (e.g. "SVG files only"). */
  acceptDescription?: string;
  /** Optional tool context for library import routing */
  toolId?: string;
  toolModality?: string;
  /** Optional handler to trigger library modal within page */
  onLibraryClick?: () => void;
}

// Browsers may not map certain formats (HEIC, JXL, RAW, etc.) to image/* in file pickers.
// Append explicit extensions so they are selectable.
function expandAccept(accept?: string): string | undefined {
  if (!accept?.includes("image/*")) return accept;
  return `${accept},.avif,.heic,.heif,.hif,.jxl,.ico,.dng,.cr2,.cr3,.nef,.nrw,.arw,.orf,.rw2,.raf,.pef,.3fr,.iiq,.srw,.x3f,.rwl,.gpr,.fff,.mrw,.mef,.kdc,.dcr,.erf,.ptx,.tga,.psd,.exr,.hdr,.svgz,.jp2,.j2k,.j2c,.jpc,.jpf,.jpx,.qoi,.eps,.epsf,.dds,.cur,.apng,.dpx,.cin,.fits,.fit,.fts,.ppm,.pgm,.pbm,.pnm,.pam,.pfm`;
}

export function Dropzone({
  onFiles,
  onUrlImport,
  accept,
  multiple = true,
  currentFiles = [],
  compact = false,
  fileFilter,
  acceptDescription,
  toolId,
  toolModality,
  onLibraryClick,
}: DropzoneProps) {
  const { t } = useTranslation();
  const dict = useCommonDict();
  const ws = dict.workspace;
  // When no explicit filter is given, accept any file: the file picker still
  // restricts via `accept`, and the server validates per modality. Image tools
  // pass an explicit fileFilter, so they are unaffected.
  const checkFile = fileFilter ?? (() => true);
  const resolvedAccept = expandAccept(accept);
  const [activeTab, setActiveTab] = useState<UploadTab>("file");
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [urlInput, setUrlInput] = useState("");
  const [urlLoading, setUrlLoading] = useState(false);
  const [urlError, setUrlError] = useState<string | null>(null);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const urlInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  const { importSingleUrl } = useUrlImport();

  const handleUrlSubmit = useCallback(async () => {
    const url = urlInput.trim();
    if (!url) return;
    setUrlLoading(true);
    setUrlError(null);
    const file = await importSingleUrl(url);
    if (file) {
      if (!checkFile(file)) {
        setUrlError(acceptDescription ?? t.dropzone.unsupportedFileType);
      } else {
        setUrlInput("");
        onUrlImport?.(file);
      }
    } else {
      setUrlError(t.dropzone.urlFetchFailed);
    }
    setUrlLoading(false);
  }, [urlInput, importSingleUrl, onUrlImport, checkFile, acceptDescription, t]);

  const handleDrag = useCallback((e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setIsDragging(true);
    else if (e.type === "dragleave") setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);
      setError(null);
      const droppedFiles = Array.from(e.dataTransfer.files);
      const validFiles = droppedFiles.filter(checkFile);
      if (validFiles.length > 0) {
        onFiles?.(validFiles);
      } else if (droppedFiles.length > 0) {
        setError(acceptDescription || `This tool accepts ${accept || "the supported file types"}`);
      }
    },
    [onFiles, checkFile, acceptDescription, accept],
  );

  const handleClick = useCallback(() => {
    setError(null);
    const input = document.createElement("input");
    input.type = "file";
    input.multiple = multiple;
    if (resolvedAccept) input.accept = resolvedAccept;
    input.onchange = (e) => {
      const picked = Array.from((e.target as HTMLInputElement).files || []);
      const validFiles = picked.filter(checkFile);
      if (validFiles.length > 0) {
        onFiles?.(validFiles);
      } else if (picked.length > 0) {
        setError(acceptDescription || `This tool accepts ${accept || "the supported file types"}`);
      }
    };
    input.click();
  }, [multiple, resolvedAccept, checkFile, onFiles, acceptDescription, accept]);

  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const clip = e.clipboardData;
      if (!clip) return;

      const files: File[] = [];

      if (clip.files.length > 0) {
        for (const file of clip.files) {
          if (checkFile(file)) files.push(file);
        }
      } else if (clip.items) {
        for (const item of clip.items) {
          if (item.kind === "file") {
            const file = item.getAsFile();
            if (file && checkFile(file)) files.push(file);
          }
        }
      }

      if (files.length > 0) {
        e.preventDefault();
        onFiles?.(files);
      }
    };
    document.addEventListener("paste", handlePaste);
    return () => document.removeEventListener("paste", handlePaste);
  }, [onFiles, checkFile]);

  const hasMultipleFiles = currentFiles.length > 1;

  return (
    <div className="flex flex-col items-center w-full max-w-2xl mx-auto">
      {/* 🌟 4대 업로드 방식 상단 세그먼트 탭 (Swiss Minimalist Glass Segment) */}
      {!compact && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 rounded-2xl bg-slate-100/90 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200/70 dark:border-slate-700/80 mb-6 w-full shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)]">
          <button
            type="button"
            onMouseEnter={() => setActiveTab("file")}
            onClick={(e) => {
              e.stopPropagation();
              setActiveTab("file");
            }}
            className={cn(
              "flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer select-none",
              activeTab === "file"
                ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-[0_2px_8px_rgba(15,23,42,0.08)] border border-slate-200/70 dark:border-slate-700"
                : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-700/50",
            )}
          >
            <Upload className={cn("w-3.5 h-3.5 transition-colors", activeTab === "file" ? "text-[#FF4200]" : "text-slate-400")} />
            <span>{ws?.tabFile || "1. 내 컴퓨터"}</span>
          </button>

          <button
            type="button"
            onMouseEnter={() => setActiveTab("paste")}
            onClick={(e) => {
              e.stopPropagation();
              setActiveTab("paste");
            }}
            className={cn(
              "flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer select-none",
              activeTab === "paste"
                ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-[0_2px_8px_rgba(15,23,42,0.08)] border border-slate-200/70 dark:border-slate-700"
                : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-700/50",
            )}
          >
            <ClipboardPaste className={cn("w-3.5 h-3.5 transition-colors", activeTab === "paste" ? "text-[#FF4200]" : "text-slate-400")} />
            <span>{ws?.tabPaste || "2. 클립보드"}</span>
          </button>

          <button
            type="button"
            onMouseEnter={() => setActiveTab("url")}
            onClick={(e) => {
              e.stopPropagation();
              setActiveTab("url");
            }}
            className={cn(
              "flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer select-none",
              activeTab === "url"
                ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-[0_2px_8px_rgba(15,23,42,0.08)] border border-slate-200/70 dark:border-slate-700"
                : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-700/50",
            )}
          >
            <Link2 className={cn("w-3.5 h-3.5 transition-colors", activeTab === "url" ? "text-[#FF4200]" : "text-slate-400")} />
            <span>{ws?.tabUrl || "3. 웹 URL"}</span>
          </button>

          <button
            type="button"
            onMouseEnter={() => setActiveTab("library")}
            onClick={(e) => {
              e.stopPropagation();
              setActiveTab("library");
            }}
            className={cn(
              "flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer select-none",
              activeTab === "library"
                ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-[0_2px_8px_rgba(15,23,42,0.08)] border border-slate-200/70 dark:border-slate-700"
                : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-700/50",
            )}
          >
            <FolderOpen className={cn("w-3.5 h-3.5 transition-colors", activeTab === "library" ? "text-[#FF4200]" : "text-slate-400")} />
            <span>{ws?.tabLibrary || "4. 내 보관함"}</span>
          </button>
        </div>
      )}

      {/* 메인 드롭존 컨테이너 (어느 탭이든 드래그 앤 드롭 & Ctrl+V 상시 감지) */}
      <section
        aria-label={t.a11y.fileDropZone}
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        className={cn(
          "group relative flex flex-col items-center justify-center rounded-[24px] border-2 border-dashed transition-all duration-200 w-full overflow-hidden",
          compact ? "min-h-0 h-full p-4" : "h-[350px] min-h-[350px] max-h-[350px] p-6 sm:p-8",
          isDragging
            ? "border-[#FF4200] bg-orange-500/10 scale-[1.008] shadow-[inset_0_0_24px_rgba(255,66,0,0.08)]"
            : "border-slate-300/80 dark:border-slate-700/80 bg-slate-50/50 dark:bg-slate-900/30 hover:border-[#FF4200]/50 hover:bg-orange-50/20 dark:hover:bg-slate-800/40 hover:shadow-xs",
        )}
      >
        {/* Kajabi Spec 2: AnimatePresence Dynamic Matrix Tab Switch Motion (initial={false} for zero-collision) */}
        <AnimatePresence mode="wait" initial={false}>
          {activeTab === "file" && (
            <motion.div
              key="file"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full flex flex-col items-center justify-center text-center gap-3.5 py-1"
            >
              {/* Soft Glass Icon Badge */}
              <div
                className={cn(
                  "w-16 h-16 rounded-2xl bg-white dark:bg-slate-800 shadow-[0_4px_14px_rgba(15,23,42,0.06)] border border-slate-200/80 dark:border-slate-700 flex items-center justify-center transition-all duration-300 group-hover:border-orange-200 dark:group-hover:border-orange-900/40 group-hover:shadow-[0_8px_24px_rgba(255,66,0,0.12)] shrink-0",
                  isDragging && "scale-110 border-[#FF4200] shadow-[0_8px_24px_rgba(255,66,0,0.18)]"
                )}
              >
                <FileUp
                  className={cn(
                    "transition-all duration-300",
                    compact ? "h-7 w-7" : "h-8 w-8",
                    isDragging ? "text-[#FF4200]" : "text-slate-700 dark:text-slate-200 group-hover:text-[#FF4200]",
                  )}
                  strokeWidth={1.8}
                />
              </div>

              <div className="flex flex-col items-center gap-1">
                <p className={cn("font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight", compact ? "text-sm" : "text-base sm:text-lg")}>
                  {t.dropzone.dropPrompt}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-normal leading-tight">
                  {ws?.dropHelper || "마우스로 파일을 끌어다 놓거나 아래 버튼을 누르세요"}
                </p>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleClick();
                }}
                className="flex items-center gap-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 transition-all duration-200 text-xs sm:text-sm font-bold px-8 py-3.5 shadow-[0_4px_14px_rgba(15,23,42,0.18)] hover:shadow-[0_6px_22px_rgba(15,23,42,0.26)] active:scale-[0.99] cursor-pointer select-none border border-white/10 dark:border-black/10 shrink-0"
              >
                <Upload className="h-4 w-4" />
                <span>{ws?.uploadBtn || "컴퓨터에서 파일 업로드"}</span>
              </button>

              <p className="text-[11.5px] text-slate-400 dark:text-slate-500 font-mono tracking-wide">
                {acceptDescription ?? t.dropzone.defaultFormats}
              </p>
            </motion.div>
          )}

          {activeTab === "paste" && (
            <motion.div
              key="paste"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full flex flex-col items-center justify-center text-center gap-3.5 py-1"
            >
              {/* Soft Glass Icon Badge */}
              <div
                className="w-16 h-16 rounded-2xl bg-white dark:bg-slate-800 shadow-[0_4px_14px_rgba(15,23,42,0.06)] border border-slate-200/80 dark:border-slate-700 flex items-center justify-center transition-all duration-300 group-hover:border-orange-200 dark:group-hover:border-orange-900/40 group-hover:shadow-[0_8px_24px_rgba(255,66,0,0.12)] shrink-0"
              >
                <ClipboardPaste className="h-8 w-8 text-slate-700 dark:text-slate-200 group-hover:text-[#FF4200] transition-colors duration-300" strokeWidth={1.8} />
              </div>

              <div className="flex flex-col items-center gap-1">
                <p className="font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight text-base sm:text-lg">
                  {ws?.pasteTitle || "클립보드 이미지 즉시 붙여넣기"}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-normal leading-tight">
                  {ws?.pasteDescPrefix || "화면 캡처 후 키보드로"}{" "}
                  <kbd className="px-1.5 py-0.5 rounded bg-slate-200/80 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold font-mono text-[10.5px]">Ctrl + V</kbd>
                  {ws?.pasteDescSuffix || "를 누르시면 즉시 인식됩니다"}
                </p>
              </div>

              <button
                type="button"
                onClick={async (e) => {
                  e.stopPropagation();
                  try {
                    const clip = await navigator.clipboard.read();
                    for (const item of clip) {
                      for (const type of item.types) {
                        if (type.startsWith("image/")) {
                          const blob = await item.getType(type);
                          const file = new File([blob], "clipboard-image.png", { type });
                          if (checkFile(file)) {
                            onFiles?.([file]);
                            return;
                          }
                        }
                      }
                    }
                  } catch {
                    // 브라우저 클립보드 권한 요청 제한 시 안내
                  }
                }}
                className="flex items-center gap-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 transition-all duration-200 text-xs sm:text-sm font-bold px-8 py-3.5 shadow-[0_4px_14px_rgba(15,23,42,0.18)] hover:shadow-[0_6px_22px_rgba(15,23,42,0.26)] active:scale-[0.99] cursor-pointer select-none border border-white/10 dark:border-black/10 shrink-0"
              >
                <ClipboardPaste className="h-4 w-4" />
                <span>{ws?.pasteBtn || "클립보드에서 이미지 읽기"}</span>
              </button>

              <p className="text-[11.5px] text-slate-400 dark:text-slate-500 font-mono tracking-wide flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF4200] animate-pulse" />
                {ws?.pasteHint || "지금 Ctrl + V를 누르시면 파일 저장 없이 즉시 처리됩니다"}
              </p>
            </motion.div>
          )}

          {activeTab === "url" && (
            <motion.div
              key="url"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full flex flex-col items-center justify-center text-center gap-3.5 py-1"
            >
              {/* Soft Glass Icon Badge */}
              <div
                className="w-16 h-16 rounded-2xl bg-white dark:bg-slate-800 shadow-[0_4px_14px_rgba(15,23,42,0.06)] border border-slate-200/80 dark:border-slate-700 flex items-center justify-center transition-all duration-300 group-hover:border-orange-200 dark:group-hover:border-orange-900/40 group-hover:shadow-[0_8px_24px_rgba(255,66,0,0.12)] shrink-0"
              >
                <Link2 className="h-8 w-8 text-slate-700 dark:text-slate-200 group-hover:text-[#FF4200] transition-colors duration-300" strokeWidth={1.8} />
              </div>

              <div className="flex flex-col items-center gap-1">
                <p className="font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight text-base sm:text-lg">
                  {ws?.urlTitle || "웹 이미지 URL 주소로 가져오기"}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-normal leading-tight">
                  {ws?.urlDesc || "인터넷 웹사이트의 이미지 링크를 입력하면 다운로드 없이 직접 로드합니다"}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-2 w-full max-w-sm shrink-0">
                <input
                  ref={urlInputRef}
                  type="url"
                  value={urlInput}
                  onChange={(e) => {
                    setUrlInput(e.target.value);
                    setUrlError(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleUrlSubmit();
                    }
                  }}
                  onClick={(e) => e.stopPropagation()}
                  placeholder="https://example.com/image.jpg"
                  className="flex-1 w-full rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-xs text-foreground placeholder:text-slate-400 focus:border-[#FF4200] focus:ring-2 focus:ring-[#FF4200]/20 focus:outline-none shadow-[0_2px_8px_rgba(15,23,42,0.04)]"
                  disabled={urlLoading}
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleUrlSubmit();
                  }}
                  disabled={urlLoading || !urlInput.trim()}
                  className="w-full sm:w-auto flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 transition-all duration-200 text-xs sm:text-sm font-bold px-5 py-2.5 shadow-[0_4px_14px_rgba(15,23,42,0.18)] hover:shadow-[0_6px_22px_rgba(15,23,42,0.26)] active:scale-[0.99] disabled:opacity-50 cursor-pointer select-none border border-white/10 dark:border-black/10 shrink-0"
                >
                  <Link2 className="h-4 w-4" />
                  <span>{urlLoading ? ws?.urlLoading || "가져오는 중..." : ws?.urlImportBtn || "가져오기"}</span>
                </button>
              </div>

              {urlError ? (
                <p className="text-xs text-destructive font-medium">{urlError}</p>
              ) : (
                <p className="text-[11.5px] text-slate-400 dark:text-slate-500 font-mono tracking-wide">
                  {ws?.urlHint || "직접 접근 가능한 공개 이미지 URL(JPG, PNG, WebP) 지원"}
                </p>
              )}
            </motion.div>
          )}

          {activeTab === "library" && (
            <motion.div
              key="library"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full flex flex-col items-center justify-center text-center gap-3.5 py-1"
            >
              {/* Soft Glass Icon Badge */}
              <div
                className="w-16 h-16 rounded-2xl bg-white dark:bg-slate-800 shadow-[0_4px_14px_rgba(15,23,42,0.06)] border border-slate-200/80 dark:border-slate-700 flex items-center justify-center transition-all duration-300 group-hover:border-orange-200 dark:group-hover:border-orange-900/40 group-hover:shadow-[0_8px_24px_rgba(255,66,0,0.12)] shrink-0"
              >
                <FolderOpen className="h-8 w-8 text-slate-700 dark:text-slate-200 group-hover:text-[#FF4200] transition-colors duration-300" strokeWidth={1.8} />
              </div>

              <div className="flex flex-col items-center gap-1">
                <p className="font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight text-base sm:text-lg">
                  {ws?.libraryTitle || "내 보관함에서 파일 불러오기"}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-normal leading-tight">
                  {ws?.libraryDesc || "이전에 작업하여 저장해 둔 결과물을 즉시 재사용합니다"}
                </p>
              </div>

              {onLibraryClick ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onLibraryClick();
                  }}
                  className="flex items-center gap-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 transition-all duration-200 text-xs sm:text-sm font-bold px-8 py-3.5 shadow-[0_4px_14px_rgba(15,23,42,0.18)] hover:shadow-[0_6px_22px_rgba(15,23,42,0.26)] active:scale-[0.99] cursor-pointer select-none border border-white/10 dark:border-black/10 shrink-0"
                >
                  <FolderOpen className="h-4 w-4" />
                  <span>{ws?.libraryBtn || "오프라인 파일 보관함 열기"}</span>
                </button>
              ) : (
                <Link
                  to="/vault"
                  state={{ selectForTool: toolId, filterModality: toolModality }}
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 transition-all duration-200 text-xs sm:text-sm font-bold px-8 py-3.5 shadow-[0_4px_14px_rgba(15,23,42,0.18)] hover:shadow-[0_6px_22px_rgba(15,23,42,0.26)] active:scale-[0.99] cursor-pointer select-none border border-white/10 dark:border-black/10 shrink-0"
                >
                  <FolderOpen className="h-4 w-4" />
                  <span>{ws?.libraryBtn || "오프라인 파일 보관함 열기"}</span>
                </Link>
              )}

              <p className="text-[11.5px] text-slate-400 dark:text-slate-500 font-mono tracking-wide">
                {ws?.libraryHint || "브라우저 IndexedDB 로컬 저장소 연동"}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {error && (
          <p className="mt-3 text-sm text-destructive flex items-center gap-1.5">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {error}
          </p>
        )}

        {hasMultipleFiles && (
          <div className="flex flex-col items-center gap-2 mt-4 pt-4 border-t border-border/50 w-full max-w-xs">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
              <FileImage className="h-3.5 w-3.5" />
              {currentFiles.length} files selected
            </span>
            <div className="max-h-32 overflow-y-auto w-full">
              {currentFiles.map((f) => (
                <div
                  key={f.name}
                  className="flex items-center justify-between text-xs text-muted-foreground px-2 py-0.5"
                >
                  <span className="truncate">{f.name}</span>
                  <span className="shrink-0 ms-2">{(f.size / 1024).toFixed(0)} KB</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {showBulkModal && (
        <UrlImportModal
          onClose={() => setShowBulkModal(false)}
          onImport={(files) => {
            for (const file of files) {
              if (checkFile(file)) onUrlImport?.(file);
            }
            setShowBulkModal(false);
          }}
        />
      )}
    </div>
  );
}
