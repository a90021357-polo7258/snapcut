import { ArrowLeftRight, Code2, Download, Image as ImageIcon, Loader2, Sparkles, Upload } from "lucide-react";
import { useState } from "react";
import { formatHeaders } from "@/lib/api";
import { useBase64Store, type Base64Result } from "@/stores/base64-store";
import { useFileStore } from "@/stores/file-store";

const OUTPUT_FORMATS = [
  { value: "original", label: "Original Format" },
  { value: "png", label: "PNG" },
  { value: "jpeg", label: "JPEG" },
  { value: "webp", label: "WebP" },
] as const;

export function ImageToBase64Settings() {
  const { files, setFiles } = useFileStore();
  const {
    mode,
    setMode,
    processing,
    setProcessing,
    setProgress,
    addResult,
    addError,
    reset,
    decodeInput,
    setDecodeInput,
    setDecodedResult,
    setDecodeError,
  } = useBase64Store();

  const [outputFormat, setOutputFormat] = useState("original");
  const [quality, setQuality] = useState(85);
  const [maxWidth, setMaxWidth] = useState(0);
  const [maxHeight, setMaxHeight] = useState(0);
  const [error, setError] = useState<string | null>(null);

  // Client-side on-device encoding fallback
  const encodeOnDevice = async (file: File): Promise<Base64Result> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async () => {
        const rawDataUrl = reader.result as string;
        const img = new Image();
        img.onload = () => {
          let targetW = img.naturalWidth;
          let targetH = img.naturalHeight;

          // Apply dimension caps if specified
          if (maxWidth > 0 && targetW > maxWidth) {
            targetH = Math.round((targetH * maxWidth) / targetW);
            targetW = maxWidth;
          }
          if (maxHeight > 0 && targetH > maxHeight) {
            targetW = Math.round((targetW * maxHeight) / targetH);
            targetH = maxHeight;
          }

          let finalDataUrl = rawDataUrl;
          let mimeType = file.type || "image/png";

          if (outputFormat !== "original" || targetW !== img.naturalWidth || targetH !== img.naturalHeight) {
            const canvas = document.createElement("canvas");
            canvas.width = targetW;
            canvas.height = targetH;
            const ctx = canvas.getContext("2d");
            if (ctx) {
              ctx.drawImage(img, 0, 0, targetW, targetH);
              mimeType = outputFormat === "jpeg" ? "image/jpeg" : outputFormat === "webp" ? "image/webp" : "image/png";
              finalDataUrl = canvas.toDataURL(mimeType, quality / 100);
            }
          }

          const base64Part = finalDataUrl.split(",")[1] || "";
          const origSize = file.size;
          const encodedSize = Math.round(base64Part.length * 0.75);
          const overhead = origSize > 0 ? Math.round(((base64Part.length - origSize) / origSize) * 100) : 33;

          resolve({
            filename: file.name,
            mimeType,
            width: targetW,
            height: targetH,
            originalSize: origSize,
            encodedSize: base64Part.length,
            overheadPercent: overhead,
            base64: base64Part,
            dataUri: finalDataUrl,
          });
        };
        img.onerror = () => reject(new Error("Failed to parse image for encoding"));
        img.src = rawDataUrl;
      };
      reader.onerror = () => reject(new Error("Failed to read file"));
      reader.readAsDataURL(file);
    });
  };

  const handleProcess = async () => {
    if (files.length === 0) return;

    setProcessing(true);
    setError(null);
    reset();
    setProcessing(true);

    const settings = JSON.stringify({ outputFormat, quality, maxWidth, maxHeight });

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      setProgress({ completed: i, total: files.length, currentFile: file.name });

      try {
        const formData = new FormData();
        formData.append("files", file);
        formData.append("settings", settings);

        const res = await fetch("/api/v1/tools/image/image-to-base64", {
          method: "POST",
          headers: formatHeaders(),
          body: formData,
        });

        if (res.ok) {
          const data = await res.json();
          for (const r of data.results) addResult(r);
          for (const e of data.errors) addError(e);
        } else {
          // Transparent on-device fallback!
          const onDeviceRes = await encodeOnDevice(file);
          addResult(onDeviceRes);
        }
      } catch {
        // Fallback to browser-first
        try {
          const onDeviceRes = await encodeOnDevice(file);
          addResult(onDeviceRes);
        } catch (err) {
          addError({
            filename: file.name,
            error: err instanceof Error ? err.message : "Failed to convert",
          });
        }
      }
    }

    setProgress(null);
    setProcessing(false);
  };

  // Decode Base64 to Image
  const handleDecode = () => {
    if (!decodeInput.trim()) return;
    try {
      let dataUrl = decodeInput.trim();
      if (!dataUrl.startsWith("data:")) {
        // Assume PNG if raw base64 string provided
        dataUrl = `data:image/png;base64,${dataUrl}`;
      }

      const img = new Image();
      img.onload = () => {
        // Calculate rough bytes
        const base64Data = dataUrl.split(",")[1] || "";
        const bytes = Math.round(base64Data.length * 0.75);
        const matchMime = dataUrl.match(/^data:([^;]+);/);
        const mime = matchMime ? matchMime[1] : "image/png";

        setDecodedResult({
          dataUrl,
          mimeType: mime,
          width: img.naturalWidth,
          height: img.naturalHeight,
          sizeBytes: bytes,
        });
      };
      img.onerror = () => {
        setDecodeError("Invalid Base64 or corrupt image data.");
      };
      img.src = dataUrl;
    } catch (err) {
      setDecodeError("Failed to decode image string.");
    }
  };

  const handleLoadSampleString = () => {
    // 16x16 emerald sample dot
    const sample = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2NCIgaGVpZ2h0PSI2NCI+PGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMjgiIGZpbGw9IiMxMGI5ODEiIHN0cm9rZT0iIzA0Nzg1NyIgc3Ryb2tlLXdpZHRoPSI0Ii8+PC9zdmc+";
    setDecodeInput(sample);
  };

  const hasFiles = files.length > 0;
  const showQuality = outputFormat === "jpeg" || outputFormat === "webp";

  return (
    <div className="space-y-4 pb-28">
      {/* Bidirectional Conversion Switch */}
      <div className="flex gap-1 rounded-xl bg-muted/60 p-1 border border-border">
        <button
          type="button"
          onClick={() => setMode("encode")}
          className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
            mode === "encode"
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <ImageIcon className="w-3.5 h-3.5" />
          <span>Image &rarr; Base64</span>
        </button>
        <button
          type="button"
          onClick={() => setMode("decode")}
          className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
            mode === "decode"
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Code2 className="w-3.5 h-3.5" />
          <span>Base64 &rarr; Image</span>
        </button>
      </div>

      {mode === "encode" ? (
        <>
          {/* Output Format */}
          <div>
            <span className="text-xs font-semibold text-muted-foreground">Output Format</span>
            <p className="text-[10px] text-muted-foreground mb-1.5">
              Optimized MIME header before Data URI encoding
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {OUTPUT_FORMATS.map((fmt) => (
                <button
                  key={fmt.value}
                  type="button"
                  onClick={() => setOutputFormat(fmt.value)}
                  className={`px-3 py-2 rounded-xl text-xs font-medium border text-center transition-all ${
                    outputFormat === fmt.value
                      ? "bg-primary text-primary-foreground border-primary shadow-sm"
                      : "bg-card text-muted-foreground border-border hover:bg-muted"
                  }`}
                >
                  {fmt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quality slider */}
          {showQuality && (
            <div>
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="b64-quality" className="text-xs font-semibold text-muted-foreground">
                  Quality
                </label>
                <span className="text-xs font-mono text-foreground">{quality}%</span>
              </div>
              <input
                id="b64-quality"
                type="range"
                min={10}
                max={100}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full accent-primary"
              />
              <p className="text-[10px] text-muted-foreground mt-0.5">Lower quality drastically shortens Base64 strings</p>
            </div>
          )}

          {/* Dimension Constraints */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label htmlFor="b64-max-width" className="text-[11px] font-semibold text-muted-foreground">
                Max Width (px)
              </label>
              <input
                id="b64-max-width"
                type="number"
                min={0}
                value={maxWidth}
                onChange={(e) => setMaxWidth(Math.max(0, Number(e.target.value)))}
                placeholder="0 = unlimited"
                className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-1.5 text-xs text-foreground outline-none"
              />
            </div>
            <div>
              <label htmlFor="b64-max-height" className="text-[11px] font-semibold text-muted-foreground">
                Max Height (px)
              </label>
              <input
                id="b64-max-height"
                type="number"
                min={0}
                value={maxHeight}
                onChange={(e) => setMaxHeight(Math.max(0, Number(e.target.value)))}
                placeholder="0 = unlimited"
                className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-1.5 text-xs text-foreground outline-none"
              />
            </div>
          </div>

          {/* Process Button */}
          <button
            type="button"
            data-testid="base64-submit"
            onClick={handleProcess}
            disabled={!hasFiles || processing}
            className="w-full py-3 rounded-xl bg-primary text-primary-foreground text-xs font-bold shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 hover:bg-primary/90 transition-all active:scale-98"
          >
            {processing && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
            {processing
              ? "Converting to Data URI..."
              : `Encode to Base64${files.length > 1 ? ` (${files.length} Files)` : ""}`}
          </button>
        </>
      ) : (
        /* Decode Mode Settings */
        <div className="space-y-3">
          <div>
            <div className="flex justify-between items-center mb-1">
              <label htmlFor="b64-decode-input" className="text-xs font-semibold text-muted-foreground">
                Base64 String or Data URI
              </label>
              <button
                type="button"
                onClick={handleLoadSampleString}
                className="text-[11px] text-primary hover:underline"
              >
                Insert Sample
              </button>
            </div>
            <textarea
              id="b64-decode-input"
              rows={6}
              value={decodeInput}
              onChange={(e) => setDecodeInput(e.target.value)}
              placeholder="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA..."
              className="w-full rounded-xl border border-border bg-black/60 font-mono text-[11px] text-emerald-400 p-2.5 outline-none focus:border-primary"
            />
          </div>

          <button
            type="button"
            onClick={handleDecode}
            disabled={!decodeInput.trim()}
            className="w-full py-3 rounded-xl bg-primary text-primary-foreground text-xs font-bold shadow-md disabled:opacity-50 flex items-center justify-center gap-2 hover:bg-primary/90 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Decode & Restore Image</span>
          </button>
        </div>
      )}

      {error && <p className="text-xs text-destructive p-2.5 rounded-lg bg-destructive/10 border border-destructive/20">{error}</p>}
    </div>
  );
}
