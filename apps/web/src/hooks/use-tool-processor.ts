import { ANALYTICS_EVENTS, apiToolPath, PYTHON_SIDECAR_TOOLS, TOOLS } from "@snapotter/shared";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "@/contexts/i18n-context";
import { useAuth } from "@/hooks/use-auth";
import { getCommonDictForLocale } from "@/i18n/use-common-dict";
import { formatHeaders, parseApiError } from "@/lib/api";
import { getStoredUtmAttribution, trackRevenueTelemetry } from "@/lib/telemetry";
import { MULTI_FILE_TOOLS } from "@/lib/tool-display-modes";
import { generateId } from "@/lib/utils";
import { useFileStore } from "@/stores/file-store";
import { useDailyQuotaStore } from "@/stores/daily-quota-store";
import { usePlanStore } from "@/stores/plan-store";

interface ProcessResult {
  jobId: string;
  downloadUrl: string;
  previewUrl?: string;
  originalSize: number;
  processedSize: number;
  savedFileId?: string;
  warning?: string;
}

export interface ToolProgress {
  phase: "idle" | "uploading" | "processing" | "complete";
  percent: number;
  stage?: string;
  elapsed: number;
}

const IDLE_PROGRESS: ToolProgress = {
  phase: "idle",
  percent: 0,
  elapsed: 0,
};

/** 같은 작업(jobId)이 SSE complete 와 XHR 200 양쪽에서 완료 처리되더라도 1회만 보고한다. */
const reportedExecutionKeys = new Set<string>();

/**
 * 도구 실행 중복 방지 키를 단일 규칙으로 결정한다.
 * 클라이언트가 만든 작업 번호(clientJobId)를 항상 우선하고, 없을 때만 서버 jobId 를 사용한다.
 */
export function resolveToolExecutionKey(
  clientJobId?: string | null,
  serverJobId?: string | null,
): string | undefined {
  const client = clientJobId?.trim();
  if (client) return client;
  const server = serverJobId?.trim();
  return server || undefined;
}

/** 테스트 격리용 중복 방지 키 초기화 헬퍼 */
export function resetReportedToolExecutions(): void {
  reportedExecutionKeys.clear();
}

/**
 * 도구 처리 성공 직후 1회만 tool_execution 이벤트를 동일 출처 릴레이로 송신한다.
 * (실패 및 429 한도 초과 시에는 호출하지 않으며, 금액 필드는 보내지 않는다.)
 */
export function reportToolExecution(
  toolId: string,
  clientJobId?: string | null,
  serverJobId?: string | null,
): boolean {
  const executionKey = resolveToolExecutionKey(clientJobId, serverJobId);
  if (executionKey) {
    if (reportedExecutionKeys.has(executionKey)) return false;
    if (reportedExecutionKeys.size >= 200) {
      reportedExecutionKeys.clear();
    }
    reportedExecutionKeys.add(executionKey);
  }
  const stored = getStoredUtmAttribution();
  trackRevenueTelemetry({
    stream_type: "tool_execution",
    tool_id: toolId,
    utm_source: stored?.utm_source,
    utm_medium: stored?.utm_medium,
    utm_campaign: stored?.utm_campaign,
    article_id: stored?.article_id,
  });
  return true;
}

// AI tools return 202 and deliver results via SSE (not XHR response).
const AI_PYTHON_TOOLS = new Set<string>(PYTHON_SIDECAR_TOOLS);

// Tools that are not Python sidecar but still need an extended XHR timeout.
const LONG_RUNNING_TOOLS = new Set<string>([
  "content-aware-resize",
  "ai-canvas-expand",
  "compress-video",
  "convert-video",
  "merge-videos",
  "trim-video",
  "video-speed",
  "video-color",
  "video-loudnorm",
]);

const UPLOAD_WEIGHT = 15;
const SSE_STALL_TIMEOUT_MS = 300_000;

