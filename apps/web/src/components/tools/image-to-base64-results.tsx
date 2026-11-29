import { Check, ClipboardCopy, Download, FileJson, FileText, Image as ImageIcon, Loader2, Sparkles, Upload, Binary, Code2 } from "lucide-react";
import { useCallback, useState, useEffect } from "react";
import type { Base64Result } from "@/stores/base64-store";
import { useBase64Store } from "@/stores/base64-store";
import { useFileStore } from "@/stores/file-store";

// -- Snippet generators -----------------------------------------------------

type TabId = "datauri" | "raw" | "html" | "css" | "json" | "markdown";

interface Tab {
  id: TabId;
  label: string;
  generate: (r: Base64Result) => string;
}

const TABS: Tab[] = [
  { id: "datauri", label: "Data URI", generate: (r) => r.dataUri },
  { id: "raw", label: "Raw Base64", generate: (r) => r.base64 },
  {
    id: "html",
    label: "HTML",
    generate: (r) => {
      const alt = r.filename.replace(/\.[^.]+$/, "");
      return `<img src="${r.dataUri}" alt="${alt}" />`;
    },
  },
  {
    id: "css",
    label: "CSS",
    generate: (r) => `background-image: url("${r.dataUri}");`,
  },
  {
    id: "json",
    label: "JSON",
    generate: (r) => JSON.stringify({ image: r.dataUri }, null, 2),
  },
  {
    id: "markdown",
    label: "Markdown",
    generate: (r) => {
      const alt = r.filename.replace(/\.[^.]+$/, "");
      return `![${alt}](${r.dataUri})`;
    },
  },
];

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function downloadFile(content: string, filename: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function CopyButton({ text, label }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [text]);

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-all shadow-sm active:scale-95"
    >
      {copied ? <Check className="h-3.5 w-3.5" /> : <ClipboardCopy className="h-3.5 w-3.5" />}
      {copied ? "Copied!" : (label ?? "Copy Snippet")}
    </button>
  );
}

function FileResult({ result }: { result: Base64Result }) {
  const [activeTab, setActiveTab] = useState<TabId>("datauri");
  const tab = TABS.find((t) => t.id === activeTab) ?? TABS[0];
  const output = tab.generate(result);

  const handleDownload = useCallback(() => {
    const ext = activeTab === "json" ? "json" : activeTab === "html" ? "html" : activeTab === "css" ? "css" : "txt";
    downloadFile(output, `${result.filename}-base64.${ext}`, "text/plain");
  }, [activeTab, output, result.filename]);

  return (
    <div className="space-y-4">
      {/* Metrics Banner */}
      <div className="p-4 rounded-xl bg-card border border-border flex flex-wrap items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-black/40 overflow-hidden border border-border flex items-center justify-center p-1">
            <img
              src={result.dataUri}
              alt={result.filename}
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <h4 className="text-sm font-bold text-foreground">{result.filename}</h4>
            <p className="text-xs text-muted-foreground">
              {result.width} &times; {result.height} &middot; {result.mimeType}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="text-right">
            <span className="text-[10px] text-muted-foreground block">RAW FILE</span>
            <span className="font-semibold text-foreground">{formatBytes(result.originalSize)}</span>
          </div>
          <span className="text-muted-foreground">&rarr;</span>
          <div className="text-right">
            <span className="text-[10px] text-muted-foreground block">BASE64 STRING</span>
            <span className="font-semibold text-primary">{formatBytes(result.encodedSize)}</span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 text-[10px] font-bold">
            +{result.overheadPercent}% Overhead
          </span>
        </div>
      </div>

      {/* Code Snippet Tabs */}
      <div className="rounded-xl border border-border bg-card overflow-hidden shadow-sm">
        <div className="flex flex-wrap items-center justify-between border-b border-border bg-muted/40 p-2 gap-2">
          <div className="flex gap-1 overflow-x-auto">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === t.id
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <CopyButton text={output} />
            <button
              type="button"
              onClick={handleDownload}
              className="p-1.5 rounded-lg border border-border bg-background hover:bg-muted text-muted-foreground hover:text-foreground text-xs"
              title="Download Snippet"
            >
              <Download className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Textarea Viewport */}
        <div className="p-3 bg-black/70">
          <textarea
            readOnly
            value={output}
            rows={8}
            className="w-full bg-transparent font-mono text-[11px] text-emerald-400 outline-none resize-none leading-relaxed"
          />
        </div>
      </div>
    </div>
  );
}

