/**
 * SNAP CUT Global Legal Notices Specification Data
 * ---------------------------------------------------------------------------
 * Single Source of Truth (SSOT): docs/i18n_global_localization/05_GLOBAL_LEGAL_NOTICES_AND_TERMS_SPEC.md
 * 
 * Includes:
 * 1. English Master Originals + Korean Standards for Privacy, Terms, Cookies
 * 2. 4 Jurisdiction Addenda (EU, Japan, Brazil, California)
 * 3. 18-Language Prevailing Language Clauses
 * 4. Google AdSense & FTC/KFTC Affiliate Commercial Disclosures
 * ---------------------------------------------------------------------------
 */

export interface LegalSectionItem {
  id: string;
  enTitle: string;
  koTitle: string;
  enContent: string[];
  koContent: string[];
}

export interface LegalDocumentData {
  slug: "privacy" | "terms" | "cookies";
  badge: string;
  enTitle: string;
  koTitle: string;
  lastUpdated: string;
  sections: LegalSectionItem[];
}

export interface JurisdictionAddendum {
  id: "eu" | "ja" | "br" | "us";
  regionName: string;
  flag: string;
  laws: string;
  title: string;
  content: string[];
}

/** 18개국 영문 원문 우선 효력(Prevailing Language) 표준 선언문 */
export const PREVAILING_LANGUAGE_CLAUSES: Record<string, { langName: string; clause: string }> = {
  en: {
    langName: "English",
    clause: "Governing Language Notice: This document is translated into local languages for convenience only. In the event of any conflict, ambiguity, or discrepancy between this translation and the English original, the English version shall prevail and govern.",
  },
  ko: {
    langName: "한국어",
    clause: "언어 우선권 고지: 본 번역본은 이용자의 편의를 위해서만 제공됩니다. 본 번역본과 영문 원문(English Original) 사이에 해석상 불일치, 충돌 또는 모호함이 발생하는 경우, 영문 원문이 최우선적인 법적 효력을 가집니다.",
  },
  ja: {
    langName: "日本語",
    clause: "優先言語に関する告知: 本翻訳文は利用者の利便性のためにのみ提供されています。本翻訳文と英文原文（English Original）との間に解釈上の齟齬、矛盾、または不一致が存在する場合、英文原文が優先して法的効力を有します。",
  },
  de: {
    langName: "Deutsch",
    clause: "Maßgebliche Sprachfassung: Diese Übersetzung dient lediglich der Orientierung. Im Falle von Abweichungen, Widersprüchen oder Unklarheiten zwischen dieser Übersetzung und dem englischen Original ist allein die englische Fassung rechtlich maßgebend.",
  },
  fr: {
    langName: "Français",
    clause: "Clause de langue prévalante: La présente traduction est fournie uniquement à titre d'information. En cas de divergence, de contradiction ou d'ambiguïté entre cette traduction et l'original anglais, la version anglaise prévaudra et fera seule foi.",
  },
  es: {
    langName: "Español",
    clause: "Cláusula de Idioma Prevalente: La presente traducción se ofrece únicamente para su comodidad. En caso de conflicto, discrepancia o ambigüedad entre esta traducción y el original en inglés, prevalecerá y regirá la versión en inglés.",
  },
  "pt-BR": {
    langName: "Português (Brasil)",
    clause: "Aviso de Idioma Prevalente: Esta tradução é fornecida apenas para sua conveniência. Em caso de qualquer conflito, divergência ou ambiguidade entre esta tradução e o original em inglês, a versão em inglês prevalecerá e regerá todos os efeitos legais.",
  },
  "zh-CN": {
    langName: "简体中文",
    clause: "主导语言声明：本译本仅供参考和方便阅读之用。若本译本与英文原文（English Original）存在任何歧义、冲突或不一致之处，应以英文原文为准并具有最终法律效力。",
  },
  "zh-TW": {
    langName: "繁體中文",
    clause: "主導語言聲明：本譯本僅供參考與方便閱讀之用。若本譯本與英文原文（English Original）存在任何歧義、衝突或不一致之處，應以英文原文為準並具有最終法律效力。",
  },
  it: {
    langName: "Italiano",
    clause: "Clausola di Lingua Prevalente: La presente traduzione è fornita solo per comodità dell'utente. In caso di difformità, conflitto o ambiguità tra questa traduzione e l'originale inglese, prevarrà e farà fede esclusivamente la versione inglese.",
  },
  nl: {
    langName: "Nederlands",
    clause: "Kennisgeving Heersende Taal: Deze vertaling wordt uitsluitend ter informatie verstrekt. In geval van tegenstrijdigheden, ambiguïteit of verschillen tussen deze vertaling en het Engelse origineel, is de Engelse versie doorslaggevend en rechtsgeldig.",
  },
  ru: {
    langName: "Русский",
    clause: "Оговорка о превалирующем языке: Данный перевод предоставлен исключительно для удобства. В случае любых расхождений, противоречий или двусмысленностей между данным переводом и оригиналом на английском языке, юридическую силу имеет оригинал на английском языке.",
  },
  vi: {
    langName: "Tiếng Việt",
    clause: "Thông Báo Ngôn Ngữ Ưu Tiên: Bản dịch này chỉ được cung cấp nhằm mục đích thuận tiện. Nếu có bất kỳ sự khác biệt, mâu thuẫn hoặc mơ hồ nào giữa bản dịch này và bản gốc tiếng Anh, bản tiếng Anh sẽ có giá trị pháp lý cao nhất và quyết định.",
  },
  tl: {
    langName: "Tagalog",
    clause: "Pabatid sa Umiiral na Wika: Ang pagsasalin na ito ay ibinigay para sa kaginhawaan lamang. Sa kaganapan ng anumang hidwaan o hindi pagkakatugma sa pagitan ng salin na ito at ng orihinal sa Ingles, ang bersyon sa Ingles ang manghihimasok at mamamahala.",
  },
  id: {
    langName: "Bahasa Indonesia",
    clause: "Pernyataan Bahasa yang Berlaku: Terjemahan ini disediakan hanya untuk kemudahan. Jika terjadi perbedaan, konflik, atau ambiguitas antara terjemahan ini dan versi asli bahasa Inggris, versi bahasa Inggris yang akan berlaku dan mengikat secara hukum.",
  },
  th: {
    langName: "ไทย",
    clause: "ข้อกำหนดเรื่องภาษาที่มีผลบังคับใช้: ฉบับแปลนี้จัดทำขึ้นเพื่อความสะดวกเท่านั้น หากมีความขัดแย้งหรือไม่สอดคล้องกันระหว่างฉบับแปลนี้และต้นฉบับภาษาอังกฤษ ให้ยึดถือฉบับภาษาอังกฤษเป็นหลักและมีผลบังคับใช้ทางกฎหมาย",
  },
  ar: {
    langName: "العربية",
    clause: "إشعار اللغة المعتمدة: تم تقديم هذه الترجمة لغرض التسهيل فقط. في حالة وجود أي تعارض أو عدم اتساق بين هذه الترجمة والأصل باللغة الإنجليزية، فإن النسخة باللغة الإنجليزية هي التي تسري وتكون لها الحجية القانونية.",
  },
  hi: {
    langName: "हिन्दी",
    clause: "प्रभावी भाषा संबंधी सूचना: यह अनुवाद केवल आपकी सुविधा के लिए प्रदान किया गया है। इस अनुवाद और अंग्रेजी मूल के बीच किसी भी विवाद या विसंगति की स्थिति में, अंग्रेजी संस्करण ही कानूनी रूप से मान्य और प्रभावी होगा।",
  },
};

