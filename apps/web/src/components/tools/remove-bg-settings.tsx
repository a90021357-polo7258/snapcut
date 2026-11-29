import {
  ChevronDown,
  ChevronRight,
  Cpu,
  ImageIcon,
  Package,
  ShieldCheck,
  Upload,
  User,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ProgressCard } from "@/components/common/progress-card";
import { useTranslation } from "@/contexts/i18n-context";
import { useHybridCutout } from "@/hooks/use-hybrid-cutout";
import { useToolProcessor } from "@/hooks/use-tool-processor";
import { formatHeaders } from "@/lib/api";
import { triggerDownload } from "@/lib/download";
import { format } from "@/lib/format";
import { useFileStore } from "@/stores/file-store";

type SubjectType = "people" | "products" | "general";
type Quality = "fast" | "balanced" | "best" | "ultra";
type BackgroundType = "transparent" | "color" | "gradient" | "image";

type BgModel =
  | "birefnet-general"
  | "birefnet-general-lite"
  | "birefnet-hr-matting"
  | "birefnet-matting"
  | "birefnet-portrait"
  | "u2net";

const MODEL_MAP: Record<SubjectType, Partial<Record<Quality, BgModel>>> = {
  people: {
    fast: "u2net",
    balanced: "birefnet-portrait",
    best: "birefnet-matting",
    ultra: "birefnet-hr-matting",
  },
  products: { fast: "u2net", balanced: "birefnet-general-lite", best: "birefnet-general" },
  general: { fast: "u2net", balanced: "birefnet-general-lite", best: "birefnet-general" },
};

const SUBJECT_OPTIONS: { value: SubjectType; label: string; icon: typeof User }[] = [
  { value: "people", label: "People", icon: User },
  { value: "products", label: "Products", icon: Package },
  { value: "general", label: "General", icon: ImageIcon },
];

const ALL_QUALITY_OPTIONS: { value: Quality; label: string; peopleOnly?: boolean }[] = [
  { value: "fast", label: "Fast" },
  { value: "balanced", label: "HD" },
  { value: "best", label: "Max" },
  { value: "ultra", label: "Ultra", peopleOnly: true },
];

const COLOR_PRESETS = [
  { color: "#FFFFFF", label: "White" },
  { color: "#000000", label: "Black" },
  { color: "#FF0000", label: "Red" },
  { color: "#00FF00", label: "Green" },
  { color: "#0000FF", label: "Blue" },
];

const GRADIENT_PRESETS = [
  { color1: "#667eea", color2: "#764ba2", label: "Purple" },
  { color1: "#f093fb", color2: "#f5576c", label: "Pink" },
  { color1: "#4facfe", color2: "#00f2fe", label: "Blue" },
  { color1: "#43e97b", color2: "#38f9d7", label: "Green" },
  { color1: "#fa709a", color2: "#fee140", label: "Sunset" },
  { color1: "#a18cd1", color2: "#fbc2eb", label: "Lavender" },
];

// ── Section label ──

function SectionLabel({ children, badge }: { children: React.ReactNode; badge?: string }) {
  return (
    <div className="flex items-center justify-between pt-1 pb-0.5">
      <div className="flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-primary/70" />
        <p className="text-[11px] font-bold uppercase tracking-wider text-foreground/80 font-mono">
          {children}
        </p>
      </div>
      {badge && (
        <span className="text-[10px] font-semibold text-primary px-1.5 py-0.2 rounded bg-primary/10 border border-primary/20">
          {badge}
        </span>
      )}
    </div>
  );
}

// ── Shared controls (used by both standalone page and pipeline steps) ──

export interface RemoveBgControlsProps {
  settings: Record<string, unknown>;
  onChange: (settings: Record<string, unknown>) => void;
}

