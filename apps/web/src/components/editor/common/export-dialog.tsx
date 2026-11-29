// apps/web/src/components/editor/common/export-dialog.tsx

import { apiToolPath } from "@snapotter/shared";
import {
  Check,
  ClipboardCopy,
  Download,
  FileDown,
  FileUp,
  Lock,
  Save,
  Unlock,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { editorStageRefHolder } from "@/components/editor/editor-canvas";
import { captureDocumentCanvas } from "@/components/editor/stage-capture";
import { useTranslation } from "@/contexts/i18n-context";
import { isKoreanLocale } from "@/lib/community/community-i18n";
import { cn } from "@/lib/utils";
import { useEditorStore } from "@/stores/editor-store";
import type {
  AdjustmentValues,
  CanvasObject,
  EditorLayer,
  FilterConfig,
  Guide,
} from "@/types/editor";

type ExportFormat = "png" | "jpeg" | "webp" | "avif" | "tiff" | "gif" | "jxl";

interface ExportSettings {
  format: ExportFormat;
  quality: number;
  width: number;
  height: number;
  lockAspect: boolean;
  transparent: boolean;
}

const FORMAT_OPTIONS: {
  value: ExportFormat;
  label: string;
  supportsTransparency: boolean;
  needsServerConvert: boolean;
}[] = [
  { value: "png", label: "PNG", supportsTransparency: true, needsServerConvert: false },
  { value: "jpeg", label: "JPEG", supportsTransparency: false, needsServerConvert: false },
  { value: "webp", label: "WebP", supportsTransparency: true, needsServerConvert: false },
  { value: "avif", label: "AVIF", supportsTransparency: true, needsServerConvert: true },
  { value: "tiff", label: "TIFF", supportsTransparency: true, needsServerConvert: true },
  { value: "gif", label: "GIF", supportsTransparency: true, needsServerConvert: true },
  { value: "jxl", label: "JXL", supportsTransparency: true, needsServerConvert: true },
];

function getMimeType(format: ExportFormat): string {
  const mimes: Record<ExportFormat, string> = {
    png: "image/png",
    jpeg: "image/jpeg",
    webp: "image/webp",
    avif: "image/avif",
    tiff: "image/tiff",
    gif: "image/gif",
    jxl: "image/jxl",
  };
  return mimes[format];
}

export function ExportDialog({ onClose }: { onClose: () => void }) {
  const { t, locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  const canvasSize = useEditorStore((s) => s.canvasSize);
  const markClean = useEditorStore((s) => s.markClean);

  const [settings, setSettings] = useState<ExportSettings>({
    format: "png",
    quality: 92,
    width: canvasSize.width,
    height: canvasSize.height,
    lockAspect: true,
    transparent: true,
  });
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [estimatedSize, setEstimatedSize] = useState<number | null>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied">("idle");

  const aspectRatio = canvasSize.width / canvasSize.height;
  const dialogRef = useRef<HTMLDivElement>(null);

  // Issue #6: Use Konva stage ref for proper export instead of DOM query
  const generatePreview = useCallback(() => {
    const stage = editorStageRefHolder.current;
    if (!stage) return;

    const maxPreview = 200;
    const scale = Math.min(maxPreview / canvasSize.width, maxPreview / canvasSize.height);

    // For server-convert formats the Canvas API cannot produce a preview,
    // so fall back to PNG for the thumbnail.
    const fmtOpt = FORMAT_OPTIONS.find((o) => o.value === settings.format);
    const previewMime = fmtOpt?.needsServerConvert ? "image/png" : getMimeType(settings.format);

    const url = captureDocumentCanvas(stage, canvasSize.width, canvasSize.height, scale).toDataURL(
      previewMime,
      settings.quality / 100,
    );
    setPreviewUrl(url);

    const pixelRatio = settings.width / canvasSize.width;
    const fullUrl = captureDocumentCanvas(
      stage,
      canvasSize.width,
      canvasSize.height,
      pixelRatio,
    ).toDataURL(previewMime, settings.quality / 100);
    fetch(fullUrl)
      .then((res) => res.blob())
      .then((blob) => setEstimatedSize(blob.size))
      .catch(() => setEstimatedSize(null));
  }, [canvasSize, settings.format, settings.quality, settings.width]);

  // Generate preview thumbnail on format/transparency change
  useEffect(() => {
    generatePreview();
  }, [generatePreview]);

  // Handle width change with aspect lock
  const handleWidthChange = useCallback(
    (w: number) => {
      const newWidth = Math.max(1, w);
      if (settings.lockAspect) {
        setSettings((prev) => ({
          ...prev,
          width: newWidth,
          height: Math.round(newWidth / aspectRatio),
        }));
      } else {
        setSettings((prev) => ({ ...prev, width: newWidth }));
      }
    },
    [settings.lockAspect, aspectRatio],
  );

  // Handle height change with aspect lock
  const handleHeightChange = useCallback(
    (h: number) => {
      const newHeight = Math.max(1, h);
      if (settings.lockAspect) {
        setSettings((prev) => ({
          ...prev,
          height: newHeight,
          width: Math.round(newHeight * aspectRatio),
        }));
      } else {
        setSettings((prev) => ({ ...prev, height: newHeight }));
      }
    },
    [settings.lockAspect, aspectRatio],
  );

  // Issue #6: Export using Konva stage.toDataURL for correct output
  const handleExport = useCallback(() => {
    const stage = editorStageRefHolder.current;
    if (!stage) return;

    const pixelRatio = settings.width / canvasSize.width;

    // Server-side convert for formats the Canvas API cannot produce
    const formatOption = FORMAT_OPTIONS.find((o) => o.value === settings.format);
    if (formatOption?.needsServerConvert) {
      let stageCanvas: HTMLCanvasElement;
      if (!settings.transparent || settings.format === "jpeg") {
        const raw = captureDocumentCanvas(stage, canvasSize.width, canvasSize.height, pixelRatio);
        const exportCanvas = document.createElement("canvas");
        exportCanvas.width = raw.width;
        exportCanvas.height = raw.height;
        const ctx = exportCanvas.getContext("2d");
        if (!ctx) return;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
        ctx.drawImage(raw, 0, 0);
        stageCanvas = exportCanvas;
      } else {
        stageCanvas = captureDocumentCanvas(stage, canvasSize.width, canvasSize.height, pixelRatio);
      }

      stageCanvas.toBlob(async (blob) => {
        if (!blob) return;
        const formData = new FormData();
        formData.append("file", blob, "export.png");
        formData.append(
          "settings",
          JSON.stringify({ format: settings.format, quality: settings.quality }),
        );
        try {
          const res = await fetch(apiToolPath("convert"), {
            method: "POST",
            body: formData,
          });
          if (!res.ok) throw new Error("Server convert failed");
          const json = await res.json();
          if (json.downloadUrl) {
            const a = document.createElement("a");
            a.href = json.downloadUrl;
            a.download = `export.${settings.format}`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            markClean();
          }
        } catch (err) {
          console.error("Server-side export failed:", err);
        }
      }, "image/png");
      return;
    }

    let dataUrl: string;

    if (!settings.transparent || settings.format === "jpeg") {
      // Create canvas with white background for non-transparent exports
      const stageCanvas = captureDocumentCanvas(
        stage,
        canvasSize.width,
        canvasSize.height,
        pixelRatio,
      );
      const exportCanvas = document.createElement("canvas");
      exportCanvas.width = stageCanvas.width;
      exportCanvas.height = stageCanvas.height;
      const ctx = exportCanvas.getContext("2d");
      if (!ctx) return;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
      ctx.drawImage(stageCanvas, 0, 0);
      dataUrl = exportCanvas.toDataURL(
        getMimeType(settings.format),
        settings.format === "png" ? undefined : settings.quality / 100,
      );
    } else {
      dataUrl = captureDocumentCanvas(
        stage,
        canvasSize.width,
        canvasSize.height,
        pixelRatio,
      ).toDataURL(
        getMimeType(settings.format),
        settings.format === "png" ? undefined : settings.quality / 100,
      );
    }

    const formatOpt = FORMAT_OPTIONS.find((f) => f.value === settings.format);
    if (formatOpt?.needsServerConvert) {
      fetch(dataUrl)
        .then((res) => res.blob())
        .then(async (pngBlob) => {
          const formData = new FormData();
          formData.append("file", pngBlob, "export.png");
          formData.append(
            "settings",
            JSON.stringify({ format: settings.format, quality: settings.quality }),
          );
          const res = await fetch(apiToolPath("convert"), { method: "POST", body: formData });
          if (!res.ok) throw new Error("Server conversion failed");
          const json = await res.json();
          if (json.downloadUrl) {
            const a = document.createElement("a");
            a.href = json.downloadUrl;
            a.download = `export.${settings.format}`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            markClean();
          }
        })
        .catch((err) => {
          console.error("Export failed:", err);
        });
    } else {
      fetch(dataUrl)
        .then((res) => res.blob())
        .then((blob) => {
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = `export.${settings.format}`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          markClean();
        })
        .catch((err) => {
          console.error("Export failed:", err);
        });
    }
  }, [settings, canvasSize, markClean]);

  // Issue #6: Copy to clipboard using Konva stage
  const handleCopyToClipboard = useCallback(async () => {
    const stage = editorStageRefHolder.current;
    if (!stage) return;

    const pixelRatio = settings.width / canvasSize.width;
    const dataUrl = captureDocumentCanvas(
      stage,
      canvasSize.width,
      canvasSize.height,
      pixelRatio,
    ).toDataURL("image/png");

    try {
      const res = await fetch(dataUrl);
      const blob = await res.blob();
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      setCopyStatus("copied");
      setTimeout(() => setCopyStatus("idle"), 2000);
    } catch (err) {
      console.error("Copy to clipboard failed:", err);
    }
  }, [settings, canvasSize]);

  // Project save (.snapotter file)
  const handleSaveProject = useCallback(() => {
    const state = useEditorStore.getState();
    const projectData = {
      version: 1,
      canvasSize: state.canvasSize,
      layers: state.layers,
      objects: state.objects,
      adjustments: state.adjustments,
      filters: state.filters,
      guides: state.guides,
      sourceImageUrl: state.sourceImageUrl,
      sourceImageSize: state.sourceImageSize,
      foregroundColor: state.foregroundColor,
      backgroundColor: state.backgroundColor,
    };

    const json = JSON.stringify(projectData, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "project.snapotter";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    markClean();
  }, [markClean]);

  // Project load (.snapotter file)
  const handleLoadProject = useCallback(() => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".snapotter,.json";
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(reader.result as string);
          if (!data.version || !data.canvasSize) return;

          const store = useEditorStore.getState();
          const setState = useEditorStore.setState;

          setState({
            canvasSize: data.canvasSize,
            layers: data.layers || store.layers,
            objects: data.objects || [],
            adjustments: data.adjustments || store.adjustments,
            filters: data.filters || store.filters,
            guides: data.guides || [],
            sourceImageUrl: data.sourceImageUrl || null,
            sourceImageSize: data.sourceImageSize || null,
            foregroundColor: data.foregroundColor || "#000000",
            backgroundColor: data.backgroundColor || "#ffffff",
            selection: null,
            cropState: null,
            selectedObjectIds: [],
            clipboard: [],
            isDirty: false,
            lastAction: "Load Project",
            _historyVersion: store._historyVersion + 1,
          });

          onClose();
        } catch {
          // Invalid project file
        }
      };
      reader.readAsText(file);
    };
    input.click();
  }, [onClose]);

  // Close on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  // Close on backdrop click
  const handleBackdropClick = useCallback(
    (e: React.MouseEvent) => {
      if (dialogRef.current && !dialogRef.current.contains(e.target as Node)) {
        onClose();
      }
    },
    [onClose],
  );

  const supportsQuality = settings.format !== "png";
  const supportsTransparency = settings.format !== "jpeg";

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: modal backdrop click-to-dismiss uses Escape as keyboard equivalent
    <div
      role="presentation"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 dark:bg-black/75 backdrop-blur-sm p-4 overflow-y-auto"
      onClick={handleBackdropClick}
    >
      <div
        ref={dialogRef}
        className="bg-white dark:bg-[#1a1b1e] border border-slate-200/90 dark:border-white/10 rounded-3xl shadow-2xl w-full max-w-lg h-[650px] max-h-[92vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150"
      >
        {/* Header: EXACT h-15 baseline alignment */}
        <div className="h-15 flex items-center justify-between px-5 border-b border-slate-200/70 dark:border-white/10 shrink-0 bg-white dark:bg-[#1a1b1e]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-orange-50 dark:bg-orange-950/40 text-[#FF4200] border border-orange-200/60 dark:border-orange-900/40 flex items-center justify-center shrink-0 shadow-2xs">
              <Download className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-bold text-foreground tracking-tight">
                  {isKo ? "이미지 내보내기 (Export)" : "Export Image"}
                </h2>
                <span className="text-[10px] font-mono font-semibold text-[#FF4200] bg-[#FF4200]/10 border border-[#FF4200]/20 px-2 py-0.5 rounded-full">
                  {isKo ? "캔버스 내보내기" : "Canvas Export"}
                </span>
              </div>
              <p className="text-[11px] font-medium text-muted-foreground">
                {isKo ? "고화질 캔버스 렌더링 & 포맷 변환" : "High-Quality Canvas Rendering & Format Conversion"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label={t.common.close}
          >
            <X size={16} />
          </button>
        </div>

        {/* Body: Locked height with smooth scroll */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 min-h-0">
          {/* Preview Card with Fixed Height */}
          <div className="h-[170px] min-h-[170px] max-h-[170px] p-3 bg-slate-50 dark:bg-slate-900/40 rounded-2xl border border-slate-200/80 dark:border-white/10 flex flex-col justify-between">
            <div className="flex-1 flex items-center justify-center p-2 rounded-xl bg-[linear-gradient(45deg,#f1f5f9_25%,transparent_25%),linear-gradient(-45deg,#f1f5f9_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#f1f5f9_75%),linear-gradient(-45deg,transparent_75%,#f1f5f9_75%)] bg-[size:16px_16px] bg-[position:0_0,0_8px,8px_-8px,-8px_0] dark:bg-[linear-gradient(45deg,#23252b_25%,transparent_25%),linear-gradient(-45deg,#23252b_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#23252b_75%),linear-gradient(-45deg,transparent_75%,#23252b_75%)] overflow-hidden">
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Export preview"
                  className="max-h-[100px] max-w-full object-contain rounded-lg shadow-sm"
                />
              ) : (
                <span className="text-xs text-muted-foreground font-mono">
                  {isKo ? "렌더링 준비 중..." : "Preparing render..."}
                </span>
              )}
            </div>

            {/* Resolution & Size Badges */}
            <div className="flex items-center justify-between w-full mt-2 px-1 text-xs shrink-0">
              <span className="font-mono text-muted-foreground text-[11px]">
                {settings.width} × {settings.height} px
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-foreground font-semibold">
                  {settings.format.toUpperCase()}
                </span>
                {estimatedSize !== null ? (
                  <span className="text-[11px] font-mono font-bold text-[#FF4200]">
                    ~
                    {estimatedSize < 1024 * 1024
                      ? `${(estimatedSize / 1024).toFixed(0)} KB`
                      : `${(estimatedSize / (1024 * 1024)).toFixed(1)} MB`}
                  </span>
                ) : (
                  <span className="text-[10px] font-mono text-muted-foreground">
                    {isKo ? "계산 중..." : "Calculating..."}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Format Options */}
          <div>
            <label className="block text-xs font-bold text-foreground mb-1.5">
              {isKo ? "포맷 선택 (Format)" : "Format"}
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
              {FORMAT_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() =>
                    setSettings((prev) => ({
                      ...prev,
                      format: opt.value,
                      transparent: opt.supportsTransparency ? prev.transparent : false,
                    }))
                  }
                  className={cn(
                    "py-2 px-1 text-xs font-bold rounded-xl transition-all cursor-pointer text-center border",
                    settings.format === opt.value
                      ? "bg-[#FF4200] border-[#FF4200] text-white shadow-2xs scale-[1.02]"
                      : "bg-slate-50 dark:bg-[#202227] border-slate-200/80 dark:border-white/5 text-slate-700 dark:text-slate-300 hover:bg-slate-100 hover:border-slate-300",
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quality Slider (Slot always reserved to prevent layout shift) */}
          <div
            className={cn(
              "p-3 rounded-xl border transition-all space-y-1.5",
              supportsQuality
                ? "bg-slate-50/70 dark:bg-slate-900/30 border-slate-200/60 dark:border-white/5"
                : "bg-slate-50/30 dark:bg-slate-900/10 border-slate-200/40 dark:border-white/5 opacity-50 pointer-events-none",
            )}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-foreground">
                {isKo ? "압축 품질 (Quality)" : "Quality"}
                {!supportsQuality && (
                  <span className="ms-2 text-[10px] font-normal text-muted-foreground">
                    {isKo ? "(PNG 무손실 압축)" : "(Lossless PNG)"}
                  </span>
                )}
              </span>
              <span className="text-xs font-mono font-bold text-[#FF4200]">
                {supportsQuality ? `${settings.quality}%` : (isKo ? "100% 무손실" : "100% Lossless")}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={100}
              disabled={!supportsQuality}
              value={supportsQuality ? settings.quality : 100}
              onChange={(e) =>
                setSettings((prev) => ({ ...prev, quality: Number.parseInt(e.target.value, 10) }))
              }
              className={cn(
                "w-full h-1.5 appearance-none rounded-full bg-slate-200 dark:bg-slate-700 cursor-pointer",
                "[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4",
                "[&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#FF4200] [&::-webkit-slider-thumb]:shadow-xs",
              )}
            />
          </div>

          {/* Dimensions Controls */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold text-foreground">
                {isKo ? "출력 해상도 (Dimensions)" : "Dimensions"}
              </span>
              <button
                type="button"
                onClick={() =>
                  setSettings((prev) => ({
                    ...prev,
                    width: canvasSize.width,
                    height: canvasSize.height,
                  }))
                }
                className="text-[11px] text-[#FF4200] hover:underline font-medium cursor-pointer"
              >
                {isKo ? `원본 크기로 복원 (${canvasSize.width} × ${canvasSize.height})` : `Reset to original (${canvasSize.width} × ${canvasSize.height})`}
              </button>
            </div>
            <div className="flex items-center gap-2">
              {/* Width Input */}
              <div className="flex-1">
                <div className="relative">
                  <input
                    type="number"
                    value={settings.width}
                    onChange={(e) => handleWidthChange(Number.parseInt(e.target.value, 10) || 1)}
                    className="w-full px-3 py-2 text-xs font-mono font-semibold bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-200/80 dark:border-white/10 text-foreground outline-none focus:border-[#FF4200] focus:ring-1 focus:ring-[#FF4200]"
                    min={1}
                  />
                  <span className="absolute right-2.5 top-2 text-[10px] text-muted-foreground font-medium">
                    W
                  </span>
                </div>
              </div>

              {/* Lock Ratio Button */}
              <button
                type="button"
                onClick={() => setSettings((prev) => ({ ...prev, lockAspect: !prev.lockAspect }))}
                className={cn(
                  "p-2 rounded-xl border transition-all cursor-pointer",
                  settings.lockAspect
                    ? "bg-[#FF4200]/10 border-[#FF4200]/30 text-[#FF4200]"
                    : "bg-slate-100 border-slate-200 text-muted-foreground hover:text-foreground",
                )}
                title={
                  settings.lockAspect
                    ? (isKo ? "비율 고정됨" : "Aspect ratio locked")
                    : (isKo ? "비율 자유 조절" : "Free aspect ratio")
                }
                aria-label={settings.lockAspect ? "Unlock aspect ratio" : "Lock aspect ratio"}
              >
                {settings.lockAspect ? <Lock size={15} /> : <Unlock size={15} />}
              </button>

              {/* Height Input */}
              <div className="flex-1">
                <div className="relative">
                  <input
                    type="number"
                    value={settings.height}
                    onChange={(e) => handleHeightChange(Number.parseInt(e.target.value, 10) || 1)}
                    className="w-full px-3 py-2 text-xs font-mono font-semibold bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-200/80 dark:border-white/10 text-foreground outline-none focus:border-[#FF4200] focus:ring-1 focus:ring-[#FF4200]"
                    min={1}
                  />
                  <span className="absolute right-2.5 top-2 text-[10px] text-muted-foreground font-medium">
                    H
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Transparent Background Toggle (Always mounted to prevent height jump) */}
          <label
            className={cn(
              "flex items-center gap-2.5 p-2.5 rounded-xl border transition-colors",
              supportsTransparency
                ? "border-slate-200/80 dark:border-white/10 bg-slate-50/50 dark:bg-slate-900/30 cursor-pointer hover:bg-slate-100/60"
                : "border-slate-200/40 dark:border-white/5 bg-slate-50/20 dark:bg-slate-900/10 opacity-50 pointer-events-none cursor-not-allowed",
            )}
          >
            <input
              type="checkbox"
              disabled={!supportsTransparency}
              checked={supportsTransparency && settings.transparent}
              onChange={(e) =>
                setSettings((prev) => ({ ...prev, transparent: e.target.checked }))
              }
              className="w-4 h-4 rounded text-[#FF4200] accent-[#FF4200] cursor-pointer"
            />
            <span className="text-xs font-medium text-foreground">
              {isKo ? "투명 배경 유지 (Transparent Background)" : "Transparent Background"}
              {!supportsTransparency && (
                <span className="ms-1.5 text-[10px] text-muted-foreground font-normal">
                  {isKo
                    ? `(${settings.format.toUpperCase()} 포맷은 투명도를 지원하지 않습니다)`
                    : `(${settings.format.toUpperCase()} does not support transparency)`}
                </span>
              )}
            </span>
          </label>
        </div>

        {/* Footer Actions */}
        <div className="p-5 border-t border-slate-200/70 dark:border-white/10 bg-slate-50/50 dark:bg-[#1a1b1e] space-y-3 shrink-0">
          {/* Main CTAs */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleExport}
              className="flex-1 flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold bg-[#FF4200] hover:bg-[#e03a00] text-white rounded-xl shadow-xs transition-all active:scale-[0.99] cursor-pointer"
            >
              <Download size={15} />
              <span>{isKo ? "이미지 내보내기 (다운로드)" : "Export Image (Download)"}</span>
            </button>
            <button
              type="button"
              onClick={handleCopyToClipboard}
              className="flex items-center justify-center gap-1.5 px-4 py-3 text-xs font-semibold bg-white dark:bg-slate-800 text-foreground border border-slate-200/80 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              {copyStatus === "copied" ? (
                <Check size={14} className="text-green-500" />
              ) : (
                <ClipboardCopy size={14} className="text-muted-foreground" />
              )}
              <span>
                {copyStatus === "copied"
                  ? (isKo ? "복사 완료!" : "Copied!")
                  : (isKo ? "클립보드 복사" : "Copy to Clipboard")}
              </span>
            </button>
          </div>

          {/* Project Save/Load Links */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 dark:border-white/5">
            <button
              type="button"
              onClick={handleSaveProject}
              className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              <FileDown size={13} className="text-[#FF4200]" />
              <span>{isKo ? "SNAP CUT 프로젝트 저장" : "Save SNAP CUT Project"}</span>
            </button>
            <button
              type="button"
              onClick={handleLoadProject}
              className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              <FileUp size={13} />
              <span>{isKo ? "프로젝트 불러오기" : "Load Project"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---- Autosave utilities (Feature 44) ----

const AUTOSAVE_KEY = "snapotter-editor-autosave";
const AUTOSAVE_INTERVAL_MS = 60_000;

interface AutosaveState {
  canvasSize: { width: number; height: number };
  layers: EditorLayer[];
  objects: CanvasObject[];
  adjustments: AdjustmentValues;
  filters: FilterConfig[];
  guides: Guide[];
  sourceImageUrl: string | null;
  sourceImageSize: { width: number; height: number } | null;
  foregroundColor: string;
  backgroundColor: string;
}

interface AutosaveData {
  version: 1;
  timestamp: number;
  state: AutosaveState;
}

/**
 * Convert a blob: URL to a data: URL. Returns the original string
 * if it is not a blob URL or if the fetch fails.
 */
async function blobUrlToDataUrl(url: string): Promise<string> {
  if (!url.startsWith("blob:")) return url;
  try {
    const res = await fetch(url);
    const blob = await res.blob();
    return await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = () => resolve(url);
      reader.readAsDataURL(blob);
    });
  } catch {
    return url;
  }
}