/** Extension to MIME type for batch ZIP blob construction. Falls back to undefined (generic). */
const MIME_BY_EXT: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  avif: "image/avif",
  svg: "image/svg+xml",
  mp4: "video/mp4",
  webm: "video/webm",
  mov: "video/quicktime",
  ogv: "video/ogg",
  mp3: "audio/mpeg",
  wav: "audio/wav",
  ogg: "audio/ogg",
  flac: "audio/flac",
  m4a: "audio/mp4",
  aac: "audio/aac",
  pdf: "application/pdf",
  txt: "text/plain",
  csv: "text/csv",
  json: "application/json",
  xml: "application/xml",
  html: "text/html",
  zip: "application/zip",
};

function extractFilenameFromDownloadUrl(url?: string | null, fallbackName?: string, toolId?: string): string {
  if (url && !url.startsWith("blob:")) {
    const raw = decodeURIComponent(url.split("/").pop() ?? "");
    if (raw.includes(".") && !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(raw)) {
      return raw;
    }
  }
  const base = fallbackName ? fallbackName.replace(/\.[^.]+$/, "") : "result";
  const ext = (toolId === "remove-background" || toolId === "remove-bg") ? "png" : "png";
  const suffix = (toolId === "remove-background" || toolId === "remove-bg") ? "_nobg" : `_${toolId ?? "result"}`;
  return `${base}${suffix}.${ext}`;
}

