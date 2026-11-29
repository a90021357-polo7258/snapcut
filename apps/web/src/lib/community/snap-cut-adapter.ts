/**
 * SNAP CUT (1351 Engine) · Snap Cut 프리셋 정규화 어댑터
 * ---------------------------------------------------------------------------
 * 66개 공식 규격 프리셋의 Tool ID를 1351 파이프라인 엔진(pipeline-step-settings.tsx)의
 * 정식 도구 ID 및 settings 규격으로 100% 무손실 1:1 변환하는 어댑터 레이어.
 * ---------------------------------------------------------------------------
 */

import presetsRaw from "@/data/snap_cut_presets.json";

export interface SnapPresetNode {
  step: number;
  snap_tool_id: string;
  tool_id: string | null;
  options: Record<string, unknown>;
}

export interface SnapCutPreset {
  preset_id: string;
  title: string;
  category: string;
  description: string;
  nodes: SnapPresetNode[];
  chain_valid: boolean;
  issues?: string[];
  // P2-1 / P2-2: 공식 기관 출처 검증 메타데이터 및 블로그 유입 안내 문구 (옵셔널 하위 호환)
  source_agency?: string;
  source_url?: string;
  checked_at?: string;
  spec_summary?: string;
  welcome_message?: string;
  pre_submit_checks?: string[];
}

interface PresetsManifest {
  manifest_meta: { system: string; version: string; source: string; imported_at: string };
  stats: {
    total_presets: number;
    chain_valid: number;
    categories: Record<string, number>;
  };
  presets: SnapCutPreset[];
}

const manifest = presetsRaw as unknown as PresetsManifest;

export const SNAP_PRESETS: SnapCutPreset[] = manifest.presets || [];
export const SNAP_STATS = manifest.stats || {
  total_presets: SNAP_PRESETS.length,
  chain_valid: SNAP_PRESETS.length,
  categories: {},
};

export const SNAP_CATEGORIES = [
  "all",
  "ecommerce",
  "social",
  "marketing",
  "public_document",
  "shortform",
  "portfolio",
  "media",
  "crowdfunding",
  "aso",
  "ai_data",
  "digital_goods",
] as const;

export const CATEGORY_LABELS: Record<string, string> = {
  all: "전체 규격",
  ecommerce: "이커머스/오픈마켓",
  social: "소셜/인스타",
  marketing: "마케팅/배너",
  public_document: "공공/오피스",
  shortform: "숏폼/유튜브",
  portfolio: "포트폴리오",
  media: "미디어 변환",
  crowdfunding: "크라우드펀딩",
  aso: "앱스토어 ASO",
  ai_data: "AI 데이터 정제",
  digital_goods: "디지털 굿즈",
};

const CATEGORY_LABELS_EN: Record<string, string> = {
  all: "All Official Specs",
  ecommerce: "E-Commerce / Marketplace",
  social: "Social / Instagram",
  marketing: "Marketing / Banners",
  public_document: "Public / Office",
  shortform: "Short-Form / YouTube",
  portfolio: "Portfolio",
  media: "Media Conversion",
  crowdfunding: "Crowdfunding",
  aso: "App Store ASO",
  ai_data: "AI Data Prep",
  digital_goods: "Digital Goods",
};

