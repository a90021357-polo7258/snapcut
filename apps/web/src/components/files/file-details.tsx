import { TOOLS } from "@snapotter/shared";
import { Download, FileImage, FileText, ImageIcon, Music, Video } from "lucide-react";
import { lazy, Suspense, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { isKoreanLocale } from "@/lib/community/community-i18n";
import { getVaultFile, type VaultFileRecord } from "@/lib/local-vault-db";
import { cn } from "@/lib/utils";
import { useFileStore } from "@/stores/file-store";
import { useFilesPageStore } from "@/stores/files-page-store";

const WaveformPlayer = lazy(() =>
  import("@/components/common/waveform-player").then((m) => ({ default: m.WaveformPlayer })),
);

function LocalMediaPreview({ record }: { record: VaultFileRecord }) {
  const [blobUrl, setBlobUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!record?.blob) return;
    const url = URL.createObjectURL(record.blob);
    setBlobUrl(url);
    return () => {
      URL.revokeObjectURL(url);
    };
  }, [record]);

  if (!blobUrl) {
    return (
      <div className="w-full h-36 rounded-lg bg-muted flex items-center justify-center">
        <div className="h-5 w-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Image preview
  if (record.mimeType.startsWith("image/")) {
    return (
      <div className="w-full rounded-lg overflow-hidden bg-muted/30 flex items-center justify-center p-2 border border-border">
        <img
          src={record.thumbnailUrl || blobUrl}
          alt={record.originalName}
          className="max-h-48 w-full object-contain rounded"
        />
      </div>
    );
  }

  // PDF files
  if (record.mimeType === "application/pdf") {
    return (
      <iframe
        src={blobUrl}
        className="w-full h-48 rounded-lg border border-border"
        title={record.originalName}
      />
    );
  }

  // Video files
  if (record.mimeType.startsWith("video/")) {
    return (
      <video src={blobUrl} controls className="w-full rounded-lg max-h-48 bg-black">
        <track kind="captions" />
      </video>
    );
  }

  // Audio files
  if (record.mimeType.startsWith("audio/")) {
    return (
      <Suspense fallback={<div className="w-full h-24 rounded-lg bg-muted animate-pulse" />}>
        <WaveformPlayer src={blobUrl} className="w-full" />
      </Suspense>
    );
  }

  // Generic fallback
  return (
    <div className="w-full h-32 rounded-lg bg-muted flex flex-col items-center justify-center gap-2">
      <FileText className="h-8 w-8 text-muted-foreground" />
      <span className="text-xs text-muted-foreground">
        {record.mimeType.split("/").pop()?.toUpperCase() || "FILE"}
      </span>
    </div>
  );
}

function toolName(toolId: string): string {
  return TOOLS.find((t) => t.id === toolId)?.name ?? toolId;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

interface FileDetailsProps {
  mobile?: boolean;
}

export function FileDetails({ mobile = false }: FileDetailsProps) {
  const { t, locale } = useTranslation();
  const dict = useCommonDict();
  const isKo = isKoreanLocale(locale);
  const fl = dict.subpages?.files;
  const { selectedFileId } = useFilesPageStore();
  const setFiles = useFileStore((s) => s.setFiles);
  const navigate = useNavigate();
  const location = useLocation();
  const selectForTool = (location.state as { selectForTool?: string } | null)?.selectForTool;

  const [record, setRecord] = useState<VaultFileRecord | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!selectedFileId) {
      setRecord(null);
      return;
    }
    setLoading(true);
    getVaultFile(selectedFileId)
      .then((rec) => {
        setRecord(rec);
      })
      .catch(() => {
        setRecord(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [selectedFileId]);

  async function handleOpenFile() {
    if (!record) return;

    const file = new File([record.blob], record.originalName, {
      type: record.mimeType,
      lastModified: new Date(record.updatedAt).getTime(),
    });

    setFiles([file]);

    if (selectForTool) {
      const tool = TOOLS.find((t) => t.id === selectForTool);
      navigate(tool?.route ?? "/", { state: { fromLibrary: true } });
    } else {
      navigate("/", { state: { fromLibrary: true } });
    }
  }

  function handleDownloadFile() {
    if (!record) return;
    const url = URL.createObjectURL(record.blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = record.originalName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  if (!selectedFileId) {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center text-center p-6 text-muted-foreground h-full",
          mobile && "py-12",
        )}
      >
        <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-3 text-muted-foreground shadow-2xs">
          <FileImage className="h-6 w-6 opacity-60" />
        </div>
        <p className="text-xs font-semibold text-foreground mb-1">{t.files.selectFilePrompt}</p>
        <p className="text-[11px] text-muted-foreground max-w-[200px]">
          {isKo
            ? "목록에서 파일을 선택하면 미디어 미리보기와 상세 메타데이터가 표시됩니다."
            : fl?.inspectorEmpty}
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full p-8">
        <div className="h-7 w-7 border-2 border-[#FF4200] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!record) return null;

  return (
    <div
      className={cn(
        "flex flex-col h-full overflow-y-auto p-4 space-y-4 select-none bg-[#FCFCFD] dark:bg-[#18191d]",
        mobile && "p-0",
      )}
    >
      {/* Preview Card */}
      <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 overflow-hidden bg-white dark:bg-[#1a1b1e] p-2 shadow-2xs">
        <LocalMediaPreview record={record} />
      </div>

      {/* Details Specs Table */}
      <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 overflow-hidden bg-white dark:bg-[#1a1b1e] shadow-2xs">
        <div className="bg-slate-50 dark:bg-slate-900/40 border-b border-slate-200/70 dark:border-white/10 px-3.5 py-2.5 flex items-center justify-between">
          <h4 className="text-xs font-bold text-foreground">
            {t.files.fileDetailsHeading}
          </h4>
          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#FF4200]/10 text-[#FF4200] font-bold">
            SPEC
          </span>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-white/5">
          <DetailRow label={t.files.name} value={record.originalName} />
          <DetailRow
            label={t.files.format}
            value={record.mimeType.split("/").pop()?.toUpperCase() ?? ""}
          />
          <DetailRow label={t.files.size} value={formatSize(record.size)} />
          <DetailRow
            label={t.files.dimensions}
            value={
              record.metadata?.width && record.metadata?.height
                ? `${record.metadata.width} × ${record.metadata.height} px`
                : "—"
            }
          />
          <DetailRow
            label={isKo ? "보관 상태" : (fl?.storageStatusLabel ?? "Storage Status")}
            value={isKo ? "브라우저 보관함 (IndexedDB)" : (fl?.storageStatusValue ?? "Browser Vault (IndexedDB)")}
          />
          <DetailRow
            label={isKo ? "저장 일시" : (fl?.savedAtLabel ?? "Saved At")}
            value={new Date(record.createdAt).toLocaleDateString()}
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-2 space-y-2 mt-auto">
        <button
          type="button"
          onClick={handleOpenFile}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-[#FF4200] hover:bg-[#e03a00] text-white text-xs font-bold rounded-xl shadow-xs transition-all active:scale-[0.98] cursor-pointer"
        >
          <span>
            {selectForTool
              ? t.files.selectFile
              : isKo
              ? "작업 도구 / 에디터로 열기"
              : (fl?.openInEditor ?? "Open in Tool / Editor")}
          </span>
        </button>
        <button
          type="button"
          onClick={handleDownloadFile}
          className="w-full flex items-center justify-center gap-1.5 px-4 py-2.5 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-foreground text-xs font-semibold rounded-xl transition-colors border border-slate-200/80 dark:border-slate-700 cursor-pointer"
        >
          <Download className="h-3.5 w-3.5" />
          <span>{t.files.download}</span>
        </button>
      </div>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-start gap-2 px-3.5 py-2">
      <span className="text-[11px] font-medium text-muted-foreground shrink-0">{label}</span>
      <span className="text-[11px] font-mono text-foreground text-end break-all font-semibold">
        {value}
      </span>
    </div>
  );
}

