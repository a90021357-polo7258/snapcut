import { modalityForExtension, type PipelineTemplate } from "@snapotter/shared";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Download,
  FileArchive,
  FileAudio,
  FileText,
  FileVideo,
  FolderOpen,
  Image as ImageIcon,
  Layers,
  Link2,
  Lock,
  Play,
  Plus,
  Save,
  Share2,
  Sparkles,
  Trash2,
  Upload,
  Workflow,
  X,
} from "lucide-react";
import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { BeforeAfterSlider } from "@/components/common/before-after-slider";
import { Dropzone } from "@/components/common/dropzone";
import { FileLibraryModal } from "@/components/common/file-library-modal";
import { ImageViewer } from "@/components/common/image-viewer";
import { ProgressCard } from "@/components/common/progress-card";
import { ThumbnailStrip } from "@/components/common/thumbnail-strip";
import { AppLayout } from "@/components/layout/app-layout";
import { CategoryFlyoutPalette } from "@/components/tools/category-flyout-palette";
import { PipelineActionBar } from "@/components/tools/pipeline-action-bar";
import { PipelineBuilder } from "@/components/tools/pipeline-builder";
import { ToolPalette } from "@/components/tools/tool-palette";
import type { SnapCutToastData } from "@/components/automate/snapcut-action-toast";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { useAuth } from "@/hooks/use-auth";
import { useMobile } from "@/hooks/use-mobile";
import { usePageTitle } from "@/hooks/use-page-title";
import { usePipelineProcessor } from "@/hooks/use-pipeline-processor";
import { formatHeaders } from "@/lib/api";
import { getVaultFile } from "@/lib/local-vault-db";
import { formatFileSize, triggerDownload } from "@/lib/download";
import { format } from "@/lib/format";
import { decodePipelineFromUrl, encodePipelineToUrl } from "@/lib/pipeline-url";
import { cn } from "@/lib/utils";
import { useFileStore } from "@/stores/file-store";
import { type SavedPipeline, usePipelineStore } from "@/stores/pipeline-store";
import { usePlanStore } from "@/stores/plan-store";
import { useDailyQuotaStore } from "@/stores/daily-quota-store";
import { useWalletStore } from "@/stores/wallet-store";
import { trackRevenueTelemetry } from "@/lib/telemetry";
import { AdLoadingModal } from "@/components/monetization/ad-loading-modal";
import { shouldBypassAdForFrequency } from "@/lib/download-frequency";
import {
  getPresetById,
  normalizeToolIdFor1351,
  presetTo1351Steps,
  type SnapCutPreset,
} from "@/lib/community/snap-cut-adapter";
import { PipelineArticleModal } from "@/components/automate/PipelineArticleModal";
import { AutomateRoyaltyGuideCard } from "@/components/automate/AutomateRoyaltyGuideCard";
import { PresetCatalogModal } from "@/components/automate/PresetCatalogModal";
import { PresetAiSearchModal } from "@/components/automate/PresetAiSearchModal";
import { useCommunityStore } from "@/stores/community-store";
import { PresetSubmitModal } from "@/components/community/preset-submit-modal";
import { getAllPresetsCombined } from "@/lib/community/seed-loader";
import { translatePresetToStoreSteps } from "@/lib/community/fork-engine";

const MediaPlayerView = lazy(() =>
  import("@/components/tools/media-player-view").then((m) => ({ default: m.MediaPlayerView })),
);
const WaveformPlayer = lazy(() =>
  import("@/components/common/waveform-player").then((m) => ({ default: m.WaveformPlayer })),
);

function previewIcon(kind: string) {
  switch (kind) {
    case "image":
      return ImageIcon;
    case "video":
      return FileVideo;
    case "audio":
      return FileAudio;
    case "document":
      return FileText;
    default:
      return FileArchive;
  }
}

/**
 * 파이프라인에 포함된 스텝들의 toolId 목록을 분석하여
 * 가장 구매 전환율 및 연관도가 높은 제휴 장비 (toolId, category)를 도출
 */
function resolvePipelineAffiliateTarget(stepToolIds: string[]): { toolId: string; category: string } | null {
  if (!stepToolIds || stepToolIds.length === 0) {
    return null;
  }

  // 1. 이커머스/셀러 킬러 장비 (포토박스/스튜디오) 최우선
  if (stepToolIds.some((id) => id.includes("remove-bg") || id.includes("background") || id.includes("cutout"))) {
    return { toolId: "remove-bg", category: "image" };
  }

  // 2. 비디오/숏폼 크리에이터 장비 (외장 SSD, 캡처보드)
  if (stepToolIds.some((id) => id.startsWith("video") || id.includes("gif") || id.includes("subtitle"))) {
    const videoTool = stepToolIds.find((id) => id.startsWith("video")) || "video-compress";
    return { toolId: videoTool, category: "video" };
  }

  // 3. 오디오/팟캐스트 크리에이터 장비 (USB 콘덴서 핀마이크)
  if (stepToolIds.some((id) => id.startsWith("audio") || id.includes("voice") || id.includes("transcribe") || id.includes("speech"))) {
    const audioTool = stepToolIds.find((id) => id.startsWith("audio")) || "audio-compress";
    return { toolId: audioTool, category: "audio" };
  }

  // 4. 고화질 업스케일/화질 향상 장비 (전문가용 캘리브레이터 / 고성능 스토리지)
  if (stepToolIds.some((id) => id.includes("upscale") || id.includes("denoise") || id.includes("sharpen") || id.includes("restore"))) {
    return { toolId: "image-upscale", category: "image" };
  }

  // 5. 문서/PDF 실무 오피스 장비 (고속 양면 스캐너)
  if (stepToolIds.some((id) => id.startsWith("pdf") || id.includes("doc") || id.includes("ocr"))) {
    return { toolId: "pdf-merge", category: "pdf" };
  }

  // 6. 이미지 최적화 / 리사이즈 / 압축 (미니 스튜디오 / 기본 포토 기어)
  if (stepToolIds.some((id) => id.includes("resize") || id.includes("crop") || id.includes("compress") || id.includes("watermark"))) {
    return { toolId: "resize", category: "image" };
  }

  // fallback: 첫 번째 도구 (비어 있으면 가짜 대체값 없이 null 반환)
  if (!stepToolIds[0]) {
    return null;
  }
  return { toolId: stepToolIds[0], category: "image" };
}

