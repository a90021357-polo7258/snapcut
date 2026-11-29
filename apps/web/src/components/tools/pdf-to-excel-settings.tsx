import { useState } from "react";
import { ProgressCard } from "@/components/common/progress-card";
import { useTranslation } from "@/contexts/i18n-context";
import { useToolProcessor } from "@/hooks/use-tool-processor";
import { format } from "@/lib/format";
import { useFileStore } from "@/stores/file-store";
import { Table, FileSpreadsheet, Check } from "lucide-react";

export function PdfToExcelSettings() {
  const { files } = useFileStore();
  const { processFiles, processAllFiles, processing, error, progress } =
    useToolProcessor("pdf-to-excel");

  const [sheetName, setSheetName] = useState<string>("Sheet1");

  const hasFile = files.length > 0;
  const hasMultiple = files.length > 1;

  const handleProcess = () => {
    const settings = { sheetName: sheetName.trim() || "Sheet1" };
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
          <FileSpreadsheet className="w-3.5 h-3.5 text-primary" />
          <span>Excel 스프레드시트 추출 설정</span>
        </div>
        <p className="text-[11px] text-muted-foreground leading-relaxed">
          PDF 내 표(Table)와 텍스트 데이터를 행/열로 파싱하여 Microsoft Excel(.xlsx)로 정돈합니다.
        </p>
      </div>

      <div className="space-y-1.5">
        <label className="text-[11px] font-medium text-muted-foreground">워크시트 이름</label>
        <input
          type="text"
          value={sheetName}
          onChange={(e) => setSheetName(e.target.value)}
          maxLength={31}
          placeholder="Sheet1"
          className="w-full px-3 py-2 text-xs rounded-lg border border-border bg-background focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>

      <div className="p-3 rounded-lg bg-muted/30 border border-border/50 text-xs text-muted-foreground space-y-1">
        <div className="flex items-center gap-1.5 font-medium text-foreground">
          <Check className="w-3.5 h-3.5 text-emerald-500" />
          <span>순수 XLSX 서식 및 헤더 스타일 자동 적용</span>
        </div>
        <p className="text-[11px]">
          인덱스 번호 및 데이터 열이 지능적으로 구분되어 Excel 및 Google 스프레드시트에서 바로 열 수 있습니다.
        </p>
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
          label="Excel 스프레드시트 생성 중..."
          stage={progress.stage}
          percent={progress.percent}
          elapsed={progress.elapsed}
        />
      ) : (
        <button
          type="button"
          data-testid="pdf-to-excel-submit"
          onClick={handleProcess}
          disabled={!hasFile || processing}
          className="w-full py-3 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>{hasMultiple ? `${files.length}개 파일 Excel 일괄 변환` : "Excel(.xlsx)로 변환"}</span>
        </button>
      )}
    </div>
  );
}

