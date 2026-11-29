import {
  ANALYTICS_EVENTS,
  getRequiredBundlesForTool,
  PYTHON_SIDECAR_TOOLS,
  SECTIONS,
  TOOLS,
  toolSection,
} from "@snapotter/shared";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Circle,
  Download,
  FileImage,
  Loader2,
  MessageSquare,
  Sparkles,
  Upload,
  XCircle,
} from "lucide-react";
import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { Crop } from "react-image-crop";
import { Link, useLocation, useParams } from "react-router-dom";
import { BeforeAfterSlider } from "@/components/common/before-after-slider";
import { BottomSheet } from "@/components/common/bottom-sheet";
import { Dropzone } from "@/components/common/dropzone";
import { type BgPreviewState, ImageViewer } from "@/components/common/image-viewer";
import { ReviewPanel } from "@/components/common/review-panel";
import { ToolChainingBar } from "@/components/common/tool-chaining-bar";
import { SideBySideComparison } from "@/components/common/side-by-side-comparison";
import { ThumbnailStrip } from "@/components/common/thumbnail-strip";
import { ToolDropzone } from "@/components/common/tool-dropzone";
import { FeatureInstallPrompt } from "@/components/features/feature-install-prompt";
import { FeedbackDialog } from "@/components/feedback/feedback-dialog";
import { ScrollProgressBar } from "@/components/common/ScrollProgressBar";
import { AppLayout } from "@/components/layout/app-layout";
import { TrustFooter } from "@/components/layout/trust-footer";
import { CropCanvas } from "@/components/tools/crop-canvas";
import { PerspectiveCropCanvas } from "@/components/tools/perspective-crop-canvas";
import type { PerspectiveCorners, PerspectiveFilter, PerspectivePreset } from "@/lib/perspective-warp";
import type { EraserCanvasRef } from "@/components/tools/eraser-canvas";
import { EraserCanvas } from "@/components/tools/eraser-canvas";
import type { PreviewTransform } from "@/components/tools/rotate-settings";
import { SignCanvas, type SignCanvasRef } from "@/components/tools/sign-canvas";
import { ToolInlineAffiliateBanner } from "@/components/tools/ToolInlineAffiliateBanner";

const ToolEeatContent = lazy(() =>
  import("@/components/tools/tool-eeat-content").then((m) => ({ default: m.ToolEeatContent }))
);
const DirectionalFloatingBar = lazy(() =>
  import("@/components/tools/eeat/motion/DirectionalFloatingBar").then((m) => ({
    default: m.DirectionalFloatingBar,
  }))
);
const ScrollDepthModalCTA = lazy(() =>
  import("@/components/tools/eeat/motion/ScrollDepthModalCTA").then((m) => ({
    default: m.ScrollDepthModalCTA,
  }))
);
import { getCommonDictForLocale } from "@/i18n/use-common-dict";
import { shouldBypassAdForFrequency } from "@/lib/download-frequency";
import { triggerDownload } from "@/lib/download";
import { AdLoadingModal } from "@/components/monetization/ad-loading-modal";
import gsap from "gsap";
import { useTranslation } from "@/contexts/i18n-context";
import { useAuth } from "@/hooks/use-auth";
import { useMobile } from "@/hooks/use-mobile";
import { usePageTitle } from "@/hooks/use-page-title";
import { recordRecentTool } from "@/hooks/use-recent-tools";
import { useUtmAttribution } from "@/hooks/use-utm-attribution";
import { formatFileSize } from "@/lib/download";
import { classifyFeedbackError } from "@/lib/feedback";
import { format } from "@/lib/format";
import { cn } from "@/lib/utils";
import { ICON_MAP } from "@/lib/icon-map";
import { MULTI_FILE_TOOLS } from "@/lib/tool-display-modes";
import { getToolDescription, getToolName } from "@/lib/tool-i18n";
import { getToolRegistryEntry } from "@/lib/tool-registry";
import { normalizeToolId } from "@/lib/tool-aliases";
import { useBase64Store } from "@/stores/base64-store";
import { useCollageStore } from "@/stores/collage-store";
import { useDuplicateStore } from "@/stores/duplicate-store";
import { useFeaturesStore } from "@/stores/features-store";
import { type FileEntry, useFileStore } from "@/stores/file-store";
import { useHtmlToImageStore } from "@/stores/html-to-image-store";
import { usePdfToImageStore } from "@/stores/pdf-to-image-store";
import { useQrStore } from "@/stores/qr-store";
import { useSettingsStore } from "@/stores/settings-store";
import { useSplitStore } from "@/stores/split-store";

const MediaPlayerView = lazy(() =>
  import("@/components/tools/media-player-view").then((m) => ({ default: m.MediaPlayerView })),
);
const WaveformPlayer = lazy(() =>
  import("@/components/common/waveform-player").then((m) => ({ default: m.WaveformPlayer })),
);
const AudioWaveformCutter = lazy(() =>
  import("@/components/tools/audio-waveform-cutter").then((m) => ({
    default: m.AudioWaveformCutter,
  })),
);
const DocumentView = lazy(() =>
  import("@/components/tools/document-view").then((m) => ({ default: m.DocumentView })),
);
const NonNativePreview = lazy(() =>
  import("@/components/common/non-native-preview").then((m) => ({
    default: m.NonNativePreview,
  })),
);

/**
 * Formats that browsers can render in <img> tags.
 * Intentionally image-only: all consumers (BeforeAfterSlider, SideBySideComparison,
 * ImageViewer) render via <img>. Video/audio/PDF processed outputs are handled by
 * dedicated display-mode branches (media-player, document) before this check runs.
 */
const BROWSER_PREVIEWABLE_EXTS = new Set([
  "jpg",
  "jpeg",
  "png",
  "gif",
  "webp",
  "svg",
  "bmp",
  "avif",
]);

function canBrowserPreview(url: string, filename?: string | null): boolean {
  // Blob URLs are always renderable in <img> tags — no extension to check
  if (url.startsWith("blob:")) return true;
  // For batch results, check the stored filename (has extension) rather than the blob URL
  const source = filename ?? url;
  const ext = decodeURIComponent(source).split(".").pop()?.toLowerCase() ?? "";
  return BROWSER_PREVIEWABLE_EXTS.has(ext);
}

function getFileFormat(name: string): string {
  const ext = name.split(".").pop()?.toLowerCase() ?? "";
  return ext.toUpperCase() || "?";
}

const COLLAPSED_LIMIT = 5;

/** Status icon for a file entry in the batch list. */
function FileStatusIcon({ status }: { status: FileEntry["status"] }) {
  switch (status) {
    case "completed":
      return <CheckCircle2 className="h-3 w-3 text-emerald-600 shrink-0" />;
    case "failed":
      return <XCircle className="h-3 w-3 text-destructive shrink-0" />;
    case "processing":
      return <Loader2 className="h-3 w-3 text-primary shrink-0 animate-spin" />;
    default:
      return <Circle className="h-3 w-3 text-muted-foreground/40 shrink-0" />;
  }
}

