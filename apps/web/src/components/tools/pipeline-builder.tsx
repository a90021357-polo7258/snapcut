import {
  closestCenter,
  DndContext,
  type DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useMemo } from "react";
import { useCommonDict } from "@/i18n/use-common-dict";
import { getLocalizedPost, getLocalizedStepToolName } from "@/lib/community/community-i18n";
import { type Modality, PIPELINE_TEMPLATES, type PipelineTemplate, TOOLS } from "@snapotter/shared";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Compass,
  GripVertical,
  Medal,
  ShieldCheck,
  Sparkles,
  Trophy,
  Trash2,
  Workflow,
  X,
  Zap,
} from "lucide-react";
import { useTranslation } from "@/contexts/i18n-context";
import { Link } from "react-router-dom";
import { format } from "@/lib/format";
import { ICON_MAP } from "@/lib/icon-map";
import { computeStepWarnings, type StepWarning } from "@/lib/pipeline-compat";
import { getToolName } from "@/lib/tool-i18n";
import { cn } from "@/lib/utils";
import { useCommunityStore } from "@/stores/community-store";
import { translatePresetToStoreSteps } from "@/lib/community/fork-engine";
import { normalizeToolIdFor1351 } from "@/lib/community/snap-cut-adapter";
import { type PipelineStep, usePipelineStore } from "@/stores/pipeline-store";
import { PipelineStepSettings } from "./pipeline-step-settings";
import { getSettingsSummary } from "./pipeline-step-summary";

interface PipelineBuilderProps {
  steps: PipelineStep[];
  expandedStepId: string | null;
  uploadedModality?: Modality | null;
  onRemoveStep: (id: string) => void;
  onClearSteps?: () => void;
  onReorderSteps: (activeId: string, overId: string) => void;
  onUpdateSettings: (id: string, settings: Record<string, unknown>) => void;
  onToggleStep: (id: string | null) => void;
  onUseTemplate?: (template: PipelineTemplate) => void;
}

const MODALITY_LABEL_KO: Record<Modality, string> = {
  image: "이미지",
  document: "PDF",
  video: "동영상",
  audio: "오디오",
  file: "파일",
};

const MODALITY_LABEL_EN: Record<Modality, string> = {
  image: "Image",
  document: "PDF",
  video: "Video",
  audio: "Audio",
  file: "File",
};

function getModalityName(modality: Modality, locale: string): string {
  if (locale === "ko") {
    return MODALITY_LABEL_KO[modality] ?? modality;
  }
  return MODALITY_LABEL_EN[modality] ?? modality;
}

/* ------------------------------------------------------------------ */
/*  SortableStep                                                       */
/* ------------------------------------------------------------------ */

interface SortableStepProps {
  step: PipelineStep;
  index: number;
  isExpanded: boolean;
  warning?: StepWarning | null;
  onToggle: () => void;
  onRemove: () => void;
  onUpdateSettings: (settings: Record<string, unknown>) => void;
}

