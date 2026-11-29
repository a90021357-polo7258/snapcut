import type { Tool } from "@snapotter/shared";
import { FileImage, FolderOpen } from "lucide-react";
import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "@/contexts/i18n-context";
import { format } from "@/lib/format";
import { ICON_MAP } from "@/lib/icon-map";
import { MULTI_FILE_TOOLS } from "@/lib/tool-display-modes";
import { getToolDescription, getToolName } from "@/lib/tool-i18n";
import { Dropzone } from "./dropzone";

interface ToolDropzoneProps {
  tool: Tool;
  accept?: string;
  fileFilter?: (file: File) => boolean;
  multiple?: boolean;
  onFiles: (files: File[]) => void;
  onUrlImport?: (file: File) => void;
}

const FORMATS_LIMIT = 8;

export function ToolDropzone({
  tool,
  accept,
  fileFilter,
  multiple,
  onFiles,
  onUrlImport,
}: ToolDropzoneProps) {
  const { t } = useTranslation();

  const IconComponent =
    (ICON_MAP[tool.icon] as React.ComponentType<{ className?: string }>) ?? FileImage;

  const isMultiFile = MULTI_FILE_TOOLS.has(tool.id);
  const resolvedMultiple = multiple ?? isMultiFile;

  const formatsDisplay = useMemo(() => {
    const inputs = tool.acceptedInputs;
    if (!inputs || inputs.length === 0) return null;
    const formatted = inputs.map((ext) => ext.replace(/^\./, "").toUpperCase());
    if (formatted.length <= FORMATS_LIMIT) {
      return formatted.join(", ");
    }
    const visible = formatted.slice(0, FORMATS_LIMIT).join(", ");
    return `${visible} ${format(t.toolPage.andMore, { count: formatted.length - FORMATS_LIMIT })}`;
  }, [tool.acceptedInputs, t.toolPage.andMore]);

  return (
    <div className="flex flex-col items-center gap-5 w-full max-w-2xl px-4 py-2 mx-auto">
      {/* 4-Way Modality Dropzone (P1-9: 모바일 첫 화면 즉시 사용을 위해 업로드 영역 최상단 배치) */}
      <Dropzone
        onFiles={onFiles}
        onUrlImport={onUrlImport}
        accept={accept}
        multiple={resolvedMultiple}
        fileFilter={fileFilter}
        acceptDescription={formatsDisplay ?? undefined}
        toolId={tool.id}
        toolModality={tool.modality}
      />
    </div>
  );
}
