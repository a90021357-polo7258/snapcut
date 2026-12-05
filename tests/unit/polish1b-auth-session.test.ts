/**
 * polish-1b 단위 테스트
 * 1) 초기 checkAuth() 진행 중(loading=true) auth-cleared 이벤트가 와도 loading·authEnabled 를 건드리지 않아 /login 이 튕기지 않음
 * 2) 401 중 실제 세션 만료 응답("Session expired or invalid", "Session expired due to inactivity", IDLE_TIMEOUT)만 토큰 삭제
 *    ("Invalid TOTP code", "Invalid credentials", "Current password is incorrect" 는 토큰 유지)
 */
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { type AuthState, applyAuthClearedState } from "../../apps/web/src/hooks/use-auth";
import { isSessionExpired401, parseApiError, setToken } from "../../apps/web/src/lib/api";

function makeBaseAuthState(overrides: Partial<AuthState> = {}): AuthState {
  return {
    loading: true,
    authEnabled: false,
    isAuthenticated: false,
    mustChangePassword: false,
    mfaRequired: false,
    role: null,
    permissions: [],
    oidcEnabled: false,
    oidcProviderName: null,
    samlEnabled: false,
    samlProviderName: null,
    ssoEnforced: false,
    loginMethod: null,
    hasLocalPassword: false,
    ...overrides,
  };
}

describe("polish-1b: /login 튕김 방지 및 401 세션 만료 판별 정밀화", () => {
  const store = new Map<string, string>();
  const origWindow = globalThis.window;

  beforeEach(() => {
    store.clear();
    const fakeWindow = {
      localStorage: {
        getItem: (k: string) => store.get(k) ?? null,
        setItem: (k: string, v: string) => {
          store.set(k, v);
        },
        removeItem: (k: string) => {
          store.delete(k);
        },
      },
      dispatchEvent: () => true,
    };
    Object.defineProperty(globalThis, "window", {
      value: fakeWindow,
      configurable: true,
      writable: true,
    });
  });

  afterEach(() => {
    Object.defineProperty(globalThis, "window", {
      value: origWindow,
      configurable: true,
      writable: true,
    });
  });

  it("1) checkAuth 확인 중(loading=true) auth-cleared 이벤트가 와도 loading·authEnabled를 바꾸지 않는다", () => {
    const initial = makeBaseAuthState({ loading: true, authEnabled: false });
    const next = applyAuthClearedState(initial);
    // AuthGuard 가 (!loading && !authEnabled) 로 오판해 /login 을 / 로 보내지 않아야 함
    expect(next).toBe(initial);
    expect(next.loading).toBe(true);
    expect(next.authEnabled).toBe(false);
  });

  it("2) 확인 완료 후(loading=false, authEnabled=true) auth-cleared 시 loading·authEnabled는 유지하고 인증만 해제한다", () => {
    const loggedIn = makeBaseAuthState({
      loading: false,
      authEnabled: true,
      isAuthenticated: true,
      role: "admin",
      permissions: ["users:manage"],
    });
    const next = applyAuthClearedState(loggedIn);
    expect(next.loading).toBe(false);
    expect(next.authEnabled).toBe(true);
    expect(next.isAuthenticated).toBe(false);
    expect(next.role).toBeNull();
    expect(next.permissions).toEqual([]);
  });

  it("3) Invalid TOTP code / Invalid credentials / Current password is incorrect 401은 토큰을 유지한다", () => {
    setToken("active_user_token");

    for (const msg of [
      "Invalid TOTP code",
      "Invalid credentials",
      "Current password is incorrect",
    ]) {
      expect(isSessionExpired401(401, { error: msg }, msg)).toBe(false);
      parseApiError({ error: msg }, 401);
      expect(store.get("snapotter-token")).toBe("active_user_token");
    }
  });

  it("4) Session expired or invalid / Session expired due to inactivity / IDLE_TIMEOUT 401은 토큰을 삭제한다", () => {
    setToken("stale_token_1");
    expect(isSessionExpired401(401, { error: "Session expired or invalid" })).toBe(true);
    parseApiError({ error: "Session expired or invalid" }, 401);
    expect(store.get("snapotter-token")).toBeUndefined();

    setToken("stale_token_2");
    expect(
      isSessionExpired401(401, { error: "Session expired due to inactivity", code: "IDLE_TIMEOUT" }),
    ).toBe(true);
    parseApiError({ error: "Session expired due to inactivity", code: "IDLE_TIMEOUT" }, 401);
    expect(store.get("snapotter-token")).toBeUndefined();

    setToken("stale_token_3");
    expect(isSessionExpired401(401, { code: "IDLE_TIMEOUT" })).toBe(true);
    parseApiError({ code: "IDLE_TIMEOUT" }, 401);
    expect(store.get("snapotter-token")).toBeUndefined();
  });
});
