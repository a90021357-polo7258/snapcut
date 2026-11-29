import {
  ExternalLink,
  FileImage,
  Folder,
  FolderPlus,
  Info,
  NotebookPen,
  Pin,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { TOOLS, toolSection, SECTIONS } from "@snapotter/shared";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { isKoreanLocale } from "@/lib/community/community-i18n";
import { ICON_MAP } from "@/lib/icon-map";
import { getToolDescription, getToolName } from "@/lib/tool-i18n";
import { cn } from "@/lib/utils";
import { usePinnedToolsStore } from "@/stores/pinned-tools-store";

export function FavoritesInspector() {
  const { t, locale } = useTranslation();
  const dict = useCommonDict();
  const isKo = isKoreanLocale(locale);
  const fv = dict.subpages?.favorites;
  const navigate = useNavigate();

  const {
    folders,
    toolItems,
    selectedToolId,
    moveToolToFolder,
    updateToolNote,
    unpin,
    createFolder,
  } = usePinnedToolsStore();

  const selectedItem = selectedToolId ? toolItems[selectedToolId] : null;
  const toolDef = selectedToolId ? TOOLS.find((t) => t.id === selectedToolId) : null;

  const [noteText, setNoteText] = useState("");
  const [newFolderName, setNewFolderName] = useState("");
  const [showNewFolderInput, setShowNewFolderInput] = useState(false);

  useEffect(() => {
    if (selectedItem) {
      setNoteText(selectedItem.note || "");
    } else {
      setNoteText("");
    }
  }, [selectedToolId, selectedItem?.note]);

  const handleNoteBlur = () => {
    if (selectedToolId) {
      updateToolNote(selectedToolId, noteText);
    }
  };

  const handleQuickCreateFolder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFolderName.trim() || !selectedToolId) return;
    const newId = createFolder(newFolderName.trim(), "orange");
    moveToolToFolder(selectedToolId, newId);
    setNewFolderName("");
    setShowNewFolderInput(false);
  };

  if (!toolDef || !selectedItem) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-muted-foreground select-none bg-[#FCFCFD] dark:bg-[#18191d]">
        <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 mb-3 shadow-2xs">
          <Info className="w-6 h-6" />
        </div>
        <h4 className="text-xs font-bold text-foreground mb-1">
          {isKo ? "선택된 도구가 없습니다" : (fv?.noSelectedTitle ?? "No tool selected")}
        </h4>
        <p className="text-[11px] leading-relaxed max-w-[200px]">
          {isKo
            ? "중앙 보드에서 도구를 클릭하면 폴더 이동, 개인 작업 메모, 즉시 실행을 관리할 수 있습니다."
            : fv?.noSelectedDesc}
        </p>
      </div>
    );
  }

  const IconComponent =
    (ICON_MAP[toolDef.icon] as React.ComponentType<{ className?: string }>) ?? FileImage;
  const sec = toolSection(toolDef);
  const secDef = SECTIONS.find((s) => s.id === sec);
  const toolName = getToolName(t, toolDef.id, toolDef.name);
  const toolDesc = getToolDescription(t, toolDef.id, toolDef.description);

  return (
    <div className="w-full h-full flex flex-col justify-between p-4 overflow-y-auto select-none bg-[#FCFCFD] dark:bg-[#18191d]">
      <div className="space-y-4">
        {/* Tool Header Card */}
        <div className="p-3.5 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#202227] shadow-2xs">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-950/40 text-[#FF4200] border border-orange-200/80 dark:border-orange-800/50 flex items-center justify-center shrink-0 shadow-2xs">
              <IconComponent className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="text-[9.5px] px-2 py-0.5 rounded font-mono font-bold bg-orange-50 dark:bg-orange-950/30 text-[#FF4200] border border-orange-200 dark:border-orange-800/40 shadow-2xs">
                  {secDef?.name || sec}
                </span>
                <span className="text-[9.5px] font-mono text-slate-400 truncate">
                  {toolDef.id}
                </span>
              </div>
              <h3 className="text-xs font-bold text-foreground truncate">{toolName}</h3>
            </div>
          </div>
          <p className="text-[11px] text-muted-foreground mt-2 leading-relaxed">
            {toolDesc}
          </p>
        </div>

        {/* Section: Folder Assignment */}
        <div className="space-y-2">
          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <Folder className="w-3.5 h-3.5 text-[#FF4200]" />
              {isKo ? "소속 맞춤 폴더" : (fv?.assignedFolder ?? "Assigned Folder")}
            </span>
            <button
              type="button"
              onClick={() => setShowNewFolderInput(!showNewFolderInput)}
              className="text-[10px] font-bold text-[#FF4200] hover:underline cursor-pointer"
            >
              {isKo ? "+ 새 폴더" : (fv?.quickNewFolder ?? "+ New Folder")}
            </button>
          </div>

          {showNewFolderInput && (
            <form onSubmit={handleQuickCreateFolder} className="flex gap-1.5 mb-2">
              <input
                type="text"
                autoFocus
                placeholder={isKo ? "새 폴더 이름..." : (fv?.newFolderInput ?? "New folder name...")}
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                className="flex-1 px-2.5 py-1 text-xs rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#202227] text-foreground focus:outline-none focus:ring-1 focus:ring-[#FF4200]"
              />
              <button
                type="submit"
                className="px-2.5 py-1 text-[10px] font-bold bg-[#FF4200] text-white rounded-lg hover:bg-[#e03a00]"
              >
                {isKo ? "이동" : (fv?.moveBtn ?? "Move")}
              </button>
            </form>
          )}

          <div className="space-y-1">
            {/* Unclassified Option */}
            <button
              type="button"
              onClick={() => moveToolToFolder(toolDef.id, null)}
              className={cn(
                "w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer border text-start",
                selectedItem.folderId === null
                  ? "bg-white dark:bg-[#1a1b1e] border-[#FF4200]/40 text-[#FF4200] shadow-[0_2px_12px_rgba(255,66,0,0.12)] ring-1 ring-[#FF4200]/25 font-bold"
                  : "bg-white dark:bg-[#202227] border-slate-200/80 dark:border-white/5 text-slate-700 dark:text-slate-300 hover:border-[#FF4200]/30 hover:bg-orange-50/20"
              )}
            >
              <span>{isKo ? "미분류 (기본 보관)" : (fv?.unclassifiedDefault ?? "Uncategorized")}</span>
              {selectedItem.folderId === null && <span className="text-[10px]">✓</span>}
            </button>

            {/* Custom Folders */}
            {folders.map((f) => {
              const isAssigned = selectedItem.folderId === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => moveToolToFolder(toolDef.id, f.id)}
                  className={cn(
                    "w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer border text-start",
                    isAssigned
                      ? "bg-white dark:bg-[#1a1b1e] border-[#FF4200]/40 text-[#FF4200] shadow-[0_2px_12px_rgba(255,66,0,0.12)] ring-1 ring-[#FF4200]/25 font-bold"
                      : "bg-white dark:bg-[#202227] border-slate-200/80 dark:border-white/5 text-slate-700 dark:text-slate-300 hover:border-[#FF4200]/30 hover:bg-orange-50/20"
                  )}
                >
                  <span className="truncate">{f.name}</span>
                  {isAssigned && <span className="text-[10px]">✓</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Section: Personal Note */}
        <div className="space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5 px-1">
            <NotebookPen className="w-3.5 h-3.5 text-[#FF4200]" />
            {isKo ? "개인 작업 메모 (Tips & Presets)" : (fv?.memoTitle ?? "Personal Notes")}
          </span>
          <textarea
            rows={4}
            placeholder={
              isKo
                ? "자주 쓰는 설정값이나 팁을 기록해 두세요. (예: 인스타 썸네일 가로 1080px, 품질 92% 고정)"
                : (fv?.memoPlaceholder ?? "")
            }
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            onBlur={handleNoteBlur}
            className="w-full p-2.5 text-xs rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#202227] text-foreground focus:outline-none focus:ring-1 focus:ring-[#FF4200] resize-none leading-relaxed"
          />
          <p className="text-[10px] text-muted-foreground px-1">
            {isKo ? "입력 후 바깥을 클릭하면 자동으로 내 브라우저에 저장됩니다." : fv?.memoAutoSave}
          </p>
        </div>
      </div>

      {/* Action CTA Bar */}
      <div className="pt-4 border-t border-slate-200/70 dark:border-white/10 space-y-2">
        <button
          type="button"
          onClick={() => navigate(`/?tool=${toolDef.id}`)}
          className="w-full py-2.5 px-4 rounded-xl text-xs font-bold bg-[#FF4200] text-white hover:bg-[#e03a00] transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer active:scale-[0.99]"
        >
          <span>{isKo ? "이 도구 바로 실행하기" : (fv?.runNow ?? "Launch Tool")}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={() => unpin(toolDef.id)}
          className="w-full py-2 px-3 rounded-xl text-[11px] font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors flex items-center justify-center gap-1.5 border border-rose-200/60 dark:border-rose-900/40 cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>{isKo ? "즐겨찾기에서 제거" : (fv?.removeFav ?? "Remove")}</span>
        </button>
      </div>
    </div>
  );
}

