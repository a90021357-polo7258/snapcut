import { AnimatePresence } from "framer-motion";
import { Download, Play, Save, Share2 } from "lucide-react";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { format } from "@/lib/format";
import { cn } from "@/lib/utils";
import { SnapCutActionToast, SnapCutToastData } from "@/components/automate/snapcut-action-toast";

export interface PipelineActionBarProps {
  hasFile: boolean;
  stepsCount: number;
  processing: boolean;
  filesCount: number;
  hasProcessed: boolean;
  hasBatchZip: boolean;
  hasProcessedUrl: boolean;
  showSaveForm: boolean;
  saveName: string;
  saveDescription: string;
  saving: boolean;
  onProcess: () => void;
  onDownloadAll: () => void;
  onDownloadSingle: () => void;
  onShare: () => void;
  onOpenSaveForm: () => void;
  onCloseSaveForm: () => void;
  onSaveNameChange: (value: string) => void;
  onSaveDescriptionChange: (value: string) => void;
  onSave: () => void;
  toast?: SnapCutToastData | null;
  onCloseToast?: () => void;
  isMobile?: boolean;
  className?: string;
}

// 하단 4대 액션 버튼 단일 표준 스타일 (공유/개인저장 기준 100% 동일화)
const ACTION_BUTTON_BASE_CLASSES =
  "rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-[#FF4200] hover:border-orange-500/40 active:scale-[0.98] font-medium flex items-center justify-center gap-2 transition-all duration-150 text-sm shadow-2xs cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none disabled:active:scale-100";

