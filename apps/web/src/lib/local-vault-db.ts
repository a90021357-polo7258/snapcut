// apps/web/src/lib/local-vault-db.ts
import JSZip from "jszip";
import type { UserFile, UserFileDetail } from "@/lib/api";

export interface VaultFileRecord {
  id: string;
  originalName: string;
  mimeType: string;
  size: number;
  createdAt: string;
  updatedAt: string;
  blob: Blob;
  thumbnailUrl?: string;
  metadata?: {
    width?: number;
    height?: number;
    duration?: number;
    pages?: number;
  };
}

const DB_NAME = "snapcut_local_vault";
const DB_VERSION = 1;
const STORE_NAME = "vault_files";

let dbInstance: IDBDatabase | null = null;
let dbPromise: Promise<IDBDatabase> | null = null;

/**
 * IndexedDB 초기화 및 연결
 */
export function initVaultDB(): Promise<IDBDatabase> {
  if (dbInstance) return Promise.resolve(dbInstance);
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !("indexedDB" in window)) {
      return reject(new Error("IndexedDB is not supported in this browser"));
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (e) => {
      const db = (e.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: "id" });
        store.createIndex("createdAt", "createdAt", { unique: false });
        store.createIndex("mimeType", "mimeType", { unique: false });
        store.createIndex("originalName", "originalName", { unique: false });
      }
    };

    request.onsuccess = (e) => {
      dbInstance = (e.target as IDBOpenDBRequest).result;
      // 자동 영구 저장소 권한 요청 (캐시 정리 방어)
      requestPersistentStorage().catch(() => {});
      resolve(dbInstance);
    };

    request.onerror = (e) => {
      dbPromise = null;
      reject((e.target as IDBOpenDBRequest).error);
    };
  });

  return dbPromise;
}

/**
 * 이미지 썸네일 Data URL 자동 생성 (최대 160px)
 */
async function generateThumbnail(file: File): Promise<{ thumbUrl?: string; width?: number; height?: number }> {
  if (!file.type.startsWith("image/")) {
    return {};
  }

  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(url);
      const width = img.naturalWidth || img.width;
      const height = img.naturalHeight || img.height;

      const maxDim = 160;
      let targetW = width;
      let targetH = height;

      if (width > maxDim || height > maxDim) {
        if (width > height) {
          targetW = maxDim;
          targetH = Math.round((height * maxDim) / width);
        } else {
          targetH = maxDim;
          targetW = Math.round((width * maxDim) / height);
        }
      }

      const canvas = document.createElement("canvas");
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        return resolve({ width, height });
      }

      ctx.drawImage(img, 0, 0, targetW, targetH);
      const thumbUrl = canvas.toDataURL("image/webp", 0.75);
      resolve({ thumbUrl, width, height });
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve({});
    };

    img.src = url;
  });
}

/**
 * 파일 다중 저장 (온디바이스 로컬 볼트)
 */
