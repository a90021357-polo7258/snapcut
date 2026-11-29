import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Sparkles,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ProgressCard } from "@/components/common/progress-card";
import { useTranslation } from "@/contexts/i18n-context";
import { useToolProcessor } from "@/hooks/use-tool-processor";
import { format } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useFileStore } from "@/stores/file-store";

export const FONT_OPTIONS = [
  { value: "anton", label: "Impact / Anton" },
  { value: "arial-black", label: "Arial Black" },
  { value: "comic-sans", label: "Comic Sans" },
  { value: "montserrat", label: "Montserrat" },
  { value: "bebas-neue", label: "Bebas Neue" },
  { value: "permanent-marker", label: "Permanent Marker" },
  { value: "roboto", label: "Roboto Black" },
] as const;

export interface MemeGeneratorControlsProps {
  settings?: Record<string, unknown>;
  onChange?: (settings: Record<string, unknown>) => void;
}

export function MemeGeneratorControls({
  settings: initialSettings,
  onChange,
}: MemeGeneratorControlsProps) {
  const [topText, setTopText] = useState("WHEN CODE COMPILES ON FIRST TRY");
  const [bottomText, setBottomText] = useState("BUT YOU HAVE NO IDEA WHY");
  const [fontFamily, setFontFamily] = useState<string>("anton");
  const [fontSize, setFontSize] = useState<number>(0); // 0 = Auto
  const [textColor, setTextColor] = useState<string>("#FFFFFF");
  const [strokeColor, setStrokeColor] = useState<string>("#000000");
  const [textAlign, setTextAlign] = useState<"left" | "center" | "right">("center");
  const [allCaps, setAllCaps] = useState<boolean>(true);

  const initializedRef = useRef(false);
  useEffect(() => {
    if (!initialSettings || initializedRef.current) return;
    initializedRef.current = true;
    if (initialSettings.topText != null) setTopText(String(initialSettings.topText));
    if (initialSettings.bottomText != null) setBottomText(String(initialSettings.bottomText));
    if (initialSettings.fontFamily != null) setFontFamily(String(initialSettings.fontFamily));
    if (initialSettings.fontSize != null) setFontSize(Number(initialSettings.fontSize));
    if (initialSettings.textColor != null) setTextColor(String(initialSettings.textColor));
    if (initialSettings.strokeColor != null) setStrokeColor(String(initialSettings.strokeColor));
    if (initialSettings.textAlign != null) setTextAlign(initialSettings.textAlign as "left" | "center" | "right");
    if (initialSettings.allCaps != null) setAllCaps(Boolean(initialSettings.allCaps));
  }, [initialSettings]);

  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  });

  useEffect(() => {
    const formattedTop = allCaps ? topText.toUpperCase() : topText;
    const formattedBottom = allCaps ? bottomText.toUpperCase() : bottomText;

    onChangeRef.current?.({
      textLayout: "top-bottom",
      textBoxes: [
        { id: "top", text: formattedTop },
        { id: "bottom", text: formattedBottom },
      ],
      topText,
      bottomText,
      fontFamily,
      fontSize: fontSize > 0 ? fontSize : undefined,
      textColor,
      strokeColor,
      textAlign,
      allCaps,
    });
  }, [topText, bottomText, fontFamily, fontSize, textColor, strokeColor, textAlign, allCaps]);

  return (
    <div className="space-y-4">
      {/* Top Text Input */}
      <div>
        <label htmlFor="meme-top-text" className="text-xs font-medium text-muted-foreground block mb-1">
          상단 자막 (Top Text)
        </label>
        <input
          id="meme-top-text"
          type="text"
          value={topText}
          onChange={(e) => setTopText(e.target.value)}
          placeholder="상단에 들어갈 문구를 입력하세요"
          className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      {/* Bottom Text Input */}
      <div>
        <label htmlFor="meme-bottom-text" className="text-xs font-medium text-muted-foreground block mb-1">
          하단 자막 (Bottom Text)
        </label>
        <input
          id="meme-bottom-text"
          type="text"
          value={bottomText}
          onChange={(e) => setBottomText(e.target.value)}
          placeholder="하단에 들어갈 문구를 입력하세요"
          className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      {/* Font Selection */}
      <div>
        <label htmlFor="meme-font-picker" className="text-xs font-medium text-muted-foreground block mb-1">
          글꼴 (Font Family)
        </label>
        <select
          id="meme-font-picker"
          value={fontFamily}
          onChange={(e) => setFontFamily(e.target.value)}
          className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
        >
          {FONT_OPTIONS.map((f) => (
            <option key={f.value} value={f.value}>
              {f.label}
            </option>
          ))}
        </select>
      </div>

      {/* Font Size Slider */}
      <div>
        <div className="flex justify-between items-center mb-1">
          <label htmlFor="meme-font-size" className="text-xs font-medium text-muted-foreground">
            글자 크기 (Font Size)
          </label>
          <span className="text-xs font-mono font-bold text-foreground">
            {fontSize === 0 ? "자동 맞춤 (Auto)" : `${fontSize}px`}
          </span>
        </div>
        <input
          id="meme-font-size"
          type="range"
          min={0}
          max={120}
          step={2}
          value={fontSize}
          onChange={(e) => setFontSize(Number(e.target.value))}
          className="w-full accent-primary"
        />
      </div>

      {/* Text & Stroke Colors */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="meme-text-color" className="text-xs font-medium text-muted-foreground block mb-1">
            글자 색상
          </label>
          <div className="flex items-center gap-2">
            <input
              id="meme-text-color"
              type="color"
              value={textColor}
              onChange={(e) => setTextColor(e.target.value)}
              className="w-8 h-8 rounded border border-border shrink-0 cursor-pointer p-0.5 bg-background"
            />
            <input
              type="text"
              value={textColor}
              onChange={(e) => setTextColor(e.target.value)}
              className="w-full px-2 py-1.5 rounded border border-border bg-background text-xs font-mono text-foreground uppercase"
            />
          </div>
        </div>

        <div>
          <label htmlFor="meme-stroke-color" className="text-xs font-medium text-muted-foreground block mb-1">
            외곽선 색상
          </label>
          <div className="flex items-center gap-2">
            <input
              id="meme-stroke-color"
              type="color"
              value={strokeColor}
              onChange={(e) => setStrokeColor(e.target.value)}
              className="w-8 h-8 rounded border border-border shrink-0 cursor-pointer p-0.5 bg-background"
            />
            <input
              type="text"
              value={strokeColor}
              onChange={(e) => setStrokeColor(e.target.value)}
              className="w-full px-2 py-1.5 rounded border border-border bg-background text-xs font-mono text-foreground uppercase"
            />
          </div>
        </div>
      </div>

      {/* Alignment */}
      <div>
        <span className="text-xs font-medium text-muted-foreground block mb-1.5">텍스트 정렬</span>
        <div className="flex gap-1.5">
          {(["left", "center", "right"] as const).map((align) => {
            const Icon = align === "left" ? AlignLeft : align === "right" ? AlignRight : AlignCenter;
            return (
              <button
                key={align}
                type="button"
                onClick={() => setTextAlign(align)}
                className={cn(
                  "flex-1 py-2 rounded-lg flex items-center justify-center transition-all",
                  textAlign === align
                    ? "bg-primary text-primary-foreground shadow-sm font-bold"
                    : "bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80"
                )}
              >
                <Icon className="h-4 w-4" />
              </button>
            );
          })}
        </div>
      </div>

      {/* ALL CAPS Toggle */}
      <label className="flex items-center gap-2.5 text-xs font-medium text-foreground cursor-pointer select-none pt-1">
        <input
          type="checkbox"
          checked={allCaps}
          onChange={(e) => setAllCaps(e.target.checked)}
          className="w-4 h-4 rounded border-border text-primary focus:ring-primary/20 accent-primary"
        />
        <span>영문 대문자 강제 변환 (ALL CAPS)</span>
      </label>
    </div>
  );
}

