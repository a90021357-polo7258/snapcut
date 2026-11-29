import { TOOLS } from "@snapotter/shared";
import { normalizeToolId } from "./tool-aliases";

const TOOL_ID_SET = new Set(TOOLS.map((t) => t.id));

// Paths where AuthGuard (App.tsx) renders its children without applying
// auth checks. Anything mounted globally inside AuthGuard's children (e.g.
// UsageSurveyOverlay) must treat these routes as ineligible for logic that
// assumes normal auth state, since sessions here may be mid-login,
// mid-password-change, or otherwise restricted.
export const AUTH_GUARD_UNGATED_PATHS = new Set([
  "/",
  "/login",
  "/change-password",
  "/privacy",
  "/terms",
  "/about",
  "/guide",
  "/contact",
  "/editor",
  "/automate",
  "/community",
  "/files",
  "/vault",
  "/favorites",
  "/bookmarks",
  "/wallet",
  "/pipelines",
  "/pipeline-manager",
  "/payment/success",
  "/payment/fail",
]);

/**
 * Checks whether a given pathname is accessible without authentication (Frictionless B2C Mode).
 * Covers root, static tools, trust pages, community, and dynamic tool detail routes (/:section/:toolId).
 */
export function isUngatedRoute(pathname: string): boolean {
  if (AUTH_GUARD_UNGATED_PATHS.has(pathname)) return true;
  if (pathname.startsWith("/community")) return true;

  // Tool page pattern: /section/toolId (e.g. /image/remove-background, /pdf/unlock)
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length >= 2) {
    return true;
  }

  // Unprefixed tool slug (e.g. /compress-image, /jpg-to-pdf) -> allowed so App.tsx can redirect to /:section/:toolId
  if (segments.length === 1) {
    const normalized = normalizeToolId(segments[0]);
    if (TOOL_ID_SET.has(segments[0]) || TOOL_ID_SET.has(normalized)) {
      return true;
    }
  }

  return false;
}