function SortableStep({
  step,
  index,
  isExpanded,
  warning,
  onToggle,
  onRemove,
  onUpdateSettings,
}: SortableStepProps) {
  const { t, locale } = useTranslation();
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: step.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const normalized = normalizeToolIdFor1351(step.toolId, step.settings);
  const tool = TOOLS.find((t) => t.id === step.toolId || t.id === normalized.toolId);
  if (!tool) return null;

  const Icon = (ICON_MAP[tool.icon] as React.ComponentType<{ className?: string }>) ?? Workflow;
  const summary = getSettingsSummary(tool.id, step.settings);

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "rounded-xl border bg-background overflow-hidden transition-all duration-200 shadow-2xs hover:shadow-xs",
        isDragging && "opacity-50",
        isExpanded ? "border-[#FF4200]/70 ring-1 ring-[#FF4200]/20" : "border-border/80 hover:border-slate-300 dark:hover:border-slate-700",
      )}
    >
      {/* Header row - click to expand/collapse */}
      {
        // biome-ignore lint/a11y/useKeyWithClickEvents: keyboard handled by dnd-kit attributes
        // biome-ignore lint/a11y/useSemanticElements: div with role=button avoids invalid nested <button> in HTML
        <div
          role="button"
          tabIndex={0}
          onClick={onToggle}
          className="flex items-center gap-2 p-3 w-full text-start cursor-pointer group select-none"
        >
          {/* Drag handle */}
          {
            // biome-ignore lint/a11y/noStaticElementInteractions: dnd-kit drag handle spreads its own event handlers
            <span
              {...attributes}
              {...listeners}
              className="cursor-grab active:cursor-grabbing p-1 rounded-md hover:bg-muted text-muted-foreground/60 hover:text-foreground transition-colors"
              onClick={(e) => e.stopPropagation()}
              onKeyDown={(e) => e.stopPropagation()}
            >
              <GripVertical className="h-4 w-4" />
            </span>
          }

          {/* Step number badge */}
          <span className="w-6 h-6 rounded-lg bg-[#FF4200]/10 text-[#FF4200] text-xs font-semibold flex items-center justify-center shrink-0 font-mono">
            {index + 1}
          </span>

          {/* Tool icon + name */}
          <Icon className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors shrink-0" />
          <span className="text-sm font-medium text-foreground group-hover:text-[#FF4200] transition-colors">
            {getToolName(t, tool.id, tool.name)}
          </span>

          {/* Modality mismatch warning */}
          {warning && (
            <span
              title={format(t.automate.modalityWarningTooltip, {
                expected: getModalityName(warning.expects, locale),
                received: getModalityName(warning.receives, locale),
              })}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-700 dark:text-amber-300 bg-amber-500/10 dark:bg-amber-500/15 border border-amber-500/25 dark:border-amber-500/30 px-2 py-0.5 rounded-md ms-1.5 shrink-0"
            >
              <AlertTriangle className="h-3 w-3 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>
                {t.automate.modalityWarning} ({getModalityName(warning.receives, locale)} ➔ {getModalityName(warning.expects, locale)})
              </span>
            </span>
          )}

          {/* Settings summary when collapsed */}
          {!isExpanded && summary && (
            <span className="text-xs text-muted-foreground truncate ms-1">{summary}</span>
          )}

          <span className="flex-1" />

          {/* Remove button with haptic rotation motion */}
          <motion.button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
            whileHover={{ scale: 1.15, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 450, damping: 25 }}
            title={t.automate.removeStep}
            className="p-1 rounded-lg text-muted-foreground/60 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
          >
            <X className="h-4 w-4" />
          </motion.button>
        </div>
      }
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="border-t border-border/80 overflow-hidden"
          >
            <div className="p-3.5 bg-muted/5 space-y-3">
              <PipelineStepSettings
                toolId={step.toolId}
                settings={step.settings}
                onChange={onUpdateSettings}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  PipelineBuilder                                                    */
/* ------------------------------------------------------------------ */

