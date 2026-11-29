/**
 * SNAP CUT C2C 크리에이터 광장 · 듀얼 트랙 파이프라인 DNA 검증 & PoE 거버넌스 엔진
 * ---------------------------------------------------------------------------
 * 규격 준수: Dual-Track Publishing Model & Proof of Value (PoV)
 * 
 * 듀얼 트랙 거버넌스 원칙:
 * 1. 트랙 A (신규 독창적 조합):
 *    - 광장에 등록된 적 없는 새로운 도구 체인
 *    - 일일 웰컴 보너스(+100P) 1일 1회 지급 대상
 *    - 타인 실행 시 공유 링크 프리셋 공유 정상 적립
 * 
 * 2. 트랙 B (용도 특화 등록 - 동일 도구 조합):
 *    - 기존 등록된 도구 조합과 같지만, 새로운 목적/카테고리/노하우 적용
 *    - 포인트 무한 파밍 방지를 위해 등록 즉시 지급 보너스는 0P (스팸 차단)
 *    - 대신 광장 등록을 허용하며, 타인 실행 시 공유 링크 프리셋 공유 정상 적립!
 *    - 단, 무성의한 복붙 도배 방지를 위해 '제목 차별화' 및 '최소 설명 10자 이상' 검증
 * ---------------------------------------------------------------------------
 */

import type { PresetPost } from "@/types/community";

export interface PipelineStepLike {
  toolId: string;
  settings?: Record<string, unknown>;
}

export type SubmissionTrack = "NEW_COMBINATION" | "USE_CASE_SPECIALIZED";

/**
 * 객체의 키를 알파벳 순으로 정렬하여 JSON 문자열을 생성합니다.
 */
function sortObjectKeys(obj: unknown): unknown {
  if (obj === null || typeof obj !== "object") {
    return obj;
  }
  if (Array.isArray(obj)) {
    return obj.map(sortObjectKeys);
  }
  const sorted: Record<string, unknown> = {};
  const keys = Object.keys(obj as Record<string, unknown>).sort();
  for (const key of keys) {
    sorted[key] = sortObjectKeys((obj as Record<string, unknown>)[key]);
  }
  return sorted;
}

/**
 * 파이프라인의 고유 기능적 DNA 시그니처를 추출합니다.
 * (순수 도구 ID 순서와 설정값만을 정규화하여 JSON 해시 생성)
 */
export function generatePipelineDNA(steps: PipelineStepLike[]): string {
  if (!steps || steps.length === 0) return "EMPTY_PIPELINE";

  const normalized = steps.map((s) => ({
    toolId: s.toolId.trim().toLowerCase(),
    settings: sortObjectKeys(s.settings || {}),
  }));

  return JSON.stringify(normalized);
}

export interface PipelineValidationResult {
  isValid: boolean;
  track: SubmissionTrack;
  rewardPoints: number; // 신규 조합이면 100(일일1회), 용도 특화면 0
  reasonCode:
    | "OK"
    | "MINIMUM_STEPS"
    | "EXACT_CLONE"
    | "SHORT_DESCRIPTION"
    | "UNMODIFIED_FORK";
  userMessage: string;
  matchedPreset?: PresetPost;
}

/**
 * 신규 파이프라인 제출 시 듀얼 트랙 및 퀄리티 가이드를 검증합니다.
 * 
 * @param steps 현재 파이프라인 단계 목록
 * @param existingPresets 커뮤니티에 등록된 기존 프리셋 전체
 * @param metadata 제출하려는 제목, 설명 등의 부가 정보 (선택적)
 * @param currentPresetId 수정/재발행 시 자기 자신 제외용 ID
 */
