import { Download } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ProgressCard } from "@/components/common/progress-card";
import { useTranslation } from "@/contexts/i18n-context";
import { useToolProcessor } from "@/hooks/use-tool-processor";
import { useFileStore } from "@/stores/file-store";

type Position = "center" | "top-left" | "top-right" | "bottom-left" | "bottom-right" | "tiled";

export interface WatermarkTextControlsProps {
  settings?: Record<string, unknown>;
  onChange?: (settings: Record<string, unknown>) => void;
}

export function WatermarkTextControls({
  settings: initialSettings,
  onChange,
}: WatermarkTextControlsProps) {
  const [text, setText] = useState("Sample Watermark");
  const [fontSize, setFontSize] = useState(48);
  const [color, setColor] = useState("#000000");
  const [opacity, setOpacity] = useState(50);
  const [position, setPosition] = useState<Position>("center");
  const [rotation, setRotation] = useState(0);

  const initializedRef = useRef(false);
  useEffect(() => {
    if (!initialSettings || initializedRef.current) return;
    initializedRef.current = true;
    if (initialSettings.text != null) setText(String(initialSettings.text));
    if (initialSettings.fontSize != null) setFontSize(Number(initialSettings.fontSize));
    if (initialSettings.color != null) setColor(String(initialSettings.color));
    if (initialSettings.opacity != null) setOpacity(Number(initialSettings.opacity));
    if (initialSettings.position != null) setPosition(initialSettings.position as Position);
    if (initialSettings.rotation != null) setRotation(Number(initialSettings.rotation));
  }, [initialSettings]);

  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  });

  useEffect(() => {
    onChangeRef.current?.({ text, fontSize, color, opacity, position, rotation });
  }, [text, fontSize, color, opacity, position, rotation]);

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="watermark-text-text" className="text-xs text-muted-foreground">
          Watermark Text
        </label>
        <input
          id="watermark-text-text"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full mt-0.5 px-2 py-1.5 rounded border border-border bg-background text-sm text-foreground"
        />
      </div>

      <div>
        <div className="flex justify-between items-center">
          <label htmlFor="watermark-text-font-size" className="text-xs text-muted-foreground">
            Font Size
          </label>
          <span className="text-xs font-mono text-foreground">{fontSize}px</span>
        </div>
        <input
          id="watermark-text-font-size"
          type="range"
          min={8}
          max={200}
          value={fontSize}
          onChange={(e) => setFontSize(Number(e.target.value))}
          className="w-full mt-1"
        />
      </div>

      <div className="flex gap-2">
        <div className="flex-1">
          <label htmlFor="watermark-text-color" className="text-xs text-muted-foreground">
            Color
          </label>
          <input
            id="watermark-text-color"
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="w-full mt-0.5 h-8 rounded border border-border"
          />
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-center">
            <label htmlFor="watermark-text-opacity" className="text-xs text-muted-foreground">
              Opacity
            </label>
            <span className="text-xs font-mono text-foreground">{opacity}%</span>
          </div>
          <input
            id="watermark-text-opacity"
            type="range"
            min={0}
            max={100}
            value={opacity}
            onChange={(e) => setOpacity(Number(e.target.value))}
            className="w-full mt-1"
          />
        </div>
      </div>

      <div>
        <label className="text-xs text-muted-foreground mb-1.5 block">Position</label>
        <div className="grid grid-cols-3 gap-1 p-1 bg-muted/60 dark:bg-muted/40 rounded-xl border border-border/40">
          {(
            [
              { id: "top-left", label: "Top Left" },
              { id: "center", label: "Center" },
              { id: "top-right", label: "Top Right" },
              { id: "bottom-left", label: "Bottom Left" },
              { id: "bottom-right", label: "Bottom Right" },
              { id: "tiled", label: "Tiled" },
            ] as const
          ).map((pos) => {
            const isActive = position === pos.id;
            return (
              <motion.button
                key={pos.id}
                type="button"
                onClick={() => setPosition(pos.id as Position)}
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 450, damping: 28 }}
                className={`relative py-1.5 text-xs font-semibold rounded-lg select-none transition-colors border ${
                  isActive
                    ? "text-white dark:text-slate-950 shadow-xs border-slate-900/10 dark:border-white/10"
                    : "text-muted-foreground hover:text-[#FF4200] hover:bg-background border-transparent hover:border-[#FF4200]/25"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-watermark-pos"
                    className="absolute inset-0 bg-slate-900 dark:bg-white rounded-lg shadow-xs"
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{pos.label}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center">
          <label htmlFor="watermark-text-rotation" className="text-xs text-muted-foreground">
            Rotation
          </label>
          <span className="text-xs font-mono text-foreground">{rotation}&deg;</span>
        </div>
        <input
          id="watermark-text-rotation"
          type="range"
          min={-180}
          max={180}
          value={rotation}
          onChange={(e) => setRotation(Number(e.target.value))}
          className="w-full mt-1"
        />
      </div>
    </div>
  );
}

export function WatermarkTextSettings() {
  const { t } = useTranslation();
  const { files } = useFileStore();
  const {
    processFiles,
    processAllFiles,
    processing,
    error,
    downloadUrl,
    originalSize,
    processedSize,
    progress,
  } = useToolProcessor("watermark-text");

  const [settings, setSettings] = useState<Record<string, unknown>>({});

  const handleProcess = () => {
    if (files.length > 1) {
      processAllFiles(files, settings);
    } else {
      processFiles(files, settings);
    }
  };

  const hasFile = files.length > 0;

  return (
    <div className="space-y-4">
      <WatermarkTextControls onChange={setSettings} />

      {error && <p className="text-xs text-red-500">{error}</p>}

      {originalSize != null && processedSize != null && (
        <div className="text-xs text-muted-foreground space-y-0.5">
          <p>Original: {(originalSize / 1024).toFixed(1)} KB</p>
          <p>Processed: {(processedSize / 1024).toFixed(1)} KB</p>
        </div>
      )}

      {processing ? (
        <ProgressCard
          active={processing}
          phase={progress.phase === "idle" ? "uploading" : progress.phase}
          label={t.toolSettings["watermark-text"].progressLabel}
          stage={progress.stage}
          percent={progress.percent}
          elapsed={progress.elapsed}
        />
      ) : (
        <button
          type="button"
          data-testid="watermark-text-submit"
          onClick={handleProcess}
          disabled={!hasFile || processing || !settings.text}
          className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {files.length > 1 ? `Apply Watermark (${files.length} files)` : "Apply Watermark"}
        </button>
      )}

      {/* Download is handled by ReviewPanel below for unified action dock & ad modal */}
    </div>
  );
}
