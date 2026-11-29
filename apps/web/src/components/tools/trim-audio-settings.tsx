import { Minus, Plus, Scissors } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ProgressCard } from "@/components/common/progress-card";
import { useTranslation } from "@/contexts/i18n-context";
import { getCustomI18n } from "@/lib/custom-i18n";
import { useToolProcessor } from "@/hooks/use-tool-processor";
import { format } from "@/lib/format";
import { useFileStore } from "@/stores/file-store";
import { useTrimAudioStore } from "@/stores/trim-audio-store";

function formatSec(sec: number): string {
  if (isNaN(sec) || sec < 0) return "00:00.00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  const ms = Math.floor((sec % 1) * 100);
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}.${ms
    .toString()
    .padStart(2, "0")}`;
}

export function TrimAudioSettings() {
  const { t, locale } = useTranslation();
  const wfI18n = getCustomI18n(locale).audioWaveform;
  const s = t.toolSettings["trim-audio"];
  const { files } = useFileStore();
  const { processFiles, processAllFiles, processing, error, progress } =
    useToolProcessor("trim-audio");

  const {
    startS,
    endS,
    duration,
    setStartS,
    setEndS,
    applyPreset,
  } = useTrimAudioStore();

  const hasFile = files.length > 0;
  const hasMultiple = files.length > 1;
  const rangeValid = endS > startS;
  const selectedDuration = Math.max(0, endS - startS);

  const handleProcess = () => {
    const settings = { startS, endS };
    if (hasMultiple) {
      processAllFiles(files, settings);
    } else {
      processFiles(files, settings);
    }
  };

  return (
    <div className="space-y-4">
      {/* 정밀 시간 선택 패널 (Waveform 동기화) */}
      <div className="rounded-xl border border-slate-200/90 bg-slate-50/50 p-3 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-700 flex items-center gap-1.5">
            <Scissors className="h-3.5 w-3.5 text-amber-600" />
            {wfI18n.selectionTrim}
          </span>
          <span className="font-mono text-amber-700 font-bold bg-amber-500/15 px-2 py-0.5 rounded text-[11px]">
            {formatSec(selectedDuration)}
          </span>
        </div>

        {/* 시작 지점 (Start Time) */}
        <div>
          <div className="flex justify-between items-center text-xs text-muted-foreground mb-1">
            <label htmlFor="ta-start" className="font-medium text-slate-600">
              {s.start}
            </label>
            <span className="font-mono text-[11px] text-slate-500">
              {formatSec(startS)}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setStartS(Math.max(0, startS - 0.5))}
              className="px-2 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-mono text-slate-600 hover:bg-slate-100"
              title={wfI18n.nudgeBack}
            >
              -0.5s
            </button>
            <input
              id="ta-start"
              type="number"
              min={0}
              step={0.1}
              value={startS}
              onChange={(e) => setStartS(Number(e.target.value))}
              className="flex-1 px-2.5 py-1.5 rounded-lg border border-border bg-white text-sm font-mono text-foreground text-center"
            />
            <button
              type="button"
              onClick={() => setStartS(Math.min(endS - 0.1, startS + 0.5))}
              className="px-2 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-mono text-slate-600 hover:bg-slate-100"
              title={wfI18n.nudgeForward}
            >
              +0.5s
            </button>
          </div>
        </div>

        {/* 종료 지점 (End Time) */}
        <div>
          <div className="flex justify-between items-center text-xs text-muted-foreground mb-1">
            <label htmlFor="ta-end" className="font-medium text-slate-600">
              {s.end}
            </label>
            <span className="font-mono text-[11px] text-slate-500">
              {formatSec(endS)}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setEndS(Math.max(startS + 0.1, endS - 0.5))}
              className="px-2 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-mono text-slate-600 hover:bg-slate-100"
              title={wfI18n.nudgeBack}
            >
              -0.5s
            </button>
            <input
              id="ta-end"
              type="number"
              min={0}
              step={0.1}
              value={endS}
              onChange={(e) => setEndS(Number(e.target.value))}
              className="flex-1 px-2.5 py-1.5 rounded-lg border border-border bg-white text-sm font-mono text-foreground text-center"
            />
            <button
              type="button"
              onClick={() => setEndS(endS + 0.5)}
              className="px-2 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-mono text-slate-600 hover:bg-slate-100"
              title={wfI18n.nudgeForward}
            >
              +0.5s
            </button>
          </div>
          {!rangeValid && (
            <p className="text-[10px] text-amber-500 mt-1 font-medium">
              종료 시간은 시작 시간보다 커야 합니다
            </p>
          )}
        </div>
      </div>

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
          data-testid="trim-audio-submit"
          onClick={handleProcess}
          disabled={!hasFile || processing || !rangeValid}
          className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold shadow-sm transition-transform active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {hasMultiple ? format(s.submitBatch, { count: files.length }) : s.submit}
        </button>
      )}
    </div>
  );
}

export interface TrimAudioControlsProps {
  settings?: Record<string, unknown>;
  onChange?: (settings: Record<string, unknown>) => void;
}

export function TrimAudioControls({ settings: initial, onChange }: TrimAudioControlsProps) {
  const { t } = useTranslation();
  const s = t.toolSettings["trim-audio"];
  const [startS, setStartS] = useState(0);
  const [endS, setEndS] = useState(0);

  const initializedRef = useRef(false);
  useEffect(() => {
    if (!initial || initializedRef.current) return;
    initializedRef.current = true;
    if (initial.startS != null) setStartS(Number(initial.startS));
    if (initial.endS != null) setEndS(Number(initial.endS));
  }, [initial]);

  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  });
  useEffect(() => {
    onChangeRef.current?.({ startS, endS });
  }, [startS, endS]);

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="tap-start" className="text-xs text-muted-foreground">
          {s.start}
        </label>
        <input
          id="tap-start"
          type="number"
          min={0}
          step={0.1}
          value={startS}
          onChange={(e) => setStartS(Number(e.target.value))}
          className="w-full mt-0.5 px-2 py-1.5 rounded border border-border bg-background text-sm text-foreground"
        />
      </div>
      <div>
        <label htmlFor="tap-end" className="text-xs text-muted-foreground">
          {s.end}
        </label>
        <input
          id="tap-end"
          type="number"
          min={0}
          step={0.1}
          value={endS}
          onChange={(e) => setEndS(Number(e.target.value))}
          className="w-full mt-0.5 px-2 py-1.5 rounded border border-border bg-background text-sm text-foreground"
        />
      </div>
    </div>
  );
}