const CATEGORY_LABELS_BY_LOCALE: Record<string, Record<string, string>> = {
  ko: {
    ...CATEGORY_LABELS,
    all: "전체 공식 규격",
  },
  en: CATEGORY_LABELS_EN,
  ja: {
    all: "すべての公式規格",
    ecommerce: "EC・マーケットプレイス",
    social: "SNS・Instagram",
    marketing: "マーケティング・バナー",
    public_document: "公的書類・オフィス",
    shortform: "ショート動画・YouTube",
    portfolio: "ポートフォリオ",
    media: "メディア変換",
    crowdfunding: "クラウドファンディング",
    aso: "アプリストア ASO",
    ai_data: "AIデータ前処理",
    digital_goods: "デジタルグッズ",
  },
  "zh-CN": {
    all: "全部官方规格",
    ecommerce: "电商 / 网店",
    social: "社交 / Instagram",
    marketing: "营销 / 横幅",
    public_document: "政务 / 办公",
    shortform: "短视频 / YouTube",
    portfolio: "作品集",
    media: "媒体转换",
    crowdfunding: "众筹",
    aso: "应用商店 ASO",
    ai_data: "AI 数据预处理",
    digital_goods: "数字周边",
  },
  "zh-TW": {
    all: "全部官方規格",
    ecommerce: "電商 / 網拍",
    social: "社群 / Instagram",
    marketing: "行銷 / 橫幅",
    public_document: "公務 / 辦公",
    shortform: "短影音 / YouTube",
    portfolio: "作品集",
    media: "媒體轉換",
    crowdfunding: "群眾募資",
    aso: "應用程式商店 ASO",
    ai_data: "AI 資料前處理",
    digital_goods: "數位周邊",
  },
  es: {
    all: "Todas las especificaciones",
    ecommerce: "E-Commerce / Tiendas",
    social: "Redes / Instagram",
    marketing: "Marketing / Banners",
    public_document: "Trámites / Oficina",
    shortform: "Shorts / YouTube",
    portfolio: "Portafolio",
    media: "Conversión multimedia",
    crowdfunding: "Crowdfunding",
    aso: "App Store ASO",
    ai_data: "Datos para IA",
    digital_goods: "Productos digitales",
  },
  fr: {
    all: "Toutes les normes",
    ecommerce: "E-Commerce / Marketplaces",
    social: "Réseaux / Instagram",
    marketing: "Marketing / Bannières",
    public_document: "Administration / Bureau",
    shortform: "Shorts / YouTube",
    portfolio: "Portfolio",
    media: "Conversion média",
    crowdfunding: "Crowdfunding",
    aso: "App Store ASO",
    ai_data: "Préparation données IA",
    digital_goods: "Produits numériques",
  },
  de: {
    all: "Alle offiziellen Normen",
    ecommerce: "E-Commerce / Marktplätze",
    social: "Social / Instagram",
    marketing: "Marketing / Banner",
    public_document: "Behörden / Büro",
    shortform: "Shorts / YouTube",
    portfolio: "Portfolio",
    media: "Medienkonvertierung",
    crowdfunding: "Crowdfunding",
    aso: "App Store ASO",
    ai_data: "KI-Datenaufbereitung",
    digital_goods: "Digitale Güter",
  },
  "pt-BR": {
    all: "Todas as especificações",
    ecommerce: "E-Commerce / Marketplaces",
    social: "Social / Instagram",
    marketing: "Marketing / Banners",
    public_document: "Documentos / Escritório",
    shortform: "Shorts / YouTube",
    portfolio: "Portfólio",
    media: "Conversão de mídia",
    crowdfunding: "Financiamento coletivo",
    aso: "App Store ASO",
    ai_data: "Dados para IA",
    digital_goods: "Produtos digitais",
  },
  it: {
    all: "Tutte le specifiche",
    ecommerce: "E-Commerce / Marketplace",
    social: "Social / Instagram",
    marketing: "Marketing / Banner",
    public_document: "Documenti / Ufficio",
    shortform: "Short / YouTube",
    portfolio: "Portfolio",
    media: "Conversione media",
    crowdfunding: "Crowdfunding",
    aso: "App Store ASO",
    ai_data: "Dati per IA",
    digital_goods: "Prodotti digitali",
  },
  nl: {
    all: "Alle officiële normen",
    ecommerce: "E-Commerce / Marktplaatsen",
    social: "Social / Instagram",
    marketing: "Marketing / Banners",
    public_document: "Overheid / Kantoor",
    shortform: "Shorts / YouTube",
    portfolio: "Portfolio",
    media: "Mediaconversie",
    crowdfunding: "Crowdfunding",
    aso: "App Store ASO",
    ai_data: "AI-datavoorbereiding",
    digital_goods: "Digitale goederen",
  },
  pl: {
    all: "Wszystkie specyfikacje",
    ecommerce: "E-Commerce / Sklepy",
    social: "Social / Instagram",
    marketing: "Marketing / Banery",
    public_document: "Urzędowe / Biuro",
    shortform: "Shorts / YouTube",
    portfolio: "Portfolio",
    media: "Konwersja mediów",
    crowdfunding: "Crowdfunding",
    aso: "App Store ASO",
    ai_data: "Dane dla AI",
    digital_goods: "Produkty cyfrowe",
  },
  ru: {
    all: "Все стандарты",
    ecommerce: "E-Commerce / Маркетплейсы",
    social: "Соцсети / Instagram",
    marketing: "Маркетинг / Баннеры",
    public_document: "Документы / Офис",
    shortform: "Shorts / YouTube",
    portfolio: "Портфолио",
    media: "Конвертация медиа",
    crowdfunding: "Краудфандинг",
    aso: "App Store ASO",
    ai_data: "Подготовка данных ИИ",
    digital_goods: "Цифровые товары",
  },
  sv: {
    all: "Alla specifikationer",
    ecommerce: "E-handel / Marknadsplatser",
    social: "Socialt / Instagram",
    marketing: "Marknadsföring / Banners",
    public_document: "Myndighet / Kontor",
    shortform: "Shorts / YouTube",
    portfolio: "Portfolio",
    media: "Mediekonvertering",
    crowdfunding: "Crowdfunding",
    aso: "App Store ASO",
    ai_data: "AI-dataförberedelse",
    digital_goods: "Digitala produkter",
  },
  tr: {
    all: "Tüm Resmi Özellikler",
    ecommerce: "E-Ticaret / Pazaryeri",
    social: "Sosyal / Instagram",
    marketing: "Pazarlama / Banner",
    public_document: "Resmi / Ofis",
    shortform: "Shorts / YouTube",
    portfolio: "Portföy",
    media: "Medya Dönüştürme",
    crowdfunding: "Kitlesel Fonlama",
    aso: "App Store ASO",
    ai_data: "Yapay Zeka Veri Hazırlığı",
    digital_goods: "Dijital Ürünler",
  },
  uk: {
    all: "Усі стандарти",
    ecommerce: "E-Commerce / Маркетплейси",
    social: "Соцмережі / Instagram",
    marketing: "Маркетинг / Банери",
    public_document: "Документи / Офіс",
    shortform: "Shorts / YouTube",
    portfolio: "Портфоліо",
    media: "Конвертація медіа",
    crowdfunding: "Краудфандинг",
    aso: "App Store ASO",
    ai_data: "Підготовка даних ШІ",
    digital_goods: "Цифрові товари",
  },
  ar: {
    all: "جميع المواصفات الرسمية",
    ecommerce: "التجارة الإلكترونية",
    social: "التواصل / إنستغرام",
    marketing: "التسويق / البنرات",
    public_document: "المستندات الرسمية / المكتب",
    shortform: "فيديو قصير / يوتيوب",
    portfolio: "معرض الأعمال",
    media: "تحويل الوسائط",
    crowdfunding: "التمويل الجماعي",
    aso: "متجر التطبيقات ASO",
    ai_data: "تجهيز بيانات الذكاء الاصطناعي",
    digital_goods: "المنتجات الرقمية",
  },
  hi: {
    all: "सभी आधिकारिक मानक",
    ecommerce: "ई-कॉमर्स / मार्केटप्लेस",
    social: "सोशल / इंस्टाग्राम",
    marketing: "मार्केटिंग / बैनर",
    public_document: "सरकारी / ऑफिस",
    shortform: "शॉर्ट्स / यूट्यूब",
    portfolio: "पोर्टफोलियो",
    media: "मीडिया रूपांतरण",
    crowdfunding: "क्राउडफंडिंग",
    aso: "ऐप स्टोर ASO",
    ai_data: "AI डेटा तैयारी",
    digital_goods: "डिजिटल उत्पाद",
  },
  id: {
    all: "Semua Spesifikasi Resmi",
    ecommerce: "E-Commerce / Marketplace",
    social: "Sosial / Instagram",
    marketing: "Pemasaran / Banner",
    public_document: "Dokumen / Kantor",
    shortform: "Short-Form / YouTube",
    portfolio: "Portofolio",
    media: "Konversi Media",
    crowdfunding: "Crowdfunding",
    aso: "App Store ASO",
    ai_data: "Persiapan Data AI",
    digital_goods: "Produk Digital",
  },
  th: {
    all: "มาตรฐานทางการทั้งหมด",
    ecommerce: "อีคอมเมิร์ซ / มาร์เก็ตเพลส",
    social: "โซเชียล / อินสตาแกรม",
    marketing: "การตลาด / แบนเนอร์",
    public_document: "เอกสารราชการ / สำนักงาน",
    shortform: "วิดีโอสั้น / YouTube",
    portfolio: "พอร์ตโฟลิโอ",
    media: "แปลงสื่อ",
    crowdfunding: "ระดมทุน",
    aso: "App Store ASO",
    ai_data: "เตรียมข้อมูล AI",
    digital_goods: "สินค้าดิจิทัล",
  },
  vi: {
    all: "Tất cả quy chuẩn",
    ecommerce: "Thương mại điện tử",
    social: "Mạng xã hội / Instagram",
    marketing: "Marketing / Banner",
    public_document: "Hành chính / Văn phòng",
    shortform: "Video ngắn / YouTube",
    portfolio: "Hồ sơ năng lực",
    media: "Chuyển đổi đa phương tiện",
    crowdfunding: "Gọi vốn cộng đồng",
    aso: "App Store ASO",
    ai_data: "Chuẩn hóa dữ liệu AI",
    digital_goods: "Sản phẩm số",
  },
};

