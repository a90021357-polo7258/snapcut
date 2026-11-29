import { ANALYTICS_EVENTS, en, TOOLS, toolSection } from "@snapotter/shared";
import { MotionConfig } from "framer-motion";
import { Component, type ErrorInfo, lazy, type ReactNode, Suspense, useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import { normalizeToolId } from "./lib/tool-aliases";
import { Toaster, toast } from "sonner";
import { ConnectionMonitor } from "./components/common/connection-monitor";
import { KeyboardShortcutProvider } from "./components/common/keyboard-shortcut-provider";
import { MigrationBanner } from "./components/common/migration-banner";
import { RouteAnnouncer } from "./components/common/route-announcer";
import { UsageSurveyOverlay } from "./components/onboarding/usage-survey-overlay";
import { I18nProvider } from "./contexts/i18n-context";
import { useAuth } from "./hooks/use-auth";
import { useMobile } from "./hooks/use-mobile";
import { initAnalytics, isAnalyticsActive, optOut, track } from "./lib/analytics";
import { AUTH_GUARD_UNGATED_PATHS, isUngatedRoute } from "./lib/auth-routes";
import { useAnalyticsStore } from "./stores/analytics-store";
import { usePlanStore } from "./stores/plan-store";

// Lazy-load all pages so each page's JS (and its icons/deps) is only
// downloaded when the user navigates there, shrinking the main bundle.
const AutomatePage = lazy(() =>
  import("./pages/automate-page").then((m) => ({ default: m.AutomatePage })),
);
const CommunityPage = lazy(() =>
  import("./pages/community-page").then((m) => ({ default: m.CommunityPage })),
);
const ChangePasswordPage = lazy(() =>
  import("./pages/change-password-page").then((m) => ({ default: m.ChangePasswordPage })),
);
const FilesPage = lazy(() => import("./pages/files-page").then((m) => ({ default: m.FilesPage })));
const FavoritesPage = lazy(() =>
  import("./pages/favorites-page").then((m) => ({ default: m.FavoritesPage })),
);
const WalletPage = lazy(() =>
  import("./pages/wallet-page").then((m) => ({ default: m.WalletPage })),
);
const PipelinesPage = lazy(() =>
  import("./pages/pipelines-page").then((m) => ({ default: m.PipelinesPage })),
);
const HomePage = lazy(() => import("./pages/home-page").then((m) => ({ default: m.HomePage })));
const LoginPage = lazy(() => import("./pages/login-page").then((m) => ({ default: m.LoginPage })));
const PrivacyPolicyPage = lazy(() =>
  import("./pages/privacy-policy-page").then((m) => ({ default: m.PrivacyPolicyPage })),
);
const CookiePolicyPage = lazy(() =>
  import("./pages/cookie-policy-page").then((m) => ({ default: m.CookiePolicyPage })),
);
const AboutPage = lazy(() =>
  import("./pages/about-page").then((m) => ({ default: m.AboutPage })),
);
const GuidePage = lazy(() =>
  import("./pages/guide-page").then((m) => ({ default: m.GuidePage })),
);
const ContactPage = lazy(() =>
  import("./pages/contact-page").then((m) => ({ default: m.ContactPage })),
);
const TermsPage = lazy(() =>
  import("./pages/terms-page").then((m) => ({ default: m.TermsPage })),
);
const EditorPage = lazy(() =>
  import("./pages/editor-page").then((m) => ({ default: m.EditorPage })),
);
const ToolPage = lazy(() => import("./pages/tool-page").then((m) => ({ default: m.ToolPage })));
const NotFoundPage = lazy(() =>
  import("./pages/not-found-page").then((m) => ({ default: m.NotFoundPage })),
);
const PaymentSuccessPage = lazy(() =>
  import("./pages/payment-success-page").then((m) => ({ default: m.PaymentSuccessPage })),
);
const PaymentFailPage = lazy(() =>
  import("./pages/payment-fail-page").then((m) => ({ default: m.PaymentFailPage })),
);

class ErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Uncaught render error:", error, info.componentStack);
    if (!isAnalyticsActive()) return; // respect the runtime opt-out
    // Mirror the crash class only (no PII). track() and Sentry are best-effort.
    track(ANALYTICS_EVENTS.TOOL_CLIENT_ERROR, { error_name: error.name });
    import("@sentry/react")
      .then((Sentry) => {
        Sentry.captureReactException(error, info);
      })
      .catch(() => {});
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-screen items-center justify-center bg-background text-foreground">
          <div className="text-center space-y-4 max-w-md px-6">
            <h1 className="text-xl font-semibold">{en.common.somethingWentWrong}</h1>
            <p className="text-sm text-muted-foreground">
              {this.state.error?.message || en.common.unexpectedError}
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, error: null });
                window.location.href = "/";
              }}
              className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium"
            >
              {en.common.goHome}
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function AuthGuard({ children }: { children: React.ReactNode }) {
  const { loading, authEnabled, isAuthenticated, mustChangePassword } = useAuth();
  const location = useLocation();

  // When auth is disabled, redirect away from login/change-password to prevent escalation
  if (
    !loading &&
    !authEnabled &&
    (location.pathname === "/login" || location.pathname === "/change-password")
  ) {
    return <Navigate to="/" replace />;
  }

  // Don't guard ungated public pages (Frictionless B2C Mode)
  if (isUngatedRoute(location.pathname)) {
    return <>{children}</>;
  }

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background text-foreground">
        <div className="text-center space-y-3">
          <div className="h-8 w-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm text-muted-foreground">{en.common.loading}</p>
        </div>
      </div>
    );
  }

  if (authEnabled && !isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Force password change before allowing access to the app
  if (authEnabled && mustChangePassword) {
    return <Navigate to="/change-password" replace />;
  }

  return <>{children}</>;
}

