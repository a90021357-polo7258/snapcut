import { motion } from "framer-motion";
import { FlipHorizontal, FlipVertical, Minus, Plus, RotateCcw, RotateCw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ProgressCard } from "@/components/common/progress-card";
import { useToolProcessor } from "@/hooks/use-tool-processor";
import { cn } from "@/lib/utils";
import { useFileStore } from "@/stores/file-store";

export interface PreviewTransform {
  rotate: number;
  flipH: boolean;
  flipV: boolean;
}

export interface RotateControlsProps {
  settings?: Record<string, unknown>;
  onChange?: (settings: Record<string, unknown>) => void;
  onPreviewTransform?: (transform: PreviewTransform) => void;
  resetSignal?: number;
}

export function RotateControls({
  settings: initialSettings,
  onChange,
  onPreviewTransform,
  resetSignal,
}: RotateControlsProps) {
  // Quick rotation in 90° steps: 0, 90, 180, 270
  const [rotation, setRotation] = useState(0);
  // Fine straighten adjustment: -45 to +45
  const [straighten, setStraighten] = useState(0);
  const [flipH, setFlipH] = useState(false);
  const [flipV, setFlipV] = useState(false);

  const initializedRef = useRef(false);
  useEffect(() => {
    if (!initialSettings || initializedRef.current) return;
    initializedRef.current = true;
    if (initialSettings.angle != null) setRotation(Number(initialSettings.angle));
    if (initialSettings.horizontal != null) setFlipH(Boolean(initialSettings.horizontal));
    if (initialSettings.vertical != null) setFlipV(Boolean(initialSettings.vertical));
  }, [initialSettings]);

  const totalAngle = rotation + straighten;

  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  });

  // Report settings on change
  useEffect(() => {
    const backendAngle = ((totalAngle % 360) + 360) % 360;
    onChangeRef.current?.({ angle: backendAngle, horizontal: flipH, vertical: flipV });
  }, [totalAngle, flipH, flipV]);

  // Emit preview transform on every change
  useEffect(() => {
    onPreviewTransform?.({ rotate: totalAngle, flipH, flipV });
  }, [totalAngle, flipH, flipV, onPreviewTransform]);

  // Reset controls when resetSignal increments
  useEffect(() => {
    if (resetSignal !== undefined && resetSignal > 0) {
      setRotation(0);
      setStraighten(0);
      setFlipH(false);
      setFlipV(false);
    }
  }, [resetSignal]);

  // Display angle normalized to 0-359
  const displayAngle = ((totalAngle % 360) + 360) % 360;

  const [angleInput, setAngleInput] = useState(String(displayAngle));
  const prevDisplayAngle = useRef(displayAngle);
  if (prevDisplayAngle.current !== displayAngle) {
    prevDisplayAngle.current = displayAngle;
    setAngleInput(String(displayAngle));
  }

  const rotateLeft = () => setRotation((r) => r - 90);
  const rotateRight = () => setRotation((r) => r + 90);

  const commitAngleInput = () => {
    const parsed = Number.parseInt(angleInput, 10);
    if (!Number.isNaN(parsed)) {
      const normalized = ((parsed % 360) + 360) % 360;
      setAngleInput(String(normalized));
      setRotation(normalized - straighten);
    } else {
      setAngleInput(String(displayAngle));
    }
  };

  const hasChanges = totalAngle !== 0 || flipH || flipV;

  const handleReset = () => {
    setRotation(0);
    setStraighten(0);
    setFlipH(false);
    setFlipV(false);
  };

  return (
    <div className="space-y-4">
      {/* Quick rotate presets */}
      <div>
        <p className="text-xs font-medium text-muted-foreground">Rotate</p>
        <div className="flex gap-1.5 mt-1">
          <motion.button
            type="button"
            data-testid="rotate-left"
            onClick={rotateLeft}
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 450, damping: 28 }}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-muted/70 text-muted-foreground hover:bg-background hover:text-[#FF4200] hover:shadow-2xs border border-transparent hover:border-[#FF4200]/25 transition-colors text-xs font-medium cursor-pointer shadow-2xs"
            title="Rotate 90° counter-clockwise"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            -90°
          </motion.button>
          <motion.button
            type="button"
            onClick={() => setRotation((r) => r + 180)}
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 450, damping: 28 }}
            className="flex-1 flex items-center justify-center py-2 rounded-xl bg-muted/70 text-muted-foreground hover:bg-background hover:text-[#FF4200] hover:shadow-2xs border border-transparent hover:border-[#FF4200]/25 transition-colors text-xs font-medium cursor-pointer shadow-2xs"
            title="Rotate 180°"
          >
            180°
          </motion.button>
          <motion.button
            type="button"
            data-testid="rotate-right"
            onClick={rotateRight}
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 450, damping: 28 }}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-muted/70 text-muted-foreground hover:bg-background hover:text-[#FF4200] hover:shadow-2xs border border-transparent hover:border-[#FF4200]/25 transition-colors text-xs font-medium cursor-pointer shadow-2xs"
            title="Rotate 90° clockwise"
          >
            +90°
            <RotateCw className="h-3.5 w-3.5" />
          </motion.button>
        </div>
      </div>

      {/* Custom angle */}
      <div>
        <p className="text-xs font-medium text-muted-foreground">Angle</p>
        <div className="flex items-center justify-center gap-1.5 mt-1">
          <motion.button
            type="button"
            onClick={() => setRotation((r) => r - 1)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            className="p-2 rounded-xl border border-border/80 bg-background text-muted-foreground hover:text-foreground hover:border-slate-400 shadow-2xs transition-colors cursor-pointer"
            title="Decrease 1°"
          >
            <Minus className="h-3.5 w-3.5" />
          </motion.button>
          <div className="relative flex items-center">
            <input
              type="text"
              inputMode="numeric"
              value={angleInput}
              onChange={(e) => setAngleInput(e.target.value)}
              onBlur={commitAngleInput}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  commitAngleInput();
                }
              }}
              className="w-16 text-center text-sm font-mono font-medium tabular-nums py-1.5 rounded-lg bg-background border border-border focus:outline-none focus:border-[#FF4200] focus:ring-1 focus:ring-[#FF4200]/20 pe-4"
            />
            <span className="absolute right-2 text-sm font-mono text-muted-foreground pointer-events-none">
              °
            </span>
          </div>
          <motion.button
            type="button"
            onClick={() => setRotation((r) => r + 1)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            className="p-2 rounded-xl border border-border/80 bg-background text-muted-foreground hover:text-foreground hover:border-slate-400 shadow-2xs transition-colors cursor-pointer"
            title="Increase 1°"
          >
            <Plus className="h-3.5 w-3.5" />
          </motion.button>
        </div>
      </div>

      {/* Straighten */}
      <div>
        <div className="flex justify-between items-center">
          <label htmlFor="rotate-straighten" className="text-xs font-medium text-muted-foreground">
            Straighten
          </label>
          <span className="text-xs font-mono tabular-nums text-muted-foreground">
            {straighten > 0 ? "+" : ""}
            {straighten}°
          </span>
        </div>
        <input
          id="rotate-straighten"
          type="range"
          min={-45}
          max={45}
          step={0.5}
          value={straighten}
          onChange={(e) => setStraighten(Number(e.target.value))}
          className="w-full mt-1 accent-[#FF4200]"
        />
        <div className="flex justify-between text-[10px] text-muted-foreground mt-0.5 font-mono">
          <span>-45°</span>
          <span>0°</span>
          <span>+45°</span>
        </div>
      </div>

      {/* Flip buttons */}
      <div>
        <p className="text-xs font-medium text-muted-foreground">Flip</p>
        <div className="flex gap-2 mt-1">
          <motion.button
            type="button"
            data-testid="rotate-flip-h"
            onClick={() => setFlipH(!flipH)}
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 450, damping: 28 }}
            className={cn(
              "flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer shadow-2xs",
              flipH
                ? "bg-slate-900 dark:bg-white text-white dark:text-slate-950 shadow-xs"
                : "bg-muted/70 text-muted-foreground hover:bg-background hover:text-[#FF4200] hover:shadow-2xs border border-transparent hover:border-[#FF4200]/25",
            )}
          >
            <FlipHorizontal className="h-3.5 w-3.5" />
            Horizontal
          </motion.button>
          <motion.button
            type="button"
            data-testid="rotate-flip-v"
            onClick={() => setFlipV(!flipV)}
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 450, damping: 28 }}
            className={cn(
              "flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer shadow-2xs",
              flipV
                ? "bg-slate-900 dark:bg-white text-white dark:text-slate-950 shadow-xs"
                : "bg-muted/70 text-muted-foreground hover:bg-background hover:text-[#FF4200] hover:shadow-2xs border border-transparent hover:border-[#FF4200]/25",
            )}
          >
            <FlipVertical className="h-3.5 w-3.5" />
            Vertical
          </motion.button>
        </div>
      </div>

      {/* Reset all */}
      {hasChanges && (
        <button
          type="button"
          onClick={handleReset}
          className="w-full text-xs text-muted-foreground hover:text-foreground py-1"
        >
          Reset all changes
        </button>
      )}
    </div>
  );
}

