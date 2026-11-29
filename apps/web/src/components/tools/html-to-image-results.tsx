import { Check, Download, Eye, Globe, Loader2, Sparkles, RefreshCw, ZoomIn } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "@/contexts/i18n-context";
import { useHtmlToImageStore } from "@/stores/html-to-image-store";
import { useFileStore } from "@/stores/file-store";
import { formatFileSize } from "@/lib/download";

export function HtmlToImageResults() {
  const store = useHtmlToImageStore();
  const { files } = useFileStore();
  const { t } = useTranslation();
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [viewMode, setViewMode] = useState<"live" | "captured">("live");

  // Load HTML content if a file was uploaded from standard ToolDropzone
  useEffect(() => {
    if (files && files.length > 0) {
      const firstFile = files[0];
      if (
        firstFile.type === "text/html" ||
        firstFile.name.endsWith(".html") ||
        firstFile.name.endsWith(".htm") ||
        firstFile.type.startsWith("text/")
      ) {
        firstFile
          .text()
          .then((text) => {
            if (text.trim()) {
              store.setHtmlContent(text);
            }
          })
          .catch(console.error);
      }
    }
  }, [files, store.setHtmlContent]);

  // Keep live sandbox synchronized with store.htmlContent
  useEffect(() => {
    if (store.mode === "html" && iframeRef.current) {
      const doc = iframeRef.current.contentDocument;
      if (doc) {
        doc.open();
        doc.write(`
          <!DOCTYPE html>
          <html>
            <head>
              <meta charset="utf-8" />
              <meta name="viewport" content="width=device-width, initial-scale=1.0" />
              <style>
                body {
                  margin: 0;
                  padding: 16px;
                  background: transparent;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  min-height: 100vh;
                  box-sizing: border-box;
                }
              </style>
            </head>
            <body>
              ${store.htmlContent}
            </body>
          </html>
        `);
        doc.close();
      }
    }
  }, [store.htmlContent, store.mode]);

  // Switch to captured view when capture completes
  useEffect(() => {
    if (store.resultUrl) {
      setViewMode("captured");
    }
  }, [store.resultUrl]);

  const handleDownload = () => {
    if (!store.resultUrl) return;
    const a = document.createElement("a");
    a.href = store.resultUrl;
    a.download = `rendered-capture-${Date.now()}.${store.format}`;
    a.click();
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto p-4 space-y-4 pb-28">
      {/* Studio Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-card border border-border shadow-sm">
        {/* macOS Window Controls Decorator */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-1">
            <div className="w-3 h-3 rounded-full bg-rose-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
          </div>
          <div className="h-4 w-px bg-border" />
          <span className="text-xs font-semibold text-foreground">
            {store.mode === "html" ? "Interactive Web Sandbox" : `Live Webpage: ${store.url || "Ready"}`}
          </span>
          <span className="text-[10px] font-mono text-muted-foreground px-2 py-0.5 rounded bg-muted">
            {store.viewportWidth} &times; {store.viewportHeight}
          </span>
        </div>

        {/* View Toggle Tabs */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewMode("live")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              viewMode === "live"
                ? "bg-primary text-primary-foreground shadow"
                : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Live Preview</span>
          </button>

          {store.resultUrl && (
            <button
              type="button"
              onClick={() => setViewMode("captured")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                viewMode === "captured"
                  ? "bg-primary text-primary-foreground shadow"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>Captured High-Res</span>
            </button>
          )}

          {store.resultUrl && (
            <button
              type="button"
              onClick={handleDownload}
              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-all flex items-center gap-1.5 shadow"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download {store.format.toUpperCase()}</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Sandbox Canvas & Captured Results Area */}
      <div className="flex-1 min-h-[500px] rounded-2xl border border-border bg-black/40 overflow-hidden relative shadow-inner flex flex-col items-center justify-center p-4">
        {store.capturing && (
          <div className="absolute inset-0 bg-background/80 backdrop-blur-md z-30 flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-10 h-10 text-primary animate-spin" />
            <p className="text-sm font-semibold text-foreground">Generating 2x Retina Raster Image...</p>
            <p className="text-xs text-muted-foreground">Rasterizing DOM elements and vector assets to Canvas</p>
          </div>
        )}

        {viewMode === "captured" && store.resultUrl ? (
          <div className="flex flex-col items-center justify-center gap-4 w-full h-full">
            <div className="relative max-w-full max-h-[480px] rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-black/60 group">
              <img
                src={store.resultUrl}
                alt="Captured high resolution screenshot"
                className="w-full h-full object-contain max-h-[480px]"
              />
              <div className="absolute bottom-2 right-2 bg-black/80 backdrop-blur px-2.5 py-1 rounded-md text-[10px] text-white font-mono flex items-center gap-2">
                <span>{store.resultSize ? formatFileSize(store.resultSize) : ""}</span>
                <span className="text-emerald-400 font-bold">2X RETINA</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setViewMode("live")}
                className="px-4 py-2 rounded-xl bg-muted text-xs font-semibold hover:bg-muted/80 text-foreground transition-all flex items-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Return to Live Editor</span>
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="px-5 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:bg-primary/90 transition-all flex items-center gap-2 shadow-lg active:scale-95"
              >
                <Download className="w-4 h-4" />
                <span>Download {store.format.toUpperCase()} Snapshot</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center">
            {store.mode === "html" ? (
              <iframe
                ref={iframeRef}
                title="Live HTML Sandbox"
                className="w-full h-full min-h-[480px] border-0 rounded-xl bg-transparent"
                sandbox="allow-scripts"
              />
            ) : (
              <div className="w-full h-full min-h-[480px] flex flex-col items-center justify-center gap-3 text-center p-8 bg-card/40 rounded-xl border border-dashed border-border">
                <Globe className="w-12 h-12 text-primary/60 animate-pulse" />
                <div className="space-y-1">
                  <p className="text-base font-semibold text-foreground">
                    {store.url ? store.url : "Web URL Mode"}
                  </p>
                  <p className="text-xs text-muted-foreground max-w-sm">
                    Enter any public URL on the left panel, choose viewport resolution, and click "Capture" to render via headless browser.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
