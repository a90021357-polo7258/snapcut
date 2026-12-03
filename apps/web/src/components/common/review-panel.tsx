import { ANALYTICS_EVENTS } from "@snapotter/shared";
import { AlertCircle, ArrowLeft, CheckCircle2, Download, FileText, FolderPlus, Smartphone, Sparkles, Zap } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "@/contexts/i18n-context";
import { useAuth } from "@/hooks/use-auth";
import { getCommonDictForLocale, useCommonDict } from "@/i18n/use-common-dict";
import { formatFileSize, triggerDownload } from "@/lib/download";
import { classifyFeedbackError } from "@/lib/feedback";
import { format } from "@/lib/format";
import { cn } from "@/lib/utils";
import { shouldBypassAdForFrequency } from "@/lib/download-frequency";
import { AdLoadingModal } from "@/components/monetization/ad-loading-modal";
import { usePlanStore } from "@/stores/plan-store";
import { useWalletStore } from "@/stores/wallet-store";
import { MobileQrModal } from "@/components/common/mobile-qr-modal";
import { ToolCreatorPresetRecommendations } from "@/components/common/tool-creator-preset-recommendations";
import { ToolFeedbackPrompt } from "../feedback/tool-feedback-prompt";
import { saveVaultFiles } from "@/lib/local-vault-db";
import { getRetentionNotice } from "@/lib/retention-notice";
import { trackRevenueTelemetry } from "@/lib/telemetry";

/** Tools whose primary output is text/data, not a downloadable file. */
const DATA_OUTPUT_TOOLS = new Set([
  "ocr",
  "barcode-read",
  "info",
  "histogram",
  "color-palette",
  "transcribe-audio",
  "extract-subtitles",
  "image-to-base64",
  "pdf-to-text",
  "pdf-metadata",
  "audio-metadata",
  "video-metadata",
]);

/** Tools that produce multiple output files bundled as a ZIP. */
const MULTI_OUTPUT_TOOLS = new Set([
  "split",
  "favicon",
  "pdf-to-image",
  "video-to-frames",
  "split-audio",
  "split-csv",
]);

/** 파일 용량 압축·최적화 계열 도구 (결과가 원본보다 작아지지 않았을 때 안내 표시 대상) */
const COMPRESS_TOOLS = new Set([
  "compress",
  "compress-pdf",
  "compress-video",
  "optimize-for-web",
]);

interface ReviewPanelProps {
  filename: string;
  fileSize: number;
  fileType: string;
  originalSize: number;
  downloadUrl: string;
  onUndo: () => void;
  onStartOver: () => void;
  currentToolId: string;
  totalCount?: number;
  successCount?: number;
  failedCount?: number;
  engine?: string;
  duration?: string;
}