export function useToolProcessor(toolId: string) {
  const { t, locale } = useTranslation();
  const toolErrorDict =
    getCommonDictForLocale(locale)?.toolErrors ?? getCommonDictForLocale("en")?.toolErrors;
  const {
    processing,
    error,
    processedUrl,
    originalSize,
    processedSize,
    setProcessing,
    setError,
    setActiveJob,
  } = useFileStore();

  const [progress, setProgress] = useState<ToolProgress>(IDLE_PROGRESS);
  const [warning, setWarning] = useState<string | null>(null);
  // Extra fields the route spreads into the result envelope (e.g. histogram
  // bins, lqip dataUri, AI detection counts). Null until a job completes.
  const [resultPayload, setResultPayload] = useState<Record<string, unknown> | null>(null);
  const elapsedRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const xhrRef = useRef<XMLHttpRequest | null>(null);
  const eventSourceRef = useRef<EventSource | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const stallTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeJobIdRef = useRef<string | null>(null);
  const asyncModeRef = useRef(false);

  const isAiTool = AI_PYTHON_TOOLS.has(toolId);
  const toolName = TOOLS.find((t) => t.id === toolId)?.name ?? toolId;
  const { authEnabled, isAuthenticated } = useAuth();
  const isLoggedInUser = authEnabled && isAuthenticated;
  const isLoggedInRef = useRef(isLoggedInUser);
  isLoggedInRef.current = isLoggedInUser;

  const clearActiveJob = useCallback(() => {
    activeJobIdRef.current = null;
    setActiveJob(null, null);
  }, [setActiveJob]);

  const cancelCurrentJob = useCallback(async () => {
    const jobId = activeJobIdRef.current;
    if (!jobId) return;
    try {
      await fetch(`/api/v1/jobs/${jobId}/cancel`, {
        method: "POST",
        headers: formatHeaders(),
      });
    } catch {
      // Cancel request failed; SSE handler or stall timeout will clean up
    }
  }, []);

  const reconnectSSE = useCallback(() => {
    const jobId = activeJobIdRef.current;
    if (!jobId) return;
    if (eventSourceRef.current && eventSourceRef.current.readyState === EventSource.OPEN) {
      return;
    }

    if (eventSourceRef.current) {
      eventSourceRef.current.close();
      eventSourceRef.current = null;
    }

    try {
      const es = new EventSource(`/api/v1/jobs/${jobId}/progress`);
      eventSourceRef.current = es;

      es.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          if (data.type !== "single") return;

          if (asyncModeRef.current && stallTimerRef.current) {
            clearTimeout(stallTimerRef.current);
            stallTimerRef.current = setTimeout(() => {
              if (eventSourceRef.current) {
                eventSourceRef.current.close();
                eventSourceRef.current = null;
              }
              if (elapsedRef.current) clearInterval(elapsedRef.current);
              clearActiveJob();
              setError(
                "Processing timed out with no progress for 5 minutes. Try again or use a smaller file.",
              );
              setProcessing(false);
              setProgress(IDLE_PROGRESS);
            }, SSE_STALL_TIMEOUT_MS);
          }

          if (data.phase === "complete" && data.result) {
            if (stallTimerRef.current) clearTimeout(stallTimerRef.current);
            if (elapsedRef.current) clearInterval(elapsedRef.current);
            es.close();
            eventSourceRef.current = null;
            clearActiveJob();

            const result = data.result as ProcessResult;
            setWarning(result.warning ?? null);
            setResultPayload(result as unknown as Record<string, unknown>);
            const idx = useFileStore.getState().selectedIndex;
            const currentFile = useFileStore.getState().entries[idx]?.file;
            const computedFilename = extractFilenameFromDownloadUrl(result.downloadUrl, currentFile?.name, toolId);
            useFileStore.getState().updateEntry(idx, {
              processedUrl: result.downloadUrl,
              processedPreviewUrl: result.previewUrl ?? null,
              processedFilename: computedFilename,
              status: "completed",
              originalSize: result.originalSize,
              processedSize: result.processedSize,
              ...(result.savedFileId ? { serverFileId: result.savedFileId } : {}),
            });
            useDailyQuotaStore.getState().consumeQuota(toolId, isLoggedInRef.current);
            reportToolExecution(toolId, jobId, result.jobId);
            setProcessing(false);
            setProgress(IDLE_PROGRESS);
            return;
          }

          if (data.phase === "failed") {
            if (stallTimerRef.current) clearTimeout(stallTimerRef.current);
            if (elapsedRef.current) clearInterval(elapsedRef.current);
            es.close();
            eventSourceRef.current = null;
            clearActiveJob();
            setError(data.error || "Processing failed");
            setProcessing(false);
            setProgress(IDLE_PROGRESS);
            return;
          }

          if (typeof data.percent === "number") {
            const scaled = UPLOAD_WEIGHT + (data.percent / 100) * (100 - UPLOAD_WEIGHT);
            setProgress((prev) => ({
              ...prev,
              phase: "processing",
              percent: Math.max(prev.percent, scaled),
              stage: data.stage,
            }));
          }
        } catch {
          // Ignore malformed SSE
        }
      };

      es.onerror = () => {
        if (!asyncModeRef.current) {
          es.close();
          eventSourceRef.current = null;
        }
      };
    } catch {
      // EventSource creation failed
    }
  }, [clearActiveJob, setError, setProcessing]);

  // Reconnect SSE when tab becomes visible again (mobile tab recovery)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState !== "visible") return;
      if (!activeJobIdRef.current) return;
      if (eventSourceRef.current && eventSourceRef.current.readyState === EventSource.OPEN) {
        return;
      }
      setTimeout(() => reconnectSSE(), 500);
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (elapsedRef.current) clearInterval(elapsedRef.current);
      if (eventSourceRef.current) eventSourceRef.current.close();
      if (xhrRef.current) xhrRef.current.abort();
      if (abortRef.current) abortRef.current.abort();
      if (stallTimerRef.current) clearTimeout(stallTimerRef.current);
    };
  }, [reconnectSSE]);

  const processFiles = useCallback(
    (files: File[], settings: Record<string, unknown>) => {
      if (files.length === 0) {
        setError("No files selected");
        return;
      }

      // 1. 일일 쿼터 사전 검사 (Zero-Waste Gate)
      if (!useDailyQuotaStore.getState().canExecuteTool()) {
        useDailyQuotaStore.getState().setQuotaModalOpen(true);
        setError("오늘의 일일 무료 처리 한도(10회)에 도달했습니다. 자정에 자동 충전되거나 즉시 한도를 확장할 수 있습니다.");
        return;
      }

      // 2. 500MB 프리플라이트 인프라 가드레일 (서버비 폭탄 및 OOM 효과적 예방)
      const isPro = usePlanStore.getState().isPro;
      const MAX_FREE_BYTES = 500 * 1024 * 1024; // 500MB
      const totalSize = files.reduce((acc, f) => acc + f.size, 0);
      if (!isPro && totalSize > MAX_FREE_BYTES) {
        const formattedGb = (totalSize / (1024 * 1024 * 1024)).toFixed(2);
        usePlanStore.getState().setPaymentModalOpen(true, "day-pass");
        setError(`500MB 초과 대용량 미디어(${formattedGb} GB)는 안정적인 서버 처리를 위해 확장 패스에서 지원됩니다.`);
        return;
      }

      import("@/lib/analytics").then(({ track }) => {
        track(ANALYTICS_EVENTS.TOOL_STARTED, {
          tool_id: toolId,
          is_batch: false,
          file_count: files.length,
        });
      });

      const capturedIndex = useFileStore.getState().selectedIndex;

      setError(null);
      setWarning(null);
      setResultPayload(null);
      useFileStore.getState().updateEntry(capturedIndex, {
        processedUrl: null,
        processedPreviewUrl: null,
        processedFilename: null,
        status: "processing",
        error: null,
      });
      setProcessing(true);
      setProgress({ phase: "uploading", percent: 0, elapsed: 0 });

      const startTime = Date.now();
      elapsedRef.current = setInterval(() => {
        setProgress((prev) => ({
          ...prev,
          elapsed: Math.floor((Date.now() - startTime) / 1000),
        }));
      }, 1000);

      const clientJobId = generateId();
      activeJobIdRef.current = clientJobId;
      asyncModeRef.current = false;
      let asyncMode = false;

      const clearStallTimer = () => {
        if (stallTimerRef.current) {
          clearTimeout(stallTimerRef.current);
          stallTimerRef.current = null;
        }
      };

      const resetStallTimer = () => {
        clearStallTimer();
        stallTimerRef.current = setTimeout(() => {
          if (eventSourceRef.current) {
            eventSourceRef.current.close();
            eventSourceRef.current = null;
          }
          if (elapsedRef.current) clearInterval(elapsedRef.current);
          clearActiveJob();
          useFileStore.getState().updateEntry(capturedIndex, {
            status: "failed",
            error: "Processing timed out",
          });
          setError(
            "Processing timed out with no progress for 5 minutes. Try again or use a smaller file.",
          );
          setProcessing(false);
          setProgress(IDLE_PROGRESS);
        }, SSE_STALL_TIMEOUT_MS);
      };

      // Open SSE for real-time progress from the server (all tools)
      try {
        const es = new EventSource(`/api/v1/jobs/${clientJobId}/progress`);
        eventSourceRef.current = es;

        es.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            if (data.type !== "single") return;

            if (asyncMode) resetStallTimer();

            // AI tools deliver results via SSE (they return 202 from the XHR)
            if (data.phase === "complete" && data.result) {
              clearStallTimer();
              if (elapsedRef.current) clearInterval(elapsedRef.current);
              es.close();
              eventSourceRef.current = null;
              clearActiveJob();

              const result = data.result as ProcessResult;
              setWarning(result.warning ?? null);
              setResultPayload(result as unknown as Record<string, unknown>);
              const currentFile = useFileStore.getState().entries[capturedIndex]?.file;
              const computedFilename = extractFilenameFromDownloadUrl(result.downloadUrl, currentFile?.name, toolId);
              useFileStore.getState().updateEntry(capturedIndex, {
                processedUrl: result.downloadUrl,
                processedPreviewUrl: result.previewUrl ?? null,
                processedFilename: computedFilename,
                status: "completed",
                originalSize: result.originalSize,
                processedSize: result.processedSize,
                ...(result.savedFileId ? { serverFileId: result.savedFileId } : {}),
              });
              useDailyQuotaStore.getState().consumeQuota(toolId, isLoggedInRef.current);
              reportToolExecution(toolId, clientJobId, result.jobId);
              setProcessing(false);
              setProgress(IDLE_PROGRESS);
              return;
            }

            if (data.phase === "failed" && asyncMode) {
              clearStallTimer();
              if (elapsedRef.current) clearInterval(elapsedRef.current);
              es.close();
              eventSourceRef.current = null;
              clearActiveJob();
              setError(data.error || "Processing failed");
              setProcessing(false);
              setProgress(IDLE_PROGRESS);
              return;
            }

            if (typeof data.percent === "number") {
              const scaled = UPLOAD_WEIGHT + (data.percent / 100) * (100 - UPLOAD_WEIGHT);
              setProgress((prev) => ({
                ...prev,
                phase: "processing",
                percent: Math.max(prev.percent, scaled),
                stage: data.stage,
              }));
            }
          } catch {
            // Ignore malformed SSE
          }
        };

        es.onerror = () => {
          if (!asyncMode) {
            es.close();
            eventSourceRef.current = null;
          }
        };
      } catch {
        // EventSource creation failed -- proceed without SSE
      }

      // Build form data
      const cleanSettings = { ...settings };
      const bgImageFile = cleanSettings._bgImageFile as File | undefined;
      delete cleanSettings._bgImageFile;

      const formData = new FormData();
      if (MULTI_FILE_TOOLS.has(toolId) && files.length > 1) {
        for (const f of files) formData.append("file", f);
      } else {
        formData.append("file", files[capturedIndex] ?? files[0]);
      }
      formData.append("settings", JSON.stringify(cleanSettings));
      if (bgImageFile) {
        formData.append("backgroundImage", bgImageFile);
      }
      formData.append("clientJobId", clientJobId);

      const capturedEntry = useFileStore.getState().entries[capturedIndex];
      if (capturedEntry?.serverFileId) {
        formData.append("fileId", capturedEntry.serverFileId);
      }

      const xhr = new XMLHttpRequest();
      xhrRef.current = xhr;

      const capturedSize = capturedEntry?.file.size ?? 0;
      const isUltraHeavyMedia = capturedSize > 500 * 1024 * 1024; // >500MB
      xhr.timeout = isUltraHeavyMedia
        ? 1_800_000 // 30 minutes for 500MB+ gigabyte media
        : isAiTool || LONG_RUNNING_TOOLS.has(toolId)
        ? 600_000   // 10 minutes for media tools
        : 120_000;  // 2 minutes for standard light tools

      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          const uploadPercent = (event.loaded / event.total) * UPLOAD_WEIGHT;
          setProgress((prev) => {
            if (prev.phase !== "uploading") return prev;
            return { ...prev, percent: uploadPercent };
          });
        }
      };

      xhr.upload.onload = () => {
        setProgress((prev) => ({
          ...prev,
          phase: "processing",
          percent: UPLOAD_WEIGHT,
          stage: "Processing...",
        }));
      };

      xhr.onload = () => {
        if (xhr.status === 202) {
          asyncMode = true;
          asyncModeRef.current = true;
          setActiveJob(clientJobId, cancelCurrentJob);
          resetStallTimer();
          return;
        }

        if (elapsedRef.current) clearInterval(elapsedRef.current);
        if (eventSourceRef.current) {
          eventSourceRef.current.close();
          eventSourceRef.current = null;
        }

        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            const result: ProcessResult = JSON.parse(xhr.responseText);
            setWarning(result.warning ?? null);
            setResultPayload(result as unknown as Record<string, unknown>);
            const currentFile = useFileStore.getState().entries[capturedIndex]?.file;
            const computedFilename = extractFilenameFromDownloadUrl(result.downloadUrl, currentFile?.name, toolId);
            useFileStore.getState().updateEntry(capturedIndex, {
              processedUrl: result.downloadUrl,
              processedPreviewUrl: result.previewUrl ?? null,
              processedFilename: computedFilename,
              status: "completed",
              originalSize: result.originalSize,
              processedSize: result.processedSize,
              ...(result.savedFileId ? { serverFileId: result.savedFileId } : {}),
            });
            useDailyQuotaStore.getState().consumeQuota(toolId, isLoggedInRef.current);
            reportToolExecution(toolId, clientJobId, result.jobId);
          } catch {
            setError(toolErrorDict?.invalidServerResponse ?? "Invalid response from server");
          }
        } else if (xhr.status === 401) {
          setError(
            toolErrorDict?.loginRequired ??
              "Sign in is required. Please sign in and try again.",
          );
        } else {
          try {
            const body = JSON.parse(xhr.responseText);
            const parsed = parseApiError(body, xhr.status);
            if (typeof parsed === "object" && parsed.type === "feature_not_installed") {
              const tpl =
                toolErrorDict?.featureNotInstalled ??
                '{toolName} requires the "{featureName}" feature. Enable it in Settings → AI Features.';
              setError(
                tpl.replace("{toolName}", toolName).replace("{featureName}", parsed.featureName),
              );
            } else {
              setError(parsed as string);
            }
          } catch {
            const tpl = toolErrorDict?.processingFailed ?? "Processing failed: {status}";
            setError(tpl.replace("{status}", String(xhr.status)));
          }
        }

        setProcessing(false);
        setProgress(IDLE_PROGRESS);
        clearActiveJob();
      };

      xhr.onerror = () => {
        clearStallTimer();
        if (elapsedRef.current) clearInterval(elapsedRef.current);
        if (eventSourceRef.current) {
          eventSourceRef.current.close();
          eventSourceRef.current = null;
        }
        setError("서버 연결 실패: 잠시 후 다시 시도해 주세요.");
        setProcessing(false);
        setProgress(IDLE_PROGRESS);
        clearActiveJob();
      };

      xhr.ontimeout = () => {
        clearStallTimer();
        if (elapsedRef.current) clearInterval(elapsedRef.current);
        if (eventSourceRef.current) {
          eventSourceRef.current.close();
          eventSourceRef.current = null;
        }
        setError("요청 시간 초과: 잠시 후 다시 시도해 주세요.");
        setProcessing(false);
        setProgress(IDLE_PROGRESS);
        clearActiveJob();
      };

      xhr.open("POST", apiToolPath(toolId));
      formatHeaders().forEach((value, key) => {
        xhr.setRequestHeader(key, value);
      });
      xhr.send(formData);
    },
    [
      toolId,
      isAiTool,
      setProcessing,
      setError,
      setActiveJob,
      clearActiveJob,
      cancelCurrentJob,
      toolName,
    ],
  );

  const processAllFiles = useCallback(
    async (files: File[], settings: Record<string, unknown>) => {
      if (files.length === 0) {
        setError("No files selected");
        return;
      }

      import("@/lib/analytics").then(({ track }) => {
        track(ANALYTICS_EVENTS.TOOL_STARTED, {
          tool_id: toolId,
          is_batch: true,
          file_count: files.length,
        });
      });

      if (files.length === 1) {
        processFiles(files, settings);
        return;
      }

      const { updateEntry, setBatchZip } = useFileStore.getState();

      setError(null);
      setProcessing(true);
      setProgress({ phase: "uploading", percent: 0, elapsed: 0 });

      const startTime = Date.now();
      elapsedRef.current = setInterval(() => {
        setProgress((prev) => ({ ...prev, elapsed: Math.floor((Date.now() - startTime) / 1000) }));
      }, 1000);

      const clientJobId = generateId();
      activeJobIdRef.current = clientJobId;

      // Open SSE before upload for real-time progress
      try {
        const es = new EventSource(`/api/v1/jobs/${clientJobId}/progress`);
        eventSourceRef.current = es;
        es.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            if (data.type === "batch") {
              const pct =
                data.totalFiles > 0 ? 15 + (data.completedFiles / data.totalFiles) * 85 : 15;
              setProgress((prev) => ({
                ...prev,
                phase: "processing",
                percent: pct,
                stage: data.currentFile
                  ? `Processing ${data.currentFile} (${data.completedFiles}/${data.totalFiles})`
                  : `Processing ${data.completedFiles}/${data.totalFiles}`,
              }));
            }
          } catch {
            /* ignore malformed SSE */
          }
        };
        es.onerror = () => {
          es.close();
          eventSourceRef.current = null;
        };
      } catch {
        /* SSE failed, proceed without */
      }

      const formData = new FormData();
      for (const file of files) formData.append("file", file);
      formData.append("settings", JSON.stringify(settings));
      formData.append("clientJobId", clientJobId);

      try {
        abortRef.current = new AbortController();
        const response = await fetch(`${apiToolPath(toolId)}/batch`, {
          method: "POST",
          headers: formatHeaders(),
          body: formData,
          signal: abortRef.current.signal,
        });

        if (elapsedRef.current) clearInterval(elapsedRef.current);
        if (eventSourceRef.current) {
          eventSourceRef.current.close();
          eventSourceRef.current = null;
        }

        if (!response.ok) {
          if (response.status === 401) {
            setError(
              toolErrorDict?.loginRequired ??
                "Sign in is required. Please sign in and try again.",
            );
            setProcessing(false);
            setProgress(IDLE_PROGRESS);
            return;
          }
          const text = await response.text();
          let errorMsg: string;
          try {
            const body = JSON.parse(text);
            const parsed = parseApiError(body, response.status);
            if (typeof parsed === "object" && parsed.type === "feature_not_installed") {
              const tpl =
                toolErrorDict?.featureNotInstalled ??
                '{toolName} requires the "{featureName}" feature. Enable it in Settings → AI Features.';
              errorMsg = tpl
                .replace("{toolName}", toolName)
                .replace("{featureName}", parsed.featureName);
            } else {
              errorMsg = parsed as string;
            }
          } catch {
            const tpl =
              toolErrorDict?.batchProcessingFailed ?? "Batch processing failed: {status}";
            errorMsg = tpl.replace("{status}", String(response.status));
          }
          setError(errorMsg);
          setProcessing(false);
          setProgress(IDLE_PROGRESS);
          return;
        }

        const zipBlob = await response.blob();
        setBatchZip(zipBlob, `batch-${toolId}.zip`);

        // Extract files from ZIP using fflate
        const { unzipSync } = await import("fflate");
        const zipBuffer = new Uint8Array((await zipBlob.arrayBuffer()) as ArrayBuffer);
        const extracted = unzipSync(zipBuffer);

        const entries = useFileStore.getState().entries;
        let fileResults: Record<string, string> = {};
        try {
          fileResults = JSON.parse(
            decodeURIComponent(response.headers.get("X-File-Results") ?? "%7B%7D"),
          );
        } catch {
          // Malformed header - fall back to empty mapping, all entries marked failed
        }

        let batchSuccessCount = 0;
        for (let i = 0; i < entries.length; i++) {
          const processedName = fileResults[String(i)];
          if (processedName && extracted[processedName]) {
            const ext = processedName.split(".").pop()?.toLowerCase() ?? "";
            const blobType = MIME_BY_EXT[ext];
            const blob = new Blob(
              [extracted[processedName] as BlobPart],
              blobType ? { type: blobType } : undefined,
            );
            updateEntry(i, {
              processedUrl: URL.createObjectURL(blob),
              processedFilename: processedName,
              processedSize: blob.size,
              status: "completed",
              error: null,
            });
            batchSuccessCount += 1;
          } else {
            updateEntry(i, { status: "failed", error: "File not found in batch results" });
          }
        }
        if (batchSuccessCount > 0) {
          reportToolExecution(toolId, clientJobId);
        }

        setProcessing(false);
        setProgress(IDLE_PROGRESS);
        clearActiveJob();
      } catch (err) {
        if (elapsedRef.current) clearInterval(elapsedRef.current);
        if (eventSourceRef.current) {
          eventSourceRef.current.close();
          eventSourceRef.current = null;
        }
        const rawMsg = err instanceof Error ? err.message : "Batch processing failed";
        const friendlyMsg = rawMsg === "Failed to fetch" 
          ? "서버 연결에 실패했습니다. 다시 시도해 주세요." 
          : rawMsg;
        setError(friendlyMsg);
        setProcessing(false);
        setProgress(IDLE_PROGRESS);
        clearActiveJob();
      }
    },
    [toolId, processFiles, setProcessing, setError, clearActiveJob, toolName],
  );

  return {
    processFiles,
    processAllFiles,
    cancelCurrentJob,
    processing,
    error: error === "Canceled" ? t.tools.processing.canceled : error,
    warning,
    downloadUrl: processedUrl,
    originalSize,
    processedSize,
    progress,
    resultPayload,
  };
}