/** File selection indicator shown in left panel */
function FileSelectionInfo({
  files,
  fileEntries,
  selectedIndex,
  onSelect,
  onClear,
  onAddMore,
}: {
  files: File[];
  fileEntries: FileEntry[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  onClear: () => void;
  onAddMore: () => void;
}) {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);

  if (files.length === 0) {
    return <p className="text-xs text-muted-foreground italic">{t.toolPage.emptyPrompt}</p>;
  }

  const showToggle = files.length > COLLAPSED_LIMIT;
  const visible = expanded ? files : files.slice(0, COLLAPSED_LIMIT);
  const hasAnyProcessed = fileEntries.some(
    (e) => e.status === "completed" || e.status === "failed",
  );

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-foreground">Files ({files.length})</span>
        <button
          type="button"
          onClick={onAddMore}
          className="text-xs text-primary hover:text-primary/80"
        >
          + Add more
        </button>
      </div>

      <div className="space-y-0.5">
        {visible.map((file, i) => {
          const isSelected = i === selectedIndex;
          const entry = fileEntries[i];
          return (
            <button
              key={entry?.blobUrl ?? `${file.name}-${file.size}-${file.lastModified}`}
              type="button"
              onClick={() => onSelect(i)}
              className={`w-full flex items-center gap-1.5 text-xs rounded px-2 py-1.5 text-start transition-colors ${isSelected ? "bg-primary/10 text-foreground" : "text-muted-foreground hover:bg-muted"}`}
            >
              {hasAnyProcessed && entry ? (
                <FileStatusIcon status={entry.status} />
              ) : (
                isSelected && <CheckCircle2 className="h-3 w-3 text-primary shrink-0" />
              )}
              <span className="truncate flex-1 min-w-0">{file.name}</span>
              <span className="shrink-0 text-[10px] text-muted-foreground">
                {getFileFormat(file.name)}
              </span>
              <span className="shrink-0 text-[10px] tabular-nums">{formatFileSize(file.size)}</span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between">
        {showToggle ? (
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="text-xs text-primary hover:text-primary/80"
          >
            {expanded ? "Show less" : `Show ${files.length - COLLAPSED_LIMIT} more`}
          </button>
        ) : (
          <span />
        )}
        <button
          type="button"
          onClick={onClear}
          className="text-xs text-muted-foreground hover:text-foreground"
        >
          Clear all
        </button>
      </div>
    </div>
  );
}

export interface ToolPageProps {
  embedded?: boolean;
  embeddedModality?: string;
  embeddedToolId?: string;
  onBack?: () => void;
}

export function ToolPage({
  embedded = false,
  embeddedModality,
  embeddedToolId,
  onBack,
}: ToolPageProps = {}) {
  const { t, locale } = useTranslation();
  const params = useParams<{ modality: string; toolId: string }>();
  const rawToolId = embedded ? (embeddedToolId ?? params.toolId) : params.toolId;
  const toolId = normalizeToolId(rawToolId);
  useUtmAttribution(toolId);
  const location = useLocation();
  const tool = useMemo(() => TOOLS.find((t) => t.id === toolId), [toolId]);
  const registryEntry = useMemo(
    () => (toolId ? getToolRegistryEntry(toolId) : undefined),
    [toolId],
  );
  const isAiTool = toolId ? (PYTHON_SIDECAR_TOOLS as readonly string[]).includes(toolId) : false;
  const featuresLoaded = useFeaturesStore((s) => s.loaded);
  const featureBundles = useFeaturesStore((s) => s.bundles);
  const fetchFeatures = useFeaturesStore((s) => s.fetch);
  const featureBundle = useMemo(() => {
    if (!toolId) return null;
    const required = getRequiredBundlesForTool(toolId);
    if (required.length === 0) return null;
    // A tool can need more than one bundle (e.g. passport-photo needs
    // background-removal AND face-detection). Surface the first one that is
    // still missing so the install prompt asks for what's actually needed;
    // once everything is installed, fall back to the primary bundle.
    for (const bundleId of required) {
      const bundle = featureBundles.find((b) => b.id === bundleId);
      if (bundle && bundle.status !== "installed") return bundle;
    }
    return featureBundles.find((b) => b.id === required[0]) ?? null;
  }, [toolId, featureBundles]);
  const toolInstalled = featureBundle ? featureBundle.status === "installed" : !isAiTool;
  // Always default to true so users land immediately in the active tool workspace without blocking
  const [bypassedAiPrompt, setBypassedAiPrompt] = useState(true);
  const showSizeComparison = toolId === "compress" || toolId === "optimize-for-web";
  usePageTitle(tool ? getToolName(t, tool.id, tool.name) : undefined);
  const { hasPermission } = useAuth();
  const isAdmin = hasPermission("settings:write");
  const disabledTools = useSettingsStore((s) => s.disabledTools);

  // 스크롤바 폭 실측 (Windows 환경 15px 누수 방지)
  const [scrollbarWidth, setScrollbarWidth] = useState(0);
  useEffect(() => {
    const mainEl = document.getElementById("main-content");
    if (!mainEl) return;
    const measure = () => setScrollbarWidth(mainEl.offsetWidth - mainEl.clientWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(mainEl);
    return () => ro.disconnect();
  }, []);

  // Oryzo v2 Hero Showcase Floating Entry Timeline
  const heroContainerRef = useRef<HTMLDivElement>(null);
  const heroBadgeRef = useRef<HTMLDivElement>(null);
  const heroHeadlineRef = useRef<HTMLDivElement>(null);
  const heroCardRef = useRef<HTMLDivElement>(null);

  const breadcrumb = useMemo(() => {
    if (!tool) return undefined;
    const section = toolSection(tool);
    const sectionInfo = SECTIONS.find((s) => s.id === section);
    return {
      modality: sectionInfo?.name ?? section,
      modalityTab: section,
      toolName: getToolName(t, tool.id, tool.name),
    };
  }, [tool, t]);

  useEffect(() => {
    if (isAiTool) fetchFeatures();
  }, [isAiTool, fetchFeatures]);

  useEffect(() => {
    if (tool) {
      recordRecentTool(tool.id);
      import("@/lib/analytics").then(({ track }) => {
        track(ANALYTICS_EVENTS.TOOL_OPENED, {
          tool_id: tool.id,
          modality: tool.modality,
          category: tool.category,
        });
      });
    }
  }, [tool]);

  const {
    files,
    entries,
    setFiles,
    addFiles,
    reset,
    processedUrl,
    processedPreviewUrl,
    originalBlobUrl,
    originalSize,
    processedSize,
    selectedFileName,
    selectedFileSize,
    undoProcessing,
    batchZipBlob,
    batchZipFilename,
    selectedIndex,
    setSelectedIndex,
    navigateNext,
    navigatePrev,
    currentEntry,
  } = useFileStore();
  const hasFile = files.length > 0;

  // Oryzo v2 Hero Showcase Cinematic Scale-Overlap Floating Timeline (Zero-FOUC Pre-Paint Engine)
  useLayoutEffect(() => {
    if (hasFile) return;
    if (!heroContainerRef.current) return;

    const ctx = gsap.context(() => {
      // 1. 브라우저 첫 페인트 이전에 출발 지점(Pre-Paint State) 엄격 선점 (FOUC 100% 방지)
      gsap.set(heroBadgeRef.current, { y: -20, opacity: 0, force3D: true });
      gsap.set(heroHeadlineRef.current, { y: 30, opacity: 0, force3D: true });
      gsap.set(heroCardRef.current, {
        y: 36,
        scale: 0.95,
        opacity: 0,
        transformOrigin: "center 15%",
        force3D: true,
      });

      // 2. Oryzo v2 시네마틱 스케일 오버랩 부양 시퀀스
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => {
          // 96.0px 황금비 간격 및 레이아웃 무결성 유지를 위해 애니메이션 완료 시 인라인 transform 소거
          gsap.set(
            [heroBadgeRef.current, heroHeadlineRef.current, heroCardRef.current],
            { clearProps: "transform,opacity" },
          );
        },
      });

      tl.to(heroBadgeRef.current, { y: 0, opacity: 1, duration: 0.6 })
        .to(heroHeadlineRef.current, { y: 0, opacity: 1, duration: 0.8 }, "-=0.3")
        .to(heroCardRef.current, { y: 0, scale: 1, opacity: 1, duration: 0.9 }, "-=0.55");
    }, heroContainerRef);

    return () => ctx.revert();
  }, [toolId, hasFile]);
  const isMobile = useMobile();
  const hasMultiple = entries.length > 1;
  const hasPrev = selectedIndex > 0;
  const hasNext = selectedIndex < entries.length - 1;

  const liveMessage = useMemo(() => {
    if (!currentEntry) return "";
    if (currentEntry.status === "completed" && processedUrl) return t.a11y.processingComplete;
    if (currentEntry.status === "failed") return t.a11y.processingFailed;
    return "";
  }, [currentEntry, processedUrl, t.a11y.processingComplete, t.a11y.processingFailed]);

  const handleImageKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        navigatePrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        navigateNext();
      }
    },
    [navigateNext, navigatePrev],
  );
  const [mobileSettingsOpen, setMobileSettingsOpen] = useState(false);
  const [failedFeedbackOpen, setFailedFeedbackOpen] = useState(false);
  const [previewTransform, setPreviewTransform] = useState<PreviewTransform | null>(null);
  const [previewFilter, setPreviewFilter] = useState<string>("");
  const [imageWrapperStyle, setImageWrapperStyle] = useState<React.CSSProperties | null>(null);
  const [imageWrapperChildren, setImageWrapperChildren] = useState<React.ReactNode>(null);
  const [bgPreview, setBgPreview] = useState<BgPreviewState | null>(null);
  const failedFeedbackCategory = classifyFeedbackError(currentEntry?.error);

  const [cropCrop, setCropCrop] = useState<Crop>({
    unit: "%",
    x: 0,
    y: 0,
    width: 100,
    height: 100,
  });
  const [cropAspect, setCropAspect] = useState<number | undefined>(undefined);
  const [cropShowGrid, setCropShowGrid] = useState(true);
  const [cropImgDimensions, setCropImgDimensions] = useState<{
    width: number;
    height: number;
  } | null>(null);

  const cropState = useMemo(
    () => ({
      crop: cropCrop,
      aspect: cropAspect,
      showGrid: cropShowGrid,
      imgDimensions: cropImgDimensions,
    }),
    [cropCrop, cropAspect, cropShowGrid, cropImgDimensions],
  );

  // Perspective Crop state
  const [perspectiveCorners, setPerspectiveCorners] = useState<PerspectiveCorners>({
    tl: { x: 8, y: 8 },
    tr: { x: 92, y: 8 },
    br: { x: 92, y: 92 },
    bl: { x: 8, y: 92 },
  });
  const [perspectiveFilter, setPerspectiveFilter] = useState<PerspectiveFilter>("magic");
  const [perspectivePreset, setPerspectivePreset] = useState<PerspectivePreset>("free");

  // Eraser state
  const eraserRef = useRef<EraserCanvasRef | null>(null);
  const [eraserHasStrokes, setEraserHasStrokes] = useState(false);
  const [eraserBrushSize, setEraserBrushSize] = useState(30);
  const [eraserMode, setEraserMode] = useState<"brush" | "lasso">("brush");
  const [eraserMaskedCount, setEraserMaskedCount] = useState(0);
  // Center of the painted mask as a 0-100 percentage, used to init the slider at the erased spot
  const [eraserSliderInitPos, setEraserSliderInitPos] = useState<number | null>(null);

  // Sign state
  const signCanvasRef = useRef<SignCanvasRef | null>(null);
  const [signHasSelection, setSignHasSelection] = useState(false);
  const [signPlacementCount, setSignPlacementCount] = useState(0);

  // Page-level drag overlay state
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const dragCounter = useRef(0);
  const isMultiFileTool = toolId ? MULTI_FILE_TOOLS.has(toolId) : false;

  // Generator tools (no-dropzone): full-page landing view vs active editor view
  const [generatorEditorActive, setGeneratorEditorActive] = useState(false);

  // biome-ignore lint/correctness/useExhaustiveDependencies: toolId triggers intentional reset on tool navigation
  useEffect(() => {
    const fromLibrary = (location.state as { fromLibrary?: boolean } | null)?.fromLibrary;
    if (!fromLibrary) {
      useFileStore.getState().reset();
    }

    useBase64Store.getState().reset();
    useCollageStore.getState().reset();
    useDuplicateStore.getState().reset();
    usePdfToImageStore.getState().reset();
    useQrStore.getState().reset();
    useSplitStore.getState().reset();
    useHtmlToImageStore.getState().reset();

    setPreviewTransform(null);
    setPreviewFilter("");
    setBgPreview(null);
    setCropCrop({ unit: "%", x: 0, y: 0, width: 100, height: 100 });
    setCropAspect(undefined);
    setCropShowGrid(true);
    setCropImgDimensions(null);
    setEraserHasStrokes(false);
    setEraserMaskedCount(0);
    setEraserBrushSize(30);
    setEraserSliderInitPos(null);
    setMobileSettingsOpen(false);
    setGeneratorEditorActive(false);
  }, [toolId]);

  const toolAccept = registryEntry?.accept ?? (tool?.acceptedInputs?.join(",") || undefined);
  const acceptsAnyFile = !registryEntry?.accept && tool?.acceptedInputs?.length === 0;
  const toolAcceptExts = useMemo(
    () =>
      toolAccept
        ?.split(",")
        .map((e) => e.trim().replace(/^\./, "").toLowerCase())
        .filter(Boolean),
    [toolAccept],
  );
  const toolFileFilter = useMemo(() => {
    if (acceptsAnyFile) return () => true;
    if (!toolAcceptExts || toolAcceptExts.length === 0) return undefined;
    return (file: File) => {
      const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
      return toolAcceptExts.includes(ext);
    };
  }, [toolAcceptExts, acceptsAnyFile]);
  const toolAcceptDescription = useMemo(
    () =>
      toolAcceptExts && toolAcceptExts.length > 0
        ? `${toolAcceptExts.map((e) => e.toUpperCase()).join(", ")} files only`
        : undefined,
    [toolAcceptExts],
  );

  const handleFiles = useCallback(
    (newFiles: File[]) => {
      setEraserSliderInitPos(null);
      reset();
      setFiles(newFiles);
    },
    [setFiles, reset],
  );

  const handleUrlImport = useCallback(
    (file: File) => {
      addFiles([file]);
    },
    [addFiles],
  );

  const handleUndo = useCallback(() => {
    undoProcessing();
    setEraserSliderInitPos(null);
  }, [undoProcessing]);

  const startOver = useCallback(() => {
    reset();
  }, [reset]);

  const handleAddMore = useCallback(() => {
    const input = document.createElement("input");
    input.type = "file";
    input.multiple = true;
    if (!acceptsAnyFile) {
      input.accept =
        toolAccept ??
        "image/*,.avif,.heic,.heif,.hif,.jxl,.dng,.cr2,.cr3,.nef,.nrw,.arw,.orf,.rw2,.raf,.pef,.3fr,.iiq,.srw,.x3f,.rwl,.gpr,.fff,.mrw,.mef,.kdc,.dcr,.erf,.ptx,.tga,.psd,.exr,.hdr,.svgz,.jp2,.j2k,.qoi,.eps,.dds,.cur,.apng,.dpx,.cin,.fits,.ppm,.pgm,.pbm,.pfm";
    }
    input.onchange = (e) => {
      const selected = Array.from((e.target as HTMLInputElement).files || []);
      const newFiles = toolFileFilter ? selected.filter(toolFileFilter) : selected;
      if (newFiles.length > 0) addFiles(newFiles);
    };
    input.click();
  }, [addFiles, toolAccept, toolFileFilter, acceptsAnyFile]);

  // Page-level drag handlers (active when a file is already loaded)
  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    dragCounter.current++;
    if (e.dataTransfer.types.includes("Files")) {
      setIsDraggingOver(true);
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  const handleDragLeave = useCallback(() => {
    dragCounter.current--;
    if (dragCounter.current === 0) setIsDraggingOver(false);
  }, []);

  const handlePageDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      dragCounter.current = 0;
      setIsDraggingOver(false);
      const droppedFiles = Array.from(e.dataTransfer.files);
      if (droppedFiles.length === 0) return;
      const validFiles = toolFileFilter ? droppedFiles.filter(toolFileFilter) : droppedFiles;
      if (validFiles.length === 0) return;
      if (isMultiFileTool) {
        addFiles(validFiles);
      } else {
        setFiles(validFiles);
      }
    },
    [toolFileFilter, addFiles, setFiles, isMultiFileTool],
  );

  // Document-level paste handler (skip for generator tools that don't accept file input)
  useEffect(() => {
    if (registryEntry?.displayMode === "no-dropzone") return;

    const handlePaste = (e: ClipboardEvent) => {
      const pastedFiles: File[] = [];
      if (e.clipboardData?.files.length) {
        pastedFiles.push(...Array.from(e.clipboardData.files));
      } else if (e.clipboardData?.items) {
        for (const item of Array.from(e.clipboardData.items)) {
          if (item.kind === "file") {
            const file = item.getAsFile();
            if (file) pastedFiles.push(file);
          }
        }
      }
      if (pastedFiles.length > 0) {
        e.preventDefault();
        const filtered = toolFileFilter ? pastedFiles.filter(toolFileFilter) : pastedFiles;
        if (filtered.length > 0) {
          if (isMultiFileTool) addFiles(filtered);
          else setFiles(filtered);
        }
      }
    };

    document.addEventListener("paste", handlePaste);
    return () => document.removeEventListener("paste", handlePaste);
  }, [toolFileFilter, isMultiFileTool, addFiles, setFiles, registryEntry?.displayMode]);

  const [batchAdModalOpen, setBatchAdModalOpen] = useState(false);
  const [batchDownloadUrl, setBatchDownloadUrl] = useState<string | null>(null);

  const handleDownloadAll = useCallback(() => {
    if (!batchZipBlob) return;
    const url = URL.createObjectURL(batchZipBlob);
    const fname = batchZipFilename ?? "processed-files.zip";

    // 스마트 빈도 제어: 하루 첫 1~2회는 광고 모달 없이 즉시 쾌속 다운로드
    if (shouldBypassAdForFrequency()) {
      triggerDownload(url, fname);
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      return;
    }

    setBatchDownloadUrl(url);
    setBatchAdModalOpen(true);
  }, [batchZipBlob, batchZipFilename]);

  const handleBatchModalDismiss = useCallback(() => {
    setBatchAdModalOpen(false);
    if (batchDownloadUrl) {
      URL.revokeObjectURL(batchDownloadUrl);
      setBatchDownloadUrl(null);
    }
  }, [batchDownloadUrl]);

  if (toolId && TOOLS.some((tt) => tt.id === toolId) && disabledTools.includes(toolId)) {
    const disabledContent = (
      <div className="flex flex-col items-center justify-center h-full min-h-[300px] gap-4 text-muted-foreground">
        <p className="text-lg font-medium">{t.toolPage.disabledByAdmin}</p>
        <button
          type="button"
          onClick={onBack}
          className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium cursor-pointer"
        >
          {t.toolPage.browseOtherTools}
        </button>
      </div>
    );
    if (embedded) return disabledContent;
    return <AppLayout>{disabledContent}</AppLayout>;
  }

  if (!tool || !registryEntry) {
    const notFoundContent = (
      <div className="flex flex-col items-center justify-center h-full min-h-[300px] gap-4 text-muted-foreground">
        <p className="text-lg font-medium">{t.toolPage.notFound}</p>
        <button
          type="button"
          onClick={onBack}
          className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium cursor-pointer"
        >
          {t.common.goHome}
        </button>
      </div>
    );
    if (embedded) return notFoundContent;
    return <AppLayout>{notFoundContent}</AppLayout>;
  }

  if (isAiTool && !featuresLoaded && hasFile) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-full text-muted-foreground">
          {t.common.loading}
        </div>
      </AppLayout>
    );
  }

  if (isAiTool && !toolInstalled && featureBundle && !bypassedAiPrompt) {
    return (
      <AppLayout breadcrumb={breadcrumb}>
        {/* min-h-full (not flex-1): AppLayout's <main> is a block scroll
            container, so flex-1 collapses to content height and the prompt
            hugs the top instead of centering. */}
        <div className="min-h-full bg-muted/20 flex items-center justify-center py-8">
          <FeatureInstallPrompt
            bundle={featureBundle}
            isAdmin={isAdmin}
            toolId={toolId}
            toolName={tool?.name}
            toolDescription={tool?.description}
            onBypass={() => setBypassedAiPrompt(true)}
          />
        </div>
      </AppLayout>
    );
  }

  const IconComponent =
    (ICON_MAP[tool.icon] as React.ComponentType<{ className?: string }>) ?? FileImage;

  const hasProcessed = !!processedUrl;
  const isProcessing = currentEntry?.status === "processing";
  const displayMode = registryEntry.displayMode;
  const isNoDropzone = displayMode === "no-dropzone";
  const isLivePreview = registryEntry.livePreview ?? false;

  // Derive processed file info: protect against raw blob UUIDs and missing extensions
  const rawLastSegment = processedUrl ? decodeURIComponent(processedUrl.split("/").pop() ?? "") : "";
  const isRawUuidOrBlob =
    !rawLastSegment ||
    processedUrl?.startsWith("blob:") ||
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(rawLastSegment);

  const originalBase = currentEntry?.file?.name
    ? currentEntry.file.name.replace(/\.[^/.]+$/, "")
    : "snapcut_result";

  const defaultExt = (tool?.id === "remove-background" || tool?.id === "remove-bg") ? "png" : "png";

  let resolvedFileName = currentEntry?.processedFilename;
  if (!resolvedFileName || (isRawUuidOrBlob && resolvedFileName === rawLastSegment)) {
    if (!isRawUuidOrBlob && rawLastSegment.includes(".")) {
      resolvedFileName = rawLastSegment;
    } else {
      const suffix = (tool?.id === "remove-background" || tool?.id === "remove-bg") ? "_nobg" : `_${tool?.id ?? "result"}`;
      resolvedFileName = `${originalBase}${suffix}.${defaultExt}`;
    }
  }

  const rawExt = resolvedFileName.includes(".")
    ? (resolvedFileName.split(".").pop()?.toUpperCase() || "PNG")
    : "PNG";
  const processedFileType = /^[A-Z0-9]{2,5}$/.test(rawExt) ? rawExt : "PNG";

  const processedFileName = resolvedFileName.includes(".")
    ? resolvedFileName
    : `${resolvedFileName}.${processedFileType.toLowerCase()}`;
  const isProcessedPreviewable = processedUrl
    ? canBrowserPreview(processedUrl, currentEntry?.processedFilename ?? processedFileName)
    : false;
  // Use server-generated preview for non-previewable formats (HEIC, TIFF).
  // Falls back to the upload-decoded blobUrl so TIFF/DNG always have a renderable src.
  const displayUrl = (processedPreviewUrl ??
    (isProcessedPreviewable ? processedUrl : null) ??
    originalBlobUrl ??
    processedUrl) as string;

  // Build settings props
  const settingsProps = {
    onPreviewTransform: isLivePreview ? setPreviewTransform : undefined,
    onPreviewFilter: isLivePreview ? setPreviewFilter : undefined,
    onImageStyle: isLivePreview ? setImageWrapperStyle : undefined,
    onImageOverlay: isLivePreview ? (c: React.ReactNode) => setImageWrapperChildren(c) : undefined,
    onBgPreview: setBgPreview,
    cropProps:
      displayMode === "interactive-crop"
        ? {
            cropState,
            onCropChange: setCropCrop,
            onAspectChange: setCropAspect,
            onGridToggle: setCropShowGrid,
          }
        : undefined,
    perspectiveProps:
      displayMode === "interactive-perspective"
        ? {
            corners: perspectiveCorners,
            onCornersChange: setPerspectiveCorners,
            filter: perspectiveFilter,
            onFilterChange: setPerspectiveFilter,
            preset: perspectivePreset,
            onPresetChange: setPerspectivePreset,
            imgDimensions: cropImgDimensions,
          }
        : undefined,
    eraserProps:
      displayMode === "interactive-eraser"
        ? {
            eraserRef,
            hasStrokes: eraserHasStrokes,
            brushSize: eraserBrushSize,
            onBrushSizeChange: setEraserBrushSize,
            mode: eraserMode,
            onModeChange: setEraserMode,
            onMaskCenter: setEraserSliderInitPos,
            maskedFileCount: eraserMaskedCount,
          }
        : undefined,
    signProps:
      displayMode === "interactive-sign"
        ? {
            canvasRef: signCanvasRef,
            hasSelection: signHasSelection,
            placementCount: signPlacementCount,
          }
        : undefined,
  };

  const ToolSettings = registryEntry.Settings;

  // Render the image viewer based on display mode
  function renderImageArea() {
    if (isNoDropzone) {
      if (registryEntry?.ResultsPanel) {
        const Panel = registryEntry.ResultsPanel;
        return (
          <Suspense fallback={<div className="text-sm text-muted-foreground">Loading...</div>}>
            <Panel />
          </Suspense>
        );
      }
      return (
        <div className="text-center text-muted-foreground">
          <p className="text-sm">{t.toolPage.configureAndGenerate}</p>
        </div>
      );
    }

    // Media player: waveform for audio, native <video> for video
    if (displayMode === "media-player" && hasFile) {
      if (tool?.modality === "audio") {
        const audioSrc = processedUrl ?? originalBlobUrl;
        if (audioSrc) {
          if (tool?.id === "trim-audio") {
            return (
              <Suspense fallback={<div className="text-sm text-muted-foreground">Loading...</div>}>
                <AudioWaveformCutter src={audioSrc} filename={currentEntry?.file?.name} />
              </Suspense>
            );
          }
          return (
            <Suspense fallback={<div className="text-sm text-muted-foreground">Loading...</div>}>
              <WaveformPlayer src={audioSrc} />
            </Suspense>
          );
        }
      }
      // Tools that convert video to a non-video format (gif, webp, frames):
      // after processing, show the result as an image instead of a video player
      if (hasProcessed && processedUrl) {
        const outName = currentEntry?.processedFilename ?? processedFileName;
        const ext = outName.split(".").pop()?.toLowerCase();
        if (ext && ["gif", "webp", "png", "jpg", "jpeg", "apng"].includes(ext)) {
          return (
            <ImageViewer
              src={processedUrl}
              filename={outName}
              fileSize={currentEntry?.processedSize ?? 0}
            />
          );
        }
      }
      // Check if the current file is browser-playable
      const currentFileName = hasProcessed
        ? (currentEntry?.processedFilename ?? processedFileName ?? "")
        : (currentEntry?.file?.name ?? "");
      const currentExt = currentFileName.split(".").pop()?.toLowerCase() ?? "";
      const nativeVideoExts = new Set(["mp4", "webm", "ogg", "ogv", "m4v", "mov"]);
      const isNativeVideo = nativeVideoExts.has(currentExt);

      if (!isNativeVideo && currentExt) {
        const previewFile = hasProcessed ? undefined : currentEntry?.file;
        const previewSrc = hasProcessed ? (processedUrl ?? originalBlobUrl) : undefined;
        const previewSize = hasProcessed
          ? (currentEntry?.processedSize ?? 0)
          : (currentEntry?.file?.size ?? 0);
        return (
          <Suspense fallback={<div className="text-sm text-muted-foreground">Loading...</div>}>
            <NonNativePreview
              file={previewFile}
              src={previewSrc}
              filename={currentFileName}
              fileSize={previewSize}
              modality="video"
            />
          </Suspense>
        );
      }
      return (
        <Suspense fallback={<div className="text-sm text-muted-foreground">Loading...</div>}>
          <MediaPlayerView />
        </Suspense>
      );
    }

    // Document viewer: pdf.js canvas with pagination
    if (displayMode === "document" && hasFile) {
      return (
        <Suspense fallback={<div className="text-sm text-muted-foreground">Loading...</div>}>
          <DocumentView />
        </Suspense>
      );
    }

    // Show error state for failed batch files (before interactive canvas blocks,
    // which also match !hasProcessed and would show the canvas instead of the error)
    if (hasFile && !hasProcessed && currentEntry?.status === "failed") {
      return (
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="text-center max-w-sm">
            <AlertCircle className="mx-auto h-10 w-10 text-destructive mb-3" />
            <p className="font-medium text-foreground mb-1">
              {currentEntry.error || t.toolPage.processingFailed}
            </p>
            <p className="text-sm text-muted-foreground mb-4">{t.toolPage.settingsSaved}</p>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={handleUndo}
                className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:opacity-90"
              >
                {t.toolPage.tryAgain}
              </button>
              <button
                type="button"
                onClick={startOver}
                className="px-4 py-2 rounded-md text-sm text-muted-foreground hover:text-foreground"
              >
                {t.toolPage.tryDifferentFile}
              </button>
              <button
                type="button"
                onClick={() => setFailedFeedbackOpen(true)}
                className="px-4 py-2 rounded-md border border-border text-sm text-muted-foreground hover:bg-muted hover:text-foreground inline-flex items-center justify-center gap-2"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                {t.feedback.reportIssue}
              </button>
            </div>
          </div>
        </div>
      );
    }

    // Generator / no-dropzone tools with dedicated results panel (barcode-generate, qr-generate, etc.)
    if (isNoDropzone && registryEntry?.ResultsPanel) {
      const ResultsPanel = registryEntry.ResultsPanel;
      return (
        <Suspense fallback={<div className="text-sm text-muted-foreground p-8 flex items-center justify-center">Loading...</div>}>
          <ResultsPanel />
        </Suspense>
      );
    }

    // Custom results panel (find-duplicates, etc.)
    if (displayMode === "custom-results" && registryEntry?.ResultsPanel) {
      if (!hasFile)
        return (
          <Dropzone
            onFiles={handleFiles}
            onUrlImport={handleUrlImport}
            accept={toolAccept ?? "image/*"}
            multiple
            currentFiles={files}
            fileFilter={toolFileFilter}
            acceptDescription={toolAcceptDescription}
          />
        );
      const ResultsPanel = registryEntry.ResultsPanel;
      return (
        <Suspense fallback={<div className="text-sm text-muted-foreground">Loading...</div>}>
          <ResultsPanel />
        </Suspense>
      );
    }

    if (displayMode === "interactive-crop" && hasFile && !hasProcessed && originalBlobUrl) {
      return (
        <CropCanvas
          imageSrc={originalBlobUrl}
          crop={cropCrop}
          aspect={cropAspect}
          showGrid={cropShowGrid}
          imgDimensions={cropImgDimensions}
          onCropChange={setCropCrop}
          onImageLoad={setCropImgDimensions}
        />
      );
    }

    if (displayMode === "interactive-perspective" && hasFile && !hasProcessed && originalBlobUrl) {
      return (
        <PerspectiveCropCanvas
          imageSrc={originalBlobUrl}
          corners={perspectiveCorners}
          imgDimensions={cropImgDimensions}
          onCornersChange={setPerspectiveCorners}
          onImageLoad={setCropImgDimensions}
        />
      );
    }

    if (
      displayMode === "interactive-eraser" &&
      hasFile &&
      !hasProcessed &&
      originalBlobUrl &&
      !currentEntry?.previewLoading
    ) {
      return (
        <EraserCanvas
          ref={eraserRef}
          imageSrc={originalBlobUrl}
          brushSize={eraserBrushSize}
          mode={eraserMode}
          onStrokeChange={setEraserHasStrokes}
          onMaskedCountChange={setEraserMaskedCount}
        />
      );
    }

    // After erasing: compare clean original vs inpainted result.
    // Initialise the divider at the center of the painted area so the comparison
    // lands right where the object was removed.
    if (displayMode === "interactive-eraser" && hasProcessed && originalBlobUrl) {
      return (
        <BeforeAfterSlider
          beforeSrc={originalBlobUrl}
          afterSrc={displayUrl}
          beforeSize={showSizeComparison ? (originalSize ?? undefined) : undefined}
          afterSize={showSizeComparison ? (processedSize ?? undefined) : undefined}
          initialPosition={eraserSliderInitPos ?? 50}
        />
      );
    }

    if (displayMode === "interactive-sign" && hasFile && originalBlobUrl) {
      return (
        <SignCanvas
          ref={signCanvasRef}
          fileUrl={originalBlobUrl}
          onSelectionChange={setSignHasSelection}
          onCountChange={setSignPlacementCount}
        />
      );
    }

    if (displayMode === "interactive-split" && hasFile && originalBlobUrl) {
      if (registryEntry?.ResultsPanel) {
        const Panel = registryEntry.ResultsPanel;
        return (
          <Suspense fallback={<div className="text-sm text-muted-foreground">Loading...</div>}>
            <Panel />
          </Suspense>
        );
      }
    }

    // Non-previewable format with no fallback at all - show success card
    if (hasProcessed && !isProcessedPreviewable && !processedPreviewUrl && !originalBlobUrl) {
      return (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center p-8 max-w-xs">
            <div className="mx-auto w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 flex items-center justify-center mb-4">
              <CheckCircle2 className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
            </div>
            <p className="font-medium text-foreground mb-1">{t.toolPage.conversionComplete}</p>
            <p className="text-sm text-muted-foreground mb-1">{processedFileName}</p>
            {processedSize != null && (
              <p className="text-xs text-muted-foreground/60">
                {processedFileType} &middot; {formatFileSize(processedSize)}
              </p>
            )}
          </div>
        </div>
      );
    }

    if (
      hasProcessed &&
      originalBlobUrl &&
      (displayMode === "side-by-side" || displayMode === "interactive-crop" || displayMode === "interactive-perspective")
    ) {
      return (
        <SideBySideComparison
          beforeSrc={originalBlobUrl}
          afterSrc={displayUrl}
          beforeSize={showSizeComparison ? (originalSize ?? undefined) : undefined}
          afterSize={showSizeComparison ? (processedSize ?? undefined) : undefined}
        />
      );
    }

    if (hasProcessed && originalBlobUrl && displayMode === "no-comparison") {
      return (
        <ImageViewer src={displayUrl} filename={processedFileName} fileSize={processedSize ?? 0} />
      );
    }

    // For live-preview tools: keep showing the CSS-styled original so WYSIWYG.
    // The server-rendered result is available via download.
    if (hasProcessed && originalBlobUrl && displayMode === "live-preview" && imageWrapperStyle) {
      return (
        <ImageViewer
          src={originalBlobUrl}
          filename={selectedFileName ?? files[0].name}
          fileSize={selectedFileSize ?? files[0].size}
          imageWrapperStyle={imageWrapperStyle}
          imageWrapperChildren={imageWrapperChildren}
        />
      );
    }

    if (hasProcessed && originalBlobUrl && displayMode === "live-preview") {
      return (
        <ImageViewer src={displayUrl} filename={processedFileName} fileSize={processedSize ?? 0} />
      );
    }

    if (hasProcessed && originalBlobUrl) {
      return (
        <BeforeAfterSlider
          beforeSrc={originalBlobUrl}
          afterSrc={displayUrl}
          beforeSize={showSizeComparison ? (originalSize ?? undefined) : undefined}
          afterSize={showSizeComparison ? (processedSize ?? undefined) : undefined}
          bgPreview={bgPreview}
        />
      );
    }

    if (hasFile && currentEntry?.previewLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full gap-3 text-center">
          <Loader2 className="h-8 w-8 text-muted-foreground animate-spin" />
          <p className="text-sm text-muted-foreground">{t.toolPage.generatingPreview}</p>
          <p className="text-xs text-muted-foreground">{selectedFileName}</p>
        </div>
      );
    }

    if (hasFile && originalBlobUrl) {
      const fname = selectedFileName ?? files[0].name;
      const fsize = selectedFileSize ?? files[0].size;
      if (!canBrowserPreview(originalBlobUrl, fname)) {
        const ext = fname.split(".").pop()?.toUpperCase() ?? "";
        const previewModality =
          tool?.modality === "video" ? "video" : tool?.modality === "audio" ? "audio" : null;
        if (previewModality && currentEntry?.file) {
          return (
            <Suspense fallback={<div className="text-sm text-muted-foreground">Loading...</div>}>
              <NonNativePreview
                file={currentEntry.file}
                filename={fname}
                fileSize={fsize}
                modality={previewModality}
              />
            </Suspense>
          );
        }
        return (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center p-8 max-w-xs">
              <div className="mx-auto w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
                <FileImage className="h-8 w-8 text-muted-foreground" />
              </div>
              <p className="font-medium text-foreground mb-1">{fname}</p>
              <p className="text-sm text-muted-foreground mb-1">
                {ext} &middot; {formatFileSize(fsize)}
              </p>
              <p className="text-xs text-muted-foreground/60">{t.toolPage.previewUnavailable}</p>
            </div>
          </div>
        );
      }
      return (
        <ImageViewer
          src={originalBlobUrl}
          filename={fname}
          fileSize={fsize}
          originalWidth={currentEntry?.originalWidth}
          originalHeight={currentEntry?.originalHeight}
          {...(isLivePreview && previewTransform
            ? {
                cssRotate: previewTransform.rotate,
                cssFlipH: previewTransform.flipH,
                cssFlipV: previewTransform.flipV,
              }
            : {})}
          {...(isLivePreview && previewFilter ? { cssFilter: previewFilter } : {})}
          {...(isLivePreview && imageWrapperStyle ? { imageWrapperStyle } : {})}
          {...(isLivePreview && imageWrapperChildren ? { imageWrapperChildren } : {})}
        />
      );
    }

    return (
      <Dropzone
        onFiles={handleFiles}
        onUrlImport={handleUrlImport}
        accept={toolAccept ?? "image/*"}
        multiple
        currentFiles={files}
        fileFilter={toolFileFilter}
        acceptDescription={toolAcceptDescription}
      />
    );
  }

  // Navigation arrows (shared between mobile/desktop)
  function renderNavArrows() {
    return (
      <>
        {hasMultiple && hasPrev && (
          <button
            type="button"
            onClick={navigatePrev}
            className="absolute left-3 z-10 w-8 h-8 rounded-full bg-background/80 border border-border shadow-sm flex items-center justify-center hover:bg-background transition-colors"
            aria-label={t.a11y.previousImage}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        )}
        {hasMultiple && hasNext && (
          <button
            type="button"
            onClick={navigateNext}
            className="absolute right-3 z-10 w-8 h-8 rounded-full bg-background/80 border border-border shadow-sm flex items-center justify-center hover:bg-background transition-colors"
            aria-label={t.a11y.nextImage}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
        {hasMultiple && (
          <div
            role="status"
            aria-label={format(t.a11y.imageNOfTotal, {
              n: selectedIndex + 1,
              total: entries.length,
            })}
            className="absolute top-3 right-3 z-10 bg-background/80 border border-border px-2 py-0.5 rounded-full text-xs text-muted-foreground tabular-nums"
          >
            {selectedIndex + 1} / {entries.length}
          </div>
        )}
      </>
    );
  }

  // Batch stats for partial failure display
  const batchTotal = entries.length;
  const batchSuccess = entries.filter((e) => e.status === "completed").length;
  const batchFailed = entries.filter((e) => e.status === "failed").length;

  // Render the settings panel content (shared between mobile/desktop)
  function renderSettingsContent() {
    return (
      <>

        {!isNoDropzone && (
          <div className="space-y-2">
            <FileSelectionInfo
              files={files}
              fileEntries={entries}
              selectedIndex={selectedIndex}
              onSelect={setSelectedIndex}
              onClear={reset}
              onAddMore={handleAddMore}
            />
          </div>
        )}

        <div className="border-t border-border" />

        <div className={cn("space-y-2", hasProcessed && "[&_[data-testid*='download']]:hidden [&_a[download]]:hidden")}>
          <h3 className="text-sm font-medium text-muted-foreground">{t.common.settings}</h3>
          <Suspense fallback={<div className="text-xs text-muted-foreground">Loading...</div>}>
            <ToolSettings {...settingsProps} />
          </Suspense>
        </div>

        {currentEntry?.status === "failed" && (
          <button
            type="button"
            onClick={() => setFailedFeedbackOpen(true)}
            className="w-full py-2 rounded-lg border border-border text-muted-foreground hover:text-foreground hover:bg-muted text-xs font-medium flex items-center justify-center gap-2"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            {t.feedback.reportIssue}
          </button>
        )}

        {/* Batch & Single download is unified within ReviewPanel as Single Source of Truth */}
        {hasProcessed && (processedSize != null || batchZipBlob != null) && (
          <div className="animate-fade-in">
            <ReviewPanel
              filename={batchZipBlob ? (batchZipFilename ?? "batch-files.zip") : processedFileName}
              fileSize={batchZipBlob ? batchZipBlob.size : (processedSize ?? 0)}
              fileType={batchZipBlob ? "ZIP" : processedFileType}
              originalSize={originalSize ?? 0}
              downloadUrl={batchZipBlob ? (batchDownloadUrl || URL.createObjectURL(batchZipBlob)) : processedUrl}
              onUndo={handleUndo}
              onStartOver={startOver}
              currentToolId={tool?.id ?? ""}
              totalCount={batchTotal}
              successCount={batchSuccess}
              failedCount={batchFailed}
              engine={currentEntry?.engine}
              duration={currentEntry?.duration}
            />
          </div>
        )}
      </>
    );
  }

  // Full-width dropzone + E-E-A-T HCU Suite when no file is loaded (or generator tool in landing view)
  const shouldShowLanding = (!hasFile && !isNoDropzone) || (isNoDropzone && !generatorEditorActive);
  if (shouldShowLanding) {
    const toolName = tool ? getToolName(t, tool.id, tool.name) : "미디어 도구";
    const toolDescription = tool ? getToolDescription(t, tool.id, tool.description) : "";
    const categoryName = tool?.category?.toUpperCase() || "TOOL";

    const emptyStateContent = (
      <div
        id={embedded ? "embedded-tool-scroller" : "main-scroller"}
        className={cn(
          "relative z-10 w-full overflow-x-clip",
          embedded
            ? "bg-transparent shadow-none mb-0 min-h-0 pt-2"
            : "min-h-screen bg-[#f8fafc] mb-[420px] sm:mb-[380px] md:mb-[340px] rounded-b-[28px] md:rounded-b-[36px] shadow-[0_25px_60px_-15px_rgba(15,23,42,0.25)]"
        )}
      >
        <div ref={heroContainerRef} className={cn("max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", embedded ? "py-4 md:py-6" : "py-8 md:py-12")}>
          {/* Tool Header Section: H1 + Category Badge + BLUF Description */}
          <div className="text-center max-w-3xl mx-auto mb-10">
            {/* Swiss Minimalist Signature Pill Badge */}
            <div ref={heroBadgeRef} className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200/80 dark:border-slate-700/80 text-xs font-semibold mb-4 shadow-[0_2px_8px_-2px_rgba(15,23,42,0.06)]">
              <span className="w-2 h-2 rounded-full bg-[#FF4200] animate-pulse shrink-0" />
              <span className="font-mono text-[11px] font-extrabold tracking-wider uppercase text-slate-800 dark:text-slate-200">
                {categoryName} UTILITY
              </span>
              <span className="text-slate-300 dark:text-slate-600">|</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-md font-mono text-[11px]">
                HTTPS · AUTO-DELETE
              </span>
              <span className="text-slate-300 dark:text-slate-600">|</span>
              <span className="text-[#FF4200] font-bold text-xs">무료 시작</span>
            </div>

            {/* Oryzo v2 Exact Typography Block */}
            <div ref={heroHeadlineRef} className="mt-4 space-y-4 will-change-[transform,opacity]">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.18] word-keep-all">
                {toolName}
              </h1>

              {toolDescription && (
                <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 leading-relaxed font-normal max-w-2xl mx-auto word-keep-all">
                  {toolDescription}
                </p>
              )}
            </div>
          </div>

          {/* Main Dropzone Hero Card with Swiss Soft Glassmorphism Bento Architecture */}
          <div ref={heroCardRef} className="relative group mb-0 will-change-[transform,opacity] origin-top">
            {/* Ambient Glow Backdrop Aura */}
            <div 
              aria-hidden="true" 
              className="absolute -inset-1.5 bg-gradient-to-b from-orange-400/10 via-slate-200/20 to-transparent rounded-[36px] blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" 
            />
            
            <div className="relative bg-white dark:bg-slate-900/95 rounded-[28px] md:rounded-[36px] border border-slate-200/80 dark:border-slate-800 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.07),0_1px_3px_0_rgba(0,0,0,0.03)] p-6 sm:p-8 md:p-12 transition-all duration-300">
              {!isNoDropzone ? (
                <ToolDropzone
                  tool={tool}
                  accept={toolAccept}
                  fileFilter={toolFileFilter}
                  multiple
                  onFiles={handleFiles}
                  onUrlImport={handleUrlImport}
                />
              ) : (
                <div className="flex flex-col items-center justify-center py-6 sm:py-10 text-center space-y-6">
                  <div className="w-16 h-16 rounded-3xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shadow-sm">
                    <IconComponent className="w-8 h-8" />
                  </div>
                  <div className="space-y-2 max-w-lg">
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                      웹에서 바로 쓰는 {toolName}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                      {toolDescription || "별도 설치 없이 웹에서 바로 처리하며, 서버 처리 파일은 HTTPS 전송 후 약 1시간 뒤 자동 삭제됩니다."}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setGeneratorEditorActive(true)}
                    className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-primary text-white font-bold text-sm shadow-xl shadow-primary/25 hover:bg-primary/90 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    지금 무료로 {toolName} 시작하기
                  </button>
                </div>
              )}
            </div>
          </div>



          {/* Google AdSense E-E-A-T HCU Compliance Suite (Lazy-loaded Below-the-Fold) */}
          <Suspense fallback={<div className="w-full min-h-[240px]" aria-hidden="true" />}>
            <ToolEeatContent
              toolId={tool?.id || toolId || rawToolId || ""}
              toolName={toolName}
              category={tool?.category || "image"}
              locale={locale}
            />

            {/* Scrollitelling Smart Directional Bar & CTA - 독립 도구 페이지에서 활성화 (인라인 스튜디오는 home-page에서 단일 관리) */}
            {!embedded && (
              <>
                <DirectionalFloatingBar
                  toolName={toolName}
                  badgeText="WEB ENGINE"
                  actionText={
                    locale === "ko"
                      ? "작업 영역으로 이동"
                      : getCommonDictForLocale(locale).workspace?.scrollToWorkspace || "Go to Workspace"
                  }
                  onUploadClick={() => {
                    const mainEl = document.getElementById("main-content");
                    if (mainEl) {
                      mainEl.scrollTo({ top: 0, behavior: "smooth" });
                    } else {
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                  }}
                />
                <ScrollDepthModalCTA toolName={toolName} depthThreshold={0.68} />
              </>
            )}
          </Suspense>
        </div>

        {!embedded && (
          <div className="w-full pb-8 pt-2 flex flex-col items-center justify-center text-slate-400 text-xs gap-2 pointer-events-none">
            <div className="w-14 h-1.5 rounded-full bg-slate-200/80" />
            <span className="font-mono text-[11px] text-slate-400 tracking-wider">SNAP CUT ONLINE MEDIA ENGINE</span>
          </div>
        )}
      </div>
    );

    if (embedded) {
      return emptyStateContent;
    }

    return (
      <AppLayout breadcrumb={breadcrumb}>
        <ScrollProgressBar />

        {/* ─── 01. FIXED PARALLAX CURTAIN FOOTER (Z-0, 뷰포트 바닥 고정) ─── */}
        <div
          className="fixed bottom-0 left-0 z-0 overflow-hidden"
          style={{ width: `calc(100vw - ${scrollbarWidth}px)` }}
          onWheel={(e) => {
            const mainEl = document.getElementById("main-content");
            if (mainEl) mainEl.scrollTop += e.deltaY;
          }}
        >
          <TrustFooter variant="fixed" />
        </div>

        {/* ─── 02. FOREGROUND MAIN SCROLL CARD (Z-10, 100% Solid Opaque) ─── */}
        {emptyStateContent}
      </AppLayout>
    );
  }

  // Mobile layout: full-height image area with BottomSheet for settings
  if (isMobile) {
    const mobileContent = (
      <div
        className="flex flex-col w-full h-full"
          {...(!isNoDropzone
            ? {
                onDragEnter: handleDragEnter,
                onDragOver: handleDragOver,
                onDragLeave: handleDragLeave,
                onDrop: handlePageDrop,
              }
            : {})}
        >
          {/* Page-level drop overlay */}
          {isDraggingOver && !isNoDropzone && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
              <div className="text-center">
                <Upload className="mx-auto h-12 w-12 text-primary animate-bounce" />
                <p className="mt-3 text-lg font-medium">
                  {isMultiFileTool ? t.dropzone.dropToAdd : t.dropzone.dropToReplace}
                </p>
              </div>
            </div>
          )}

          {/* Tool header */}
          <div className="flex items-center gap-3 p-4 border-b border-border shrink-0">
            <div className="p-2 rounded-lg bg-primary text-primary-foreground">
              <IconComponent className="h-5 w-5" />
            </div>
            <h1 className="font-semibold text-lg text-foreground flex-1">
              {getToolName(t, tool.id, tool.name)}
            </h1>
            <button
              type="button"
              onClick={() => setMobileSettingsOpen(!mobileSettingsOpen)}
              className="px-3 py-1.5 rounded-lg border border-border text-xs text-muted-foreground hover:bg-muted"
            >
              {t.common.settings}
            </button>
          </div>

          {/* Main area: image viewer (full height) */}
          <section
            aria-label={t.a11y.imageArea}
            className="flex-1 flex flex-col min-h-0 min-w-0"
            onKeyDown={hasMultiple ? handleImageKeyDown : undefined}
            tabIndex={hasMultiple ? 0 : undefined}
          >
            <div aria-live="polite" aria-atomic="true" className="sr-only">
              {liveMessage}
            </div>
            <div
              className={`flex-1 relative flex items-center justify-center p-4 min-h-0 min-w-0${isProcessing ? " animate-pulse" : ""}`}
            >
              {renderNavArrows()}
              {renderImageArea()}
            </div>
            {hasMultiple && (
              <ThumbnailStrip
                entries={entries}
                selectedIndex={selectedIndex}
                onSelect={setSelectedIndex}
              />
            )}
          </section>

          {/* Peek bar -- visible when bottom sheet is collapsed */}
          {!mobileSettingsOpen && (
            <button
              type="button"
              onClick={() => setMobileSettingsOpen(true)}
              className="shrink-0 border-t border-border bg-background px-4 py-3 flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-1 rounded-full bg-muted-foreground/30" />
                <span className="text-sm font-medium text-foreground">{t.common.process}</span>
              </div>
              <ChevronUp className="h-4 w-4 text-muted-foreground" />
            </button>
          )}

          {/* Settings BottomSheet */}
          <BottomSheet
            open={mobileSettingsOpen}
            onClose={() => setMobileSettingsOpen(false)}
            title={t.common.settings}
          >
            <div className="settings-container space-y-3">{renderSettingsContent()}</div>
          </BottomSheet>
          <FeedbackDialog
            open={failedFeedbackOpen}
            source="failed_job"
            toolId={tool?.id}
            jobStatus="failed"
            errorCategory={failedFeedbackCategory}
            initialSentiment="issue"
            onClose={() => setFailedFeedbackOpen(false)}
          />
          {/* Mobile Batch Download Value-Exchange 3s Ad Loading Modal */}
          <AdLoadingModal
            open={batchAdModalOpen}
            minDurationMs={3000}
            downloadUrl={batchDownloadUrl}
            downloadName={batchZipFilename ?? "processed-files.zip"}
            onDismiss={handleBatchModalDismiss}
          />
        </div>
      );

      if (embedded) return mobileContent;

      return (
        <AppLayout breadcrumb={breadcrumb}>
          {mobileContent}
        </AppLayout>
      );
  }


  // Desktop layout: side-by-side
  const desktopContent = (
    <div
      className={cn(
        "flex h-full w-full",
        embedded && "rounded-3xl overflow-hidden border border-slate-200/80 bg-white min-h-[680px] shadow-sm"
      )}
      {...(!isNoDropzone
        ? {
            onDragEnter: handleDragEnter,
            onDragOver: handleDragOver,
            onDragLeave: handleDragLeave,
            onDrop: handlePageDrop,
          }
        : {})}
    >
      {/* Page-level drop overlay */}
      {isDraggingOver && !isNoDropzone && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <div className="text-center">
            <Upload className="mx-auto h-12 w-12 text-primary animate-bounce" />
            <p className="mt-3 text-lg font-medium">
              {isMultiFileTool ? t.dropzone.dropToAdd : t.dropzone.dropToReplace}
            </p>
          </div>
        </div>
      )}

      {/* Tool Settings Panel */}
      <div className="settings-container settings-slide-in w-80 border-e border-border/80 bg-background/95 backdrop-blur-md shrink-0 flex flex-col shadow-xs">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {isNoDropzone && (
            <button
              type="button"
              onClick={() => setGeneratorEditorActive(false)}
              className="w-full flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors mb-2 border border-border/60"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              도구 소개 및 스펙 보기
            </button>
          )}

          <h1 className="sr-only">
            {getToolName(t, tool.id, tool.name)}
          </h1>

          {renderSettingsContent()}
        </div>
        <div className="pointer-events-none sticky bottom-0 h-6 bg-gradient-to-t from-background to-transparent" />
      </div>

      {/* Main area: image viewer */}
      <section
        aria-label={t.a11y.imageArea}
        className="flex-1 flex flex-col min-h-0 min-w-0 bg-[#f8f7f4]/80 dark:bg-slate-950/40 overflow-y-auto"
        onKeyDown={hasMultiple ? handleImageKeyDown : undefined}
        tabIndex={hasMultiple ? 0 : undefined}
      >
        <div aria-live="polite" aria-atomic="true" className="sr-only">
          {liveMessage}
        </div>
        <div
          key={hasProcessed ? `processed-${selectedIndex}` : `pending-${selectedIndex}`}
          className={`w-full relative flex flex-col items-center justify-start p-4 sm:p-6 md:p-8 min-h-0 min-w-0 ${hasProcessed ? "animate-fade-in" : ""}${isProcessing ? " animate-pulse" : ""}`}
        >
          {renderNavArrows()}

          {/* Swiss Double-Bezel Bento Modal Shell */}
          <div className="w-full max-w-4xl mx-auto flex items-center justify-center">
            <div className="w-full bg-[#ecebe8] dark:bg-slate-800/60 rounded-[32px] sm:rounded-[40px] md:rounded-[44px] p-4 sm:p-6 md:p-8 border border-black/[0.04] dark:border-white/[0.05] shadow-sm transition-all duration-300">
              <div className="relative w-full bg-white dark:bg-slate-900 rounded-[24px] sm:rounded-[30px] md:rounded-[34px] border border-slate-200/80 dark:border-slate-800 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.05)] overflow-hidden p-3 sm:p-5 md:p-6 flex flex-col items-center justify-center min-h-[380px]">
                {renderImageArea()}
              </div>
            </div>
          </div>

          {/* 파란색 칸: 작업 완료 시 우측 결과물 아래에 노출되는 가로 4열 스위스 벤토 체이닝 바 */}
          {hasProcessed && (
            <div className="w-full max-w-4xl mx-auto mt-6 animate-fade-in">
              <ToolChainingBar
                currentToolId={tool?.id ?? ""}
                fileType={batchZipBlob ? "ZIP" : processedFileType}
                downloadUrl={batchZipBlob ? (batchDownloadUrl || URL.createObjectURL(batchZipBlob)) : processedUrl}
                filename={batchZipBlob ? (batchZipFilename ?? "batch-files.zip") : processedFileName}
                variant="bento-grid"
              />
            </div>
          )}
        </div>
        {hasMultiple && (
          <ThumbnailStrip
            entries={entries}
            selectedIndex={selectedIndex}
            onSelect={setSelectedIndex}
          />
        )}

        {/* Active Editor Clean Studio Workspace - redundant showcase is hidden during file editing */}
        <div className="w-full pb-16" />
      </section>
      <FeedbackDialog
        open={failedFeedbackOpen}
        source="failed_job"
        toolId={tool?.id}
        jobStatus="failed"
        errorCategory={failedFeedbackCategory}
        initialSentiment="issue"
        onClose={() => setFailedFeedbackOpen(false)}
      />
      {/* Batch Download Value-Exchange 3s Ad Loading Modal */}
      <AdLoadingModal
        open={batchAdModalOpen}
        minDurationMs={3000}
        downloadUrl={batchDownloadUrl}
        downloadName={batchZipFilename ?? "processed-files.zip"}
        onDismiss={handleBatchModalDismiss}
      />
    </div>
  );

  if (embedded) {
    return desktopContent;
  }

  return (
    <AppLayout breadcrumb={breadcrumb}>
      {desktopContent}
    </AppLayout>
  );
}
