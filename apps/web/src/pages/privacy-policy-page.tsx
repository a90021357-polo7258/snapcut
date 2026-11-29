/**
 * SNAP CUT Privacy Policy Page
 * ---------------------------------------------------------------------------
 * Implements 05_GLOBAL_LEGAL_NOTICES_AND_TERMS_SPEC.md with Dual-View Architecture:
 * - Browser-First WASM Privacy-First Upload Principle
 * - Multi-Jurisdictional Privacy Rights (GDPR, CCPA, APPI, LGPD, PIPA)
 * - Google AdSense Advertising Partner & IAB TCF v2.2 Opt-Out Disclosures
 * - Side-by-side English Master Original + Korean Standard Split View
 * ---------------------------------------------------------------------------
 */

import { LegalDualViewLayout } from "@/components/legal/legal-dual-view-layout";
import { PRIVACY_POLICY_DOC } from "@/data/legal-docs-spec";

export function PrivacyPolicyPage() {
  return (
    <LegalDualViewLayout
      document={PRIVACY_POLICY_DOC}
      activeNavTab="privacy"
    />
  );
}
