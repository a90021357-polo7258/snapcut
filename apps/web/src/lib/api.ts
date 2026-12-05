import { getDistinctId } from "@/lib/analytics";
import { useConnectionStore } from "@/stores/connection-store";
import { useDailyQuotaStore } from "@/stores/daily-quota-store";
import { PASS_TOKEN_STORAGE_KEY, usePlanStore } from "@/stores/plan-store";

const API_BASE = "/api";

export interface FeatureNotInstalledError {
  type: "feature_not_installed";
  feature: string;
  featureName: string;
  estimatedSize: string;
}

export function parseApiError(
  body: Record<string, unknown>,
  fallbackStatus: number,
): string | FeatureNotInstalledError {
  if (fallbackStatus === 429 && body.code === "DAILY_QUOTA_EXCEEDED") {
    const serverLimit = Number(body.limit);
    useDailyQuotaStore
      .getState()
      .markQuotaExhausted(Number.isFinite(serverLimit) && serverLimit > 0 ? serverLimit : undefined);
    return (
      (typeof body.error === "string" && body.error) ||
      "오늘의 무료 처리 횟수를 모두 사용했습니다."
    );
  }
  if (fallbackStatus === 402 && body.code === "BATCH_LIMIT") {
    usePlanStore.getState().setPaymentModalOpen(true, "day-pass");
    return (
      (typeof body.error === "string" && body.error) ||
      "무료 플랜에서는 한 번에 최대 3개 파일까지 일괄 처리할 수 있습니다."
    );
  }
  if (body.code === "FEATURE_NOT_INSTALLED") {
    return {
      type: "feature_not_installed",
      feature: body.feature as string,
      featureName: body.featureName as string,
      estimatedSize: body.estimatedSize as string,
    };
  }

  const error = typeof body.error === "string" ? body.error : "";
  if (isSessionExpired401(fallbackStatus, body, error)) {
    clearToken();
  }
  const details = body.details;
  if (!details) {
    return error || (body.message as string) || `Processing failed: ${fallbackStatus}`;
  }
  let detailsStr: string;
  if (typeof details === "string") {
    detailsStr = details;
  } else if (Array.isArray(details)) {
    detailsStr = details
      .map((d) =>
        typeof d === "string" ? d : (d as Record<string, unknown>)?.message || JSON.stringify(d),
      )
      .join("; ");
  } else {
    detailsStr = JSON.stringify(details);
  }
  return error ? `${error}: ${detailsStr}` : detailsStr;
}

// ── Auth Headers ───────────────────────────────────────────────

function getBrowserStorage(): Storage | null {
  return typeof window !== "undefined" ? window.localStorage : null;
}

function getToken(): string {
  try {
    return getBrowserStorage()?.getItem("snapotter-token") || "";
  } catch {
    return "";
  }
}

function getPassToken(): string {
  try {
    return getBrowserStorage()?.getItem(PASS_TOKEN_STORAGE_KEY) || "";
  } catch {
    return "";
  }
}

// Skip Authorization header when no token exists.
// An empty Bearer token breaks forward-auth proxies (e.g. Authelia).
export function formatHeaders(init?: HeadersInit): Headers {
  const headers = new Headers(init);
  const token = getToken();
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }
  const passToken = getPassToken();
  if (passToken) {
    headers.set("X-SnapCut-Pass", passToken);
  }
  const distinctId = getDistinctId();
  if (distinctId) {
    headers.set("X-PostHog-Distinct-Id", distinctId);
  }
  return headers;
}

const AUTH_CLEARED_EVENT = "snapotter:auth-cleared";

const SESSION_EXPIRED_MESSAGES = new Set([
  "session expired or invalid",
  "session expired due to inactivity",
]);

/**
 * 서버가 실제로 반환하는 세션 만료 401 응답만 로그아웃(토큰 삭제) 대상으로 인정한다.
 * ("Invalid TOTP code", "Invalid credentials", "Current password is incorrect" 등 일반 401은 제외)
 */
export function isSessionExpired401(
  status: number,
  body?: Record<string, unknown>,
  message?: string,
): boolean {
  if (status !== 401) return false;
  if (body?.code === "IDLE_TIMEOUT") return true;
  const candidates = [
    typeof body?.error === "string" ? body.error : "",
    typeof body?.message === "string" ? body.message : "",
    message ?? "",
  ];
  return candidates.some((c) => SESSION_EXPIRED_MESSAGES.has(c.trim().toLowerCase()));
}

async function throwWithMessage(res: Response): Promise<never> {
  let msg = `API error: ${res.status}`;
  let body: Record<string, unknown> | undefined;
  try {
    body = await res.json();
    if (typeof body?.error === "string" && body.error) msg = body.error;
    else if (typeof body?.message === "string" && body.message) msg = body.message;
  } catch {
    // response wasn't JSON — use the default message
  }
  if (isSessionExpired401(res.status, body, msg)) {
    clearToken();
  }
  throw new Error(msg);
}

export async function apiGet<T>(path: string): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      headers: formatHeaders(),
    });
  } catch (error) {
    if (error instanceof TypeError) {
      useConnectionStore.getState().setDisconnected();
    }
    throw error;
  }
  if (!res.ok) await throwWithMessage(res);
  return res.json();
}

export async function apiPost<T>(path: string, body?: unknown): Promise<T> {
  const headers =
    body !== undefined ? formatHeaders({ "Content-Type": "application/json" }) : formatHeaders();
  let res: Response;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      method: "POST",
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch (error) {
    if (error instanceof TypeError) {
      useConnectionStore.getState().setDisconnected();
    }
    throw error;
  }
  if (!res.ok) await throwWithMessage(res);
  return res.json();
}

