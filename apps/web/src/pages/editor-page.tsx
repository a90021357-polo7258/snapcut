// apps/web/src/pages/editor-page.tsx
import { apiToolPath } from "@snapotter/shared";
import { Layers, Maximize2, Monitor, Paintbrush } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { generateId } from "@/lib/utils";
import { SignaturePad } from "@/components/tools/signature-pad";
import { CanvasResizeDialog } from "@/components/editor/common/canvas-resize-dialog";
import {
  AutosaveRecoveryBanner,
  ExportDialog,
  saveEditorState,
  useAutosave,
} from "@/components/editor/common/export-dialog";
import { FillDialog } from "@/components/editor/common/fill-dialog";
import { ImageResizeDialog } from "@/components/editor/common/image-resize-dialog";
import { NewDocumentDialog } from "@/components/editor/common/new-document-dialog";
import { HorizontalRuler, VerticalRuler } from "@/components/editor/common/rulers";
import { WelcomeScreen } from "@/components/editor/common/welcome-screen";
import { EditorCanvas } from "@/components/editor/editor-canvas";
import { EditorMenuBar } from "@/components/editor/editor-menu-bar";
import { EditorOptionsBar } from "@/components/editor/editor-options-bar";
import { EditorRightPanel } from "@/components/editor/editor-right-panel";
import { EditorStatusBar } from "@/components/editor/editor-status-bar";
import { EditorToolbar } from "@/components/editor/editor-toolbar";
import { AppLayout } from "@/components/layout/app-layout";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { useEditorShortcuts } from "@/hooks/use-editor-shortcuts";
import { useMobile } from "@/hooks/use-mobile";
import { usePageTitle } from "@/hooks/use-page-title";
import { isKoreanLocale } from "@/lib/community/community-i18n";
import { useEditorStore } from "@/stores/editor-store";

const SERVER_DECODED_EXTS = new Set(["psd", "tga", "exr", "hdr"]);

