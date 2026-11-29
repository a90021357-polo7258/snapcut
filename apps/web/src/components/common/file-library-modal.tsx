import { Check, FolderOpen, ImageIcon, Loader2, Search, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "@/contexts/i18n-context";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import type { UserFile } from "@/lib/api";
import { getVaultFile, getVaultFiles } from "@/lib/local-vault-db";
import { cn } from "@/lib/utils";

function VaultThumbnail({ fileId, alt, className }: { fileId: string; alt: string; className?: string }) {
  const [blobUrl, setBlobUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    let createdUrl: string | null = null;
    setBlobUrl(null);
    setFailed(false);

    getVaultFile(fileId)
      .then((record) => {
        if (!active) return;
        if (!record?.blob || !record.mimeType.startsWith("image/")) {
          setFailed(true);
          return;
        }
        createdUrl = URL.createObjectURL(record.blob);
        setBlobUrl(createdUrl);
      })
      .catch(() => {
        if (active) setFailed(true);
      });

    return () => {
      active = false;
      if (createdUrl) {
        URL.revokeObjectURL(createdUrl);
        createdUrl = null;
      }
    };
  }, [fileId]);

  if (failed) {
    return (
      <div className={cn("flex items-center justify-center bg-muted/50", className)}>
        <ImageIcon className="h-8 w-8 text-muted-foreground" />
      </div>
    );
  }

  if (!blobUrl) {
    return (
      <div className={cn("flex items-center justify-center bg-muted/30", className)}>
        <div className="h-4 w-4 border-2 border-muted-foreground/30 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return <img src={blobUrl} alt={alt} className={className} loading="lazy" />;
}

interface FileLibraryModalProps {
  open: boolean;
  onClose: () => void;
  onImport: (files: File[]) => void;
}

export function FileLibraryModal({ open, onClose, onImport }: FileLibraryModalProps) {
  const { t } = useTranslation();
  const dialogRef = useRef<HTMLDivElement>(null);
  useFocusTrap(dialogRef, open);
  const [files, setFiles] = useState<UserFile[]>([]);
  const [loading, setLoading] = useState(false);
  const [importing, setImporting] = useState(false);
  const [checkedIds, setCheckedIds] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState("");
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fetchFiles = useCallback(async (search?: string) => {
    setLoading(true);
    try {
      const result = await getVaultFiles({ search: search || undefined, limit: 200 });
      setFiles(result.files);
    } catch {
      setFiles([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (open) {
      fetchFiles();
      setCheckedIds(new Set());
      setSearchQuery("");
    }
  }, [open, fetchFiles]);

  function handleSearchChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    setSearchQuery(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => fetchFiles(val), 300);
  }

  function toggleCheck(id: string) {
    setCheckedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleAll() {
    if (checkedIds.size === files.length) {
      setCheckedIds(new Set());
    } else {
      setCheckedIds(new Set(files.map((f) => f.id)));
    }
  }

  async function handleImport() {
    if (checkedIds.size === 0) return;
    setImporting(true);
    try {
      const toDownload = files.filter((f) => checkedIds.has(f.id));
      const downloaded = await Promise.all(
        toDownload.map(async (f) => {
          const record = await getVaultFile(f.id);
          if (!record?.blob) return null;
          return new File([record.blob], record.originalName || f.originalName, {
            type: record.mimeType || f.mimeType || record.blob.type || "application/octet-stream",
          });
        }),
      );
      const valid = downloaded.filter((f): f is File => f !== null);
      if (valid.length > 0) {
        onImport(valid);
        onClose();
      }
    } finally {
      setImporting(false);
    }
  }

  const allChecked = files.length > 0 && checkedIds.size === files.length;

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-hidden">
          {/* Backdrop blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-md cursor-default"
            onClick={onClose}
          />

          {/* Modal Container */}
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="file-library-title"
            initial={{ scale: 0.95, opacity: 0, y: 14 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 8 }}
            transition={{
              type: "spring",
              stiffness: 420,
              damping: 32,
              mass: 0.8,
            }}
            className="relative z-10 w-full max-w-lg max-h-[80dvh] bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl border border-slate-200/90 dark:border-slate-800 rounded-2xl shadow-2xl flex flex-col mx-auto overflow-hidden text-left"
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-3.5 border-b border-border shrink-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
              <div className="p-1.5 rounded-lg bg-orange-50 dark:bg-orange-950/30 text-[#FF4200]">
                <FolderOpen className="h-4 w-4" />
              </div>
              <h2 id="file-library-title" className="text-sm font-semibold text-foreground tracking-tight flex-1">
                {t.automate.importFromLibrary}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-muted-foreground hover:text-[#FF4200] hover:rotate-90 active:scale-90 transition-all duration-200 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Search */}
            <div className="px-5 py-2.5 border-b border-border shrink-0 bg-slate-50/50 dark:bg-slate-900/50">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search files..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  className="w-full ps-9 pe-3 py-1.5 text-xs bg-white dark:bg-slate-800 rounded-xl border border-border focus:outline-none focus:border-[#FF4200] focus:ring-1 focus:ring-[#FF4200]/20 text-foreground placeholder:text-muted-foreground shadow-xs transition-all"
                />
              </div>
            </div>

            {/* Select all toolbar */}
            <div className="flex items-center gap-2 px-5 py-2 border-b border-border shrink-0 bg-muted/20">
              <input
                type="checkbox"
                checked={allChecked}
                onChange={toggleAll}
                className="h-3.5 w-3.5 accent-[#FF4200] rounded cursor-pointer"
              />
              <span className="text-[11px] font-mono text-muted-foreground flex-1">
                {checkedIds.size > 0 ? `${checkedIds.size} selected` : `${files.length} files`}
              </span>
            </div>

            {/* File grid */}
            <div className="flex-1 overflow-y-auto p-4 min-h-0">
              {loading && (
                <div className="flex items-center justify-center h-32">
                  <div className="h-6 w-6 border-2 border-[#FF4200] border-t-transparent rounded-full animate-spin" />
                </div>
              )}
              {!loading && files.length === 0 && (
                <div className="flex items-center justify-center h-32 text-center">
                  <p className="text-xs text-muted-foreground font-mono">No files found</p>
                </div>
              )}
              {!loading && files.length > 0 && (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                  {files.map((file) => {
                    const checked = checkedIds.has(file.id);
                    return (
                      <button
                        key={file.id}
                        type="button"
                        onClick={() => toggleCheck(file.id)}
                        className={cn(
                          "relative group rounded-xl border overflow-hidden aspect-square flex items-center justify-center bg-muted/30 transition-all duration-200 cursor-pointer",
                          checked
                            ? "border-[#FF4200] ring-2 ring-[#FF4200]/30 shadow-sm"
                            : "border-border hover:border-[#FF4200]/60 hover:scale-[1.03] hover:shadow-md",
                          "active:scale-[0.98]",
                        )}
                      >
                        <VaultThumbnail
                          fileId={file.id}
                          alt={file.originalName}
                          className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                        />
                        {checked && (
                          <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#FF4200] text-white flex items-center justify-center shadow-xs">
                            <Check className="h-3 w-3 stroke-[2.5]" />
                          </div>
                        )}
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-2 py-1.5">
                          <p className="text-[10px] font-mono text-white truncate text-left">{file.originalName}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-2 px-5 py-3 border-t border-border shrink-0 bg-slate-50/50 dark:bg-slate-900/50">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium rounded-xl border border-border text-foreground hover:bg-muted active:scale-[0.98] transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleImport}
                disabled={checkedIds.size === 0 || importing}
                className="px-5 py-2 text-xs font-medium rounded-xl bg-[#FF4200] hover:bg-[#E63B00] active:scale-[0.98] active:bg-[#CC3500] text-white shadow-sm shadow-orange-500/20 disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100 flex items-center gap-2 transition-all cursor-pointer"
              >
                {importing ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Importing...
                  </>
                ) : (
                  <>Import{checkedIds.size > 0 ? ` (${checkedIds.size})` : ""}</>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
