import {
  Archive,
  Check,
  Edit2,
  FileText,
  Folder,
  FolderPlus,
  Inbox,
  LayoutGrid,
  MoreVertical,
  Music,
  Plus,
  ShieldCheck,
  Trash2,
  Video,
  X,
  Image as ImageIcon,
} from "lucide-react";
import { useState } from "react";
import { TOOLS, toolSection } from "@snapotter/shared";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { isKoreanLocale } from "@/lib/community/community-i18n";
import { cn } from "@/lib/utils";
import {
  type FavoriteFolder,
  usePinnedToolsStore,
} from "@/stores/pinned-tools-store";

const FOLDER_COLOR_CLASSES: Record<FavoriteFolder["color"], { bg: string; text: string; dot: string; border: string }> = {
  orange: { bg: "bg-[#FF4200]/10", text: "text-[#FF4200]", dot: "bg-[#FF4200]", border: "border-[#FF4200]/30" },
  blue: { bg: "bg-blue-500/10", text: "text-blue-600", dot: "bg-blue-500", border: "border-blue-500/30" },
  emerald: { bg: "bg-emerald-500/10", text: "text-emerald-600", dot: "bg-emerald-500", border: "border-emerald-500/30" },
  purple: { bg: "bg-purple-500/10", text: "text-purple-600", dot: "bg-purple-500", border: "border-purple-500/30" },
  rose: { bg: "bg-rose-500/10", text: "text-rose-600", dot: "bg-rose-500", border: "border-rose-500/30" },
  amber: { bg: "bg-amber-500/10", text: "text-amber-600", dot: "bg-amber-500", border: "border-amber-500/30" },
  slate: { bg: "bg-slate-500/10", text: "text-slate-600", dot: "bg-slate-500", border: "border-slate-500/30" },
};

