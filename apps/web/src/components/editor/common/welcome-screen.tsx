// apps/web/src/components/editor/common/welcome-screen.tsx

import { FilePlus, ImagePlus, Sparkles, Upload, Instagram, Youtube, Monitor, LayoutTemplate } from "lucide-react";
import { useCallback, useState } from "react";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { isKoreanLocale } from "@/lib/community/community-i18n";
import { useEditorStore } from "@/stores/editor-store";
import { NewDocumentDialog } from "./new-document-dialog";

const ACCEPTED_TYPES = ".png,.jpg,.jpeg,.webp,.gif,.bmp,.tiff,.svg,.avif,.svgz";

const QUICK_PRESETS = [
  { label: "1080×1080", descKo: "Instagram 포스트 (1:1)", descEn: "Instagram Post (1:1)", width: 1080, height: 1080, icon: Instagram },
  { label: "1920×1080", descKo: "Full HD 배너 / 가로형", descEn: "Full HD Banner (16:9)", width: 1920, height: 1080, icon: Monitor },
  { label: "1280×720", descKo: "YouTube 썸네일 (16:9)", descEn: "YouTube Thumbnail (16:9)", width: 1280, height: 720, icon: Youtube },
  { label: "1080×1920", descKo: "Reels / TikTok 세로형", descEn: "Reels / TikTok (9:16)", width: 1080, height: 1920, icon: LayoutTemplate },
];

export function WelcomeScreen() {
  const { t, locale } = useTranslation();
  const dict = useCommonDict();
  const isKo = isKoreanLocale(locale);
  const ed = dict.subpages?.editor;
  const [showNewDoc, setShowNewDoc] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const loadImage = useEditorStore((s) => s.loadImage);

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) {
        return;
      }
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        loadImage(url, img.naturalWidth, img.naturalHeight);
      };
      img.src = url;
    },
    [loadImage],
  );

  const handleOpenFile = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ACCEPTED_TYPES;
    input.onchange = () => {
      const file = input.files?.[0];
      if (file) handleFile(file);
    };
    input.click();
  };

  const handleCreatePreset = (width: number, height: number) => {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, width, height);
    }
    const url = canvas.toDataURL("image/png");
    loadImage(url, width, height);
  };

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile],
  );

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => setIsDragOver(false);

  return (
    <>
      <section
        aria-label={t.a11y?.imageDropZone || "이미지 드롭존"}
        className="absolute inset-0 flex items-center justify-center z-10 p-6 overflow-y-auto"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <div
          className={`flex flex-col items-center gap-6 p-8 sm:p-10 bg-white/95 dark:bg-[#1a1b1e]/95 backdrop-blur-md border-2 border-dashed rounded-3xl max-w-xl w-full shadow-lg transition-all duration-200 ${
            isDragOver
              ? "border-[#FF4200] bg-orange-50/20 dark:bg-orange-950/20 scale-[1.01]"
              : "border-slate-300 dark:border-slate-700/80 hover:border-slate-400"
          }`}
        >
          {/* Header Badge & Title */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#FF4200]" />
              <span>SNAP CUT CANVAS</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#FF4200]/10 text-[#FF4200] font-bold">
                BETA
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
              {t.editor.welcome.heading}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-sm mx-auto">
              {t.editor.welcome.dropDescription}
            </p>
          </div>

          {/* Primary Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
            <button
              type="button"
              onClick={handleOpenFile}
              className="flex items-center justify-center gap-2.5 px-5 py-3.5 bg-slate-900 hover:bg-black dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 rounded-xl font-semibold text-sm transition-all duration-150 shadow-sm active:scale-[0.99] cursor-pointer"
            >
              <Upload className="h-4 w-4 text-[#FF4200]" />
              <span>{t.editor.welcome.openImageButton}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowNewDoc(true)}
              className="flex items-center justify-center gap-2.5 px-5 py-3.5 bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800 dark:hover:bg-slate-700 text-foreground rounded-xl font-semibold text-sm border border-slate-200/60 dark:border-slate-700/60 transition-all duration-150 active:scale-[0.99] cursor-pointer"
            >
              <FilePlus className="h-4 w-4 text-muted-foreground" />
              <span>{t.editor.welcome.newDocumentButton}</span>
            </button>
          </div>

          {/* Quick Preset Templates */}
          <div className="w-full pt-2">
            <div className="flex items-center justify-between mb-2.5 px-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Sparkles className="h-3 w-3 text-[#FF4200]" /> {isKo ? "원클릭 캔버스 규격 프리셋" : ed?.presetsTitle ?? "One-Click Canvas Presets"}
              </span>
              <span className="text-[11px] text-muted-foreground">{isKo ? "클릭 시 즉시 시작" : ed?.presetsSubtitle ?? "Click to start immediately"}</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {QUICK_PRESETS.map((p) => {
                const Icon = p.icon;
                return (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => handleCreatePreset(p.width, p.height)}
                    className="flex flex-col items-center justify-center p-2.5 rounded-xl border border-slate-200/80 dark:border-slate-700/80 bg-slate-50/70 hover:bg-white dark:bg-slate-800/40 dark:hover:bg-slate-800 hover:border-[#FF4200]/40 transition-all group cursor-pointer text-center"
                  >
                    <Icon className="h-4 w-4 text-slate-500 group-hover:text-[#FF4200] transition-colors mb-1" />
                    <span className="text-xs font-bold text-foreground group-hover:text-[#FF4200] transition-colors">
                      {p.label}
                    </span>
                    <span className="text-[10px] text-muted-foreground truncate w-full">
                      {isKo ? p.descKo : p.descEn}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Footer Shortcuts Hint */}
          <div className="flex items-center gap-2 text-[11px] text-muted-foreground bg-slate-100/70 dark:bg-slate-800/50 px-3 py-1.5 rounded-lg border border-slate-200/40 dark:border-slate-700/40">
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-white dark:bg-slate-700 rounded border border-slate-300 dark:border-slate-600 shadow-2xs">
              Ctrl + V
            </kbd>
            <span>{t.editor.welcome.pasteHint}</span>
          </div>
        </div>
      </section>

      <NewDocumentDialog open={showNewDoc} onClose={() => setShowNewDoc(false)} />
    </>
  );
}