export function PipelineBuilder({
  steps,
  expandedStepId,
  uploadedModality,
  onRemoveStep,
  onClearSteps,
  onReorderSteps,
  onUpdateSettings,
  onToggleStep,
  onUseTemplate,
}: PipelineBuilderProps) {
  const { t } = useTranslation();
  const warnings = computeStepWarnings(
    steps.map((s) => s.toolId),
    uploadedModality ?? null,
  );
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      onReorderSteps(String(active.id), String(over.id));
    }
  }

  const { locale } = useTranslation();
  const isKo = !locale || locale === "ko" || locale.startsWith("ko-");
  const ad = useCommonDict().automate;
  const communityPresets = useCommunityStore((s) => s.presets);

  // 실시간 주간 베스트 TOP 3 산출 (커뮤니티 광장 공식 가중치: 복제수 * 2 + 좋아요수)
  const top3Presets = useMemo(() => {
    return [...communityPresets]
      .sort(
        (a, b) =>
          b.stats.runsCount * 2 +
          b.stats.likesCount -
          (a.stats.runsCount * 2 + a.stats.likesCount),
      )
      .slice(0, 3);
  }, [communityPresets]);

  if (steps.length === 0) {
    const TOP3_ICONS = [Trophy, Medal, Award];
    const TOP3_RANKS = isKo
      ? ["1위", "2위", "3위"]
      : (ad?.top3Packs?.map((p: { rank: string }) => p.rank) || ["#1", "#2", "#3"]);

    const TOOL_NAME_KO_MAP: Record<string, string> = {
      "aspect-ratio-crop": "종횡비 자르기",
      "resize-canvas": "캔버스 리사이즈",
      "compress-webp": "WebP 압축",
      "compress-jpeg": "JPEG 고화질 압축",
      "compress-png": "PNG 압축",
      "remove-background": "AI 누끼 제거",
      "remove-bg": "AI 누끼 제거",
      "ai-upscale-4x": "4K AI 업스케일",
      "ai-upscale": "AI 업스케일",
      crop: "자르기",
      resize: "리사이즈",
      compress: "용량 압축",
      convert: "포맷 변환",
      "strip-metadata": "EXIF 메타 제거",
      upscale: "AI 업스케일",
    };

    const displayedItems = top3Presets.length >= 3
      ? top3Presets.map((preset, index) => {
          const Icon = TOP3_ICONS[index] || Trophy;
          const localizedPreset = getLocalizedPost(preset, locale);
          const nodeSummary = preset.pipeline.nodes
            .map((n) =>
              isKo
                ? TOOL_NAME_KO_MAP[n.toolId] || n.toolNameKo || n.toolId
                : getLocalizedStepToolName(n.toolId, TOOL_NAME_KO_MAP[n.toolId] || n.toolNameKo || n.toolId, locale),
            )
            .join(" + ");

          return {
            id: preset.id,
            title: `${TOP3_RANKS[index]} · ${localizedPreset.title}`,
            desc: nodeSummary || localizedPreset.description,
            stepsCount: preset.pipeline.nodes.length,
            icon: Icon,
            onClick: () => {
              if (typeof window !== "undefined") {
                localStorage.setItem("snapcut_forked_from", preset.id);
                localStorage.setItem("snapcut_forked_author", preset.author.id);
              }
              const storeSteps = translatePresetToStoreSteps(preset);
              usePipelineStore.getState().loadSteps(storeSteps);
              const modality: Modality = preset.category === "video" ? "video" : preset.category === "document" ? "document" : "image";
              onUseTemplate?.({
                id: preset.id,
                name: preset.title,
                description: preset.description,
                modality,
                steps: storeSteps,
              } as PipelineTemplate);
            },
          };
        })
      : [
          {
            id: "web-optimize",
            title: isKo ? "1위 · 웹 고속 최적화 팩" : (ad?.top3Packs?.[0]?.title || "#1 · Web Speed Optimization Pack"),
            desc: isKo ? "FHD 리사이즈 + WebP 초경량 변환" : (ad?.top3Packs?.[0]?.desc || "FHD Resize + Ultra-light WebP Convert"),
            stepsCount: 2,
            icon: Trophy,
            onClick: () => {
              const tmpl = PIPELINE_TEMPLATES.find((t) => t.id === "web-optimize") ?? PIPELINE_TEMPLATES[0];
              onUseTemplate?.(tmpl);
            },
          },
          {
            id: "social-square",
            title: isKo ? "2위 · SNS 인스타 1:1 팩" : (ad?.top3Packs?.[1]?.title || "#2 · Social 1:1 Square Pack"),
            desc: isKo ? "1080px 정사각 리사이즈 + 고화질 압축" : (ad?.top3Packs?.[1]?.desc || "1080px Square Resize + High-Quality Compress"),
            stepsCount: 2,
            icon: Medal,
            onClick: () => {
              const tmpl = PIPELINE_TEMPLATES.find((t) => t.id === "social-square") ?? PIPELINE_TEMPLATES[1];
              onUseTemplate?.(tmpl);
            },
          },
          {
            id: "privacy-scrub",
            title: isKo ? "3위 · 개인정보 보호 팩" : (ad?.top3Packs?.[2]?.title || "#3 · Privacy Shield Pack"),
            desc: isKo ? "EXIF 메타데이터 제거 + 이미지 압축" : (ad?.top3Packs?.[2]?.desc || "Strip EXIF Metadata + Image Compress"),
            stepsCount: 2,
            icon: Award,
            onClick: () => {
              const tmpl = PIPELINE_TEMPLATES.find((t) => t.id === "privacy-scrub") ?? PIPELINE_TEMPLATES[2];
              onUseTemplate?.(tmpl);
            },
          },
        ];

    return (
      <div 
        className="flex flex-col items-center justify-center px-2 text-center select-none w-full"
      >
        <h3 className="text-sm font-bold text-foreground mb-1 tracking-tight">
          {isKo ? "파이프라인이 비어있습니다" : (ad?.emptyTitle || "Your pipeline is empty")}
        </h3>
        <p className="text-xs text-muted-foreground max-w-[320px] leading-relaxed mb-3">
          {isKo ? (
            <><strong className="text-foreground">좌측 도구 팔레트</strong>에서 도구를 클릭하거나, 아래의 <strong className="text-[#FF4200]">주간 베스트 TOP 3</strong>를 선택해 즉시 시작해보세요.</>
          ) : (
            ad?.emptySub || "Click a tool from the left palette or pick one of the Weekly Best TOP 3 packs below to get started."
          )}
        </p>

        {/* Quick Recommended Templates Bento Deck */}
        <div className="w-full max-w-[440px] space-y-1.5 text-start">
          <p className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400 px-1">
            {isKo ? "주간 베스트 TOP 3" : (ad?.weeklyTop3 || "Weekly Best TOP 3")}
          </p>
          <div className="grid grid-cols-1 gap-1.5">
            {displayedItems.map((rec) => {
              const Icon = rec.icon;
              return (
                <motion.button
                  key={rec.id}
                  type="button"
                  onClick={rec.onClick}
                  whileHover={{ scale: 1.01, y: -0.5 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 450, damping: 28 }}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 hover:border-[#FF4200]/50 hover:shadow-xs group transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-700/60 text-slate-700 dark:text-slate-300 group-hover:bg-orange-50 group-hover:text-[#FF4200] flex items-center justify-center shrink-0 border border-slate-200/60 dark:border-slate-600 transition-colors">
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-foreground group-hover:text-[#FF4200] transition-colors truncate max-w-[240px]">
                          {rec.title}
                        </span>
                        <span className="text-[9.5px] font-mono font-medium text-slate-400 bg-slate-100 dark:bg-slate-700/60 px-1.5 py-0.2 rounded-md shrink-0">
                          {rec.stepsCount} steps
                        </span>
                      </div>
                      <p className="text-[10.5px] text-muted-foreground truncate">
                        {rec.desc}
                      </p>
                    </div>
                  </div>
                  <div className="p-1 rounded-md text-slate-400 group-hover:text-[#FF4200] group-hover:translate-x-0.5 transition-all">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* 더 많은 파이프라인 (크리에이터 광장 직행 링크) */}
          <Link
            to="/community"
            className="w-full flex items-center justify-between p-2.5 rounded-xl bg-slate-50/70 hover:bg-orange-50/60 dark:bg-slate-800/40 dark:hover:bg-orange-950/20 border border-slate-200/80 dark:border-slate-700/80 hover:border-[#FF4200]/50 transition-all duration-200 group cursor-pointer shadow-2xs mt-1.5"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded-lg bg-white dark:bg-slate-700/80 border border-slate-200/60 dark:border-slate-600 flex items-center justify-center text-slate-500 group-hover:text-[#FF4200] group-hover:bg-orange-50 transition-colors shadow-2xs">
                <Compass className="h-3.5 w-3.5 group-hover:rotate-45 transition-transform duration-300" />
              </div>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200 group-hover:text-[#FF4200] transition-colors">
                {isKo ? "더 많은 파이프라인" : (ad?.morePipelines || "More Pipelines")}
              </span>
            </div>
            <div className="flex items-center gap-1 text-[10.5px] font-medium text-slate-400 group-hover:text-[#FF4200] transition-colors">
              <span>{isKo ? "광장 둘러보기" : (ad?.browsePlaza || "Browse Plaza")}</span>
              <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={steps.map((s) => s.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-2">
          {steps.map((step, idx) => (
            <SortableStep
              key={step.id}
              step={step}
              index={idx}
              isExpanded={expandedStepId === step.id}
              warning={warnings[idx]}
              onToggle={() => onToggleStep(expandedStepId === step.id ? null : step.id)}
              onRemove={() => onRemoveStep(step.id)}
              onUpdateSettings={(s) => onUpdateSettings(step.id, s)}
            />
          ))}
        </div>
      </SortableContext>

      {/* 파이프라인 단계 원클릭 일괄 삭제 (빨간 칸 위치: 모두 삭제 버튼) */}
      {steps.length > 0 && onClearSteps && (
        <div className="flex justify-end pt-2.5">
          <button
            type="button"
            onClick={onClearSteps}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-rose-600 dark:text-slate-300 dark:hover:text-rose-400 bg-white dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700 hover:border-rose-300 dark:hover:border-rose-800 rounded-lg shadow-2xs hover:shadow-xs transition-all duration-150 cursor-pointer group"
            title={isKo ? "파이프라인의 모든 단계를 한 번에 삭제합니다" : (ad?.clearAllTitle || "Remove all steps from the pipeline")}
          >
            <Trash2 className="w-3.5 h-3.5 text-rose-500 group-hover:scale-110 transition-transform" />
            <span>{isKo ? "모두 삭제" : (ad?.clearAll || "Clear All")}</span>
          </button>
        </div>
      )}
    </DndContext>
  );
}
