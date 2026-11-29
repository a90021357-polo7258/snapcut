import { Aperture, Camera, Download, Sparkles } from "lucide-react";
import { useState } from "react";
import { ProgressCard } from "@/components/common/progress-card";
import { useTranslation } from "@/contexts/i18n-context";
import { useToolProcessor } from "@/hooks/use-tool-processor";
import { format } from "@/lib/format";
import { useFileStore } from "@/stores/file-store";

type OutputFormat = "png" | "webp";
type BokehStyle = "optical" | "creamy" | "tiltshift";

interface AperturePreset {
  label: string;
  fStop: string;
  value: number;
  desc: string;
}

const APERTURE_PRESETS: AperturePreset[] = [
  { label: "f/1.4", fStop: "f/1.4", value: 85, desc: "시네마틱 대구경" },
  { label: "f/2.0", fStop: "f/2.0", value: 65, desc: "감성 스튜디오" },
  { label: "f/2.8", fStop: "f/2.8", value: 45, desc: "내추럴 인물" },
  { label: "f/4.0", fStop: "f/4.0", value: 25, desc: "마일드 심도" },
];

export function BlurBackgroundSettings() {
  const { t } = useTranslation();
  const { files } = useFileStore();
  const { processFiles, processAllFiles, processing, error, downloadUrl, progress } =
    useToolProcessor("blur-background");

  const [intensity, setIntensity] = useState(85);
  const [feather, setFeather] = useState(2);
  const [bokehStyle, setBokehStyle] = useState<BokehStyle>("optical");
  const [outputFormat, setOutputFormat] = useState<OutputFormat>("png");

  const ts = t.toolSettings["blur-background"] || {
    intensity: "블러 강도",
    progressLabel: "AI 배경 블러 처리 중...",
    submit: "배경 블러 적용하기",
    submitBatch: "{count}개 일괄 블러 처리",
  };
  const hasFile = files.length > 0;
  const hasMultiple = files.length > 1;

  const handleProcess = () => {
    const settings = { intensity, feather, style: bokehStyle, format: outputFormat };
    if (hasMultiple) {
      processAllFiles(files, settings);
    } else {
      processFiles(files, settings);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleProcess();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* 1. Aperture f-stop Presets */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <Aperture className="w-3.5 h-3.5 text-primary" />
            조리개 보케 프리셋 (Aperture)
          </label>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-primary/10 text-primary font-bold">
            심도 {intensity}%
          </span>
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {APERTURE_PRESETS.map((preset) => (
            <button
              key={preset.fStop}
              type="button"
              onClick={() => setIntensity(preset.value)}
              className={`flex flex-col items-center justify-center p-2 rounded-lg border text-center transition-all ${
                Math.abs(intensity - preset.value) <= 5
                  ? "border-primary bg-primary/15 text-primary shadow-sm ring-1 ring-primary/40 font-bold"
                  : "border-border/70 bg-card/60 text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              <span className="font-mono text-xs font-black">{preset.label}</span>
              <span className="text-[9px] scale-90 mt-0.5 text-muted-foreground">{preset.desc}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 2. Intensity Slider */}
      <div className="p-3 rounded-xl bg-muted/40 border border-border/50 space-y-1.5">
        <div className="flex items-center justify-between text-xs font-medium">
          <label htmlFor="blur-bg-intensity" className="flex items-center gap-1.5">
            <Camera className="w-3.5 h-3.5 text-muted-foreground" />
            {ts.intensity || "블러 강도"}
          </label>
          <span className="font-mono font-bold text-primary">{intensity}%</span>
        </div>
        <input
          id="blur-bg-intensity"
          data-testid="blur-bg-intensity"
          type="range"
          min={1}
          max={100}
          value={intensity}
          onChange={(e) => setIntensity(Number(e.target.value))}
          className="w-full accent-primary h-1.5 bg-muted rounded-lg cursor-pointer"
        />
      </div>

      {/* 3. Bokeh Optical Styles */}
      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          보케 광학 렌즈 스타일
        </label>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { id: "optical", label: "원형 광학 보케", desc: "빛망울 강조" },
            { id: "creamy", label: "소프트 가우시안", desc: "부드러운 스튜디오" },
            { id: "tiltshift", label: "틸트시프트", desc: "미니어처 심도" },
          ].map((style) => (
            <button
              key={style.id}
              type="button"
              onClick={() => setBokehStyle(style.id as BokehStyle)}
              className={`p-2 rounded-lg border text-center transition-all flex flex-col items-center ${
                bokehStyle === style.id
                  ? "border-primary bg-primary/10 text-primary font-bold"
                  : "border-border text-muted-foreground hover:border-primary/40"
              }`}
            >
              <span className="text-xs">{style.label}</span>
              <span className="text-[9px] text-muted-foreground scale-90">{style.desc}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 4. Edge Feather */}
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label htmlFor="blur-bg-feather" className="text-xs font-medium text-foreground">
            피사체 외곽선 부드럽게 (Edge Feather)
          </label>
          <span className="text-xs font-mono text-muted-foreground tabular-nums">
            {feather === 0 ? "Off" : `${feather}px`}
          </span>
        </div>
        <input
          id="blur-bg-feather"
          data-testid="blur-bg-feather"
          type="range"
          min={0}
          max={20}
          value={feather}
          onChange={(e) => setFeather(Number(e.target.value))}
          className="w-full accent-primary h-1.5 bg-muted rounded-lg cursor-pointer"
        />
        <p className="mt-1 text-[11px] text-muted-foreground">
          인물 머리카락과 옷깃 경계면을 자연스럽게 블러 배경과 블렌딩합니다.
        </p>
      </div>

      {/* 5. Output Format */}
      <div>
        <p className="mb-1.5 text-xs font-medium text-foreground">내보내기 포맷 (Output Format)</p>
        <div className="grid grid-cols-2 gap-1.5">
          {(["png", "webp"] as const).map((fmt) => (
            <button
              key={fmt}
              type="button"
              data-testid={`blur-bg-format-${fmt}`}
              onClick={() => setOutputFormat(fmt)}
              className={`rounded-lg border py-2 px-2 text-xs font-medium uppercase transition-colors ${
                outputFormat === fmt
                  ? "border-primary bg-primary/10 text-primary font-bold shadow-sm"
                  : "border-border text-muted-foreground hover:border-primary/50"
              }`}
            >
              {fmt} (고화질)
            </button>
          ))}
        </div>
      </div>

      {/* Progress / Submit */}
      {processing && progress ? (
        <ProgressCard
          active={processing}
          phase={progress.phase === "idle" ? "uploading" : progress.phase}
          label={ts.progressLabel}
          stage={progress.stage}
          percent={progress.percent}
          elapsed={progress.elapsed}
        />
      ) : (
        <button
          type="submit"
          data-testid="blur-bg-submit"
          disabled={!hasFile || processing}
          className="bg-primary text-primary-foreground hover:bg-primary/90 disabled:bg-muted w-full rounded-lg py-2.5 px-4 text-sm font-semibold shadow-sm transition-all disabled:cursor-not-allowed"
        >
          {hasMultiple ? format(ts.submitBatch, { count: files.length }) : ts.submit}
        </button>
      )}

      {/* Error */}
      {error && (
        <div className="text-destructive rounded-md bg-red-50 p-3 text-sm dark:bg-red-950">
          {error}
        </div>
      )}

      {/* Download */}
      {/* Download is handled by ReviewPanel below for unified action dock & ad modal */}
    </form>
  );
}