export function EditorPage() {
  const { t, locale } = useTranslation();
  const dict = useCommonDict();
  const isKo = isKoreanLocale(locale);
  const ed = dict.subpages?.editor;
  usePageTitle(t.sidebar.editor);
  const isMobile = useMobile();
  const sourceImageUrl = useEditorStore((s) => s.sourceImageUrl);
  const isDirty = useEditorStore((s) => s.isDirty);
  const loadImage = useEditorStore((s) => s.loadImage);
  const rulersVisible = useEditorStore((s) => s.rulersVisible);
  const rightPanelVisible = useEditorStore((s) => s.rightPanelVisible);
  const layers = useEditorStore((s) => s.layers);
  const activeTool = useEditorStore((s) => s.activeTool);
  const [showExport, setShowExport] = useState(false);
  const [showCanvasResize, setShowCanvasResize] = useState(false);
  const [showImageResize, setShowImageResize] = useState(false);
  const [fillDialogOpen, setFillDialogOpen] = useState(false);
  const [showNewDocument, setShowNewDocument] = useState(false);

  const handleSaveSignature = useCallback(
    (dataUrl: string) => {
      const state = useEditorStore.getState();
      if (!state.sourceImageUrl) {
        // 이미지가 없는 빈 문서 상태일 경우 표준 백색 캔버스 자동 초기화
        const canvas = document.createElement("canvas");
        canvas.width = 1200;
        canvas.height = 800;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, 1200, 800);
        }
        state.loadImage(canvas.toDataURL("image/png"), 1200, 800);
      }

      const img = new Image();
      img.onload = () => {
        useEditorStore.getState().addLayer();
        const maxDim = 280;
        let w = img.naturalWidth || 240;
        let h = img.naturalHeight || 90;
        if (w > maxDim) {
          h = Math.round((h * maxDim) / w);
          w = maxDim;
        }
        const s = useEditorStore.getState();
        const x = Math.max(0, Math.round((s.canvasSize.width - w) / 2));
        const y = Math.max(0, Math.round((s.canvasSize.height - h) / 2));

        s.addObject({
          id: generateId(),
          type: "image",
          layerId: s.activeLayerId,
          attrs: {
            x,
            y,
            width: w,
            height: h,
            rotation: 0,
            opacity: 1,
            src: dataUrl,
          },
        });
        s.setTool("move");
        toast.success(
          isKo
            ? "전자서명이 새 레이어에 성공적으로 날인되었습니다. 드래그하여 원하는 위치로 이동하세요."
            : ed?.signatureApplied ?? "Signature stamped onto a new layer. Drag to position it.",
        );
      };
      img.src = dataUrl;
    },
    [],
  );

  const handleCancelSignature = useCallback(() => {
    useEditorStore.getState().setTool("move");
  }, []);

  // Autosave recovery
  const { recoveryData, dismissRecovery, restoreRecovery } = useAutosave();

  // Shortcuts belong at page level
  useEditorShortcuts({
    onSave: () => saveEditorState(),
    onExport: () => setShowExport(true),
    onFillDialog: () => setFillDialogOpen(true),
  });

  // Listen for fill-dialog custom event (dispatched from Shift+Backspace shortcut)
  useEffect(() => {
    const handler = () => setFillDialogOpen(true);
    window.addEventListener("snapotter:open-fill-dialog", handler);
    return () => window.removeEventListener("snapotter:open-fill-dialog", handler);
  }, []);

  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (isDirty) {
        e.preventDefault();
      }
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [isDirty]);

  const handlePaste = useCallback(
    (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of items) {
        if (item.type.startsWith("image/")) {
          e.preventDefault();
          const blob = item.getAsFile();
          if (!blob) return;
          const url = URL.createObjectURL(blob);
          const img = new Image();
          img.onload = () => loadImage(url, img.naturalWidth, img.naturalHeight);
          img.src = url;
          return;
        }
      }
    },
    [loadImage],
  );

  useEffect(() => {
    document.addEventListener("paste", handlePaste);
    return () => document.removeEventListener("paste", handlePaste);
  }, [handlePaste]);

  const handleOpenImage = useCallback(() => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*,.avif,.psd,.tga,.exr,.hdr";
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
      if (SERVER_DECODED_EXTS.has(ext)) {
        try {
          const formData = new FormData();
          formData.append("file", file);
          formData.append("settings", JSON.stringify({ format: "png" }));
          const res = await fetch(apiToolPath("convert"), { method: "POST", body: formData });
          if (!res.ok) throw new Error("Server decode failed");
          const json = await res.json();
          if (json.downloadUrl) {
            const imgRes = await fetch(json.downloadUrl);
            const blob = await imgRes.blob();
            const url = URL.createObjectURL(blob);
            const img = new Image();
            img.onload = () => loadImage(url, img.naturalWidth, img.naturalHeight);
            img.src = url;
          }
        } catch (err) {
          console.error("Failed to decode file via server:", err);
        }
        return;
      }
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => loadImage(url, img.naturalWidth, img.naturalHeight);
      img.src = url;
    };
    input.click();
  }, [loadImage]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const url = params.get("url");
    if (url) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => loadImage(url, img.naturalWidth, img.naturalHeight);
      img.src = url;
    }
  }, [loadImage]);

  if (isMobile) {
    return (
      <AppLayout>
        <main className="flex flex-col items-center justify-center h-full p-8 text-center bg-[#FAFAFA] dark:bg-[#16171a]">
          <Monitor size={48} className="text-muted-foreground mb-4" />
          <h2 className="text-lg font-semibold text-foreground mb-2">{t.editor.mobile.heading}</h2>
          <p className="text-sm text-muted-foreground max-w-sm">{t.editor.mobile.description}</p>
        </main>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="flex h-full w-full p-3 sm:p-4 gap-3 sm:gap-4 bg-[#FAFAFA] dark:bg-[#16171a] overflow-hidden select-none">
        {/* CARD 1 (Left): Independent Toolbox Bento Card */}
        <div className="w-64 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-xs flex flex-col relative z-20 overflow-hidden">
          {/* Header: EXACT h-15 for 100% baseline alignment */}
          <div className="h-15 flex items-center gap-3 px-4 border-b border-slate-200/70 dark:border-white/10 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-t-2xl">
            <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[#FF4200] shrink-0 shadow-2xs">
              <Paintbrush className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-foreground tracking-tight truncate">
                {isKo ? "도구 툴박스" : ed?.toolboxTitle ?? "Toolbox"}
              </h2>
              <p className="text-[11px] font-medium text-muted-foreground truncate">
                {isKo ? "표준 단축키 및 정밀 펜/브러시" : ed?.toolboxSubtitle ?? "Standard shortcuts & precision brushes"}
              </p>
            </div>
          </div>

          {/* Toolbox Content */}
          <div className="flex-1 min-h-0 overflow-hidden">
            <EditorToolbar />
          </div>
        </div>

        {/* CARD 2 (Center): Independent Canvas Workspace Bento Card */}
        <div className="flex-1 min-w-[420px] bg-white dark:bg-[#1a1b1e] rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-xs flex flex-col overflow-hidden relative z-10">
          {/* Header: EXACT h-15 for 100% baseline alignment */}
          <div className="h-15 flex items-center gap-3 px-4 border-b border-slate-200/70 dark:border-white/10 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-t-2xl">
            <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[#FF4200] shrink-0 shadow-2xs">
              <Maximize2 className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <EditorMenuBar
                onNewDocument={() => setShowNewDocument(true)}
                onOpenImage={handleOpenImage}
                onExport={() => setShowExport(true)}
                onSave={() => saveEditorState()}
                onCanvasResize={() => setShowCanvasResize(true)}
                onImageResize={() => setShowImageResize(true)}
              />
            </div>
          </div>

          {/* Autosave recovery banner */}
          {recoveryData && (
            <AutosaveRecoveryBanner
              data={recoveryData}
              onRestore={restoreRecovery}
              onDiscard={dismissRecovery}
            />
          )}

          {/* Options Bar */}
          <div className="border-b border-slate-200/70 dark:border-white/10 bg-slate-50/70 dark:bg-[#18191d] shrink-0">
            <EditorOptionsBar />
          </div>

          {/* Horizontal ruler */}
          {rulersVisible && <HorizontalRuler />}

          {/* Canvas Body */}
          <div className="relative flex flex-1 min-h-0 overflow-hidden bg-slate-100/60 dark:bg-black/30">
            {rulersVisible && <VerticalRuler />}
            <div className="relative flex flex-1 overflow-hidden">
              <EditorCanvas
                onCanvasResize={() => setShowCanvasResize(true)}
                onImageResize={() => setShowImageResize(true)}
              />
              {!sourceImageUrl && <WelcomeScreen />}
            </div>
          </div>

          {/* Status Bar */}
          <div className="border-t border-slate-200/70 dark:border-white/10 bg-white dark:bg-[#1a1b1e] shrink-0">
            <EditorStatusBar />
          </div>
        </div>

        {/* CARD 3 (Right): Independent Layers & Inspector Bento Card */}
        {rightPanelVisible && (
          <div className="w-72 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-xs flex flex-col overflow-hidden relative z-10">
            {/* Header: EXACT h-15 for 100% baseline alignment */}
            <div className="h-15 flex items-center gap-3 px-4 border-b border-slate-200/70 dark:border-white/10 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-t-2xl">
              <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[#FF4200] shrink-0 shadow-2xs">
                <Layers className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-bold text-foreground tracking-tight truncate">
                    {isKo ? "레이어 & 속성" : ed?.layersPropsTitle ?? "Layers & Properties"}
                  </h2>
                  <span className="text-[10px] font-mono font-semibold text-[#FF4200] bg-[#FF4200]/10 border border-[#FF4200]/20 px-2 py-0.5 rounded-full">
                    {layers.length} layers
                  </span>
                </div>
                <p className="text-[11px] font-medium text-muted-foreground truncate">
                  {isKo ? "블렌딩 모드, 불투명도 및 계층 제어" : ed?.layersPropsSubtitle ?? "Blend modes, opacity & layer stack"}
                </p>
              </div>
            </div>

            {/* Right Panel Content */}
            <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
              <EditorRightPanel />
            </div>
          </div>
        )}

        {/* Dialogs */}
        {showExport && <ExportDialog onClose={() => setShowExport(false)} />}
        <CanvasResizeDialog open={showCanvasResize} onClose={() => setShowCanvasResize(false)} />
        <ImageResizeDialog open={showImageResize} onClose={() => setShowImageResize(false)} />
        <FillDialog open={fillDialogOpen} onClose={() => setFillDialogOpen(false)} />
        <NewDocumentDialog open={showNewDocument} onClose={() => setShowNewDocument(false)} />
        {activeTool === "signature-stamp" && (
          <SignaturePad
            onSave={handleSaveSignature}
            onCancel={handleCancelSignature}
          />
        )}
      </div>
    </AppLayout>
  );
}

