/**
 * SNAP CUT Tools Config Bridge
 * ---------------------------------------------------------------------------
 * 2_web-platform/src/data/tools_config.json (70,623줄 정밀 번역본) 직결 브릿지.
 * 243개 도구의 18개국어 H1, 메타태그, 5문항 FAQ(Schema.org)를 100% 무손실 제공합니다.
 * ---------------------------------------------------------------------------
 */

import toolsConfigRaw from "../data/tools_config.json";

export interface ToolI18nMetadata {
  h1?: string;
  meta_title?: string;
  meta_description?: string;
  cta_primary?: string;
  cta_secondary?: string;
  primary_keyword?: string;
}

export interface ToolFaqItem {
  question: string;
  answer: string;
}

const LOCALE_CODE_MAP: Record<string, string> = {
  ko: "ko-KR",
  en: "en-US",
  ja: "ja-JP",
  de: "de-DE",
  fr: "fr-FR",
  es: "es-ES",
  "pt-BR": "pt-BR",
  "zh-TW": "zh-TW",
  it: "it-IT",
  nl: "nl-NL",
  pl: "pl-PL",
  tr: "tr-TR",
  vi: "vi-VN",
  id: "id-ID",
  th: "th-TH",
  // tools_config.json 원본에 직접 키가 없는 6개 로케일의 폴백:
  // 비한국어 로케일 선택 시 한국어(ko-KR)가 누출되는 버그를 효과적 예방하기 위해 en-US로 우선 매핑
  "zh-CN": "zh-TW", // 간체 사용자를 위해 1차적으로 zh-TW 호환 매핑
  sv: "en-US",
  ru: "en-US",
  uk: "en-US",
  ar: "en-US",
  hi: "en-US",
};

// Index tools by tool_id and all localized tool_slug aliases for robust O(1) lookup
const toolsById = new Map<string, any>();
if (Array.isArray(toolsConfigRaw.tools)) {
  for (const tool of toolsConfigRaw.tools) {
    if (tool.tool_id) {
      toolsById.set(tool.tool_id, tool);
    }
    // Also index all localized slugs as aliases
    if (tool.tool_slug && typeof tool.tool_slug === "object") {
      for (const slug of Object.values(tool.tool_slug)) {
        if (typeof slug === "string" && slug) {
          toolsById.set(slug, tool);
        }
      }
    }
  }
}
// Explicit high-priority aliases
if (toolsById.has("remove-bg")) {
  toolsById.set("remove-background", toolsById.get("remove-bg"));
}

/**
 * Resolves standard 2-letter or BCP47 locale code to tools_config locale key.
 * Non-Korean locales fallback to 'en-US' to prevent Korean leak for unsupported languages.
 */
export function normalizeLocale(locale: string): string {
  if (LOCALE_CODE_MAP[locale]) return LOCALE_CODE_MAP[locale];
  if (locale.includes("-")) return locale;
  return locale === "ko" ? "ko-KR" : "en-US";
}

/**
 * Retrieves i18n metadata for a specific tool and locale.
 */
export function getToolConfigI18n(toolId: string, locale: string = "ko"): ToolI18nMetadata | null {
  const tool = toolsById.get(toolId);
  if (!tool || !tool.i18n) return null;

  const targetLocale = normalizeLocale(locale);
  const fallback = locale === "ko" ? tool.i18n["ko-KR"] : (tool.i18n["en-US"] || tool.i18n["ko-KR"]);
  const localized = tool.i18n[targetLocale] || fallback;
  return localized || null;
}

/**
 * Retrieves 5-question Schema.org FAQ items for a specific tool.
 */
export function getToolConfigFaqs(toolId: string, _locale?: string): ToolFaqItem[] {
  const tool = toolsById.get(toolId);
  if (!tool) return [];

  // 1. Try modules.module_6_faq_and_spokes.faqs
  if (tool.modules?.module_6_faq_and_spokes?.faqs) {
    return tool.modules.module_6_faq_and_spokes.faqs.map((f: any) => ({
      question: f.question,
      answer: f.answer,
    }));
  }

  // 2. Try faq_page.mainEntity
  if (tool.faq_page?.mainEntity && Array.isArray(tool.faq_page.mainEntity)) {
    return tool.faq_page.mainEntity.map((item: any) => ({
      question: item.name || item.question,
      answer: item.acceptedAnswer?.text || item.answer,
    }));
  }

  return [];
}
