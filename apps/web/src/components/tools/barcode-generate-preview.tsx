import { Check, Copy, Download, Loader2, Sparkles } from "lucide-react";
import { useState } from "react";
import { useBarcodeStore } from "@/stores/barcode-store";
import { cn } from "@/lib/utils";

export function BarcodeGeneratePreview() {
  const { text, type, scale, resultUrl, generating, error, generateBarcode } = useBarcodeStore();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!resultUrl) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  return (
    <div className="w-full flex flex-col items-center justify-center p-6 space-y-6">
      {/* 바코드 프리뷰 캔버스 카드 */}
      <div className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xl overflow-hidden p-6 sm:p-10 flex flex-col items-center justify-center min-h-[360px]">
        {/* 상단 메타데이터 배지 */}
        <div className="w-full flex items-center justify-between mb-6 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono font-bold uppercase text-slate-700 dark:text-slate-300">
              {type.toUpperCase()} STANDARD
            </span>
          </div>
          <span className="text-[11px] font-mono text-slate-400">
            SCALE {scale}x · VECTOR CRISP
          </span>
        </div>

        {/* 바코드 렌더링 영역 */}
        {generating ? (
          <div className="flex flex-col items-center justify-center py-12 space-y-3">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
            <p className="text-xs font-mono text-slate-500">GS1 표준 바코드 벡터 생성 중...</p>
          </div>
        ) : resultUrl ? (
          <div className="flex flex-col items-center justify-center p-4 bg-white rounded-2xl border border-slate-200 shadow-inner w-full max-w-md">
            <img
              src={resultUrl}
              alt={`Barcode ${text}`}
              className="max-h-[220px] object-contain select-none"
            />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center space-y-2">
            <Sparkles className="w-8 h-8 text-slate-300" />
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              좌측 설정창에서 바코드 텍스트를 입력해주세요
            </p>
            <p className="text-xs text-slate-400">
              EAN-13, Code 128, ITF-14 등 산업 표준 바코드가 즉시 생성됩니다.
            </p>
          </div>
        )}

        {error && (
          <div className="mt-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-xs text-center font-mono">
            {error}
          </div>
        )}

        {/* 액션 버튼 바 */}
        {resultUrl && (
          <div className="w-full flex items-center justify-center gap-3 mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? "복사 완료" : "데이터 복사"}
            </button>
            <a
              href={resultUrl}
              download={`barcode-${type}-${text || "code"}.png`}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold bg-primary text-white hover:bg-primary/90 shadow-md transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              고해상도 바코드 다운로드
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
export default BarcodeGeneratePreview;
