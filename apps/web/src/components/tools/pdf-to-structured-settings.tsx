import { ProgressCard } from "@/components/common/progress-card";
import { useTranslation } from "@/contexts/i18n-context";
import { useToolProcessor } from "@/hooks/use-tool-processor";
import { format } from "@/lib/format";
import { useFileStore } from "@/stores/file-store";
import { Code2, FileCode, Check } from "lucide-react";

interface Props {
  toolId: "pdf-to-html" | "pdf-to-xml";
}

export function PdfToStructuredSettings({ toolId }: Props) {
  const isHtml = toolId === "pdf-to-html";
  const { files } = useFileStore();
  const { processFiles, processAllFiles, processing, error, progress } =
    useToolProcessor(toolId);

  const hasFile = files.length > 0;
  const hasMultiple = files.length > 1;

  const handleProcess = () => {
    const settings = isHtml ? { includeStyles: true } : { format: "standard" };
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
          {isHtml ? <FileCode className="w-3.5 h-3.5 text-primary" /> : <Code2 className="w-3.5 h-3.5 text-primary" />}
          <span>{isHtml ? "HTML 웹 문서 변환 설정" : "XML 구조화 데이터 변환 설정"}</span>
        </div>
        <p className="text-[11px] text-muted-foreground leading-relaxed">
          {isHtml
            ? "PDF 문서의 텍스트와 레이아웃을 웹 브라우저에서 바로 열 수 있는 반응형 HTML 문서로 변환합니다."
            : "PDF 문서의 텍스트 블록과 메타데이터를 파싱 가능한 표준 XML 데이터 스키마로 추출합니다."}
        </p>
      </div>

      <div className="p-3 rounded-lg bg-muted/30 border border-border/50 text-xs text-muted-foreground space-y-1.5">
        <div className="flex items-center gap-1.5 font-medium text-foreground">
          <Check className="w-3.5 h-3.5 text-emerald-500" />
          <span>{isHtml ? "HTML5 표준 시맨틱 태그 지원" : "표준 UTF-8 XML 태그 구조화"}</span>
        </div>
        <p className="text-[11px]">
          {isHtml
            ? "문서의 페이지별 단락과 줄바꿈을 최대한 유지합니다."
            : "라인별 인덱스와 문서 메타데이터가 XML 노드로 정렬됩니다."}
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
          label={isHtml ? "HTML 변환 중..." : "XML 파싱 중..."}
          stage={progress.stage}
          percent={progress.percent}
          elapsed={progress.elapsed}
        />
      ) : (
        <button
          type="button"
          data-testid={`${toolId}-submit`}
          onClick={handleProcess}
          disabled={!hasFile || processing}
          className="w-full py-3 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isHtml ? <FileCode className="w-4 h-4" /> : <Code2 className="w-4 h-4" />}
          <span>
            {hasMultiple
              ? `${files.length}개 파일 일괄 변환`
              : isHtml
              ? "HTML 웹 문서로 변환"
              : "XML 데이터로 변환"}
          </span>
        </button>
      )}
    </div>
  );
}

export function PdfToHtmlSettings() {
  return <PdfToStructuredSettings toolId="pdf-to-html" />;
}

export function PdfToXmlSettings() {
  return <PdfToStructuredSettings toolId="pdf-to-xml" />;
}

