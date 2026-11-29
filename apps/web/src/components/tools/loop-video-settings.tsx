import { useState } from "react";
import { ProgressCard } from "@/components/common/progress-card";
import { useTranslation } from "@/contexts/i18n-context";
import { useToolProcessor } from "@/hooks/use-tool-processor";
import { format } from "@/lib/format";
import { useFileStore } from "@/stores/file-store";
import { Repeat, Zap } from "lucide-react";

const LOOP_PRESETS = [
  { label: "2회 반복 (2x)", count: 2 },
  { label: "3회 반복 (3x)", count: 3 },
  { label: "5회 반복 (5x)", count: 5 },
  { label: "10회 반복 (10x)", count: 10 },
];

export function LoopVideoSettings() {
  const { t } = useTranslation();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const s = (t.toolSettings as any)?.["loop-video"] ?? {
    hint: "비디오를 반복 재생 가능한 고화질 루프 비디오로 변환합니다.",
    submit: "루프 비디오 생성",
    submitBatch: "{count}개 파일 일괄 처리",
    progressLabel: "루프 비디오 처리 중...",
  };
  const { files } = useFileStore();
  const { processFiles, processAllFiles, processing, error, progress } =
    useToolProcessor("loop-video");

  const [loopCount, setLoopCount] = useState<number>(2);

  const hasFile = files.length > 0;
  const hasMultiple = files.length > 1;

  const handleProcess = () => {
    const settings = { loopCount };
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
          <Repeat className="w-3.5 h-3.5 text-primary" />
          <span>반복 재생 횟수 (Loop Count)</span>
        </div>
        <p className="text-[11px] text-muted-foreground leading-relaxed">{s.hint}</p>
      </div>

      {/* 프리셋 버튼 그룹 */}
      <div className="grid grid-cols-2 gap-2">
        {LOOP_PRESETS.map((p) => {
          const isSelected = loopCount === p.count;
          return (
            <button
              key={p.count}
              type="button"
              onClick={() => setLoopCount(p.count)}
              className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium border transition-all duration-150 ${
                isSelected
                  ? "bg-primary/10 border-primary text-primary font-semibold shadow-sm"
                  : "bg-background border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
              }`}
            >
              <span>{p.label}</span>
              {isSelected && <Zap className="w-3 h-3 text-primary fill-primary" />}
            </button>
          );
        })}
      </div>

      {/* 슬라이더 수치 직접 조절 */}
      <div className="space-y-2 bg-muted/30 p-3 rounded-lg border border-border/50">
        <div className="flex justify-between items-center text-xs">
          <span className="text-muted-foreground font-medium">상세 루프 조절</span>
          <span className="font-bold text-primary px-2 py-0.5 bg-primary/10 rounded">
            {loopCount}회 반복
          </span>
        </div>
        <input
          type="range"
          min={1}
          max={20}
          step={1}
          value={loopCount}
          onChange={(e) => setLoopCount(Number(e.target.value))}
          className="w-full accent-primary cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-muted-foreground">
          <span>1회 (원본)</span>
          <span>10회</span>
          <span>20회</span>
        </div>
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
          label={s.progressLabel}
          stage={progress.stage}
          percent={progress.percent}
          elapsed={progress.elapsed}
        />
      ) : (
        <button
          type="button"
          data-testid="loop-video-submit"
          onClick={handleProcess}
          disabled={!hasFile || processing}
          className="w-full py-3 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Repeat className="w-4 h-4" />
          <span>{hasMultiple ? format(s.submitBatch, { count: files.length }) : s.submit}</span>
        </button>
      )}
    </div>
  );
}
