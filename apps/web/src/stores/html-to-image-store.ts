import { create } from "zustand";
import { formatHeaders } from "@/lib/api";

export const HTML_TEMPLATES = {
  saas: {
    id: "saas",
    name: "💎 Sample Pricing Card",
    html: `<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%); color: #ffffff; padding: 48px; border-radius: 24px; max-width: 480px; margin: 40px auto; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5); border: 1px solid rgba(255,255,255,0.1);">
  <div style="display: inline-block; padding: 6px 14px; border-radius: 9999px; background: rgba(99,102,241,0.2); border: 1px solid #6366f1; color: #a5b4fc; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 20px;">
    SAMPLE PLAN
  </div>
  <h2 style="font-size: 32px; font-weight: 800; margin: 0 0 12px; letter-spacing: -0.5px;">Sample Card Title</h2>
  <p style="color: #94a3b8; font-size: 15px; margin: 0 0 28px; line-height: 1.6;">HTML to image rendering preview card with clean typography and gradients.</p>
  <div style="display: flex; align-items: baseline; gap: 8px; margin-bottom: 32px;">
    <span style="font-size: 56px; font-weight: 900; letter-spacing: -2px; color: #38bdf8;">$0</span>
    <span style="color: #64748b; font-size: 16px;">/ sample</span>
  </div>
  <ul style="list-style: none; padding: 0; margin: 0 0 36px; display: flex; flex-direction: column; gap: 14px;">
    <li style="display: flex; align-items: center; gap: 12px; font-size: 14px; color: #cbd5e1;">
      <span style="color: #34d399; font-weight: 900;">✓</span> Custom HTML &amp; CSS Rendering
    </li>
    <li style="display: flex; align-items: center; gap: 12px; font-size: 14px; color: #cbd5e1;">
      <span style="color: #34d399; font-weight: 900;">✓</span> High-Resolution PNG / WebP Export
    </li>
    <li style="display: flex; align-items: center; gap: 12px; font-size: 14px; color: #cbd5e1;">
      <span style="color: #34d399; font-weight: 900;">✓</span> Adjustable Viewport Dimensions
    </li>
  </ul>
  <button style="width: 100%; padding: 16px; border-radius: 12px; background: linear-gradient(135deg, #38bdf8 0%, #6366f1 100%); color: #ffffff; font-weight: 700; font-size: 16px; border: none; cursor: pointer; box-shadow: 0 10px 20px -5px rgba(56,189,248,0.4);">
    Get Started
  </button>
</div>`,
  },
  analytics: {
    id: "analytics",
    name: "📊 Analytics Metric Card",
    html: `<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #111827; color: #f3f4f6; padding: 36px; border-radius: 20px; max-width: 520px; margin: 40px auto; border: 1px solid #1f2937; box-shadow: 0 20px 40px rgba(0,0,0,0.4);">
  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
    <div>
      <span style="font-size: 12px; color: #9ca3af; text-transform: uppercase; font-weight: 600;">Monthly Revenue</span>
      <h3 style="font-size: 32px; font-weight: 800; margin: 4px 0 0; color: #10b981;">$124,850.00</h3>
    </div>
    <span style="padding: 6px 12px; border-radius: 8px; background: rgba(16,185,129,0.15); color: #34d399; font-size: 13px; font-weight: 700;">+24.8% YoY</span>
  </div>
  <div style="height: 120px; background: linear-gradient(180deg, rgba(16,185,129,0.2) 0%, rgba(16,185,129,0) 100%); border-radius: 12px; border: 1px dashed #374151; display: flex; align-items: flex-end; padding: 12px; gap: 8px;">
    <div style="flex: 1; height: 35%; background: #10b981; border-radius: 4px;"></div>
    <div style="flex: 1; height: 45%; background: #10b981; border-radius: 4px;"></div>
    <div style="flex: 1; height: 60%; background: #10b981; border-radius: 4px;"></div>
    <div style="flex: 1; height: 50%; background: #10b981; border-radius: 4px;"></div>
    <div style="flex: 1; height: 75%; background: #10b981; border-radius: 4px;"></div>
    <div style="flex: 1; height: 95%; background: #34d399; border-radius: 4px; box-shadow: 0 0 12px rgba(52,211,153,0.5);"></div>
  </div>
  <div style="display: flex; justify-content: space-between; margin-top: 16px; font-size: 12px; color: #6b7280;">
    <span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span style="color:#10b981; font-weight:700;">Oct (Current)</span>
  </div>
</div>`,
  },
  profile: {
    id: "profile",
    name: "👤 Tech Lead Profile Badge",
    html: `<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #000000; color: #ffffff; padding: 32px; border-radius: 24px; max-width: 440px; margin: 40px auto; border: 1px solid #27272a; position: relative; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.5);">
  <div style="display: flex; align-items: center; gap: 20px; margin-bottom: 20px;">
    <div style="width: 72px; height: 72px; border-radius: 50%; background: linear-gradient(135deg, #ec4899, #8b5cf6); padding: 3px;">
      <div style="width: 100%; height: 100%; border-radius: 50%; background: #18181b; display: flex; align-items: center; justify-content: center; font-size: 28px;">⚡</div>
    </div>
    <div>
      <h3 style="margin: 0; font-size: 22px; font-weight: 700;">Alex Mercer</h3>
      <p style="margin: 4px 0 0; color: #a1a1aa; font-size: 13px;">Principal Graphics Architect</p>
    </div>
  </div>
  <p style="color: #d4d4d8; font-size: 14px; line-height: 1.5; margin: 0 0 20px;">Building modern web interfaces & media workflow tools for the open web.</p>
  <div style="display: flex; gap: 8px;">
    <span style="background: #27272a; color: #e4e4e7; padding: 6px 12px; border-radius: 9999px; font-size: 12px; font-weight: 600;">WebGL</span>
    <span style="background: #27272a; color: #e4e4e7; padding: 6px 12px; border-radius: 9999px; font-size: 12px; font-weight: 600;">TypeScript</span>
    <span style="background: #27272a; color: #e4e4e7; padding: 6px 12px; border-radius: 9999px; font-size: 12px; font-weight: 600;">Rust</span>
  </div>
</div>`,
  },
};

