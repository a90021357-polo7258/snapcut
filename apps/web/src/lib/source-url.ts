/**
 * Canonical public AGPL-3.0 source repository URL for SNAP CUT.
 * Priority: VITE_SOURCE_CODE_URL -> VITE_GITHUB_SOURCE_URL -> default fallback.
 */
export const SOURCE_CODE_URL: string = (
  (import.meta.env.VITE_SOURCE_CODE_URL as string | undefined)?.trim() ||
  (import.meta.env.VITE_GITHUB_SOURCE_URL as string | undefined)?.trim() ||
  "https://github.com/a90021357-polo7258/snapcut"
).replace(/\/+$/, "");

export const SOURCE_DOCS_URL = `${SOURCE_CODE_URL}#readme`;
export const SOURCE_ISSUES_URL = `${SOURCE_CODE_URL}/issues`;
export const SOURCE_ISSUES_NEW_URL = `${SOURCE_CODE_URL}/issues/new`;
export const SOURCE_DISCUSSIONS_NEW_URL = `${SOURCE_CODE_URL}/discussions/new`;
