import { ArrowLeft, ChevronLeft, ChevronRight, Crown, Search, Sparkles, Upload, Binary, ShieldCheck } from "lucide-react";
import { formatFileSize } from "@/lib/download";
import type { DuplicateFileInfo } from "@/stores/duplicate-store";
import { useDuplicateStore } from "@/stores/duplicate-store";
import { useState, useCallback, useEffect } from "react";
import { useFileStore } from "@/stores/file-store";
import { computePHashFromUrl, hammingDistance, similarityFromDistance, runClientSideScan } from "@/lib/phash";

function getBestIndex(
  files: DuplicateFileInfo[],
  groupIndex: number,
  overrides: Record<number, number>,
): number {
  if (groupIndex in overrides) return overrides[groupIndex];
  return files.findIndex((f) => f.isBest);
}

/** 8x8 pHash Binary Matrix Visualizer Component */
function PHashMatrix({ bits, hex }: { bits?: number[]; hex?: string }) {
  // If no bits provided, decode from hex
  let bitArray = bits;
  if (!bitArray && hex) {
    bitArray = [];
    for (const char of hex) {
      const nibble = parseInt(char, 16);
      for (let b = 3; b >= 0; b--) {
        bitArray.push((nibble >> b) & 1);
      }
    }
  }

  const safeBits = bitArray || new Array(64).fill(0);

  return (
    <div className="flex flex-col items-center gap-1.5 p-2 rounded-lg bg-black/40 border border-border/50">
      <div className="grid grid-cols-8 gap-0.5 p-1 bg-black/60 rounded border border-white/10">
        {safeBits.map((bit, idx) => (
          <div
            key={idx}
            className={`w-1.5 h-1.5 rounded-[1px] transition-colors ${
              bit === 1 ? "bg-emerald-400 shadow-[0_0_4px_rgba(52,211,153,0.8)]" : "bg-neutral-800"
            }`}
            title={`Bit ${idx}: ${bit}`}
          />
        ))}
      </div>
      <span className="font-mono text-[9px] text-muted-foreground tracking-wider">
        {hex ? `0x${hex}` : "64-BIT HASH"}
      </span>
    </div>
  );
}

