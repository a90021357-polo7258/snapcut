/**
 * SNAP CUT C2C 크리에이터 광장 · 핵심 도메인 인터페이스 (Single Source of Truth)
 * ---------------------------------------------------------------------------
 * 규격 준수: CREATOR_ECONOMY_TECH_SPEC.md § 1
 * ---------------------------------------------------------------------------
 */

/**
 * 5대 전문 카테고리 슬러그
 */
export type CommunityCategory =
  | "all"
  | "ecommerce"   // 스마트스토어 / 쿠팡 셀러관
  | "video"       // 유튜브 / 숏츠 / 릴스 편집관
  | "document"    // 오피스 / 공공기관 비즈니스관
  | "design"      // SNS 인플루언서 / 룩북 디자인관
  | "batch";      // 개발자 / 마케터 대량 배치관

export const COMMUNITY_CATEGORY_LABELS: Record<CommunityCategory, string> = {
  all: "전체 카테고리",
  ecommerce: "이커머스/셀러",
  video: "유튜브/숏폼",
  document: "문서/오피스",
  design: "디자인/SNS",
  batch: "일괄 배치",
};

/**
 * 파이프라인 노드 단일 단계 명세
 */
export interface PipelineStepNode {
  step: number;                      // 실행 순서 (1, 2, 3...)
  toolId: string;                    // SNAP CUT 1351 실물 도구 ID (예: "remove-background", "resize")
  toolNameKo: string;                // 한글 도구명 (예: "AI 배경 제거")
  settings: Record<string, unknown>; // 도구 파라미터 (예: { quality: 80, width: 1000 })
}

/**
 * 파이프라인 전체 설정 명세
 */
export interface PipelineBlueprint {
  nodes: PipelineStepNode[];
  totalSteps: number;
  estimatedRuntimeMs: number;        // 예상 로컬 실행 소요 시간 (WASM 연산 기준)
}

export interface LocalizedPostContent {
  title: string;
  description: string;
  tags?: string[];
}

/**
 * C2C 커뮤니티 등록 프리셋 포스트
 */
export interface PresetPost {
  id: string;                        // 고유 ID (예: "preset-ecom-rocket-01")
  title: string;                     // 프리셋 명칭 (예: "[쿠팡 로켓등록 3초 콤보]")
  description: string;               // 실전 활용 팁 및 노하우 설명
  sourceLocale?: string;             // 원문 작성 언어 (예: "ko", "ja", "en")
  translations?: Record<string, LocalizedPostContent>; // 다국어 캐시 번역 맵 (UGC Write-Once 확장)
  category: CommunityCategory;       // 5대 카테고리
  author: {
    id: string;                      // 제작자 고유 ID
    name: string;                    // 닉네임 (예: "StudioCraft", "숏폼마스터")
    avatarUrl?: string;              // 프로필 이미지 URL (옵션)
    badge?: string;                  // 자격 뱃지 (예: "TOP CREATOR", "VERIFIED")
    tier?: "starter" | "pro_creator" | "master_seller";
    tagline?: string;                // 한 줄 전문 분야 소개
    promoLabel?: string;             // 외부 대표 채널 버튼명 (예: "스마트스토어 방문", "유튜브 채널")
    promoUrl?: string;               // 검증된 외부 채널 URL (https://...)
  };
  pipeline: PipelineBlueprint;       // 실제 실행 가능한 노드 체인
  stats: {
    runsCount: number;               // 총 타인 실행 횟수
    likesCount: number;              // 좋아요 수
    forksCount: number;              // 복제 수
  };
  media: {
    beforeThumb: string;             // Before 썸네일 경로 또는 Unsplash URL
    afterThumb: string;              // After 썸네일 경로 또는 Unsplash URL
    aspectRatio?: "1:1" | "16:9" | "9:16";
  };
  tags: string[];                    // 검색 태그 (예: ["누끼", "쿠팡", "WebP"])
  createdAt: string;                 // 등록일 (ISO 8601)
  isFeatured?: boolean;              // 메인 홈 추천 노출 여부
  isOfficial?: boolean;              // 스냅컷 공식 인증 여부
  isBoosted?: boolean;               // 24시간 상단 부스트 활성 여부
}

/**
 * 크리에이터 브랜드 & 외부 홍보 채널 프로필 (장기 Lock-in 특전)
 */
export interface CreatorBrandProfile {
  displayName: string;
  tagline: string;
  promoLabel: string;
  promoUrl: string;
  isPromoUnlocked: boolean;          // 300P 달성(PRO) 자동 해금 또는 300P 즉시 해금 여부
}

/**
 * 크리에이터 포인트 지갑 트랜잭션 기록
 */
export interface WalletTransaction {
  id: string;
  type: "earn" | "spend";
  category?: "welcome" | "publish" | "royalty" | "article" | "reroll" | "adfree" | "vip" | "boost" | "brand";
  amount: number;                    // 변동 포인트 (+5, +100, -100 등)
  reason: string;                    // 사유 (예: "검증 프리셋 기여", "커뮤니티 활동")
  timestamp: number;                 // 발생 시각 (Unix epoch ms)
  relatedPresetId?: string;          // 연관 프리셋 ID
}

/**
 * 사용자 지갑 상태
 */
export interface CreatorWalletState {
  points: number;                    // 보유 잔액
  tier: "starter" | "pro_creator" | "master_seller";
  totalEarned: number;               // 누적 획득 포인트
  royaltyEarned?: number;            // 누적 기여 기록 (레거시 필드 호환 유지)
  adFreeUntil: number | null;        // 광고 제거 만료 시각 (Unix epoch ms)
  vipUntil?: number | null;          // 30일 VIP 프리패스 만료 시각 (Unix epoch ms)
  isAdFreeVip: boolean;              // VIP 무광고 활성 플래그 (호환성 유지)
  feedBoostUntil?: number | null;    // 광장 피드 상단 부스트 만료 시각 (Unix epoch ms)
  creatorProfile?: CreatorBrandProfile;
  transactions: WalletTransaction[];
}

/**
 * 클라이언트 WASM 실행 증명 (PoE) 페이로드
 */
export interface ProofOfExecutionPayload {
  presetId: string;
  authorId: string;
  fileSizeBytes: number;
  runtimeMs: number;
  canvasChecksum: string;            // Web Worker가 산출한 SHA-256 연산 해시
  nonce: string;
  timestamp: number;
}
