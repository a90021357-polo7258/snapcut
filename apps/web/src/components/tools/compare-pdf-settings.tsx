import { useState } from "react";
import { ProgressCard } from "@/components/common/progress-card";
import { useTranslation } from "@/contexts/i18n-context";
import { useToolProcessor } from "@/hooks/use-tool-processor";
import { useFileStore } from "@/stores/file-store";
import { GitCompare, Columns, Rows, Check } from "lucide-react";

export function ComparePdfSettings() {
  const { files } = useFileStore();
  const { processFiles, processing, error, progress } = useToolProcessor("compare-pdf");
  const [layout, setLayout] = useState<"side-by-side" | "consecutive">("side-by-side");

  const hasTwoFiles = files.length >= 2;

  const handleProcess = () => {
    if (!hasTwoFiles) return;
    processFiles(files, { layout });
  };

  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
          <GitCompare className="w-3.5 h-3.5 text-primary" />
          <span>PDF 문서 비교 대조 설정 (Comparison Mode)</span>
        </div>
        <p className="text-[11px] text-muted-foreground leading-relaxed">
          두 개 이상의 PDF 문서를 페이지별로 대조하여 시각적 차이점을 한눈에 파악합니다.
        </p>
      </div>

      {/* 레이아웃 선택 탭 */}
      <div className="space-y-1.5">
        <label className="text-[11px] font-medium text-muted-foreground">비교 뷰 레이아웃</label>
        <div className="grid grid-cols-2 gap-2">
          {[
            { id: "side-by-side", label: "2단 나란히 (A3 대조)", icon: Columns },
            { id: "consecutive", label: "교차 순차 배치 (A4)", icon: Rows },
          ].map((l) => {
            const isSelected = layout === l.id;
            const Icon = l.icon;
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => setLayout(l.id as any)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium border transition-all ${
                  isSelected
                    ? "bg-primary/10 border-primary text-primary font-semibold"
                    : "bg-background border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <Icon className="w-3.5 h-3.5" />
                  <span>{l.label}</span>
                </div>
                {isSelected && <Check className="w-3.5 h-3.5 text-primary" />}
              </button>
            );
          })}
        </div>
      </div>

      {!hasTwoFiles && (
        <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-700 dark:text-amber-400">
          💡 비교를 위해 최소 2개의 PDF 파일을 업로드해 주세요 (현재: {files.length}개)
        </div>
      )}

      {error && (
        <div className="p-2.5 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-xs text-red-600 dark:text-red-400">
          {error}
        </div>
      )}

      {processing ? (
        <ProgressCard
          active={processing}
          phase={progress.phase === "idle" ? "uploading" : progress.phase}
          label="PDF 문서 대조 비교 생성 중..."
          stage={progress.stage}
          percent={progress.percent}
          elapsed={progress.elapsed}
        />
      ) : (
        <button
          type="button"
          data-testid="compare-pdf-submit"
          onClick={handleProcess}
          disabled={!hasTwoFiles || processing}
          className="w-full py-3 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <GitCompare className="w-4 h-4" />
          <span>PDF 문서 대조 비교 실행</span>
        </button>
      )}
    </div>
  );
}