interface RotateSettingsProps {
  onPreviewTransform?: (transform: PreviewTransform) => void;
}

export function RotateSettings({ onPreviewTransform }: RotateSettingsProps) {
  const { files } = useFileStore();
  const { processFiles, processAllFiles, processing, error, progress } = useToolProcessor("rotate");

  const [settings, setSettings] = useState<Record<string, unknown>>({});
  const [resetSignal, setResetSignal] = useState(0);

  // Reset controls after successful processing
  const prevProcessing = useRef(processing);
  useEffect(() => {
    if (prevProcessing.current && !processing && !error) {
      setResetSignal((s) => s + 1);
    }
    prevProcessing.current = processing;
  }, [processing, error]);

  const handleProcess = () => {
    if (files.length > 1) {
      processAllFiles(files, settings);
    } else {
      processFiles(files, settings);
    }
  };

  const hasFile = files.length > 0;
  const hasChanges =
    (settings.angle !== undefined && settings.angle !== 0) ||
    settings.horizontal === true ||
    settings.vertical === true;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (hasFile && hasChanges && !processing) handleProcess();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <RotateControls
        onChange={setSettings}
        onPreviewTransform={onPreviewTransform}
        resetSignal={resetSignal}
      />

      {/* Error */}
      {error && <p className="text-xs text-red-500">{error}</p>}

      {/* Process */}
      {processing ? (
        <ProgressCard
          active={processing}
          phase={progress.phase === "idle" ? "uploading" : progress.phase}
          label="Applying"
          stage={progress.stage}
          percent={progress.percent}
          elapsed={progress.elapsed}
        />
      ) : (
        <button
          type="submit"
          data-testid="rotate-submit"
          disabled={!hasFile || !hasChanges || processing}
          className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {files.length > 1 ? `Apply (${files.length} files)` : "Apply"}
        </button>
      )}
    </form>
  );
}