/** 4대 권역별 법적 특칙 (Jurisdiction-Specific Addenda) */
export const JURISDICTION_ADDENDA: JurisdictionAddendum[] = [
  {
    id: "eu",
    regionName: "유럽 연합 (EU/EEA)",
    flag: "🇪🇺",
    laws: "GDPR & ePrivacy Directive (Loi Toubon 적용)",
    title: "European Union (EU/EEA) Specific Statutory Rights",
    content: [
      "1. Legal Basis for Terminal Access (ePrivacy Art. 5(3)): Access to terminal storage (localStorage/IndexedDB) for core application preferences and local vault features is executed under the strict necessity exemption for user-requested information society services. Non-essential telemetry is strictly governed by prior explicit opt-in consent.",
      "2. French Consumer Notice (Loi Toubon & Code de la consommation L.111-1): Non-waivable mandatory statutory provisions of the French Code de la consommation apply to French residents. Any English prevailing clause shall be deemed unwritten (réputée non écrite) to the extent it conflicts with mandatory French consumer disclosures.",
      "3. Supervisory Authority Rights: EU users retain the right to lodge a complaint with their local Data Protection Authority (DPA) pursuant to GDPR Article 77.",
    ],
  },
  {
    id: "ja",
    regionName: "일본 (Japan)",
    flag: "🇯🇵",
    laws: "APPI & 소비자계약법 (消費者契約法)",
    title: "日本国居住者向け Consumer Protection & APPI Addendum",
    content: [
      "1. 個人情報取扱事業者に関する告知 (APPI Art. 21): SNAP CUTは変換処理のためファイルをHTTPS暗号化通信でサーバーへ送信し、約1時間保管した後に順次自動削除します。システムエラーログ収集時に個人関連情報(PRI)が生成される場合、APPI第21条に基づき利用目的を明示します。",
      "2. 消費者契約法 (Consumer Contract Act Arts. 8-10) の適用: 本規約の免責条項 (Limitation of Liability) は、SNAP CUTの故意または重大な過失による損害には適用されません。消費者契約法第8条〜第10条の強行規定に基づき、消費者の利益を一方的に害する条項は無効となります。",
      "3. 通則法第11条の適用: 法の適用に関する通則法第11条に基づき、日本国内の消費者は日本法の強行規定による保護を受ける権利を保持します。",
    ],
  },
  {
    id: "br",
    regionName: "브라질 (Brazil)",
    flag: "🇧🇷",
    laws: "LGPD & CDC (Código de Defesa do Consumidor)",
    title: "Anexo do Consumidor Brasileiro (LGPD & CDC)",
    content: [
      "1. Prevalência do CDC (Lei nº 8.078/1990): Em conformidade com os Artigos 31, 47 e 51 do Código de Defesa do Consumidor (CDC), todas as cláusulas contratuais serão interpretadas da maneira mais favorável ao consumidor brasileiro. Cláusulas de prevalência do idioma inglês são nulas de pleno direito se restringirem direitos fundamentais do consumidor.",
      "2. Base Legal LGPD (Lei nº 13.709/2018): O processamento de arquivos para conversão e o armazenamento temporário no servidor (excluído automaticamente após cerca de 1 hora) observam os princípios da finalidade, necessidade e transparência do Artigo 7º da LGPD. O usuário pode exercer seus direitos perante a ANPD a qualquer momento.",
    ],
  },
  {
    id: "us",
    regionName: "미국 (USA / California)",
    flag: "🇺🇸",
    laws: "CCPA/CPRA & Cal. Civ. Code §1632/1632.5",
    title: "California Consumer Privacy Act & Statutory Savings Clause",
    content: [
      "1. Notice at Collection (CCPA/CPRA): SNAP CUT does not collect, sell, or share personal information or device media files for monetary or cross-context behavioral advertising.",
      "2. Statutory Savings Clause (California Civil Code Section 1632 & Section 1632.5): Pursuant to Cal. Civ. Code Section 1632, where negotiations or disclosures are provided in Spanish, Chinese, Tagalog, Vietnamese, or Korean, this Agreement preserves all statutory rights of rescission if material terms substantially conflict with provided translations. Nothing herein limits rights guaranteed under Cal. Civ. Code Section 1632/1632.5.",
    ],
  },
];