export function AutomatePage() {
  const { t, locale } = useTranslation();
  const { authEnabled, isAuthenticated } = useAuth();
  const isLoggedInUser = authEnabled && isAuthenticated;
  const isKo = !locale || locale === "ko" || locale.startsWith("ko-");
  const ad = useCommonDict().automate;
  usePageTitle(t.sidebar.automate);
  const {
    files,
    entries,
    setFiles,
    addFiles,
    reset: resetFiles,
    processedUrl,
    originalBlobUrl,
    originalSize,
    processedSize,
    selectedFileName,
    selectedFileSize,
    batchZipBlob,
    batchZipFilename,
    selectedIndex,
    setSelectedIndex,
    navigateNext,
    navigatePrev,
    currentEntry,
  } = useFileStore();

  const {
    steps,
    expandedStepId,
    savedPipelines,
    addStep,
    removeStep,
    clearSteps,
    reorderSteps,
    updateStepSettings,
    setExpandedStep,
    loadSteps,
    setSavedPipelines,
    addSavedPipeline,
    deleteSavedPipeline,
  } = usePipelineStore();

  const { processSingle, processAll, processing, error, progress } = usePipelineProcessor();
  const isMobile = useMobile();
  const location = useLocation();
  const navigate = useNavigate();
  const libraryImportHandled = useRef(false);

  const isPro = usePlanStore((s) => s.isPro);
  const setProModalOpen = usePlanStore((s) => s.setProModalOpen);
  const isAdFree = useWalletStore((s) => s.isAdFreeActive());
  const openSubmitModal = useCommunityStore((s) => s.openSubmitModal);
  const communityPresets = useCommunityStore((s) => s.presets);

  // 파이프라인 다운로드 가치교환 제휴 모달 상태 (0초 논블로킹 다운로드 & 체인 맥락 인지)
  const [adModalOpen, setAdModalOpen] = useState(false);
  const [adDownloadUrl, setAdDownloadUrl] = useState<string | null>(null);
  const [adDownloadName, setAdDownloadName] = useState<string>("result.png");
  const [adToolTarget, setAdToolTarget] = useState<{ toolId: string; category: string }>({
    toolId: "remove-bg",
    category: "image",
  });

  // 복제된 원본 파이프라인 스냅샷 (중복 등록 및 어뷰징 방지용)
  const [forkedOriginSnapshot, setForkedOriginSnapshot] = useState<{
    id: string;
    sig: string;
  } | null>(null);

  const [libraryModalOpen, setLibraryModalOpen] = useState(false);
  const [saveName, setSaveName] = useState("");
  const [saveDescription, setSaveDescription] = useState("");
  const [showSaveForm, setShowSaveForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showAllSaved, setShowAllSaved] = useState(false);
  const [previewCollapsed, setPreviewCollapsed] = useState(false);
  const [mobileToolPaletteOpen, setMobileToolPaletteOpen] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const [actionToast, setActionToast] = useState<SnapCutToastData | null>(null);
  const [presetLoadedMessage, setPresetLoadedMessage] = useState<string | null>(null);
  const [activePreset, setActivePreset] = useState<SnapCutPreset | null>(null);
  const [articleModalOpen, setArticleModalOpen] = useState(false);
  const [presetModalOpen, setPresetModalOpen] = useState(false);
  const [aiSearchModalOpen, setAiSearchModalOpen] = useState(false);
  const [selectedPresetCat, setSelectedPresetCat] = useState<string>("all");
  const presetHandledRef = useRef(false);

  // Container refs
  const previewDropzoneRef = useRef<HTMLDivElement>(null);
  const centerBodyRef = useRef<HTMLDivElement>(null);

  const hasFile = files.length > 0;
  const hasProcessed = !!processedUrl;
  const hasMultiple = entries.length > 1;
  const hasPrev = selectedIndex > 0;
  const hasNext = selectedIndex < entries.length - 1;

  const firstEntry = entries[0];
  const uploadedModality = firstEntry
    ? (modalityForExtension(firstEntry.file.name.slice(firstEntry.file.name.lastIndexOf("."))) ??
      firstEntry.modality)
    : null;

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/v1/pipeline/list", {
          headers: formatHeaders(),
        });
        if (res.ok) {
          const data = await res.json();
          const serverList: SavedPipeline[] = data.pipelines || [];
          if (serverList.length > 0) {
            const localIds = new Set(savedPipelines.map((p) => p.id));
            const newFromServer = serverList.filter((p) => !localIds.has(p.id));
            if (newFromServer.length > 0) {
              setSavedPipelines([...savedPipelines, ...newFromServer]);
            }
          }
        }
      } catch {
        // Silently fail in offline/local-first mode
      }
    })();
  }, [setSavedPipelines]);

  useEffect(() => {
    const state = location.state as { libraryFileIds?: string[] } | null;
    if (!state?.libraryFileIds || libraryImportHandled.current) return;
    const fileIds = state.libraryFileIds;
    libraryImportHandled.current = true;
    navigate(location.pathname, { replace: true, state: null });

    (async () => {
      const downloaded = await Promise.all(
        fileIds.map(async (id) => {
          try {
            const record = await getVaultFile(id);
            if (!record?.blob) return null;
            return new File([record.blob], record.originalName || `file-${id}`, {
              type: record.mimeType || record.blob.type || "application/octet-stream",
            });
          } catch {
            return null;
          }
        }),
      );
      const valid = downloaded.filter((f): f is File => f !== null);
      if (valid.length > 0) {
        resetFiles();
        setFiles(valid);
      }
    })();
  }, [location.state, location.pathname, navigate, resetFiles, setFiles]);



  const handleLibraryImport = useCallback(
    (imported: File[]) => {
      if (files.length === 0) {
        resetFiles();
        setFiles(imported);
      } else {
        addFiles(imported);
      }
    },
    [files.length, resetFiles, setFiles, addFiles],
  );

  const handleFiles = useCallback(
    (newFiles: File[]) => {
      const allowed = usePlanStore.getState().checkBatchLimit(newFiles.length);
      if (!allowed) return;
      resetFiles();
      setFiles(newFiles);
    },
    [setFiles, resetFiles],
  );

  const handleAddMore = useCallback(() => {
    const input = document.createElement("input");
    input.type = "file";
    input.multiple = true;
    input.onchange = (e) => {
      const picked = Array.from((e.target as HTMLInputElement).files || []);
      if (picked.length > 0) {
        const total = files.length + picked.length;
        const allowed = usePlanStore.getState().checkBatchLimit(total);
        if (!allowed) return;
        addFiles(picked);
      }
    };
    input.click();
  }, [addFiles, files.length]);

  const handleProcess = useCallback(() => {
    if (files.length === 0 || steps.length === 0) return;
    const allowed = usePlanStore.getState().checkBatchLimit(files.length);
    if (!allowed) return;
    const quotaOk = useDailyQuotaStore
      .getState()
      .consumeQuota(steps[0]?.toolId || "pipeline", isLoggedInUser);
    if (!quotaOk) return;
    if (files.length === 1) {
      processSingle(files[0], steps);
    } else {
      processAll(files, steps);
    }
  }, [files, steps, processSingle, processAll, isLoggedInUser]);

  const handleSave = useCallback(async () => {
    if (!saveName.trim() || steps.length === 0) return;
    setSaving(true);
    const stepsPayload = steps.map((s) => ({ toolId: s.toolId, settings: s.settings }));
    const savedName = saveName.trim();
    const savedDesc = saveDescription.trim() || null;

    // 1. Local-first: 즉각 로컬 스토리지에 영구 저장하여 즉시 UI 반영
    addSavedPipeline(savedName, savedDesc, stepsPayload);
    setSaveName("");
    setSaveDescription("");
    setShowSaveForm(false);
    setActionToast({
      type: "save",
      title: "체인 개인저장 완료",
      message: `'${savedName}' 파이프라인이 안전하게 보관되었습니다.`,
      detail: "좌측 사이드바 [개인저장] 목록에서 언제든 다시 불러오거나 관리함으로 전송할 수 있습니다.",
      actionLabel: "좌측 사이드바 개인저장 확인",
      onAction: () => {
        const savedCatBtn = document.querySelector('button[title*="개인저장"]') as HTMLButtonElement;
        savedCatBtn?.click();
      },
    });

    // 2. Optional background sync with API server
    try {
      await fetch("/api/v1/pipeline/save", {
        method: "POST",
        headers: formatHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({
          name: savedName,
          description: savedDesc || undefined,
          steps: stepsPayload,
        }),
      });
    } catch {
      // Local-first: ignore network/server offline error
    } finally {
      setSaving(false);
    }
  }, [saveName, saveDescription, steps, addSavedPipeline]);

  const handleDeletePipeline = useCallback(
    async (id: string) => {
      // 1. Local-first: 즉각 로컬 스토어에서 제거
      deleteSavedPipeline(id);

      // 2. Optional background sync
      try {
        await fetch(`/api/v1/pipeline/${id}`, {
          method: "DELETE",
          headers: formatHeaders(),
        });
      } catch {
        // ignore
      }
    },
    [deleteSavedPipeline],
  );

  const handleLoadPipeline = useCallback(
    (pipeline: SavedPipeline) => {
      loadSteps(pipeline.steps);
    },
    [loadSteps],
  );

  const handleUseTemplate = useCallback(
    (template: PipelineTemplate) => {
      loadSteps(template.steps);
      const sig = JSON.stringify(template.steps.map((s) => ({ toolId: s.toolId, settings: s.settings })));
      setForkedOriginSnapshot({ id: template.id, sig });
    },
    [loadSteps],
  );

  const handleApplySnapPreset = useCallback(
    (preset: SnapCutPreset) => {
      const mappedSteps = presetTo1351Steps(preset);
      loadSteps(mappedSteps);
      setActivePreset(preset);
      const sig = JSON.stringify(mappedSteps.map((s) => ({ toolId: s.toolId, settings: s.settings })));
      setForkedOriginSnapshot({ id: preset.preset_id, sig });
      setPresetModalOpen(false);
      setPresetLoadedMessage(
        preset.welcome_message || `[${preset.title}] 규격이 적용됐어요. 파일을 올려 바로 시작하세요.`,
      );
      const timer = setTimeout(() => setPresetLoadedMessage(null), 5000);
      return () => clearTimeout(timer);
    },
    [loadSteps],
  );

  // 파이프라인 전체 삭제 시 상단 프리셋 적용 알림 배너 및 활성 프리셋 상태 일괄 초기화
  const handleClearAllSteps = useCallback(() => {
    clearSteps();
    setPresetLoadedMessage(null);
    setActivePreset(null);
    setForkedOriginSnapshot(null);
  }, [clearSteps]);

  // URL Preset Auto-Loader: parses ?preset=... or ?managed=...
  useEffect(() => {
    if (presetHandledRef.current) return;
    const params = new URLSearchParams(window.location.search);

    // 0. Check if it matches a managed pipeline ID from /pipelines
    const managedParam = params.get("managed");
    if (managedParam) {
      presetHandledRef.current = true;
      const managedList = useCommunityStore.getState().managedPipelines;
      const matched = managedList.find((m) => m.id === managedParam);
      if (matched && matched.steps.length > 0) {
        const mappedSteps = matched.steps.map((s, idx) => ({
          id: `step-${Date.now()}-${idx}`,
          toolId: s.toolId,
          settings: s.settings || {},
        }));
        loadSteps(mappedSteps);
        setPresetLoadedMessage(`[${matched.name}] 파이프라인 관리 체인이 로드되었습니다.`);
        window.history.replaceState({}, "", window.location.pathname);
        const timer = setTimeout(() => setPresetLoadedMessage(null), 5000);
        return () => clearTimeout(timer);
      }
    }

    const presetParam = params.get("preset");
    if (!presetParam) return;

    presetHandledRef.current = true;

    const stripPresetParamsFromUrl = () => {
      const next = new URLSearchParams(window.location.search);
      next.delete("preset");
      next.delete("managed");
      next.delete("source");
      const qs = next.toString();
      window.history.replaceState({}, "", qs ? `${window.location.pathname}?${qs}` : window.location.pathname);
    };

    // 1. Check if it matches an official 66 preset ID
    const officialPreset = getPresetById(presetParam);
    if (officialPreset) {
      const oSteps = presetTo1351Steps(officialPreset);
      loadSteps(oSteps);
      setActivePreset(officialPreset);
      const sig = JSON.stringify(oSteps.map((s) => ({ toolId: s.toolId, settings: s.settings })));
      setForkedOriginSnapshot({ id: officialPreset.preset_id, sig });
      localStorage.setItem("snapcut_forked_from", officialPreset.preset_id);
      localStorage.setItem("snapcut_forked_author", "official-snapcut");
      setPresetLoadedMessage(
        officialPreset.welcome_message ||
          `[${officialPreset.title}] 규격이 적용됐어요. 사진이나 파일을 올려 바로 시작하세요.`,
      );
      stripPresetParamsFromUrl();
      const timer = setTimeout(() => setPresetLoadedMessage(null), 5000);
      return () => clearTimeout(timer);
    }

    // 2. Fallback to base64 custom encoded pipeline
    const decoded = decodePipelineFromUrl(presetParam);
    if (decoded && decoded.steps.length > 0) {
      loadSteps(decoded.steps);
      setPresetLoadedMessage(
        decoded.name
          ? `공유 파이프라인 체인 '${decoded.name}'이 로드되었습니다.`
          : "공유 파이프라인 체인이 로드되었습니다.",
      );
      stripPresetParamsFromUrl();
      const timer = setTimeout(() => setPresetLoadedMessage(null), 5000);
      return () => clearTimeout(timer);
    }

    // 3. Fallback to community preset (Seed or User submitted)
    const communityPresets = getAllPresetsCombined();
    const matchedCommunityPreset = communityPresets.find((p) => p.id === presetParam);
    if (matchedCommunityPreset) {
      const sSteps = translatePresetToStoreSteps(matchedCommunityPreset);
      loadSteps(sSteps);
      const sig = JSON.stringify(sSteps.map((s) => ({ toolId: s.toolId, settings: s.settings })));
      setForkedOriginSnapshot({ id: matchedCommunityPreset.id, sig });
      localStorage.setItem("snapcut_forked_from", matchedCommunityPreset.id);
      localStorage.setItem("snapcut_forked_author", matchedCommunityPreset.author.id);
      setPresetLoadedMessage(`[${matchedCommunityPreset.title}] 웹 자동화 파이프라인이 로드되었습니다.`);
      stripPresetParamsFromUrl();
      const timer = setTimeout(() => setPresetLoadedMessage(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [loadSteps]);

  // 파이프라인이 비워지면 복제 스냅샷도 초기화 (최신 스토어 상태 확인으로 초기 마운트 레이스 차단)
  useEffect(() => {
    if (steps.length === 0 && usePipelineStore.getState().steps.length === 0) {
      setForkedOriginSnapshot(null);
      if (typeof window !== "undefined") {
        localStorage.removeItem("snapcut_forked_from");
        localStorage.removeItem("snapcut_forked_author");
      }
    }
  }, [steps.length]);

  // 광장에 이미 존재하는 프리셋이거나 복제 후 수정되지 않은 파이프라인인지 실시간 검사
  const isForkedUnmodified = useMemo(() => {
    if (steps.length === 0) return false;

    const currentSig = JSON.stringify(steps.map((s) => ({ toolId: s.toolId, settings: s.settings })));

    // 1. 현재 로드된 스냅샷과 완전히 일치하는지 검사
    if (forkedOriginSnapshot && currentSig === forkedOriginSnapshot.sig) {
      return true;
    }

    // 2. localStorage의 forked_from ID와 일치 검사
    const forkedFromId = typeof window !== "undefined" ? localStorage.getItem("snapcut_forked_from") : null;
    if (forkedFromId) {
      const matched = communityPresets.find((p) => p.id === forkedFromId);
      if (matched) {
        const matchedNormalizedIds = matched.pipeline.nodes.map((n) => normalizeToolIdFor1351(n.toolId, n.settings).toolId);
        const currentToolIds = steps.map((s) => s.toolId);
        if (
          matchedNormalizedIds.length === currentToolIds.length &&
          matchedNormalizedIds.every((id, idx) => id === currentToolIds[idx])
        ) {
          return true;
        }
      }
    }

    return false;
  }, [steps, forkedOriginSnapshot, communityPresets]);

  // Share current active pipeline as URL preset
  const handleShareCurrentPipeline = useCallback(() => {
    if (steps.length === 0) return;
    const url = encodePipelineToUrl(
      steps,
      saveName.trim() || undefined,
      saveDescription.trim() || undefined,
    );
    navigator.clipboard.writeText(url).then(() => {
      setActionToast({
        type: "share",
        title: "공유 링크 복사 완료",
        message: `'${saveName.trim() || "현재 파이프라인"}' 공유 URL이 클립보드에 복사되었습니다.`,
        detail: "SNS, 블로그, 단톡방에 링크를 공유하면 누구나 웹 브라우저에서 바로 실행할 수 있습니다.",
      });
    });
  }, [steps, saveName, saveDescription]);

  // Share saved pipeline as URL preset
  const handleShareSavedPipeline = useCallback((pipeline: SavedPipeline) => {
    const url = encodePipelineToUrl(pipeline.steps, pipeline.name, pipeline.description || undefined);
    navigator.clipboard.writeText(url).then(() => {
      setActionToast({
        type: "share",
        title: "공유 링크 복사 완료",
        message: `'${pipeline.name}' 공유 링크가 클립보드에 복사되었습니다.`,
        detail: "클립보드에 복사된 프리셋 링크로 어디서든 즉시 불러올 수 있습니다.",
      });
    });
  }, []);

  const handleExportPipeline = useCallback((pipeline: SavedPipeline) => {
    const exportData = {
      format: "snapotter-pipeline" as const,
      version: 1,
      name: pipeline.name,
      description: pipeline.description,
      steps: pipeline.steps,
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const slug = pipeline.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const a = document.createElement("a");
    a.href = url;
    a.download = `${slug || "pipeline"}.snapotter.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, []);

  const handleImportPipeline = useCallback(async () => {
    setImportError(null);
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json";
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const data = JSON.parse(text);

        if (data.format !== "snapotter-pipeline") {
          setImportError(t.automate.invalidPipelineFile);
          return;
        }
        if (typeof data.version !== "number" || data.version > 1) {
          setImportError(t.automate.newerVersion);
          return;
        }
        if (!data.name || typeof data.name !== "string") {
          setImportError(t.automate.missingName);
          return;
        }
        if (!Array.isArray(data.steps) || data.steps.length === 0) {
          setImportError(t.automate.noSteps);
          return;
        }

        // 1. Local-first: 즉시 로컬 스토리지에 추가
        addSavedPipeline(data.name, data.description || null, data.steps);
        setActionToast({
          type: "import",
          title: "체인 가져오기 완료",
          message: `'${data.name}' 파이프라인을 성공적으로 불러왔습니다.`,
          detail: "가져온 파이프라인이 작업실과 [개인저장] 목록에 안전하게 등록되었습니다.",
          actionLabel: "개인저장 목록 확인",
          onAction: () => {
            const savedCatBtn = document.querySelector('button[title*="개인저장"]') as HTMLButtonElement;
            savedCatBtn?.click();
          },
        });

        // 2. Optional background sync with API server
        try {
          await fetch("/api/v1/pipeline/save", {
            method: "POST",
            headers: formatHeaders({ "Content-Type": "application/json" }),
            body: JSON.stringify({
              name: data.name,
              description: data.description || undefined,
              steps: data.steps,
            }),
          });
        } catch {
          // offline mode
        }
      } catch {
        setImportError(t.automate.couldNotRead);
      }
    };
    input.click();
  }, [
    addSavedPipeline,
    t.automate.invalidPipelineFile,
    t.automate.noSteps,
    t.automate.newerVersion,
    t.automate.missingName,
    t.automate.couldNotRead,
  ]);

  useEffect(() => {
    if (!importError) return;
    const timer = setTimeout(() => setImportError(null), 5000);
    return () => clearTimeout(timer);
  }, [importError]);

  const handleAdModalDismiss = useCallback(() => {
    setAdModalOpen(false);
    if (adDownloadUrl && adDownloadUrl.startsWith("blob:") && adDownloadUrl !== processedUrl) {
      URL.revokeObjectURL(adDownloadUrl);
    }
    setAdDownloadUrl(null);
  }, [adDownloadUrl, processedUrl]);

  const trackAutomateDownload = useCallback(
    (isBatch: boolean) => {
      trackRevenueTelemetry({
        stream_type: "adsense_onsite",
        tool_id: steps[0]?.toolId || "pipeline",
        slot_id: isBatch ? "automate-batch-download" : "automate-pipeline-download",
        amount_usd: 0, // TM-P0: 추정 수익 기록 금지 (이벤트 수만 집계)
        meta: { stepsCount: steps.length, isBatch },
      });
    },
    [steps],
  );

  const handleDownloadAll = useCallback(() => {
    if (!batchZipBlob) return;
    const url = URL.createObjectURL(batchZipBlob);
    const fname = batchZipFilename ?? "batch-pipeline.zip";

    // 1. PRO 회원 또는 24시간 무광고 패스 활성 시 광고 완전 스킵 후 즉시 다운로드
    if (isPro || isAdFree) {
      triggerDownload(url, fname);
      trackAutomateDownload(true);
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      return;
    }

    // 2. 스마트 빈도 제어: 하루 첫 1~2회 무료 쾌속 다운로드 (모달 없이 0초 즉시 저장)
    if (shouldBypassAdForFrequency()) {
      triggerDownload(url, fname);
      trackAutomateDownload(true);
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      return;
    }

    // 3. 3회차 이상: 체인 맥락 인지 제휴 장비 모달 오픈 (파일은 모달 내부에서 백그라운드 즉시 다운로드 시작)
    const target = resolvePipelineAffiliateTarget(steps.map((s) => s.toolId));
    if (target) {
      setAdToolTarget(target);
    }
    setAdDownloadUrl(url);
    setAdDownloadName(fname);
    setAdModalOpen(true);
  }, [batchZipBlob, batchZipFilename, isPro, isAdFree, steps, trackAutomateDownload]);

  const handleDownloadSingle = useCallback(() => {
    if (!processedUrl) return;
    const name = currentEntry?.processedFilename || "result.png";

    // 1. PRO 회원 또는 24시간 무광고 패스 활성 시 광고 완전 스킵 후 즉시 다운로드
    if (isPro || isAdFree) {
      triggerDownload(processedUrl, name);
      trackAutomateDownload(false);
      return;
    }

    // 2. 스마트 빈도 제어: 하루 첫 1~2회 무료 쾌속 다운로드 (모달 없이 0초 즉시 저장)
    if (shouldBypassAdForFrequency()) {
      triggerDownload(processedUrl, name);
      trackAutomateDownload(false);
      return;
    }

    // 3. 3회차 이상: 체인 맥락 인지 제휴 장비 모달 오픈
    const target = resolvePipelineAffiliateTarget(steps.map((s) => s.toolId));
    if (target) {
      setAdToolTarget(target);
    }
    setAdDownloadUrl(processedUrl);
    setAdDownloadName(name);
    setAdModalOpen(true);
  }, [processedUrl, currentEntry, isPro, isAdFree, steps, trackAutomateDownload]);

  const handleNavKeyDown = useCallback(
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

  const handleAddStep = useCallback(
    (toolId: string) => {
      addStep(toolId);
      if (isMobile) setMobileToolPaletteOpen(false);
    },
    [addStep, isMobile],
  );

  /**
   * Render modality-aware preview for the pipeline result or source file.
   * Mirrors the previewKind switching in tool-page.tsx: images get
   * BeforeAfterSlider / ImageViewer, video gets MediaPlayerView, audio
   * gets WaveformPlayer, and document/data get a static info card.
   */
  function renderPipelinePreview(mode: "result" | "original") {
    const kind = currentEntry?.previewKind ?? "image";
    const sourceUrl = originalBlobUrl;
    if (!sourceUrl) return null;

    if (mode === "result") {
      if (!processedUrl) return null;
      if (kind === "image") {
        return (
          <BeforeAfterSlider
            beforeSrc={sourceUrl}
            afterSrc={processedUrl}
            beforeSize={originalSize ?? undefined}
            afterSize={processedSize ?? undefined}
          />
        );
      }
      if (kind === "video") {
        return (
          <Suspense fallback={<div className="text-sm text-muted-foreground">Loading...</div>}>
            <MediaPlayerView />
          </Suspense>
        );
      }
      if (kind === "audio") {
        return (
          <Suspense fallback={<div className="text-sm text-muted-foreground">Loading...</div>}>
            <WaveformPlayer src={processedUrl} />
          </Suspense>
        );
      }
      // document / data: success card with filename + size
      const fname = currentEntry?.processedFilename ?? selectedFileName ?? files[0]?.name ?? "file";
      const fsize = processedSize ?? 0;
      const ext = fname.split(".").pop()?.toUpperCase() ?? "";
      return (
        <div className="flex items-center justify-center h-full">
          <div className="text-center p-6 max-w-xs">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 flex items-center justify-center mb-3">
              <CheckCircle2 className="h-7 w-7 text-emerald-600 dark:text-emerald-400" />
            </div>
            <p className="font-medium text-foreground mb-1">{fname}</p>
            <p className="text-xs text-muted-foreground">
              {ext} &middot; {formatFileSize(fsize)}
            </p>
          </div>
        </div>
      );
    }

    // mode === "original"
    if (kind === "image") {
      return (
        <ImageViewer
          src={sourceUrl}
          filename={selectedFileName ?? files[0].name}
          fileSize={selectedFileSize ?? files[0].size}
        />
      );
    }
    if (kind === "video") {
      return (
        <Suspense fallback={<div className="text-sm text-muted-foreground">Loading...</div>}>
          <MediaPlayerView />
        </Suspense>
      );
    }
    if (kind === "audio") {
      return (
        <Suspense fallback={<div className="text-sm text-muted-foreground">Loading...</div>}>
          <WaveformPlayer src={sourceUrl} />
        </Suspense>
      );
    }
    // document / data: placeholder card
    const fname = selectedFileName ?? files[0]?.name ?? "file";
    const fsize = selectedFileSize ?? files[0]?.size ?? 0;
    const ext = fname.split(".").pop()?.toUpperCase() ?? "";
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center p-6 max-w-xs">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-muted flex items-center justify-center mb-3">
            {(() => {
              const Icon = previewIcon(kind);
              return <Icon className="h-7 w-7 text-muted-foreground" />;
            })()}
          </div>
          <p className="font-medium text-foreground mb-1">{fname}</p>
          <p className="text-xs text-muted-foreground">
            {ext} &middot; {formatFileSize(fsize)}
          </p>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------ */
  /*  Mobile Layout                                                      */
  /* ------------------------------------------------------------------ */
  if (isMobile) {
    return (
      <AppLayout>
        <div className="flex flex-col h-full w-full overflow-hidden">
          {/* Mobile header */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-border shrink-0">
            <Workflow className="h-5 w-5 text-primary" />
            <h1 className="text-base font-semibold text-foreground flex-1">{t.automate.title}</h1>
            {hasFile && (
              <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                {files.length} file{files.length !== 1 ? "s" : ""}
              </span>
            )}
          </div>

          {/* Mobile pipeline steps */}
          <div className="flex-1 overflow-y-auto px-4 py-3">
            {!hasFile && (
              <div className="mb-4 space-y-2">
                <Dropzone
                  onFiles={handleFiles}
                  multiple
                  currentFiles={files}
                  fileFilter={() => true}
                  onLibraryClick={() => setLibraryModalOpen(true)}
                />
                <button
                  type="button"
                  onClick={() => setLibraryModalOpen(true)}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm text-primary border border-dashed border-primary/40 rounded-lg hover:bg-primary/5 transition-colors"
                >
                  <FolderOpen className="h-4 w-4" />
                  {t.automate.importFromLibrary}
                </button>
              </div>
            )}

            {hasFile && (
              <div className="flex items-center gap-2 mb-3 p-2 rounded-lg bg-muted/50">
                <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                <span className="text-sm text-foreground truncate flex-1">
                  {selectedFileName ?? files[0].name}
                </span>
                <button
                  type="button"
                  onClick={handleAddMore}
                  className="text-xs text-primary hover:text-primary/80"
                >
                  + Add
                </button>
                <button
                  type="button"
                  onClick={() => setLibraryModalOpen(true)}
                  className="text-xs text-primary hover:text-primary/80"
                >
                  Library
                </button>
                <button
                  type="button"
                  onClick={() => resetFiles()}
                  className="text-xs text-muted-foreground hover:text-foreground"
                >
                  Clear
                </button>
              </div>
            )}

            {/* Mobile preview / result */}
            {hasFile && hasProcessed && originalBlobUrl && (
              <div className="mb-3 rounded-lg border border-border overflow-hidden">
                <div className="relative h-48">{renderPipelinePreview("result")}</div>
                {processedSize != null && (
                  <div className="flex items-center justify-between px-3 py-1.5 border-t border-border text-xs text-muted-foreground">
                    <span className="truncate">{selectedFileName ?? files[0].name}</span>
                    <span>
                      {formatFileSize(originalSize ?? 0)} &rarr; {formatFileSize(processedSize)}
                    </span>
                  </div>
                )}
              </div>
            )}

            {hasFile && !hasProcessed && originalBlobUrl && currentEntry?.status !== "failed" && (
              <div className="mb-3 rounded-lg border border-border overflow-hidden h-40 flex items-center justify-center bg-muted/20">
                {renderPipelinePreview("original")}
              </div>
            )}

            {hasFile && !hasProcessed && currentEntry?.status === "failed" && (
              <div className="mb-3 rounded-lg border border-border p-3 text-center">
                <p className="text-sm text-red-500">
                  {currentEntry.error ?? t.toolPage.processingFailed}
                </p>
              </div>
            )}

            {hasMultiple && (
              <div className="mb-3">
                <ThumbnailStrip
                  entries={entries}
                  selectedIndex={selectedIndex}
                  onSelect={setSelectedIndex}
                />
              </div>
            )}

            <PipelineBuilder
              steps={steps}
              expandedStepId={expandedStepId}
              uploadedModality={uploadedModality}
              onRemoveStep={removeStep}
              onClearSteps={handleClearAllSteps}
              onReorderSteps={reorderSteps}
              onUpdateSettings={updateStepSettings}
              onToggleStep={setExpandedStep}
              onUseTemplate={handleUseTemplate}
            />

            {error && (
              <div className="mt-3 text-xs text-red-500 bg-red-50 dark:bg-red-950/30 rounded px-2 py-1.5 flex items-start gap-1.5">
                <X className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <AutomateRoyaltyGuideCard
              onOpenSaveForm={() => setShowSaveForm(true)}
              className="mt-6 mb-2"
            />

            {processing && (
              <div className="mt-3">
                <ProgressCard
                  active={progress.phase !== "idle"}
                  phase={progress.phase === "idle" ? "processing" : progress.phase}
                  label={
                    files.length > 1
                      ? format(t.automate.processingMultiple, { count: files.length })
                      : t.automate.processingPipeline
                  }
                  stage={progress.stage}
                  percent={progress.percent}
                  elapsed={progress.elapsed}
                />
              </div>
            )}
          </div>

          {/* Mobile action bar */}
          <PipelineActionBar
            hasFile={hasFile}
            stepsCount={steps.length}
            processing={processing}
            filesCount={files.length}
            hasProcessed={hasProcessed}
            hasBatchZip={!!batchZipBlob}
            hasProcessedUrl={!!processedUrl}
            showSaveForm={showSaveForm}
            saveName={saveName}
            saveDescription={saveDescription}
            saving={saving}
            onProcess={handleProcess}
            onDownloadAll={handleDownloadAll}
            onDownloadSingle={handleDownloadSingle}
            onShare={handleShareCurrentPipeline}
            onOpenSaveForm={() => setShowSaveForm(true)}
            onCloseSaveForm={() => {
              setShowSaveForm(false);
              setSaveName("");
              setSaveDescription("");
            }}
            onSaveNameChange={setSaveName}
            onSaveDescriptionChange={setSaveDescription}
            onSave={handleSave}
            toast={actionToast}
            onCloseToast={() => setActionToast(null)}
            isMobile
          />

          {/* Mobile FAB for tool palette */}
          <button
            type="button"
            onClick={() => setMobileToolPaletteOpen(true)}
            className="fixed bottom-24 right-4 z-20 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center hover:bg-primary/90 active:scale-95 transition-transform"
          >
            <Plus className="h-6 w-6" />
          </button>

          {/* Mobile tool palette bottom sheet */}
          {mobileToolPaletteOpen && (
            <>
              <div
                aria-hidden="true"
                className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
                onClick={() => setMobileToolPaletteOpen(false)}
              />
              <div className="fixed inset-x-0 bottom-0 z-50 bg-background border-t border-border rounded-t-2xl shadow-xl max-h-[70dvh] flex flex-col animate-in slide-in-from-bottom">
                <div className="flex items-center justify-between px-4 py-3 border-b border-border shrink-0">
                  <h2 className="text-sm font-semibold text-foreground">{t.automate.addTool}</h2>
                  <button
                    type="button"
                    onClick={() => setMobileToolPaletteOpen(false)}
                    className="p-1.5 rounded-lg hover:bg-muted"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <ToolPalette onAddStep={handleAddStep} className="flex-1 min-h-0" />
              </div>
            </>
          )}
          <FileLibraryModal
            open={libraryModalOpen}
            onClose={() => setLibraryModalOpen(false)}
            onImport={handleLibraryImport}
          />
        </div>
      </AppLayout>
    );
  }

  /* ------------------------------------------------------------------ */
  /*  Desktop Layout                                                     */
  /* ------------------------------------------------------------------ */
  /*  Desktop Layout — 3-Deck Swiss White Bento Workspace                 */
  /* ------------------------------------------------------------------ */
  return (
    <AppLayout>
      <div className="flex h-full w-full p-3 sm:p-4 gap-3 sm:gap-4 bg-[#FAFAFA] dark:bg-[#16171a] overflow-hidden select-none">
        {/* CARD 1 (Left): Independent Category Flyout Palette Card */}
        <div className="w-64 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-xs flex flex-col relative z-40">
          {/* Palette header: EXACT h-15 for 100% baseline alignment */}
          <div className="h-15 flex items-center gap-3 px-4 border-b border-slate-200/70 dark:border-white/10 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-t-2xl">
            <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[#FF4200] shrink-0 shadow-2xs">
              <Layers className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-foreground tracking-tight truncate">{t.automate.toolPalette}</h2>
              <p className="text-[11px] font-medium text-muted-foreground truncate">{t.automate.clickToAdd}</p>
            </div>
          </div>

          {/* Compact Category Rail with Flyout Popover */}
          <CategoryFlyoutPalette
            onAddStep={handleAddStep}
            onUseTemplate={handleUseTemplate}
            savedPipelines={savedPipelines}
            onLoadPipeline={handleLoadPipeline}
            onExportPipeline={handleExportPipeline}
            onDeletePipeline={handleDeletePipeline}
            onSharePipeline={handleShareSavedPipeline}
            onTransferPipeline={(p) => {
              setActionToast({
                type: "transfer",
                title: "파이프라인 관리함 전송 완료",
                message: `'${p.name}' 체인이 관리함으로 안전하게 이관되었습니다.`,
                detail: "크리에이터 광장 > [파이프라인 관리]에서 즉시 커뮤니티 업로드 및 백링크 원고 해금이 가능합니다.",
                actionLabel: "파이프라인 관리함 이동",
                onAction: () => {
                  navigate("/pipelines");
                },
              });
            }}
            onImportPipeline={handleImportPipeline}
            importError={importError}
            className="flex-1 min-h-0 rounded-b-2xl"
          />
        </div>

        {/* CARD 2 (Center): Independent Pipeline Builder Card */}
        <div className="flex-1 min-w-[360px] bg-white dark:bg-[#1a1b1e] rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-xs flex flex-col overflow-hidden relative z-10">
          {/* Column 1 Header: EXACT h-15 for 100% baseline alignment */}
          <div className="h-15 flex items-center gap-3 px-5 border-b border-slate-200/70 dark:border-white/10 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-t-2xl">
            <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[#FF4200] shrink-0 shadow-2xs">
              <Workflow className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-bold text-foreground tracking-tight truncate">
                  {t.automate.pipelineBuilder}
                </h1>
                <span className="text-[10px] font-mono font-semibold text-[#FF4200] bg-[#FF4200]/10 border border-[#FF4200]/20 px-2 py-0.5 rounded-full">
                  {steps.length} {steps.length !== 1 ? "steps" : "step"}
                </span>
              </div>
              <p className="text-[11px] font-medium text-muted-foreground truncate">
                {steps.length === 0
                  ? (isKo ? "도구를 선택하여 파이프라인을 구성하세요" : (ad?.headerEmpty || "Select tools to compose your pipeline"))
                  : (isKo ? "드래그하여 순서 변경 및 노드 세부 설정" : (ad?.headerSteps || "Drag to reorder steps and configure node settings"))}
              </p>
            </div>

            {/* Fast Action Buttons: AI Synth, 66 Presets, Blog Article */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setAiSearchModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-orange-500/10 text-[#FF4200] border border-orange-500/20 hover:bg-[#FF4200] hover:text-white transition-all shadow-2xs cursor-pointer active:scale-[0.98]"
                title={isKo ? "AI 실시간 규격 서치 & 파이프라인 자동 조립" : (ad?.aiAssembleTitle || "AI Real-Time Spec Search & Auto Pipeline Builder")}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{isKo ? "AI 규격 조립" : (ad?.aiAssembleBtn || "AI Spec Builder")}</span>
              </button>
              <button
                type="button"
                onClick={() => setPresetModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/10 transition-colors shadow-2xs cursor-pointer"
                title={isKo ? "66개 공식 플랫폼 규격 카탈로그 열기" : (ad?.catalogTitle || "Open 66 Official Platform Spec Catalog")}
              >
                <Layers className="h-3.5 w-3.5 text-slate-500" />
                <span className="hidden sm:inline">{isKo ? "공식 규격 (66)" : (ad?.catalogBtn || "Official Specs (66)")}</span>
              </button>
              {steps.length > 0 && (
                <>
                  <button
                    type="button"
                    onClick={() => setArticleModalOpen(true)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors shadow-2xs cursor-pointer"
                    title={isKo ? "현재 파이프라인의 블로그 원고 및 백링크 생성" : (ad?.articleTitle || "Generate blog article and backlink for this pipeline")}
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{isKo ? "원고 & 백링크" : (ad?.articleBtn || "Article & Backlink")}</span>
                  </button>
                  {/* [광장 공유 버튼: 추후 복구를 위해 임시 보관 및 시각적 숨김] */}
                  {/*
                  {isForkedUnmodified ? (
                    <button
                      type="button"
                      disabled
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500 border border-slate-200/80 dark:border-slate-700/80 cursor-not-allowed shadow-none select-none transition-colors"
                      title="이미 크리에이터 광장에 공유된 파이프라인입니다. 도구를 추가하거나 설정을 변경하여 나만의 노하우를 담으면 공유할 수 있습니다."
                    >
                      <Lock className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">광장 공유 (기존 등록됨)</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openSubmitModal()}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#FF4200] text-white hover:bg-[#E03A00] transition-colors shadow-2xs cursor-pointer active:scale-[0.98]"
                      title="현재 파이프라인 노하우를 크리에이터 광장에 공유하고 +100P 받기"
                    >
                      <Share2 className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">광장 공유 (+100P)</span>
                    </button>
                  )}
                  */}
                </>
              )}
            </div>
          </div>

          {/* Preset Loaded Notification Banner (스냅컷 스위스 벤토 온디바이스 알림 바) */}
          <AnimatePresence>
            {presetLoadedMessage && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="px-5 py-2.5 bg-slate-50/90 dark:bg-white/[0.03] border-b border-slate-200/80 dark:border-white/10 flex items-center justify-between gap-3 text-xs shrink-0 select-none shadow-2xs"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-6 h-6 rounded-lg bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/20 flex items-center justify-center shrink-0">
                    <Workflow className="w-3.5 h-3.5" />
                  </div>
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/20 shrink-0">
                    규격 적용됨
                  </span>
                  <span className="font-bold text-slate-900 dark:text-white truncate">
                    {presetLoadedMessage}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setPresetLoadedMessage(null)}
                  className="w-6 h-6 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  title="알림 닫기"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* P2-1 / P2-2: 공식 기관 출처 · 확인일 · 제출 전 체크리스트 안내 카드 */}
          {activePreset && (activePreset.source_agency || (activePreset.pre_submit_checks && activePreset.pre_submit_checks.length > 0)) && (
            <div className="px-5 py-3 bg-amber-50/70 dark:bg-amber-950/20 border-b border-amber-200/80 dark:border-amber-800/40 text-xs space-y-1.5 shrink-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-extrabold text-slate-900 dark:text-white">
                  {activePreset.welcome_message || activePreset.title}
                </span>
                {activePreset.source_agency && (
                  <span className="text-[11px] text-slate-600 dark:text-slate-300 font-medium">
                    {activePreset.source_url ? (
                      <a
                        href={activePreset.source_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-[#FF4200]"
                      >
                        {activePreset.source_agency} 기준
                      </a>
                    ) : (
                      `${activePreset.source_agency} 기준`
                    )}
                    {activePreset.checked_at ? ` · ${activePreset.checked_at} 확인` : ""}
                  </span>
                )}
              </div>
              {activePreset.pre_submit_checks && activePreset.pre_submit_checks.length > 0 && (
                <div className="text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed">
                  <strong className="text-amber-800 dark:text-amber-300">제출 전 확인할 것: </strong>
                  {activePreset.pre_submit_checks.join(" · ")}
                </div>
              )}
            </div>
          )}

          {/* Column 1 Body: Steps Canvas (Isolated Scroll / Empty State Center Fixed) */}
          <div 
            ref={centerBodyRef}
            className={cn(
              "flex-1 px-4 sm:px-5 min-h-0 bg-[#FCFCFD] dark:bg-[#18191d] flex flex-col",
              steps.length === 0
                ? "overflow-hidden justify-center items-center py-2 select-none"
                : "overflow-y-auto py-4 pb-6"
            )}
          >
              {error && (
                <div className="mb-3 text-xs text-red-500 bg-red-50 dark:bg-red-950/30 rounded-lg px-3 py-2 flex items-start gap-1.5 border border-red-200 dark:border-red-900/50 shrink-0 w-full max-w-[480px]">
                  <X className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {steps.length === 0 ? (
                /* 초기 빈 상태: 화면 상하/좌우 정중앙 배치 & 스크롤 효과적 예방 */
                <div className="w-full max-w-[480px] flex flex-col items-center justify-center space-y-3 my-auto">
                  <PipelineBuilder
                    steps={steps}
                    expandedStepId={expandedStepId}
                    uploadedModality={uploadedModality}
                    onRemoveStep={removeStep}
                    onClearSteps={handleClearAllSteps}
                    onReorderSteps={reorderSteps}
                    onUpdateSettings={updateStepSettings}
                    onToggleStep={setExpandedStep}
                    onUseTemplate={handleUseTemplate}
                  />

                  <AutomateRoyaltyGuideCard
                    onOpenSaveForm={() => setShowSaveForm(true)}
                    className="w-full"
                  />
                </div>
              ) : (
                /* 스텝 조립 상태: 자유 스크롤 및 카드 바닥 배치 */
                <>
                  <div className="space-y-3">
                    <PipelineBuilder
                      steps={steps}
                      expandedStepId={expandedStepId}
                      uploadedModality={uploadedModality}
                      onRemoveStep={removeStep}
                      onClearSteps={handleClearAllSteps}
                      onReorderSteps={reorderSteps}
                      onUpdateSettings={updateStepSettings}
                      onToggleStep={setExpandedStep}
                      onUseTemplate={handleUseTemplate}
                    />
                  </div>

                  <AutomateRoyaltyGuideCard
                    onOpenSaveForm={() => setShowSaveForm(true)}
                    className="mt-auto pt-4"
                  />
                </>
              )}

              {processing && (
                <div className="mt-4 w-full max-w-[480px]">
                  <ProgressCard
                    active={progress.phase !== "idle"}
                    phase={progress.phase === "idle" ? "processing" : progress.phase}
                    label={
                      files.length > 1
                        ? `Processing ${files.length} files...`
                        : "Processing pipeline..."
                    }
                    stage={progress.stage}
                    percent={progress.percent}
                    elapsed={progress.elapsed}
                  />
                </div>
              )}
            </div>

            {/* Column 1 Footer: Unified Action Bar */}
            <PipelineActionBar
              hasFile={hasFile}
              stepsCount={steps.length}
              processing={processing}
              filesCount={files.length}
              hasProcessed={hasProcessed}
              hasBatchZip={!!batchZipBlob}
              hasProcessedUrl={!!processedUrl}
              showSaveForm={showSaveForm}
              saveName={saveName}
              saveDescription={saveDescription}
              saving={saving}
              onProcess={handleProcess}
              onDownloadAll={handleDownloadAll}
              onDownloadSingle={handleDownloadSingle}
              onShare={handleShareCurrentPipeline}
              onOpenSaveForm={() => setShowSaveForm(true)}
              onCloseSaveForm={() => {
                setShowSaveForm(false);
                setSaveName("");
                setSaveDescription("");
              }}
              onSaveNameChange={setSaveName}
              onSaveDescriptionChange={setSaveDescription}
              onSave={handleSave}
              toast={actionToast}
              onCloseToast={() => setActionToast(null)}
            />
          </div>

        {/* CARD 3 (Right): Independent Live Preview & Dropzone Card */}
        <div className="flex-1 min-w-[400px] bg-white dark:bg-[#1a1b1e] rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-xs flex flex-col overflow-hidden relative z-10">
          {/* Card 3 Header: EXACT h-15 for 100% baseline alignment */}
          <div className="h-15 flex items-center justify-between gap-3 px-5 border-b border-slate-200/70 dark:border-white/10 shrink-0 bg-white dark:bg-[#1a1b1e] rounded-t-2xl">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[#FF4200] shrink-0 shadow-2xs">
                  <ImageIcon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-bold text-foreground tracking-tight truncate">
                      {t.automate.preview}
                    </h2>
                    {hasFile && hasProcessed && (
                      <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 px-2 py-0.5 rounded-full">
                        {isKo ? "완료됨" : (ad?.previewSubDone || "Completed")}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] font-medium text-muted-foreground truncate">
                    {hasFile
                      ? (selectedFileName ?? files[0]?.name)
                      : (isKo ? "미디어 파일 드롭 및 실시간 결과 비교" : (ad?.previewSubEmpty || "Drop media files for real-time result comparison"))}
                  </p>
                </div>
              </div>

              {/* File status & Toolbar */}
              <div className="flex items-center gap-2 shrink-0">
                {hasFile ? (
                  <>
                    <div className="flex items-center gap-1.5 text-xs bg-white dark:bg-slate-800 border border-border rounded-full px-3 py-1 shadow-xs">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                      <span className="text-foreground font-medium max-w-[140px] truncate">
                        {files.length > 1
                          ? `${files.length} files`
                          : (selectedFileName ?? files[0].name)}
                      </span>
                      <span className="text-muted-foreground font-mono text-[11px]">
                        ({formatFileSize(selectedFileSize ?? files[0].size)})
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleAddMore}
                      className="px-2.5 py-1 text-xs font-medium rounded-lg border border-border bg-white dark:bg-slate-800 text-foreground hover:border-[#FF4200]/50 hover:text-[#FF4200] active:scale-[0.98] transition-all cursor-pointer"
                    >
                      + Add
                    </button>
                    <button
                      type="button"
                      onClick={() => setLibraryModalOpen(true)}
                      className="px-2.5 py-1 text-xs font-medium rounded-lg border border-border bg-white dark:bg-slate-800 text-foreground hover:border-[#FF4200]/50 hover:text-[#FF4200] active:scale-[0.98] flex items-center gap-1 transition-all cursor-pointer"
                    >
                      <FolderOpen className="h-3 w-3" />
                      Library
                    </button>
                    <button
                      type="button"
                      onClick={() => resetFiles()}
                      className="px-2 py-1 text-xs text-muted-foreground hover:text-destructive active:scale-[0.98] transition-all cursor-pointer"
                    >
                      Clear
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setLibraryModalOpen(true)}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg border border-dashed border-border bg-white dark:bg-slate-800 text-muted-foreground hover:border-[#FF4200]/60 hover:text-[#FF4200] active:scale-[0.98] flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <FolderOpen className="h-3.5 w-3.5" />
                    {isKo ? t.automate.importFromLibrary : (ad?.importLibrary || t.automate.importFromLibrary)}
                  </button>
                )}
              </div>
            </div>

            {/* Column 2 Body: Full-Height Canvas */}
            <div className="flex-1 flex flex-col min-h-0 relative p-6 overflow-hidden">
              {!hasFile && (
                <div 
                  ref={previewDropzoneRef}
                  className="flex-1 flex flex-col items-center justify-center min-h-0 w-full max-w-md mx-auto space-y-4"
                >
                  <div className="w-full">
                    <Dropzone
                      onFiles={handleFiles}
                      multiple
                      currentFiles={files}
                      fileFilter={() => true}
                      onLibraryClick={() => setLibraryModalOpen(true)}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setLibraryModalOpen(true)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 border border-dashed border-border rounded-xl bg-white dark:bg-slate-800/80 hover:border-[#FF4200]/70 hover:text-[#FF4200] hover:bg-orange-50/20 active:scale-[0.98] transition-all duration-150 shadow-xs cursor-pointer"
                  >
                    <FolderOpen className="h-4 w-4" />
                    {t.automate.importFromLibrary}
                  </button>
                </div>
              )}

              {hasFile && !hasProcessed && currentEntry?.status === "failed" && (
                <div className="flex-1 flex flex-col items-center justify-center gap-2 text-center px-4">
                  <div className="p-3 rounded-full bg-red-100 dark:bg-red-950/40 text-red-500 mb-1">
                    <X className="h-6 w-6" />
                  </div>
                  <p className="text-sm font-medium text-red-500">
                    {currentEntry.error ?? t.toolPage.processingFailed}
                  </p>
                </div>
              )}

              {hasFile && hasProcessed && originalBlobUrl && (
                <div className="flex-1 relative flex items-center justify-center min-h-0 w-full h-full rounded-2xl border border-border bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
                  {renderPipelinePreview("result")}
                </div>
              )}

              {hasFile &&
                !hasProcessed &&
                originalBlobUrl &&
                currentEntry?.status !== "failed" && (
                  <div className="flex-1 relative flex items-center justify-center min-h-0 w-full h-full rounded-2xl border border-border bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
                    {renderPipelinePreview("original")}
                  </div>
                )}

              {/* Multi-file navigation buttons */}
              {hasMultiple && hasPrev && (
                <button
                  type="button"
                  onClick={navigatePrev}
                  className="absolute left-9 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-background/90 border border-border shadow-md flex items-center justify-center hover:bg-background hover:border-slate-400 active:scale-95 transition-all"
                  aria-label={t.a11y.previousImage}
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
              )}
              {hasMultiple && hasNext && (
                <button
                  type="button"
                  onClick={navigateNext}
                  className="absolute right-9 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-background/90 border border-border shadow-md flex items-center justify-center hover:bg-background hover:border-slate-400 active:scale-95 transition-all"
                  aria-label={t.a11y.nextImage}
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              )}
              {hasMultiple && (
                <div className="absolute top-9 right-9 z-10 bg-background/90 border border-border px-2.5 py-1 rounded-full text-xs font-mono text-muted-foreground shadow-xs">
                  {selectedIndex + 1} / {entries.length}
                </div>
              )}
            </div>

            {/* Column 2 Bottom: Thumbnail Strip (when multiple files) */}
            {hasMultiple && (
              <div className="px-5 py-3 border-t border-border shrink-0 bg-background/60">
                <ThumbnailStrip
                  entries={entries}
                  selectedIndex={selectedIndex}
                  onSelect={setSelectedIndex}
                />
              </div>
            )}
          </div>
        </div>
      <FileLibraryModal
        open={libraryModalOpen}
        onClose={() => setLibraryModalOpen(false)}
        onImport={handleLibraryImport}
      />
      <AdLoadingModal
        open={adModalOpen}
        downloadUrl={adDownloadUrl}
        downloadName={adDownloadName}
        toolId={adToolTarget.toolId}
        category={adToolTarget.category}
        onDismiss={handleAdModalDismiss}
        onProClick={() => {
          setAdModalOpen(false);
          setProModalOpen(true);
        }}
      />
      <PipelineArticleModal
        isOpen={articleModalOpen}
        onClose={() => setArticleModalOpen(false)}
        steps={steps}
        activePreset={activePreset}
      />
      <PresetCatalogModal
        isOpen={presetModalOpen}
        onClose={() => setPresetModalOpen(false)}
        onApplyPreset={handleApplySnapPreset}
        currentPresetId={activePreset?.preset_id}
        onOpenAiSearch={() => {
          setPresetModalOpen(false);
          setAiSearchModalOpen(true);
        }}
      />
      <PresetAiSearchModal
        isOpen={aiSearchModalOpen}
        onClose={() => setAiSearchModalOpen(false)}
        onApplyPreset={handleApplySnapPreset}
      />
      <PresetSubmitModal />
    </AppLayout>
  );
}