export async function saveEditorState(): Promise<void> {
  try {
    const s = useEditorStore.getState();

    // Convert blob URLs to data URLs so they survive localStorage round-trip
    const sourceImageUrl = s.sourceImageUrl ? await blobUrlToDataUrl(s.sourceImageUrl) : null;

    // Also convert blob URLs inside image-type canvas objects
    const objects = await Promise.all(
      s.objects.map(async (obj) => {
        if (obj.type === "image" && obj.attrs.src?.startsWith("blob:")) {
          return { ...obj, attrs: { ...obj.attrs, src: await blobUrlToDataUrl(obj.attrs.src) } };
        }
        return obj;
      }),
    );

    const data: AutosaveData = {
      version: 1,
      timestamp: Date.now(),
      state: {
        canvasSize: s.canvasSize,
        layers: s.layers,
        objects,
        adjustments: s.adjustments,
        filters: s.filters,
        guides: s.guides,
        sourceImageUrl,
        sourceImageSize: s.sourceImageSize,
        foregroundColor: s.foregroundColor,
        backgroundColor: s.backgroundColor,
      },
    };

    try {
      localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(data));
      useEditorStore.setState({ lastAutoSave: Date.now() });
    } catch (storageErr) {
      console.warn("[SNAP CUT] Autosave failed (localStorage quota may be exceeded):", storageErr);
    }
  } catch {
    // Serialization or fetch error
  }
}