export function ReviewPanel({
  filename,
  fileSize,
  fileType,
  originalSize,
  downloadUrl,
  onUndo,
  onStartOver,
  currentToolId,
  totalCount,
  successCount,
  failedCount,
  engine,
  duration,
}: ReviewPanelProps) {
  const { t, locale } = useTranslation();
  const { authEnabled, isAuthenticated } = useAuth();
  const commonDict = useCommonDict();
  const compressNoShrinkNotice =
    commonDict.toolUi?.compressNoShrinkNotice ??
    getCommonDictForLocale("en").toolUi?.compressNoShrinkNotice ??
    "This file is already small, so it couldn't be made smaller.";
  const loginToSaveVaultNotice =
    commonDict.toolUi?.loginToSaveVault ??
    getCommonDictForLocale("en").toolUi?.loginToSaveVault ??
    "Log in to save to your vault.";
  const isGuestUser =
    authEnabled && !isAuthenticated && !localStorage.getItem("snapotter-token");
  const retentionNotice = useMemo(() => getRetentionNotice(locale), [locale]);
  const isServerOutput = Boolean(downloadUrl) && !downloadUrl.startsWith("blob:") && !downloadUrl.startsWith("data:");

  const isRemoveBg = currentToolId === "remove-background" || currentToolId === "remove-bg";
  const isLocalEngine = engine === "webgpu" || downloadUrl?.startsWith("blob:") || isRemoveBg;

  const isDataOutput = DATA_OUTPUT_TOOLS.has(currentToolId);
  const isMultiOutput = MULTI_OUTPUT_TOOLS.has(currentToolId);

  const sizeDelta = useMemo(() => {
    if (!originalSize || originalSize === 0) return 0;
    return Math.round((1 - fileSize / originalSize) * 100);
  }, [originalSize, fileSize]);


  const isPro = usePlanStore((s) => s.isPro);
  const setProModalOpen = usePlanStore((s) => s.setProModalOpen);
  const isAdFree = useWalletStore((s) => s.isAdFreeActive());

  const [adModalOpen, setAdModalOpen] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);

  const cleanFileType = useMemo(() => {
    if (!fileType) return "PNG";
    const cleaned = fileType.replace(/^\./, "").toUpperCase().trim();
    return /^[A-Z0-9]{2,5}$/.test(cleaned) ? cleaned : "PNG";
  }, [fileType]);

  const effectiveFilename = useMemo(() => {
    let name = filename?.trim() || "result";
    if (!name.includes(".")) {
      name = `${name}.${cleanFileType.toLowerCase()}`;
    }
    return name;
  }, [filename, cleanFileType]);

  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [downloadExpired, setDownloadExpired] = useState(false);

  const runDirectDownload = async () => {
    const status = await triggerDownload(downloadUrl, effectiveFilename);
    if (status === "expired") {
      setDownloadExpired(true);
      return;
    }
    if (status === "ok") {
      setDownloadExpired(false);
      handleModalDownloadComplete();
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3000);
    }
  };

  const handleDownload = () => {
    // 1. PRO 회원 또는 24시간 무광고 패스 활성 시 광고 완전 스킵 후 즉시 다운로드
    if (isPro || isAdFree) {
      void runDirectDownload();
      return;
    }
    // 2. 스마트 빈도 제어: 하루 첫 1~2회 무료 쾌속 다운로드 (모달 없이 0초 즉시 저장)
    if (shouldBypassAdForFrequency()) {
      void runDirectDownload();
      return;
    }
    // 3. 3회차 이상: 도구 맞춤형 스튜디오 파트너스 추천 모달 오픈 (파일은 백그라운드에서 즉시 다운로드 시작)
    setAdModalOpen(true);
  };

  const handleModalDownloadComplete = () => {
    import("@/lib/analytics").then(({ track }) => {
      track(ANALYTICS_EVENTS.RESULT_DOWNLOADED, {});
    });
    trackRevenueTelemetry({
      stream_type: "adsense_onsite",
      tool_id: currentToolId,
      slot_id: "review-panel-dock",
      amount_usd: 0, // TM-P0: 추정 수익 기록 금지 (다운로드 이벤트 수만 집계)
      meta: { fileSize, originalSize, duration, engine },
    });
  };

  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [guestSaveNotice, setGuestSaveNotice] = useState(false);

  const handleSaveToFiles = useCallback(async () => {
    // 비로그인 손님은 보관함에 저장하지 않고 로그인 안내 문구만 표시한다(버튼은 숨기지 않음).
    if (isGuestUser) {
      setGuestSaveNotice(true);
      return;
    }
    setGuestSaveNotice(false);
    setSaveStatus("saving");
    try {
      const res = await fetch(downloadUrl);
      if (res.status === 404 || res.status === 410) {
        setDownloadExpired(true);
        setSaveStatus("idle");
        return;
      }
      const blob = await res.blob();
      const saveName = effectiveFilename || filename || "result";
      const fileToSave = new File([blob], saveName, {
        type: blob.type || (saveName.endsWith(".zip") ? "application/zip" : fileType || "application/octet-stream"),
      });

      // 브라우저 보관함(IndexedDB)에 저장
      await saveVaultFiles([fileToSave]);

      setSaveStatus("saved");
    } catch {
      setSaveStatus("error");
      setTimeout(() => setSaveStatus("idle"), 3000);
    }
  }, [downloadUrl, filename, effectiveFilename, fileType, isGuestUser]);

  const hasBatchStats =
    totalCount != null && totalCount > 1 && successCount != null && failedCount != null;

  return (
    <div className="space-y-3.5">
      <div className="border-t border-slate-200/80 dark:border-slate-800" />

      {/* Swiss Bento Result Summary Card */}
      {/* Swiss Minimalist 1-Line Status Metric Strip (Zero Card Clutter, Zero Info Redundancy) */}
      <motion.div
        initial={{ opacity: 0, y: 3 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 450, damping: 25 }}
        className="flex items-center justify-between px-1 py-0.5 text-xs select-none"
      >
        {/* Left: Engine Status with Micro Pulse */}
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="relative flex h-2 w-2 shrink-0">
            <span
              className={cn(
                "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75",
                isLocalEngine ? "bg-emerald-500" : "bg-[#FF4200]",
              )}
            />
            <span
              className={cn(
                "relative inline-flex rounded-full h-2 w-2",
                isLocalEngine ? "bg-emerald-500" : "bg-[#FF4200]",
              )}
            />
          </span>
          <span className="text-[11.5px] font-bold text-slate-900 dark:text-white truncate">
            {isRemoveBg
              ? "브라우저 AI 배경 제거 완료"
              : isLocalEngine
                ? "브라우저 처리 완료"
                : t.toolPage.conversionComplete}
          </span>
        </div>

        {/* Right: Crisp Metrics (Duration / Ratio & Trust Tag) */}
        <div className="flex items-center gap-1.5 shrink-0">
          {duration && (
            <span className="text-[10.5px] font-mono font-bold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 px-1.5 py-0.5 rounded">
              {duration}
            </span>
          )}
          {sizeDelta > 0 && (
            <span className="text-[10px] font-mono font-extrabold text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded">
              {sizeDelta}% 절감
            </span>
          )}
          <span className="text-[9.5px] font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded">
            {isLocalEngine ? "브라우저 처리" : "고화질"}
          </span>
        </div>
      </motion.div>

      {/* 압축 계열 도구에서 결과가 원본보다 작아지지 않았을 때 안내 */}
      {!hasBatchStats &&
        COMPRESS_TOOLS.has(currentToolId) &&
        originalSize > 0 &&
        fileSize >= originalSize && (
          <p className="px-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
            {compressNoShrinkNotice}
          </p>
        )}

      {/* Batch partial failure summary */}
      {hasBatchStats && failedCount > 0 && (
        <div className="flex items-start gap-2 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200/80 p-2.5 text-xs">
          <AlertCircle className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <span className="text-amber-800 dark:text-amber-300 font-medium">
            {format(t.toolPage.batchPartialSuccess, {
              success: successCount,
              total: totalCount,
              failed: failedCount,
            })}
          </span>
        </div>
      )}

      {/* Data-output tools: results hint + secondary download */}
      {isDataOutput && (
        <>
          <div className="flex items-start gap-2 rounded-xl bg-muted/50 p-2.5 text-xs border border-border/80">
            <FileText className="h-3.5 w-3.5 text-muted-foreground shrink-0 mt-0.5" />
            <span className="text-muted-foreground">{t.toolPage.dataResultsHint}</span>
          </div>
          <button
            type="button"
            onClick={handleDownload}
            className="w-full text-center text-xs text-[#FF4200] hover:text-[#E03A00] underline underline-offset-2 font-medium"
          >
            {t.toolPage.downloadAsFile}
          </button>
        </>
      )}

      {/* Download Action Dock -- primary for non-data tools */}
      {!isDataOutput && (
        <div className="space-y-2">
          {/* Swiss Precision Ad-Free Pass Status Indicator (Zero Emoji, Clean Industrial Typo) */}
          {isAdFree && (
            <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 text-xs shadow-2xs">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="font-mono text-[9px] font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20 shrink-0">
                  PASS ACTIVE
                </span>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 shrink-0">
                  무광고 쾌속
                </span>
                <span className="text-[10.5px] font-mono text-slate-400 dark:text-slate-500 truncate">
                  ({useWalletStore.getState().getFormattedTimeRemaining() || "활성"})
                </span>
              </div>
              <button
                type="button"
                onClick={() => useWalletStore.getState().resetAdFreePass()}
                className="text-[10.5px] font-mono text-slate-400 hover:text-[#FF4200] dark:hover:text-[#FF5500] transition-colors cursor-pointer shrink-0 ml-2"
                title="광고 모달 테스트를 위해 패스를 초기화합니다"
              >
                [초기화]
              </button>
            </div>
          )}

          {/* Swiss Minimalist Flat Download Button (Zero 3D Gimmicks, Crisp Industrial Focus) */}
          <motion.button
            type="button"
            data-download-button
            whileTap={{ scale: 0.99 }}
            onClick={handleDownload}
            className={cn(
              "w-full py-2.5 sm:py-3 px-4 rounded-xl font-semibold text-xs sm:text-sm text-white flex items-center justify-center gap-2 cursor-pointer transition-all",
              downloadSuccess
                ? "bg-gradient-to-b from-emerald-600 to-emerald-700 border border-emerald-500/60 shadow-[0_2px_8px_-2px_rgba(16,185,129,0.3),inset_0_1px_0_rgba(255,255,255,0.2)]"
                : "bg-gradient-to-b from-[#FF5014] to-[#E53800] hover:from-[#FF5D24] hover:to-[#EB4109] active:from-[#E03600] active:to-[#CC3000] border border-[#FF6A38]/30 shadow-[0_2px_10px_-2px_rgba(255,66,0,0.28),inset_0_1px_0_rgba(255,255,255,0.22)]",
            )}
          >
            {downloadSuccess ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-white" />
            ) : (
              <Download className="h-4 w-4 shrink-0" />
            )}
            <span className="truncate tracking-tight font-bold">
              {downloadSuccess
                ? `다운로드 완료! (${effectiveFilename})`
                : isMultiOutput
                  ? `${t.toolPage.downloadAll} (ZIP, ${formatFileSize(fileSize)})`
                  : hasBatchStats && successCount != null && successCount > 1
                    ? `${format(t.toolPage.downloadFiles, { count: successCount })} (ZIP, ${formatFileSize(fileSize)})`
                    : `고화질 ${cleanFileType} 다운로드 (${formatFileSize(fileSize)})`}
            </span>
          </motion.button>

          {/* 만료된 다운로드 링크 감지 시 사용자 언어 안내 및 도구 페이지 복귀 버튼 */}
          {downloadExpired && (
            <div
              role="alert"
              className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/80 p-3 space-y-2 text-xs"
            >
              <div className="flex items-start gap-2">
                <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <p className="text-amber-900 dark:text-amber-200 font-medium leading-relaxed">
                  {retentionNotice.expiredMessage}
                </p>
              </div>
              <button
                type="button"
                onClick={onStartOver}
                className="w-full py-2 px-3 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs transition-colors cursor-pointer"
              >
                {retentionNotice.backToTool}
              </button>
            </div>
          )}

          {/* 서버 임시 결과 파일 1시간 자동 삭제 안내 */}
          {isServerOutput && !downloadExpired && (
            <p className="text-[11px] text-center text-slate-500 dark:text-slate-400 leading-relaxed px-1">
              {retentionNotice.autoDeleteHint}
            </p>
          )}

          {/* Secondary Actions: 2-Column Micro Bento Grid */}
          <div className="grid grid-cols-2 gap-2">
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setQrModalOpen(true)}
              className="group w-full py-2.5 px-2 rounded-xl bg-white dark:bg-slate-900/90 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all border border-slate-200/90 dark:border-slate-800 hover:border-[#FF4200]/40 cursor-pointer shadow-2xs"
            >
              <Smartphone className="h-3.5 w-3.5 text-[#FF4200] transition-transform group-hover:rotate-12 shrink-0" />
              <span className="truncate">스마트폰 QR 전송</span>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSaveToFiles}
              disabled={saveStatus === "saving" || saveStatus === "saved"}
              className={cn(
                "group w-full py-2.5 px-2 rounded-xl bg-white dark:bg-slate-900/90 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all border border-slate-200/90 dark:border-slate-800 cursor-pointer shadow-2xs disabled:opacity-50",
                saveStatus === "saved"
                  ? "text-emerald-600 dark:text-emerald-400 font-bold border-emerald-500/30"
                  : "text-slate-700 dark:text-slate-200 hover:border-[#FF4200]/40",
              )}
            >
              {saveStatus === "saved" ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
              ) : saveStatus === "saving" ? (
                <div className="h-3.5 w-3.5 border-1.5 border-current border-t-transparent rounded-full animate-spin shrink-0" />
              ) : (
                <FolderPlus className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400 group-hover:text-[#FF4200] transition-colors shrink-0" />
              )}
              <span className="truncate">
                {saveStatus === "saving"
                  ? t.common.saving
                  : saveStatus === "saved"
                    ? "저장 완료"
                    : "보관함에 저장"}
              </span>
            </motion.button>
          </div>
          {guestSaveNotice && (
            <p
              className="px-1 text-[11px] leading-relaxed text-amber-700 dark:text-amber-300"
              data-testid="guest-save-notice"
            >
              {loginToSaveVaultNotice}
            </p>
          )}
        </div>
      )}



      {/* Creator Recommended Pipelines (C2C Community Plaza Chaining) */}
      <div className="pt-1">
        <ToolCreatorPresetRecommendations toolId={currentToolId} />
      </div>

      <ToolFeedbackPrompt
        toolId={currentToolId}
        jobStatus={hasBatchStats && failedCount > 0 ? "failed" : "completed"}
        errorCategory={
          hasBatchStats && failedCount > 0
            ? classifyFeedbackError(t.toolPage.batchPartialSuccess)
            : undefined
        }
      />

      {/* Edit settings / New file -- side by side */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={onUndo}
          className="py-2 rounded-lg border border-border text-foreground hover:bg-muted text-xs font-medium"
        >
          {t.toolPage.adjustSettings}
        </button>
        <button
          type="button"
          onClick={onStartOver}
          className="py-2 rounded-lg border border-border text-muted-foreground hover:text-foreground hover:bg-muted text-xs font-medium"
        >
          {t.toolPage.newFile}
        </button>
      </div>

      {/* Back to Tools -- subtle link, hidden since breadcrumb handles this */}
      <div className="flex justify-center">
        <Link
          to="/"
          className="text-xs text-muted-foreground/60 hover:text-muted-foreground flex items-center gap-1"
        >
          <ArrowLeft className="h-3 w-3" />
          {t.toolPage.backToTools}
        </Link>
      </div>

      {/* Value-Exchange 3-second Ad Loading Modal */}
      <AdLoadingModal
        open={adModalOpen}
        toolId={currentToolId}
        minDurationMs={3000}
        downloadUrl={downloadUrl}
        downloadName={effectiveFilename}
        onDismiss={() => setAdModalOpen(false)}
        onDownloadComplete={handleModalDownloadComplete}
        onDownloadExpired={() => setDownloadExpired(true)}
        onProClick={() => setProModalOpen(true)}
      />

      {/* Mobile QR Transfer Modal */}
      <MobileQrModal
        open={qrModalOpen}
        onClose={() => setQrModalOpen(false)}
        downloadUrl={downloadUrl}
        filename={effectiveFilename}
      />
    </div>
  );
}