export function RemoveBgControls({ settings, onChange }: RemoveBgControlsProps) {
  const { t } = useTranslation();
  const [subject, setSubject] = useState<SubjectType>("people");
  const [quality, setQuality] = useState<Quality>("balanced");
  const [isPassport, setIsPassport] = useState(true);

  // Background
  const [bgType, setBgType] = useState<BackgroundType>("transparent");
  const [bgColor, setBgColor] = useState("#FFFFFF");
  const [gradColor1, setGradColor1] = useState("#667eea");
  const [gradColor2, setGradColor2] = useState("#764ba2");
  const [gradAngle, setGradAngle] = useState(180);
  const [bgImageFile, setBgImageFile] = useState<File | null>(null);

  // Effects
  const [blurEnabled, setBlurEnabled] = useState(false);
  const [blurIntensity, setBlurIntensity] = useState(50);
  const [shadowEnabled, setShadowEnabled] = useState(false);
  const [shadowOpacity, setShadowOpacity] = useState(35);

  // Post-processing
  const [edgeRefine, setEdgeRefine] = useState(0);
  const [decontaminate, setDecontaminate] = useState(false);

  // Output
  const [outputFormat, setOutputFormat] = useState<"png" | "webp" | "avif">("png");

  // Expandable sections
  const [effectsOpen, setEffectsOpen] = useState(false);

  // Seed local state from preloaded settings exactly once. Pipeline steps (e.g.
  // a template) mount this control with non-default settings; without seeding,
  // the emit effect below would overwrite them with the hardcoded defaults.
  // Mirrors the initializedRef pattern in resize-settings / convert-settings.
  const initializedRef = useRef(false);
  useEffect(() => {
    if (!settings || initializedRef.current) return;
    initializedRef.current = true;
    if (settings.backgroundType != null) setBgType(settings.backgroundType as BackgroundType);
    if (settings.backgroundColor != null) setBgColor(String(settings.backgroundColor));
    if (settings.gradientColor1 != null) setGradColor1(String(settings.gradientColor1));
    if (settings.gradientColor2 != null) setGradColor2(String(settings.gradientColor2));
    if (settings.gradientAngle != null) setGradAngle(Number(settings.gradientAngle));
    if (settings.blurEnabled != null) setBlurEnabled(Boolean(settings.blurEnabled));
    if (settings.blurIntensity != null) setBlurIntensity(Number(settings.blurIntensity));
    if (settings.shadowEnabled != null) setShadowEnabled(Boolean(settings.shadowEnabled));
    if (settings.shadowOpacity != null) setShadowOpacity(Number(settings.shadowOpacity));
    if (settings.edgeRefine != null) setEdgeRefine(Number(settings.edgeRefine));
    if (settings.decontaminate != null) setDecontaminate(Boolean(settings.decontaminate));
    if (settings.outputFormat != null)
      setOutputFormat(settings.outputFormat as "png" | "webp" | "avif");
    // Reveal the effects section when any seeded effect is active so the
    // preloaded values are immediately visible (and adjustable).
    if (
      settings.blurEnabled ||
      settings.shadowEnabled ||
      settings.edgeRefine ||
      settings.decontaminate
    ) {
      setEffectsOpen(true);
    }
  }, [settings]);

  // Filter quality options based on subject (Ultra only for People)
  const qualityOptions = ALL_QUALITY_OPTIONS.filter(
    (opt) => !opt.peopleOnly || subject === "people",
  );

  // If switching away from People while on Ultra, fall back to Best
  const effectiveQuality = quality === "ultra" && subject !== "people" ? "best" : quality;

  const model =
    isPassport && subject === "people"
      ? "birefnet-portrait"
      : MODEL_MAP[subject][effectiveQuality] || "birefnet-general";

  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  });

  // Sync settings on every control change
  useEffect(() => {
    const next: Record<string, unknown> = { model, backgroundType: bgType };

    if (bgType === "color") next.backgroundColor = bgColor;
    if (bgType === "gradient") {
      next.gradientColor1 = gradColor1;
      next.gradientColor2 = gradColor2;
      next.gradientAngle = gradAngle;
    }

    // Blur: enabled as effect on transparent bg means "blur original background"
    if (blurEnabled) {
      next.blurEnabled = true;
      next.blurIntensity = blurIntensity;
    }
    if (shadowEnabled) {
      next.shadowEnabled = true;
      next.shadowOpacity = shadowOpacity;
    }

    // Pass bgImageFile reference for the standalone wrapper to include in FormData
    if (bgType === "image" && bgImageFile) {
      next._bgImageFile = bgImageFile;
    }

    if (edgeRefine > 0) next.edgeRefine = edgeRefine;
    if (decontaminate) next.decontaminate = true;
    if (outputFormat !== "png") next.outputFormat = outputFormat;

    onChangeRef.current(next);
  }, [
    model,
    bgType,
    bgColor,
    gradColor1,
    gradColor2,
    gradAngle,
    bgImageFile,
    blurEnabled,
    blurIntensity,
    shadowEnabled,
    shadowOpacity,
    edgeRefine,
    decontaminate,
    outputFormat,
  ]);

  return (
    <div className="space-y-3.5">
      {/* Subject type */}
      <div>
        <SectionLabel badge="AI 인식">{t.toolSettings["remove-background"].subject}</SectionLabel>
        <div className="grid grid-cols-3 gap-2 mt-1.5">
          {SUBJECT_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            const isSelected = subject === opt.value;
            return (
              <motion.button
                key={opt.value}
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 450, damping: 25 }}
                onClick={() => {
                  setSubject(opt.value);
                  if (opt.value !== "people") setIsPassport(false);
                  else setIsPassport(true);
                }}
                className={`group relative flex flex-col items-center gap-1 py-1.5 px-1.5 rounded-xl border text-xs font-semibold transition-all overflow-hidden cursor-pointer ${
                  isSelected
                    ? "border-primary bg-primary/10 text-primary shadow-xs ring-1 ring-primary/30"
                    : "border-border/80 bg-background/60 hover:bg-muted/60 text-muted-foreground hover:text-foreground hover:border-border"
                }`}
              >
                {/* Spotlight subtle glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                <div
                  className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all ${
                    isSelected
                      ? "bg-primary text-primary-foreground shadow-2xs"
                      : "bg-muted/80 text-muted-foreground group-hover:text-foreground group-hover:scale-105"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                </div>
                <span className="tracking-tight text-[11px]">{opt.label}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Passport checkbox - only for people, default ON */}
      {subject === "people" && (
        <motion.label
          whileHover={{ scale: 1.01 }}
          className="flex items-center justify-between p-2 rounded-xl border border-primary/20 bg-primary/5 cursor-pointer select-none transition-colors hover:bg-primary/10"
        >
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-medium text-foreground">
              {t.toolSettings["remove-background"].passportIdPhoto}
            </span>
          </div>
          <input
            type="checkbox"
            checked={isPassport}
            onChange={(e) => setIsPassport(e.target.checked)}
            className="w-4 h-4 rounded border-border accent-primary cursor-pointer"
          />
        </motion.label>
      )}

      {/* Quality */}
      <div>
        <SectionLabel badge="해상도">{t.toolSettings["remove-background"].quality}</SectionLabel>
        <div className={`grid gap-1.5 mt-1.5 ${qualityOptions.length > 3 ? "grid-cols-4" : "grid-cols-3"}`}>
          {qualityOptions.map((opt) => {
            const isSelected = effectiveQuality === opt.value;
            return (
              <motion.button
                key={opt.value}
                type="button"
                whileHover={{ y: -1, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 450, damping: 25 }}
                onClick={() => setQuality(opt.value)}
                className={`py-1.5 px-1 rounded-lg border text-[11px] font-semibold tracking-tight transition-all cursor-pointer ${
                  isSelected
                    ? "border-primary bg-primary/10 text-primary shadow-2xs ring-1 ring-primary/30"
                    : "border-border/80 bg-background/50 text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                }`}
              >
                {opt.label}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Background */}
      <div>
        <SectionLabel badge="합성">{t.toolSettings["remove-background"].background}</SectionLabel>
        <div className="space-y-2.5 mt-1.5">
          {/* Type buttons */}
          <div className="grid grid-cols-4 gap-1.5">
            <BgTypeButton
              active={bgType === "transparent"}
              onClick={() => setBgType("transparent")}
              checkerboard
              label="Transparent"
            />
            <BgTypeButton
              active={bgType === "color"}
              onClick={() => setBgType("color")}
              color={bgColor}
              label="Color"
            />
            <BgTypeButton
              active={bgType === "gradient"}
              onClick={() => setBgType("gradient")}
              gradient={{ color1: gradColor1, color2: gradColor2 }}
              label="Gradient"
            />
            <BgTypeButton
              active={bgType === "image"}
              onClick={() => setBgType("image")}
              label="Image"
              isImage
            />
          </div>

          {/* Color options */}
          {bgType === "color" && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-2.5 rounded-xl border border-border/80 bg-background/50 space-y-2.5"
            >
              <div className="flex gap-2 items-center flex-wrap">
                {COLOR_PRESETS.map((preset) => (
                  <motion.button
                    key={preset.color}
                    type="button"
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setBgColor(preset.color)}
                    className={`w-6 h-6 rounded-full border-2 transition-shadow shadow-xs cursor-pointer ${
                      bgColor === preset.color
                        ? "border-primary ring-2 ring-primary/30 scale-110"
                        : "border-white/80 dark:border-slate-700"
                    }`}
                    style={{ backgroundColor: preset.color }}
                    title={preset.label}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-8 h-8 rounded-lg border border-border cursor-pointer p-0.5 bg-background"
                />
                <input
                  type="text"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  placeholder="#FFFFFF"
                  className="flex-1 px-2.5 py-1.5 rounded-lg border border-border bg-background text-xs font-mono text-foreground"
                />
              </div>
            </motion.div>
          )}

          {/* Gradient options */}
          {bgType === "gradient" && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-2.5 rounded-xl border border-border/80 bg-background/50 space-y-2.5"
            >
              <div className="flex gap-2 items-center flex-wrap">
                {GRADIENT_PRESETS.map((preset) => (
                  <motion.button
                    key={preset.label}
                    type="button"
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setGradColor1(preset.color1);
                      setGradColor2(preset.color2);
                    }}
                    className={`w-6 h-6 rounded-full border-2 transition-shadow shadow-xs cursor-pointer ${
                      gradColor1 === preset.color1 && gradColor2 === preset.color2
                        ? "border-primary ring-2 ring-primary/30 scale-110"
                        : "border-white/80 dark:border-slate-700"
                    }`}
                    style={{
                      background: `linear-gradient(180deg, ${preset.color1}, ${preset.color2})`,
                    }}
                    title={preset.label}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={gradColor1}
                  onChange={(e) => setGradColor1(e.target.value)}
                  className="w-7 h-7 rounded-lg border border-border cursor-pointer p-0.5 bg-background"
                  title="Start color"
                />
                <span className="text-[11px] font-mono text-muted-foreground">→</span>
                <input
                  type="color"
                  value={gradColor2}
                  onChange={(e) => setGradColor2(e.target.value)}
                  className="w-7 h-7 rounded-lg border border-border cursor-pointer p-0.5 bg-background"
                  title="End color"
                />
              </div>
              <div className="pt-1">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[11px] text-muted-foreground font-medium">Direction</span>
                  <span className="text-[11px] font-mono text-foreground">{gradAngle}°</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={360}
                  value={gradAngle}
                  onChange={(e) => setGradAngle(Number(e.target.value))}
                  className="w-full mt-1 accent-primary"
                />
              </div>
            </motion.div>
          )}

          {/* Image upload */}
          {bgType === "image" && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-2 rounded-xl border border-border/80 bg-background/50"
            >
              {bgImageFile ? (
                <div className="flex items-center justify-between gap-2 text-xs p-1">
                  <span className="text-foreground truncate font-medium flex-1">{bgImageFile.name}</span>
                  <button
                    type="button"
                    onClick={() => setBgImageFile(null)}
                    className="text-xs text-destructive hover:underline shrink-0"
                  >
                    삭제
                  </button>
                </div>
              ) : (
                <label className="flex items-center justify-center gap-2 p-3 rounded-lg border border-dashed border-border/80 text-xs text-muted-foreground cursor-pointer hover:border-primary/60 hover:text-primary hover:bg-primary/5 transition-all">
                  <Upload className="h-4 w-4" />
                  <span>배경 이미지 파일 선택</span>
                  <input
                    type="file"
                    accept="image/*,.avif,.heic,.heif,.hif"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) setBgImageFile(file);
                    }}
                  />
                </label>
              )}
            </motion.div>
          )}
        </div>
      </div>

      {/* Output format */}
      <div>
        <SectionLabel badge="포맷">{t.toolSettings["remove-background"].outputFormat}</SectionLabel>
        <div className="grid grid-cols-3 gap-1.5 mt-1.5">
          {(["png", "webp", "avif"] as const).map((fmt) => (
            <motion.button
              key={fmt}
              type="button"
              whileHover={{ y: -1, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              data-testid={`remove-background-format-${fmt}`}
              aria-pressed={outputFormat === fmt}
              onClick={() => setOutputFormat(fmt)}
              className={`py-1.5 px-1.5 rounded-lg border text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                outputFormat === fmt
                  ? "border-primary bg-primary/10 text-primary shadow-2xs ring-1 ring-primary/30"
                  : "border-border/80 bg-background/50 text-muted-foreground hover:bg-muted/50 hover:text-foreground"
              }`}
            >
              {fmt}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Effects */}
      <div className="pt-1">
        <button
          type="button"
          onClick={() => setEffectsOpen(!effectsOpen)}
          className="flex items-center justify-between py-2 px-3 rounded-xl border border-border/80 bg-muted/30 hover:bg-muted/60 text-xs font-semibold text-foreground/80 w-full transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-1.5">
            {effectsOpen ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
            <span>상세 효과 (그림자 / 블러 / 스무딩)</span>
          </div>
          {(blurEnabled || shadowEnabled || edgeRefine > 0 || decontaminate) && (
            <span className="text-primary text-[10px] font-bold uppercase bg-primary/10 px-1.5 py-0.2 rounded border border-primary/20">
              Active
            </span>
          )}
        </button>

        {effectsOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="space-y-3 p-3 mt-1.5 rounded-xl border border-border/80 bg-background/40"
          >
            {/* Blur */}
            <div>
              <label className="flex items-center justify-between cursor-pointer text-xs">
                <span className="text-muted-foreground font-medium">
                  {t.toolSettings["remove-background"].blurBackground}
                </span>
                <input
                  type="checkbox"
                  checked={blurEnabled}
                  onChange={(e) => setBlurEnabled(e.target.checked)}
                  className="w-3.5 h-3.5 rounded border-border accent-primary cursor-pointer"
                />
              </label>
              {blurEnabled && (
                <div className="mt-2 ps-1">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-muted-foreground">강도</span>
                    <span className="font-mono text-foreground">{blurIntensity}</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={100}
                    value={blurIntensity}
                    onChange={(e) => setBlurIntensity(Number(e.target.value))}
                    className="w-full mt-1 accent-primary"
                  />
                </div>
              )}
            </div>

            {/* Shadow */}
            <div>
              <label className="flex items-center justify-between cursor-pointer text-xs">
                <span className="text-muted-foreground font-medium">
                  {t.toolSettings["remove-background"].addShadow}
                </span>
                <input
                  type="checkbox"
                  checked={shadowEnabled}
                  onChange={(e) => setShadowEnabled(e.target.checked)}
                  className="w-3.5 h-3.5 rounded border-border accent-primary cursor-pointer"
                />
              </label>
              {shadowEnabled && (
                <div className="mt-2 ps-1">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-muted-foreground">불투명도</span>
                    <span className="font-mono text-foreground">{shadowOpacity}%</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={100}
                    value={shadowOpacity}
                    onChange={(e) => setShadowOpacity(Number(e.target.value))}
                    className="w-full mt-1 accent-primary"
                  />
                </div>
              )}
            </div>

            {/* Edge smoothing */}
            <div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-muted-foreground font-medium">
                  {t.toolSettings["remove-background"].edgeSmoothing}
                </span>
                <span className="text-[11px] font-mono text-primary font-semibold">
                  {edgeRefine === 0
                    ? t.toolSettings["remove-background"].edgeSmoothingOff
                    : edgeRefine === 1
                      ? t.toolSettings["remove-background"].edgeSmoothingLight
                      : edgeRefine === 2
                        ? t.toolSettings["remove-background"].edgeSmoothingMedium
                        : t.toolSettings["remove-background"].edgeSmoothingStrong}
                </span>
              </div>
              <input
                type="range"
                data-testid="remove-background-edge-refine"
                min={0}
                max={3}
                step={1}
                value={edgeRefine}
                onChange={(e) => setEdgeRefine(Number(e.target.value))}
                className="w-full mt-1 accent-primary"
              />
            </div>

            {/* Color decontamination */}
            <div>
              <label className="flex items-center justify-between cursor-pointer text-xs">
                <span className="text-muted-foreground font-medium">
                  {t.toolSettings["remove-background"].colorDecontamination}
                </span>
                <input
                  type="checkbox"
                  data-testid="remove-background-decontaminate"
                  checked={decontaminate}
                  onChange={(e) => setDecontaminate(e.target.checked)}
                  className="w-3.5 h-3.5 rounded border-border accent-primary cursor-pointer"
                />
              </label>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

// ── Background type button ──

function BgTypeButton({
  active,
  onClick,
  label,
  color,
  gradient,
  checkerboard,
  isImage,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  color?: string;
  gradient?: { color1: string; color2: string };
  checkerboard?: boolean;
  isImage?: boolean;
}) {
  let swatchStyle: React.CSSProperties = {};
  if (checkerboard) {
    swatchStyle = {
      backgroundImage:
        "linear-gradient(45deg, #bbb 25%, transparent 25%), linear-gradient(-45deg, #bbb 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #bbb 75%), linear-gradient(-45deg, transparent 75%, #bbb 75%)",
      backgroundSize: "6px 6px",
      backgroundPosition: "0 0, 0 3px, 3px -3px, -3px 0px",
    };
  } else if (gradient) {
    swatchStyle = {
      background: `linear-gradient(180deg, ${gradient.color1}, ${gradient.color2})`,
    };
  } else if (color) {
    swatchStyle = { backgroundColor: color };
  }

  return (
    <motion.button
      type="button"
      whileHover={{ y: -1, scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`flex flex-col items-center gap-1 py-2 px-1 rounded-xl border text-[11px] font-medium transition-all cursor-pointer ${
        active
          ? "border-primary bg-primary/10 text-primary shadow-xs ring-1 ring-primary/30"
          : "border-border/80 bg-background/50 text-muted-foreground hover:bg-muted/50 hover:text-foreground"
      }`}
    >
      {isImage ? (
        <div className="w-5 h-5 rounded-md border border-border flex items-center justify-center bg-muted/50">
          <ImageIcon className="w-3.5 h-3.5" />
        </div>
      ) : (
        <span className="w-5 h-5 rounded-md border border-border/80 shadow-2xs shrink-0" style={swatchStyle} />
      )}
      <span className="truncate max-w-full">{label}</span>
    </motion.button>
  );
}

// ── Standalone tool page wrapper (two-phase flow) ──

interface RemoveBgSettingsProps {
  onBgPreview?: (state: import("@/components/common/image-viewer").BgPreviewState | null) => void;
}

export function RemoveBgSettings({ onBgPreview }: RemoveBgSettingsProps = {}) {
  const { t } = useTranslation();
  const { files } = useFileStore();
  const {
    processFiles,
    processAllFiles,
    processing,
    error,
    downloadUrl: serverDownloadUrl,
    originalSize,
    processedSize,
    progress,
  } = useToolProcessor("remove-background");

  const {
    executeCutout,
    isProcessing: hybridProcessing,
    progress: hybridProgressPercent,
    stage: hybridStage,
    activeEngine: _currentRunningEngine,
  } = useHybridCutout();

  const [activeEngineHUD, setActiveEngineHUD] = useState<"webgpu" | "server" | null>(null);
  const [hybridDuration, setHybridDuration] = useState<string | null>(null);
  const [localDownloadUrl, setLocalDownloadUrl] = useState<string | null>(null);

  const isActuallyProcessing = processing || hybridProcessing;
  const downloadUrl = localDownloadUrl || serverDownloadUrl;

  const [settings, setSettings] = useState<Record<string, unknown>>({});

  // Two-phase state: after Phase 1 (bg removal), store job info for Phase 2 (effects)
  const [bgJobId, setBgJobId] = useState<string | null>(null);
  const [bgFilename, setBgFilename] = useState<string | null>(null);
  const [bgOriginalUrl, setBgOriginalUrl] = useState<string | null>(null);
  const [_effectsDownloadUrl, setEffectsDownloadUrl] = useState<string | null>(null);
  const [applyingEffects, setApplyingEffects] = useState(false);
  const [effectsError, setEffectsError] = useState<string | null>(null);

  // Create a blob URL for the uploaded background image (for CSS preview)
  const [bgImageBlobUrl, setBgImageBlobUrl] = useState<string | null>(null);
  const bgImageFileRef = useRef<File | null>(null);
  useEffect(() => {
    const file = settings._bgImageFile as File | undefined;
    if (file && file !== bgImageFileRef.current) {
      bgImageFileRef.current = file;
      let revoke: (() => void) | null = null;

      const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
      const isHeic = ext === "heic" || ext === "heif" || ext === "hif";

      if (isHeic) {
        const formData = new FormData();
        formData.append("file", file);
        fetch("/api/v1/preview", {
          method: "POST",
          headers: formatHeaders(),
          body: formData,
        })
          .then((res) => (res.ok ? res.blob() : null))
          .then((blob) => {
            if (blob && bgImageFileRef.current === file) {
              const url = URL.createObjectURL(blob);
              revoke = () => URL.revokeObjectURL(url);
              setBgImageBlobUrl(url);
            }
          })
          .catch(() => {});
      } else {
        const url = URL.createObjectURL(file);
        revoke = () => URL.revokeObjectURL(url);
        setBgImageBlobUrl(url);
      }

      return () => revoke?.();
    }
    if (!file && bgImageFileRef.current) {
      bgImageFileRef.current = null;
      setBgImageBlobUrl(null);
    }
  }, [settings._bgImageFile]);

  const hasFile = files.length > 0;
  const bgRemoved = (bgJobId !== null || localDownloadUrl !== null) && !isActuallyProcessing;

  // Build CSS preview state from current settings and send to tool-page
  useEffect(() => {
    if (!bgRemoved || !onBgPreview) return;

    const bgType = (settings.backgroundType as string) || "transparent";
    const blurEnabled = settings.blurEnabled as boolean;
    const blurIntensity = (settings.blurIntensity as number) ?? 50;
    const shadowEnabled = settings.shadowEnabled as boolean;
    const shadowOpacity = (settings.shadowOpacity as number) ?? 35;

    if (!blurEnabled && !shadowEnabled && bgType === "transparent") {
      onBgPreview(null);
      return;
    }

    const preview: import("@/components/common/image-viewer").BgPreviewState = {};
    const sigma = 1 + (blurIntensity / 100) * 49;

    if (bgType === "image" && bgImageBlobUrl) {
      preview.backgroundSrc = bgImageBlobUrl;
      if (blurEnabled) {
        preview.backgroundBlur = `blur(${sigma}px)`;
      }
    } else if (blurEnabled && (bgType === "transparent" || bgType === "blur")) {
      preview.backgroundSrc = bgOriginalUrl || undefined;
      preview.backgroundBlur = `blur(${sigma}px)`;
    } else if (bgType === "color") {
      preview.containerBackground = (settings.backgroundColor as string) || "#FFFFFF";
    } else if (bgType === "gradient") {
      const c1 = (settings.gradientColor1 as string) || "#667eea";
      const c2 = (settings.gradientColor2 as string) || "#764ba2";
      const angle = (settings.gradientAngle as number) ?? 180;
      preview.containerBackground = `linear-gradient(${angle}deg, ${c1}, ${c2})`;
    } else {
      preview.showCheckerboard = true;
    }

    if (shadowEnabled) {
      const alpha = Math.round((shadowOpacity / 100) * 255)
        .toString(16)
        .padStart(2, "0");
      preview.dropShadow = `drop-shadow(0px 10px 15px #000000${alpha})`;
    }

    onBgPreview(preview);
  }, [
    bgRemoved,
    settings.backgroundType,
    settings.backgroundColor,
    settings.gradientColor1,
    settings.gradientColor2,
    settings.gradientAngle,
    settings.blurEnabled,
    settings.blurIntensity,
    settings.shadowEnabled,
    settings.shadowOpacity,
    bgOriginalUrl,
    bgImageBlobUrl,
    onBgPreview,
  ]);

  useEffect(() => {
    if (!bgRemoved && onBgPreview) onBgPreview(null);
  }, [bgRemoved, onBgPreview]);

  // Phase 1: Run AI background removal (지능형 하이브리드 라우팅)
  const handleRemoveBg = async () => {
    setBgJobId(null);
    setBgFilename(null);
    setBgOriginalUrl(null);
    setEffectsDownloadUrl(null);
    setLocalDownloadUrl(null);
    setActiveEngineHUD(null);
    setHybridDuration(null);

    if (files.length > 1) {
      setActiveEngineHUD("server");
      processAllFiles(files, settings);
      return;
    }

    const currentQuality = (settings.quality as Quality) || "balanced";
    const currentSubject = (settings.subject as SubjectType) || "people";

    if (currentQuality === "ultra") {
      setActiveEngineHUD("server");
      processFiles(files, { model: settings.model });
      return;
    }

    try {
      const result = await executeCutout(files[0], {
        quality: currentQuality,
        subject: currentSubject,
      });

      setLocalDownloadUrl(result.downloadUrl);
      setActiveEngineHUD(result.activeEngine);
      setHybridDuration(result.duration);

      const outputFilename = files[0].name.replace(/\.[^/.]+$/, "") + "_nobg.png";
      setBgFilename(outputFilename);

      const fileStore = useFileStore.getState();
      fileStore.updateEntry(fileStore.selectedIndex, {
        processedUrl: result.downloadUrl,
        processedFilename: outputFilename,
        status: "completed",
        processedSize: result.blob?.size || files[0].size,
        engine: result.activeEngine,
        duration: result.duration,
      });

      const origBlobUrl = URL.createObjectURL(files[0]);
      setBgOriginalUrl(origBlobUrl);

      if (result.activeEngine === "server") {
        const parts = result.downloadUrl.split("/");
        const jobId = parts[4];
        if (jobId) setBgJobId(jobId);
      } else {
        setBgJobId("local-webgpu");
      }
    } catch {
      setActiveEngineHUD("server");
      processFiles(files, { model: settings.model });
    }
  };

  useEffect(() => {
    if (!downloadUrl || processing) return;
    const parts = downloadUrl.split("/");
    const jobId = parts[4];
    const filename = decodeURIComponent(parts[5] || "");
    if (jobId && filename) {
      setBgJobId(jobId);
      const baseName = filename.replace(/_mask\.png$|_nobg\.png$/, "");
      setBgFilename(baseName || filename.replace(/\.[^.]+$/, ""));
      const origFilename = `${baseName || filename.replace(/\.[^.]+$/, "")}_original.png`;
      setBgOriginalUrl(`/api/v1/download/${jobId}/${encodeURIComponent(origFilename)}`);
    }
  }, [downloadUrl, processing]);

  const handleDownloadWithEffects = async () => {
    if (!bgJobId || !bgFilename) return;

    setApplyingEffects(true);
    try {
      const formData = new FormData();
      const effectSettings: Record<string, unknown> = {
        jobId: bgJobId,
        filename: `${bgFilename}.png`,
        backgroundType: settings.backgroundType,
        backgroundColor: settings.backgroundColor,
        gradientColor1: settings.gradientColor1,
        gradientColor2: settings.gradientColor2,
        gradientAngle: settings.gradientAngle,
        blurEnabled: settings.blurEnabled,
        blurIntensity: settings.blurIntensity,
        shadowEnabled: settings.shadowEnabled,
        shadowOpacity: settings.shadowOpacity,
        outputFormat: settings.outputFormat,
      };
      formData.append("settings", JSON.stringify(effectSettings));

      const bgImageFile = settings._bgImageFile as File | undefined;
      if (bgImageFile) {
        formData.append("backgroundImage", bgImageFile);
      }

      const headers = formatHeaders();
      const response = await fetch("/api/v1/tools/image/remove-background/effects", {
        method: "POST",
        headers,
        body: formData,
      });

      if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.details || body?.error || `Effects failed: ${response.status}`);
      }

      const result = await response.json();
      setEffectsDownloadUrl(result.downloadUrl);
      setEffectsError(null);

      const safeOutputName = bgFilename ? (bgFilename.includes(".") ? bgFilename : `${bgFilename}.png`) : "processed_nobg.png";
      triggerDownload(result.downloadUrl, safeOutputName);
    } catch (err) {
      setEffectsError(err instanceof Error ? err.message : "Effects processing failed");
    } finally {
      setApplyingEffects(false);
    }
  };

  const hasEffectsToApply =
    settings.blurEnabled ||
    settings.shadowEnabled ||
    ((settings.backgroundType as string) || "transparent") !== "transparent";

  return (
    <div className="space-y-4">
      <RemoveBgControls settings={settings} onChange={setSettings} />

      {/* Errors */}
      {error && (
        <div className="p-2.5 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-xs font-medium">
          {error}
        </div>
      )}
      {effectsError && (
        <div className="p-2.5 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-xs font-medium">
          {effectsError}
        </div>
      )}

      {/* Size info (only before ReviewPanel is active) */}
      {!bgRemoved && originalSize != null && processedSize != null && !processing && (
        <div className="flex items-center justify-between p-2.5 rounded-xl border border-border/80 bg-background/50 text-xs font-mono">
          <span className="text-muted-foreground">Original: {(originalSize / 1024).toFixed(1)} KB</span>
          <span className="text-foreground font-semibold">Processed: {(processedSize / 1024).toFixed(1)} KB</span>
        </div>
      )}

      {/* Phase 1: Remove Background button & Progress */}
      {isActuallyProcessing ? (
        <ProgressCard
          active={isActuallyProcessing}
          phase={hybridProcessing ? "processing" : progress.phase === "idle" ? "uploading" : progress.phase}
          label={
            hybridProcessing
              ? "브라우저 WebGPU AI 누끼 연산 중"
              : t.toolSettings["remove-background"].progressLabel
          }
          stage={hybridProcessing ? hybridStage : progress.stage}
          percent={hybridProcessing ? hybridProgressPercent : progress.percent}
          elapsed={progress.elapsed}
        />
      ) : !bgRemoved ? (
        <motion.button
          type="button"
          data-testid="remove-background-submit"
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 450, damping: 25 }}
          onClick={handleRemoveBg}
          disabled={!hasFile || isActuallyProcessing}
          className="relative group w-full py-3 px-4 rounded-xl font-bold text-sm text-white overflow-hidden shadow-md shadow-[#FF4200]/20 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-all"
        >
          {/* Signature Vibrant Orange Sunset Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FF5500] via-[#FF4200] to-[#E03A00] transition-transform duration-300 group-hover:scale-105" />
          {/* Subtle diagonal shine sweep on hover */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none" />

          <div className="relative flex items-center justify-center gap-2">
            <Zap className="h-4 w-4 fill-white/80" />
            <span>
              {files.length > 1
                ? format(t.toolSettings["remove-background"].submitBatch, { count: files.length })
                : t.toolSettings["remove-background"].submit}
            </span>
          </div>
        </motion.button>
      ) : null}



    </div>
  );
}