const LEGAL_CONTACT_EMAIL =
  ((import.meta.env.VITE_CONTACT_EMAIL as string | undefined) || "").trim() || "문의 페이지(/contact)";

/** 1. 개인정보 처리방침 (Privacy Policy) */
export const PRIVACY_POLICY_DOC: LegalDocumentData = {
  slug: "privacy",
  badge: "LEGAL & PRIVACY COMPLIANCE",
  enTitle: "Privacy Policy",
  koTitle: "개인정보 처리방침",
  lastUpdated: "2026-12-02",
  sections: [
    {
      id: "sec-1",
      enTitle: "Section 1. Data Processing & Automatic Retention",
      koTitle: "제1조 (데이터 처리 방식 및 자동 삭제 원칙)",
      enContent: [
        "1.1 Processing Location & Retention: Most SNAP CUT tools transmit files over encrypted HTTPS to SNAP CUT servers for processing, while select tools (such as perspective crop, QR generation, and PDF signing) run locally within your browser. Uploaded and output files processed on our servers are stored for approximately 1 hour to provide downloads and then automatically deleted sequentially.",
        "1.2 Local Data Persistence: To support user preferences and workflow presets, the Service utilizes local browser storage interfaces (localStorage, sessionStorage, IndexedDB). Data stored locally remains on your device and can be cleared at any time via browser settings.",
        "1.3 Minimal Telemetry & Diagnostics: Non-payload operational telemetry and error diagnostics may be processed strictly for service stability and debugging.",
        "1.4 Payment Processing Delegation: Paid pass transactions are processed via Toss Payments (KRW), and SNAP CUT does not directly store sensitive card numbers or payment credentials.",
        "1.5 External Example Images: Some example photos on tool introduction pages are loaded directly from Unsplash (images.unsplash.com). When this happens, your browser connects to Unsplash's servers, so your IP address and browser information may be sent to Unsplash. Files you upload are never sent to Unsplash.",
      ],
      koContent: [
        "1.1 처리 위치 및 자동 삭제 원칙: SNAP CUT의 대부분 도구는 암호화(HTTPS) 전송을 통해 SNAP CUT 서버에서 파일을 처리하며, 일부 도구(원근 보정·QR 생성·PDF 서명 등)는 이용자 브라우저 내부에서 처리됩니다. 서버에서 처리되는 업로드 및 결과 파일은 다운로드 제공을 위해 약 1시간 보관된 후 순차적으로 자동 삭제됩니다.",
        "1.2 로컬 데이터 저장 및 관리: 이용자 설정과 워크플로우 프리셋 유지를 위해 브라우저 내 로컬 저장소(localStorage, sessionStorage, IndexedDB)를 활용합니다. 해당 데이터는 이용자 기기 내에만 존재하며 브라우저 설정에서 언제든 삭제할 수 있습니다.",
        "1.3 최소한의 기술 진단 정보: 서비스 안정성 확보 및 오류 수정을 위해 파일 내용을 포함하지 않는 최소한의 비식별 진단 로그를 처리할 수 있습니다.",
        "1.4 결제 처리 위탁 고지: 유료 플랜 이용 시 결제 처리를 위해 공인 결제대행사(토스페이먼츠 등)에 결제 업무를 위탁하며, 당사는 카드번호 등 민감 결제 정보를 직접 저장하지 않습니다.",
        "1.5 외부 예시 이미지 불러오기: 도구 소개 화면의 일부 예시 사진은 Unsplash(images.unsplash.com)에서 직접 불러옵니다. 이때 이용자의 브라우저가 Unsplash 서버에 접속하므로 IP 주소와 브라우저 정보가 Unsplash에 전달될 수 있습니다. 이용자가 올린 파일은 Unsplash로 전송되지 않습니다.",
      ],
    },
    {
      id: "sec-2",
      enTitle: "Section 2. Data Subject Rights & Multi-Jurisdictional Compliance",
      koTitle: "제2조 (정보주체의 권리 및 글로벌 관할권 준수)",
      enContent: [
        "2.1 Global Privacy Rights: In accordance with the EU General Data Protection Regulation (GDPR), California Consumer Privacy Act as amended (CCPA/CPRA), Japan's Act on the Protection of Personal Information (APPI), Brazil's Lei Geral de Proteção de Dados (LGPD), and South Korea's Personal Information Protection Act (PIPA), users retain the right to access, rectify, delete, restrict processing, and opt-out of optional telemetry collection.",
        "2.2 No Sale or Sharing of Personal Data: SNAP CUT does not 'sell' or 'share' personal information or consumer health/media data for cross-context behavioral advertising or monetary consideration as defined under Cal. Civ. Code Section 1798.140 and applicable global privacy statutes.",
      ],
      koContent: [
        "2.1 정보주체의 권리 행사: 이용자는 GDPR, CCPA/CPRA, APPI, LGPD, PIPA 등 관할 지역 법령에 따라 자신의 개인정보에 대한 열람, 정정, 삭제, 처리정지 및 선택적 텔레메트리 수집에 대한 거부권을 행사할 수 있습니다.",
        "2.2 개인정보의 판매 및 공유 금지: SNAP CUT은 이용자의 개인정보 및 미디어 데이터를 타겟팅 광고나 상업적 목적으로 제3자에게 판매(Sale)하거나 공유(Share)하지 않습니다.",
      ],
    },
    {
      id: "sec-3",
      enTitle: "Section 3. Third-Party Advertising & Partner Disclosures (Google AdSense)",
      koTitle: "제3조 (제3자 광고 사업자 및 파트너 고지 - Google AdSense)",
      enContent: [
        "3.1 Third-Party Ad Cookies & Opt-Out: The Service partners with authorized third-party ad networks, including Google AdSense, to display advertisements. Google and its certified ad technology providers use cookies (such as the DoubleClick DART cookie) and anonymous identifiers to serve ads based on a user's prior visits to this website or other websites. Users located in the EEA, UK, or Switzerland may configure ad consent via our IAB TCF v2.2 compliant consent banner. All users globally may opt out of personalized advertising by visiting Google Ads Settings (https://adssettings.google.com) or www.aboutads.info.",
      ],
      koContent: [
        "3.1 맞춤형 광고 쿠키 및 옵트아웃: 본 서비스는 구글(Google AdSense)을 포함한 공인된 제3자 광고 사업자를 통해 배너 광고를 게재합니다. 구글 및 광고 기술 파트너사는 이용자가 본 사이트 및 인터넷상의 다른 웹사이트를 방문한 이력을 바탕으로 관련성 높은 광고를 제공하기 위해 쿠키(예: DoubleClick DART 쿠키) 및 기기 식별자를 사용할 수 있습니다. 이용자는 언제든지 Google 광고 설정(https://adssettings.google.com) 또는 www.aboutads.info를 통해 맞춤형 광고 수신을 거부(Opt-Out)할 수 있으며, 유럽(EEA/UK) 지역 이용자는 서비스 내 동의 관리 배너를 통해 선택권을 행사할 수 있습니다.",
      ],
    },
  ],
};

