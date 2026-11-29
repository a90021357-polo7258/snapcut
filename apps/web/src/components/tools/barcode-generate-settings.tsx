import { Download, Loader2 } from "lucide-react";
import { useTranslation } from "@/contexts/i18n-context";
import { useBarcodeStore, type BarcodeType } from "@/stores/barcode-store";

const BARCODE_TYPES = [
  { value: "ean13", label: "EAN-13 (유통/상품 표준)" },
  { value: "code128", label: "Code 128 (물류/택배)" },
  { value: "upca", label: "UPC-A (북미 표준)" },
  { value: "code39", label: "Code 39 (산업용)" },
  { value: "itf14", label: "ITF-14 (골판지 박스)" },
  { value: "datamatrix", label: "Data Matrix (2D 부품)" },
] as const;

const INPUT_CLASS =
  "w-full mt-0.5 px-2.5 py-2 rounded-lg border border-border bg-background text-sm text-foreground";

export function BarcodeGenerateSettings() {
  const { t } = useTranslation();
  const ts = t.toolSettings["barcode-generate"];

  const {
    text,
    type,
    scale,
    includeText,
    generating,
    error,
    resultUrl,
    setText,
    setType,
    setScale,
    setIncludeText,
    generateBarcode,
  } = useBarcodeStore();

  const canGenerate = text.trim().length > 0 && !generating;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (canGenerate) generateBarcode();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Text input */}
      <div>
        <label htmlFor="barcode-text" className="text-xs text-muted-foreground">
          {ts.text}
        </label>
        <input
          id="barcode-text"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text or number..."
          className={INPUT_CLASS}
          data-testid="barcode-input-text"
        />
      </div>

      {/* Barcode Type */}
      <div>
        <label htmlFor="barcode-type" className="text-xs text-muted-foreground">
          {ts.type}
        </label>
        <select
          id="barcode-type"
          value={type}
          onChange={(e) => setType(e.target.value as BarcodeType)}
          className={INPUT_CLASS}
        >
          {BARCODE_TYPES.map((bt) => (
            <option key={bt.value} value={bt.value}>
              {bt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Scale */}
      <div>
        <div className="flex justify-between items-center">
          <label htmlFor="barcode-scale" className="text-xs text-muted-foreground">
            {ts.scale}
          </label>
          <span className="text-xs font-mono text-foreground">{scale}x</span>
        </div>
        <input
          id="barcode-scale"
          type="range"
          min={1}
          max={8}
          value={scale}
          onChange={(e) => setScale(Number(e.target.value))}
          className="w-full mt-1"
        />
      </div>

      {/* Include Text */}
      <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer">
        <input
          type="checkbox"
          checked={includeText}
          onChange={(e) => setIncludeText(e.target.checked)}
          className="rounded border-border"
        />
        {ts.includeText}
      </label>

      {error && <p className="text-xs text-red-500">{error}</p>}

      {/* Generate button */}
      <button
        type="submit"
        data-testid="barcode-generate-submit"
        disabled={!canGenerate}
        className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {generating && <Loader2 className="h-4 w-4 animate-spin" />}
        {ts.submit}
      </button>
    </form>
  );
}
