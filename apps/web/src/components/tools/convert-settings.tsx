import { Download, Minus, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ProgressCard } from "@/components/common/progress-card";
import { useTranslation } from "@/contexts/i18n-context";
import { useToolProcessor } from "@/hooks/use-tool-processor";
import { format } from "@/lib/format";
import { useFileStore } from "@/stores/file-store";

const OUTPUT_FORMATS = [
  "jpg",
  "png",
  "webp",
  "avif",
  "tiff",
  "gif",
  "heic",
  "heif",
  "jxl",
  "bmp",
  "ico",
  "jp2",
  "qoi",
  "ppm",
  "eps",
  "tga",
] as const;
const LOSSY_FORMATS = ["jpg", "jpeg", "webp", "avif", "heic", "heif", "jxl", "jp2"];

const FORMAT_LABELS: Record<string, string> = {
  jpg: "JPG",
  png: "PNG",
  webp: "WebP",
  avif: "AVIF",
  tiff: "TIFF",
  gif: "GIF",
  heic: "HEIC",
  heif: "HEIF",
  jxl: "JXL",
  bmp: "BMP",
  ico: "ICO",
  jp2: "JP2",
  qoi: "QOI",
  ppm: "PPM",
  eps: "EPS",
  tga: "TGA",
};

export interface ConvertControlsProps {
  settings?: Record<string, unknown>;
  onChange?: (settings: Record<string, unknown>) => void;
}

export function ConvertControls({ settings: initialSettings, onChange }: ConvertControlsProps) {
  const { t } = useTranslation();
  const [format, setFormat] = useState<string>("png");
  const [quality, setQuality] = useState(85);

  const initializedRef = useRef(false);
  useEffect(() => {
    if (!initialSettings || initializedRef.current) return;
    initializedRef.current = true;
    if (initialSettings.format != null) setFormat(String(initialSettings.format));
    if (initialSettings.quality != null) setQuality(Number(initialSettings.quality));
  }, [initialSettings]);

  const isLossy = LOSSY_FORMATS.includes(format);

  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  });

  useEffect(() => {
    const settings: Record<string, unknown> = { format };
    if (isLossy) {
      settings.quality = quality;
    }
    onChangeRef.current?.(settings);
  }, [format, quality, isLossy]);

  const QUICK_FORMATS = ["webp", "png", "jpg", "avif"];

  return (
    <div className="space-y-4">
      {/* Quick format segment bar */}
      <div>
        <label className="text-xs text-muted-foreground mb-1.5 block">
          {t.toolSettings.convert.targetFormat}
        </label>
        <div className="grid grid-cols-4 gap-1 p-1 bg-muted/60 dark:bg-muted/40 rounded-xl border border-border/40">
          {QUICK_FORMATS.map((f) => {
            const isActive = format.toLowerCase() === f;
            return (
              <motion.button
                key={f}
                type="button"
                onClick={() => setFormat(f)}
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
                    layoutId="active-convert-preset-fmt"
                    className="absolute inset-0 bg-slate-900 dark:bg-white rounded-lg shadow-xs"
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{FORMAT_LABELS[f] ?? f.toUpperCase()}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Extended formats dropdown */}
        <select
          id="convert-target-format"
          value={format}
          onChange={(e) => setFormat(e.target.value)}
          className="w-full mt-2 px-2 py-1.5 rounded-lg border border-border bg-background text-xs text-foreground focus:border-[#FF4200]/50 focus:outline-hidden"
        >
          {OUTPUT_FORMATS.map((f) => (
            <option key={f} value={f}>
              {FORMAT_LABELS[f] ?? f.toUpperCase()}
            </option>
          ))}
        </select>
      </div>

      {/* Quality slider (lossy only) */}
      {isLossy && (
        <div className="space-y-1.5">
          <div className="flex justify-between items-center">
            <label htmlFor="convert-quality" className="text-xs text-muted-foreground">
              Quality
            </label>
            <div className="flex items-center gap-1.5">
              <motion.button
                type="button"
                onClick={() => setQuality((q) => Math.max(1, q - 5))}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.88 }}
                className="h-5 w-5 rounded flex items-center justify-center bg-muted/80 text-muted-foreground hover:text-[#FF4200] border border-transparent hover:border-[#FF4200]/30 transition-colors"
                title="Decrease quality (-5)"
              >
                <Minus className="h-3 w-3" />
              </motion.button>
              <span className="text-xs font-mono font-medium text-foreground w-7 text-center">
                {quality}
              </span>
              <motion.button
                type="button"
                onClick={() => setQuality((q) => Math.min(100, q + 5))}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.88 }}
                className="h-5 w-5 rounded flex items-center justify-center bg-muted/80 text-muted-foreground hover:text-[#FF4200] border border-transparent hover:border-[#FF4200]/30 transition-colors"
                title="Increase quality (+5)"
              >
                <Plus className="h-3 w-3" />
              </motion.button>
            </div>
          </div>
          <input
            id="convert-quality"
            type="range"
            min={1}
            max={100}
            value={quality}
            onChange={(e) => setQuality(Number(e.target.value))}
            className="w-full accent-[#FF4200]"
          />
        </div>
      )}
    </div>
  );
}

export function ConvertSettings() {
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
  } = useToolProcessor("convert");
  const [settings, setSettings] = useState<Record<string, unknown>>({});

  // Detect source format from filename
  const sourceFile = files[0];
  const sourceExt = sourceFile
    ? sourceFile.name.split(".").pop()?.toLowerCase() || "unknown"
    : "none";

  const hasFile = files.length > 0;

  const handleProcess = () => {
    if (files.length > 1) {
      processAllFiles(files, settings);
    } else {
      processFiles(files, settings);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (hasFile && !processing) handleProcess();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Source format */}
      {hasFile && (
        <div>
          <p className="text-xs text-muted-foreground">{t.toolSettings.convert.sourceFormat}</p>
          <div className="mt-0.5 px-2 py-1.5 rounded bg-muted text-sm text-foreground uppercase font-mono">
            {sourceExt}
          </div>
        </div>
      )}

      <ConvertControls onChange={setSettings} />

      {/* Error */}
      {error && <p className="text-xs text-red-500">{error}</p>}

      {/* Size info */}
      {originalSize != null && processedSize != null && (
        <div className="text-xs text-muted-foreground space-y-0.5">
          <p>Original: {(originalSize / 1024).toFixed(1)} KB</p>
          <p>Processed: {(processedSize / 1024).toFixed(1)} KB</p>
        </div>
      )}

      {/* Process */}
      {processing ? (
        <ProgressCard
          active={processing}
          phase={progress.phase === "idle" ? "uploading" : progress.phase}
          label={t.toolSettings.convert.progressLabel}
          stage={progress.stage}
          percent={progress.percent}
          elapsed={progress.elapsed}
        />
      ) : (
        <button
          type="submit"
          data-testid="convert-submit"
          disabled={!hasFile || processing}
          className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {files.length > 1
            ? format(t.toolSettings.convert.submitBatch, { count: files.length })
            : t.toolSettings.convert.submit}
        </button>
      )}

      {/* Download */}
      {/* Download is handled by ReviewPanel below for unified action dock & ad modal */}
    </form>
  );
}
