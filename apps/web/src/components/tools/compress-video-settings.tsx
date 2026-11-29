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

type Quality = "light" | "balanced" | "strong";
type Resolution = "original" | "1080p" | "720p" | "480p";

export function CompressVideoSettings() {
  const { t } = useTranslation();
  const s = t.toolSettings["compress-video"];
  const { files } = useFileStore();
  const { processFiles, processAllFiles, processing, error, progress } =
    useToolProcessor("compress-video");

  const [quality, setQuality] = useState<Quality>("balanced");
  const [resolution, setResolution] = useState<Resolution>("original");
  const [advSettings, setAdvSettings] = useState<VideoAdvancedValues>({
    codec: "h264",
    crf: 28,
    fps: "original",
    resolution: "original",
    audioChannels: "stereo",
  });

  const hasFile = files.length > 0;
  const hasMultiple = files.length > 1;
  const isLargeFile = files.some((f) => f.size > 1024 * 1024 * 1024); // 1GB+

  // Sync advanced settings with basic quality enum
  const handleAdvancedChange = (val: VideoAdvancedValues) => {
    setAdvSettings(val);
    setResolution(val.resolution);
    if (val.crf <= 23) {
      setQuality("light");
    } else if (val.crf <= 28) {
      setQuality("balanced");
    } else {
      setQuality("strong");
    }
  };

  const handleProcess = () => {
    const settings = {
      ...advSettings,
      quality,
      resolution,
    };
    if (hasMultiple) {
      processAllFiles(files, settings);
    } else {
      processFiles(files, settings);
    }
  };

  return (
    <div className="space-y-4">
      {/* ── 00. 1GB 초과 대용량 미디어 엔지니어링 가이드 (Zero Cheap Emoji, Swiss Precision) ── */}
      {isLargeFile && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-50/70 dark:bg-amber-950/20 p-3 text-amber-900 dark:text-amber-200 shadow-2xs space-y-1 select-none">
          <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            <span>LARGE MEDIA DETECTED (1GB+)</span>
          </div>
          <p className="text-xs font-bold text-amber-950 dark:text-amber-100">
            대용량 영상 감지 (인코딩 시간 소요 안내)
          </p>
          <p className="text-[11px] text-amber-800/90 dark:text-amber-300/80 leading-relaxed font-normal">
            선택된 파일이 브라우저 권장 규격(1GB 이하)을 초과한 전문가용 대용량 영상입니다. 인코딩에 수 분 이상 소요될 수 있으니 완료될 때까지 브라우저 창을 유지해 주세요.
          </p>
        </div>
      )}

      {/* ── 01. 기본 초간단 모드 (Standard Presets) ── */}
      <div className="rounded-xl border border-slate-200/90 bg-white p-3 space-y-3 shadow-xs">
        <div>
          <label htmlFor="cpv-quality" className="text-xs font-semibold text-slate-700">
            {s.quality}
          </label>
          <select
            id="cpv-quality"
            value={quality}
            onChange={(e) => {
              const q = e.target.value as Quality;
              setQuality(q);
              if (q === "light") setAdvSettings((p) => ({ ...p, crf: 23 }));
              if (q === "balanced") setAdvSettings((p) => ({ ...p, crf: 28 }));
              if (q === "strong") setAdvSettings((p) => ({ ...p, crf: 33 }));
            }}
            className="w-full mt-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50/50 text-sm font-medium text-slate-800"
          >
            <option value="light">{s.light} (CRF 23 · 원본 근접 고화질)</option>
            <option value="balanced">{s.balanced} (CRF 28 · 표준 균형 압축)</option>
            <option value="strong">{s.strong} (CRF 33 · 초경량 파일 용량)</option>
          </select>
        </div>

        <div>
          <label htmlFor="cpv-resolution" className="text-xs font-semibold text-slate-700">
            {s.resolution}
          </label>
          <select
            id="cpv-resolution"
            value={resolution}
            onChange={(e) => {
              const r = e.target.value as Resolution;
              setResolution(r);
              setAdvSettings((p) => ({ ...p, resolution: r }));
            }}
            className="w-full mt-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50/50 text-sm font-medium text-slate-800"
          >
            <option value="original">{s.original}</option>
            <option value="1080p">1080p Full HD</option>
            <option value="720p">720p HD</option>
            <option value="480p">480p SD</option>
          </select>
        </div>
      </div>

      {/* ── 02. Convertio급 전문가 세부 옵션 아코디언 (Advanced Settings) ── */}
      <AdvancedSettingsAccordion
        type="video"
        title="압축 세부 제어"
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
          data-testid="compress-video-submit"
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

export interface CompressVideoControlsProps {
  settings?: Record<string, unknown>;
  onChange?: (settings: Record<string, unknown>) => void;
}

export function CompressVideoControls({ settings: initial, onChange }: CompressVideoControlsProps) {
  const { t } = useTranslation();
  const s = t.toolSettings["compress-video"];
  const [quality, setQuality] = useState<Quality>("balanced");
  const [resolution, setResolution] = useState<Resolution>("original");

  const initializedRef = useRef(false);
  useEffect(() => {
    if (!initial || initializedRef.current) return;
    initializedRef.current = true;
    if (initial.quality != null) setQuality(initial.quality as Quality);
    if (initial.resolution != null) setResolution(initial.resolution as Resolution);
  }, [initial]);

  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  });
  useEffect(() => {
    onChangeRef.current?.({ quality, resolution });
  }, [quality, resolution]);

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="cpvp-quality" className="text-xs text-muted-foreground">
          {s.quality}
        </label>
        <select
          id="cpvp-quality"
          value={quality}
          onChange={(e) => setQuality(e.target.value as Quality)}
          className="w-full mt-0.5 px-2 py-1.5 rounded border border-border bg-background text-sm text-foreground"
        >
          <option value="light">{s.light}</option>
          <option value="balanced">{s.balanced}</option>
          <option value="strong">{s.strong}</option>
        </select>
      </div>
      <div>
        <label htmlFor="cpvp-resolution" className="text-xs text-muted-foreground">
          {s.resolution}
        </label>
        <select
          id="cpvp-resolution"
          value={resolution}
          onChange={(e) => setResolution(e.target.value as Resolution)}
          className="w-full mt-0.5 px-2 py-1.5 rounded border border-border bg-background text-sm text-foreground"
        >
          <option value="original">{s.original}</option>
          <option value="1080p">1080p</option>
          <option value="720p">720p</option>
          <option value="480p">480p</option>
        </select>
      </div>
    </div>
  );
}