export async function apiPut<T>(path: string, body?: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      method: "PUT",
      headers: formatHeaders({ "Content-Type": "application/json" }),
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (error) {
    if (error instanceof TypeError) {
      useConnectionStore.getState().setDisconnected();
    }
    throw error;
  }
  if (!res.ok) await throwWithMessage(res);
  return res.json();
}

export async function apiDelete<T>(path: string): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      method: "DELETE",
      headers: formatHeaders(),
    });
  } catch (error) {
    if (error instanceof TypeError) {
      useConnectionStore.getState().setDisconnected();
    }
    throw error;
  }
  if (!res.ok) await throwWithMessage(res);
  return res.json();
}

export function setToken(token: string) {
  getBrowserStorage()?.setItem("snapotter-token", token);
}

export function clearToken() {
  getBrowserStorage()?.removeItem("snapotter-token");
  getBrowserStorage()?.removeItem("snapotter-username");
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(AUTH_CLEARED_EVENT));
  }
}

// ── File Upload / Download ──────────────────────────────────────

export async function apiUpload(files: File[]): Promise<{
  jobId: string;
  files: Array<{ name: string; size: number; format: string }>;
}> {
  const formData = new FormData();
  for (const f of files) formData.append("files", f);
  let res: Response;
  try {
    res = await fetch("/api/v1/upload", {
      method: "POST",
      headers: formatHeaders(),
      body: formData,
    });
  } catch (error) {
    if (error instanceof TypeError) {
      useConnectionStore.getState().setDisconnected();
    }
    throw error;
  }
  if (!res.ok) throw new Error(`Upload failed: ${res.status}`);
  return res.json();
}

export function getDownloadUrl(jobId: string, filename: string): string {
  return `/api/v1/download/${jobId}/${filename}`;
}

// ── Persistent File Management ──────────────────────────────────

export interface UserFile {
  id: string;
  originalName: string;
  mimeType: string;
  size: number;
  width: number | null;
  height: number | null;
  version: number;
  toolChain: string[];
  createdAt: string;
}

export interface UserFileDetail extends UserFile {
  versions: Array<{
    id: string;
    version: number;
    size: number;
    toolChain: string[];
    createdAt: string;
  }>;
}

export async function apiListFiles(params?: {
  search?: string;
  limit?: number;
  offset?: number;
}): Promise<{ files: UserFile[]; total: number }> {
  const searchParams = new URLSearchParams();
  if (params?.search) searchParams.set("search", params.search);
  if (params?.limit) searchParams.set("limit", String(params.limit));
  if (params?.offset) searchParams.set("offset", String(params.offset));
  const qs = searchParams.toString();
  return apiGet(`/v1/files${qs ? `?${qs}` : ""}`);
}

export async function apiGetFileDetails(id: string): Promise<UserFileDetail> {
  const res = await apiGet<{ file: UserFile; versions: UserFileDetail["versions"] }>(
    `/v1/files/${id}`,
  );
  return { ...res.file, versions: res.versions };
}

export function apiUploadUserFiles(
  files: File[],
  onProgress?: (percent: number) => void,
): Promise<{ files: Array<{ id: string; originalName: string; size: number; version: number }> }> {
  return new Promise((resolve, reject) => {
    const formData = new FormData();
    for (const f of files) formData.append("files", f);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/v1/files/upload");
    xhr.timeout = 120_000;

    const headers = formatHeaders();
    headers.forEach((value, key) => {
      if (key.toLowerCase() !== "content-type") {
        xhr.setRequestHeader(key, value);
      }
    });

    if (onProgress) {
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) {
          onProgress(Math.round((e.loaded / e.total) * 100));
        }
      };
    }

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          resolve(JSON.parse(xhr.responseText));
        } catch {
          reject(new Error("Invalid server response"));
        }
      } else {
        reject(new Error(`Upload failed: ${xhr.status}`));
      }
    };

    xhr.onerror = () => {
      useConnectionStore.getState().setDisconnected();
      reject(new TypeError("Network error"));
    };

    xhr.ontimeout = () => {
      reject(new Error("Upload timed out"));
    };

    xhr.send(formData);
  });
}

export async function apiDeleteUserFiles(ids: string[]): Promise<{ deleted: number }> {
  let res: Response;
  try {
    res = await fetch("/api/v1/files", {
      method: "DELETE",
      headers: formatHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ ids }),
    });
  } catch (error) {
    if (error instanceof TypeError) {
      useConnectionStore.getState().setDisconnected();
    }
    throw error;
  }
  if (!res.ok) throw new Error(`Delete failed: ${res.status}`);
  return res.json();
}

export function getFileThumbnailUrl(id: string): string {
  return `/api/v1/files/${id}/thumbnail`;
}

export function getFileDownloadUrl(id: string): string {
  return `/api/v1/files/${id}/download`;
}

export function getFilePreviewUrl(id: string): string {
  return `/api/v1/files/${id}/preview`;
}

export async function apiDownloadBlob(jobId: string, filename: string): Promise<Blob> {
  let res: Response;
  try {
    res = await fetch(getDownloadUrl(jobId, filename), {
      headers: formatHeaders(),
    });
  } catch (error) {
    if (error instanceof TypeError) {
      useConnectionStore.getState().setDisconnected();
    }
    throw error;
  }
  if (!res.ok) throw new Error(`Download failed: ${res.status}`);
  return res.blob();
}
