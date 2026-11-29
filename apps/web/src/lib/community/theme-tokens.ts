/**
 * SNAP CUT 크리에이터 광장 · 카테고리 시맨틱 테마 토큰 시스템
 * ---------------------------------------------------------------------------
 * 디자인 헌법: Swiss Bento Grid + Semantic Category Identity (8pt Grid)
 * 목적: 단조로운 단일 색채를 탈피하고 도메인별 품격 있는 고유 색감 및 시각적 위계 부여
 * ---------------------------------------------------------------------------
 */

export interface CategoryTheme {
  id: string;
  label: string;
  // 뱃지 스타일
  badge: string;
  // 좌측 사이드바 아이콘 색상
  iconColor: string;
  // 활성/선택 테두리 액센트
  borderAccent: string;
  // 호버 시 테두리 색상
  borderHover: string;
  // 카드 액티브 좌측 바
  activeBar: string;
  // 배경 틴트 (선택 시)
  activeBg: string;
}

export const CATEGORY_THEMES: Record<string, CategoryTheme> = {
  ecommerce: {
    id: "ecommerce",
    label: "이커머스/셀러",
    badge: "bg-orange-500/10 text-[#FF4200] border-orange-500/25 dark:bg-orange-950/30 dark:text-orange-400 dark:border-orange-500/30",
    iconColor: "text-[#FF4200]",
    borderAccent: "border-[#FF4200]",
    borderHover: "hover:border-orange-400/50",
    activeBar: "bg-[#FF4200]",
    activeBg: "bg-orange-50/40 dark:bg-orange-950/15",
  },
  video: {
    id: "video",
    label: "유튜브/숏폼",
    badge: "bg-violet-500/10 text-violet-600 border-violet-500/25 dark:bg-violet-950/30 dark:text-violet-400 dark:border-violet-500/30",
    iconColor: "text-violet-500",
    borderAccent: "border-violet-500",
    borderHover: "hover:border-violet-400/50",
    activeBar: "bg-violet-500",
    activeBg: "bg-violet-50/40 dark:bg-violet-950/15",
  },
  document: {
    id: "document",
    label: "문서/오피스",
    badge: "bg-blue-500/10 text-blue-600 border-blue-500/25 dark:bg-blue-950/30 dark:text-blue-400 dark:border-blue-500/30",
    iconColor: "text-blue-500",
    borderAccent: "border-blue-500",
    borderHover: "hover:border-blue-400/50",
    activeBar: "bg-blue-500",
    activeBg: "bg-blue-50/40 dark:bg-blue-950/15",
  },
  design: {
    id: "design",
    label: "디자인/SNS",
    badge: "bg-emerald-500/10 text-emerald-600 border-emerald-500/25 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-500/30",
    iconColor: "text-emerald-500",
    borderAccent: "border-emerald-500",
    borderHover: "hover:border-emerald-400/50",
    activeBar: "bg-emerald-500",
    activeBg: "bg-emerald-50/40 dark:bg-emerald-950/15",
  },
  batch: {
    id: "batch",
    label: "일괄 배치",
    badge: "bg-amber-500/10 text-amber-700 border-amber-500/25 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-500/30",
    iconColor: "text-amber-600",
    borderAccent: "border-amber-500",
    borderHover: "hover:border-amber-400/50",
    activeBar: "bg-amber-500",
    activeBg: "bg-amber-50/40 dark:bg-amber-950/15",
  },
};

export const DEFAULT_CATEGORY_THEME: CategoryTheme = {
  id: "all",
  label: "전체 카테고리",
  badge: "bg-slate-500/10 text-slate-700 border-slate-500/20 dark:bg-white/10 dark:text-slate-300 dark:border-white/15",
  iconColor: "text-[#FF4200]",
  borderAccent: "border-slate-900 dark:border-white",
  borderHover: "hover:border-slate-300 dark:hover:border-white/20",
  activeBar: "bg-[#FF4200]",
  activeBg: "bg-slate-50 dark:bg-white/[0.04]",
};

export function getCategoryTheme(category: string): CategoryTheme {
  return CATEGORY_THEMES[category] || DEFAULT_CATEGORY_THEME;
}
