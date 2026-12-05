import { useEffect, useState } from "react";
import { clearToken, formatHeaders } from "@/lib/api";
import { useConnectionStore } from "@/stores/connection-store";

export interface AuthState {
  loading: boolean;
  authEnabled: boolean;
  isAuthenticated: boolean;
  mustChangePassword: boolean;
  mfaRequired: boolean;
  role: string | null;
  permissions: string[];
  oidcEnabled: boolean;
  oidcProviderName: string | null;
  samlEnabled: boolean;
  samlProviderName: string | null;
  ssoEnforced: boolean;
  loginMethod: string | null;
  hasLocalPassword: boolean;
}

/**
 * snapotter:auth-cleared 이벤트 수신 시 상태 전이 규칙:
 * 초기 인증 설정 확인 중(prev.loading === true)이면 상태를 변경하지 않아
 * AuthGuard 가 !loading && !authEnabled 로 오판해 /login 에서 튕겨 보내는 문제를 막는다.
 * 확인이 끝난 뒤에만 loading·authEnabled 는 그대로 두고 로그인 상태만 해제한다.
 */
export function applyAuthClearedState(prev: AuthState): AuthState {
  if (prev.loading) return prev;
  return {
    ...prev,
    isAuthenticated: false,
    mustChangePassword: false,
    mfaRequired: false,
    role: null,
    permissions: [],
  };
}

const ANON_ADMIN_PERMISSIONS = [
  "tools:use",
  "files:own",
  "files:all",
  "apikeys:own",
  "apikeys:all",
  "pipelines:own",
  "pipelines:all",
  "settings:read",
  "settings:write",
  "users:manage",
  "teams:manage",
  "features:manage",
  "system:health",
  "audit:read",
];

export function useAuth() {
  const [state, setState] = useState<AuthState>({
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
  });

  useEffect(() => {
    let cancelled = false;

    async function checkAuth() {
      try {
        const configRes = await fetch("/api/v1/config/auth");
        const config = await configRes.json();

        if (!config.authEnabled) {
          if (!cancelled)
            setState({
              loading: false,
              authEnabled: false,
              isAuthenticated: true,
              mustChangePassword: false,
              mfaRequired: false,
              role: "admin",
              permissions: ANON_ADMIN_PERMISSIONS,
              oidcEnabled: false,
              oidcProviderName: null,
              samlEnabled: false,
              samlProviderName: null,
              ssoEnforced: false,
              loginMethod: null,
              hasLocalPassword: false,
            });
          return;
        }

        // Always call /api/auth/session -- OIDC users have a session cookie
        // (not a localStorage token), so we cannot skip based on token absence.
        const sessionRes = await fetch("/api/auth/session", {
          headers: formatHeaders(),
        });

        if (sessionRes.ok) {
          const session = await sessionRes.json();
          const mustChange = session.user?.mustChangePassword === true;
          if (!cancelled)
            setState({
              loading: false,
              authEnabled: true,
              isAuthenticated: true,
              mustChangePassword: mustChange,
              mfaRequired: session.user?.mfaRequired === true,
              role: session.user?.role ?? null,
              permissions: session.user?.permissions ?? [],
              oidcEnabled: config.oidcEnabled ?? false,
              oidcProviderName: config.oidcProviderName ?? null,
              samlEnabled: config.samlEnabled ?? false,
              samlProviderName: config.samlProviderName ?? null,
              ssoEnforced: config.ssoEnforced ?? false,
              loginMethod: session.user?.loginMethod ?? null,
              hasLocalPassword: session.user?.hasLocalPassword ?? false,
            });
        } else {
          clearToken();
          if (!cancelled)
            setState({
              loading: false,
              authEnabled: true,
              isAuthenticated: false,
              mustChangePassword: false,
              mfaRequired: false,
              role: null,
              permissions: [],
              oidcEnabled: config.oidcEnabled ?? false,
              oidcProviderName: config.oidcProviderName ?? null,
              samlEnabled: config.samlEnabled ?? false,
              samlProviderName: config.samlProviderName ?? null,
              ssoEnforced: config.ssoEnforced ?? false,
              loginMethod: null,
              hasLocalPassword: false,
            });
        }
      } catch {
        // API unreachable — stay in loading state.
        // ConnectionBanner explains the outage. AuthGuard shows spinner.
      }
    }

    function handleAuthCleared() {
      if (!cancelled) {
        setState((prev) => applyAuthClearedState(prev));
      }
    }

    if (typeof window !== "undefined") {
      window.addEventListener("snapotter:auth-cleared", handleAuthCleared);
    }

    checkAuth();

    const unsubscribe = useConnectionStore.subscribe((curr, prev) => {
      if (prev.status !== "reconnected" && curr.status === "reconnected") {
        checkAuth();
      }
    });

    return () => {
      cancelled = true;
      if (typeof window !== "undefined") {
        window.removeEventListener("snapotter:auth-cleared", handleAuthCleared);
      }
      unsubscribe();
    };
  }, []);

  const hasPermission = (permission: string) => state.permissions.includes(permission);

  return { ...state, hasPermission };
}