export function loadAutosaveState(): AutosaveData | null {
  try {
    const raw = localStorage.getItem(AUTOSAVE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as AutosaveData;
    if (data.version !== 1 || !data.state?.canvasSize) return null;
    return data;
  } catch {
    return null;
  }
}

export function clearAutosave(): void {
  try {
    localStorage.removeItem(AUTOSAVE_KEY);
  } catch {
    // ignore
  }
}

export function restoreAutosave(data: AutosaveData): void {
  const store = useEditorStore.getState();
  useEditorStore.setState({
    ...data.state,
    isDirty: true,
    lastAction: "Restore Autosave",
    _historyVersion: store._historyVersion + 1,
  });
}

/**
 * Hook to run autosave on an interval. Call this in EditorPage.
 * Returns recovery state if found on mount.
 */
export function useAutosave(): {
  recoveryData: AutosaveData | null;
  dismissRecovery: () => void;
  restoreRecovery: () => void;
} {
  const [recoveryData, setRecoveryData] = useState<AutosaveData | null>(null);
  const isDirty = useEditorStore((s) => s.isDirty);
  const sourceImageUrl = useEditorStore((s) => s.sourceImageUrl);

  // Check for recovery on mount
  useEffect(() => {
    const data = loadAutosaveState();
    if (data) {
      setRecoveryData(data);
    }
  }, []);

  // Autosave interval
  useEffect(() => {
    if (!sourceImageUrl) return;

    const timer = setInterval(() => {
      if (isDirty) {
        if (typeof requestIdleCallback === "function") {
          requestIdleCallback(() => saveEditorState());
        } else {
          saveEditorState();
        }
      }
    }, AUTOSAVE_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [isDirty, sourceImageUrl]);

  const dismissRecovery = useCallback(() => {
    clearAutosave();
    setRecoveryData(null);
  }, []);

  const handleRestore = useCallback(() => {
    if (recoveryData) {
      restoreAutosave(recoveryData);
      clearAutosave();
      setRecoveryData(null);
    }
  }, [recoveryData]);

  return { recoveryData, dismissRecovery, restoreRecovery: handleRestore };
}

/**
 * Recovery banner component for display at the top of the editor.
 */
export function AutosaveRecoveryBanner({
  data,
  onRestore,
  onDiscard,
}: {
  data: AutosaveData;
  onRestore: () => void;
  onDiscard: () => void;
}) {
  const timeStr = new Date(data.timestamp).toLocaleString();

  return (
    <div className="flex items-center gap-3 px-4 py-2 bg-yellow-500/10 border-b border-yellow-500/30 text-xs">
      <Save size={14} className="text-yellow-600 shrink-0" />
      <span className="text-foreground">Recovered unsaved work from {timeStr}.</span>
      <div className="flex items-center gap-2 ms-auto">
        <button
          type="button"
          onClick={onRestore}
          className="px-2 py-0.5 text-xs font-medium bg-primary text-primary-foreground rounded hover:opacity-90 transition-opacity"
        >
          Restore
        </button>
        <button
          type="button"
          onClick={onDiscard}
          className="px-2 py-0.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          Discard
        </button>
      </div>
    </div>
  );
}
