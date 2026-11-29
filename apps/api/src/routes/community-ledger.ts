/**
 * SNAP CUT C2C 크리에이터 광장 & 지갑 Postgres 서버 원장 라우트 (Ticket 4-A)
 * ---------------------------------------------------------------------------
 * 규격 준수: CORE_1351_AUDIT_REMEDIATION_REFERENCE.md § 15.3 (1)
 *
 * 역할:
 * 1. 브라우저 localStorage에 고립되어 있던 C2C 프리셋, 공식 66종 통계 델타,
 *    좋아요/북마크, 크리에이터 지갑 원장을 :13490 Postgres(schema.settings)에 영속화
 * 2. 타인이 프리셋을 Fork & Run(PoE) 실행 완료 시, 실행자 로컬 지갑이 아닌
 *    원작자(authorId)의 서버 지갑 원장(c2c:wallet:{authorId})에 +5P 로열티를 직접 적립
 * 3. 클라이언트 지갑 동기화(PUT /api/v1/community/wallet) 시 서버에서 적립된
 *    미수신 로열티(unseen royalty transactions)가 덮어씌워지지 않도록 ID 합집합 병합 보장
 * ---------------------------------------------------------------------------
 */

import { eq } from "drizzle-orm";
import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { db, schema } from "../db/index.js";
import { getAuthUser } from "../plugins/auth.js";

export interface OfficialStatDelta {
  likesDelta: number;
  runsDelta: number;
  forksDelta: number;
}

export interface CreatorBrandProfile {
  displayName: string;
  tagline: string;
  promoLabel: string;
  promoUrl: string;
  isPromoUnlocked: boolean;
}

export interface WalletTransaction {
  id: string;
  type: "earn" | "spend";
  category?:
    | "welcome"
    | "publish"
    | "royalty"
    | "article"
    | "reroll"
    | "adfree"
    | "vip"
    | "boost"
    | "brand";
  amount: number;
  reason: string;
  timestamp: number;
  relatedPresetId?: string;
}

export interface CreatorWalletState {
  points: number;
  tier: "starter" | "pro_creator" | "master_seller";
  totalEarned: number;
  royaltyEarned: number;
  adFreeUntil: number | null;
  vipUntil?: number | null;
  isAdFreeVip?: boolean;
  feedBoostUntil?: number | null;
  creatorProfile: CreatorBrandProfile;
  transactions: WalletTransaction[];
}

export interface ServerPresetPost {
  id: string;
  title: string;
  description: string;
  category: string;
  author: {
    id: string;
    name: string;
    avatarUrl?: string;
    badge?: string;
    tier?: "starter" | "pro_creator" | "master_seller";
    tagline?: string;
    promoLabel?: string;
    promoUrl?: string;
  };
  pipeline: {
    nodes: Array<{
      step: number;
      toolId: string;
      toolNameKo: string;
      settings: Record<string, unknown>;
    }>;
    totalSteps: number;
    estimatedRuntimeMs: number;
  };
  stats: {
    runsCount: number;
    likesCount: number;
    forksCount: number;
  };
  media: {
    beforeThumb: string;
    afterThumb: string;
    aspectRatio?: "1:1" | "16:9" | "9:16";
  };
  tags: string[];
  createdAt: string;
  isFeatured?: boolean;
  isOfficial?: boolean;
  isBoosted?: boolean;
  sourceLocale?: string;
  translations?: Record<string, unknown>;
}

const KEY_PRESETS = "c2c:presets:v1";
const KEY_OFFICIAL_DELTAS = "c2c:official_deltas:v1";
const CREATOR_ID_REGEX = /^[a-zA-Z0-9_.-]{3,80}$/;
const MIN_POE_RUNTIME_MS = 250;
const POE_COOLDOWN_MS = 5000;
const MAX_DAILY_PUBLISH_REWARDS = 3;

// 인메모리 5초 PoE 멱등성 쿨다운 맵 (key: `${executorId}:${presetId}`, 장기 무중단 운영 TTL 자동 정리)
const poeCooldownMap = new Map<string, number>();
const MAX_COOLDOWN_ENTRIES = 500;