export async function saveVaultFiles(files: File[]): Promise<VaultFileRecord[]> {
  const db = await initVaultDB();
  const savedRecords: VaultFileRecord[] = [];

  for (const file of files) {
    const id = typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `vault-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    const now = new Date().toISOString();

    const { thumbUrl, width, height } = await generateThumbnail(file);

    const record: VaultFileRecord = {
      id,
      originalName: file.name,
      mimeType: file.type || "application/octet-stream",
      size: file.size,
      createdAt: now,
      updatedAt: now,
      blob: file,
      thumbnailUrl: thumbUrl,
      metadata: {
        width,
        height,
      },
    };

    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(record);

      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });

    savedRecords.push(record);
  }

  return savedRecords;
}

/**
 * 파일 목록 쿼리 (검색, MIME 필터, 최신순 정렬)
 */
export async function getVaultFiles(params?: {
  search?: string;
  mimePrefix?: string;
  limit?: number;
  offset?: number;
}): Promise<{ files: UserFile[]; total: number }> {
  const db = await initVaultDB();

  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const req = store.getAll();

    req.onsuccess = () => {
      let records: VaultFileRecord[] = req.result || [];

      // 최신순 정렬
      records.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

      // 검색어 필터
      if (params?.search) {
        const query = params.search.toLowerCase();
        records = records.filter((r) => r.originalName.toLowerCase().includes(query));
      }

      // MIME 타입 필터
      if (params?.mimePrefix) {
        records = records.filter((r) => r.mimeType.startsWith(params.mimePrefix!));
      }

      const total = records.length;
      const offset = params?.offset || 0;
      const limit = params?.limit || 200;
      const paginated = records.slice(offset, offset + limit);

      // UserFile 형태로 변환
      const userFiles: UserFile[] = paginated.map((r) => ({
        id: r.id,
        originalName: r.originalName,
        mimeType: r.mimeType,
        size: r.size,
        width: r.metadata?.width ?? null,
        height: r.metadata?.height ?? null,
        version: 1,
        toolChain: [],
        createdAt: r.createdAt,
      }));

      resolve({ files: userFiles, total });
    };

    req.onerror = () => reject(req.error);
  });
}

/**
 * 단일 파일 상세 조회
 */
export async function getVaultFile(id: string): Promise<VaultFileRecord | null> {
  const db = await initVaultDB();

  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const req = store.get(id);

    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
}

/**
 * UserFileDetail 형식의 상세 정보 반환
 */
export async function getVaultFileDetail(id: string): Promise<UserFileDetail | null> {
  const record = await getVaultFile(id);
  if (!record) return null;

  return {
    id: record.id,
    originalName: record.originalName,
    mimeType: record.mimeType,
    size: record.size,
    width: record.metadata?.width ?? null,
    height: record.metadata?.height ?? null,
    version: 1,
    toolChain: [],
    createdAt: record.createdAt,
    versions: [
      {
        id: record.id,
        version: 1,
        size: record.size,
        toolChain: [],
        createdAt: record.createdAt,
      },
    ],
  };
}

/**
 * 선택 파일 다중 삭제
 */
export async function deleteVaultFiles(ids: string[]): Promise<void> {
  const db = await initVaultDB();

  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);

    for (const id of ids) {
      store.delete(id);
    }

    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

/**
 * 전체 보관함 비우기
 */
export async function clearVault(): Promise<void> {
  const db = await initVaultDB();

  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    const req = store.clear();

    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

/**
 * 선택 파일 또는 전체 파일을 ZIP 압축 파일로 내보내기 (일괄 백업)
 */
export async function exportVaultZip(ids?: string[]): Promise<Blob> {
  const db = await initVaultDB();
  const zip = new JSZip();

  const records: VaultFileRecord[] = await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });

  const targets = ids && ids.length > 0 
    ? records.filter((r) => ids.includes(r.id))
    : records;

  for (const record of targets) {
    zip.file(record.originalName, record.blob);
  }

  return zip.generateAsync({ type: "blob" });
}

/**
 * 브라우저 로컬 저장소 용량 및 가용 디스크 용량 조회
 */
export async function getVaultStorageEstimate(): Promise<{
  usedBytes: number;
  quotaBytes: number;
  percentage: number;
}> {
  if (typeof navigator !== "undefined" && navigator.storage && navigator.storage.estimate) {
    try {
      const estimate = await navigator.storage.estimate();
      const usedBytes = estimate.usage || 0;
      const quotaBytes = estimate.quota || 0;
      const percentage = quotaBytes > 0 ? Math.min(100, Math.round((usedBytes / quotaBytes) * 100)) : 0;
      return { usedBytes, quotaBytes, percentage };
    } catch {
      // fallback
    }
  }

  return { usedBytes: 0, quotaBytes: 0, percentage: 0 };
}

/**
 * 브라우저 영구 저장소 권한 요청 (캐시 정리 시 데이터 유실 방어)
 */
export async function requestPersistentStorage(): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.storage && navigator.storage.persist) {
    try {
      return await navigator.storage.persist();
    } catch {
      return false;
    }
  }
  return false;
}
