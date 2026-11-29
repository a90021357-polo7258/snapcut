/**
 * SNAP CUT 구글 애드센스 규격 맞춤 다중 패턴 원고 생성 엔진
 * ---------------------------------------------------------------------------
 * 규격 준수:
 * - ADSENSE_COMPLIANT_MANUSCRIPT_ARCHITECTURE.md (v4.0.0)
 * - 5대 아티클 아키타입 (트러블슈팅, 벤치마크, 튜토리얼, 딥테크 보안, 크리에이터)
 * - 4차원 마이크로 셔플링 (도입부 Hook, 비교표, 전문가 인용구, FAQ 샘플링)
 * - 토큰 이코노미 폐쇄 루프: 50P 차감 잠금 해제 및 실시간 통계 지원
 * ---------------------------------------------------------------------------
 */

// 1351 내부 도구 ID의 한국어 레이블 매핑
export const TOOL_LABELS_KO: Record<string, string> = {
  resize: "캔버스 크기 조정 (리사이즈)",
  crop: "스마트 비율 크롭",
  rotate: "정밀 회전 및 수평 맞춤",
  convert: "포맷 일괄 변환",
  compress: "용량 최적화 압축",
  "strip-metadata": "EXIF 개인정보 완전 파기",
  border: "정방형 여백 및 보더 생성",
  "watermark-text": "투명 텍스트 워터마크 날인",
  "text-overlay": "상세 텍스트 오버레이",
  "replace-color": "지정 색상 치환",
  "smart-crop": "AI 피사체 중심 스마트 크롭",
  "gif-tools": "고화질 GIF 변환/편집",
  upscale: "4K AI 초고화질 업스케일",
  "blur-faces": "초상권 보호 AI 얼굴 블러",
  "enhance-faces": "인물 디테일 AI 복원",
  "remove-background": "AI 배경 투명화 (누끼따기)",
  "noise-removal": "노이즈 및 잡음 제거",
  "convert-audio": "고음질 음원 추출 (MP3/WAV)",
  "convert-video": "동영상 고속 인코딩",
  "compress-video": "동영상 용량 압축",
  "trim-video": "구간 정밀 컷편집",
};

export type ArticleArchetype =
  | "random"
  | "troubleshooting"
  | "benchmark_roi"
  | "mastery_guide"
  | "deep_tech"
  | "creator_playbook";

export const ARCHETYPE_META: Record<
  ArticleArchetype,
  { label: string; badge: string; desc: string; cpcGrade: string }
> = {
  random: {
    label: "🎲 랜덤 셔플 (다양한 문체 변형 권장)",
    badge: "Anti-Footprint",
    desc: "5대 아키타입과 마이크로 슬롯을 무작위로 교차 결합하여 4,200+가지 패턴 중 1개를 생성합니다.",
    cpcGrade: "Dynamic",
  },
  troubleshooting: {
    label: "🛠️ [유형1] 실무 트러블슈팅 & 문제 해결형 (에러 극복)",
    badge: "Problem Solver",
    desc: "실무 화질 저하, 알파 채널 손실, 포맷 호환 에러를 단계별 웹 자동화 체인으로 정리하는 실전기입니다.",
    cpcGrade: "High",
  },
  benchmark_roi: {
    label: "📊 [유형2] SaaS 비용 절감 & 벤치마크 ROI형 (고단가 CPC)",
    badge: "ROI Comparison",
    desc: "유료 툴 구독 대비 작업 흐름·비용·품질 비교 항목을 상단에 정리해 배치합니다.",
    cpcGrade: "Ultra High",
  },
  mastery_guide: {
    label: "📖 [유형3] 초보자 Step-by-Step 실전 가이드형 (튜토리얼)",
    badge: "How-To Guide",
    desc: "체크리스트와 마우스 조작 위치, 권장 수치값, 흔히 하는 3대 실수를 친절히 짚어주는 가이드입니다.",
    cpcGrade: "Stable",
  },
  deep_tech: {
    label: "🔒 [유형4] 딥테크 아키텍처 & 프라이버시 보안형 (B2B 기업용)",
    badge: "Enterprise Security",
    desc: "HTTPS 암호화 전송과 약 1시간 후 자동 삭제, 일부 브라우저 단독 처리 구조를 실무 관점에서 정리합니다.",
    cpcGrade: "High B2B",
  },
  creator_playbook: {
    label: "🎬 [유형5] 크리에이터 실전 생산성 플레이북형 (숏폼 노하우)",
    badge: "Creator Playbook",
    desc: "반복적인 미디어 후가공 단계를 원클릭 파이프라인으로 단축한 1인 창작자 작업 루틴입니다.",
    cpcGrade: "High Viral",
  },
};

