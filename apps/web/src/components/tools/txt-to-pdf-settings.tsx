import { useState } from "react";
import { ProgressCard } from "@/components/common/progress-card";
import { useTranslation } from "@/contexts/i18n-context";
import { useToolProcessor } from "@/hooks/use-tool-processor";
import { format } from "@/lib/format";
import { useFileStore } from "@/stores/file-store";
import { FileText, SlidersHorizontal, Check } from "lucide-react";

export function TxtToPdfSettings() {
  const { t } = useTranslation();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const s = (t.toolSettings as any)?.["txt-to-pdf"] ?? {
    hint: "텍스트 문서를 깔끔하고 가독성 높은 표준 PDF 문서로 즉시 조판합니다.",
    submit: "PDF로 조판 변환",
    submitBatch: "{count}개 파일 일괄 변환",
    progressLabel: "PDF 문서 조판 중...",
  };
  const { files } = useFileStore();
  const { processFiles, processAllFiles, processing, error, progress } =
    useToolProcessor("txt-to-pdf");

  const [pageSize, setPageSize] = useState<"A4" | "Letter">("A4");
  const [fontSize, setFontSize] = useState<number>(12);
  const [fontFamily, setFontFamily] = useState<"Helvetica" | "Courier" | "Times-Roman">("Helvetica");

  const hasFile = files.length > 0;
  const hasMultiple = files.length > 1;

  const handleProcess = () => {
    const settings = {
      pageSize,
      fontSize,
      fontFamily,
      lineSpacing: 1.4,
      margin: 40,
    };
    if (hasMultiple) {
      processAllFiles(files, settings);
    } else {
      processFiles(files, settings);
    }
  };

  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
          <FileText className="w-3.5 h-3.5 text-primary" />
          <span>텍스트 조판 설정 (Layout Settings)</span>
        </div>
        <p className="text-[11px] text-muted-foreground leading-relaxed">{s.hint}</p>
      </div>

      {/* 용지 규격 탭 */}
      <div className="space-y-1.5">
        <label className="text-[11px] font-medium text-muted-foreground">용지 규격</label>
        <div className="grid grid-cols-2 gap-2">
          {(["A4", "Letter"] as const).map((size) => {
            const isSelected = pageSize === size;
            return (
              <button
                key={size}
                type="button"
                onClick={() => setPageSize(size)}
                className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium border transition-all ${
                  isSelected
                    ? "bg-primary/10 border-primary text-primary font-semibold"
                    : "bg-background border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                <span>{size} 표준 규격</span>
                {isSelected && <Check className="w-3.5 h-3.5 text-primary" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 글꼴 패밀리 선택 */}
      <div className="space-y-1.5">
        <label className="text-[11px] font-medium text-muted-foreground">서체 스타일</label>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { id: "Helvetica", label: "산세리프 (기본)" },
            { id: "Times-Roman", label: "세리프 (도서)" },
            { id: "Courier", label: "모노스페이스 (코드)" },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFontFamily(f.id as any)}
              className={`p-2 rounded-lg text-[11px] text-center border transition-all ${
                fontFamily === f.id
                  ? "bg-primary/10 border-primary text-primary font-semibold"
                  : "bg-background border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* 글자 크기 조절 */}
      <div className="space-y-2 bg-muted/30 p-3 rounded-lg border border-border/50">
        <div className="flex justify-between items-center text-xs">
          <span className="text-muted-foreground font-medium flex items-center gap-1">
            <SlidersHorizontal className="w-3 h-3" />
            <span>글자 크기</span>
          </span>
          <span className="font-bold text-primary px-2 py-0.5 bg-primary/10 rounded">
            {fontSize} pt
          </span>
        </div>
        <input
          type="range"
          min={9}
          max={20}
          step={1}
          value={fontSize}
          onChange={(e) => setFontSize(Number(e.target.value))}
          className="w-full accent-primary cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-muted-foreground">
          <span>9 pt (작게)</span>
          <span>12 pt (기본)</span>
          <span>20 pt (크게)</span>
        </div>
      </div>

      {error && (
        <div className="p-2.5 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-xs text-red-600 dark:text-red-400">
          {error}
        </div>
      )}

      {processing ? (
        <ProgressCard
          active={processing}
          phase={progress.phase === "idle" ? "uploading" : progress.phase}
          label={s.progressLabel}
          stage={progress.stage}
          percent={progress.percent}
          elapsed={progress.elapsed}
        />
      ) : (
        <button
          type="button"
          data-testid="txt-to-pdf-submit"
          onClick={handleProcess}
          disabled={!hasFile || processing}
          className="w-full py-3 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <FileText className="w-4 h-4" />
          <span>{hasMultiple ? format(s.submitBatch, { count: files.length }) : s.submit}</span>
        </button>
      )}
    </div>
  );
}

