// apps/web/src/components/editor/editor-toolbar.tsx

import {
  ArrowLeftRight,
  Blend,
  BoxSelect,
  Crop,
  Droplet,
  Droplets,
  Eraser,
  FileSignature,
  Fingerprint,
  Flame,
  Hand,
  Hexagon,
  Lasso,
  Maximize2,
  MousePointer2,
  PaintBucket,
  Paintbrush,
  Pencil,
  Pipette,
  RotateCcw,
  Stamp,
  Sun,
  Triangle,
  Type,
  Wand2,
  ZoomIn,
} from "lucide-react";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { isKoreanLocale } from "@/lib/community/community-i18n";
import { cn } from "@/lib/utils";
import { useEditorStore } from "@/stores/editor-store";
import type { ToolType } from "@/types/editor";

interface ToolItem {
  tool: ToolType;
  icon: typeof MousePointer2;
  label: string;
  shortcut: string;
}

const ALL_TOOLS: ToolItem[] = [
  { tool: "move", icon: MousePointer2, label: "이동 (Move)", shortcut: "V" },
  { tool: "transform", icon: Maximize2, label: "자유 변형", shortcut: "Ctrl+T" },
  { tool: "marquee-rect", icon: BoxSelect, label: "사각 선택", shortcut: "M" },
  { tool: "lasso-free", icon: Lasso, label: "올가미", shortcut: "L" },
  { tool: "magic-wand", icon: Wand2, label: "자동 선택", shortcut: "W" },
  { tool: "crop", icon: Crop, label: "자르기", shortcut: "C" },
  { tool: "eyedropper", icon: Pipette, label: "스포이트", shortcut: "I" },
  { tool: "brush", icon: Paintbrush, label: "브러시", shortcut: "B" },
  { tool: "pencil", icon: Pencil, label: "연필", shortcut: "N" },
  { tool: "clone-stamp", icon: Stamp, label: "복제 도장", shortcut: "S" },
  { tool: "signature-stamp", icon: FileSignature, label: "서명 날인", shortcut: "K" },
  { tool: "eraser", icon: Eraser, label: "지우개", shortcut: "E" },
  { tool: "fill", icon: PaintBucket, label: "페인트통", shortcut: "G" },
  { tool: "gradient", icon: Blend, label: "그라디언트", shortcut: "Shift+G" },
  { tool: "blur-brush", icon: Droplet, label: "흐림 (Blur)", shortcut: "" },
  { tool: "sharpen-brush", icon: Triangle, label: "선명하게", shortcut: "" },
  { tool: "smudge", icon: Fingerprint, label: "손가락", shortcut: "" },
  { tool: "dodge", icon: Sun, label: "닷지 (밝게)", shortcut: "O" },
  { tool: "burn", icon: Flame, label: "번 (어둡게)", shortcut: "Shift+O" },
  { tool: "shape-rect", icon: Hexagon, label: "도형 (Shape)", shortcut: "U" },
  { tool: "text", icon: Type, label: "문자 (Text)", shortcut: "T" },
  { tool: "hand", icon: Hand, label: "손 도구 (Pan)", shortcut: "H" },
  { tool: "zoom", icon: ZoomIn, label: "돋보기 (Zoom)", shortcut: "Z" },
];