/** 2. 서비스 이용약관 (Terms of Service) */
export const TERMS_OF_SERVICE_DOC: LegalDocumentData = {
  slug: "terms",
  badge: "TERMS OF SERVICE",
  enTitle: "Terms of Service",
  koTitle: "서비스 이용약관",
  lastUpdated: "2026-11-29",
  sections: [
    {
      id: "sec-1",
      enTitle: "Section 1. Service Execution Environment & Limitation of Liability",
      koTitle: "제1조 (서비스 실행 환경 및 책임의 제한)",
      enContent: [
        "1.1 Processing Environment: Most SNAP CUT tools process files on our servers via encrypted HTTPS transmission (with uploaded and output files stored for approximately 1 hour to provide downloads and then automatically deleted sequentially), while select tools run locally within the User's web browser. Processing speed and stability depend on the User's device resources, browser environment, and network conditions.",
        "1.2 Limitation of Liability: TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL SNAP CUT, ITS DEVELOPERS, OR AFFILIATES BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES, INCLUDING BUT NOT LIMITED TO DATA LOSS, BROWSER CRASHES, OR PROCESSING ERRORS ARISING OUT OF OR IN CONNECTION WITH THE USE OF THE SERVICE. THE SERVICE IS PROVIDED 'AS IS' AND 'AS AVAILABLE' WITHOUT WARRANTIES OF ANY KIND.",
      ],
      koContent: [
        "1.1 처리 환경: SNAP CUT의 대부분 도구는 암호화(HTTPS) 전송을 통해 서버에서 파일을 처리하며, 업로드 및 결과 파일은 다운로드 제공을 위해 약 1시간 보관된 후 순차적으로 자동 삭제됩니다. 일부 도구(원근 보정·QR 생성·PDF 서명 등)는 이용자의 웹 브라우저 내부에서 처리됩니다. 처리 속도 및 안정성은 이용자 기기의 성능, 브라우저 상태 및 네트워크 환경에 영향을 받을 수 있습니다.",
        "1.2 책임의 제한 (Limitation of Liability): 관련 법령이 허용하는 범위 내에서, SNAP CUT 및 개발자는 서비스 이용 과정에서 발생한 브라우저 오류, 네트워크 중단 또는 파일 훼손에 대해 직접·간접적 손해배상 책임을 지지 않습니다. 본 서비스는 별도의 명시적·묵시적 보증 없이 '있는 그대로(AS-IS)' 제공됩니다.",
      ],
    },
    {
      id: "sec-2",
      enTitle: "Section 2. Open Source Licensing & AGPLv3 Compliance",
      koTitle: "제2조 (오픈소스 라이선스 및 AGPLv3 준수)",
      enContent: [
        "2.1 AGPLv3 Core Engine Notice: SNAP CUT incorporates media processing engines licensed under the GNU Affero General Public License v3.0 (AGPLv3). Pursuant to Sections 6 and 13 of the AGPLv3, the complete Corresponding Source code for all modified AGPLv3 components and combined media engine modules is publicly available for inspection and download at our official repository.",
      ],
      koContent: [
        "2.1 AGPLv3 라이선스 고지: SNAP CUT의 핵심 미디어 엔진은 GNU Affero General Public License v3.0 (AGPLv3)에 따라 라이선스가 부여됩니다. AGPLv3 제6조 및 제13조에 의거하여, 네트워크로 상호작용하거나 브라우저로 배포되는 모든 해당 소스코드 및 수정본의 전체 대응 소스코드는 당사의 공식 저장소를 통해 무상으로 공개됩니다.",
      ],
    },
    {
      id: "sec-3",
      enTitle: "Section 3. Third-Party Trademark Disclaimer",
      koTitle: "제3조 (타사 상표권 무관 고지)",
      enContent: [
        "3.1 Non-Affiliation Disclaimer: SNAP CUT is an independent open-source software project. SNAP CUT is NOT affiliated, associated, authorized, endorsed by, or in any way officially connected with iLovePDF, Smallpdf, CloudConvert, or any of their subsidiaries or affiliates. All third-party product names, logos, and brands are trademarks or registered trademarks of their respective holders. Their use does not imply any affiliation or endorsement.",
      ],
      koContent: [
        "3.1 제3자 상표 비제휴 선언: SNAP CUT은 독립된 오픈소스 프로젝트이며, iLovePDF, Smallpdf, CloudConvert 등 타사 서비스나 그 자회사 및 관계사와 어떠한 제휴, 승인, 후원 또는 공식 연관 관계도 없습니다. 문서 내 언급되는 모든 제3자 상표 및 브랜드명은 해당 소유자의 고유 자산입니다.",
      ],
    },
    {
      id: "sec-4",
      enTitle: "Section 4. Affiliate Marketing & Commercial Disclosure (FTC Compliance)",
      koTitle: "제4조 (제휴 마케팅 및 경제적 이해관계 고지 - 공정위 심사지침 준수)",
      enContent: [
        "4.1 Affiliate Endorsement Disclosure: SNAP CUT participates in affiliate marketing programs, including the Amazon Services LLC Associates Program and Coupang Partners. Certain hardware recommendations, tutorial pro-tips, and equipment links throughout the Service contain affiliate tracking links. If you click on an affiliate link and make a purchase, SNAP CUT may receive a referral fee or commission at zero additional cost to you. We maintain strict editorial independence, and affiliate relationships never compromise the algorithmic integrity or objectivity of our tool benchmarks.",
      ],
      koContent: [
        "4.1 제휴 수수료 수취 고지: 본 서비스는 쿠팡 파트너스 및 Amazon Associates 등 공식 제휴 마케팅 프로그램에 참여하고 있습니다. 서비스 내 프로 팁(Pro Tips) 및 추천 장비 링크 중 일부는 제휴 추적 링크를 포함하고 있으며, 이용자가 해당 링크를 통해 상품을 구매할 경우 SNAP CUT은 추천인 수수료를 제공받을 수 있습니다. 이는 이용자의 최종 결제 금액에 일체의 영향을 미치지 않으며, 당사는 공정거래위원회의 '추천·보증 등에 관한 표시·광고 심사지침' 및 미국 FTC 가이드라인을 엄격히 준수합니다.",
      ],
    },
    {
      id: "sec-5",
      enTitle: "Section 5. Governing Law & Dispute Resolution",
      koTitle: "제5조 (준거법 및 분쟁 해결)",
      enContent: [
        "5.1 Governing Law: Subject to non-waivable statutory consumer protection laws in your jurisdiction, these Terms shall be governed by and construed in accordance with the laws of the Republic of Korea, and any disputes shall be resolved by the competent court under the Civil Procedure Act of Korea.",
      ],
      koContent: [
        "5.1 준거법: 이용자 거주지의 강제적 소비자 보호 법령을 침해하지 않는 범위 내에서, 본 약관은 대한민국 법령에 따라 해석되며 분쟁은 민사소송법에 따른 관할 법원에서 해결합니다.",
      ],
    },
    {
      id: "sec-6",
      enTitle: "Section 6. Free Usage, Paid Passes & Withdrawal",
      koTitle: "제6조 (무료 이용 범위·유료 패스·청약철회)",
      enContent: [
        "6.1 Free Usage Allowance: Without signup or payment, guests receive 10 daily server tool uses and signed-in members receive 25 daily uses (reset daily at 00:00 KST). Free batch processing supports up to 3 files (up to 100 files with point-based VIP).",
        "6.2 Paid Pass Terms: Paid passes consist of the 1-Day Pass (₩990 for 24 hours) and the PRO 30-Day Pass (₩3,900 for 30 days), both VAT included, one-time KRW payments via Toss Payments with no auto-renewal or recurring billing.",
        `6.3 Withdrawal & Refund Policy: Full refund is available within 7 days of payment only if no file has been processed using the pass. Once any processing occurs with the pass, delivery of digital content is deemed started and refunds are not available. Refund requests: ${LEGAL_CONTACT_EMAIL}.`,
        "6.4 Browser Storage of Pass: The pass token is stored in the browser used for payment. If browser storage or history is cleared, the pass cannot be restored (no device recovery feature).",
      ],
      koContent: [
        "6.1 무료 이용 범위: 회원가입·결제 없이 하루 비로그인 10회, 로그인 회원 25회까지 무료로 이용할 수 있으며 매일 한국 시간 자정(00:00 KST)에 초기화됩니다. 무료 일괄 처리는 최대 3장(포인트 VIP 최대 100장)까지 지원됩니다.",
        "6.2 유료 패스 이용 조건: 유료 패스는 1일 패스 ₩990(24시간) 및 PRO 30일 패스 ₩3,900(30일)으로 구성되며, 모두 VAT 포함 1회 결제 상품으로 자동연장이나 정기결제가 발생하지 않습니다. 결제는 토스페이먼츠 원화(KRW) 결제로만 진행됩니다.",
        `6.3 청약철회 및 환불 정책: 결제 후 7일 이내이고 패스로 파일을 처리한 이력이 없는 경우에 한해 전액 환불됩니다. 패스로 1회라도 처리한 이력이 있는 경우 디지털 콘텐츠 제공이 개시된 것으로 보아 환불이 불가합니다. 환불 신청은 ${LEGAL_CONTACT_EMAIL}로 접수할 수 있습니다.`,
        "6.4 패스 보관 및 복구 안내: 발급된 패스는 결제한 브라우저에 저장되며, 브라우저 저장소·방문 기록을 삭제하면 다시 불러올 수 없습니다(별도 기기 복구 기능 없음).",
      ],
    },
  ],
};

