/**
 * SNAP CUT Instant Download Handler (P0-7: 3초 강제 광고 대기 모달 제거)
 * ---------------------------------------------------------------------------
 * 구글 애드센스 정책 준수:
 * - 다운로드를 가로막는 광고/스폰서 대기 모달을 노출하지 않고 즉시(0ms) 다운로드 실행.
 * - 기존 호출처(review-panel, top-nav, automate-page, tool-page)의 props 인터페이스를 100% 보존.
 * ---------------------------------------------------------------------------
 */

import { useEffect, useRef } from "react";
import { triggerDownload } from "@/lib/download";

export interface AdLoadingModalProps {
  open: boolean;
  minDurationMs?: number;
  downloadUrl: string | null;
  downloadName: string;
  toolId?: string;
  category?: string;
  onDismiss: () => void;
  onDownloadComplete?: () => void;
  onDownloadExpired?: () => void;
  onProClick?: () => void;
}

export function AdLoadingModal({
  open,
  downloadUrl,
  downloadName,
  onDismiss,
  onDownloadComplete,
  onDownloadExpired,
}: AdLoadingModalProps) {
  const downloadedRef = useRef(false);

  useEffect(() => {
    if (!open) {
      downloadedRef.current = false;
      return;
    }

    if (!downloadedRef.current && downloadUrl) {
      downloadedRef.current = true;
      void triggerDownload(downloadUrl, downloadName).then((status) => {
        if (status === "expired") {
          onDownloadExpired?.();
        } else if (status === "ok") {
          onDownloadComplete?.();
        }
      });
    }

    onDismiss();
  }, [open, downloadUrl, downloadName, onDownloadComplete, onDownloadExpired, onDismiss]);

  return null;
}