export function PipelineActionBar({
  hasFile,
  stepsCount,
  processing,
  filesCount,
  hasProcessed,
  hasBatchZip,
  hasProcessedUrl,
  showSaveForm,
  saveName,
  saveDescription,
  saving,
  onProcess,
  onDownloadAll,
  onDownloadSingle,
  onShare,
  onOpenSaveForm,
  onCloseSaveForm,
  onSaveNameChange,
  onSaveDescriptionChange,
  onSave,
  toast,
  onCloseToast,
  isMobile = false,
  className,
}: PipelineActionBarProps) {
  const { t, locale } = useTranslation();
  const isKo = !locale || locale === "ko" || locale.startsWith("ko-");
  const ad = useCommonDict().automate;

  return (
    <div
      className={cn(
        "border-t border-border shrink-0 flex items-center gap-2 bg-background/90 backdrop-blur-sm",
        isMobile ? "p-3 flex-wrap" : "px-5 py-3.5",
        className,
      )}
    >
      {/* 1. Main Process Button with Guided Tooltip */}
      <div className={cn("relative group", isMobile ? "flex-1 min-w-[120px]" : "inline-flex")}>
        <button
          type="button"
          onClick={onProcess}
          disabled={!hasFile || stepsCount === 0 || processing}
          className={cn(
            ACTION_BUTTON_BASE_CLASSES,
            isMobile ? "w-full py-2.5" : "px-5 py-2.5",
          )}
        >
          <Play className="h-4 w-4" />
          <span>
            {filesCount <= 1
              ? t.common.process
              : format(t.automate.processAllButton, { count: filesCount })}
          </span>
        </button>

        {/* 미디어가 없을 때 피드백 툴팁 */}
        {!hasFile && !processing && (
          <div
            role="tooltip"
            className="absolute bottom-full mb-3 left-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 px-3.5 py-2 rounded-xl bg-slate-900 text-white dark:bg-slate-50 dark:text-slate-900 text-xs font-semibold whitespace-nowrap shadow-xl border border-slate-700/50 dark:border-slate-200/50 z-50 pointer-events-none flex items-center backdrop-blur-sm"
          >
            <span>{isKo ? "우측에 미디어 파일을 먼저 드롭해주세요" : (ad?.actionDropFirst || "Drop a media file on the right panel first")}</span>
            <div className="absolute top-full left-8 -mt-1 border-4 border-transparent border-t-slate-900 dark:border-t-slate-50" />
          </div>
        )}

        {/* 미디어는 있으나 파이프라인 스텝이 없을 때의 피드백 툴팁 */}
        {hasFile && stepsCount === 0 && !processing && (
          <div
            role="tooltip"
            className="absolute bottom-full mb-3 left-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 px-3.5 py-2 rounded-xl bg-slate-900 text-white dark:bg-slate-50 dark:text-slate-900 text-xs font-semibold whitespace-nowrap shadow-xl border border-slate-700/50 dark:border-slate-200/50 z-50 pointer-events-none flex items-center backdrop-blur-sm"
          >
            <span>{isKo ? "좌측 도구 팔레트나 템플릿을 먼저 추가해주세요" : (ad?.actionAddStepFirst || "Add a tool or template from the left palette first")}</span>
            <div className="absolute top-full left-8 -mt-1 border-4 border-transparent border-t-slate-900 dark:border-t-slate-50" />
          </div>
        )}
      </div>

      {/* 2. Download Buttons */}
      {hasProcessed && hasBatchZip && (
        <button
          type="button"
          onClick={onDownloadAll}
          className={cn(
            ACTION_BUTTON_BASE_CLASSES,
            isMobile ? "px-4 py-2.5" : "px-5 py-2.5",
          )}
        >
          <Download className="h-4 w-4" />
          <span className={cn(isMobile && "hidden")}>{t.automate.downloadZip}</span>
        </button>
      )}
      {hasProcessed && !hasBatchZip && hasProcessedUrl && (
        <button
          type="button"
          onClick={onDownloadSingle}
          className={cn(
            ACTION_BUTTON_BASE_CLASSES,
            isMobile ? "px-4 py-2.5" : "px-5 py-2.5",
          )}
        >
          <Download className="h-4 w-4" />
          <span className={cn(isMobile && "hidden")}>{t.common.download}</span>
        </button>
      )}

      {!isMobile && <span className="flex-1" />}

      {/* 3. Right Action Zone (Relative Anchor for Toast in Red Box Zone) */}
      <div className="relative flex items-center gap-2 shrink-0">
        {/* Share & Save Actions (좌측 처리 버튼과 동일한 규격: px-5 py-2.5 text-sm) */}
        {stepsCount > 0 && !showSaveForm && (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onShare}
              title={isKo ? "파이프라인 공유 링크 복사" : (ad?.actionShareTitle || "Copy pipeline share link")}
              className={cn(
                ACTION_BUTTON_BASE_CLASSES,
                isMobile ? "px-4 py-2.5" : "px-5 py-2.5",
              )}
            >
              <Share2 className="h-4 w-4" />
              <span>{isKo ? "공유" : (ad?.actionShare || "Share")}</span>
            </button>
            <button
              type="button"
              onClick={onOpenSaveForm}
              title={isKo ? "나만의 개인저장 목록에 보관" : (ad?.actionSaveTitle || "Save to my personal pipelines")}
              className={cn(
                ACTION_BUTTON_BASE_CLASSES,
                isMobile ? "px-4 py-2.5" : "px-5 py-2.5",
              )}
            >
              <Save className="h-4 w-4" />
              <span>{isKo ? "개인저장" : (ad?.actionSave || "Save")}</span>
            </button>
          </div>
        )}

        {/* 4. Save Form Popup (동일한 높이 규격 py-2.5 text-sm 적용) */}
        {showSaveForm && (
          <div className="flex items-center gap-2 flex-wrap">
            <input
              type="text"
              value={saveName}
              onChange={(e) => onSaveNameChange(e.target.value)}
              placeholder={isKo ? "체인 이름" : (ad?.actionChainName || "Pipeline name")}
              className="text-sm px-3 py-2 rounded-xl border border-slate-200 dark:border-white/10 bg-background text-foreground placeholder:text-muted-foreground w-28 sm:w-36 focus:outline-none focus:border-[#FF4200]"
            />
            <input
              type="text"
              value={saveDescription}
              onChange={(e) => onSaveDescriptionChange(e.target.value)}
              placeholder={isKo ? "간단한 설명 (선택)" : (ad?.actionChainDesc || "Short description (optional)")}
              className="text-sm px-3 py-2 rounded-xl border border-slate-200 dark:border-white/10 bg-background text-foreground placeholder:text-muted-foreground w-32 sm:w-44 focus:outline-none focus:border-[#FF4200]"
            />
            <button
              type="button"
              onClick={onSave}
              disabled={!saveName.trim() || saving}
              className="px-4 py-2.5 rounded-xl bg-foreground text-background text-sm font-medium active:scale-[0.98] disabled:opacity-50 transition-all cursor-pointer shadow-2xs"
            >
              {saving ? (isKo ? "저장 중..." : (ad?.actionSaving || "Saving...")) : (isKo ? "개인저장" : (ad?.actionSave || "Save"))}
            </button>
            <button
              type="button"
              onClick={onCloseSaveForm}
              className="px-3 py-2.5 rounded-xl text-sm text-muted-foreground hover:bg-muted active:scale-[0.98] transition-all cursor-pointer"
            >
              {isKo ? "취소" : (ad?.actionCancel || "Cancel")}
            </button>
          </div>
        )}

        {/* 5. SnapCut Brand Action Toast (Red Box Zone Anchor) */}
        <AnimatePresence>
          {toast && onCloseToast && (
            <SnapCutActionToast
              toast={toast}
              onClose={onCloseToast}
              className={isMobile ? "w-[calc(100vw-32px)] right-0 left-auto" : undefined}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