// Single page-level loading fallback — shown while JS for a route downloads.
function PageLoader() {
  return (
    <div className="flex h-screen items-center justify-center bg-background text-foreground">
      <div className="h-8 w-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

/**
 * 카테고리 접두어 없이 접근한 도구 슬러그(예: /compress-image, /jpg-to-pdf)를
 * 정식 경로(/:section/:toolId)로 즉시 리다이렉트한다. 존재하지 않으면 NotFoundPage 표시.
 */
function ToolSlugRedirect() {
  const { toolId } = useParams<{ toolId: string }>();
  if (!toolId) return <NotFoundPage />;
  const normalized = normalizeToolId(toolId);
  const matched = TOOLS.find((t) => t.id === toolId || t.id === normalized);
  if (matched) {
    return <Navigate to={`/${toolSection(matched)}/${matched.id}`} replace />;
  }
  return <NotFoundPage />;
}

export function App() {
  const isMobile = useMobile();
  const analyticsConfig = useAnalyticsStore((s) => s.config);
  const analyticsConfigLoaded = useAnalyticsStore((s) => s.configLoaded);
  const fetchAnalyticsConfig = useAnalyticsStore((s) => s.fetchConfig);

  useEffect(() => {
    fetchAnalyticsConfig();
  }, [fetchAnalyticsConfig]);

  useEffect(() => {
    void usePlanStore.getState().verifyStoredPass();
  }, []);

  useEffect(() => {
    if (localStorage.getItem("snapotter-welcome") === "1") {
      localStorage.removeItem("snapotter-welcome");
      toast("Hello from the otter side! 🦦", {
        duration: 5000,
      });
    }
  }, []);

  useEffect(() => {
    if (!analyticsConfigLoaded) return;
    if (analyticsConfig?.enabled) {
      void initAnalytics(analyticsConfig);
    } else if (isAnalyticsActive()) {
      // Instance-wide opt-out observed after this tab already initialized.
      optOut();
    }
  }, [analyticsConfigLoaded, analyticsConfig]);

  useEffect(() => {
    const refetch = () => {
      if (document.visibilityState === "visible") void fetchAnalyticsConfig();
    };
    document.addEventListener("visibilitychange", refetch);
    window.addEventListener("focus", refetch);
    return () => {
      document.removeEventListener("visibilitychange", refetch);
      window.removeEventListener("focus", refetch);
    };
  }, [fetchAnalyticsConfig]);

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <I18nProvider>
        <ConnectionMonitor />
        <Toaster position={isMobile ? "top-center" : "bottom-right"} />
        <BrowserRouter>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-lg focus:text-sm focus:font-medium focus:shadow-lg"
          >
            {en.a11y.skipToContent}
          </a>
          <RouteAnnouncer />
          <KeyboardShortcutProvider>
            <AuthGuard>
              <MigrationBanner />
              <UsageSurveyOverlay />
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/change-password" element={<ChangePasswordPage />} />
                  <Route path="/payment/success" element={<PaymentSuccessPage />} />
                  <Route path="/payment/fail" element={<PaymentFailPage />} />
                  <Route path="/automate" element={<AutomatePage />} />
                  <Route path="/community" element={<CommunityPage />} />
                  <Route path="/community/:presetId" element={<CommunityPage />} />
                  <Route path="/vault" element={<FilesPage />} />
                  <Route path="/files" element={<Navigate to="/vault" replace />} />
                  <Route path="/favorites" element={<FavoritesPage />} />
                  <Route path="/bookmarks" element={<Navigate to="/favorites" replace />} />
                  <Route path="/wallet" element={<WalletPage />} />
                  <Route path="/pipelines" element={<PipelinesPage />} />
                  <Route path="/pipeline-manager" element={<Navigate to="/pipelines" replace />} />
                  <Route path="/privacy" element={<Navigate to="/?view=privacy" replace />} />
                  <Route path="/cookies" element={<Navigate to="/?view=cookies" replace />} />
                  <Route path="/legal/cookies" element={<Navigate to="/?view=cookies" replace />} />
                  <Route path="/legal/privacy" element={<Navigate to="/?view=privacy" replace />} />
                  <Route path="/legal/terms" element={<Navigate to="/?view=terms" replace />} />
                  <Route path="/about" element={<Navigate to="/?view=about" replace />} />
                  <Route path="/guide" element={<Navigate to="/?view=guide" replace />} />
                  <Route path="/contact" element={<Navigate to="/?view=contact" replace />} />
                  <Route path="/terms" element={<Navigate to="/?view=terms" replace />} />
                  <Route path="/editor" element={<EditorPage />} />
                  <Route path="/photo-editor" element={<Navigate to="/editor" replace />} />
                  {/* Legacy 1.x color tools were consolidated into adjust-colors;
                      redirect old bookmarks to the section route. */}
                  <Route
                    path="/brightness-contrast"
                    element={<Navigate to="/image/adjust-colors" replace />}
                  />
                  <Route
                    path="/saturation"
                    element={<Navigate to="/image/adjust-colors" replace />}
                  />
                  <Route
                    path="/color-channels"
                    element={<Navigate to="/image/adjust-colors" replace />}
                  />
                  <Route
                    path="/color-effects"
                    element={<Navigate to="/image/adjust-colors" replace />}
                  />
                  <Route
                    path="/tools/remove-bg"
                    element={<Navigate to="/image/remove-background" replace />}
                  />
                  <Route path="/tools/:toolId" element={<ToolPage />} />
                  <Route path="/:section/:toolId" element={<ToolPage />} />
                  <Route path="/:toolId" element={<ToolSlugRedirect />} />
                  <Route path="/" element={<HomePage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </AuthGuard>
          </KeyboardShortcutProvider>
        </BrowserRouter>
        </I18nProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}