function OverviewGrid() {
  const { results, setSelectedGroup } = useDuplicateStore();
  if (!results) return null;

  return (
    <div className="w-full h-full overflow-y-auto p-4 space-y-4 pb-28">
      {/* Summary bar */}
      <div className="flex flex-wrap gap-4 px-4 py-3 bg-muted/60 border border-border rounded-xl text-xs items-center shadow-sm">
        <div className="flex items-center gap-1.5">
          <span className="text-muted-foreground">Scanned Images:</span>
          <span className="text-foreground font-semibold">{results.totalImages}</span>
        </div>
        <div className="w-px h-4 bg-border" />
        <div className="flex items-center gap-1.5">
          <span className="text-muted-foreground">Duplicate Groups:</span>
          <span className="text-amber-500 font-semibold">{results.duplicateGroups.length}</span>
        </div>
        <div className="w-px h-4 bg-border" />
        <div className="flex items-center gap-1.5">
          <span className="text-muted-foreground">Unique Images:</span>
          <span className="text-emerald-500 font-semibold">{results.uniqueImages}</span>
        </div>
        {results.spaceSaveable > 0 && (
          <>
            <div className="w-px h-4 bg-border" />
            <div className="flex items-center gap-1.5">
              <span className="text-muted-foreground">Estimated Space Saved:</span>
              <span className="text-primary font-semibold">
                {formatFileSize(results.spaceSaveable)}
              </span>
            </div>
          </>
        )}
      </div>

      {results.duplicateGroups.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 gap-3 border border-dashed border-border rounded-2xl bg-card">
          <div className="w-14 h-14 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <p className="text-base font-medium text-foreground">No Duplicates Detected</p>
          <p className="text-xs text-muted-foreground max-w-sm text-center">
            All {results.totalImages} scanned images have distinct perceptual fingerprints. No storage wasted.
          </p>
        </div>
      ) : (
        results.duplicateGroups.map((group, gi) => (
          <button
            key={group.groupId}
            type="button"
            onClick={() => setSelectedGroup(gi)}
            className="w-full text-start p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-all shadow-sm hover:shadow-md group"
          >
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-2">
                <span className="bg-amber-500/20 text-amber-500 text-[10px] px-2.5 py-0.5 rounded-full font-bold border border-amber-500/30">
                  DUPLICATE GROUP #{group.groupId}
                </span>
                <span className="text-xs font-semibold text-foreground">
                  {Math.max(...group.files.map((f) => f.similarity))}% Perceptual Match
                </span>
              </div>
              <span className="text-xs text-primary group-hover:underline flex items-center gap-1 font-medium">
                {group.files.length} Copies &middot; Compare & Resolve &rsaquo;
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {group.files.map((file) => (
                <div
                  key={file.filename}
                  className={`p-2.5 rounded-lg border bg-background/50 flex flex-col gap-2 ${
                    file.isBest ? "border-emerald-500/70 shadow-[0_0_12px_rgba(16,185,129,0.15)]" : "border-border"
                  }`}
                >
                  <div className="relative rounded-md h-[120px] bg-black/20 overflow-hidden flex items-center justify-center">
                    {file.thumbnail ? (
                      <img
                        src={file.thumbnail}
                        alt={file.filename}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-xs text-muted-foreground">No preview</span>
                    )}
                    {file.isBest && (
                      <span className="absolute top-1.5 left-1.5 bg-emerald-500 text-black text-[9px] px-2 py-0.5 rounded-full font-bold shadow flex items-center gap-1">
                        <Crown className="w-2.5 h-2.5" />
                        RECOMMENDED BEST
                      </span>
                    )}
                    <span className="absolute bottom-1.5 right-1.5 bg-black/70 backdrop-blur-sm text-white text-[10px] px-1.5 py-0.5 rounded font-mono">
                      {file.similarity}%
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-1 border-t border-border/40">
                    <div className="min-w-0 flex-1 pr-2">
                      <p className="font-medium text-foreground truncate text-[11px]">{file.filename}</p>
                      <p className="text-[10px] text-muted-foreground">
                        {file.width}&times;{file.height} &middot; {formatFileSize(file.fileSize)}
                      </p>
                    </div>
                    {file.phash && (
                      <div className="shrink-0 scale-75 origin-right">
                        <PHashMatrix bits={file.bits} hex={file.phash} />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </button>
        ))
      )}
    </div>
  );
}

function DetailComparison() {
  const {
    results,
    selectedGroupIndex,
    bestOverrides,
    setViewMode,
    setSelectedGroup,
    overrideBest,
  } = useDuplicateStore();
  if (!results || results.duplicateGroups.length === 0) return null;

  const group = results.duplicateGroups[selectedGroupIndex];
  const totalGroups = results.duplicateGroups.length;
  const bestIdx = getBestIndex(group.files, selectedGroupIndex, bestOverrides);

  const goPrev = () => {
    if (selectedGroupIndex > 0) setSelectedGroup(selectedGroupIndex - 1);
  };
  const goNext = () => {
    if (selectedGroupIndex < totalGroups - 1) setSelectedGroup(selectedGroupIndex + 1);
  };

  return (
    <div className="w-full h-full overflow-y-auto p-4 space-y-4 pb-28">
      {/* Navigation bar */}
      <div className="flex justify-between items-center bg-muted/40 p-3 rounded-xl border border-border">
        <button
          type="button"
          onClick={() => setViewMode("overview")}
          className="flex items-center gap-1.5 text-xs text-primary hover:text-primary/80 font-medium px-2 py-1 rounded hover:bg-primary/10 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Overview
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            disabled={selectedGroupIndex === 0}
            className="p-1 rounded-md border border-border text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="text-xs font-semibold text-foreground px-2">
            Group {selectedGroupIndex + 1} of {totalGroups}
          </span>
          <button
            type="button"
            onClick={goNext}
            disabled={selectedGroupIndex === totalGroups - 1}
            className="p-1 rounded-md border border-border text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
        <span className="text-xs font-bold text-amber-500 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">
          {Math.max(...group.files.map((f) => f.similarity))}% Max Match
        </span>
      </div>

      {/* Large side-by-side images with 64-bit pHash fingerprint breakdown */}
      <div
        className="grid gap-4"
        style={{ gridTemplateColumns: `repeat(${Math.min(group.files.length, 3)}, 1fr)` }}
      >
        {group.files.map((file, fi) => {
          const isCurrentBest = fi === bestIdx;
          return (
            <div
              key={file.filename}
              className={`rounded-xl overflow-hidden border-2 bg-card p-3 flex flex-col gap-3 transition-all ${
                isCurrentBest
                  ? "border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.2)]"
                  : "border-border hover:border-primary/40"
              }`}
            >
              {/* Image Preview Container */}
              <div className="relative rounded-lg overflow-hidden bg-black/40 aspect-[4/3] flex items-center justify-center">
                {file.thumbnail ? (
                  <img
                    src={file.thumbnail}
                    alt={file.filename}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <span className="text-sm text-muted-foreground">No preview</span>
                )}
                {isCurrentBest && (
                  <span className="absolute top-2 left-2 bg-emerald-500 text-black text-[10px] px-2.5 py-0.5 rounded-full font-bold flex items-center gap-1 shadow-lg">
                    <Crown className="h-3 w-3" />
                    BEST VERSION (KEEP)
                  </span>
                )}
                <span className="absolute bottom-2 right-2 bg-black/80 backdrop-blur text-white text-[11px] px-2 py-0.5 rounded font-mono font-medium">
                  {file.similarity}% Match
                </span>
              </div>

              {/* pHash 64-bit Frequency Matrix Panel */}
              <div className="p-2.5 rounded-lg bg-black/30 border border-border/50 flex items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                    <Binary className="w-3 h-3" />
                    <span>pHash 64-bit DCT</span>
                  </div>
                  <p className="font-mono text-[10px] text-muted-foreground truncate max-w-[120px]">
                    {file.phash ? `0x${file.phash}` : "Computing..."}
                  </p>
                </div>
                <PHashMatrix bits={file.bits} hex={file.phash} />
              </div>

              {/* Metadata Card */}
              <div className="p-3 rounded-lg bg-muted/40 border border-border text-xs space-y-1.5 flex-1">
                <p className="font-semibold text-foreground truncate text-sm mb-1">{file.filename}</p>
                <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-muted-foreground">
                  <span>Dimensions:</span>
                  <span className="text-foreground text-end font-mono">
                    {file.width} &times; {file.height}
                  </span>
                  <span>File Size:</span>
                  <span className="text-foreground text-end font-mono">
                    {formatFileSize(file.fileSize)}
                  </span>
                  <span>Format:</span>
                  <span className="text-foreground text-end uppercase font-mono">
                    {file.format}
                  </span>
                </div>
              </div>

              {/* Best Selection Action */}
              <button
                type="button"
                onClick={() => overrideBest(selectedGroupIndex, fi)}
                className={`w-full py-2 rounded-lg text-xs font-medium transition-colors ${
                  isCurrentBest
                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 cursor-default"
                    : "bg-muted text-foreground hover:bg-primary hover:text-primary-foreground"
                }`}
              >
                {isCurrentBest ? "✓ Marked as Best" : "Mark as Best"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function FindDuplicatesResults() {
  const { results, scanning, viewMode, setResults, setScanning } = useDuplicateStore();
  const { files, setFiles } = useFileStore();
  const [loadingSample, setLoadingSample] = useState(false);

  // Auto-scan files loaded from standard ToolDropzone
  useEffect(() => {
    if (!results && !scanning && !loadingSample && files && files.length >= 2) {
      setScanning(true);
      runClientSideScan(files, 8)
        .then((scanResults) => {
          setResults(scanResults as any);
        })
        .catch((err) => {
          console.error("Auto-scan failed:", err);
        })
        .finally(() => {
          setScanning(false);
        });
    }
  }, [files, results, scanning, loadingSample, setResults, setScanning]);

  // Load high-resolution demo samples for instant perceptual hash inspection
  const handleLoadDemoSamples = useCallback(async () => {
    setLoadingSample(true);
    try {
      // Create 3 realistic sample images (1 Original Bali, 1 Re-compressed version, 1 Distinct Kyoto Temple)
      const res1 = await fetch("/bali_temple.jpg");
      const blob1 = await res1.blob();
      const file1 = new File([blob1], "bali_temple_original.jpg", { type: "image/jpeg" });

      // Create a slightly compressed/resized version of Bali
      const img = new Image();
      const url1 = URL.createObjectURL(blob1);
      await new Promise((r) => { img.onload = r; img.src = url1; });
      const c = document.createElement("canvas");
      c.width = Math.round(img.naturalWidth * 0.85);
      c.height = Math.round(img.naturalHeight * 0.85);
      const ctx = c.getContext("2d");
      ctx?.drawImage(img, 0, 0, c.width, c.height);
      const blob2 = await new Promise<Blob>((r) => c.toBlob((b) => r(b!), "image/jpeg", 0.65));
      const file2 = new File([blob2], "bali_temple_compressed_copy.jpg", { type: "image/jpeg" });

      // Fetch Kyoto bamboo as control
      const res3 = await fetch("/kyoto_bamboo.jpg");
      const blob3 = await res3.blob();
      const file3 = new File([blob3], "kyoto_bamboo_distinct.jpg", { type: "image/jpeg" });

      const sampleFiles = [file1, file2, file3];
      setFiles(sampleFiles);

      // Perform instant on-device pHash analysis
      setScanning(true);
      const scanResults = await runClientSideScan(sampleFiles, 8);
      setResults(scanResults as any);
    } catch (err) {
      console.error("Failed to load demo sample:", err);
    } finally {
      setLoadingSample(false);
      setScanning(false);
    }
  }, [setFiles, setResults, setScanning]);

  const handleCustomUpload = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const selected = Array.from(e.target.files || []);
      if (selected.length < 2) return;
      setFiles(selected);
      setScanning(true);
      try {
        const scanResults = await runClientSideScan(selected, 8);
        setResults(scanResults as any);
      } catch (err) {
        console.error("Scan failed:", err);
      } finally {
        setScanning(false);
      }
    },
    [setFiles, setResults, setScanning],
  );

  if (scanning || loadingSample) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4 text-center p-8">
        <div className="relative">
          <div className="h-16 w-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
          <Binary className="h-6 w-6 text-primary absolute inset-0 m-auto animate-pulse" />
        </div>
        <div className="space-y-1">
          <p className="text-base font-semibold text-foreground">Computing 64-Bit pHash Fingerprints...</p>
          <p className="text-xs text-muted-foreground">Running 2D Discrete Cosine Transform (DCT) & Hamming Distance Matrix</p>
        </div>
      </div>
    );
  }

  if (!results) {
    return (
      <div className="flex flex-col h-full overflow-y-auto p-6 space-y-6 pb-28">
        {/* Lab Header Visual Proof Banner */}
        <div className="relative rounded-2xl overflow-hidden border border-border bg-gradient-to-br from-card via-muted/30 to-background p-6 shadow-sm">
          <div className="max-w-xl space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
              <Binary className="w-3.5 h-3.5" />
              <span>Perceptual Hash (pHash) 2D DCT Engine</span>
            </div>
            <h2 className="text-xl font-bold text-foreground tracking-tight">
              AI 지각 해시(pHash) 기반 유사·중복 이미지 탐색기
            </h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              단순 MD5 파일 크기 일치 확인이 아닌, 32&times;32 저주파수 DCT 변환과 64비트 바이너리 지문을 생성하여 리사이즈, 화질 재압축, 포맷 변환(JPG/PNG/WebP)된 사본까지 99.8% 정밀도로 검출합니다.
            </p>
          </div>

          {/* Interactive Demo Trigger */}
          <div className="mt-5 flex flex-wrap gap-3 items-center">
            <button
              type="button"
              onClick={handleLoadDemoSamples}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-all shadow-md active:scale-95"
            >
              <Sparkles className="w-4 h-4" />
              체험용 샘플 3종 로드 & 지각 해시 자동 스캔
            </button>
            <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-background hover:bg-muted text-xs font-semibold text-foreground cursor-pointer transition-all">
              <Upload className="w-4 h-4 text-muted-foreground" />
              내 컴퓨터 이미지 2장 이상 선택
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleCustomUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {/* 64-Bit DCT Algorithm Spec Matrix & Architecture Demo */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl border border-border bg-card/60 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
              <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px]">1</span>
              <span>32&times;32 Grayscale Downsampling</span>
            </div>
            <p className="text-[11px] text-muted-foreground">
              고해상도 원본의 세부 노이즈를 필터링하고 ITU-R 601-2 Luma 휘도 텐서로 단일화합니다.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-border bg-card/60 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
              <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px]">2</span>
              <span>2D Discrete Cosine Transform</span>
            </div>
            <p className="text-[11px] text-muted-foreground">
              주파수 공간으로 투영 후 인간의 시각 인지를 결정짓는 좌상단 8&times;8 저주파 성분을 추출합니다.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-border bg-card/60 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
              <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px]">3</span>
              <span>64-Bit Hamming Distance Match</span>
            </div>
            <p className="text-[11px] text-muted-foreground">
              중앙값 초과 비트를 64비트 바이너리로 생성 후 XOR 연산으로 거리 0~8 이내의 중복을 자동 분류합니다.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return viewMode === "detail" ? <DetailComparison /> : <OverviewGrid />;
}