/** 3. 쿠키 정책 (Cookie Policy) */
export const COOKIE_POLICY_DOC: LegalDocumentData = {
  slug: "cookies",
  badge: "LEGAL & COOKIE COMPLIANCE",
  enTitle: "Cookie Policy",
  koTitle: "쿠키 정책",
  lastUpdated: "2026-11-25",
  sections: [
    {
      id: "sec-1",
      enTitle: "Section 1. Browser Storage & Local Persistence Architecture",
      koTitle: "제1조 (브라우저 저장소 및 제3자 광고 쿠키 정책)",
      enContent: [
        "1.1 Terminal Storage & Third-Party Advertising Cookies: SNAP CUT processes most tools on our servers via encrypted HTTPS (with uploaded and output files stored for approximately 1 hour to provide downloads and then automatically deleted sequentially) and uses browser terminal storage APIs (localStorage and IndexedDB) for user preferences and local vault features without deploying native tracking pixels. However, to sustain free public access, authorized third-party ad providers (specifically Google AdSense) place standard advertising cookies on your terminal equipment to serve contextual and interest-based ads.",
        "1.2 Classification of Local Storage Items & Cookies:",
        "  - Strictly Necessary Storage: snapcut_local_vault (IndexedDB - stores user-saved local vault files), snapcut_ui_pref (localStorage - stores user theme and language options). Exempt from consent requirements under ePrivacy Art. 5(3) as strictly necessary for service delivery.",
        "  - Third-Party Advertising Cookies (Google AdSense): Cookies such as DoubleClick (IDE), __gads, and __gpi are utilized for ad frequency capping, fraud prevention, and personalized ad delivery based on valid consent where mandated by regional laws (e.g., GDPR/ePrivacy).",
        "  - Optional Telemetry (Consent Required): telemetry_optin (1st-party cookie - persists analytics consent preference), diag_metrics_id (localStorage - pseudonymized instance UUID attached to crash diagnostics).",
      ],
      koContent: [
        "1.1 터미널 저장소 및 광고 쿠키 활용: SNAP CUT은 자체적인 사용자 추적 픽셀을 설치하지 않으며, 대부분 도구는 암호화(HTTPS) 전송을 통한 서버 처리(업로드 및 결과 파일은 다운로드 제공을 위해 약 1시간 보관된 후 순차적으로 자동 삭제)로 동작하고 이용자 설정 및 로컬 보관함 기능을 위해 브라우저 터미널 저장소(localStorage, IndexedDB)를 활용합니다. 단, 서비스의 무료 제공을 위해 승인된 제3자 광고 파트너(Google AdSense)는 광고 송출, 부정 노출 방지 및 맞춤형 광고 편성을 위한 쿠키를 이용자 기기에 설치할 수 있습니다.",
        "1.2 로컬 저장소 및 쿠키 항목 구분:",
        "  - 필수 저장소 (Strictly Necessary): snapcut_local_vault (IndexedDB - 이용자 로컬 보관함 저장), snapcut_ui_pref (localStorage - UI 테마 및 언어 설정). 서비스 제공에 필수적인 항목으로 ePrivacy 지침 및 국내 법령상 사전 동의 대상에서 제외됩니다.",
        "  - 제3자 광고 쿠키 (Google AdSense): DoubleClick(IDE), __gads, __gpi 등 광고 노출 빈도 제어, 어뷰징 방지 및 관련 법령상 이용자의 적법한 동의에 기반한 개인화 광고 송출에 사용됩니다.",
        "  - 선택적 분석 항목 (Opt-In 필요): telemetry_optin (쿠키 - 분석 동의 여부 저장), diag_metrics_id (localStorage - 시스템 에러 진단용 가명화 UUID).",
      ],
    },
    {
      id: "sec-2",
      enTitle: "Section 2. User Control & Opt-Out",
      koTitle: "제2조 (이용자의 제어권 및 Opt-Out 방법)",
      enContent: [
        "2.1 Managing Local Data: Users may manage or withdraw consent for optional telemetry at any time via the Privacy Settings panel. You can clear cached site data and local preferences at any time by clearing your browser's site storage (Clear Site Data).",
      ],
      koContent: [
        "2.1 데이터 삭제 및 거부: 이용자는 서비스 내 설정 메뉴에서 선택적 텔레메트리 동의를 언제든지 철회할 수 있습니다. 브라우저의 '사이트 데이터 삭제(Clear Site Data)' 기능을 수행하면 캐시된 사이트 데이터와 로컬 설정이 삭제됩니다.",
      ],
    },
  ],
};

