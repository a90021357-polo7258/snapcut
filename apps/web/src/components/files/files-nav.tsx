import { Clock, HardDrive, ShieldCheck, Upload, Image as ImageIcon, Video, Music, FileText, Filter } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { isKoreanLocale } from "@/lib/community/community-i18n";
import { getVaultStorageEstimate } from "@/lib/local-vault-db";
import { cn } from "@/lib/utils";
import { useFilesPageStore } from "@/stores/files-page-store";

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

export function FilesNav() {
  const { locale } = useTranslation();
  const dict = useCommonDict();
  const isKo = isKoreanLocale(locale);
  const fl = dict.subpages?.files;
  const { activeTab, setActiveTab, files, setSearchQuery, fetchFiles } = useFilesPageStore();
  const [storageInfo, setStorageInfo] = useState<{ usedBytes: number; quotaBytes: number; percentage: number } | null>(null);
  const [selectedModality, setSelectedModality] = useState<string>("all");

  useEffect(() => {
    getVaultStorageEstimate().then(setStorageInfo);
  }, [files.length]);

  const items = [
    { id: "recent" as const, label: isKo ? "보관된 파일 목록" : (fl?.navRecent ?? "Stored Files"), icon: Clock, count: files.length },
    { id: "upload" as const, label: isKo ? "새 파일 추가 / 드롭" : (fl?.navUpload ?? "Add / Drop Files"), icon: Upload },
  ];

  const modalityFilters = [
    { id: "all", label: isKo ? "전체 파일" : (fl?.filterAll ?? "All Files"), icon: Filter },
    { id: "image", label: isKo ? "이미지" : (fl?.filterImage ?? "Images"), icon: ImageIcon },
    { id: "video", label: isKo ? "동영상" : (fl?.filterVideo ?? "Videos"), icon: Video },
    { id: "audio", label: isKo ? "오디오" : (fl?.filterAudio ?? "Audio"), icon: Music },
    { id: "document", label: isKo ? "문서/기타" : (fl?.filterDoc ?? "Docs / Other"), icon: FileText },
  ];

  const handleFilterClick = (modalityId: string) => {
    setSelectedModality(modalityId);
    if (modalityId === "all") {
      setSearchQuery("");
    } else {
      setSearchQuery(modalityId);
    }
    fetchFiles();
  };

  return (
    <div className="w-full h-full flex flex-col justify-between p-3.5 select-none bg-[#FCFCFD] dark:bg-[#18191d]">
      <div className="space-y-4">
        {/* Navigation Tabs */}
        <div>
          <span className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2 px-1">
            {isKo ? "탐색 메뉴" : (fl?.navMenu ?? "Navigation")}
          </span>
          <div className="space-y-1">
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs transition-all duration-200 cursor-pointer border",
                  activeTab === item.id
                    ? "bg-white dark:bg-[#1a1b1e] border-[#FF4200]/40 text-[#FF4200] shadow-[0_2px_12px_rgba(255,66,0,0.12)] ring-1 ring-[#FF4200]/25 font-bold"
                    : "bg-white dark:bg-[#202227] border-slate-200/80 dark:border-white/5 text-slate-700 dark:text-slate-300 font-semibold hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/20 hover:bg-orange-50/15 dark:hover:bg-slate-800 shadow-2xs",
                )}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className={cn(
                      "w-6 h-6 rounded-lg flex items-center justify-center transition-colors",
                      activeTab === item.id
                        ? "bg-[#FF4200] text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-muted-foreground",
                    )}
                  >
                    <item.icon className="h-3.5 w-3.5" />
                  </div>
                  <span>{item.label}</span>
                </div>
                {item.count !== undefined && (
                  <span
                    className={cn(
                      "text-[10px] font-mono px-1.5 py-0.5 rounded-md border",
                      activeTab === item.id
                        ? "bg-[#FF4200]/20 border-[#FF4200]/30 text-[#FF4200]"
                        : "bg-slate-100 dark:bg-slate-800 border-slate-200/60 dark:border-slate-700 text-muted-foreground",
                    )}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Modality Filter Rail */}
        <div>
          <span className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2 px-1">
            {isKo ? "유형별 필터" : (fl?.filterByType ?? "Filter by Type")}
          </span>
          <div className="space-y-1">
            {modalityFilters.map((m) => {
              const Icon = m.icon;
              const isSelected = selectedModality === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleFilterClick(m.id)}
                  className={cn(
                    "w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer text-start",
                    isSelected
                      ? "bg-slate-200/80 dark:bg-slate-800 text-foreground font-semibold"
                      : "text-muted-foreground hover:bg-slate-100/80 dark:hover:bg-slate-800/60 hover:text-foreground",
                  )}
                >
                  <Icon className="h-3.5 w-3.5 text-muted-foreground" />
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* On-device Security & Storage Indicator */}
      <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1a1b1e] p-3.5 space-y-2.5 shadow-2xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span>{isKo ? "브라우저 로컬 보관함" : (fl?.localVaultTitle ?? "Browser IndexedDB Vault")}</span>
          </div>
          <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold border border-emerald-500/20">
            INDEXEDDB VAULT
          </span>
        </div>
        <p className="text-[11px] text-muted-foreground leading-relaxed">
          {isKo ? "외부 서버에 영구 저장하지 않으며 브라우저 IndexedDB에 보관됩니다." : fl?.localVaultDesc}
        </p>

        {storageInfo && (
          <div className="space-y-1.5 pt-2 border-t border-slate-200/70 dark:border-white/10">
            <div className="flex items-center justify-between text-[11px] text-muted-foreground">
              <span className="flex items-center gap-1 font-medium">
                <HardDrive className="h-3 w-3 text-[#FF4200]" /> {isKo ? "사용 용량" : (fl?.usedSpace ?? "Used Storage")}
              </span>
              <span className="font-mono font-semibold text-foreground">
                {formatBytes(storageInfo.usedBytes)}
              </span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-[#FF4200] h-full rounded-full transition-all duration-300"
                style={{ width: `${Math.max(storageInfo.percentage, 2)}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