/**
 * 공식 규격 카테고리 키를 현재 선택된 언어(locale)에 맞게 번역 반환
 */
export function getLocalizedPresetCategoryLabel(category: string, locale?: string): string {
  const norm = (locale || "ko").trim();
  const baseLang = norm.split("-")[0];
  const map =
    CATEGORY_LABELS_BY_LOCALE[norm] ||
    CATEGORY_LABELS_BY_LOCALE[baseLang] ||
    CATEGORY_LABELS_EN;
  return map[category] || CATEGORY_LABELS_EN[category] || CATEGORY_LABELS[category] || category;
}

/**
 * 1351 파이프라인 엔진(pipeline-step-settings.tsx)의 정식 도구 ID로 정규화 매핑
 */
export function normalizeToolIdFor1351(
  rawToolId: string,
  rawOptions: Record<string, unknown> = {},
): { toolId: string; settings: Record<string, unknown> } {
  const id = rawToolId.toLowerCase().trim();
  const settings: Record<string, unknown> = { ...rawOptions };

  // 1. 배경 투명화 (AI 누끼)
  if (id === "remove-background" || id === "remove-bg") {
    return { toolId: "remove-background", settings };
  }

  // 2. 캔버스 리사이즈
  if (id === "resize-canvas" || id === "resize") {
    return { toolId: "resize", settings };
  }

  // 3. 크롭 및 종횡비 조정
  if (id === "aspect-ratio-crop" || id === "crop") {
    settings.unit = settings.unit || "percent";
    settings.left = typeof settings.left === "number" ? settings.left : 0;
    settings.top = typeof settings.top === "number" ? settings.top : 0;
    settings.width = typeof settings.width === "number" ? settings.width : 100;
    settings.height = typeof settings.height === "number" ? settings.height : 100;
    return { toolId: "crop", settings };
  }
  if (id === "smart-crop") {
    return { toolId: "smart-crop", settings };
  }

  // 4. 이미지 압축
  if (id === "compress-webp" || id === "compress-jpeg" || id === "compress-png" || id === "compress" || id === "image-compress") {
    if (id === "compress-webp") settings.format = "webp";
    else if (id === "compress-jpeg") settings.format = "jpeg";
    else if (id === "compress-png") settings.format = "png";
    return { toolId: "compress", settings };
  }

  // 5. 4K AI 업스케일
  if (id === "ai-upscale" || id === "ai-upscale-4x" || id === "upscale-4x" || id === "upscale" || id === "image-upscale") {
    return { toolId: "upscale", settings };
  }

  // 6. 포맷 변환 (HEIC, WebP 등 — :13490 convert.ts 스키마는 필수 키 format 사용)
  if (id === "batch-heic-to-jpg" || id === "heic-to-jpg" || id === "convert") {
    const rawFmt = String(settings.format || settings.targetFormat || "jpg").toLowerCase().trim();
    settings.format = rawFmt === "jpeg" ? "jpg" : rawFmt;
    delete settings.targetFormat;
    return { toolId: "convert", settings };
  }

  // 6-1. 여백/보더 생성 (:13490 border.ts 스키마는 borderWidth/borderColor 사용)
  if (id === "border") {
    if (typeof settings.borderWidth !== "number") {
      const candidate = settings.size ?? settings.width;
      if (typeof candidate === "number") settings.borderWidth = candidate;
    }
    if (typeof settings.borderColor !== "string" && typeof settings.color === "string") {
      settings.borderColor = settings.color;
    }
    delete settings.size;
    delete settings.color;
    return { toolId: "border", settings };
  }

  // 7. 워터마크 / 텍스트
  if (id === "watermark-text") {
    return { toolId: "watermark-text", settings };
  }
  if (id === "text-overlay") {
    return { toolId: "text-overlay", settings };
  }

  // 8. 메타데이터(EXIF) 삭제
  if (id === "batch-strip-exif" || id === "strip-metadata") {
    return { toolId: "strip-metadata", settings };
  }

  // 9. 오디오 / 비디오 변환
  if (id === "mp4-to-mp3" || id === "convert-audio") {
    return { toolId: "convert-audio", settings };
  }
  if (id === "convert-video") {
    return { toolId: "convert-video", settings };
  }
  if (id === "compress-video") {
    return { toolId: "compress-video", settings };
  }

  // 10. 증명사진 / 여권사진
  if (id === "passport-photo" || id === "id-photo" || id === "passport") {
    settings.countryCode = settings.countryCode || "KR";
    settings.documentType = settings.documentType || "passport";
    settings.bgColor = settings.bgColor || "#FFFFFF";
    settings.printLayout = settings.printLayout || "none";
    return { toolId: "passport-photo", settings };
  }

  // 기본 fallback: 전달된 ID 유지
  return { toolId: id, settings };
}

/**
 * SnapCutPreset을 1351의 usePipelineStore.loadSteps 규격으로 정밀 변환
 */
export function presetTo1351Steps(
  preset: SnapCutPreset,
): Array<{ toolId: string; settings: Record<string, unknown> }> {
  return preset.nodes
    .slice()
    .sort((a, b) => a.step - b.step)
    .map((node) => {
      const targetId = node.tool_id || node.snap_tool_id;
      return normalizeToolIdFor1351(targetId, node.options);
    });
}

/**
 * 고유 ID로 프리셋 조회
 */
export function getPresetById(id: string): SnapCutPreset | undefined {
  return SNAP_PRESETS.find((p) => p.preset_id === id);
}

/**
 * 카테고리별 프리셋 목록 필터링
 */
export function getPresetsByCategory(category: string): SnapCutPreset[] {
  if (category === "all") return SNAP_PRESETS;
  return SNAP_PRESETS.filter((p) => p.category === category);
}