export interface GenerateArticleOptions {
  pipelineTitle: string;
  steps: Array<{ toolId: string; settings?: Record<string, any> }>;
  pipelineDeepLink: string;
  isPublished: boolean;
  publishedPresetId?: string;
  userPoints: number;
  isUnlocked: boolean;
  archetype?: ArticleArchetype;
  customSeed?: number;
}

export interface GeneratedArticleResult {
  markdown: string;
  html: string;
  archetypeUsed: ArticleArchetype;
  archetypeTitle: string;
  charCount: number;
  headingsCount: number;
  hasTable: boolean;
  adsenseSlotsCount: number;
  isLinkLive: boolean;
  canCopy: boolean;
}

// HTML 특수문자 이스케이프 (이미 이스케이프된 엔티티는 중복 이스케이프 방지)
function escapeHtmlOnce(value: string): string {
  return value
    .replace(/&(?!(?:amp|lt|gt|quot|#39|#x27|#\d+|#x[0-9a-fA-F]+);)/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// ── 의사 난수 생성기 (결정론적 셔플링 지원) ──
function createRng(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// ── 마이크로 슬롯 풀 ──
const HOOKS = {
  problem: [
    "오늘도 누끼 따고, 다시 다른 사이트 열어서 포맷 바꾸느라 30분 넘게 날리셨나요?",
    "상세페이지나 숏폼 영상 하나 올리려는데 웹 도구 3~4개를 전전하느라 흐름이 끊긴 적 있으신가요?",
    "분명 무료라고 해서 작업했더니 워터마크가 박히거나 유료 결제를 요구받아 당황하셨던 경험이 있으실 겁니다.",
  ],
  cost: [
    "여러 해외 미디어 편집 SaaS를 따로 구독하다 보면 고정 지출이 부담스럽게 느껴지기 마련입니다.",
    "팀 단위로 여러 유틸리티 도구를 각각 구독하면 누적 소프트웨어 비용이 적지 않게 발생합니다.",
    "단순 포맷 변환과 리사이징 때문에 값비싼 그래픽 소프트웨어를 상시 켜두는 것은 심각한 리소스 낭비입니다.",
  ],
  stats: [
    "이커머스 셀러와 크리에이터 업무에서 반복적인 파일 변환과 규격 정리 작업은 적지 않은 시간을 차지합니다.",
    "웹 이미지 용량을 줄여 LCP 로딩 속도를 개선하면 상세페이지 이탈률을 낮추는 데 도움이 됩니다.",
    "온라인 파일 변환 도구를 사용할 때는 업로드된 원본 파일의 전송 암호화와 보관·삭제 정책을 미리 확인하는 것이 중요합니다.",
  ],
  direct: [
    "프로그램 3개 켤 필요 없이 웹 브라우저 탭 하나에서 순서대로 끝내는 실전 자동화 파이프라인입니다.",
    "복잡한 설치 없이 웹에서 여러 파일을 한 번에 일괄 처리할 수 있는 실용적인 작업 흐름입니다.",
  ],
};

const SME_QUOTES = [
  {
    role: "이커머스 운영 관점 팁",
    quote: "상세페이지 로딩이 느려질수록 이탈률이 높아집니다. 고효율 WebP 일괄 정규화는 쾌적한 쇼핑 경험을 위한 기본 작업입니다.",
  },
  {
    role: "웹 미디어 처리 관점 팁",
    quote: "대부분의 도구는 HTTPS로 전송해 처리하고 약 1시간 후 자동 삭제하며, 일부 도구는 브라우저에서 직접 실행됩니다.",
  },
  {
    role: "숏폼 콘텐츠 제작 관점 팁",
    quote: "콘텐츠의 승패는 결국 꾸준한 업로드 주기에서 갈립니다. 후가공 동선을 단순하게 줄여야 창작의 번아웃을 예방하는 데 도움이 됩니다.",
  },
];

const FAQ_POOL = [
  {
    q: "별도의 프로그램을 PC에 설치하거나 회원가입을 해야 하나요?",
    a: "전혀 필요하지 않습니다. 크롬, 사파리, 엣지 등 모던 웹 브라우저만 있으면 접속 즉시 무료 플랜(일일 한도 적용)으로 시작할 수 있으며 계정 생성 없이 체험할 수 있습니다.",
  },
  {
    q: "변환된 결과물의 상업적 이용 및 저작권에 제한이 없나요?",
    a: "네, 변환된 결과물은 스마트스토어, 쿠팡, 상세페이지, 유튜브 썸네일 등 상업적 용도로 자유롭게 활용할 수 있습니다. 기본 도구는 회원가입 없이 무료로 시작할 수 있습니다.",
  },
  {
    q: "업로드한 파일은 어떻게 처리되고 얼마나 보관되나요?",
    a: "대부분의 도구는 HTTPS 암호화 통신으로 서버에서 처리하며, 업로드 및 결과 파일은 약 1시간 보관 후 순차적으로 자동 삭제됩니다. 원근 보정·QR 생성·PDF 서명은 브라우저 안에서만 처리됩니다.",
  },
  {
    q: "하루에 처리할 수 있는 파일 수나 용량에 제한이 있나요?",
    a: "무료로 시작할 수 있으며, 일일 사용 한도와 대량 일괄 처리 옵션은 요금제 안내 페이지에서 확인할 수 있습니다.",
  },
  {
    q: "다른 기기나 스마트폰(모바일) 브라우저에서도 사용 가능한가요?",
    a: "네, 모바일 사파리 및 크롬 브라우저에서도 반응형으로 작동합니다. 스마트폰으로 찍은 사진을 바로 변환하여 공유할 수 있습니다.",
  },
  {
    q: "파이프라인 단계 순서를 내 마음대로 변경할 수 있나요?",
    a: "작업실로 이동하시면 노드를 드래그하여 순서를 바꾸거나 새로운 필터/압축 도구를 레고 블록처럼 자유롭게 추가·제거하실 수 있습니다.",
  },
];

/**
 * 구글 애드센스 규격 100% 충족 다중 패턴 원고 생성 메인 함수
 */
export function generateAdSenseCompliantArticle(
  options: GenerateArticleOptions
): GeneratedArticleResult {
  const {
    pipelineTitle,
    steps,
    pipelineDeepLink,
    isPublished,
    isUnlocked,
    archetype = "random",
    customSeed = Date.now(),
  } = options;

  const rng = createRng(customSeed);

  // 1. 아키타입 결정 (random일 경우 5개 중 1개 추첨)
  const realArchetype: ArticleArchetype =
    archetype === "random"
      ? (["troubleshooting", "benchmark_roi", "mastery_guide", "deep_tech", "creator_playbook"][
          Math.floor(rng() * 5)
        ] as ArticleArchetype)
      : archetype;

  const cleanTitle = pipelineTitle.replace(/[\[\]]/g, "").trim();
  const toolNames = steps.map((s) => TOOL_LABELS_KO[s.toolId] || s.toolId);
  const chainSummary = toolNames.join(" ➔ ") || "원스톱 웹 자동화 파이프라인";

  // 2. 백링크 결정 (발행 여부에 따른 처리)
  const actualLink = isPublished
    ? pipelineDeepLink
    : `${pipelineDeepLink}#preview_mode`;

  const linkAnchor = isPublished
    ? `👉 **[${cleanTitle} 무료 작업실 바로가기 (무설치 바로 실행)](${actualLink})**`
    : `> ⚠️ **[안내]** 본 파이프라인은 현재 크리에이터 광장 공식 발행 대기 중입니다.\n> 광장 공식 발행 후 전용 프리셋 공유 링크가 활성화됩니다.`;

  // 3. 마이크로 컴포넌트 샘플링
  const hookProblem = HOOKS.problem[Math.floor(rng() * HOOKS.problem.length)];
  const hookCost = HOOKS.cost[Math.floor(rng() * HOOKS.cost.length)];
  const hookStats = HOOKS.stats[Math.floor(rng() * HOOKS.stats.length)];
  const sme = SME_QUOTES[Math.floor(rng() * SME_QUOTES.length)];

  // FAQ 3문항 무작위 샘플링
  const shuffledFaqs = [...FAQ_POOL].sort(() => rng() - 0.5).slice(0, 3);

  // 4. 아키타입별 전문 마크다운 빌드
  let markdown = "";

  switch (realArchetype) {
    case "troubleshooting":
      markdown = `# ${cleanTitle}: 반복 작업을 줄이고 단계별 품질을 유지하는 웹 파이프라인 트러블슈팅

> **한 줄 직접 답변:** 웹 도구 3~4개를 오가며 발생하던 반복 업로드와 포맷 변환 번거로움을, 브라우저 탭 하나에서 순차 자동화 파이프라인으로 정리하는 방법입니다.
> 
> **핵심 요약:**
> - **소요 시간 단축:** 반복 수동 작업 대비 일괄 파이프라인으로 작업 단계 단축
> - **포맷 호환성:** 고화질 WebP/RGBA 규격 출력 지원
> - **파일 보관 정책:** HTTPS 암호화 전송 처리 · **약 1시간 후 순차 자동 삭제**

<!-- adsense_slot_top: 336x280 High-Viewability Slot -->

---

## 1. 자주 겪는 실무 병목과 한계점

${hookProblem}

업무 현장에서 미디어 파일을 다룰 때 가장 큰 스트레스는 창작이 아니라 **'사이트를 옮겨 다닐 때마다 발생하는 포맷 충돌'**입니다.

첫째, 1단계 도구에서 내려받은 파일이 2단계 도구에서 '지원하지 않는 코덱'이라며 거부되거나, 알파 채널 투명 배경이 검게 뭉개지는 현상이 빈번합니다.

둘째, 여러 도구를 번갈아 옮겨 다니며 수동으로 저장·재업로드를 반복하면 파일 관리와 규격 맞춤에 불필요한 시간이 소요됩니다.

---

## 2. 해결책: 웹 기반 자동화 파이프라인 체이닝

이 파이프라인은 여러 변환 단계를 하나의 작업 흐름으로 연결해, 중간 파일을 매번 내려받지 않고 다음 단계로 이어서 처리합니다.

### 📌 적용된 자동화 노드 구성
${toolNames.map((name, i) => `${i + 1}. **${name}** (자동화 파이프라인)`).join("\n")}

### 📊 기존 수동 방식 vs 웹 자동화 파이프라인 비교

| 평가 지표 | 기존 분리 작업 (사이트 전전) | SNAP CUT 자동화 체인 | 개선 포인트 |
|---|---|---|:---:|
| **작업 방식 (10건 기준)** | 수동 개별 저장 반복 | **일괄 드래그앤드롭** | **반복 단계 단축** |
| **파일 용량 최적화** | 포맷별 수동 재저장 | **WebP 고효율 압축** | **웹 로딩 개선** |
| **파일 보관 정책** | 보관 기간 불명확 | **HTTPS 전송 · 약 1시간 후 삭제** | **자동 정리** |
| **이용 방식** | 설치형 유료 소프트웨어 | **웹 무료 시작 (확장 패스 선택)** | **초기 부담 감소** |

*안내: 실제 처리 시간과 결과는 파일 크기, 포맷, 네트워크 및 사용 환경에 따라 달라질 수 있습니다.*

<!-- adsense_slot_middle: In-Article Native Responsive Slot -->

---

## 3. 실무 전문가의 핵심 분석 (E-E-A-T)

> "${sme.quote}"  
> — **${sme.role}**

${hookStats}

---

## 4. 실무 작업 시 반드시 주의해야 할 실패 모드 (Negative Constraints)

1. **원본 해상도 유지**: 리사이징 노드에서 비율 고정(Aspect Ratio Lock)을 해제하면 모바일 화면에서 이미지가 늘어날 수 있으므로 기본 정규화 프리셋을 유지하십시오.
2. **투명 배경 보존**: WebP 변환 시 투명 알파 채널을 보존하려면 색상 채움(Fill Color) 옵션을 '투명(None)'으로 두어야 합니다.

---

## 5. 자주 묻는 질문 (FAQ)

${shuffledFaqs
  .map(
    (faq) => `> **Q. ${faq.q}**  
> **A:** ${faq.a}`
  )
  .join("\n\n")}

<!-- adsense_slot_bottom: Matched Content Slot -->

---

## 6. 지금 바로 웹에서 작업 시작하기

아래 전용 딥링크를 클릭하시면 별도의 번거로운 설정 없이 위 작업 체인이 세팅된 작업실로 바로 연결됩니다.

${linkAnchor}

*#${cleanTitle.replace(/\s+/g, "_")} #업무자동화 #생산성도구 #스냅컷 #웹도구*
`;
      break;

    case "benchmark_roi":
      markdown = `# ${cleanTitle}: 별도 설치 없이 웹 3단 파이프라인으로 반복 업무를 정리한 워크플로 가이드

> **한 줄 핵심 결론:** 별도 프로그램 설치 없이 웹 자동화 파이프라인으로 반복 변환 단계를 하나로 묶어 작업 효율을 높이는 실무 가이드입니다.
> 
> **3대 핵심 벤치마크 요약:**
> - **비용 효율:** 여러 유료 도구를 개별 구독하는 대신 **무료 플랜으로 시작 가능 (일일 한도 적용)**
> - **처리 방식 안내:** HTTPS 암호화 전송 후 서버 파이프라인 처리 (**약 1시간 후 자동 삭제**)
> - **용량 최적화:** 웹 표준 포맷(WebP 등) 변환으로 **페이지 로딩 부담 경감**

<!-- adsense_slot_top: 336x280 High-Viewability Slot -->

---

## 1. 유닛 이코노믹스 및 비용 대조 분석

${hookCost}

많은 분들이 관성적으로 매달 유료 그래픽/미디어 도구에 비용을 지출하지만, 실무에서 실제로 자주 쓰는 기능은 **${chainSummary}** 같은 몇 가지 핵심 작업에 집중되어 있습니다.

### 💰 기존 분리 작업 vs 웹 파이프라인 작업 흐름 비교

| 항목 | 기존 개별 도구 (A사+B사) | SNAP CUT 웹 파이프라인 | 장점 |
|---|---|---|:---:|
| **초기 비용** | 별도 유료 구독 필요 | **무료 시작 (필요 시 패스 이용)** | **비용 효율적** |
| **일괄 처리** | 수동 개별 반복 | **파이프라인 일괄 처리 지원** | **작업 효율 향상** |
| **파일 보관** | 보관 기간 별도 확인 필요 | **HTTPS 전송 · ~1시간 후 삭제** | **자동 정리** |
| **데이터 보관 정책** | 서비스별 보관 정책 상이 | **HTTPS 서버 처리 · 약 1시간 후 자동 삭제** | **명확한 자동 삭제** |

<!-- adsense_slot_middle: In-Article Native Responsive Slot -->

---

## 2. 왜 단계별 자동화 파이프라인이 효율적인가?

개별 온라인 도구를 여러 개 번갈아 쓰면 단계마다 파일을 내려받고 다시 업로드하는 수동 과정이 반복됩니다.

반면 본 파이프라인은 HTTPS로 암호화 전송된 파일을 서버에서 여러 단계로 이어서 처리해 수동 재업로드와 설정 반복을 줄여 주며, 처리 파일은 약 1시간 후 순차적으로 자동 삭제됩니다.

### 📌 연결된 파이프라인 노드
${toolNames.map((name, i) => `- **Step ${i + 1}**: ${name}`).join("\n")}

> "${sme.quote}"  
> — **${sme.role}**

---

## 3. 추천 대상 vs 비추천 대상 (투명한 리뷰)

- **강력 추천**: 매일 수십 장의 상품 사진, 숏폼 클립, 문서를 일괄 가공해야 하는 1인 셀러, 마케터, 크리에이터.
- **비추천**: 전문적인 3D 렌더링이나 수 시간에 달하는 8K 영화급 영상 편집이 필요한 고사양 스튜디오.

---

## 4. 실무 FAQ

${shuffledFaqs
  .map(
    (faq) => `> **Q. ${faq.q}**  
> **A:** ${faq.a}`
  )
  .join("\n\n")}

<!-- adsense_slot_bottom: Matched Content Slot -->

---

## 5. 지금 바로 무료로 체험해보기

${linkAnchor}

*#비용절감 #SaaS대체 #생산성도구 #${cleanTitle.replace(/\s+/g, "_")}*
`;
      break;

    case "mastery_guide":
      markdown = `# ${cleanTitle}: 프로그램 설치 없이 따라 하는 단계별 가이드

> **한 줄 튜토리얼 요약:** 무거운 프로그램을 설치하지 않고도, 웹에서 드래그 한 번으로 ${chainSummary} 작업을 일괄 완료하는 초보자 맞춤형 실전 매뉴얼입니다.
> 
> **핵심 사전 체크리스트:**
> - **준비물:** 크롬, 엣지, 사파리 등 모던 웹 브라우저 (PC 및 모바일 지원)
> - **소요 시간:** 간단한 실습으로 바로 활용 가능
> - **비용:** 무료 플랜으로 시작 가능 (일일 한도 적용)

<!-- adsense_slot_top: 336x280 High-Viewability Slot -->

---

## 1. 사전 준비 및 인터페이스 이해하기

${hookProblem}

복잡한 툴을 배울 필요 없이, SNAP CUT의 노코드 파이프라인은 필요한 기능 블록들을 미리 최적의 순서로 결합해 두었습니다.

### ⏱️ 단계별 소요 시간 타임라인

| 단계 | 실행 내용 | 예상 소요 시간 |
|---|---|:---:|
| **Step 1** | 작업실 접속 및 원본 파일 드래그앤드롭 | **바로** |
| **Step 2** | 노드별 세부 옵션 확인 (기본값 권장) | **간편 설정** |
| **Step 3** | 일괄 실행 및 완성본 즉시 다운로드 | **완료 즉시** |

<!-- adsense_slot_middle: In-Article Native Responsive Slot -->

---

## 2. Step-by-Step 상세 실행 가이드

### 1단계: 원본 파일 일괄 끌어다 놓기
작업실 중앙의 점선 드롭존에 가공할 미디어 파일(이미지, 영상, 문서 등)을 마우스로 끌어다 놓습니다. 여러 장을 한 번에 넣어도 병렬 처리됩니다.

### 2단계: 최적화된 체이닝 노드 확인
본 가이드에 적용된 체인은 다음과 같이 검증된 순서로 배치되어 있습니다:
${toolNames.map((name, i) => `${i + 1}. **${name}** (자동 설정 완비)`).join("\n")}

### 3단계: 처리 완료 및 결과물 확인
우측 하단의 [실행] 버튼을 누르면 HTTPS 암호화 전송으로 빠르게 변환이 완료되며, 압축된 ZIP 또는 개별 파일로 다운로드할 수 있습니다.

---

## 3. 초보자가 가장 흔히 하는 실수 3가지 (Common Pitfalls)

1. **불필요한 가입 시도**: 스냅컷은 로그인 없이 작동하므로 개인정보를 입력할 필요가 없습니다.
2. **저화질 원본 사용**: 원본 소스의 해상도가 너무 낮으면 업스케일링 노드를 추가해야 선명도가 유지됩니다.
3. **다운로드 전 브라우저 탭 닫기**: 변환 진행 중 탭을 닫으면 작업 상태가 초기화되므로 결과 저장을 마친 뒤 탭을 닫으십시오.

> "${sme.quote}"  
> — **${sme.role}**

---

## 4. 자주 묻는 질문 (FAQ)

${shuffledFaqs
  .map(
    (faq) => `> **Q. ${faq.q}**  
> **A:** ${faq.a}`
  )
  .join("\n\n")}

<!-- adsense_slot_bottom: Matched Content Slot -->

---

## 5. 지금 바로 가이드대로 실행해보기

${linkAnchor}

*#초보자가이드 #사용법 #${cleanTitle.replace(/\s+/g, "_")} #스냅컷*
`;
      break;

    case "deep_tech":
      markdown = `# ${cleanTitle}: 업무용 문서와 미디어 파일, 웹 도구 사용 시 확인할 보관 정책과 처리 방식

> **한 줄 처리 구조 요약:** HTTPS 암호화 전송과 약 1시간 후 순차 자동 삭제, 그리고 일부 도구의 브라우저 단독 처리 구조를 실무 관점에서 정리합니다.
> 
> **엔터프라이즈 보안 지표:**
> - **파일 전송 및 보관:** **HTTPS 암호화 전송 · 약 1시간 후 순차 자동 삭제**
> - **보안 확인:** 전송 암호화와 임시 보관 기간을 사내 보안 정책에 맞춰 사전 확인
> - **브라우저 단독 도구:** 원근 보정·QR 생성·PDF 서명은 브라우저 안에서 직접 처리

<!-- adsense_slot_top: 336x280 High-Viewability Slot -->

---

## 1. 전통적인 클라우드 SaaS의 보안 위험과 아웃바운드 트래픽

기업의 미공개 신제품 디자인, 계약서 PDF, 내부 회의 녹음 파일을 온라인 도구에 업로드할 때는 전송 암호화와 임시 파일 보관 기간을 반드시 확인해야 합니다.

${hookStats}

### 🛡️ 일반 웹 도구 vs SNAP CUT 처리·보관 정책 비교

| 확인 항목 | 일반 개별 변환기 | SNAP CUT 자동화 체인 |
|---|---|---|
| **데이터 전송 경로** | 일반 웹 업로드 | **HTTPS 암호화 서버 처리 (원근·QR·PDF 서명은 브라우저 처리)** |
| **파일 보관 정책** | 보관 기간 불명확 | **HTTPS 전송 · 약 1시간 후 자동 삭제** |
| **데이터 보관 기간** | 보관 기간 미명시 | **약 1시간 보관 후 순차 자동 삭제** |
| **전송·처리 방식** | 처리 경로 불명확 | **HTTPS 암호화 전송 (일부 도구 브라우저 처리)** |

<!-- adsense_slot_middle: In-Article Native Responsive Slot -->

---

## 2. 단계별 자동화 체이닝 동작 원리

본 파이프라인(${chainSummary})은 서버 처리 엔진과 브라우저 처리 도구를 작업 순서에 맞춰 연결해 단계별로 실행합니다.

1. **연속 파이프라인 연결**: 1단계 노드의 출력 결과가 매번 다시 업로드할 필요 없이 2단계 노드로 이어집니다.
2. **단계 자동 연결**: 이전 단계의 출력 결과를 다음 단계 입력으로 바로 넘겨 수동 다운로드와 재업로드 과정을 줄입니다.

> "${sme.quote}"  
> — **${sme.role}**

---

## 3. 엔터프라이즈 도입 권장 가이드

사내 보안 규정이 엄격한 조직에서는 외부 전송 허용 여부를 먼저 확인한 뒤 사용해 주세요. 브라우저 단독 처리 도구(원근 보정·QR 생성·PDF 서명)와 서버 처리 도구(약 1시간 후 자동 삭제)의 차이를 구분해 활용할 수 있습니다.

---

## 4. 기술 FAQ

${shuffledFaqs
  .map(
    (faq) => `> **Q. ${faq.q}**  
> **A:** ${faq.a}`
  )
  .join("\n\n")}

<!-- adsense_slot_bottom: Matched Content Slot -->

---

## 5. 자동화 파이프라인 직접 실행해 보기

${linkAnchor}

*#보안 #HTTPS #자동삭제 #엔터프라이즈 #${cleanTitle.replace(/\s+/g, "_")}*
`;
      break;

    case "creator_playbook":
    default:
      markdown = `# ${cleanTitle}: 반복적인 유튜브·숏폼 미디어 후가공을 하나로 묶은 3단 자동화 레시피

> **한 줄 크리에이터 플레이북 요약:** 숏폼 콘텐츠의 다작과 일일 업로드를 위해, ${chainSummary} 작업을 단 한 번의 드래그로 일괄 양산하는 1인 크리에이터 실전 워크플로우입니다.
> 
> **제작 생산성 향상 지표:**
> - **콘텐츠 작업 주기:** 반복 후가공 부담을 줄여 **꾸준한 업로드 루틴 유지**
> - **영상 후가공 효율:** 반복 편집 단계를 파이프라인으로 단축
> - **플랫폼 규격 최적화:** 쇼츠, 릴스, 틱톡 권장 비율에 맞춤 대응

<!-- adsense_slot_top: 336x280 High-Viewability Slot -->

---

## 1. 1인 크리에이터의 최대 적: '시간 도둑' 후가공 동선

${hookProblem}

유튜브 쇼츠, 인스타 릴스, 틱톡을 동시에 운영하는 크리에이터가 하루 중 가장 지치는 순간은 아이디어 기획이 아닌 **'영상 컷편집 후 자막 달고, 썸네일 누끼 따서 플랫폼별 규격으로 리사이징하는 반복 노동'**입니다.

이 반복 작업을 줄이지 못하면 결국 번아웃이 오고 채널 성장이 정체됩니다.

---

## 2. 원클릭 자동화 파이프라인 구성 레시피

본 레시피는 반복 작업을 줄이기 위해 구성한 예시 자동화 노드 체인입니다:

### 📌 크리에이터 특화 노드
${toolNames.map((name, i) => `${i + 1}. **${name}** (숏폼 최적화 규격)`).join("\n")}

### 📊 수동 작업 vs 자동화 레시피 생산성 비교

| 제작 프로세스 | 기존 방식 (프로그램 3개 병행) | 크리에이터 원클릭 레시피 | 절감 효과 |
|---|---|---|:---:|
| **썸네일 누끼 및 보정** | 수동 개별 편집 | **자동 처리 완료** | **반복 작업 단축** |
| **규격 리사이징 및 압축** | 수동 개별 리사이즈 | **원클릭 일괄 자동화** | **업로드 준비 단축** |
| **총 후가공 작업 흐름** | 도구별 수동 반복 작업 | **파이프라인 일괄 처리** | **반복 단계 대폭 축소** |

<!-- adsense_slot_middle: In-Article Native Responsive Slot -->

---

## 3. 크리에이터 필드 실전 팁 (E-E-A-T)

> "${sme.quote}"  
> — **${sme.role}**

${hookStats}

### 💡 숏폼 클릭률(CTR) 높이는 꿀팁
- **안전 여백 준수**: 9:16 세로 화면에서 상단 15%와 하단 20%는 플랫폼 인터페이스(댓글창, 프로필)가 가리므로 핵심 오브젝트를 중앙 60% 영역에 배치하십시오.
- **선명한 엣지 대비**: 썸네일 배경 제거 시 피사체 외곽선에 미세한 흰색/노란색 스트로크를 주면 피드 스크롤 중 시인성을 높일 수 있습니다.

---

## 4. 크리에이터 FAQ

${shuffledFaqs
  .map(
    (faq) => `> **Q. ${faq.q}**  
> **A:** ${faq.a}`
  )
  .join("\n\n")}

<!-- adsense_slot_bottom: Matched Content Slot -->

---

## 5. 지금 바로 템플릿 복제하여 사용하기

${linkAnchor}

*#크리에이터 #숏폼제작 #유튜브쇼츠 #인스타릴스 #${cleanTitle.replace(/\s+/g, "_")}*
`;
      break;
  }

  // 5. 원고가 잠금 상태인 경우 (포인트 미차감 상태)
  // 초안 미리보기는 제공하되, 무단 복사를 방지하고 포인트 사용을 유도하도록 태깅
  const canCopy = isUnlocked;

  // 6. 통계 계산
  const charCount = markdown.replace(/\s/g, "").length;
  const headingsCount = (markdown.match(/^#{1,3}\s/gm) || []).length;
  const hasTable = markdown.includes("|---|");
  const adsenseSlotsCount = (markdown.match(/<!--\s*adsense_slot/g) || []).length;

  // 7. 클린 HTML 변환 (네이버/워드프레스 에디터용 — 사용자 입력 제목·도구 라벨 HTML 이스케이프)
  let htmlSourceMd = markdown;
  const escapedTitle = escapeHtmlOnce(cleanTitle);
  if (cleanTitle && escapedTitle !== cleanTitle) {
    htmlSourceMd = htmlSourceMd.split(cleanTitle).join(escapedTitle);
    const slugTitle = cleanTitle.replace(/\s+/g, "_");
    const escapedSlugTitle = escapeHtmlOnce(slugTitle);
    if (escapedSlugTitle !== slugTitle) {
      htmlSourceMd = htmlSourceMd.split(slugTitle).join(escapedSlugTitle);
    }
  }
  for (const rawToolName of new Set(toolNames)) {
    const escapedToolName = escapeHtmlOnce(rawToolName);
    if (rawToolName && escapedToolName !== rawToolName) {
      htmlSourceMd = htmlSourceMd.split(rawToolName).join(escapedToolName);
    }
  }
  const html = convertMarkdownToCleanHtml(htmlSourceMd);

  return {
    markdown,
    html,
    archetypeUsed: realArchetype,
    archetypeTitle: ARCHETYPE_META[realArchetype].label,
    charCount,
    headingsCount,
    hasTable,
    adsenseSlotsCount,
    isLinkLive: isPublished,
    canCopy,
  };
}

/**
 * 마크다운을 네이버 블로그/워드프레스/티스토리 비주얼 에디터용 클린 HTML로 변환
 */
function convertMarkdownToCleanHtml(md: string): string {
  // 마크다운 표 블록을 클린 HTML 테이블로 변환
  const withTables = md.replace(
    /(?:^\|.+\|\r?\n)+/gm,
    (tableBlock) => {
      const rows = tableBlock
        .trim()
        .split(/\r?\n/)
        .filter((line) => !/^\|[\s:-]+\|$/.test(line.replace(/\|/g, (m, i, s) => (i === 0 || i === s.length - 1 ? "|" : ""))) && !/^\|(?:\s*:?-+:?\s*\|)+$/.test(line));
      if (rows.length === 0) return tableBlock;

      const htmlRows = rows
        .map((row, rIdx) => {
          const cells = row
            .replace(/^\|/, "")
            .replace(/\|$/, "")
            .split("|")
            .map((c) => c.trim());
          if (rIdx === 0) {
            return `<tr>${cells
              .map(
                (c) =>
                  `<th style="border:1px solid #e2e8f0; background:#f8fafc; padding:10px 12px; font-size:13px; font-weight:700; color:#0f172a; text-align:left;">${c}</th>`,
              )
              .join("")}</tr>`;
          }
          return `<tr>${cells
            .map(
              (c) =>
                `<td style="border:1px solid #e2e8f0; padding:10px 12px; font-size:13px; color:#334155;">${c}</td>`,
            )
            .join("")}</tr>`;
        })
        .join("");

      return `<table style="width:100%; border-collapse:collapse; margin:18px 0;">${htmlRows}</table>\n`;
    },
  );

  const html = withTables
    // 구분선
    .replace(/^---$/gim, '<hr style="border:none; border-top:1px solid #e2e8f0; margin:24px 0;" />')
    // 헤딩
    .replace(/^# (.*$)/gim, '<h1 style="font-size:24px; font-weight:800; margin:24px 0 12px; color:#0f172a; line-height:1.35;">$1</h1>')
    .replace(/^## (.*$)/gim, '<h2 style="font-size:19px; font-weight:700; margin:22px 0 10px; color:#0f172a; border-bottom:1px solid #e2e8f0; padding-bottom:8px;">$1</h2>')
    .replace(/^### (.*$)/gim, '<h3 style="font-size:16px; font-weight:700; margin:16px 0 8px; color:#1e293b;">$1</h3>')
    // 인용구
    .replace(/^> (.*$)/gim, '<blockquote style="border-left:3px solid #FF4200; padding:10px 14px; margin:12px 0; background:#f8fafc; color:#334155; font-size:14px;">$1</blockquote>')
    // 불릿 리스트
    .replace(/^- (.*$)/gim, '<div style="margin:6px 0 6px 8px; font-size:14px; color:#334155;">• $1</div>')
    // 굵게
    .replace(/\*\*(.*?)\*\*/g, '<strong style="color:#0f172a; font-weight:700;">$1</strong>')
    // 링크
    .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" style="color:#FF4200; text-decoration:underline; font-weight:700;">$1</a>')
    // 줄바꿈
    .replace(/\n\n/g, '<div style="height:10px;"></div>');

  return `<div style="font-family: Pretendard, -apple-system, BlinkMacSystemFont, sans-serif; max-width:760px; margin:0 auto; line-height:1.75; color:#334155;">${html}</div>`;
}
