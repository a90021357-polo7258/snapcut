export type DownloadTriggerResult = "ok" | "expired" | "error";

export async function triggerDownload(url: string, filename: string): Promise<DownloadTriggerResult> {
  if (!url || typeof url !== "string") {
    console.error("[triggerDownload] Invalid URL provided:", url);
    return "error";
  }

  // 1. Sanitize filename: Strip path chars, guarantee valid extension
  let safeName = filename?.trim() || "snapotter_processed.png";

  // If safeName contains slashes or path characters, strip to base name
  if (safeName.includes("/") || safeName.includes("\\")) {
    safeName = safeName.split(/[/\\]/).pop() || "snapotter_processed.png";
  }

  // If filename is a raw UUID (with or without extension), give it a human-friendly name
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(\.[a-z0-9]+)?$/i;
  if (uuidRegex.test(safeName)) {
    safeName = `snapotter_nobg_${Date.now()}.png`;
  }

  if (!safeName.includes(".")) {
    safeName = `${safeName}.png`;
  }

  try {
    // 2. For server URLs or relative paths, fetch the blob first
    let blobUrl = url;
    let needRevoke = false;

    if (!url.startsWith("blob:") && !url.startsWith("data:")) {
      try {
        const response = await fetch(url);
        if (response.status === 404 || response.status === 410) {
          return "expired";
        }
        if (response.ok) {
          const blob = await response.blob();
          blobUrl = URL.createObjectURL(blob);
          needRevoke = true;
        }
      } catch (fetchErr) {
        console.warn("[triggerDownload] Blob fetch failed, falling back to direct URL:", fetchErr);
      }
    }

    const a = document.createElement("a");
    a.style.display = "none";
    a.href = blobUrl;
    a.download = safeName;
    a.setAttribute("download", safeName);
    a.rel = "noopener";
    a.onclick = (e) => {
      e.stopPropagation();
    };

    document.body.appendChild(a);
    a.click();

    setTimeout(() => {
      if (document.body.contains(a)) {
        document.body.removeChild(a);
      }
      if (needRevoke) {
        URL.revokeObjectURL(blobUrl);
      }
    }, 10000);
    return "ok";
  } catch (err) {
    console.error("[triggerDownload] Fatal download error:", err);
    return "error";
  }
}

export function formatFileSize(bytes: number): string {
  if (!bytes || bytes < 0) return "0 KB";
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(0)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