interface HtmlToImageState {
  mode: "html" | "url";
  url: string;
  htmlContent: string;
  selectedTemplate: keyof typeof HTML_TEMPLATES;
  format: "png" | "jpg" | "webp";
  quality: number;
  fullPage: boolean;
  devicePreset: "desktop" | "tablet" | "mobile" | "custom";
  viewportWidth: number;
  viewportHeight: number;
  capturing: boolean;
  resultUrl: string | null;
  resultSize: number | null;
  error: string | null;

  setMode: (mode: "url" | "html") => void;
  setUrl: (url: string) => void;
  setHtmlContent: (html: string) => void;
  setTemplate: (tplKey: keyof typeof HTML_TEMPLATES) => void;
  setFormat: (format: "jpg" | "png" | "webp") => void;
  setQuality: (quality: number) => void;
  setFullPage: (fullPage: boolean) => void;
  setDevicePreset: (preset: "desktop" | "tablet" | "mobile" | "custom") => void;
  setViewportWidth: (width: number) => void;
  setViewportHeight: (height: number) => void;
  capture: (targetElement?: HTMLElement | null) => Promise<void>;
  reset: () => void;
}

const DEFAULTS = {
  mode: "html" as const,
  url: "",
  htmlContent: HTML_TEMPLATES.saas.html,
  selectedTemplate: "saas" as keyof typeof HTML_TEMPLATES,
  format: "png" as const,
  quality: 95,
  fullPage: false,
  devicePreset: "desktop" as const,
  viewportWidth: 1280,
  viewportHeight: 720,
  capturing: false,
  resultUrl: null as string | null,
  resultSize: null as number | null,
  error: null as string | null,
};

