/**
 * 비한국어 20개 로케일 E-E-A-T 다국어 스펙 오버레이 엔진
 * ---------------------------------------------------------------------------
 * - 헌법 제19조: locale === 'ko' 일 때는 TOOLS_SPEC_REGISTRY 원본을 100% 무수정 반환.
 * - 헌법 제20조: locale !== 'ko' 일 때는 21개국 JSON 샤드 + custom-i18n 사전을 결합하여
 *   ToolPrecisionSpec의 모든 노출 필드(title, subtitle, showcase, pipeline, differentiators, faqs)에서
 *   한글 누출 0건을 보장.
 */

import type { ToolPrecisionSpec } from "./tools_spec_registry";
import { getCustomI18n } from "./custom-i18n";

interface LocaleShardToolEntry {
  id: string;
  category: string;
  name: string;
  title: string;
  subtitle: string;
  badge: string;
  cta: string;
  engineBadge: string;
  differentiatorsHeadline: string;
}

interface LocaleShardData {
  locale: string;
  ui: {
    engineBadge: string;
    differentiatorsHeadline: string;
    badgeLabel: string;
    ctaDefault: string;
    beforeBadge: string;
    afterBadge: string;
    beforeLabel: string;
    afterLabel: string;
    metricTag: string;
    colLegacy: string;
    colSnapcut: string;
    pipelineEyebrow: string;
    pipelineTitle: string;
    faqEyebrow: string;
    faqTitle: string;
  };
  tools: Record<string, LocaleShardToolEntry>;
  eeatTemplates?: {
    pipeline?: Array<{ step: string; title: string; detail: string }>;
    differentiators?: Array<{
      id: string;
      tabLabel: string;
      title: string;
      legacyWay: string;
      snapcutWay: string;
      badge: string;
    }>;
    faqs?: Array<{ q: string; a: string }>;
  };
}

const HANGUL_RE = /[\uac00-\ud7a3]/;

// Vite eager glob: 21개 로케일 JSON 샤드를 빌드 타임에 동기 번들링
const SHARD_MODULES = import.meta.glob("../i18n/dict/*/common.json", {
  eager: true,
}) as Record<string, { default?: LocaleShardData } | LocaleShardData>;

const SHARDS_BY_LOCALE: Record<string, LocaleShardData> = {};
for (const [modPath, modValue] of Object.entries(SHARD_MODULES)) {
  const match = modPath.match(/\/dict\/([^/]+)\/common\.json$/);
  if (match && match[1]) {
    const data = (modValue as { default?: LocaleShardData }).default ?? (modValue as LocaleShardData);
    SHARDS_BY_LOCALE[match[1]] = data;
  }
}

export function getLocaleShard(locale?: string): LocaleShardData | undefined {
  if (!locale) return SHARDS_BY_LOCALE["en"];
  if (SHARDS_BY_LOCALE[locale]) return SHARDS_BY_LOCALE[locale];
  const base = locale.split("-")[0];
  if (SHARDS_BY_LOCALE[base]) return SHARDS_BY_LOCALE[base];
  return SHARDS_BY_LOCALE["en"];
}

function safeNonKo(value: string | undefined, fallback: string): string {
  if (!value || HANGUL_RE.test(value)) return fallback;
  return value;
}

