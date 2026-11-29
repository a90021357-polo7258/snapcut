/**
 * C2C 커뮤니티 & 실시간 UGC 다국어 렌더링/폴백 헬퍼 (안 A 아키텍처)
 * ---------------------------------------------------------------------------
 * 1. 한국어('ko') 또는 showOriginal=true 시 원문 100% 보존
 * 2. UGC post.translations?.[locale] (Write-Once 캐시) 최우선 반환
 * 3. 공식/시드 프리셋은 21개국어 샤드 community.seedPresets[post.id] 반환
 * 4. 파이프라인 스텝 노드명은 toolId 기반 21개국어 도구 사전으로 자동 치환
 * ---------------------------------------------------------------------------
 */

import { getCommonDictForLocale } from "@/i18n/use-common-dict";
import { getLocaleShard } from "@/lib/i18n-tool-spec-overlay";
import type { LocalizedPostContent, PresetPost } from "@/types/community";

export interface ResolvedPostContent extends LocalizedPostContent {
  tags: string[];
  isTranslated: boolean;
  authorName: string;
}

const HANGUL_RE = /[\uac00-\ud7a3\u3131-\u318e]/;

function sanitizeTagsForLocale(
  rawTags: string[],
  translatedTags?: string[],
  isOfficial?: boolean,
): string[] {
  if (translatedTags && translatedTags.length > 0) return translatedTags;
  return rawTags
    .map((t) => (t === "공식인증" && isOfficial ? "Official" : t))
    .filter((t) => !HANGUL_RE.test(t));
}

function resolveAuthorName(
  post: PresetPost,
  seedTrans?: LocalizedPostContent & { authorName?: string },
): string {
  if (seedTrans?.authorName) return seedTrans.authorName;
  if (post.isOfficial || post.author.name === "SNAP CUT 공식") {
    return "SNAP CUT Official";
  }
  return post.author.name;
}

export function isKoreanLocale(locale?: string): boolean {
  return !locale || locale === "ko" || locale.startsWith("ko-");
}

/**
 * 실시간 UGC 및 공식 시드 프리셋의 다국어 제목/설명/태그를 해석합니다.
 */
export function getLocalizedPost(
  post: PresetPost,
  locale?: string,
  showOriginal = false,
): ResolvedPostContent {
  if (showOriginal || isKoreanLocale(locale)) {
    return {
      title: post.title,
      description: post.description,
      tags: post.tags,
      authorName: post.author.name,
      isTranslated: false,
    };
  }

  const targetLocale = locale || "en";
  const baseLocale = targetLocale.split("-")[0];

  // 1. UGC Write-Once 번역 맵 우선 조회
  const ugcTrans =
    post.translations?.[targetLocale] || post.translations?.[baseLocale];
  if (ugcTrans && ugcTrans.title) {
    return {
      title: ugcTrans.title,
      description: ugcTrans.description || post.description,
      tags: sanitizeTagsForLocale(post.tags, ugcTrans.tags, post.isOfficial),
      authorName: resolveAuthorName(post),
      isTranslated: true,
    };
  }

  // 2. 공식 시드 프리셋 샤드 사전 조회
  const commDict = getCommonDictForLocale(targetLocale).community;
  const seedTrans = commDict?.seedPresets?.[post.id] as
    | (LocalizedPostContent & { authorName?: string })
    | undefined;
  if (seedTrans && seedTrans.title) {
    return {
      title: seedTrans.title,
      description: seedTrans.description || post.description,
      tags: sanitizeTagsForLocale(post.tags, seedTrans.tags, post.isOfficial),
      authorName: resolveAuthorName(post, seedTrans),
      isTranslated: true,
    };
  }

  return {
    title: post.title,
    description: post.description,
    tags: sanitizeTagsForLocale(post.tags, undefined, post.isOfficial),
    authorName: resolveAuthorName(post),
    isTranslated: false,
  };
}

const TOOL_ID_ALIASES: Record<string, string> = {
  "remove-bg": "remove-background",
  "aspect-ratio-crop": "crop",
  "resize-canvas": "resize",
  "compress-webp": "compress",
  "compress-jpeg": "compress",
  "compress-png": "compress",
  "ai-upscale-4x": "upscale",
  "ai-upscale": "upscale",
};

/**
 * 파이프라인 각 스텝 노드의 도구명을 현재 로케일 도구 샤드에서 자동 해석합니다.
 */
export function getLocalizedStepToolName(
  toolId: string,
  fallbackKo: string,
  locale?: string,
): string {
  if (isKoreanLocale(locale)) {
    return fallbackKo;
  }
  const canonicalId = TOOL_ID_ALIASES[toolId] || toolId;
  const dict = getCommonDictForLocale(locale) as unknown as {
    tools?: Record<string, { name?: string }>;
  };
  const enDict = getCommonDictForLocale("en") as unknown as {
    tools?: Record<string, { name?: string }>;
  };
  const shard = getLocaleShard(locale);
  const enShard = getLocaleShard("en");
  const resolved =
    dict?.tools?.[toolId]?.name ||
    dict?.tools?.[canonicalId]?.name ||
    shard?.tools?.[toolId]?.name ||
    shard?.tools?.[canonicalId]?.name ||
    enDict?.tools?.[toolId]?.name ||
    enDict?.tools?.[canonicalId]?.name ||
    enShard?.tools?.[toolId]?.name ||
    enShard?.tools?.[canonicalId]?.name;
  if (resolved) return resolved;
  return HANGUL_RE.test(fallbackKo) ? toolId : fallbackKo;
}