export function FavoritesFolderNav() {
  const { locale } = useTranslation();
  const dict = useCommonDict();
  const isKo = isKoreanLocale(locale);
  const fv = dict.subpages?.favorites;
  const {
    folders,
    toolItems,
    selectedFolderId,
    setSelectedFolderId,
    createFolder,
    renameFolder,
    updateFolderColor,
    deleteFolder,
    moveToolToFolder,
  } = usePinnedToolsStore();

  const [isCreating, setIsCreating] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [newFolderColor, setNewFolderColor] = useState<FavoriteFolder["color"]>("orange");

  const [editingFolderId, setEditingFolderId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState("");

  const [dragOverFolderId, setDragOverFolderId] = useState<string | null>(null);

  const totalPins = Object.keys(toolItems).length;
  const unclassifiedCount = Object.values(toolItems).filter((t) => !t.folderId).length;

  // Counts by modality
  const modalityCounts = Object.keys(toolItems).reduce<Record<string, number>>((acc, toolId) => {
    const found = TOOLS.find((t) => t.id === toolId);
    if (found) {
      const sec = toolSection(found);
      acc[sec] = (acc[sec] || 0) + 1;
    }
    return acc;
  }, {});

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFolderName.trim()) return;
    createFolder(newFolderName.trim(), newFolderColor);
    setNewFolderName("");
    setIsCreating(false);
  };

  const handleRenameSubmit = (folderId: string) => {
    if (editingName.trim()) {
      renameFolder(folderId, editingName.trim());
    }
    setEditingFolderId(null);
  };

  const handleDropOnFolder = (e: React.DragEvent, targetFolderId: string | null) => {
    e.preventDefault();
    setDragOverFolderId(null);
    const toolId = e.dataTransfer.getData("text/plain");
    if (toolId && toolItems[toolId]) {
      moveToolToFolder(toolId, targetFolderId);
    }
  };

  return (
    <div className="w-full h-full flex flex-col justify-between p-3.5 select-none bg-[#FCFCFD] dark:bg-[#18191d]">
      <div className="space-y-4">
        {/* Navigation Section 1: Smart Views */}
        <div>
          <span className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2 px-1">
            {isKo ? "기본 탐색" : (fv?.basicNav ?? "Quick Filters")}
          </span>
          <div className="space-y-1">
            {/* All Favorites */}
            <button
              type="button"
              onClick={() => setSelectedFolderId(null)}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverFolderId("all");
              }}
              onDragLeave={() => setDragOverFolderId(null)}
              onDrop={(e) => handleDropOnFolder(e, null)}
              className={cn(
                "w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                selectedFolderId === null
                  ? "bg-white dark:bg-[#1a1b1e] border-[#FF4200]/40 text-[#FF4200] shadow-[0_2px_12px_rgba(255,66,0,0.12)] ring-1 ring-[#FF4200]/25 font-bold"
                  : "bg-white dark:bg-[#202227] border-slate-200/80 dark:border-white/5 text-slate-700 dark:text-slate-300 hover:border-[#FF4200]/30 hover:bg-orange-50/20",
                dragOverFolderId === "all" && "ring-2 ring-[#FF4200] bg-orange-50/50"
              )}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className={cn(
                    "w-6 h-6 rounded-lg flex items-center justify-center transition-colors",
                    selectedFolderId === null
                      ? "bg-orange-50 dark:bg-orange-950/40 text-[#FF4200] border border-orange-200/80"
                      : "bg-slate-100 dark:bg-slate-800 text-muted-foreground"
                  )}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                </div>
                <span>{isKo ? "전체 즐겨찾기" : (fv?.allFavorites ?? "All Favorites")}</span>
              </div>
              <span
                className={cn(
                  "text-[10px] font-mono px-1.5 py-0.5 rounded-md border font-bold",
                  selectedFolderId === null
                    ? "bg-orange-50 dark:bg-orange-950/30 text-[#FF4200] border-orange-200 dark:border-orange-800/40 shadow-2xs"
                    : "bg-slate-100 dark:bg-slate-800 border-slate-200/60 dark:border-slate-700 text-muted-foreground"
                )}
              >
                {totalPins}
              </span>
            </button>

            {/* Unclassified */}
            <button
              type="button"
              onClick={() => setSelectedFolderId("unclassified")}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverFolderId("unclassified");
              }}
              onDragLeave={() => setDragOverFolderId(null)}
              onDrop={(e) => handleDropOnFolder(e, null)}
              className={cn(
                "w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                selectedFolderId === "unclassified"
                  ? "bg-white dark:bg-[#1a1b1e] border-[#FF4200]/40 text-[#FF4200] shadow-[0_2px_12px_rgba(255,66,0,0.12)] ring-1 ring-[#FF4200]/25 font-bold"
                  : "bg-white dark:bg-[#202227] border-slate-200/80 dark:border-white/5 text-slate-700 dark:text-slate-300 hover:border-[#FF4200]/30 hover:bg-orange-50/20",
                dragOverFolderId === "unclassified" && "ring-2 ring-[#FF4200] bg-orange-50/50"
              )}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className={cn(
                    "w-6 h-6 rounded-lg flex items-center justify-center transition-colors",
                    selectedFolderId === "unclassified"
                      ? "bg-orange-50 dark:bg-orange-950/40 text-[#FF4200] border border-orange-200/80"
                      : "bg-slate-100 dark:bg-slate-800 text-muted-foreground"
                  )}
                >
                  <Inbox className="h-3.5 w-3.5" />
                </div>
                <span>{isKo ? "미분류 도구" : (fv?.unclassified ?? "Uncategorized")}</span>
              </div>
              <span
                className={cn(
                  "text-[10px] font-mono px-1.5 py-0.5 rounded-md border font-bold",
                  selectedFolderId === "unclassified"
                    ? "bg-orange-50 dark:bg-orange-950/30 text-[#FF4200] border-orange-200 dark:border-orange-800/40 shadow-2xs"
                    : "bg-slate-100 dark:bg-slate-800 border-slate-200/60 dark:border-slate-700 text-muted-foreground"
                )}
              >
                {unclassifiedCount}
              </span>
            </button>
          </div>
        </div>

        {/* Navigation Section 2: Custom Folders */}
        <div>
          <div className="flex items-center justify-between mb-2 px-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              {isKo ? `내 맞춤 폴더 (${folders.length})` : (fv?.myFolders || "My Folders ({count})").replace("{count}", String(folders.length))}
            </span>
            <button
              type="button"
              onClick={() => setIsCreating(true)}
              className="flex items-center gap-1 text-[11px] font-bold text-[#FF4200] hover:text-[#d93800] transition-colors cursor-pointer px-1.5 py-0.5 rounded-md hover:bg-[#FF4200]/10"
              title={isKo ? "새 맞춤 폴더 추가" : (fv?.newFolderTitle ?? "New Folder")}
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{isKo ? "새 폴더" : (fv?.newFolder ?? "New Folder")}</span>
            </button>
          </div>

          {/* New Folder Inline Creator */}
          {isCreating && (
            <form
              onSubmit={handleCreateSubmit}
              className="mb-2 p-2.5 rounded-xl border border-[#FF4200]/30 bg-orange-50/20 dark:bg-orange-950/20 space-y-2"
            >
              <input
                type="text"
                autoFocus
                placeholder={isKo ? "폴더 이름 (예: 유튜브 숏폼)" : (fv?.folderPlaceholder ?? "Folder name...")}
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#202227] text-foreground focus:outline-none focus:ring-1 focus:ring-[#FF4200]"
              />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {(["orange", "blue", "emerald", "purple", "rose", "amber"] as const).map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setNewFolderColor(c)}
                      className={cn(
                        "w-4 h-4 rounded-full transition-transform",
                        FOLDER_COLOR_CLASSES[c].dot,
                        newFolderColor === c ? "scale-125 ring-2 ring-offset-1 ring-slate-400" : "opacity-70 hover:opacity-100"
                      )}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="submit"
                    className="px-2 py-1 text-[10px] font-bold bg-[#FF4200] text-white rounded-md hover:bg-[#e03a00]"
                  >
                    {isKo ? "추가" : (fv?.addBtn ?? "Add")}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCreating(false);
                      setNewFolderName("");
                    }}
                    className="p-1 text-slate-400 hover:text-slate-600 rounded-md"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* Folders List */}
          <div className="space-y-1">
            {folders.length === 0 && !isCreating && (
              <div className="p-3 text-center rounded-xl border border-dashed border-slate-200 dark:border-white/10 text-muted-foreground text-[11px]">
                {isKo ? "생성된 폴더가 없습니다." : (fv?.noFolders ?? "No folders yet.")}<br />
                <button
                  type="button"
                  onClick={() => setIsCreating(true)}
                  className="mt-1.5 text-[10.5px] font-bold text-[#FF4200] hover:underline cursor-pointer"
                >
                  {isKo ? "+ 첫 번째 폴더 만들기" : (fv?.createFirstFolder ?? "+ Create first folder")}
                </button>
              </div>
            )}

            {folders.map((folder) => {
              const colorSpec = FOLDER_COLOR_CLASSES[folder.color] || FOLDER_COLOR_CLASSES.orange;
              const isSelected = selectedFolderId === folder.id;
              const folderCount = Object.values(toolItems).filter((t) => t.folderId === folder.id).length;
              const isDragOver = dragOverFolderId === folder.id;

              if (editingFolderId === folder.id) {
                return (
                  <div
                    key={folder.id}
                    className="flex items-center gap-1.5 p-1.5 rounded-xl border border-[#FF4200]/40 bg-white dark:bg-[#202227]"
                  >
                    <input
                      type="text"
                      autoFocus
                      value={editingName}
                      onChange={(e) => setEditingName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleRenameSubmit(folder.id);
                        if (e.key === "Escape") setEditingFolderId(null);
                      }}
                      className="flex-1 px-2 py-1 text-xs rounded border border-slate-200 dark:border-white/10 bg-transparent text-foreground"
                    />
                    <button
                      type="button"
                      onClick={() => handleRenameSubmit(folder.id)}
                      className="p-1 text-emerald-600 hover:bg-emerald-50 rounded"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingFolderId(null)}
                      className="p-1 text-slate-400 hover:bg-slate-100 rounded"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              }

              return (
                <div
                  key={folder.id}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOverFolderId(folder.id);
                  }}
                  onDragLeave={() => setDragOverFolderId(null)}
                  onDrop={(e) => handleDropOnFolder(e, folder.id)}
                  onClick={() => setSelectedFolderId(folder.id)}
                  className={cn(
                    "group w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border relative",
                    isSelected
                      ? "bg-white dark:bg-[#1a1b1e] border-[#FF4200]/40 text-[#FF4200] shadow-[0_2px_12px_rgba(255,66,0,0.12)] ring-1 ring-[#FF4200]/25 font-bold"
                      : "bg-white dark:bg-[#202227] border-slate-200/80 dark:border-white/5 text-slate-700 dark:text-slate-300 hover:border-[#FF4200]/30 hover:bg-orange-50/20",
                    isDragOver && "ring-2 ring-[#FF4200] scale-[1.02]"
                  )}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={cn(
                        "w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-transform group-hover:scale-105",
                        isSelected
                          ? "bg-orange-50 dark:bg-orange-950/40 text-[#FF4200] border border-orange-200/80"
                          : cn(colorSpec.bg, colorSpec.text)
                      )}
                    >
                      <Folder className="h-3.5 w-3.5 fill-current/30" />
                    </div>
                    <span className="truncate">{folder.name}</span>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <span
                      className={cn(
                        "text-[10px] font-mono px-1.5 py-0.5 rounded-md border group-hover:hidden font-bold",
                        isSelected
                          ? "bg-orange-50 dark:bg-orange-950/30 text-[#FF4200] border-orange-200 dark:border-orange-800/40 shadow-2xs"
                          : "bg-slate-100 dark:bg-slate-800 border-slate-200/60 dark:border-slate-700 text-muted-foreground"
                      )}
                    >
                      {folderCount}
                    </span>

                    {/* Action buttons on hover */}
                    <div className="hidden group-hover:flex items-center gap-0.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingFolderId(folder.id);
                          setEditingName(folder.name);
                        }}
                        className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded hover:bg-slate-200/50"
                        title="이름 변경"
                      >
                        <Edit2 className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (confirm(`'${folder.name}' 폴더를 삭제하시겠습니까?\n(포함된 도구는 미분류로 보존됩니다)`)) {
                            deleteFolder(folder.id);
                          }
                        }}
                        className="p-1 text-slate-400 hover:text-rose-600 rounded hover:bg-rose-50"
                        title="폴더 삭제"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Navigation Section 3: Modality Smart Filters */}
        <div>
          <span className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2 px-1">
            {isKo ? "원형 카테고리별 모아보기" : (fv?.byCategory ?? "By Media Type")}
          </span>
          <div className="space-y-1">
            {[
              { id: "section:image", label: isKo ? "이미지 도구" : (fv?.catImage ?? "Image Tools"), icon: ImageIcon, count: modalityCounts.image || 0 },
              { id: "section:video", label: isKo ? "비디오 도구" : (fv?.catVideo ?? "Video Tools"), icon: Video, count: modalityCounts.video || 0 },
              { id: "section:audio", label: isKo ? "오디오 도구" : (fv?.catAudio ?? "Audio Tools"), icon: Music, count: modalityCounts.audio || 0 },
              { id: "section:pdf", label: isKo ? "PDF 문서 도구" : (fv?.catPdf ?? "PDF Tools"), icon: FileText, count: modalityCounts.pdf || 0 },
              { id: "section:files", label: isKo ? "파일/압축 도구" : (fv?.catFiles ?? "File Tools"), icon: Archive, count: modalityCounts.files || 0 },
            ].map((item) => {
              const isSelected = selectedFolderId === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedFolderId(item.id)}
                  className={cn(
                    "w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer text-start border",
                    isSelected
                      ? "bg-white dark:bg-[#1a1b1e] border-[#FF4200]/40 text-[#FF4200] shadow-[0_2px_12px_rgba(255,66,0,0.12)] ring-1 ring-[#FF4200]/25 font-bold"
                      : "border-transparent text-muted-foreground hover:border-[#FF4200]/30 hover:bg-orange-50/20 hover:text-foreground"
                  )}
                >
                  <div className="flex items-center gap-2">
                    <Icon className={cn("h-3.5 w-3.5", isSelected ? "text-[#FF4200]" : "text-muted-foreground")} />
                    <span>{item.label}</span>
                  </div>
                  {item.count > 0 && (
                    <span
                      className={cn(
                        "text-[10px] font-mono px-1.5 py-0.2 rounded border",
                        isSelected
                          ? "bg-orange-50 dark:bg-orange-950/30 text-[#FF4200] border-orange-200 dark:border-orange-800/40 font-bold"
                          : "border-transparent text-muted-foreground"
                      )}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Security Guarantee Card */}
      <div className="pt-3 border-t border-slate-200/70 dark:border-white/10">
        <div className="p-2.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200/70 dark:border-emerald-800/40 text-emerald-900 dark:text-emerald-300 flex items-start gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
          <div className="text-[10.5px] leading-snug">
            <strong className="font-bold text-emerald-950 dark:text-emerald-200 block">
              {isKo ? "브라우저 즐겨찾기 보관함" : (fv?.localSecureTitle ?? "Browser Vault")}
            </strong>
            <span className="text-emerald-700 dark:text-emerald-400 text-[10px]">
              {isKo ? "맞춤 폴더 및 즐겨찾기 정보는 내 브라우저에만 암호화 저장됩니다." : fv?.localSecureDesc}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

