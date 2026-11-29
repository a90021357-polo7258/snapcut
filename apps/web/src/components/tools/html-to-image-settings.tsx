import { Code2, Globe, Layout, Loader2, Sparkles, Smartphone, Tablet, Monitor } from "lucide-react";
import { useCallback } from "react";
import { useTranslation } from "@/contexts/i18n-context";
import { useHtmlToImageStore, HTML_TEMPLATES } from "@/stores/html-to-image-store";

export function HtmlToImageSettings() {
  const store = useHtmlToImageStore();
  const { t } = useTranslation();
  const ts = t.toolSettings["html-to-image"] || {
    modeUrl: "Web URL",
    modeHtml: "HTML Code",
    url: "Target URL",
    urlPlaceholder: "https://example.com",
    format: "Output Format",
    quality: "Quality",
    devicePreset: "Device Preset",
    viewportWidth: "Width (px)",
    viewportHeight: "Height (px)",
  };

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      store.capture();
    },
    [store],
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-4 pb-28">
      {/* Mode Switch: HTML Editor vs Web URL */}
      <div className="flex gap-1 rounded-xl bg-muted/60 p-1 border border-border">
        <button
          type="button"
          onClick={() => store.setMode("html")}
          className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
            store.mode === "html"
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Code2 className="w-3.5 h-3.5" />
          <span>HTML/CSS Editor</span>
        </button>
        <button
          type="button"
          onClick={() => store.setMode("url")}
          className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
            store.mode === "url"
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Globe className="w-3.5 h-3.5" />
          <span>Live URL</span>
        </button>
      </div>

      {/* HTML Mode: Templates & Code Input */}
      {store.mode === "html" && (
        <div className="space-y-3">
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-semibold text-muted-foreground flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-primary" />
                <span>Showcase Template</span>
              </label>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {(Object.keys(HTML_TEMPLATES) as Array<keyof typeof HTML_TEMPLATES>).map((key) => {
                const tpl = HTML_TEMPLATES[key];
                const isSelected = store.selectedTemplate === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => store.setTemplate(key)}
                    className={`p-2 rounded-lg text-start border text-[11px] font-medium transition-all ${
                      isSelected
                        ? "bg-primary/10 border-primary text-primary font-semibold shadow-sm"
                        : "bg-card border-border text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    }`}
                  >
                    <span className="truncate block">{tpl.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="html-code-input" className="mb-1 block text-xs font-semibold text-muted-foreground">
              HTML / Inline CSS Code
            </label>
            <textarea
              id="html-code-input"
              rows={8}
              value={store.htmlContent}
              onChange={(e) => store.setHtmlContent(e.target.value)}
              className="w-full rounded-xl border border-border bg-black/60 font-mono text-xs text-emerald-400 p-3 leading-relaxed focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary shadow-inner"
              placeholder="<div>Enter custom HTML...</div>"
            />
          </div>
        </div>
      )}

      {/* URL Mode: Target Web Address */}
      {store.mode === "url" && (
        <div>
          <label htmlFor="html-to-image-url" className="mb-1 block text-xs font-semibold text-muted-foreground">
            Web Page Address
          </label>
          <input
            id="html-to-image-url"
            type="url"
            value={store.url}
            onChange={(e) => store.setUrl(e.target.value)}
            placeholder="https://news.ycombinator.com"
            className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      )}

      {/* Viewport Presets */}
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-muted-foreground flex items-center gap-1">
          <Layout className="w-3 h-3" />
          <span>Device Viewport</span>
        </label>
        <div className="grid grid-cols-4 gap-1.5">
          <button
            type="button"
            onClick={() => store.setDevicePreset("desktop")}
            className={`p-1.5 rounded-lg border text-center text-xs font-medium flex flex-col items-center gap-1 transition-all ${
              store.devicePreset === "desktop"
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-muted text-muted-foreground border-border hover:text-foreground"
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span className="text-[10px]">Desktop</span>
          </button>
          <button
            type="button"
            onClick={() => store.setDevicePreset("tablet")}
            className={`p-1.5 rounded-lg border text-center text-xs font-medium flex flex-col items-center gap-1 transition-all ${
              store.devicePreset === "tablet"
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-muted text-muted-foreground border-border hover:text-foreground"
            }`}
          >
            <Tablet className="w-3.5 h-3.5" />
            <span className="text-[10px]">Tablet</span>
          </button>
          <button
            type="button"
            onClick={() => store.setDevicePreset("mobile")}
            className={`p-1.5 rounded-lg border text-center text-xs font-medium flex flex-col items-center gap-1 transition-all ${
              store.devicePreset === "mobile"
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-muted text-muted-foreground border-border hover:text-foreground"
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span className="text-[10px]">Mobile</span>
          </button>
          <button
            type="button"
            onClick={() => store.setDevicePreset("custom")}
            className={`p-1.5 rounded-lg border text-center text-xs font-medium flex flex-col items-center gap-1 transition-all ${
              store.devicePreset === "custom"
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-muted text-muted-foreground border-border hover:text-foreground"
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span className="text-[10px]">Custom</span>
          </button>
        </div>

        {store.devicePreset === "custom" && (
          <div className="grid grid-cols-2 gap-2 mt-2">
            <div>
              <span className="text-[10px] text-muted-foreground">Width</span>
              <input
                type="number"
                value={store.viewportWidth}
                onChange={(e) => store.setViewportWidth(Number(e.target.value))}
                className="w-full mt-0.5 px-2.5 py-1.5 rounded-lg border border-border bg-background text-xs"
              />
            </div>
            <div>
              <span className="text-[10px] text-muted-foreground">Height</span>
              <input
                type="number"
                value={store.viewportHeight}
                onChange={(e) => store.setViewportHeight(Number(e.target.value))}
                className="w-full mt-0.5 px-2.5 py-1.5 rounded-lg border border-border bg-background text-xs"
              />
            </div>
          </div>
        )}
      </div>

      {/* Output Format & Quality */}
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label htmlFor="html-format-select" className="mb-1 block text-xs font-semibold text-muted-foreground">
            Format
          </label>
          <select
            id="html-format-select"
            value={store.format}
            onChange={(e) => store.setFormat(e.target.value as "jpg" | "png" | "webp")}
            className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none"
          >
            <option value="png">PNG (Lossless 2x)</option>
            <option value="webp">WebP (Lightweight)</option>
            <option value="jpg">JPG (Standard)</option>
          </select>
        </div>

        <div>
          <div className="flex justify-between items-center mb-1">
            <label htmlFor="html-quality-slider" className="text-xs font-semibold text-muted-foreground">
              Quality
            </label>
            <span className="text-[10px] font-mono text-foreground">{store.quality}%</span>
          </div>
          <input
            id="html-quality-slider"
            type="range"
            min={50}
            max={100}
            value={store.quality}
            onChange={(e) => store.setQuality(Number(e.target.value))}
            className="w-full mt-2"
          />
        </div>
      </div>

      {store.error && (
        <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-xs">
          {store.error}
        </div>
      )}

      {/* Primary Capture Action */}
      <button
        type="submit"
        disabled={store.capturing}
        className="w-full py-3 rounded-xl bg-primary text-primary-foreground text-xs font-bold shadow-md hover:bg-primary/90 transition-all flex items-center justify-center gap-2 active:scale-98 disabled:opacity-50"
      >
        {store.capturing ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Rendering 2x High-Res Canvas...</span>
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4" />
            <span>Capture 2x High-Res Image</span>
          </>
        )}
      </button>
    </form>
  );
}
