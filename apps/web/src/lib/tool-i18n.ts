import type { TranslationKeys } from "@snapotter/shared";
import { getToolConfigI18n } from "./tools-config-bridge";

function resolveActiveLocale(locale?: string): string {
  if (locale) return locale;
  if (typeof document !== "undefined" && document.documentElement?.lang) {
    return document.documentElement.lang;
  }
  return "en";
}

export function getToolName(t: TranslationKeys, toolId: string, fallback: string, locale?: string): string {
  if (!t || !t.tools) return fallback || toolId || "";
  const entry = (t.tools as Record<string, { name?: string }>)?.[toolId];
  if (entry?.name) return entry.name;

  const configMeta = getToolConfigI18n(toolId, resolveActiveLocale(locale));
  if (configMeta?.h1) {
    const clean = configMeta.h1.split("—")[0]?.trim() || configMeta.h1.split(":")[0]?.trim();
    if (clean && clean.length <= 30) return clean;
  }

  return fallback;
}

export function getToolDescription(t: TranslationKeys, toolId: string, fallback: string, locale?: string): string {
  if (!t || !t.tools) return fallback || "";
  const entry = (t.tools as Record<string, { description?: string }>)?.[toolId];
  if (entry?.description) return entry.description;

  const configMeta = getToolConfigI18n(toolId, resolveActiveLocale(locale));
  if (configMeta?.meta_description) return configMeta.meta_description;

  return fallback;
}

export function getCategoryName(t: TranslationKeys, categoryId: string, fallback: string): string {
  return (t.categories as Record<string, string>)[categoryId] ?? fallback;
}

/**
 * Returns the i18n display name for a modality group header.
 * The "document" key maps to the merged "documentsAndFiles" i18n entry;
 * "file" is never rendered as a top-level header (merged into document).
 */
export function getModalityName(t: TranslationKeys, modalityId: string, fallback: string): string {
  const key = modalityId === "document" ? "documentsAndFiles" : modalityId;
  return (t.modalities as Record<string, string>)[key] ?? fallback;
}
