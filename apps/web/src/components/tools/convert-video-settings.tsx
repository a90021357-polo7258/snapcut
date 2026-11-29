import { useEffect, useRef, useState } from "react";
import { ProgressCard } from "@/components/common/progress-card";
import {
  AdvancedSettingsAccordion,
  type VideoAdvancedValues,
} from "@/components/tools/advanced-settings-accordion";
import { useTranslation } from "@/contexts/i18n-context";
import { useToolProcessor } from "@/hooks/use-tool-processor";
import { format } from "@/lib/format";
import { useFileStore } from "@/stores/file-store";

type VideoFormat = "mp4" | "mov" | "webm";
type Quality = "high" | "balanced" | "small";

export function ConvertVideoSettings() {
  const { t } = useTranslation();
  const s = t.toolSettings["convert-video"];
  const { files } = useFileStore();
  const { processFiles, processAllFiles, processing, error, progress } =
    useToolProcessor("convert-video");

  const [outFormat, setOutFormat] = useState<VideoFormat>("mp4");
  const [quality, setQuality] = useState<Quality>("balanced");
  const [advSettings, setAdvSettings] = useState<VideoAdvancedValues>({
    codec: "h264",
    crf: 23,
    fps: "original",
    resolution: "original",
    audioChannels: "stereo",
  });

  const hasFile = files.length > 0;
  const hasMultiple = files.length > 1;

  // Sync advanced CRF slider with basic quality enum for zero-breaking backend compatibility
  const handleAdvancedChange = (val: VideoAdvancedValues) => {
    setAdvSettings(val);
    if (val.crf <= 20) {
      setQuality("high");
    } else if (val.crf <= 26) {
      setQuality("balanced");
    } else {
      setQuality("small");
    }
  };

  const handleProcess = () => {
    const settings = {
      ...advSettings,
      format: outFormat,
      quality,
    };
    if (hasMultiple) {
      processAllFiles(files, settings);
    } else {
      processFiles(files, settings);
    }
  };

  return (
    <div className="space-y-4">
      {/* ── 01. 기본 초간단 모드 (Standard Presets) ── */}
      <div className="rounded-xl border border-slate-200/90 bg-white p-3 space-y-3 shadow-xs">
        <div>
          <label htmlFor="cv-format" className="text-xs font-semibold text-slate-700">
            {s.format}
          </label>
          <select
            id="cv-format"
            value={outFormat}
            onChange={(e) => setOutFormat(e.target.value as VideoFormat)}
            className="w-full mt-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50/50 text-sm font-medium text-slate-800"
          >
            <option value="mp4">MP4 (H.264 · 모든 기기 호환)</option>
            <option value="mov">MOV (애플 QuickTime 고화질)</option>
            <option value="webm">WebM (웹/브라우저 초경량)</option>
          </select>
        </div>

        <div>
          <label htmlFor="cv-quality" className="text-xs font-semibold text-slate-700">
            {s.quality}
          </label>
          <select
            id="cv-quality"
            value={quality}
            onChange={(e) => {
              const q = e.target.value as Quality;
              setQuality(q);
              if (q === "high") setAdvSettings((prev) => ({ ...prev, crf: 18 }));
              if (q === "balanced") setAdvSettings((prev) => ({ ...prev, crf: 23 }));
              if (q === "small") setAdvSettings((prev) => ({ ...prev, crf: 28 }));
            }}
            className="w-full mt-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50/50 text-sm font-medium text-slate-800"
          >
            <option value="high">{s.high} (CRF 18 · 마스터링)</option>
            <option value="balanced">{s.balanced} (CRF 23 · 표준 권장)</option>
            <option value="small">{s.small} (CRF 28 · 고압축 절약)</option>
          </select>
        </div>
      </div>

      {/* ── 02. Convertio급 전문가 세부 옵션 아코디언 (Advanced Settings) ── */}
      <AdvancedSettingsAccordion
        type="video"
        videoValues={advSettings}
        onVideoChange={handleAdvancedChange}
      />

      {error && <p className="text-xs text-red-500">{error}</p>}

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
          data-testid="convert-video-submit"
          onClick={handleProcess}
          disabled={!hasFile || processing}
          className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold shadow-sm transition-transform active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {hasMultiple ? format(s.submitBatch, { count: files.length }) : s.submit}
        </button>
      )}
    </div>
  );
}

export interface ConvertVideoControlsProps {
  settings?: Record<string, unknown>;
  onChange?: (settings: Record<string, unknown>) => void;
}

export function ConvertVideoControls({ settings: initial, onChange }: ConvertVideoControlsProps) {
  const { t } = useTranslation();
  const s = t.toolSettings["convert-video"];
  const [outFormat, setOutFormat] = useState<VideoFormat>("mp4");
  const [quality, setQuality] = useState<Quality>("balanced");

  const initializedRef = useRef(false);
  useEffect(() => {
    if (!initial || initializedRef.current) return;
    initializedRef.current = true;
    if (initial.format != null) setOutFormat(initial.format as VideoFormat);
    if (initial.quality != null) setQuality(initial.quality as Quality);
  }, [initial]);

  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  });
  useEffect(() => {
    onChangeRef.current?.({ format: outFormat, quality });
  }, [outFormat, quality]);

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="cvp-format" className="text-xs text-muted-foreground">
          {s.format}
        </label>
        <select
          id="cvp-format"
          value={outFormat}
          onChange={(e) => setOutFormat(e.target.value as VideoFormat)}
          className="w-full mt-0.5 px-2 py-1.5 rounded border border-border bg-background text-sm text-foreground"
        >
          <option value="mp4">MP4</option>
          <option value="mov">MOV</option>
          <option value="webm">WebM</option>
        </select>
      </div>
      <div>
        <label htmlFor="cvp-quality" className="text-xs text-muted-foreground">
          {s.quality}
        </label>
        <select
          id="cvp-quality"
          value={quality}
          onChange={(e) => setQuality(e.target.value as Quality)}
          className="w-full mt-0.5 px-2 py-1.5 rounded border border-border bg-background text-sm text-foreground"
        >
          <option value="high">{s.high}</option>
          <option value="balanced">{s.balanced}</option>
          <option value="small">{s.small}</option>
        </select>
      </div>
    </div>
  );
}
