// apps/web/src/components/editor/editor-right-panel.tsx
import { ChevronRight, Layers, Sliders, History } from "lucide-react";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { isKoreanLocale } from "@/lib/community/community-i18n";
import { cn } from "@/lib/utils";
import { useEditorStore } from "@/stores/editor-store";
import { AdjustmentsPanel } from "./panels/adjustments-panel";
import { ColorPanel } from "./panels/color-panel";
import { HistoryPanel } from "./panels/history-panel";
import { LayersPanel } from "./panels/layers-panel";
import { NavigatorPanel } from "./panels/navigator-panel";

const TABS = [
  { id: "layers" as const, label: "레이어", fallback: "Layers", icon: Layers },
  { id: "adjustments" as const, label: "색상 보정", fallback: "Adjustments", icon: Sliders },
  { id: "history" as const, label: "히스토리", fallback: "History", icon: History },
];

export function EditorRightPanel() {
  const { t, locale } = useTranslation();
  const dict = useCommonDict();
  const isKo = isKoreanLocale(locale);
  const ed = dict.subpages?.editor;
  const visible = useEditorStore((s) => s.rightPanelVisible);
  const activeTab = useEditorStore((s) => s.rightPanelTab);
  const setTab = useEditorStore((s) => s.setRightPanelTab);
  const togglePanel = useEditorStore((s) => s.toggleRightPanel);
  const sourceImageUrl = useEditorStore((s) => s.sourceImageUrl);

  if (!visible) {
    return (
      <button
        type="button"
        onClick={togglePanel}
        className="flex items-center justify-center w-full h-12 bg-white dark:bg-[#1a1b1e] border-b border-border cursor-pointer hover:bg-slate-50"
        aria-label={t.a11y?.expandPanel || (isKo ? "패널 열기" : "Expand Panel")}
      >
        <ChevronRight size={14} className="text-muted-foreground rotate-180" />
      </button>
    );
  }

  return (
    <div className="flex flex-col h-full w-full bg-white dark:bg-[#1a1b1e] select-none">
      {/* Navigator always visible when image loaded */}
      {sourceImageUrl && <NavigatorPanel />}

      {/* Swiss Pill Tabs */}
      <div className="flex items-center border-b border-slate-200/70 dark:border-white/10 px-2 py-1.5 bg-slate-50/50 dark:bg-slate-900/30 gap-1 shrink-0" role="tablist">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setTab(tab.id)}
              className={cn(
                "flex-1 flex items-center justify-center gap-1.5 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer",
                isActive
                  ? "bg-white dark:bg-[#25272e] text-[#FF4200] shadow-2xs border border-slate-200/80 dark:border-white/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-white/60 dark:hover:bg-slate-800/60",
              )}
              data-testid={`tab-${tab.id}`}
            >
              <Icon className="h-3 w-3" />
              <span>{isKo ? tab.label : ed?.tabs?.[tab.id] ?? tab.fallback}</span>
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden p-2.5 bg-[#FCFCFD] dark:bg-[#18191d]">
        {activeTab === "layers" && <LayersPanel />}
        {activeTab === "adjustments" && <AdjustmentsPanel />}
        {activeTab === "history" && <HistoryPanel />}
      </div>

      {/* Color panel always visible at bottom */}
      <div className="border-t border-slate-200/70 dark:border-white/10 bg-white dark:bg-[#1a1b1e] shrink-0">
        <ColorPanel />
      </div>
    </div>
  );
}

