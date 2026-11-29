import type React from "react";
import { useEffect, useState } from "react";
import { PDFDocument } from "pdf-lib";
import { useTranslation } from "@/contexts/i18n-context";
import { format } from "@/lib/format";
import {
  addSignature,
  deleteSignature,
  listSignatures,
  type SavedSignature,
} from "@/lib/signature-store";
import { safeRandomUUID } from "@/lib/uuid";
import { useFileStore } from "@/stores/file-store";
import type { SignCanvasRef } from "./sign-canvas";
import { SignaturePad } from "./signature-pad";

export interface SignProps {
  canvasRef: React.RefObject<SignCanvasRef | null>;
  hasSelection: boolean;
  placementCount: number;
}

export function SignPdfSettings({ signProps }: { signProps?: SignProps }) {
  const { t } = useTranslation();
  const sp = t.toolSettings["sign-pdf"];
  const { currentEntry } = useFileStore();
  const [sigs, setSigs] = useState<SavedSignature[]>(() => listSignatures());
  const [padOpen, setPadOpen] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  // Clean up blob URL on unmount or when URL changes to prevent memory leaks
  useEffect(() => {
    return () => {
      if (downloadUrl) {
        URL.revokeObjectURL(downloadUrl);
      }
    };
  }, [downloadUrl]);

  const refresh = () => setSigs(listSignatures());

  const handleSavePad = (dataUrl: string, remember: boolean) => {
    const sig: SavedSignature = remember
      ? addSignature(dataUrl)
      : { id: safeRandomUUID(), dataUrl, createdAt: Date.now() };
    if (remember) refresh();
    signProps?.canvasRef.current?.addSignature(sig);
    setPadOpen(false);
  };

  const handleApply = async () => {
    const canvas = signProps?.canvasRef.current;
    const file = currentEntry?.file;
    if (!canvas || !file) return;
    if (!canvas.hasPlacements()) {
      setError(sp.addFirst);
      return;
    }
    setError(null);
    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
      setDownloadUrl(null);
    }
    setProgress(10);
    setProcessing(true);

    try {
      // 1. Export signature images and normalized placement coordinates from canvas
      const { pngs, placements } = await canvas.exportPlacements();
      setProgress(25);

      // 2. Load the original PDF into pdf-lib
      const fileBuffer = await file.arrayBuffer();
      setProgress(40);
      const pdfDoc = await PDFDocument.load(fileBuffer);
      const pageCount = pdfDoc.getPageCount();
      setProgress(55);

      // 3. Embed signature PNG images into the PDF document
      const embeddedImages = await Promise.all(
        pngs.map(async (blob) => {
          const buffer = await blob.arrayBuffer();
          return pdfDoc.embedPng(buffer);
        })
      );
      setProgress(75);

      // 4. Draw each signature onto its target page (coordinate origin translation: top-left -> bottom-left)
      for (const p of placements) {
        if (p.page < 0 || p.page >= pageCount) continue;
        const targetPage = pdfDoc.getPage(p.page);
        const { width, height } = targetPage.getSize();
        const img = embeddedImages[p.sig];
        if (!img) continue;

        const drawW = p.w * width;
        const drawH = p.h * height;
        const drawX = p.x * width;
        // In pdf-lib, y=0 is at the bottom of the page, whereas canvas y=0 is at the top
        const drawY = height - (p.y * height) - drawH;

        targetPage.drawImage(img, {
          x: drawX,
          y: drawY,
          width: drawW,
          height: drawH,
        });
      }
      setProgress(90);

      // 5. Save the signed PDF document and create a local Blob URL
      const signedBytes = await pdfDoc.save();
      const signedBlob = new Blob([signedBytes as unknown as BlobPart], { type: "application/pdf" });
      const url = URL.createObjectURL(signedBlob);
      setDownloadUrl(url);
      setProgress(100);

      // 6. Automatically trigger download for a seamless on-device UX
      const baseName = file.name.replace(/\.pdf$/i, "") || "document";
      const a = document.createElement("a");
      a.href = url;
      a.download = `${baseName}_signed.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch (err: unknown) {
      console.error("Failed to sign PDF:", err);
      setError(
        err instanceof Error ? err.message : "Failed to sign PDF. Please try again."
      );
    } finally {
      setProcessing(false);
    }
  };


  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {sp.yourSignatures}
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {sigs.map((s) => (
            <div key={s.id} className="group relative">
              <button
                type="button"
                onClick={() => signProps?.canvasRef.current?.addSignature(s)}
                className="h-9 min-w-[60px] rounded border border-border bg-background p-1"
              >
                <img
                  src={s.dataUrl}
                  alt="saved signature"
                  className="h-full w-full object-contain"
                />
              </button>
              <button
                type="button"
                aria-label="delete signature"
                onClick={() => {
                  deleteSignature(s.id);
                  refresh();
                }}
                className="absolute -end-1 -top-1 hidden h-4 w-4 rounded-full bg-destructive text-[10px] text-white group-hover:block"
              >
                ✕
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => setPadOpen(true)}
            className="h-9 min-w-[60px] rounded border border-dashed border-border text-xs text-muted-foreground"
          >
            + {sp.newSignature}
          </button>
        </div>
        <p className="mt-1 text-[11px] text-muted-foreground">{sp.clickToPlace}</p>
      </div>

      <div className="border-t border-border" />

      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {sp.selectedSignature}
        </p>
        <button
          type="button"
          disabled={!signProps?.hasSelection}
          onClick={() => signProps?.canvasRef.current?.deleteSelected()}
          className="mt-2 rounded border border-border px-2 py-1 text-xs text-destructive disabled:opacity-40"
        >
          ✕ {t.common.delete}
        </button>
        <p className="mt-1 text-[11px] text-muted-foreground">{sp.dragToAdjust}</p>
      </div>

      <p className="text-[11px] text-muted-foreground">{sp.disclaimer}</p>

      {error && <p className="text-sm text-destructive">{error}</p>}

      {downloadUrl ? (
        <a
          href={downloadUrl}
          download={`${currentEntry?.file?.name.replace(/\.pdf$/i, "") || "document"}_signed.pdf`}
          className="block w-full rounded-lg bg-primary py-2.5 text-center font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
        >
          {sp.downloadSigned}
        </a>
      ) : (
        <button
          type="button"
          disabled={processing || (signProps?.placementCount ?? 0) === 0}
          onClick={handleApply}
          className="w-full rounded-lg bg-primary py-2.5 font-semibold text-primary-foreground disabled:opacity-50"
        >
          {processing
            ? progress > 0
              ? format(sp.signingPercent, { percent: Math.round(progress) })
              : sp.signing
            : t.toolPage.applyAndDownload}
        </button>
      )}

      {padOpen && <SignaturePad onSave={handleSavePad} onCancel={() => setPadOpen(false)} />}
    </div>
  );
}
