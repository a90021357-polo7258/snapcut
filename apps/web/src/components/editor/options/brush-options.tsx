// apps/web/src/components/editor/options/brush-options.tsx

import { Highlighter } from "lucide-react";
import { useTranslation } from "@/contexts/i18n-context";
import { isKoreanLocale } from "@/lib/community/community-i18n";
import { useEditorStore } from "@/stores/editor-store";
import type { ToolType } from "@/types/editor";

const BRUSH_OPTION_TOOLS = new Set<ToolType>(["brush", "eraser", "pencil"]);

const HIGHLIGHTER_COLORS = [
  { nameKo: "형광 옐로우", nameEn: "Neon Yellow", color: "#FFE600" },
  { nameKo: "형광 그린", nameEn: "Neon Green", color: "#52FF00" },
  { nameKo: "형광 오렌지", nameEn: "Neon Orange", color: "#FF9900" },
  { nameKo: "형광 핑크", nameEn: "Neon Pink", color: "#FF2A85" },
  { nameKo: "형광 시안", nameEn: "Neon Cyan", color: "#00E5FF" },
];

export function BrushOptions() {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  const activeTool = useEditorStore((s) => s.activeTool);
  const brushSize = useEditorStore((s) => s.brushSize);
  const brushOpacity = useEditorStore((s) => s.brushOpacity);
  const brushHardness = useEditorStore((s) => s.brushHardness);
  const brushFlow = useEditorStore((s) => s.brushFlow);
  const setBrushSize = useEditorStore((s) => s.setBrushSize);
  const setBrushOpacity = useEditorStore((s) => s.setBrushOpacity);
  const setBrushHardness = useEditorStore((s) => s.setBrushHardness);
  const setBrushFlow = useEditorStore((s) => s.setBrushFlow);
  const eraserMode = useEditorStore((s) => s.eraserMode);
  const setEraserMode = useEditorStore((s) => s.setEraserMode);
  const isHighlighter = useEditorStore((s) => s.isHighlighter);
  const setIsHighlighter = useEditorStore((s) => s.setIsHighlighter);
  const foregroundColor = useEditorStore((s) => s.foregroundColor);
  const setForegroundColor = useEditorStore((s) => s.setForegroundColor);

  if (!BRUSH_OPTION_TOOLS.has(activeTool)) return null;

  return (
    <div className="flex items-center gap-3">
      {/* Highlighter Mode Toggle (for brush & pencil) */}
      {(activeTool === "brush" || activeTool === "pencil") && (
        <div className="flex items-center gap-1.5 border-r border-border pr-3">
          <button
            type="button"
            onClick={() => {
              const next = !isHighlighter;
              setIsHighlighter(next);
              if (next) {
                setBrushSize(24);
                setBrushOpacity(0.5);
                setBrushHardness(0.9);
                setForegroundColor("#FFE600");
              }
            }}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              isHighlighter
                ? "bg-amber-400/20 text-amber-600 dark:text-amber-300 border border-amber-400/50 shadow-2xs"
                : "bg-muted/70 text-muted-foreground hover:bg-muted border border-transparent"
            }`}
          >
            <Highlighter className="w-3.5 h-3.5" />
            <span>{isKo ? "도면 형광펜" : "Highlighter"}</span>
          </button>

          {isHighlighter && (
            <div className="flex items-center gap-1 ml-1">
              {HIGHLIGHTER_COLORS.map((hc) => (
                <button
                  key={hc.color}
                  type="button"
                  title={isKo ? hc.nameKo : hc.nameEn}
                  onClick={() => setForegroundColor(hc.color)}
                  className={`w-4 h-4 rounded-full border transition-transform cursor-pointer ${
                    foregroundColor.toUpperCase() === hc.color.toUpperCase()
                      ? "scale-125 border-foreground ring-1 ring-foreground"
                      : "border-black/20 hover:scale-110"
                  }`}
                  style={{ backgroundColor: hc.color }}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Eraser mode selector */}
      {activeTool === "eraser" && (
        <div className="flex items-center gap-1">
          <span className="text-xs text-muted-foreground w-12 shrink-0">Mode</span>
          <div className="flex gap-0.5 flex-1">
            <button
              type="button"
              onClick={() => setEraserMode("brush")}
              className={`flex-1 text-xs py-1 rounded ${eraserMode === "brush" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
            >
              Brush
            </button>
            <button
              type="button"
              onClick={() => setEraserMode("block")}
              className={`flex-1 text-xs py-1 rounded ${eraserMode === "block" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
            >
              Block
            </button>
          </div>
        </div>
      )}

      {/* Size */}
      <label className="flex items-center gap-1.5 text-xs text-muted-foreground">
        Size
        <input
          type="range"
          min={1}
          max={500}
          value={brushSize}
          onChange={(e) => setBrushSize(Number(e.target.value))}
          className="w-20"
        />
        <input
          type="number"
          min={1}
          max={500}
          value={brushSize}
          onChange={(e) => setBrushSize(Number(e.target.value))}
          className="w-12 h-6 text-xs text-center bg-muted border border-border rounded px-1"
        />
      </label>

      {/* Opacity */}
      <label className="flex items-center gap-1.5 text-xs text-muted-foreground">
        Opacity
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(brushOpacity * 100)}
          onChange={(e) => setBrushOpacity(Number(e.target.value) / 100)}
          className="w-20"
        />
        <input
          type="number"
          min={0}
          max={100}
          value={Math.round(brushOpacity * 100)}
          onChange={(e) => setBrushOpacity(Number(e.target.value) / 100)}
          className="w-12 h-6 text-xs text-center bg-muted border border-border rounded px-1"
        />
        <span className="text-[10px]">%</span>
      </label>

      {/* Hardness (not for pencil -- pencil is always hard) */}
      {activeTool !== "pencil" && (
        <label className="flex items-center gap-1.5 text-xs text-muted-foreground">
          Hardness
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(brushHardness * 100)}
            onChange={(e) => setBrushHardness(Number(e.target.value) / 100)}
            className="w-20"
          />
          <input
            type="number"
            min={0}
            max={100}
            value={Math.round(brushHardness * 100)}
            onChange={(e) => setBrushHardness(Number(e.target.value) / 100)}
            className="w-12 h-6 text-xs text-center bg-muted border border-border rounded px-1"
          />
          <span className="text-[10px]">%</span>
        </label>
      )}

      {/* Flow (not for pencil) */}
      {activeTool !== "pencil" && (
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground w-12 shrink-0">Flow</span>
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(brushFlow * 100)}
            onChange={(e) => setBrushFlow(Number(e.target.value) / 100)}
            className="flex-1 min-w-0"
          />
          <span className="text-xs text-muted-foreground tabular-nums w-8 text-end">
            {Math.round(brushFlow * 100)}%
          </span>
        </div>
      )}
    </div>
  );
}