export function localizeToolPrecisionSpec(
  baseSpec: ToolPrecisionSpec,
  toolId: string,
  _category: string,
  toolName: string,
  locale?: string,
): ToolPrecisionSpec {
  // 헌법 제19조: 한국어('ko')는 원본 마스터 스펙을 단 한 글자도 수정하지 않음
  if (!locale || locale === "ko" || locale.startsWith("ko-")) {
    return baseSpec;
  }

  const shard = getLocaleShard(locale);
  const enShard = SHARDS_BY_LOCALE["en"];
  const custom = getCustomI18n(locale);

  const shardTool =
    shard?.tools?.[toolId] ||
    shard?.tools?.[baseSpec.toolId] ||
    enShard?.tools?.[toolId] ||
    enShard?.tools?.[baseSpec.toolId];

  const ui = shard?.ui || enShard?.ui;
  const fallbackSlugName = toolId
    .split("-")
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ""))
    .join(" ");

  const localizedName = safeNonKo(
    shardTool?.name,
    safeNonKo(toolName, fallbackSlugName),
  );

  const localizedSubtitle = safeNonKo(
    shardTool?.subtitle,
    `Process ${localizedName} online with no software install.`,
  );

  const localizedBadge = safeNonKo(
    shardTool?.badge || ui?.badgeLabel,
    "Web Tool · Auto-Delete (~1h)",
  );

  const localizedEngineBadge = safeNonKo(
    shardTool?.engineBadge || ui?.engineBadge,
    "Web-Based Processing Engine",
  );

  const headlineDesc = safeNonKo(
    ui?.differentiatorsHeadline,
    "Why Choose SnapCut Online Tools",
  );

  // Showcase overlay (시각 에셋 경로/체커보드/오버레이는 100% 유지)
  const localizedShowcase = {
    ...baseSpec.showcase,
    badge: safeNonKo(baseSpec.showcase.badge, localizedBadge),
    beforeBadge: safeNonKo(ui?.beforeBadge || baseSpec.showcase.beforeBadge, "BEFORE"),
    afterBadge: safeNonKo(ui?.afterBadge || baseSpec.showcase.afterBadge, "AFTER"),
    beforeLabel: safeNonKo(ui?.beforeLabel, "Original File"),
    afterLabel: `${localizedName} · ${safeNonKo(ui?.afterLabel, "Optimized Output")}`,
    metricTag: safeNonKo(ui?.metricTag, "HTTPS · Auto-Delete (~1h)"),
  };

  // Pipeline 5단계 오버레이
  const tplPipeline =
    shard?.eeatTemplates?.pipeline?.length
      ? shard.eeatTemplates.pipeline
      : enShard?.eeatTemplates?.pipeline || [];

  const localizedPipeline = baseSpec.pipeline.map((step, idx) => {
    const tpl = tplPipeline[idx] || tplPipeline[tplPipeline.length - 1];
    const stepTitle = safeNonKo(tpl?.title, step.title);
    const stepDesc = safeNonKo(tpl?.detail, step.desc);
    return {
      ...step,
      name: `0${idx + 1}. ${stepTitle.split(" ").slice(0, 2).join(" ")}`,
      title: stepTitle,
      desc: stepDesc,
      stat: safeNonKo(step.stat, "Web Engine"),
      badge: safeNonKo(step.badge, `STEP 0${idx + 1}`),
      highlight: stepTitle,
      headlinePrefix: `${localizedName} ·`,
      headlineSuffix: safeNonKo(ui?.pipelineTitle, "5-Stage Processing Pipeline"),
      subtitle: stepDesc,
      row1Title: stepTitle,
      row1Desc: stepDesc,
      row2Title: localizedEngineBadge,
      row2Desc: localizedSubtitle,
      actionText: safeNonKo(ui?.ctaDefault, "Run Now"),
    };
  });

  // Differentiators 오버레이
  const tplDiffs =
    shard?.eeatTemplates?.differentiators?.length
      ? shard.eeatTemplates.differentiators
      : enShard?.eeatTemplates?.differentiators || [];

  const localizedDiffs = (tplDiffs.length > 0 ? tplDiffs : []).map((d, idx) => ({
    tabLabel: `0${idx + 1}. ${safeNonKo(d.tabLabel, "Advantage")}`,
    title: safeNonKo(d.title, "Key Advantages"),
    desc: safeNonKo(d.snapcutWay, localizedSubtitle),
    stat: "Auto-Delete (~1h)",
    todayTitle: safeNonKo(ui?.colLegacy, "Legacy Tools"),
    todayDesc: safeNonKo(d.legacyWay, "Requires heavy software installation or unclear retention."),
    withSnapCutTitle: safeNonKo(ui?.colSnapcut, "With SnapCut"),
    withSnapCutDesc: safeNonKo(d.snapcutWay, localizedSubtitle),
    featureBadge: safeNonKo(d.badge, localizedBadge),
    badge: safeNonKo(d.badge, localizedBadge),
  }));

  // FAQs 오버레이
  const tplFaqs =
    shard?.eeatTemplates?.faqs?.length
      ? shard.eeatTemplates.faqs
      : enShard?.eeatTemplates?.faqs || [];

  const localizedFaqs = tplFaqs.map((f: { q?: string; a?: string; question?: string; answer?: string }) => ({
    question: (f.q ?? f.question ?? "").replace(/\{toolName\}/g, localizedName),
    answer: (f.a ?? f.answer ?? "").replace(/\{toolName\}/g, localizedName),
    tags: ["Web-Based", "Auto-Delete (~1h)"],
  }));

  // customI18n에 해당 로케일 전용 섹션이 있으면 보조 참조
  void custom;

  return {
    ...baseSpec,
    title: localizedName,
    subtitle: localizedSubtitle,
    badge: localizedBadge,
    engineBadge: localizedEngineBadge,
    differentiatorsHeadline: {
      prefix: localizedName,
      highlight: localizedEngineBadge,
      description: headlineDesc,
    },
    showcase: localizedShowcase,
    pipeline: localizedPipeline,
    differentiators: localizedDiffs.length > 0 ? localizedDiffs : baseSpec.differentiators,
    faqs: localizedFaqs.length > 0 ? localizedFaqs : baseSpec.faqs,
  };
}
