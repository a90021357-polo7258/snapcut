/**
 * polish-1 단위 테스트 — 관리자 사용자 목록 및 MAX_USERS 계산에서 내부 "anonymous" 행 제외
 */
import Fastify from "fastify";
import { beforeEach, describe, expect, it, vi } from "vitest";

interface MockUserRow {
  id: string;
  username: string;
  role: string;
  team: string;
  authProvider: string | null;
  email: string | null;
  externalId: string | null;
  passwordHash: string | null;
  createdAt: Date;
}

const mockUsers: MockUserRow[] = [];
const insertedUsers: Array<Record<string, unknown>> = [];

vi.mock("../../apps/api/src/config.js", () => ({
  env: {
    AUTH_ENABLED: false,
    MAX_USERS: 2,
    DEFAULT_USERNAME: "admin",
    DEFAULT_PASSWORD: "test-password",
    SKIP_MUST_CHANGE_PASSWORD: true,
    DAILY_QUOTA_ENABLED: false,
  },
}));

vi.mock("../../apps/api/src/db/index.js", () => {
  const usersTable = { __table: "users", id: "id", username: "username" };
  const teamsTable = { __table: "teams", id: "id", name: "name" };
  return {
    db: {
      select: () => ({
        from: (table: { __table?: string }) => {
          const rows = table?.__table === "teams"
            ? [{ id: "default", name: "Default" }]
            : table?.__table === "users"
              ? [...mockUsers]
              : [];
          const query = Promise.resolve(rows) as Promise<unknown[]> & {
            where: () => Promise<unknown[]>;
          };
          query.where = async () => [];
          return query;
        },
      }),
      insert: () => ({
        values: (val: Record<string, unknown>) => {
          insertedUsers.push(val);
          return Promise.resolve([]);
        },
      }),
      update: () => ({
        set: () => ({ where: async () => [] }),
      }),
      delete: () => ({
        where: async () => [],
      }),
    },
    schema: {
      users: usersTable,
      teams: teamsTable,
      sessions: { __table: "sessions", id: "id" },
      apiKeys: { __table: "apiKeys", keyPrefix: "keyPrefix" },
      settings: { __table: "settings", key: "key" },
      auditLogs: { __table: "auditLogs" },
    },
  };
});

vi.mock("../../apps/api/src/audit.js", () => ({
  logAudit: vi.fn(async () => {}),
}));

vi.mock("drizzle-orm", () => ({
  and: () => true,
  asc: () => true,
  eq: () => true,
  ne: () => true,
  sql: () => true,
}));

import { authMiddleware, authRoutes } from "../../apps/api/src/plugins/auth.js";

describe("polish-1: anonymous 계정 목록 숨김 및 사용자 수 한도 제외", () => {
  beforeEach(() => {
    mockUsers.length = 0;
    insertedUsers.length = 0;
    mockUsers.push(
      {
        id: "anonymous",
        username: "anonymous",
        role: "user",
        team: "default",
        authProvider: "local",
        email: null,
        externalId: null,
        passwordHash: null,
        createdAt: new Date("2026-01-01T00:00:00Z"),
      },
      {
        id: "u-admin",
        username: "admin",
        role: "admin",
        team: "default",
        authProvider: "local",
        email: "admin@example.com",
        externalId: null,
        passwordHash: "hash",
        createdAt: new Date("2026-01-02T00:00:00Z"),
      },
    );
  });

  it("GET /api/auth/users 목록에 id='anonymous' 행이 포함되지 않는다", async () => {
    const app = Fastify({ logger: false });
    await authMiddleware(app);
    await authRoutes(app);

    const res = await app.inject({ method: "GET", url: "/api/auth/users" });
    expect(res.statusCode).toBe(200);
    const body = res.json();
    expect(body.users.map((u: { id: string }) => u.id)).toEqual(["u-admin"]);
    expect(body.users.some((u: { id: string }) => u.id === "anonymous")).toBe(false);

    await app.close();
  });

  it("POST /api/auth/register 사용자 수 한도(MAX_USERS=2) 계산에서 anonymous를 제외한다", async () => {
    const app = Fastify({ logger: false });
    await authMiddleware(app);
    await authRoutes(app);

    // DB에는 anonymous + admin = 2행이지만, 실제 사용자는 1명이므로 신규 등록 1건 성공해야 함
    const res1 = await app.inject({
      method: "POST",
      url: "/api/auth/register",
      payload: { username: "member1", password: "Password123!" },
    });
    expect(res1.statusCode).toBe(201);

    // 이제 실제 사용자가 2명(admin + member1)이 되므로 다음 등록은 403 USER_LIMIT_REACHED
    mockUsers.push({
      id: "u-member1",
      username: "member1",
      role: "user",
      team: "default",
      authProvider: "local",
      email: null,
      externalId: null,
      passwordHash: "hash",
      createdAt: new Date("2026-01-03T00:00:00Z"),
    });
    const res2 = await app.inject({
      method: "POST",
      url: "/api/auth/register",
      payload: { username: "member2", password: "Password123!" },
    });
    expect(res2.statusCode).toBe(403);
    expect(res2.json().code).toBe("USER_LIMIT_REACHED");

    await app.close();
  });
});
