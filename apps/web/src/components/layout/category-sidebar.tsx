import {
  Archive,
  CheckCircle2,
  FileText,
  Flame,
  FolderOpen,
  Image as ImageIcon,
  Layers,
  LayoutGrid,
  Music,
  PenTool,
  Pin,
  ShieldCheck,
  Sparkles,
  Video,
  Workflow,
  Wrench,
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { usePinnedToolsStore } from "@/stores/pinned-tools-store";
import { useCommonDict } from "@/i18n/use-common-dict";

export interface CategorySidebarProps {
  activeCategory: string;
  onSelectCategory: (category: string) => void;
  categoryCounts: Record<string, number>;
  className?: string;
}

interface CategoryItem {
  id: string;
  label: string;
  sublabel: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
}

const CATEGORY_ITEMS: CategoryItem[] = [
  { id: "all", label: "전체 도구", sublabel: "All Hub", icon: LayoutGrid, accentColor: "text-slate-700" },
  { id: "image", label: "이미지", sublabel: "AI Image", icon: ImageIcon, accentColor: "text-slate-700" },
  { id: "pdf", label: "PDF 문서", sublabel: "Secure PDF", icon: FileText, accentColor: "text-slate-700" },
  { id: "video", label: "비디오", sublabel: "Ultra Video", icon: Video, accentColor: "text-slate-700" },
  { id: "audio", label: "오디오", sublabel: "High Audio", icon: Music, accentColor: "text-slate-700" },
  { id: "files", label: "파일/압축", sublabel: "File System", icon: Archive, accentColor: "text-slate-700" },
];

export function CategorySidebar({
  activeCategory,
  onSelectCategory,
  categoryCounts,
  className,
}: CategorySidebarProps) {
  const dict = useCommonDict();
  const totalCount = categoryCounts.all || 242;
  const pinnedCount = usePinnedToolsStore((s) => s.pinnedTools.length);

  const categoryItems: CategoryItem[] = [
    { id: "all", label: dict.sidebar.catAll, sublabel: dict.sidebar.catAllSub, icon: LayoutGrid, accentColor: "text-slate-700" },
    { id: "image", label: dict.sidebar.catImage, sublabel: dict.sidebar.catImageSub, icon: ImageIcon, accentColor: "text-slate-700" },
    { id: "pdf", label: dict.sidebar.catPdf, sublabel: dict.sidebar.catPdfSub, icon: FileText, accentColor: "text-slate-700" },
    { id: "video", label: dict.sidebar.catVideo, sublabel: dict.sidebar.catVideoSub, icon: Video, accentColor: "text-slate-700" },
    { id: "audio", label: dict.sidebar.catAudio, sublabel: dict.sidebar.catAudioSub, icon: Music, accentColor: "text-slate-700" },
    { id: "files", label: dict.sidebar.catFiles, sublabel: dict.sidebar.catFilesSub, icon: Archive, accentColor: "text-slate-700" },
  ];

  return (
    <aside
      className={cn(
        "w-64 shrink-0 flex flex-col bg-white dark:bg-[#1a1b1e] rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-xs overflow-hidden select-none",
        className,
      )}
    >
      {/* Sidebar Header with Total Badge (EXACT h-15 for Studio Suite Baseline Alignment) */}
      <div className="h-15 px-4 border-b border-slate-200/70 dark:border-white/10 flex items-center justify-between bg-white dark:bg-[#1a1b1e] rounded-t-2xl shrink-0">
        <div>
          <span className="text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase">
            Categories
          </span>
          <h2 className="text-sm font-extrabold text-slate-900 dark:text-white tracking-tight">{dict.sidebar.categories}</h2>
        </div>
        <span className="px-2 py-0.5 bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 text-xs font-mono font-bold rounded-md border border-slate-200/80 dark:border-white/10 shadow-2xs">
          {totalCount} Tools
        </span>
      </div>

      {/* Gridworks 2-Column Swiss Icon Grid (Monochrome Refined) */}
      <div className="p-3">
        <div className="grid grid-cols-2 gap-2">
          {categoryItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeCategory === item.id;
            const count = categoryCounts[item.id] ?? 0;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectCategory(item.id)}
                className={cn(
                  "relative flex flex-col items-center justify-center h-20 p-2 rounded-xl transition-all duration-200 group text-center cursor-pointer border select-none",
                  isActive
                    ? "bg-white dark:bg-[#1a1b1e] border-[#FF4200]/40 text-[#FF4200] shadow-[0_2px_12px_rgba(255,66,0,0.12)] ring-1 ring-[#FF4200]/25"
                    : "bg-white dark:bg-[#1a1b1e] border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/20 hover:bg-orange-50/15 hover:shadow-[0_2px_10px_rgba(255,66,0,0.08)] hover:text-slate-950 dark:hover:text-white shadow-2xs",
                )}
              >
                {/* Count Pill */}
                <span
                  className={cn(
                    "absolute top-1.5 right-1.5 px-1.5 py-0.2 text-[9px] font-mono font-bold rounded-md transition-colors duration-200",
                    isActive
                      ? "bg-orange-50 text-[#FF4200] border border-orange-200 shadow-2xs font-bold"
                      : "bg-slate-100 text-slate-500 border border-slate-200/60 group-hover:bg-orange-50 group-hover:text-[#FF4200] group-hover:border-orange-200",
                  )}
                >
                  {count}
                </span>

                <Icon
                  className={cn(
                    "w-5 h-5 mb-1 transition-transform duration-200 group-hover:scale-105",
                    isActive ? "text-[#FF4200]" : "text-slate-600 group-hover:text-[#FF4200]",
                  )}
                />

                <span className="text-[11.5px] font-bold tracking-tight leading-tight transition-colors">
                  {item.label}
                </span>
                <span
                  className={cn(
                    "text-[9px] font-mono tracking-tighter transition-colors",
                    isActive ? "text-orange-500/80" : "text-slate-400 group-hover:text-slate-600",
                  )}
                >
                  {item.sublabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Pro Studios Quick Navigation (Monochrome Refined) */}
      <div className="px-3 py-2 space-y-1.5 border-t border-slate-200/70 mt-1">
        <div className="px-1 text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase">
          {dict.sidebar.studioSuites}
        </div>

        <Link
          to="/automate"
          className="flex items-center justify-between p-2.5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1a1b1e] hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/20 hover:shadow-[0_2px_12px_rgba(255,66,0,0.08)] text-slate-800 dark:text-slate-200 transition-all duration-200 group cursor-pointer shadow-2xs"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-slate-900 group-hover:bg-[#FF4200] flex items-center justify-center text-white shrink-0 shadow-2xs transition-colors duration-200">
              <Workflow className="w-3.5 h-3.5" />
            </div>
            <div className="text-left min-w-0">
              <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-[#FF4200] transition-colors truncate">
                {dict.sidebar.pipeline}
              </div>
              <div className="text-[10px] text-slate-400 font-mono">{dict.sidebar.pipelineSub}</div>
            </div>
          </div>
          <span className="px-1.5 py-0.5 text-[9px] font-bold bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/25 rounded font-mono">
            PRO
          </span>
        </Link>

        <Link
          to="/editor"
          className="flex items-center justify-between p-2.5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1a1b1e] hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/20 hover:shadow-[0_2px_12px_rgba(255,66,0,0.08)] text-slate-800 dark:text-slate-200 transition-all duration-200 group cursor-pointer shadow-2xs"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-slate-900 group-hover:bg-[#FF4200] flex items-center justify-center text-white shrink-0 shadow-2xs transition-colors duration-200">
              <PenTool className="w-3.5 h-3.5" />
            </div>
            <div className="text-left min-w-0">
              <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-[#FF4200] transition-colors truncate">
                {dict.sidebar.editor}
              </div>
              <div className="text-[10px] text-slate-400 font-mono">{dict.sidebar.editorSub}</div>
            </div>
          </div>
          <span className="px-1.5 py-0.5 text-[9px] font-bold bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/10 rounded font-mono">
            BETA
          </span>
        </Link>

        <Link
          to="/vault"
          className="flex items-center justify-between p-2.5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1a1b1e] hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/20 hover:shadow-[0_2px_12px_rgba(255,66,0,0.08)] text-slate-800 dark:text-slate-200 transition-all duration-200 group cursor-pointer shadow-2xs"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-slate-900 group-hover:bg-[#FF4200] flex items-center justify-center text-white shrink-0 shadow-2xs transition-colors duration-200">
              <FolderOpen className="w-3.5 h-3.5" />
            </div>
            <div className="text-left min-w-0">
              <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-[#FF4200] transition-colors truncate">
                {dict.sidebar.vault}
              </div>
              <div className="text-[10px] text-slate-400 font-mono">{dict.sidebar.vaultSub}</div>
            </div>
          </div>
          <span className="px-1.5 py-0.5 text-[9px] font-bold bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/10 rounded font-mono">
            VAULT
          </span>
        </Link>

        <Link
          to="/community"
          className="flex items-center justify-between p-2.5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1a1b1e] hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/20 hover:shadow-[0_2px_12px_rgba(255,66,0,0.08)] text-slate-800 dark:text-slate-200 transition-all duration-200 group cursor-pointer shadow-2xs"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-slate-900 group-hover:bg-[#FF4200] flex items-center justify-center text-white shrink-0 shadow-2xs transition-colors duration-200">
              <Flame className="w-3.5 h-3.5 fill-white/20" />
            </div>
            <div className="text-left min-w-0">
              <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-[#FF4200] transition-colors truncate">
                {dict.sidebar.community}
              </div>
              <div className="text-[10px] text-slate-400 font-mono">{dict.sidebar.communitySub}</div>
            </div>
          </div>
          <span className="px-1.5 py-0.5 text-[9px] font-bold bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/25 rounded font-mono">
            HOT
          </span>
        </Link>
      </div>

      <div className="flex-1" />

      {/* My Favorites & Custom Folders Hub (Red box area requested by master) */}
      <div className="p-3 border-t border-slate-100 dark:border-white/10 space-y-2">
        <Link
          to="/favorites"
          className="w-full flex items-center justify-between p-2.5 rounded-xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#1a1b1e] hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/25 hover:shadow-[0_2px_12px_rgba(255,66,0,0.08)] text-slate-800 dark:text-slate-200 transition-all duration-200 group cursor-pointer shadow-2xs"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-slate-900 group-hover:bg-[#FF4200] flex items-center justify-center text-white shrink-0 shadow-2xs transition-colors duration-200">
              <Pin className="w-3.5 h-3.5 fill-current" />
            </div>
            <div className="text-left min-w-0">
              <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-[#FF4200] transition-colors truncate">
                {dict.sidebar.favorites}
              </div>
              <div className="text-[10px] text-slate-400 font-mono">
                {pinnedCount > 0
                  ? dict.sidebar.pinnedCount.replace('{count}', String(pinnedCount))
                  : dict.sidebar.folderVault}
              </div>
            </div>
          </div>
          <span
            className={cn(
              "px-1.5 py-0.5 text-[9px] font-bold rounded font-mono transition-all",
              pinnedCount > 0
                ? "bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/25 shadow-2xs"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-white/10"
            )}
          >
            {pinnedCount > 0 ? `${pinnedCount} PINNED` : "MY SUITE"}
          </span>
        </Link>

        {/* WASM Privacy Guarantee Pill */}
        <div className="p-2.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200/70 dark:border-emerald-800/40 text-emerald-900 dark:text-emerald-300 flex items-start gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
          <div className="text-[10.5px] leading-snug">
            <strong className="font-bold text-emerald-950 dark:text-emerald-200 block">{dict.sidebar.privacyTitle}</strong>
            <span className="text-emerald-700 dark:text-emerald-400 text-[10px]">
              {dict.sidebar.privacyDesc}
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
