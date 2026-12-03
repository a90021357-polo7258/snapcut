import { useTranslation } from "@/contexts/i18n-context";

// Eagerly index all common.json dictionaries via Vite glob import
// This ensures 0ms render latency, 0 runtime flicker, and strict type safety
const commonDicts = import.meta.glob<{ default: Record<string, any> }>(
  "./dict/*/common.json",
  { eager: true }
);

export interface CommonDictionary {
  header: {
    studioSuites: string;
    onDeviceSecurity: string;
    about: string;
    pricing: string;
    getPro: string;
    privacy: string;
    terms: string;
    cookies: string;
  };
  sidebar: {
    categories: string;
    toolsCount: string;
    catAll: string;
    catAllSub: string;
    catImage: string;
    catImageSub: string;
    catPdf: string;
    catPdfSub: string;
    catVideo: string;
    catVideoSub: string;
    catAudio: string;
    catAudioSub: string;
    catFiles: string;
    catFilesSub: string;
    studioSuites: string;
    pipeline: string;
    pipelineSub: string;
    editor: string;
    editorSub: string;
    vault: string;
    vaultSub: string;
    community: string;
    communitySub: string;
    favorites: string;
    pinnedCount: string;
    folderVault: string;
    privacyTitle: string;
    privacyDesc: string;
  };
  meta?: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  navDropdown: Record<string, string>;
  home: {
    heroSubAll: string;
    heroSubImage: string;
    heroSubPdf: string;
    heroSubVideo: string;
    heroSubAudio: string;
    heroSubFiles: string;
    tabAll: string;
    tabImage: string;
    tabVideo: string;
    tabAudio: string;
    tabPdf: string;
    tabFiles: string;
    searchPlaceholder: string;
    clearSearch: string;
    clearSearchTitle: string;
    searchResultTitle: string;
    searchResultCount: string;
    recentRec: string;
    catRec: string;
    viewModePreviews: string;
    viewModeIndex: string;
    groupHeader: string;
    expandAll: string;
    collapseAll: string;
    backToAllTools: string;
    backToCatAll: string;
    floatBadgeDefault: string;
    floatBadgeTool: string;
    floatActionSearch: string;
    floatActionTool: string;
    inlineBannerTitle: string;
    inlineBannerDesc: string;
    inlineBannerCta: string;
    studioSubImage: string;
    studioSubPdf: string;
    studioSubVideo: string;
    studioSubAudio: string;
    studioSubFiles: string;
    viewLabels: Record<string, string>;
  };
  pricing: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    monthly: string;
    yearly: string;
    discountBadge: string;
    popularBadge: string;
    plans: Record<string, { badge: string; desc: string; features: string[] }>;
    securityFooter: string;
  };
  modals: {
    pro: {
      closeAria: string;
      securityBadge: string;
      headlinePrefix: string;
      headlineHighlight: string;
      headlineSuffix: string;
      subtext: string;
      benefits: Array<{ title: string; desc: string }>;
      planBadge: string;
      planName: string;
      monthly: string;
      yearly: string;
      save35: string;
      perMonth: string;
      yearlyNote: string;
      monthlyNote: string;
      ctaStart: string;
      coffeeSupport: string;
      stripeOneClick: string;
      adPreview: string;
      refundNote: string;
    };
    checkout: Record<string, string>;
    quota: Record<string, string>;
  };
  footer: Record<string, string>;
  adSlot: Record<string, string>;
  zeroLogBanner?: {
    title: string;
    subtitle: string;
    checks: string[];
  };
  workspace?: {
    tabFile: string;
    tabPaste: string;
    tabUrl: string;
    tabLibrary: string;
    dropHelper: string;
    uploadBtn: string;
    pasteTitle: string;
    pasteDescPrefix: string;
    pasteDescSuffix: string;
    pasteBtn: string;
    pasteHint: string;
    urlTitle: string;
    urlDesc: string;
    urlLoading: string;
    urlImportBtn: string;
    urlHint: string;
    libraryTitle: string;
    libraryDesc: string;
    libraryBtn: string;
    libraryHint: string;
    navPrevPrefix: string;
    scrollToWorkspace?: string;
    navNextPrefix: string;
    navShortcutPrefix: string;
    navAllCount: string;
    navSectionCount: string;
    navSections: Record<string, string>;
  };
  eeat?: {
    todayTitle: string;
    withSnapCutTitle: string;
    defaultBadge: string;
    defaultStat: string;
    defaultCards: Array<{
      tabLabel: string;
      title: string;
      desc: string;
      stat: string;
      todayTitle: string;
      todayDesc: string;
      withSnapCutTitle: string;
      withSnapCutDesc: string;
      featureBadge: string;
    }>;
  };
  faq?: {
    headerDesc: string;
    freeToolDesc: string;
    securityTitle: string;
    securityDesc: string;
    securityChecks: string[];
    hubBackLink: string;
    fallbackFaqs: Array<{ question: string; answer: string }>;
  };
  automate?: Record<string, any>;
  community?: Record<string, any>;
  pipelines?: Record<string, any>;
  subpages?: Record<string, any>;
  toolErrors?: {
    loginRequired: string;
    invalidServerResponse: string;
    featureNotInstalled: string;
    processingFailed: string;
    batchProcessingFailed: string;
  };
  toolUi?: {
    loginButton: string;
    compressNoShrinkNotice: string;
    loginToSaveVault: string;
  };
}

export function getCommonDictForLocale(locale?: string): CommonDictionary {
  if (!locale) return dictCache["en"] || dictCache["ko"];
  return dictCache[locale] || dictCache[locale.split("-")[0]] || dictCache["en"] || dictCache["ko"];
}

// Map locale codes to dictionary paths
const dictCache: Record<string, CommonDictionary> = {};

for (const [path, mod] of Object.entries(commonDicts)) {
  // Extract locale from path: "./dict/ja/common.json" -> "ja"
  const m = path.match(/\/dict\/([^/]+)\/common\.json$/);
  if (m && m[1]) {
    dictCache[m[1]] = mod.default as unknown as CommonDictionary;
  }
}

export function useCommonDict(): CommonDictionary {
  const { locale } = useTranslation();
  return dictCache[locale] || dictCache["en"] || dictCache["ko"];
}