export function EditorToolbar() {
  const { locale } = useTranslation();
  const dict = useCommonDict();
  const isKo = isKoreanLocale(locale);
  const ed = dict.subpages?.editor;
  const activeTool = useEditorStore((s) => s.activeTool);
  const setTool = useEditorStore((s) => s.setTool);
  const sourceImageUrl = useEditorStore((s) => s.sourceImageUrl);
  const foregroundColor = useEditorStore((s) => s.foregroundColor);
  const backgroundColor = useEditorStore((s) => s.backgroundColor);
  const swapColors = useEditorStore((s) => s.swapColors);
  const resetColors = useEditorStore((s) => s.resetColors);

  return (
    <div className="flex flex-col h-full bg-[#FCFCFD] dark:bg-[#18191d] select-none">
      {/* 2-Column Swiss Bento Tool Grid */}
      <div className="flex-1 overflow-y-auto p-2.5 space-y-1">
        <div className="grid grid-cols-2 gap-1.5">
          {ALL_TOOLS.map((t) => {
            const Icon = t.icon;
            const isActive = activeTool === t.tool;
            const isDisabled =
              !sourceImageUrl &&
              t.tool !== "hand" &&
              t.tool !== "zoom" &&
              t.tool !== "signature-stamp";
            const toolLabel = isKo ? t.label : ed?.tools?.[t.tool] ?? t.label;

            return (
              <button
                key={t.tool}
                type="button"
                disabled={isDisabled}
                onClick={() => setTool(t.tool)}
                data-testid={`tool-${t.tool}`}
                data-tool={t.tool}
                data-tool-active={String(isActive)}
                className={cn(
                  "flex items-center gap-2 p-2 rounded-xl text-xs font-medium transition-all text-start border cursor-pointer",
                  isDisabled && "opacity-40 cursor-not-allowed pointer-events-none",
                  isActive
                    ? "bg-[#FF4200]/10 border-[#FF4200]/40 text-[#FF4200] shadow-2xs font-semibold"
                    : "bg-white dark:bg-[#202227] border-slate-200/80 dark:border-white/5 text-slate-700 dark:text-slate-200 hover:border-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800",
                )}
                title={`${toolLabel} ${t.shortcut ? `(${t.shortcut})` : ""}`}
              >
                <div
                  className={cn(
                    "w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-colors",
                    isActive
                      ? "bg-[#FF4200] text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400",
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-medium leading-none truncate">{toolLabel}</p>
                </div>
                {t.shortcut && (
                  <span
                    className={cn(
                      "text-[9px] font-mono px-1 py-0.2 rounded border shrink-0",
                      isActive
                        ? "bg-[#FF4200]/20 border-[#FF4200]/30 text-[#FF4200]"
                        : "bg-slate-100 dark:bg-slate-800 border-slate-200/60 dark:border-slate-700 text-muted-foreground",
                    )}
                  >
                    {t.shortcut}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Color & Shortcut Widget */}
      <div className="p-3 border-t border-slate-200/70 dark:border-white/10 bg-white dark:bg-[#1a1b1e] shrink-0">
        <div className="flex items-center justify-between">
          {/* Swatches */}
          <div className="flex items-center gap-2">
            <div className="relative w-8 h-8">
              {/* Background Color */}
              <div
                className="absolute right-0 bottom-0 w-5 h-5 rounded-md border border-slate-300 dark:border-slate-600 shadow-2xs"
                style={{ backgroundColor }}
                title={`${isKo ? "배경색" : ed?.bgColor ?? "Background"}: ${backgroundColor}`}
              />
              {/* Foreground Color */}
              <div
                className="absolute left-0 top-0 w-5 h-5 rounded-md border border-slate-400 dark:border-slate-500 shadow-2xs z-10"
                style={{ backgroundColor: foregroundColor }}
                title={`${isKo ? "전경색" : ed?.fgColor ?? "Foreground"}: ${foregroundColor}`}
              />
            </div>
            <div className="text-[11px]">
              <span className="font-semibold text-foreground block font-mono text-[10px]">
                {foregroundColor.toUpperCase()}
              </span>
              <span className="text-muted-foreground text-[10px]">{isKo ? "활성 색상" : ed?.activeColor ?? "Active Color"}</span>
            </div>
          </div>

          {/* Quick Swap and Reset Buttons */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={swapColors}
              title={isKo ? "색상 교체 (X)" : ed?.swapColors ?? "Swap Colors (X)"}
              className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-muted-foreground hover:text-foreground transition-colors cursor-pointer border border-slate-200/50 dark:border-slate-700"
            >
              <ArrowLeftRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={resetColors}
              title={isKo ? "기본 흑백 초기화 (D)" : ed?.resetColors ?? "Reset Colors (D)"}
              className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-muted-foreground hover:text-foreground transition-colors cursor-pointer border border-slate-200/50 dark:border-slate-700"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

