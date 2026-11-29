import { useState, useCallback, useMemo } from "react";
import { Download, RotateCcw, ScanLine, Sparkles, FileText, CreditCard, Receipt, SlidersHorizontal } from "lucide-react";
import { useFileStore } from "@/stores/file-store";
import {
  type PerspectiveCorners,
  type PerspectiveFilter,
  type PerspectivePreset,
  calculateOutputDimensions,
  warpPerspectiveCanvas,
} from "@/lib/perspective-warp";

export interface PerspectiveCropSettingsProps {
  perspectiveProps?: {
    corners: PerspectiveCorners;
    onCornersChange: (corners: PerspectiveCorners) => void;
    filter: PerspectiveFilter;
    onFilterChange: (filter: PerspectiveFilter) => void;
    preset: PerspectivePreset;
    onPresetChange: (preset: PerspectivePreset) => void;
    imgDimensions: { width: number; height: number } | null;
  };
}

const DEFAULT_CORNERS: PerspectiveCorners = {
  tl: { x: 8, y: 8 },
  tr: { x: 92, y: 8 },
  br: { x: 92, y: 92 },
  bl: { x: 8, y: 92 },
};

export function PerspectiveCropSettings({ perspectiveProps }: PerspectiveCropSettingsProps) {
  const { files, selectedIndex, entries, setProcessedUrl, setSizes, updateEntry } = useFileStore();
  const currentEntry = entries[selectedIndex];

  // Local state fallback if perspectiveProps not provided by parent harness
  const [localCorners, setLocalCorners] = useState<PerspectiveCorners>(DEFAULT_CORNERS);
  const [localFilter, setLocalFilter] = useState<PerspectiveFilter>("magic");
  const [localPreset, setLocalPreset] = useState<PerspectivePreset>("free");
  const [isProcessing, setIsProcessing] = useState(false);
  const [processError, setProcessError] = useState<string | null>(null);

  const corners = perspectiveProps?.corners ?? localCorners;
  const onCornersChange = perspectiveProps?.onCornersChange ?? setLocalCorners;
  const filter = perspectiveProps?.filter ?? localFilter;
  const onFilterChange = perspectiveProps?.onFilterChange ?? setLocalFilter;
  const preset = perspectiveProps?.preset ?? localPreset;
  const onPresetChange = perspectiveProps?.onPresetChange ?? setLocalPreset;

  const naturalWidth = currentEntry?.originalWidth || perspectiveProps?.imgDimensions?.width || 1200;
  const naturalHeight = currentEntry?.originalHeight || perspectiveProps?.imgDimensions?.height || 1600;

  // Real-time calculated output dimensions
  const expectedDimensions = useMemo(() => {
    return calculateOutputDimensions(corners, naturalWidth, naturalHeight, preset);
  }, [corners, naturalWidth, naturalHeight, preset]);

  // Reset corners to 8% margin
  const handleResetCorners = useCallback(() => {
    onCornersChange(DEFAULT_CORNERS);
  }, [onCornersChange]);

  // Apply preset ratio and automatically align corner pins in center
  const handleSelectPreset = useCallback(
    (targetPreset: PerspectivePreset) => {
      onPresetChange(targetPreset);
      if (targetPreset === "free") return;

      const imgAspect = naturalWidth / Math.max(1, naturalHeight);
      let targetRatio = 1; // W / H

      if (targetPreset === "a4") {
        targetRatio = naturalWidth >= naturalHeight ? 1.4142 : 1 / 1.4142;
      } else if (targetPreset === "idcard") {
        targetRatio = 1.5857; // ISO/IEC 7810 ID-1 standard (85.60mm x 53.98mm)
      } else if (targetPreset === "receipt") {
        targetRatio = 1 / 2.5; // Narrow tall receipt
      }

      // (boxW / boxH) * imgAspect = targetRatio => boxW / boxH = targetRatio / imgAspect
      const relativeRatio = targetRatio / imgAspect;
      let boxW = 80;
      let boxH = 80;

      if (relativeRatio >= 1) {
        boxW = 84;
        boxH = Math.max(15, Math.min(84, Math.round(boxW / relativeRatio)));
      } else {
        boxH = 84;
        boxW = Math.max(15, Math.min(84, Math.round(boxH * relativeRatio)));
      }

      const left = Math.round((100 - boxW) / 2);
      const top = Math.round((100 - boxH) / 2);
      const right = left + boxW;
      const bottom = top + boxH;

      onCornersChange({
        tl: { x: left, y: top },
        tr: { x: right, y: top },
        br: { x: right, y: bottom },
        bl: { x: left, y: bottom },
      });
    },
    [naturalWidth, naturalHeight, onPresetChange, onCornersChange],
  );

  // Execute on-device perspective warp and scan filter
  const handleExecuteWarp = async () => {
    if (!currentEntry) return;

    setIsProcessing(true);
    setProcessError(null);
    const startTime = performance.now();

    try {
      // 1. Create source image in memory
      const img = new Image();
      img.crossOrigin = "anonymous";

      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("원본 이미지를 메모리에 로드하지 못했습니다."));
        img.src = currentEntry.blobUrl;
      });

      const actualW = img.naturalWidth || naturalWidth;
      const actualH = img.naturalHeight || naturalHeight;

      // 2. Perform warp transformation
      const outputCanvas = warpPerspectiveCanvas(img, actualW, actualH, corners, {
        filter,
        preset,
      });

      // 3. Export to Blob
      const blob = await new Promise<Blob>((resolve, reject) => {
        outputCanvas.toBlob(
          (b) => {
            if (b) resolve(b);
            else reject(new Error("캔버스 픽셀 데이터 변환에 실패했습니다."));
          },
          "image/png",
          0.95,
        );
      });

      const elapsed = Math.round(performance.now() - startTime);
      const downloadUrl = URL.createObjectURL(blob);
      const outputFilename = `snapcut_scan_${currentEntry.file.name.replace(/\.[^/.]+$/, "")}.png`;

      // 4. Update file store state
      setProcessedUrl(downloadUrl, downloadUrl, outputFilename);
      setSizes(currentEntry.file.size, blob.size);
      updateEntry(selectedIndex, {
        status: "completed",
        engine: "browser",
        duration: `${elapsed}ms`,
        processedFilename: outputFilename,
      });
    } catch (err: unknown) {
      console.error("[Perspective Crop Error]", err);
      setProcessError(err instanceof Error ? err.message : "원근 왜곡 보정 처리 중 오류가 발생했습니다.");
    } finally {
      setIsProcessing(false);
    }
  };

  const hasFile = !!currentEntry;

  return (
    <form
      data-perspective-form
      onSubmit={(e) => {
        e.preventDefault();
        if (hasFile && !isProcessing) handleExecuteWarp();
      }}
      className="space-y-5 select-none"
    >
      {/* 1. Header & Live Indicator */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <ScanLine className="w-4 h-4 text-[#FF4200]" />
          <h3 className="text-sm font-bold text-slate-900">원근 왜곡 보정 설정</h3>
        </div>
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
          브라우저 직접 처리
        </span>
      </div>

      {/* 2. Ratio Presets */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500" />
            문서 규격 비율 (Presets)
          </label>
          <button
            type="button"
            onClick={handleResetCorners}
            className="text-[11px] text-slate-500 hover:text-slate-900 flex items-center gap-1 transition-colors"
            title="모서리 핀 위치를 기본 여백으로 초기화"
          >
            <RotateCcw className="w-3 h-3" />
            위치 초기화
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => handleSelectPreset("free")}
            className={`flex items-center gap-2 p-2.5 rounded-lg border text-left text-xs transition-all ${
              preset === "free"
                ? "border-[#FF4200] bg-orange-50/50 text-slate-900 font-semibold shadow-sm ring-1 ring-[#FF4200]"
                : "border-slate-200 hover:border-slate-300 bg-white text-slate-600"
            }`}
          >
            <ScanLine className={`w-4 h-4 ${preset === "free" ? "text-[#FF4200]" : "text-slate-400"}`} />
            <div>
              <div className="font-medium">자유 비율 (Free)</div>
              <div className="text-[10px] text-slate-600">핀 윤곽 자동 계산</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleSelectPreset("a4")}
            className={`flex items-center gap-2 p-2.5 rounded-lg border text-left text-xs transition-all ${
              preset === "a4"
                ? "border-[#FF4200] bg-orange-50/50 text-slate-900 font-semibold shadow-sm ring-1 ring-[#FF4200]"
                : "border-slate-200 hover:border-slate-300 bg-white text-slate-600"
            }`}
          >
            <FileText className={`w-4 h-4 ${preset === "a4" ? "text-[#FF4200]" : "text-slate-400"}`} />
            <div>
              <div className="font-medium">A4 / 서류</div>
              <div className="text-[10px] text-slate-600">1:1.414 국제 규격</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleSelectPreset("idcard")}
            className={`flex items-center gap-2 p-2.5 rounded-lg border text-left text-xs transition-all ${
              preset === "idcard"
                ? "border-[#FF4200] bg-orange-50/50 text-slate-900 font-semibold shadow-sm ring-1 ring-[#FF4200]"
                : "border-slate-200 hover:border-slate-300 bg-white text-slate-600"
            }`}
          >
            <CreditCard className={`w-4 h-4 ${preset === "idcard" ? "text-[#FF4200]" : "text-slate-400"}`} />
            <div>
              <div className="font-medium">신분증 / 카드</div>
              <div className="text-[10px] text-slate-600">85.6 : 54 mm</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleSelectPreset("receipt")}
            className={`flex items-center gap-2 p-2.5 rounded-lg border text-left text-xs transition-all ${
              preset === "receipt"
                ? "border-[#FF4200] bg-orange-50/50 text-slate-900 font-semibold shadow-sm ring-1 ring-[#FF4200]"
                : "border-slate-200 hover:border-slate-300 bg-white text-slate-600"
            }`}
          >
            <Receipt className={`w-4 h-4 ${preset === "receipt" ? "text-[#FF4200]" : "text-slate-400"}`} />
            <div>
              <div className="font-medium">영수증 (긴 세로)</div>
              <div className="text-[10px] text-slate-600">1:2.5 세로 규격</div>
            </div>
          </button>
        </div>
      </div>

      {/* 3. Scan Enhancement Filters */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#FF4200]" />
          스캔 보정 필터 (Scan Filter)
        </label>

        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => onFilterChange("magic")}
            className={`p-2.5 rounded-lg border text-center text-xs transition-all ${
              filter === "magic"
                ? "border-[#FF4200] bg-orange-50/50 text-slate-900 font-bold shadow-sm ring-1 ring-[#FF4200]"
                : "border-slate-200 hover:border-slate-300 bg-white text-slate-600"
            }`}
          >
            <div className="text-[#FF4200] font-bold text-xs mb-0.5">✨ 매직 스캔</div>
            <div className="text-[10px] text-slate-600">그림자 제거 & 미백</div>
          </button>

          <button
            type="button"
            onClick={() => onFilterChange("original")}
            className={`p-2.5 rounded-lg border text-center text-xs transition-all ${
              filter === "original"
                ? "border-[#FF4200] bg-orange-50/50 text-slate-900 font-bold shadow-sm ring-1 ring-[#FF4200]"
                : "border-slate-200 hover:border-slate-300 bg-white text-slate-600"
            }`}
          >
            <div className="font-bold text-xs mb-0.5">원본 컬러</div>
            <div className="text-[10px] text-slate-600">실사 색감 보존</div>
          </button>

          <button
            type="button"
            onClick={() => onFilterChange("bw")}
            className={`p-2.5 rounded-lg border text-center text-xs transition-all ${
              filter === "bw"
                ? "border-[#FF4200] bg-orange-50/50 text-slate-900 font-bold shadow-sm ring-1 ring-[#FF4200]"
                : "border-slate-200 hover:border-slate-300 bg-white text-slate-600"
            }`}
          >
            <div className="font-bold text-xs mb-0.5">흑백 복사본</div>
            <div className="text-[10px] text-slate-600">제록스 팩스 스타일</div>
          </button>
        </div>
      </div>

      {/* 4. Telemetry Bento Spec Card */}
      <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs space-y-1.5">
        <div className="flex items-center justify-between text-slate-600">
          <span>예상 출력 해상도:</span>
          <span className="font-mono font-bold text-slate-900">
            {expectedDimensions.width} × {expectedDimensions.height} px
          </span>
        </div>
        <div className="flex items-center justify-between text-slate-600">
          <span>원근 보정 알고리즘:</span>
          <span className="font-mono text-slate-700">3×3 Homography Bilinear</span>
        </div>
        <div className="flex items-center justify-between text-slate-600">
          <span>실행 환경:</span>
          <span className="text-emerald-700 font-medium">브라우저 내부 처리</span>
        </div>
      </div>

      {/* Error alert if any */}
      {processError && (
        <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
          {processError}
        </div>
      )}

      {/* 5. Primary Process CTA */}
      <button
        type="submit"
        disabled={!hasFile || isProcessing}
        className="w-full py-3.5 px-4 rounded-xl bg-[#FF4200] hover:bg-[#E03A00] disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed"
      >
        {isProcessing ? (
          <>
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            <span>원근 왜곡 평탄화 처리 중...</span>
          </>
        ) : (
          <>
            <ScanLine className="w-4 h-4" />
            <span>영수증·서류 평탄화 실행 ➔</span>
          </>
        )}
      </button>
    </form>
  );
}

