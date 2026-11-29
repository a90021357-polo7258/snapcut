import { useState } from "react";
import { PDFDocument } from "pdf-lib";
import { ProgressCard } from "@/components/common/progress-card";
import { useTranslation } from "@/contexts/i18n-context";
import { useToolProcessor } from "@/hooks/use-tool-processor";
import { format } from "@/lib/format";
import { useFileStore } from "@/stores/file-store";

export function MergePdfSettings() {
  const { t } = useTranslation();
  const s = t.toolSettings["merge-pdf"];
  const { files, updateEntry, selectedIndex } = useFileStore();
  const {
    processFiles,
    processing: serverProcessing,
    error: serverError,
    progress: serverProgress,
  } = useToolProcessor("merge-pdf");

  const [localProcessing, setLocalProcessing] = useState(false);
  const [localProgress, setLocalProgress] = useState({ percent: 0, stage: "" });
  const [localError, setLocalError] = useState<string | null>(null);

  const hasEnough = files.length >= 2;
  const isProcessing = localProcessing || serverProcessing;
  const displayError = localError || serverError;

  const handleProcess = async () => {
    if (!hasEnough || isProcessing) return;
    setLocalError(null);
    setLocalProcessing(true);
    const startTime = performance.now();

    try {
      setLocalProgress({ percent: 15, stage: "문서 파싱 중..." });
      const mergedPdf = await PDFDocument.create();

      const totalFiles = files.length;
      for (let i = 0; i < totalFiles; i++) {
        const file = files[i];
        const percent = 15 + Math.round(((i + 1) / totalFiles) * 65);
        setLocalProgress({
          percent,
          stage: `문서 결합 중 (${i + 1}/${totalFiles})`,
        });

        const fileBuffer = await file.arrayBuffer();
        const pdf = await PDFDocument.load(fileBuffer, { ignoreEncryption: true });
        const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
        for (const page of copiedPages) {
          mergedPdf.addPage(page);
        }
      }

      setLocalProgress({ percent: 90, stage: "고화질 PDF 파일 생성 중..." });
      const mergedBytes = await mergedPdf.save();
      const mergedBlob = new Blob([mergedBytes as unknown as BlobPart], { type: "application/pdf" });
      const downloadUrl = URL.createObjectURL(mergedBlob);

      const elapsedSec = ((performance.now() - startTime) / 1000).toFixed(2);
      const totalOriginalSize = files.reduce((acc, f) => acc + f.size, 0);

      const targetIndex = selectedIndex >= 0 ? selectedIndex : 0;
      updateEntry(targetIndex, {
        processedUrl: downloadUrl,
        processedFilename: "merged.pdf",
        status: "completed",
        originalSize: totalOriginalSize,
        processedSize: mergedBlob.size,
        engine: "pdf-lib (on-device)",
        duration: `${elapsedSec}s`,
      });

      setLocalProgress({ percent: 100, stage: "병합 완료!" });
    } catch (err: unknown) {
      console.warn("Local PDF merge failed, falling back to server...", err);
      // Fallback to server if on-device fails
      processFiles(files, {});
    } finally {
      setLocalProcessing(false);
    }
  };

  const activeProgress = localProcessing
    ? {
        phase: "processing" as const,
        percent: localProgress.percent,
        stage: localProgress.stage,
        elapsed: 0,
      }
    : serverProgress;

  return (
    <div className="space-y-4">
      {files.length > 0 && (
        <p className="text-xs text-muted-foreground">
          {hasEnough ? format(s.orderHint, { count: files.length }) : s.needTwo}
        </p>
      )}

      {displayError && <p className="text-xs text-red-500">{displayError}</p>}

      {isProcessing ? (
        <ProgressCard
          active={isProcessing}
          phase={activeProgress.phase === "idle" ? "processing" : activeProgress.phase}
          label={localProcessing ? "브라우저 PDF 병합 중" : s.progressLabel}
          stage={activeProgress.stage}
          percent={activeProgress.percent}
          elapsed={activeProgress.elapsed}
        />
      ) : (
        <button
          type="button"
          data-testid="merge-pdf-submit"
          onClick={handleProcess}
          disabled={!hasEnough || isProcessing}
          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#FF5500] via-[#FF4200] to-[#E03A00] text-white font-bold text-sm shadow-md shadow-[#FF4200]/20 disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-95 transition-all cursor-pointer"
        >
          {s.submit}
        </button>
      )}
    </div>
  );
}