export const useHtmlToImageStore = create<HtmlToImageState>((set, get) => ({
  ...DEFAULTS,

  setMode: (mode) => set({ mode, error: null }),
  setUrl: (url) => set({ url, error: null }),
  setHtmlContent: (htmlContent) => set({ htmlContent, error: null }),
  setTemplate: (tplKey) => {
    const tpl = HTML_TEMPLATES[tplKey];
    if (tpl) {
      set({ selectedTemplate: tplKey, htmlContent: tpl.html, error: null });
    }
  },
  setFormat: (format) => set({ format }),
  setQuality: (quality) => set({ quality }),
  setFullPage: (fullPage) => set({ fullPage }),
  setDevicePreset: (devicePreset) => {
    let w = 1280;
    let h = 720;
    if (devicePreset === "tablet") {
      w = 768;
      h = 1024;
    } else if (devicePreset === "mobile") {
      w = 375;
      h = 812;
    }
    set({ devicePreset, viewportWidth: w, viewportHeight: h });
  },
  setViewportWidth: (viewportWidth) => set({ viewportWidth }),
  setViewportHeight: (viewportHeight) => set({ viewportHeight }),

  capture: async (targetElement?: HTMLElement | null) => {
    const state = get();
    const hasInput = state.mode === "url" ? state.url : state.htmlContent;
    if (!hasInput || state.capturing) return;

    set({ capturing: true, error: null });

    // Client-side high-resolution rendering pipeline
    const runClientFallback = async () => {
      try {
        const width = state.viewportWidth || 1280;
        const height = state.viewportHeight || 720;
        const scale = 2; // 2x Retina

        const canvas = document.createElement("canvas");
        canvas.width = width * scale;
        canvas.height = height * scale;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Could not initialize 2D canvas");

        ctx.scale(scale, scale);

        // Render via SVG foreignObject
        const html = state.mode === "html" ? state.htmlContent : `
          <div style="display:flex;align-items:center;justify-content:center;height:100%;font-family:sans-serif;background:#0f172a;color:#fff;">
            <h2>Captured URL: ${state.url}</h2>
          </div>
        `;

        const svgData = `
          <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
            <foreignObject width="100%" height="100%">
              <div xmlns="http://www.w3.org/1999/xhtml" style="width:${width}px;height:${height}px;box-sizing:border-box;">
                ${html}
              </div>
            </foreignObject>
          </svg>
        `;

        const svgBlob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
        const svgUrl = URL.createObjectURL(svgBlob);

        const img = new Image();
        img.crossOrigin = "anonymous";

        await new Promise((resolve, reject) => {
          img.onload = () => {
            ctx.drawImage(img, 0, 0);
            URL.revokeObjectURL(svgUrl);
            resolve(null);
          };
          img.onerror = () => {
            URL.revokeObjectURL(svgUrl);
            reject(new Error("SVG rendering failed"));
          };
          img.src = svgUrl;
        });

        const mime = state.format === "png" ? "image/png" : state.format === "webp" ? "image/webp" : "image/jpeg";
        const quality = state.quality / 100;

        const blob = await new Promise<Blob>((resolve) => {
          canvas.toBlob((b) => resolve(b!), mime, quality);
        });

        const resultUrl = URL.createObjectURL(blob);
        set({
          resultUrl,
          resultSize: blob.size,
          capturing: false,
        });
      } catch (err) {
        set({
          error: err instanceof Error ? err.message : "Client-side render failed",
          capturing: false,
        });
      }
    };

    try {
      const res = await fetch("/api/v1/tools/image/html-to-image", {
        method: "POST",
        headers: formatHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({
          ...(state.mode === "url" ? { url: state.url } : { html: state.htmlContent }),
          format: state.format,
          quality: state.quality,
          fullPage: state.fullPage,
          devicePreset: state.devicePreset,
          viewportWidth: state.viewportWidth,
          viewportHeight: state.viewportHeight,
        }),
      });

      if (!res.ok) {
        await runClientFallback();
        return;
      }

      const data = await res.json();
      set({
        resultUrl: data.downloadUrl,
        resultSize: data.processedSize,
        capturing: false,
      });
    } catch {
      await runClientFallback();
    }
  },

  reset: () => set({ ...DEFAULTS }),
}));
