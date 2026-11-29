import { useEffect } from "react";
import { useTranslation } from "@/contexts/i18n-context";

const BRAND_NAME = "SNAP CUT";

const DEFAULT_TITLES: Record<string, string> = {
  ko: "SNAP CUT | 웹에서 바로 쓰는 미디어 & 문서 도구 (HTTPS · 자동 삭제)",
  ja: "SNAP CUT | Webで使えるメディア＆文書ツール（HTTPS・自動削除）",
  "zh-CN": "SNAP CUT | 网页端媒体与文档处理工具（HTTPS · 自动删除）",
  "zh-TW": "SNAP CUT | 網頁端媒體與文件處理工具（HTTPS · 自動刪除）",
  es: "SNAP CUT | Suite web de medios y documentos (HTTPS · autoeliminación)",
  fr: "SNAP CUT | Suite web médias et documents (HTTPS · suppression auto)",
  de: "SNAP CUT | Web-Suite für Medien & Dokumente (HTTPS · Auto-Löschung)",
  en: "SNAP CUT | Online Media & Document Suite (HTTPS · Auto-Delete)",
};

const SUFFIXES: Record<string, string> = {
  ko: " (설치 없는 웹 도구) | SNAP CUT",
  ja: " (インストール不要のWebツール) | SNAP CUT",
  "zh-CN": " (免安装网页工具) | SNAP CUT",
  "zh-TW": " (免安裝網頁工具) | SNAP CUT",
  es: " (Herramienta web sin instalación) | SNAP CUT",
  fr: " (Outil web sans installation) | SNAP CUT",
  de: " (Web-Tool ohne Installation) | SNAP CUT",
  en: " (No-Install Web Tool) | SNAP CUT",
};

export function usePageTitle(title?: string, description?: string) {
  const { locale } = useTranslation();

  useEffect(() => {
    const defaultTitle = DEFAULT_TITLES[locale] || DEFAULT_TITLES.en;
    const suffix = SUFFIXES[locale] || SUFFIXES.en;

    const pageTitle = title 
      ? `${title}${suffix}` 
      : defaultTitle;

    document.title = pageTitle;

    // OpenGraph og:title 동적 갱신
    let ogTitleMeta = document.querySelector('meta[property="og:title"]');
    if (!ogTitleMeta) {
      ogTitleMeta = document.createElement("meta");
      ogTitleMeta.setAttribute("property", "og:title");
      document.head.appendChild(ogTitleMeta);
    }
    ogTitleMeta.setAttribute("content", pageTitle);

    // meta description 동적 갱신 (선택적)
    if (description) {
      let descMeta = document.querySelector('meta[name="description"]');
      if (!descMeta) {
        descMeta = document.createElement("meta");
        descMeta.setAttribute("name", "description");
        document.head.appendChild(descMeta);
      }
      descMeta.setAttribute("content", description);
    }

    // OpenGraph og:locale 동적 갱신
    let ogLocaleMeta = document.querySelector('meta[property="og:locale"]');
    if (!ogLocaleMeta) {
      ogLocaleMeta = document.createElement("meta");
      ogLocaleMeta.setAttribute("property", "og:locale");
      document.head.appendChild(ogLocaleMeta);
    }
    ogLocaleMeta.setAttribute("content", locale.replace("-", "_"));

    // canonical & hreflang 동적 정합성 보정 (P1-9: utm_* 추적 파라미터 제거)
    const cleanParams = new URLSearchParams(window.location.search);
    for (const key of Array.from(cleanParams.keys())) {
      if (key.toLowerCase().startsWith("utm_") || key.toLowerCase() === "ref") {
        cleanParams.delete(key);
      }
    }
    const cleanQuery = cleanParams.toString();
    const canonicalHref = `${window.location.origin}${window.location.pathname}${cleanQuery ? `?${cleanQuery}` : ""}`;
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute("href", canonicalHref);

    for (const hl of [locale, "x-default"]) {
      let altLink = document.querySelector(`link[rel="alternate"][hreflang="${hl}"]`);
      if (!altLink) {
        altLink = document.createElement("link");
        altLink.setAttribute("rel", "alternate");
        altLink.setAttribute("hreflang", hl);
        document.head.appendChild(altLink);
      }
      altLink.setAttribute("href", canonicalHref);
    }

    return () => {
      document.title = defaultTitle;
    };
  }, [title, description, locale]);
}
