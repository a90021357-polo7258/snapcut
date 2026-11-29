/**
 * SNAP.CUT (1351 Engine) · 통합 모션 및 서피스 토큰 시스템
 * ---------------------------------------------------------------------------
 * 브랜드 철학: Swiss White Bento 미니멀리즘 (#FAFAFA 캔버스, #FFFFFF 카드, 1px Slate-200,
 *             8pt Grid, 절제된 #FF4200 시그니처 오렌지 포인트)
 *
 * 3-Tier 모션 & 테두리 위계:
 * - Tier 1 (Cards & Rows): 절제된 -2px 부양(hover:-translate-y-0.5) + 은은한 오렌지 앰비언트 글로우
 * - Tier 2 (Popovers / Dropdowns / Sheets): 민첩한 스프링(stiffness: 460, damping: 34) + 120ms 감속 이탈
 * - Tier 3 (Modals / Dialogs): 안정감 있는 스프링(stiffness: 420, damping: 32) + 150ms 감속 이탈 + 글래스 백드롭
 * ---------------------------------------------------------------------------
 */

export const SNAP_EASE_EXPO = [0.16, 1, 0.3, 1] as const;
export const SNAP_EASE_EXIT = [0.4, 0, 1, 1] as const;

/** Tier 3: 모달 진입 스프링 물리 엔진 */
export const SNAP_MODAL_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 32,
  mass: 0.8,
};

/** Tier 3: 모달 이탈 감속 트랜지션 (150ms 무결성) */
export const SNAP_MODAL_EXIT = {
  duration: 0.15,
  ease: SNAP_EASE_EXIT,
};

/** Tier 3: 백드롭 블러 페이드 트랜지션 */
export const SNAP_BACKDROP_TRANSITION = {
  duration: 0.18,
  ease: SNAP_EASE_EXPO,
};

export const SNAP_BACKDROP_EXIT = {
  duration: 0.14,
  ease: SNAP_EASE_EXIT,
};

/** Tier 2: 드롭다운 / 팝오버 / 메가메뉴 진입 스프링 */
export const SNAP_POPOVER_SPRING = {
  type: "spring" as const,
  stiffness: 460,
  damping: 34,
  mass: 0.6,
};

export const SNAP_POPOVER_EXIT = {
  duration: 0.12,
  ease: SNAP_EASE_EXIT,
};

/** Tier 3 공통 모달 백드롭 클래스 */
export const SNAP_MODAL_BACKDROP_CLASS =
  "fixed inset-0 bg-slate-950/60 backdrop-blur-sm cursor-default";

/** Tier 3 공통 모달 패널 서피스 클래스 (Swiss White Bento) */
export const SNAP_MODAL_PANEL_CLASS =
  "bg-white dark:bg-[#1a1b1e] border border-slate-200/90 dark:border-white/10 rounded-3xl shadow-[0_24px_64px_-12px_rgba(15,23,42,0.22)]";

/** Tier 1 공통 벤토 카드 호버 클래스 (-2px 미세 부양 + 은은한 #FF4200 글로우) */
export const SNAP_CARD_HOVER_CLASS =
  "transition-[transform,box-shadow,border-color,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#FF4200]/40 dark:hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/20 hover:shadow-[0_4px_16px_-2px_rgba(255,66,0,0.10)] active:translate-y-0 active:scale-[0.995]";

/** Tier 1 공통 벤토 카드 선택/활성 클래스 */
export const SNAP_CARD_ACTIVE_CLASS =
  "bg-white dark:bg-[#1a1b1e] border-[#FF4200]/40 dark:border-[#FF4200]/40 ring-1 ring-[#FF4200]/25 shadow-[0_2px_12px_rgba(255,66,0,0.12)]";

/** Tier 1 공통 리스트/사이드바 행 호버 클래스 (좌우 흔들림 배제 + 정제된 테두리 글로우) */
export const SNAP_ROW_HOVER_CLASS =
  "transition-[box-shadow,border-color,background-color,color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#FF4200]/40 dark:hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/20 hover:shadow-[0_2px_12px_rgba(255,66,0,0.08)]";