export function validatePipelineSubmission(
  steps: PipelineStepLike[],
  existingPresets: PresetPost[],
  metadata?: { title?: string; description?: string },
  currentPresetId?: string
): PipelineValidationResult {
  // 1. 최소 단계 수 검증 (최소 2단계 이상의 유의미한 체이닝 조합 요구)
  if (!steps || steps.length < 2) {
    return {
      isValid: false,
      track: "NEW_COMBINATION",
      rewardPoints: 0,
      reasonCode: "MINIMUM_STEPS",
      userMessage:
        "단일 도구는 개별 도구 페이지에서 직접 사용 가능합니다. 크리에이터 광장 공개를 위해 2단계 이상의 미디어 자동화 체이닝을 구성해 주세요.",
    };
  }

  const currentDNA = generatePipelineDNA(steps);
  const title = (metadata?.title || "").trim();
  const description = (metadata?.description || "").trim();

  // 2. 광장에 이미 등록된 프리셋들과 DNA 해시 1:1 대조
  let matchedPreset: PresetPost | undefined;
  for (const preset of existingPresets) {
    if (currentPresetId && preset.id === currentPresetId) {
      continue; // 자기 자신 수정인 경우 스킵
    }

    const targetSteps: PipelineStepLike[] = preset.pipeline.nodes.map((n) => ({
      toolId: n.toolId,
      settings: n.settings,
    }));

    if (currentDNA === generatePipelineDNA(targetSteps)) {
      matchedPreset = preset;
      break;
    }
  }

  // ── [트랙 B] 동일 도구 조합이 이미 존재하는 경우 (용도 특화 등록) ──
  if (matchedPreset) {
    // 2-1. 완전 복사본 차단 (제목과 설명까지 기존 프리셋과 똑같은 복붙 스팸 방지)
    if (title && matchedPreset.title && title.toLowerCase() === matchedPreset.title.trim().toLowerCase()) {
      return {
        isValid: false,
        track: "USE_CASE_SPECIALIZED",
        rewardPoints: 0,
        reasonCode: "EXACT_CLONE",
        matchedPreset,
        userMessage: `이미 동일한 도구 조합의 [${matchedPreset.title}] 파이프라인이 광장에 등록되어 있습니다. 다른 사용자들이 구분할 수 있도록 차별화된 제목을 입력해 주세요.`,
      };
    }

    // 2-2. 성의 있는 설명 유도 (새로운 사용 목적이나 팁을 최소 10자 이상 작성해야 통과)
    if (metadata && description.length < 10) {
      return {
        isValid: false,
        track: "USE_CASE_SPECIALIZED",
        rewardPoints: 0,
        reasonCode: "SHORT_DESCRIPTION",
        matchedPreset,
        userMessage: `기존 등록된 파이프라인 [${matchedPreset.title}]과 동일한 도구 조합입니다. 다른 사용자가 새로운 활용 목적을 파악할 수 있도록 상세 설명란에 사용 노하우나 팁을 최소 10자 이상 작성해 주세요.`,
      };
    }

    // 2-3. 검증 통과 ➔ [용도 특화 등록]: 등록 허용! (즉시 보너스 0P / 타인 실행 시 로열티 공유 링크 활성화)
    return {
      isValid: true,
      track: "USE_CASE_SPECIALIZED",
      rewardPoints: 0,
      reasonCode: "OK",
      matchedPreset,
      userMessage: `💡 [용도 특화 파이프라인] 기존 파이프라인 [${matchedPreset.title}]과 도구 조합이 같지만, 새로운 목적으로 광장에 등록됩니다. 등록 즉시 보너스(+100P)는 지급되지 않으며, 타인이 내 파이프라인을 실행할 때마다 공유 링크 프리셋 공유가 정상 지급됩니다.`,
    };
  }

  // 3. 타인 파이프라인 복제(Fork) 후 100% 무변형 재업로드 검사
  if (typeof window !== "undefined") {
    const forkedFromId = localStorage.getItem("snapcut_forked_from");
    if (forkedFromId) {
      const originalPreset = existingPresets.find((p) => p.id === forkedFromId);
      if (originalPreset) {
        const originalDNA = generatePipelineDNA(
          originalPreset.pipeline.nodes.map((n) => ({ toolId: n.toolId, settings: n.settings }))
        );
        if (currentDNA === originalDNA && title && title === originalPreset.title) {
          return {
            isValid: false,
            track: "USE_CASE_SPECIALIZED",
            rewardPoints: 0,
            reasonCode: "UNMODIFIED_FORK",
            matchedPreset: originalPreset,
            userMessage: `원작자(${originalPreset.author.name})님의 파이프라인과 동일한 복제본입니다. 새로운 용도 제목과 설명을 작성하거나 도구를 1개 이상 커스텀한 후 등록해 주세요.`,
          };
        }
      }
    }
  }

  // ── [트랙 A] 신규 독창적 조합인 경우 ──
  const isEligibleForDailyReward = canClaimDailyPublishReward();
  return {
    isValid: true,
    track: "NEW_COMBINATION",
    rewardPoints: isEligibleForDailyReward ? 100 : 0,
    reasonCode: "OK",
    userMessage: isEligibleForDailyReward
      ? "🎉 새로운 독창적 파이프라인 조합입니다! 광장 등록 시 웰컴 보너스 +100P가 즉시 적립됩니다."
      : "🎉 새로운 독창적 파이프라인 조합입니다! (오늘의 일일 웰컴 보너스는 수령 완료되어 타인 실행 시 공유 링크 로열티가 적립됩니다.)",
  };
}

// ── 일일 등록 보상 캡 (Daily Reward Cap Guard) ──────────────────────

const STORAGE_KEY_LAST_REWARD_DATE = "snapcut_last_publish_reward_date";

/**
 * 오늘 날짜 문자열 반환 (YYYY-MM-DD)
 */
function getTodayString(): string {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * 오늘 신규 파이프라인 공개 보너스(+100P) 수령 가능 여부를 확인합니다. (1일 1회 한정)
 */
export function canClaimDailyPublishReward(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const lastDate = localStorage.getItem(STORAGE_KEY_LAST_REWARD_DATE);
    const today = getTodayString();
    return lastDate !== today;
  } catch {
    return true;
  }
}

/**
 * 오늘의 등록 보너스 지급 완료 기록
 */
export function recordDailyPublishReward(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY_LAST_REWARD_DATE, getTodayString());
  } catch {
    // ignore
  }
}

/**
 * UI 노출용 일일 보상 상태 안내
 */
export function getDailyRewardStatus(track: SubmissionTrack = "NEW_COMBINATION"): {
  isEligibleToday: boolean;
  rewardPoints: number;
  badgeLabel: string;
  tooltipText: string;
} {
  if (track === "USE_CASE_SPECIALIZED") {
    return {
      isEligibleToday: false,
      rewardPoints: 0,
      badgeLabel: "용도 특화 (로열티 공유 링크)",
      tooltipText:
        "기존 도구 조합과 동일한 용도 특화 등록입니다. 등록 즉시 보너스(+100P)는 지급되지 않으며, 타인이 내 파이프라인을 실행할 때마다 공유 링크 프리셋 공유가 적립됩니다.",
    };
  }

  const eligible = canClaimDailyPublishReward();
  return {
    isEligibleToday: eligible,
    rewardPoints: eligible ? 100 : 0,
    badgeLabel: eligible ? "+100P 즉시 지급" : "일일 리워드 완료",
    tooltipText: eligible
      ? "오늘 첫 신규 조합 공개 웰컴 보너스로 +100P가 즉시 적립됩니다!"
      : "오늘의 즉시 적립(1일 1회)은 완료되었습니다. 등록 후 타인이 실행할 때마다 프리셋 공유(공유 링크)가 지속 적립됩니다.",
  };
}