function prunePoeCooldownMap(now: number): void {
  if (poeCooldownMap.size <= MAX_COOLDOWN_ENTRIES) return;
  for (const [key, ts] of poeCooldownMap.entries()) {
    if (now - ts >= POE_COOLDOWN_MS) {
      poeCooldownMap.delete(key);
    }
  }
}

function calculateTier(totalEarned: number): CreatorWalletState["tier"] {
  if (totalEarned >= 1000) return "master_seller";
  if (totalEarned >= 300) return "pro_creator";
  return "starter";
}

function createInitialWallet(): CreatorWalletState {
  return {
    points: 100,
    tier: "starter",
    totalEarned: 100,
    royaltyEarned: 0,
    adFreeUntil: null,
    vipUntil: null,
    isAdFreeVip: false,
    feedBoostUntil: null,
    creatorProfile: {
      displayName: "",
      tagline: "",
      promoLabel: "",
      promoUrl: "",
      isPromoUnlocked: false,
    },
    transactions: [
      {
        id: "tx-welcome-001",
        type: "earn",
        category: "welcome",
        amount: 100,
        reason: "🎉 스냅컷 크리에이터 가입 웰컴 축하 리워드",
        timestamp: Date.now() - 3600 * 1000 * 24,
      },
    ],
  };
}

/**
 * 요청에서 크리에이터 고유 ID 해석
 * - 프론트엔드의 author.id(snapcut_current_user_id)와 1:1 정합성을 유지하기 위해
 *   명시적 X-Creator-Id 헤더가 유효하면 최우선 사용하고,
 *   없을 경우 로그인 세션 사용자 ID(anonymous 제외) -> anonymous_guest 순으로 폴백합니다.
 */
function resolveCreatorId(request: FastifyRequest): string {
  const headerRaw = request.headers["x-creator-id"];
  const headerId = (Array.isArray(headerRaw) ? headerRaw[0] : headerRaw)?.trim();
  if (headerId && CREATOR_ID_REGEX.test(headerId)) {
    return headerId;
  }

  const authUser = getAuthUser(request);
  if (authUser?.id && authUser.id !== "anonymous" && CREATOR_ID_REGEX.test(authUser.id)) {
    return authUser.id;
  }

  return "anonymous_guest";
}

async function readJsonSetting<T>(key: string, fallback: T): Promise<T> {
  try {
    const [row] = await db
      .select()
      .from(schema.settings)
      .where(eq(schema.settings.key, key));
    if (!row?.value) return fallback;
    return JSON.parse(row.value) as T;
  } catch {
    return fallback;
  }
}

async function writeJsonSetting<T>(key: string, value: T): Promise<void> {
  const serialized = JSON.stringify(value);
  await db
    .insert(schema.settings)
    .values({
      key,
      value: serialized,
      updatedAt: new Date(),
    })
    .onConflictDoUpdate({
      target: schema.settings.key,
      set: {
        value: serialized,
        updatedAt: new Date(),
      },
    });
}

async function getOrCreateWallet(creatorId: string): Promise<CreatorWalletState> {
  const key = `c2c:wallet:${creatorId}`;
  const existing = await readJsonSetting<CreatorWalletState | null>(key, null);
  if (existing && typeof existing.points === "number" && Array.isArray(existing.transactions)) {
    return existing;
  }
  const initial = createInitialWallet();
  if (creatorId !== "anonymous_guest") {
    await writeJsonSetting(key, initial);
  }
  return initial;
}