export function MemeGeneratorSettings() {
  const { t } = useTranslation();
  const { files } = useFileStore();
  const {
    processFiles,
    processAllFiles,
    processing,
    error,
    downloadUrl,
    originalSize,
    processedSize,
    progress,
  } = useToolProcessor("meme-generator");

  const [settings, setSettings] = useState<Record<string, unknown>>({});

  const handleProcess = () => {
    if (files.length > 1) {
      processAllFiles(files, settings);
    } else {
      processFiles(files, settings);
    }
  };

  const hasFile = files.length > 0;

  return (
    <div className="space-y-4">
      <MemeGeneratorControls onChange={setSettings} />

      {error && (
        <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-xs leading-relaxed">
          {error}
        </div>
      )}

      {originalSize != null && processedSize != null && (
        <div className="text-xs text-muted-foreground space-y-1 bg-muted/40 p-3 rounded-xl border border-border/50">
          <div className="flex justify-between">
            <span>원본 크기:</span>
            <span className="font-mono font-medium">{(originalSize / 1024).toFixed(1)} KB</span>
          </div>
          <div className="flex justify-between text-foreground font-semibold">
            <span>생성 완료:</span>
            <span className="font-mono text-emerald-500">{(processedSize / 1024).toFixed(1)} KB</span>
          </div>
        </div>
      )}

      {processing ? (
        <ProgressCard
          active={processing}
          phase={progress.phase === "idle" ? "uploading" : progress.phase}
          label="고화질 밈 짤방 렌더링 중..."
          stage={progress.stage}
          percent={progress.percent}
          elapsed={progress.elapsed}
        />
      ) : (
        <button
          type="button"
          data-testid="meme-generator-submit"
          onClick={handleProcess}
          disabled={!hasFile || processing}
          className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-bold text-sm shadow-lg shadow-primary/20 hover:bg-primary/90 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2 transition-all"
        >
          <Sparkles className="h-4 w-4" />
          {files.length > 1 ? `선택된 ${files.length}개 짤방 일괄 생성` : "밈 짤방 생성하기"}
        </button>
      )}
    </div>
  );
}
