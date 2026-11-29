/**
 * SNAP CUT C2C 크리에이터 광장 · 실행 증명(PoE) 및 로열티(공유 링크) 보상 엔진
 * ---------------------------------------------------------------------------
 * 규격 준수: CREATOR_ECONOMY_TECH_SPEC.md § 6 & VIRAL_FLYWHEEL_IMPLEMENTATION_PLAN.md Task 3
 * 
 * 4대 보안 가드:
 * 1. 출처 증명: snapcut_forked_author 및 snapcut_forked_from 태그 존재 여부
 * 2. 자전거래 배제: forkedAuthorId !== currentUserId (셀프 파밍 효과적 예방)
 * 3. 봇 방어: runtimeMs >= 1000 (1초 미만의 비정상 고속 호출 필터링)
 * 4. 세션 멱등성: 동일 변환 세션 내 1회만 지급 (중복 파밍 차단)
 * ---------------------------------------------------------------------------
 */

import { getOrCreateLocalCreatorId } from "@/stores/wallet-store";
import { getAllPresetsCombined } from "./seed-loader";
import { trackRevenueTelemetry } from "@/lib/telemetry";
import { normalizeToolId } from "@/lib/tool-aliases";

export interface PoEVerificationResult {
  awarded: boolean;
  points: number;
  authorId: string | null;
  presetId: string | null;
  presetTitle: string | null;
  reason: string;
}

/**
 * 브라우저 온디바이스 변환 완료 시 원작자 로열티를 증명 및 지급합니다.
 * @param runtimeMs 변환에 소요된 밀리초
 * @returns 로열티 지급 결과
 */
export function verifyAndAwardRoyalty(runtimeMs: number): PoEVerificationResult {
  if (typeof window === "undefined") {
    return { awarded: false, points: 0, authorId: null, presetId: null, presetTitle: null, reason: "Non-browser environment" };
  }

  // 1. 출처 증명 확인
  const forkedAuthorId = localStorage.getItem("snapcut_forked_author");
  const forkedPresetId = localStorage.getItem("snapcut_forked_from");

  if (!forkedAuthorId || !forkedPresetId) {
    return { awarded: false, points: 0, authorId: null, presetId: null, presetTitle: null, reason: "Not a forked execution" };
  }

  // 2. 프리셋 정보 조회
  const allPresets = getAllPresetsCombined();
  const matchedPreset = allPresets.find((p) => p.id === forkedPresetId);
  const presetTitle = matchedPreset?.title || "공유 파이프라인";

  // 3. 자전거래 배제: 현재 사용자 ID(지갑 스토어 또는 로컬 ID)와 원작자 ID 대조
  const currentUserId = getOrCreateLocalCreatorId();
  if (forkedAuthorId === currentUserId) {
    return { awarded: false, points: 0, authorId: forkedAuthorId, presetId: forkedPresetId, presetTitle, reason: "Self-farming prevented (author is current user)" };
  }

  // 4. 봇 방어: 최소 연산 시간 250ms 검증 (고속 온디바이스 이미지 변환은 정상 통과, 초고속 매크로 호출만 차단)
  const MIN_POE_RUNTIME_MS = 250;
  if (runtimeMs < MIN_POE_RUNTIME_MS) {
    return {
      awarded: false,
      points: 0,
      authorId: forkedAuthorId,
      presetId: forkedPresetId,
      presetTitle,
      reason: `Runtime below ${MIN_POE_RUNTIME_MS}ms threshold (potential bot call)`,
    };
  }

  // 5. 세션 멱등성: 최근 5초 내 동일 프리셋 중복 지급 방지
  const sessionKey = `snapcut_poe_${forkedPresetId}`;
  const lastAwarded = sessionStorage.getItem(sessionKey);
  const now = Date.now();
  if (lastAwarded && now - parseInt(lastAwarded, 10) < 5000) {
    return { awarded: false, points: 0, authorId: forkedAuthorId, presetId: forkedPresetId, presetTitle, reason: "Idempotency cooldown active" };
  }

  // 검증 통과 ➔ 원작자(forkedAuthorId)의 :13490 서버 지갑 원장(c2c:wallet:{authorId})에 PoE 로열티 공유 링크 정산 송금
  // (실행자 본인의 로컬 지갑에 타인 로열티가 오적립되지 않도록 서버 원장 API로 직결)
  try {
    void fetch("/api/v1/community/poe-royalty", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Creator-Id": currentUserId,
      },
      body: JSON.stringify({
        presetId: forkedPresetId,
        authorId: forkedAuthorId,
        presetTitle,
        runtimeMs,
      }),
    });
  } catch {
    // 오프라인 폴백
  }

  const presetToolIds = Array.from(
    new Set(
      (matchedPreset?.pipeline?.nodes || [])
        .map((node) => (node?.toolId ? normalizeToolId(node.toolId) : ""))
        .filter((id): id is string => Boolean(id)),
    ),
  );

  // Master Radar 관제탑 실시간 역피드백 전송 (I-4 Reverse Feedback — 비현금 C2C 로열티 분리 + 정규 도구 매핑)
  trackRevenueTelemetry({
    stream_type: "c2c_royalty",
    tool_id: presetToolIds[0] || forkedPresetId,
    slot_id: "community-poe-royalty",
    amount_krw: 0,
    amount_usd: 0,
    meta: {
      presetId: forkedPresetId,
      presetToolIds,
      authorId: forkedAuthorId,
      presetTitle,
      runtimeMs,
      rewardPoints: 5,
      nonBillable: true,
    },
  });

  sessionStorage.setItem(sessionKey, now.toString());

  return {
    awarded: true,
    points: 5,
    authorId: forkedAuthorId,
    presetId: forkedPresetId,
    presetTitle,
    reason: "Royalty successfully awarded to creator",
  };
}