export async function communityLedgerRoutes(app: FastifyInstance): Promise<void> {
  // 1. GET /api/v1/community/state — 글로벌 프리셋 + 공식 델타 + 크리에이터 지갑/좋아요/북마크 일괄 조회
  app.get("/api/v1/community/state", async (request: FastifyRequest, reply: FastifyReply) => {
    const creatorId = resolveCreatorId(request);
    const [presets, officialDeltas, likedIds, bookmarkedIds, wallet] = await Promise.all([
      readJsonSetting<ServerPresetPost[]>(KEY_PRESETS, []),
      readJsonSetting<Record<string, OfficialStatDelta>>(KEY_OFFICIAL_DELTAS, {}),
      readJsonSetting<string[]>(`c2c:likes:${creatorId}`, []),
      readJsonSetting<string[]>(`c2c:bookmarks:${creatorId}`, []),
      getOrCreateWallet(creatorId),
    ]);

    return reply.send({
      ok: true,
      creatorId,
      presets,
      officialDeltas,
      likedIds,
      bookmarkedIds,
      wallet,
    });
  });

  // 2. POST /api/v1/community/presets — 신규/수정 커뮤니티 프리셋 서버 DB 업서트 및 게시 보상(+20P) 기록
  app.post("/api/v1/community/presets", async (request: FastifyRequest, reply: FastifyReply) => {
    const creatorId = resolveCreatorId(request);
    const body = (request.body ?? {}) as {
      preset?: ServerPresetPost;
      awardPublishPoints?: boolean;
    };

    const preset = body.preset;
    if (!preset || typeof preset.id !== "string" || !preset.id.trim() || !preset.title?.trim()) {
      return reply.status(400).send({ error: "Invalid preset payload (id and title are required)" });
    }

    const validNodes = (preset.pipeline?.nodes || []).filter(
      (node) => typeof node?.toolId === "string" && node.toolId.trim().length > 0,
    );
    if (validNodes.length === 0) {
      return reply.status(400).send({ error: "Preset must contain at least one valid tool node" });
    }

    const currentPresets = await readJsonSetting<ServerPresetPost[]>(KEY_PRESETS, []);
    const existingIndex = currentPresets.findIndex((p) => p.id === preset.id);
    const isExisting = existingIndex >= 0;

    const normalizedPreset: ServerPresetPost = {
      ...preset,
      author: {
        ...preset.author,
        id: preset.author?.id || creatorId,
      },
      pipeline: {
        ...preset.pipeline,
        nodes: validNodes.map((n, idx) => ({
          ...n,
          step: idx + 1,
          toolId: n.toolId.trim(),
        })),
        totalSteps: validNodes.length,
      },
      stats: isExisting
        ? currentPresets[existingIndex].stats
        : {
            runsCount: preset.stats?.runsCount ?? 1,
            likesCount: preset.stats?.likesCount ?? 1,
            forksCount: preset.stats?.forksCount ?? 0,
          },
    };

    const updatedPresets = [
      normalizedPreset,
      ...currentPresets.filter((p) => p.id !== normalizedPreset.id),
    ];
    await writeJsonSetting(KEY_PRESETS, updatedPresets);

    let awardedPoints = 0;
    const wallet = await getOrCreateWallet(creatorId);

    // 신규 등록이고 일일 3회 한도 이내이며 동일 프리셋 게시 보상이 아직 없을 때 +20P 원장 반영
    if (!isExisting && body.awardPublishPoints !== false && creatorId !== "anonymous_guest") {
      const today = new Date().toISOString().slice(0, 10);
      const dailyKey = `c2c:publish_daily:${creatorId}:${today}`;
      const dailyCount = await readJsonSetting<number>(dailyKey, 0);
      const alreadyRewardedForPreset = wallet.transactions.some(
        (tx) => tx.category === "publish" && tx.relatedPresetId === normalizedPreset.id,
      );

      if (dailyCount < MAX_DAILY_PUBLISH_REWARDS && !alreadyRewardedForPreset) {
        awardedPoints = 20;
        await writeJsonSetting(dailyKey, dailyCount + 1);

        const nextTotalEarned = wallet.totalEarned + awardedPoints;
        const pubTx: WalletTransaction = {
          id: `tx-pub-${Date.now()}-${normalizedPreset.id.slice(-6)}`,
          type: "earn",
          category: "publish",
          amount: awardedPoints,
          reason: `프리셋 광장 게시 보상: ${normalizedPreset.title}`,
          timestamp: Date.now(),
          relatedPresetId: normalizedPreset.id,
        };

        wallet.points += awardedPoints;
        wallet.totalEarned = nextTotalEarned;
        wallet.tier = calculateTier(nextTotalEarned);
        if (nextTotalEarned >= 300) {
          wallet.creatorProfile.isPromoUnlocked = true;
        }
        wallet.transactions = [pubTx, ...wallet.transactions].slice(0, 100);
        await writeJsonSetting(`c2c:wallet:${creatorId}`, wallet);
      }
    }

    return reply.send({
      ok: true,
      preset: normalizedPreset,
      awardedPoints,
      wallet,
    });
  });

  // 3. POST /api/v1/community/presets/:presetId/like — 프리셋 좋아요 토글 및 서버 카운트 원자적 갱신
  app.post(
    "/api/v1/community/presets/:presetId/like",
    async (request: FastifyRequest, reply: FastifyReply) => {
      const creatorId = resolveCreatorId(request);
      const { presetId } = request.params as { presetId: string };
      if (!presetId) {
        return reply.status(400).send({ error: "presetId is required" });
      }

      const likesKey = `c2c:likes:${creatorId}`;
      const likedIds = await readJsonSetting<string[]>(likesKey, []);
      const alreadyLiked = likedIds.includes(presetId);
      const delta = alreadyLiked ? -1 : 1;
      const nextLikedIds = alreadyLiked
        ? likedIds.filter((id) => id !== presetId)
        : [...likedIds, presetId];

      await writeJsonSetting(likesKey, nextLikedIds);

      // C2C 등록 프리셋 목록에 있으면 직접 카운트 갱신
      const presets = await readJsonSetting<ServerPresetPost[]>(KEY_PRESETS, []);
      const targetPreset = presets.find((p) => p.id === presetId);
      let likesCount: number | undefined;
      if (targetPreset) {
        targetPreset.stats.likesCount = Math.max(0, (targetPreset.stats.likesCount || 0) + delta);
        likesCount = targetPreset.stats.likesCount;
        await writeJsonSetting(KEY_PRESETS, presets);
      }

      // 공식 66종 및 시드 10종 델타 맵에도 영속 기록
      const officialDeltas = await readJsonSetting<Record<string, OfficialStatDelta>>(
        KEY_OFFICIAL_DELTAS,
        {},
      );
      const prevDelta = officialDeltas[presetId] || { likesDelta: 0, runsDelta: 0, forksDelta: 0 };
      const nextLikesDelta = prevDelta.likesDelta + delta;
      officialDeltas[presetId] = {
        ...prevDelta,
        likesDelta: nextLikesDelta,
      };
      await writeJsonSetting(KEY_OFFICIAL_DELTAS, officialDeltas);

      return reply.send({
        ok: true,
        presetId,
        isLiked: !alreadyLiked,
        likesDelta: nextLikesDelta,
        likesCount,
      });
    },
  );

  // 4. POST /api/v1/community/presets/:presetId/fork — 프리셋 Fork & Run 실행/복제 카운트 서버 갱신
  app.post(
    "/api/v1/community/presets/:presetId/fork",
    async (request: FastifyRequest, reply: FastifyReply) => {
      const { presetId } = request.params as { presetId: string };
      if (!presetId) {
        return reply.status(400).send({ error: "presetId is required" });
      }

      const presets = await readJsonSetting<ServerPresetPost[]>(KEY_PRESETS, []);
      const targetPreset = presets.find((p) => p.id === presetId);
      if (targetPreset) {
        targetPreset.stats.runsCount = (targetPreset.stats.runsCount || 0) + 1;
        targetPreset.stats.forksCount = (targetPreset.stats.forksCount || 0) + 1;
        await writeJsonSetting(KEY_PRESETS, presets);
      }

      const officialDeltas = await readJsonSetting<Record<string, OfficialStatDelta>>(
        KEY_OFFICIAL_DELTAS,
        {},
      );
      const prevDelta = officialDeltas[presetId] || { likesDelta: 0, runsDelta: 0, forksDelta: 0 };
      officialDeltas[presetId] = {
        ...prevDelta,
        runsDelta: prevDelta.runsDelta + 1,
        forksDelta: prevDelta.forksDelta + 1,
      };
      await writeJsonSetting(KEY_OFFICIAL_DELTAS, officialDeltas);

      return reply.send({
        ok: true,
        presetId,
        statsDelta: officialDeltas[presetId],
      });
    },
  );

  // 5. POST /api/v1/community/poe-royalty — 다중 유저 PoE 실행 증명 및 원작자(authorId) 서버 지갑 +5P 적립
  app.post(
    "/api/v1/community/poe-royalty",
    async (request: FastifyRequest, reply: FastifyReply) => {
      const executorId = resolveCreatorId(request);
      const body = (request.body ?? {}) as {
        presetId?: string;
        authorId?: string;
        presetTitle?: string;
        runtimeMs?: number;
      };

      const presetId = body.presetId?.trim();
      const authorId = body.authorId?.trim();
      const runtimeMs = Number(body.runtimeMs ?? 0);

      if (!presetId || !authorId) {
        return reply.status(400).send({
          ok: false,
          awarded: false,
          points: 0,
          reason: "presetId and authorId are required",
        });
      }

      // 가드 1: 자전거래 방지 (실행자와 원작자가 동일하면 지급 차단)
      if (executorId === authorId) {
        return reply.send({
          ok: true,
          awarded: false,
          points: 0,
          authorId,
          presetId,
          reason: "Self-farming prevented (author is current user)",
        });
      }

      // 가드 2: 봇 방어 (최소 연산 시간 250ms)
      if (Number.isNaN(runtimeMs) || runtimeMs < MIN_POE_RUNTIME_MS) {
        return reply.send({
          ok: true,
          awarded: false,
          points: 0,
          authorId,
          presetId,
          reason: `Runtime below ${MIN_POE_RUNTIME_MS}ms threshold`,
        });
      }

      // 가드 3: 5초 서버 멱등성 쿨다운 (만료 키 자동 GC 포함)
      const cooldownKey = `${executorId}:${presetId}`;
      const now = Date.now();
      prunePoeCooldownMap(now);
      const lastAwardedAt = poeCooldownMap.get(cooldownKey);
      if (lastAwardedAt && now - lastAwardedAt < POE_COOLDOWN_MS) {
        return reply.send({
          ok: true,
          awarded: false,
          points: 0,
          authorId,
          presetId,
          reason: "Idempotency cooldown active",
        });
      }
      poeCooldownMap.set(cooldownKey, now);

      // 원작자(authorId)의 서버 지갑 원장에 +5P 직접 적립
      const authorWalletKey = `c2c:wallet:${authorId}`;
      const authorWallet = await getOrCreateWallet(authorId);
      const rewardPoints = 5;
      const presetTitle = body.presetTitle?.trim() || presetId;

      const royaltyTx: WalletTransaction = {
        id: `tx-poe-${now}-${Math.random().toString(36).slice(2, 7)}`,
        type: "earn",
        category: "royalty",
        amount: rewardPoints,
        reason: `프리셋 타인 실행 로열티: ${presetTitle}`,
        timestamp: now,
        relatedPresetId: presetId,
      };

      const nextTotalEarned = authorWallet.totalEarned + rewardPoints;
      authorWallet.points += rewardPoints;
      authorWallet.totalEarned = nextTotalEarned;
      authorWallet.royaltyEarned = (authorWallet.royaltyEarned || 0) + rewardPoints;
      authorWallet.tier = calculateTier(nextTotalEarned);
      if (nextTotalEarned >= 300) {
        authorWallet.creatorProfile.isPromoUnlocked = true;
      }
      authorWallet.transactions = [royaltyTx, ...authorWallet.transactions].slice(0, 100);

      await writeJsonSetting(authorWalletKey, authorWallet);

      // 서버에 저장된 프리셋의 earnedPoints/runsCount 보조 동기화
      const presets = await readJsonSetting<ServerPresetPost[]>(KEY_PRESETS, []);
      const targetPreset = presets.find((p) => p.id === presetId);
      if (targetPreset) {
        targetPreset.stats.runsCount = Math.max(1, targetPreset.stats.runsCount || 0);
        await writeJsonSetting(KEY_PRESETS, presets);
      }

      return reply.send({
        ok: true,
        awarded: true,
        points: rewardPoints,
        authorId,
        presetId,
        authorNewBalance: authorWallet.points,
        authorRoyaltyEarned: authorWallet.royaltyEarned,
        transaction: royaltyTx,
        reason: "Royalty successfully awarded to creator server wallet",
      });
    },
  );

  // 6. PUT /api/v1/community/wallet — 크리에이터 지갑 상태 동기화 (미수신 서버 로열티 보존 합집합 병합)
  app.put("/api/v1/community/wallet", async (request: FastifyRequest, reply: FastifyReply) => {
    const creatorId = resolveCreatorId(request);
    if (creatorId === "anonymous_guest") {
      return reply.status(400).send({ error: "X-Creator-Id header or authenticated session required" });
    }

    const body = (request.body ?? {}) as {
      wallet?: Partial<CreatorWalletState>;
      bookmarkedIds?: string[];
    };

    if (Array.isArray(body.bookmarkedIds)) {
      await writeJsonSetting(`c2c:bookmarks:${creatorId}`, body.bookmarkedIds);
    }

    const serverWallet = await getOrCreateWallet(creatorId);
    const incoming = body.wallet;
    if (!incoming) {
      return reply.send({ ok: true, wallet: serverWallet });
    }

    const incomingTxs = Array.isArray(incoming.transactions) ? incoming.transactions : [];
    const incomingTxIds = new Set(incomingTxs.map((tx) => tx.id));

    // 서버에만 존재하는 미수신 로열티/게시 보상 트랜잭션 보존
    const unseenServerEarnTxs = serverWallet.transactions.filter(
      (tx) => tx.type === "earn" && tx.category === "royalty" && !incomingTxIds.has(tx.id),
    );
    const unseenRoyaltySum = unseenServerEarnTxs.reduce((sum, tx) => sum + (tx.amount || 0), 0);

    // 트랜잭션 ID 기준 중복 제거 합집합 (최신순 정렬)
    const txMap = new Map<string, WalletTransaction>();
    for (const tx of [...unseenServerEarnTxs, ...incomingTxs, ...serverWallet.transactions]) {
      if (tx && typeof tx.id === "string" && !txMap.has(tx.id)) {
        txMap.set(tx.id, tx);
      }
    }
    const mergedTransactions = Array.from(txMap.values())
      .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0))
      .slice(0, 100);

    const basePoints =
      typeof incoming.points === "number" ? incoming.points : serverWallet.points;
    const mergedPoints = Math.max(0, basePoints + unseenRoyaltySum);

    const baseTotalEarned =
      typeof incoming.totalEarned === "number"
        ? Math.max(incoming.totalEarned, serverWallet.totalEarned - unseenRoyaltySum)
        : serverWallet.totalEarned - unseenRoyaltySum;
    const mergedTotalEarned = Math.max(0, baseTotalEarned + unseenRoyaltySum);

    const baseRoyaltyEarned =
      typeof incoming.royaltyEarned === "number"
        ? Math.max(incoming.royaltyEarned, serverWallet.royaltyEarned - unseenRoyaltySum)
        : serverWallet.royaltyEarned - unseenRoyaltySum;
    const mergedRoyaltyEarned = Math.max(0, baseRoyaltyEarned + unseenRoyaltySum);

    const mergedTier = calculateTier(mergedTotalEarned);
    const incomingProfile = incoming.creatorProfile ?? serverWallet.creatorProfile;

    const mergedWallet: CreatorWalletState = {
      points: mergedPoints,
      tier: mergedTier,
      totalEarned: mergedTotalEarned,
      royaltyEarned: mergedRoyaltyEarned,
      adFreeUntil:
        incoming.adFreeUntil !== undefined ? incoming.adFreeUntil : serverWallet.adFreeUntil,
      vipUntil: incoming.vipUntil !== undefined ? incoming.vipUntil : serverWallet.vipUntil,
      isAdFreeVip:
        incoming.isAdFreeVip !== undefined ? incoming.isAdFreeVip : serverWallet.isAdFreeVip,
      feedBoostUntil:
        incoming.feedBoostUntil !== undefined
          ? incoming.feedBoostUntil
          : serverWallet.feedBoostUntil,
      creatorProfile: {
        ...serverWallet.creatorProfile,
        ...incomingProfile,
        isPromoUnlocked:
          Boolean(incomingProfile?.isPromoUnlocked) ||
          Boolean(serverWallet.creatorProfile?.isPromoUnlocked) ||
          mergedTotalEarned >= 300,
      },
      transactions: mergedTransactions,
    };

    await writeJsonSetting(`c2c:wallet:${creatorId}`, mergedWallet);

    return reply.send({
      ok: true,
      creatorId,
      wallet: mergedWallet,
    });
  });
}
