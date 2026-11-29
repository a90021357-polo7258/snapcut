/**
 * SNAP CUT Cookie Policy Page
 * ---------------------------------------------------------------------------
 * Implements 05_GLOBAL_LEGAL_NOTICES_AND_TERMS_SPEC.md with Dual-View Architecture:
 * - Privacy-First WASM Terminal Storage Architecture (IndexedDB / localStorage)
 * - ePrivacy Art. 5(3) Strictly Necessary Storage Classification
 * - Google AdSense Third-Party Advertising Cookies (DoubleClick IDE, __gads, __gpi)
 * - Clear Site Data User Control & Opt-Out Guide
 * ---------------------------------------------------------------------------
 */

import { LegalDualViewLayout } from "@/components/legal/legal-dual-view-layout";
import { COOKIE_POLICY_DOC } from "@/data/legal-docs-spec";

export function CookiePolicyPage() {
  return (
    <LegalDualViewLayout
      document={COOKIE_POLICY_DOC}
      activeNavTab="cookies"
    />
  );
}