export function ImageToBase64Results() {
  const { mode, results, processing, expandedIndex, setExpandedIndex, decodedResult, addResult } = useBase64Store();
  const { files, setFiles } = useFileStore();

  // Auto-encode files loaded from standard ToolDropzone
  useEffect(() => {
    if (mode === "encode" && results.length === 0 && !processing && files && files.length > 0) {
      files.forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          const dataUri = reader.result as string;
          const b64 = dataUri.split(",")[1] || "";
          const img = new Image();
          img.onload = () => {
            const origSize = file.size;
            const encodedSize = Math.round(b64.length * 0.75);
            const overhead = origSize > 0 ? Math.round(((b64.length - origSize) / origSize) * 100) : 33;
            addResult({
              filename: file.name,
              mimeType: file.type || "image/png",
              width: img.naturalWidth || 800,
              height: img.naturalHeight || 600,
              originalSize: origSize,
              encodedSize,
              overheadPercent: overhead,
              base64: b64,
              dataUri,
            });
          };
          img.onerror = () => {
            addResult({
              filename: file.name,
              mimeType: file.type || "image/png",
              width: 800,
              height: 600,
              originalSize: file.size,
              encodedSize: Math.round(b64.length * 0.75),
              overheadPercent: 33,
              base64: b64,
              dataUri,
            });
          };
          img.src = dataUri;
        };
        reader.readAsDataURL(file);
      });
    }
  }, [mode, results.length, processing, files, addResult]);

  // Load sample vector badge for instant preview
  const handleLoadSample = useCallback(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 120;
    canvas.height = 120;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      // Draw modern gradient emblem
      const grad = ctx.createLinearGradient(0, 0, 120, 120);
      grad.addColorStop(0, "#38bdf8");
      grad.addColorStop(1, "#6366f1");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(60, 60, 54, 0, Math.PI * 2);
      ctx.fill();

      // Inner star
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 44px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("⚡", 60, 64);

      canvas.toBlob((blob) => {
        if (blob) {
          const sampleFile = new File([blob], "lightning-badge.png", { type: "image/png" });
          setFiles([sampleFile]);
          const dataUri = canvas.toDataURL("image/png");
          const b64 = dataUri.split(",")[1];
          addResult({
            filename: "lightning-badge.png",
            mimeType: "image/png",
            width: 120,
            height: 120,
            originalSize: blob.size,
            encodedSize: b64.length,
            overheadPercent: 33,
            base64: b64,
            dataUri,
          });
        }
      });
    }
  }, [setFiles, addResult]);

  if (processing) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4 text-center p-8">
        <Loader2 className="h-10 w-10 text-primary animate-spin" />
        <p className="text-sm font-semibold text-foreground">Encoding Image to Base64 String...</p>
      </div>
    );
  }

  // Decode Mode View
  if (mode === "decode") {
    return (
      <div className="flex flex-col h-full overflow-y-auto p-6 space-y-6 pb-28">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold w-fit mb-3">
            <Code2 className="w-3.5 h-3.5" />
            <span>Base64 &rarr; Image Restoration Studio</span>
          </div>
          <h2 className="text-lg font-bold text-foreground">Base64 문자열 ➔ 실시간 이미지 복원 디코더</h2>
          <p className="text-xs text-muted-foreground mt-1">
            Data URL 및 순수 Base64 문자열의 유효성을 검증하고, 픽셀 래스터 복원 및 이미지 파일 다운로드를 지원합니다.
          </p>
        </div>

        {decodedResult ? (
          <div className="p-6 rounded-2xl border border-border bg-card flex flex-col items-center gap-4">
            <div className="max-w-md max-h-[360px] rounded-xl overflow-hidden border border-white/10 bg-black/40 p-2 shadow-xl">
              <img
                src={decodedResult.dataUrl}
                alt="Decoded result"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="grid grid-cols-3 gap-4 w-full max-w-md text-center p-3 rounded-xl bg-muted/40 border border-border text-xs">
              <div>
                <span className="text-muted-foreground block text-[10px]">FORMAT</span>
                <span className="font-semibold text-foreground">{decodedResult.mimeType}</span>
              </div>
              <div>
                <span className="text-muted-foreground block text-[10px]">DIMENSIONS</span>
                <span className="font-semibold text-foreground font-mono">
                  {decodedResult.width} &times; {decodedResult.height}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground block text-[10px]">DATA SIZE</span>
                <span className="font-semibold text-primary font-mono">
                  {formatBytes(decodedResult.sizeBytes)}
                </span>
              </div>
            </div>

            <a
              href={decodedResult.dataUrl}
              download="decoded-image.png"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold shadow-lg hover:bg-primary/90 transition-all active:scale-95"
            >
              <Download className="w-4 h-4" />
              <span>Download Restored Image (.png)</span>
            </a>
          </div>
        ) : (
          <div className="py-16 text-center text-muted-foreground border border-dashed border-border rounded-2xl bg-card/40 p-8">
            <Code2 className="w-12 h-12 mx-auto mb-3 text-muted-foreground/60" />
            <p className="text-sm font-semibold text-foreground">Base64 문자열을 붙여넣으세요</p>
            <p className="text-xs text-muted-foreground mt-1 max-w-sm mx-auto">
              좌측 패널에 Base64 텍스트 또는 Data URL을 입력하고 "Decode" 버튼을 누르면 실시간 복원 캔버스가 나타납니다.
            </p>
          </div>
        )}
      </div>
    );
  }

  // Encode Mode View
  if (results.length === 0) {
    return (
      <div className="flex flex-col h-full overflow-y-auto p-6 space-y-6 pb-28">
        {/* Lab Header */}
        <div className="relative rounded-2xl overflow-hidden border border-border bg-gradient-to-br from-card via-muted/30 to-background p-6 shadow-sm">
          <div className="max-w-xl space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold">
              <Binary className="w-3.5 h-3.5" />
              <span>Data URL / Base64 Encoder Lab</span>
            </div>
            <h2 className="text-xl font-bold text-foreground tracking-tight">
              이미지 ➔ Data URL Base64 만능 인코더
            </h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              이미지를 텍스트 데이터(Data URL)로 즉시 직렬화하여 웹사이트, CSS 스타일시트, HTML 인라인 이미지 및 JSON API에 추가 HTTP 요청 없이 바로 임베딩할 수 있습니다.
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-3 items-center">
            <button
              type="button"
              onClick={handleLoadSample}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-all shadow-md active:scale-95"
            >
              <Sparkles className="w-4 h-4" />
              체험용 벡터 엠블럼 샘플 인코딩 로드
            </button>
          </div>
        </div>

        {/* 33% Overhead Technical Principle Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl border border-border bg-card/60 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
              <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px]">1</span>
              <span>Inline Data URI</span>
            </div>
            <p className="text-[11px] text-muted-foreground">
              추가 이미지 HTTP 요청 없이 HTML/CSS 파일 안에 이미지를 인라인으로 포함시켜 빠르게 표시할 수 있습니다.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-border bg-card/60 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
              <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px]">2</span>
              <span>+33% Storage Overhead</span>
            </div>
            <p className="text-[11px] text-muted-foreground">
              8비트 바이너리 3바이트를 6비트 ASCII 문자 4개로 인코딩하므로 정확히 약 33.3%의 용량 증가가 발생하며 이를 실시간 계측합니다.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-border bg-card/60 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
              <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px]">3</span>
              <span>6-Format Universal Snippets</span>
            </div>
            <p className="text-[11px] text-muted-foreground">
              Data URI, Raw Base64, HTML &lt;img&gt;, CSS background-image, JSON, Markdown 등 6대 개발 포맷으로 원클릭 복사합니다.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full overflow-y-auto p-4 space-y-4 pb-28">
      {results.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2 border-b border-border">
          {results.map((r, i) => (
            <button
              key={r.filename}
              type="button"
              onClick={() => setExpandedIndex(i)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                expandedIndex === i
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {r.filename}
            </button>
          ))}
        </div>
      )}

      <FileResult result={results[expandedIndex] || results[0]} />
    </div>
  );
}
